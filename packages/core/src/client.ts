import type { ApiResult, AuthSession } from './types';
import { LoginInput, NoteInput, type Note, type ActivityEvent } from './schemas';

export type ClientOpts = {
  baseUrl: string;
  getToken?: () => string | null | undefined;
};

export function createApiClient(opts: ClientOpts) {
  const headers = (): Record<string, string> => {
    const t = opts.getToken?.();
    return {
      'content-type': 'application/json',
      ...(t ? { authorization: `Bearer ${t}` } : {}),
    };
  };

  const json = async <T>(r: Response): Promise<ApiResult<T>> => {
    const body = await r.json().catch(() => ({}));
    if (!r.ok) return { ok: false, error: body?.error ?? `HTTP ${r.status}`, details: body };
    return body as ApiResult<T>;
  };

  return {
    login(input: unknown): Promise<ApiResult<AuthSession>> {
      const parsed = LoginInput.parse(input);
      return fetch(`${opts.baseUrl}/api/auth/login`, {
        method: 'POST',
        headers: headers(),
        body: JSON.stringify(parsed),
      }).then((r) => json<AuthSession>(r));
    },

    listNotes(): Promise<ApiResult<Note[]>> {
      return fetch(`${opts.baseUrl}/api/notes`, { headers: headers() }).then((r) => json<Note[]>(r));
    },

    createNote(input: unknown): Promise<ApiResult<Note>> {
      const parsed = NoteInput.parse(input);
      return fetch(`${opts.baseUrl}/api/notes`, {
        method: 'POST',
        headers: headers(),
        body: JSON.stringify(parsed),
      }).then((r) => json<Note>(r));
    },

    feed(): Promise<ApiResult<ActivityEvent[]>> {
      return fetch(`${opts.baseUrl}/api/feed`, { headers: headers() }).then((r) => json<ActivityEvent[]>(r));
    },
  };
}
