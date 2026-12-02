import type { Request, RequestHandler } from "express"
export type Req<Body = unknown, Query = unknown, Params = Record<string, string>> = Request<Params, unknown, Body, Query>
export type Middleware = RequestHandler<never, unknown, unknown, unknown>
