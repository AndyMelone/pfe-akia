export interface ApiErrorResponse {
  status: boolean;
  data: unknown | null;
  error: unknown;
  message: string;
}

export type CheckAuthResponse = {
  status: boolean;
  customer: string;
  alreadyExists: boolean;
};

export interface SignInOrSignUpResponse {
  status: boolean;
  data?: unknown;
  error?: unknown;
  message: string;
}
