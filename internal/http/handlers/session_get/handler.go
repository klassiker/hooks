package session_get

import (
	"context"
	"encoding/base64"
	"fmt"

	"github.com/klassiker/hooks/internal/api"
	"github.com/klassiker/hooks/internal/storage"
)

type (
	sID = api.SessionUUIDInPath

	Handler struct{ db storage.Storage }
)

func New(db storage.Storage) *Handler { return &Handler{db: db} }

func (h *Handler) Handle(ctx context.Context, sID sID) (*api.SessionOptionsResponse, error) {
	sess, sErr := h.db.GetSession(ctx, sID.String())
	if sErr != nil {
		return nil, fmt.Errorf("failed to get session: %w", sErr)
	}

	var sHeaders = make([]api.HttpHeader, len(sess.Headers))
	for i, header := range sess.Headers {
		sHeaders[i].Name, sHeaders[i].Value = header.Name, header.Value
	}

	return &api.SessionOptionsResponse{
		CreatedAtUnixMilli: sess.CreatedAtUnixMilli,
		Response: api.SessionResponseOptions{
			Delay:              uint16(sess.Delay.Seconds()),
			Headers:            sHeaders,
			ResponseBodyBase64: base64.StdEncoding.EncodeToString(sess.ResponseBody),
			StatusCode:         api.StatusCode(sess.Code),
		},
		Uuid: sID,
	}, nil
}
