// src/components/AdminNavbar.jsx
import { Link, useNavigate } from "react-router-dom";

export default function AdminNavbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/admin">Admin</Link>
      <div className="navbar-nav">
        <Link className="nav-link" to="/admin">Manage Turfs</Link>
        <Link className="nav-link" to="/admin/bookings">View Bookings</Link>
      </div>
      <div className="ms-auto">
        <button className="btn btn-outline-light btn-sm" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}
