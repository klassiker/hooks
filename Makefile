#!/usr/bin/make

default: all
all:

generate:
	# go install github.com/oapi-codegen/oapi-codegen/v2/cmd/oapi-codegen@v2.6.0
	go generate ./...
	# go install github.com/dadav/helm-schema/cmd/helm-schema@0.23.1
	cd chart && helm-schema -k title,description,default,required,additionalProperties

lint:
	helm lint chart/

test:
	gotestsum ./...

release:
	helm package chart/
	docker build -t local/hooks:latest .