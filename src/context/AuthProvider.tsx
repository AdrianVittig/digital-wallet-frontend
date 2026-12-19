import { useCallback, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import type { LoginRequest, RegisterRequest } from "../types/Auth";
import { login, register } from "../service/authService";
import { getTokenExp } from "../utils/authHelpers";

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

  const contextLogout = useCallback(() => {
    setToken(null);
    localStorage.removeItem("token");
  }, [setToken]);

  const contextAutoLogout = useCallback(() => {
    try {
      if (!token) {
        return;
      }
      const tokenExp = getTokenExp(token);

      if (Number.isNaN(tokenExp)) {
        return;
      }

      return setTimeout(
        () => {
          contextLogout();
        },
        Math.max(0, tokenExp),
      );
    } catch {
      const id = setTimeout(() => {
        contextLogout();
      }, 0);
      return id;
    }
  }, [token, contextLogout]);

  useEffect(() => {
    const timerId = contextAutoLogout();
    return () => {
      clearTimeout(timerId);
    };
  }, [token, contextAutoLogout]);

  return (
    <AuthContext.Provider
      value={{ token, contextLogin, contextRegister, contextLogout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
