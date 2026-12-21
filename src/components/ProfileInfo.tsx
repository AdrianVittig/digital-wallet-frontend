import { useEffect, useState } from "react";
import { useAuth } from "../context/useAuth";
import { changePassword, getCurrentUserInfo } from "../service/authService";
import toast from "react-hot-toast";

export default function ProfileInfo() {
  const context = useAuth();

  const [email, setEmail] = useState<string | null>(null);
  const [oldPassword, setOldPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");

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

        <div className="profile-field">
          <span className="profile-field-label">Change password</span>
          <form
            className="change-password-form"
            onSubmit={async (e) => {
              e.preventDefault();
              try {
                await changePassword({
                  context,
                  data: { oldPassword, newPassword },
                });
              } catch (err) {
                toast.error(`Register failed! ${err}`);
              }
            }}
          >
            <label htmlFor="old-password">Old Password</label>
            <input
              className="change-password"
              type="password"
              name="old-password"
              id="old-password"
              onChange={(e) => setOldPassword(e.target.value)}
            />
            <label htmlFor="new-password">New Password</label>
            <input
              className="change-password"
              type="password"
              name="new-password"
              id="new-password"
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <button className="btn-change-password">Change</button>
          </form>
        </div>
      </div>
    </section>
  );
}
