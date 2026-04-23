#!/usr/bin/make

default: all
all:

generate:
	# go install github.com/oapi-codegen/oapi-codegen/v2/cmd/oapi-codegen@v2.6.0
	go generate ./...