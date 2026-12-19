import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/useAuth";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const context = useAuth();
  const navigate = useNavigate();

  return (
    <div className="auth-form login-form">
      <form
        onSubmit={async (e) => {
          e.preventDefault();

          try {
            await context.contextLogin({ loginData: { email, password } });
            navigate("/");
          } catch (err) {
            toast.error(`Login failed! ${err}`);
          }
        }}
      >
        <label htmlFor="email">Email</label>
        <input
          type="email"
          name="email"
          id="email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="email">Password</label>
        <input
          type="password"
          name="password"
          id="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Log in</button>
      </form>
    </div>
  );
}
