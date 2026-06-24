export type LoginCredentials = {
  rulerName: string;
  password: string;
  realmId: string;
  rememberSession: boolean;
};

export type LoginStatus = "idle" | "submitting" | "authenticated";
