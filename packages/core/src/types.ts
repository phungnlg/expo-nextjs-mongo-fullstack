export type ApiOk<T> = { ok: true; data: T };
export type ApiErr = { ok: false; error: string; details?: unknown };
export type ApiResult<T> = ApiOk<T> | ApiErr;

export type AuthSession = {
  userId: string;
  email: string;
  token: string;
};
