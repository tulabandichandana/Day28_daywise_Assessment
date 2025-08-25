// src/components/UserNavbar.jsx
import { Link, useNavigate } from "react-router-dom";

export default function UserNavbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand navbar-light bg-light px-3">
      <Link className="navbar-brand" to="/user">Turf</Link>
      <div className="navbar-nav">
        <Link className="nav-link" to="/user">Browse Turfs</Link>
        <Link className="nav-link" to="/cart">Cart</Link>
        <Link className="nav-link" to="/checkout">Checkout</Link>
      </div>
      <div className="ms-auto">
        <button className="btn btn-outline-secondary btn-sm" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}
