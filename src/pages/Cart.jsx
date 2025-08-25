// src/pages/Cart.jsx
import { useEffect, useState, useMemo } from "react";
import { ApiService } from "../services/ApiService";
import UserNavbar from "../components/UserNavbar";

export default function Cart() {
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

  const inc = async (row) => {
    const updated = await ApiService.updateCartItem(row.id, { qty: row.qty + 1 });
    setItems(items.map(i => i.id === row.id ? updated : i));
  };
  const dec = async (row) => {
    if (row.qty === 1) {
      await ApiService.removeCartItem(row.id);
      setItems(items.filter(i => i.id !== row.id));
      return;
    }
    const updated = await ApiService.updateCartItem(row.id, { qty: row.qty - 1 });
    setItems(items.map(i => i.id === row.id ? updated : i));
  };
  const removeItem = async (id) => {
    await ApiService.removeCartItem(id);
    setItems(items.filter(i => i.id !== id));
  };

  return (
    <>
      <UserNavbar />
      <div className="container py-4">
        <h3 className="mb-3">Your Cart</h3>
        <div className="table-responsive mb-3">
          <table className="table align-middle">
            <thead>
              <tr><th>Title</th><th>Price</th><th>Qty</th><th>Subtotal</th><th>Action</th></tr>
            </thead>
            <tbody>
              {items.map(i => (
                <tr key={i.id}>
                  <td>{i.title}</td>
                  <td>₹{i.price}</td>
                  <td className="d-flex align-items-center gap-2">
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => dec(i)}>-</button>
                    <span>{i.qty}</span>
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => inc(i)}>+</button>
                  </td>
                  <td>₹{i.price * i.qty}</td>
                  <td>
                    <button className="btn btn-sm btn-danger" onClick={() => removeItem(i.id)}>Remove</button>
                  </td>
                </tr>
              ))}
              {!items.length && <tr><td colSpan="5" className="text-center">Cart is empty</td></tr>}
            </tbody>
          </table>
        </div>
        <h5>Total: ₹{total}</h5>
      </div>
    </>
  );
}
