package version

import "github.com/klassiker/hooks/internal/api"

type Handler struct{ ver string }

func New(ver string) *Handler { return &Handler{ver: ver} }

func (h *Handler) Handle() api.VersionResponse { return api.VersionResponse{Version: h.ver} }
