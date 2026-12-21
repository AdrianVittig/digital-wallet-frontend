import toast from "react-hot-toast";
import fetchAuthenticated, { API_URL } from "../api/apiClient";
import type {
  AuthContextType,
  AuthSuccessfulResponse,
  ChangePasswordRequestDto,
  LoginRequest,
  RegisterRequest,
} from "../types/Auth";

export async function login({ loginData }: { loginData: LoginRequest }) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(loginData),
  });

  if (!res.ok) {
    throw new Error(`Login failed: ${res.status}`);
  }

  const context = (await res.json()) as AuthSuccessfulResponse;

  return context;
}

export async function register({
  registerData,
}: {
  registerData: RegisterRequest;
}) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(registerData),
  });

  if (!res.ok) {
    throw new Error(`Register failed: ${res.status}`);
  }

  const context = (await res.json()) as AuthSuccessfulResponse;

  return context;
}

export async function getCurrentUserInfo(context: AuthContextType) {
  if (!context.token) {
    return;
  }

  try {
    const res = await fetchAuthenticated(
      `/auth/me`,
      {
        method: "GET",
      },
      context.token,
    );

    return res;
  } catch {
    toast.error("Could not get email!");
  }
}

export async function changePassword({
  context,
  data,
}: {
  context: AuthContextType;
  data: ChangePasswordRequestDto;
}) {
  if (!context.token) {
    return;
  }

  try {
    await fetchAuthenticated(
      "/auth/change-password",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
      context.token,
    );
    toast.success("Successfully changed password! You have to log in again!");
    context.contextLogout();
  } catch (err) {
    toast.error(`Could not change password! ${err}`);
  }
}
