// src/pages/Checkout.jsx
import { useEffect, useMemo, useState } from "react";
import { ApiService } from "../services/ApiService";
import { useNavigate } from "react-router-dom";
import UserNavbar from "../components/UserNavbar";

export default function Checkout() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [items, setItems] = useState([]);

  const load = async () => {
    setItems(await ApiService.getCart(user.id));
  };

  useEffect(() => {
    load();
  }, []);

  const total = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.qty, 0),
    [items]
  );

  const handleCheckout = async () => {
    if (!items.length) return alert("Your cart is empty!");
    await ApiService.createBooking({
      userId: user.id,
      items,
      total,
      date: new Date().toISOString().slice(0, 10),
    });
    await ApiService.clearCart(user.id);
    alert("Booking confirmed!");
    navigate("/user");
  };

  return (
    <>
      <UserNavbar />
      <div className="container py-4">
        <h3 className="mb-3">Checkout</h3>
        <ul className="list-group mb-3">
          {items.map(i => (
            <li key={i.id} className="list-group-item d-flex justify-content-between align-items-center">
              <span>{i.title} × {i.qty}</span>
              <span>₹{i.price * i.qty}</span>
            </li>
          ))}
          {!items.length && <li className="list-group-item text-center">No items</li>}
        </ul>
        <h5 className="mb-3">Total: ₹{total}</h5>
        <button className="btn btn-success" onClick={handleCheckout} disabled={!items.length}>
          Confirm Booking
        </button>
      </div>
    </>
  );
}
