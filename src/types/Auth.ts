export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ChangePasswordRequestDto {
  oldPassword: string;
  newPassword: string;
}

export interface AuthSuccessfulResponse {
  token: string;
}

export interface AuthContextType {
  token: string | null;
  contextLogin: ({ loginData }: { loginData: LoginRequest }) => Promise<void>;
  contextRegister: ({
    registerData,
  }: {
    registerData: RegisterRequest;
  }) => Promise<void>;
  contextLogout: () => void;
}
