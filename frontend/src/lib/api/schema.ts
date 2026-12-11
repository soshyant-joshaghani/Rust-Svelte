// Generated from the backend's OpenAPI document by `__ctrl__\rust-svelte-ctrl.bat api types`. Do not edit by hand:
// the shapes come from the Rust request and response structs in backend/src, so a type that compiles here is a type
// the backend actually sends. Re-run that command after changing a route or a struct, and commit the result.
//
// The contract these types describe is docs/frontend/api-contract.md; the endpoint index is docs/frontend/api-endpoints.md.

/**
 * Every code the backend can answer with. Branch on `code`, never on the message - and because this
 * union is closed, a code that does not exist is a compile error rather than a branch that never runs.
 */
export type ResponseCode =
  | "AUTH_BAD_CREDENTIALS"
  | "AUTH_INACTIVE_USER"
  | "AUTH_TOO_MANY_ATTEMPTS"
  | "BAD_GATEWAY"
  | "BAD_REQUEST"
  | "CONFLICT"
  | "FORBIDDEN"
  | "GATEWAY_TIMEOUT"
  | "GONE"
  | "INTERNAL_SERVER_ERROR"
  | "LOCKED"
  | "METHOD_NOT_ALLOWED"
  | "NOT_ACCEPTABLE"
  | "NOT_FOUND"
  | "NOT_IMPLEMENTED"
  | "PAYLOAD_TOO_LARGE"
  | "PAYMENT_REQUIRED"
  | "REQUEST_TIMEOUT"
  | "SERVICE_UNAVAILABLE"
  | "SUCCESS"
  | "SYSTEM_NOT_READY"
  | "TOO_MANY_REQUESTS"
  | "UNAUTHORIZED"
  | "UNSUPPORTED_MEDIA_TYPE"
  | "USER_EMAIL_TAKEN"
  | "VALIDATION_FAILED";

/**
 * A success. `code` is always `"SUCCESS"`, the payload is in `data`, and `meta` carries the request id,
 * the timestamp and the status. Errors are `ErrorEnvelope` instead (docs/frontend/api-contract.md).
 */
export type ApiEnvelope<T> = {
  code: "SUCCESS";
  data: T;
  meta: ResponseMeta;
};

// --------------------------------------------------------------------------------------------------------------
// Request and response shapes, one per Rust struct.
// --------------------------------------------------------------------------------------------------------------

/** The body of every failure. */
export type ErrorEnvelope = {
  code: ResponseCode;
  /** Always `null` on a failure. */
  data?: null;
  meta: ResponseMeta;
};

/** OAuth2 password login (form fields). */
export type LoginForm = {
  password: string;
  username: string;
};

export type Message = {
  message: string;
};

export type NoteCreate = {
  content?: string;
  title: string;
};

/** `{id}`: a note id (UUID; anything else is a 422). */
export type NoteId = {
  id: string;
};

export type NotePublic = {
  content: string;
  created_at: string;
  id: string;
  owner_id: string;
  title: string;
  updated_at: string;
};

export type NoteUpdate = {
  content?: string | null;
  title?: string | null;
};

export type Pagination = {
  limit?: number | null;
  skip?: number | null;
};

/** `GET /utils/ready` on success: every check passed. */
export type Readiness = {
  checks: ReadyCheck[];
  ready: boolean;
};

/** The outcome of one dependency check. */
export type ReadyCheck = {
  /** Why it is not ok. Absent when it is. */
  detail?: string | null;
  /** `postgres`, `redis` or `worker`. */
  name: string;
  ok: boolean;
};

/** Facts about the answer rather than in it. */
export type ResponseMeta = {
  /** Extra facts, documented with the code that carries them. */
  details?: unknown;
  /** Validation errors: the input field at fault. */
  field?: string | null;
  /** Errors only: one English sentence. Branch on `code`, never on this. */
  message?: string | null;
  /** Also in the `X-Correlation-Id` header and on every log line of the request: quote it in a bug report. */
  request_id?: string | null;
  /** The HTTP status, repeated so a stored body still says what it was. */
  status: number;
  /** When the answer was written (UTC, ISO 8601). */
  timestamp: string;
};

export type Token = {
  access_token: string;
  token_type: string;
};

export type UserCreate = {
  email: string;
  full_name?: string | null;
  is_active?: boolean;
  is_superuser?: boolean;
  password: string;
};

