package http

import (
	"context"
	"errors"
	"net"
	"net/http"
	"os"
	"time"

	"github.com/klassiker/hooks/internal/api"
	"github.com/klassiker/hooks/internal/config"
	"github.com/klassiker/hooks/internal/http/frontend"
	"github.com/klassiker/hooks/internal/http/middleware/logreq"
	"github.com/klassiker/hooks/internal/http/middleware/webhook"
	"github.com/klassiker/hooks/internal/pubsub"
	"github.com/klassiker/hooks/internal/static"
	"github.com/klassiker/hooks/internal/storage"
	"go.uber.org/zap"
	"golang.org/x/sync/errgroup"
)

type Server struct {
	http *http.Server
	hook *http.Server

	ShutdownTimeout time.Duration // Maximum amount of time to wait for the server to stop, default is 5 seconds
}

type ServerOption func(*Server)

func WithReadTimeout(d time.Duration) ServerOption {
	return func(s *Server) { s.http.ReadTimeout = d }
}

func WithWriteTimeout(d time.Duration) ServerOption {
	return func(s *Server) { s.http.WriteTimeout = d }
}

func WithIDLETimeout(d time.Duration) ServerOption {
	return func(s *Server) { s.http.IdleTimeout = d }
}

func NewServer(baseCtx context.Context, log *zap.Logger, opts ...ServerOption) *Server {
	var (
		server = Server{
			http: &http.Server{ //nolint:gosec
				BaseContext: func(net.Listener) context.Context { return baseCtx },
				ErrorLog:    zap.NewStdLog(log),
			},
			hook: &http.Server{ //nolint:gosec
				BaseContext: func(net.Listener) context.Context { return baseCtx },
				ErrorLog:    zap.NewStdLog(log),
			},
			ShutdownTimeout: 5 * time.Second, //nolint:mnd
		}
	)

	for _, opt := range opts {
		opt(&server)
	}

	return &server
}

func (s *Server) Register(
	ctx context.Context,
	log *zap.Logger,
	rdyChk func(context.Context) error,
	cfg *config.AppSettings,
	db storage.Storage,
	pubSub pubsub.PubSub[pubsub.RequestEvent],
	useLiveFrontend bool,
	useSeparateBackend bool,
) *Server {
	var (
		oAPI    = NewOpenAPI(ctx, log, rdyChk, cfg, db, pubSub) // OpenAPI server implementation
		spa     = frontend.New(static.Dist(useLiveFrontend))    // file server for SPA (also handles 404 errors)
		mux     = http.NewServeMux()                            // base router for the OpenAPI server
		handler = api.HandlerWithOptions(oAPI, api.StdHTTPServerOptions{
			ErrorHandlerFunc: oAPI.HandleInternalError, // set error handler for internal server errors
		})
	)

	mux.Handle("/api/", handler)
	mux.Handle("/ready", handler)
	mux.Handle("/healthz", handler)
	mux.Handle("/", spa)

	// logger middleware
	logger := logreq.New(log, func(r *http.Request) bool {
		// issue: https://github.com/tarampampam/webhook-tester/issues/575
		return r.URL.Path == api.RouteLivenessProbe || r.URL.Path == api.RouteReadinessProbe
	})

	var final http.Handler

	if useSeparateBackend {
		s.hook.Handler = http.StripPrefix(os.Getenv("HOOKS_PREFIX"), logger(webhook.New(ctx, log.Named("webhook"), db, pubSub, cfg)(http.NewServeMux())))

		final = mux
	} else {
		// webhook capture as middleware
		final = webhook.New(ctx, log.Named("webhook"), db, pubSub, cfg)(mux)
	}

	// apply middlewares
	s.http.Handler = http.StripPrefix(os.Getenv("HOOKS_PATHNAME"), logger(final))

	return s
}

// StartHTTP starts the HTTP server. It listens on the provided listener and serves incoming requests.
// To stop the server, cancel the provided context.
//
// It blocks until the context is canceled or the server is stopped by some error.
func (s *Server) StartHTTP(ctx context.Context, ln, lnh net.Listener) error {
	errs, _ := errgroup.WithContext(ctx)

	if s.hook.Handler != nil && lnh != nil {
		errs.Go(func() error {
			return s.hook.Serve(lnh)
		})
	}

	errs.Go(func() error {
		return s.http.Serve(ln)
	})

	if err := errs.Wait(); err != nil {
		return err
	}

	shutdownCtx, cancel := context.WithTimeout(context.WithoutCancel(ctx), s.ShutdownTimeout)
	defer cancel()

	if err := s.http.Shutdown(shutdownCtx); err != nil && !errors.Is(err, http.ErrServerClosed) {
		return err
	}

	return nil
}
