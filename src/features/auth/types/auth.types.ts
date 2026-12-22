
export interface OwnerUser {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
}

export interface OwnerLoginResponse {
  success: boolean;
  message: string;
  code: string;
  status: number;
  data: {
    token: string;
    token_type: string;
    user: OwnerUser;
  };
  meta: null;
}

export interface OwnerLoginCredentials {
  identifier: string;
  password: string;
}
