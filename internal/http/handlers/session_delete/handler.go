package session_delete

import (
	"context"

	"github.com/klassiker/hooks/internal/api"
	"github.com/klassiker/hooks/internal/storage"
)

type (
	sID = api.SessionUUIDInPath

	Handler struct{ db storage.Storage }
)

func New(db storage.Storage) *Handler { return &Handler{db: db} }

func (h *Handler) Handle(ctx context.Context, sID sID) (*api.SuccessfulOperationResponse, error) {
	if err := h.db.DeleteSession(ctx, sID.String()); err != nil {
		return nil, err
	}

	return &api.SuccessfulOperationResponse{Success: true}, nil
}
