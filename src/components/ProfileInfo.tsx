import { useEffect, useState } from "react";
import { useAuth } from "../context/useAuth";
import { getCurrentUserInfo } from "../service/authService";

export default function ProfileInfo() {
  const context = useAuth();

  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    async function loadEmail() {
      const res = await getCurrentUserInfo(context);
      setEmail(res.email);
    }

    loadEmail();
  }, [context.token, getCurrentUserInfo]);

  return (
    <section className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">
          {email ? email.charAt(0).toUpperCase() : "?"}
        </div>

        <div className="profile-heading">
          <h2>My Profile</h2>
          <p>Manage your account information</p>
        </div>
      </div>

      <div className="profile-divider"></div>

      <div className="profile-details">
        <h3>Account Information</h3>

        <div className="profile-field">
          <span className="profile-field-label">Email Address</span>
          <span className="profile-field-value">{email ?? "Loading..."}</span>
        </div>
      </div>
    </section>
  );
}
