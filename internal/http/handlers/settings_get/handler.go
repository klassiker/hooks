package settings_get

import (
	"github.com/klassiker/hooks/internal/api"
	"github.com/klassiker/hooks/internal/config"
)

type Handler struct{ cfg *config.AppSettings }

func New(s *config.AppSettings) *Handler { return &Handler{cfg: s} }

func (h *Handler) Handle() (resp api.SettingsResponse) {
	resp.Limits.MaxRequestBodySize = h.cfg.MaxRequestBodySize
	resp.Limits.MaxRequests = h.cfg.MaxRequests
	resp.Limits.SessionTtl = uint32(h.cfg.SessionTTL.Seconds())

	if h.cfg.TunnelEnabled && h.cfg.TunnelURL != nil {
		var tunnelUrl = h.cfg.TunnelURL.String()

		resp.Tunnel.Enabled, resp.Tunnel.Url = true, &tunnelUrl
	}

	if h.cfg.PublicURLRoot != nil {
		var publicUrlRoot = h.cfg.PublicURLRoot.String()

		resp.PublicUrlRoot = &publicUrlRoot
	}

	return
}
