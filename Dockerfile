FROM docker.io/library/node:25-alpine AS web

WORKDIR /src/web

COPY ./web/package*.json .
RUN npm ci --loglevel verbose --no-audit

COPY ./web/ .
RUN npm run build

FROM docker.io/library/golang:1.26-alpine AS build

WORKDIR /src

COPY ./go.* .
RUN go mod download

COPY ./cmd/ ./cmd/
COPY ./internal/ ./internal/
COPY --from=web /src/internal/static/dist/ ./internal/static/dist/

ARG APP_VERSION="v2.3.0@hooks"

RUN CGO_ENABLED=0 go build -trimpath -buildvcs=false  \
        -ldflags "-s -w -X github.com/klassiker/hooks/internal/version.Version=${APP_VERSION}" \
        -o /out/app ./cmd/hooks/

# hack to chown VOLUME
RUN mkdir /out/data

FROM scratch AS runtime

ARG APP_VERSION="v2.3.0@hooks"

# Docs: <https://github.com/opencontainers/image-spec/blob/master/annotations.md>
LABEL \
    org.opencontainers.image.title="hooks" \
    org.opencontainers.image.description="Test your HTTP webhooks using friendly web UI" \
    org.opencontainers.image.url="https://github.com/klassiker/hooks" \
    org.opencontainers.image.source="https://github.com/tarampampam/webhook-tester" \
    org.opencontainers.image.vendor="klassiker" \
    org.opencontainers.version="$APP_VERSION" \
    org.opencontainers.image.licenses="MIT"

# use an unprivileged user
USER 10001:10001

# set defaults
ENV LOG_FORMAT=json
ENV LOG_LEVEL=info
ENV STORAGE_DRIVER=fs
ENV FS_STORAGE_DIR=/data

EXPOSE "8080/tcp"
EXPOSE "8090/tcp"

VOLUME /data

# import compiled application
COPY --from=build /out/app /
COPY --from=build --chown=10001:10001 /out/data /data

HEALTHCHECK --interval=10s --start-interval=1s --start-period=5s --timeout=1s CMD ["/app", "start", "healthcheck"]
ENTRYPOINT ["/app"]
CMD ["start"]
