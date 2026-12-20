interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  run<T = Record<string, unknown>>(): Promise<{
    success: boolean;
    meta: { last_row_id?: number; changes?: number };
    results?: T[];
  }>;
  all<T = Record<string, unknown>>(): Promise<{
    success: boolean;
    results: T[];
  }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface EventContext<Env = unknown> {
  request: Request;
  env: Env;
  params: Record<string, string | string[]>;
  waitUntil(promise: Promise<unknown>): void;
  next(input?: Request | string, init?: RequestInit): Promise<Response>;
}

type PagesFunction<Env = unknown> = (
  context: EventContext<Env>
) => Response | Promise<Response>;