/** `{id}`: a user id (UUID; anything else is a 422). */
export type UserId = {
  id: string;
};

export type UserPublic = {
  email: string;
  full_name?: string | null;
  id: string;
  is_active: boolean;
  is_superuser: boolean;
};

export type UsersPublic = {
  count: number;
  data: UserPublic[];
};

export type UserUpdate = {
  email?: string | null;
  full_name?: string | null;
  is_active?: boolean | null;
  is_superuser?: boolean | null;
  password?: string | null;
};

// --------------------------------------------------------------------------------------------------------------
// Every endpoint: its path, what it takes and what its `data` holds. `void` means no body.
// --------------------------------------------------------------------------------------------------------------

export type Endpoints = {
  /** Create Note */
  create_note: {
    path: "/sample/notes";
    method: "POST";
    tag: "[APPS] Sample";
    auth: true;
    body: NoteCreate;
    response: NotePublic;
  };
  /** Create User */
  create_user: {
    path: "/base/users/admin";
    method: "POST";
    tag: "[BASE] Users";
    auth: true;
    body: UserCreate;
    response: UserPublic;
  };
  /** Delete Note */
  delete_note: {
    path: "/sample/notes/{id}";
    method: "DELETE";
    tag: "[APPS] Sample";
    auth: true;
    params: {
      id: string;
    };
    response: void;
  };
  /** Delete User */
  delete_user: {
    path: "/base/users/{id}/admin";
    method: "DELETE";
    tag: "[BASE] Users";
    auth: true;
    params: {
      id: string;
    };
    response: Message;
  };
  /** Health Check */
  health_check: {
    path: "/utils/health-check";
    method: "GET";
    tag: "[SYSTEM] System";
    auth: false;
    response: boolean;
  };
  /** List Notes */
  list_notes: {
    path: "/sample/notes";
    method: "GET";
    tag: "[APPS] Sample";
    auth: true;
    response: NotePublic[];
  };
  /** Login Access Token */
  login_access_token: {
    path: "/base/login/access-token";
    method: "POST";
    tag: "[BASE] Auth";
    auth: false;
    body: LoginForm;
    response: Token;
  };
  /** Read Note */
  read_note: {
    path: "/sample/notes/{id}";
    method: "GET";
    tag: "[APPS] Sample";
    auth: true;
    params: {
      id: string;
    };
    response: NotePublic;
  };
  /** Read User By Id */
  read_user_by_id: {
    path: "/base/users/{id}/admin";
    method: "GET";
    tag: "[BASE] Users";
    auth: true;
    params: {
      id: string;
    };
    response: UserPublic;
  };
  /** Read Users */
  read_users: {
    path: "/base/users/admin";
    method: "GET";
    tag: "[BASE] Users";
    auth: true;
    query: {
      limit?: number | null;
      skip?: number | null;
    };
    response: UsersPublic;
  };
  /** Read Users Me */
  read_users_me: {
    path: "/base/login/me";
    method: "GET";
    tag: "[BASE] Auth";
    auth: true;
    response: UserPublic;
  };
  /** Ready */
  ready: {
    path: "/utils/ready";
    method: "GET";
    tag: "[SYSTEM] System";
    auth: false;
    response: Readiness;
  };
  /** Sample Root */
  sample_root: {
    path: "/sample";
    method: "GET";
    tag: "[APPS] Sample";
    auth: false;
    response: Message;
  };
  /** Update Note */
  update_note: {
    path: "/sample/notes/{id}";
    method: "PATCH";
    tag: "[APPS] Sample";
    auth: true;
    params: {
      id: string;
    };
    body: NoteUpdate;
    response: NotePublic;
  };
  /** Update User */
  update_user: {
    path: "/base/users/{id}/admin";
    method: "PATCH";
    tag: "[BASE] Users";
    auth: true;
    params: {
      id: string;
    };
    body: UserUpdate;
    response: UserPublic;
  };
};

/** The operation ids of `Endpoints`. */
export type OperationId = keyof Endpoints;

/** What an operation answers with, unwrapped: `EndpointResponse<'read_users'>` is `UsersPublic`. */
export type EndpointResponse<K extends OperationId> = Endpoints[K]['response'];

/** What an operation's request body has to be, for the operations that take one. */
export type EndpointBody<K extends OperationId> = Endpoints[K] extends { body: infer B } ? B : never;
