export type APIResponse<T> = {
  metadata: any;
} & (
  | {
      ok: true;
      data: T;
    }
  | {
      ok: false;
      error: any;
    }
);
