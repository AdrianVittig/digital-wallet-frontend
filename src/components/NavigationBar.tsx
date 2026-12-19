import { useAuth } from "../context/useAuth";

export default function NavigationBar() {
  const context = useAuth();
  if (!context.token) {
    return;
  }
  return (
    <nav className="navigation-bar">
      <button onClick={() => context.contextLogout()} className="logout">
        Log out
      </button>
    </nav>
  );
}
