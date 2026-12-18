import { useState } from "react";
import { AuthContext } from "./AuthContext";
import type { LoginRequest, RegisterRequest } from "../types/Auth";
import { login, register } from "../service/authService";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token"),
  );

  async function contextLogin({ loginData }: { loginData: LoginRequest }) {
    const response = await login({ loginData });
    setToken(response.token);
    localStorage.setItem("token", response.token);
  }

  async function contextRegister({
    registerData,
  }: {
    registerData: RegisterRequest;
  }) {
    const response = await register({ registerData });

    setToken(response.token);
    localStorage.setItem("token", response.token);
  }

  const contextLogout = () => {
    setToken(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{ token, contextLogin, contextRegister, contextLogout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
