import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function NavigationBar() {
  const context = useAuth();
  if (!context.token) {
    return;
  }
  return (
    <nav className="navigation-bar">
      <Link to="/">Home</Link>
      <Link to="/analytics">Analytics</Link>
      <Link to="/profile">Profile</Link>
      <button onClick={() => context.contextLogout()} className="logout">
        Log out
      </button>
    </nav>
  );
}
