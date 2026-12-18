import { createContext } from "react";
import type {
  AuthContextType,
  LoginRequest,
  RegisterRequest,
} from "../types/Auth";

export const AuthContext = createContext<AuthContextType>({
  token: null,
  contextLogin: async ({ loginData }: { loginData: LoginRequest }) => {},
  contextRegister: async ({
    registerData,
  }: {
    registerData: RegisterRequest;
  }) => {},
  contextLogout: () => {},
});
