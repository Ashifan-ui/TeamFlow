import { Bell, Search, UserCircle } from "lucide-react";

function Header({ title }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <header className="dashboard-header">
      <div>
        <h1>{title}</h1>
        <p>Welcome back, {user?.name || "User"}!</p>
      </div>

      <div className="header-actions">
        <button className="header-icon" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="header-profile">
          <UserCircle size={30} />
          <div>
            <strong>{user?.name || "User"}</strong>
            <span>{user?.email || "Team Member"}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;