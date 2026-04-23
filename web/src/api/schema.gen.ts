export interface paths {
  readonly '/api/settings': {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    /** Get app settings */
    readonly get: operations['apiSettings']
    readonly put?: never
    readonly post?: never
    readonly delete?: never
    readonly options?: never
    readonly head?: never
    readonly patch?: never
    readonly trace?: never
  }
  readonly '/api/session': {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    readonly get?: never
    readonly put?: never
    /** Create a new session */
    readonly post: operations['apiSessionCreate']
    readonly delete?: never
    readonly options?: never
    readonly head?: never
    readonly patch?: never
    readonly trace?: never
  }
  readonly '/api/session/check/exists': {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    readonly get?: never
    readonly put?: never
    /** Batch check if sessions exist by UUID */
    readonly post: operations['apiSessionCheckExists']
    readonly delete?: never
    readonly options?: never
    readonly head?: never
    readonly patch?: never
    readonly trace?: never
  }
  readonly '/api/session/{session_uuid}': {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    /** Get session options by UUID */
    readonly get: operations['apiSessionGet']
    readonly put?: never
    readonly post?: never
    /** Delete a session by UUID */
    readonly delete: operations['apiSessionDelete']
    readonly options?: never
    readonly head?: never
    readonly patch?: never
    readonly trace?: never
  }
  readonly '/api/session/{session_uuid}/requests': {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    /** Get the list of requests for a session by UUID */
    readonly get: operations['apiSessionListRequests']
    readonly put?: never
    readonly post?: never
    /** Delete all requests for a session by UUID */
    readonly delete: operations['apiSessionDeleteAllRequests']
    readonly options?: never
    readonly head?: never
    readonly patch?: never
    readonly trace?: never
  }
  readonly '/api/session/{session_uuid}/requests/subscribe': {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    /** Subscribe to new requests for a session by UUID using WebSocket */
    readonly get: operations['apiSessionRequestsSubscribe']
    readonly put?: never
    readonly post?: never
    readonly delete?: never
    readonly options?: never
    readonly head?: never
    readonly patch?: never
    readonly trace?: never
  }
  readonly '/api/session/{session_uuid}/requests/{request_uuid}': {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    /** Get captured request details by UUID for a session by UUID */
    readonly get: operations['apiSessionGetRequest']
    readonly put?: never
    readonly post?: never
    /** Delete a request by UUID for a session by UUID */
    readonly delete: operations['apiSessionDeleteRequest']
    readonly options?: never
    readonly head?: never
    readonly patch?: never
    readonly trace?: never
  }
  readonly '/api/version': {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    /** Get app version */
    readonly get: operations['apiAppVersion']
    readonly put?: never
    readonly post?: never
    readonly delete?: never
    readonly options?: never
    readonly head?: never
    readonly patch?: never
    readonly trace?: never
  }
  readonly '/ready': {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    /** Readiness probe (checks if the app is ready to serve traffic) */
    readonly get: operations['readinessProbe']
    readonly put?: never
    readonly post?: never
    readonly delete?: never
    readonly options?: never
    /**
     * Readiness probe (HEAD)
     * @description Alias for the GET method, but without response body content
     */
    readonly head: operations['readinessProbeHead']
    readonly patch?: never
    readonly trace?: never
  }
  readonly '/healthz': {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    /** Liveness probe (checks if the app is running or down) */
    readonly get: operations['livenessProbe']
    readonly put?: never
    readonly post?: never
    readonly delete?: never
    readonly options?: never
    /**
     * Liveness probe (HEAD)
     * @description Alias for the GET method, but without response body content
     */
    readonly head: operations['livenessProbeHead']
    readonly patch?: never
    readonly trace?: never
  }
}
export type webhooks = Record<string, never>
export interface components {
  schemas: {
    /**
     * @description HTTP status code
     * @example 301
     */
    readonly StatusCode: number
    /**
     * @description Base64-encoded content
     * @example aGVsbG8gd29ybGQ=
     */
    readonly Base64Encoded: string
    /**
     * @description Unix timestamp in milliseconds (the number of milliseconds elapsed since January 1, 1970 UTC)
     * @example 1667845578
     */
    readonly UnixMilliTime: number
    /**
     * Format: uuid
     * @example 9b6bbab9-c197-4dd3-bc3f-3cb6253820c7
     */
    readonly UUID: string
    /**
     * @description HTTP method (GET, POST, PUT, DELETE, etc.)
     * @example GET
     */
    readonly HttpMethod: string
    readonly HttpHeader: {
      /** @example User-Agent */
      readonly name: string
      /** @example curl/7.68.0 */
      readonly value: string
    }
    /** @description Session response options */
    readonly SessionResponseOptions: {
      readonly status_code: components['schemas']['StatusCode']
      readonly headers: readonly components['schemas']['HttpHeader'][]
      /**
       * @description Delay in seconds
       * @example 5
       */
      readonly delay: number
      readonly response_body_base64: components['schemas']['Base64Encoded']
    }
    /** @description Configuration settings of the app */
    readonly AppSettings: {
      /** @description App limit settings */
      readonly limits: {
        /** @example 128 */
        readonly max_requests: number
        /**
         * @description In bytes
         * @example 1024
         */
        readonly max_request_body_size: number
        /**
         * @description In seconds
         * @example 5
         */
        readonly session_ttl: number
      }
      /** @description Tunnel settings */
      readonly tunnel: {
        /** @example true */
        readonly enabled: boolean
        /** @example https://tunnel.example.com/ */
        readonly url?: string
      }
      /**
       * @description Public URL root override for webhook URLs
       * @example https://example.com
       */
      readonly public_url_root?: string
    }
    /** @description Recorded request */
    readonly CapturedRequest: {
      readonly uuid: components['schemas']['UUID']
      /**
       * Format: IPv4
       * @example 214.184.32.7
       */
      readonly client_address: string
      readonly method: components['schemas']['HttpMethod']
      readonly request_payload_base64: components['schemas']['Base64Encoded']
      readonly headers: readonly components['schemas']['HttpHeader'][]
      /**
       * @description The URL's hostname, schema, and port may differ from those on the frontend due to proxying
       * @example https://example.com/path?query=string
       */
      readonly url: string
      readonly captured_at_unix_milli: components['schemas']['UnixMilliTime']
    }
    readonly RequestEvent: {
      /**
       * @example create
       * @enum {string}
       */
      readonly action: RequestEventAction
      readonly request?: components['schemas']['RequestEventRequest']
    }
    readonly RequestEventRequest: {
      readonly uuid: components['schemas']['UUID']
      /**
       * @description May be IPv6 like 2a0e:4005:1002:ffff:185:40:4:132
       * @example 214.184.32.7
       */
      readonly client_address: string
      readonly method: components['schemas']['HttpMethod']
      readonly headers: readonly components['schemas']['HttpHeader'][]
      /** @example https://example.com/path?query=string */
      readonly url: string
      readonly captured_at_unix_milli: components['schemas']['UnixMilliTime']
    }
  }
  responses: {
    /** @description Information about the version */
    readonly VersionResponse: {
      headers: {
        readonly [name: string]: unknown
      }
      content: {
        readonly 'application/json': {
          /** @example 0.0.1 */
          readonly version: string
        }
      }
    }
    /** @description Configuration settings of the app */
    readonly SettingsResponse: {
      headers: {
        readonly [name: string]: unknown
      }
      content: {
        readonly 'application/json': components['schemas']['AppSettings']
      }
    }
    /** @description Options of the session */
    readonly SessionOptionsResponse: {
      headers: {
        readonly [name: string]: unknown
      }
      content: {
        readonly 'application/json': {
          readonly uuid: components['schemas']['UUID']
          readonly response: components['schemas']['SessionResponseOptions']
          readonly created_at_unix_milli: components['schemas']['UnixMilliTime']
        }
      }
    }
    /** @description A hashmap of session UUIDs and their existence */
    readonly CheckSessionExistsResponse: {
      headers: {
        readonly [name: string]: unknown
      }
      content: {
        readonly 'application/json': {
          readonly [key: string]: boolean
        }
      }
    }
    /** @description List of captured requests, sorted from newest to oldest */
    readonly CapturedRequestsListResponse: {
      headers: {
        readonly [name: string]: unknown
      }
      content: {
        readonly 'application/json': readonly components['schemas']['CapturedRequest'][]
      }
    }
    /** @description Captured request */
    readonly CapturedRequestsResponse: {
      headers: {
        readonly [name: string]: unknown
      }
      content: {
        readonly 'application/json': components['schemas']['CapturedRequest']
      }
    }
    /** @description Operation completed successfully */
    readonly SuccessfulOperationResponse: {
      headers: {
        readonly [name: string]: unknown
      }
      content: {
        readonly 'application/json': {
          /** @example true */
          readonly success: boolean
        }
      }
    }
    /** @description Service is operational */
    readonly ServiceHealthy: {
      headers: {
        readonly [name: string]: unknown
      }
      content: {
        /** @example OK */
        readonly 'text/plain': unknown
      }
    }
    /** @description Service unavailable */
    readonly ServiceUnhealthy: {
      headers: {
        readonly [name: string]: unknown
      }
      content: {
        /** @example application error: some service is unavailable: host "10.0.0.10" unreachable */
        readonly 'text/plain': unknown
      }
    }
    /** @description Error response */
    readonly ErrorResponse: {
      headers: {
        readonly [name: string]: unknown
      }
      content: {
        readonly 'application/json': {
          /** @example Internal server error */
          readonly error: string
        }
      }
    }
  }
  parameters: {
    /** @description Session UUID (version 4) */
    readonly SessionUUIDInPath: string
    /** @description Request UUID (version 4) */
    readonly RequestUUIDInPath: string
    readonly WebSocketRequestConnectionInHeader: string
    readonly WebSocketRequestUpgradeInHeader: string
    readonly WebSocketRequestSecKeyInHeader: string
    readonly WebSocketRequestSecVersionInHeader: string
  }
  requestBodies: {
    /** @description Options for creating a new session */
    readonly CreateSessionRequest: {
      readonly content: {
        readonly 'application/json': components['schemas']['SessionResponseOptions']
      }
    }
    /** @description Check if a session exists by UUID */
    readonly CheckSessionExistsRequest: {
      readonly content: {
        readonly 'application/json': readonly components['schemas']['UUID'][]
      }
    }
  }
  headers: {
    /** @description WebSocket connection header */
    readonly WebSocketResponseConnection: string
    /** @description WebSocket upgrade header */
    readonly WebSocketResponseUpgrade: string
    /** @description WebSocket Sec-WebSocket-Accept header */
    readonly WebSocketResponseSecWebsocketAccept: string
  }
  pathItems: never
}
export type $defs = Record<string, never>
export interface operations {
  readonly apiSettings: {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    readonly requestBody?: never
    readonly responses: {
      readonly 200: components['responses']['SettingsResponse']
    }
  }
  readonly apiSessionCreate: {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    readonly requestBody?: components['requestBodies']['CreateSessionRequest']
    readonly responses: {
      readonly 200: components['responses']['SessionOptionsResponse']
      readonly 400: components['responses']['ErrorResponse']
      readonly '5XX': components['responses']['ErrorResponse']
    }
  }
  readonly apiSessionCheckExists: {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    readonly requestBody?: components['requestBodies']['CheckSessionExistsRequest']
    readonly responses: {
      readonly 200: components['responses']['CheckSessionExistsResponse']
      readonly '5XX': components['responses']['ErrorResponse']
    }
  }
  readonly apiSessionGet: {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path: {
        /** @description Session UUID (version 4) */
        readonly session_uuid: components['parameters']['SessionUUIDInPath']
      }
      readonly cookie?: never
    }
    readonly requestBody?: never
    readonly responses: {
      readonly 200: components['responses']['SessionOptionsResponse']
      readonly 404: components['responses']['ErrorResponse']
      readonly '5XX': components['responses']['ErrorResponse']
    }
  }
  readonly apiSessionDelete: {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path: {
        /** @description Session UUID (version 4) */
        readonly session_uuid: components['parameters']['SessionUUIDInPath']
      }
      readonly cookie?: never
    }
    readonly requestBody?: never
    readonly responses: {
      readonly 200: components['responses']['SuccessfulOperationResponse']
      readonly 404: components['responses']['ErrorResponse']
      readonly '5XX': components['responses']['ErrorResponse']
    }
  }
  readonly apiSessionListRequests: {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path: {
        /** @description Session UUID (version 4) */
        readonly session_uuid: components['parameters']['SessionUUIDInPath']
      }
      readonly cookie?: never
    }
    readonly requestBody?: never
    readonly responses: {
      readonly 200: components['responses']['CapturedRequestsListResponse']
      readonly 404: components['responses']['ErrorResponse']
      readonly '5XX': components['responses']['ErrorResponse']
    }
  }
  readonly apiSessionDeleteAllRequests: {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path: {
        /** @description Session UUID (version 4) */
        readonly session_uuid: components['parameters']['SessionUUIDInPath']
      }
      readonly cookie?: never
    }
    readonly requestBody?: never
    readonly responses: {
      readonly 200: components['responses']['SuccessfulOperationResponse']
      readonly 404: components['responses']['ErrorResponse']
      readonly '5XX': components['responses']['ErrorResponse']
    }
  }
  readonly apiSessionRequestsSubscribe: {
    readonly parameters: {
      readonly query?: never
      readonly header: {
        readonly Connection: components['parameters']['WebSocketRequestConnectionInHeader']
        readonly Upgrade: components['parameters']['WebSocketRequestUpgradeInHeader']
        readonly 'Sec-WebSocket-Key': components['parameters']['WebSocketRequestSecKeyInHeader']
        readonly 'Sec-WebSocket-Version': components['parameters']['WebSocketRequestSecVersionInHeader']
      }
      readonly path: {
        /** @description Session UUID (version 4) */
        readonly session_uuid: components['parameters']['SessionUUIDInPath']
      }
      readonly cookie?: never
    }
    readonly requestBody?: never
    readonly responses: {
      /** @description Switching Protocols */
      readonly 101: {
        headers: {
          readonly Connection: components['headers']['WebSocketResponseConnection']
          readonly Upgrade: components['headers']['WebSocketResponseUpgrade']
          readonly 'Sec-Websocket-Accept': components['headers']['WebSocketResponseSecWebsocketAccept']
          readonly [name: string]: unknown
        }
        content?: never
      }
      /** @description WebSocket connection established */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown
        }
        content: {
          readonly 'application/json': components['schemas']['RequestEvent']
        }
      }
      readonly 400: components['responses']['ErrorResponse']
      readonly '5XX': components['responses']['ErrorResponse']
    }
  }
  readonly apiSessionGetRequest: {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path: {
        /** @description Session UUID (version 4) */
        readonly session_uuid: components['parameters']['SessionUUIDInPath']
        /** @description Request UUID (version 4) */
        readonly request_uuid: components['parameters']['RequestUUIDInPath']
      }
      readonly cookie?: never
    }
    readonly requestBody?: never
    readonly responses: {
      readonly 200: components['responses']['CapturedRequestsResponse']
      readonly 404: components['responses']['ErrorResponse']
      readonly '5XX': components['responses']['ErrorResponse']
    }
  }
  readonly apiSessionDeleteRequest: {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path: {
        /** @description Session UUID (version 4) */
        readonly session_uuid: components['parameters']['SessionUUIDInPath']
        /** @description Request UUID (version 4) */
        readonly request_uuid: components['parameters']['RequestUUIDInPath']
      }
      readonly cookie?: never
    }
    readonly requestBody?: never
    readonly responses: {
      readonly 200: components['responses']['SuccessfulOperationResponse']
      readonly 404: components['responses']['ErrorResponse']
      readonly '5XX': components['responses']['ErrorResponse']
    }
  }
  readonly apiAppVersion: {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    readonly requestBody?: never
    readonly responses: {
      readonly 200: components['responses']['VersionResponse']
    }
  }
  readonly readinessProbe: {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    readonly requestBody?: never
    readonly responses: {
      readonly 200: components['responses']['ServiceHealthy']
      readonly 503: components['responses']['ServiceUnhealthy']
    }
  }
  readonly readinessProbeHead: {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    readonly requestBody?: never
    readonly responses: {
      readonly 200: components['responses']['ServiceHealthy']
      readonly 503: components['responses']['ServiceUnhealthy']
    }
  }
  readonly livenessProbe: {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    readonly requestBody?: never
    readonly responses: {
      readonly 200: components['responses']['ServiceHealthy']
      readonly 503: components['responses']['ServiceUnhealthy']
    }
  }
  readonly livenessProbeHead: {
    readonly parameters: {
      readonly query?: never
      readonly header?: never
      readonly path?: never
      readonly cookie?: never
    }
    readonly requestBody?: never
    readonly responses: {
      readonly 200: components['responses']['ServiceHealthy']
      readonly 503: components['responses']['ServiceUnhealthy']
    }
  }
}
export enum RequestEventAction {
  create = 'create',
  delete = 'delete',
  clear = 'clear',
}
