// src/pages/UserDashboard.jsx
import { useEffect, useState } from "react";
import { ApiService } from "../services/ApiService";
import TurfCard from "../components/TurfCard";
import UserNavbar from "../components/UserNavbar";

export default function UserDashboard() {
  const [turfs, setTurfs] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  const load = async () => {
    setTurfs(await ApiService.getTurfs());
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (turf) => {
    await ApiService.addToCart({
      userId: user.id,
      turfId: turf.id,
      title: turf.title,
      price: turf.price,
      qty: 1,
    });
    alert("Added to cart");
  };

  return (
    <>
      <UserNavbar />
      <div className="container py-4">
        <h3 className="mb-3">Browse Turfs</h3>
        <div className="row g-3">
          {turfs.map(t => (
            <div key={t.id} className="col-md-4">
              <TurfCard turf={t} onAdd={handleAdd} />
            </div>
          ))}
          {!turfs.length && <div>No turfs available</div>}
        </div>
      </div>
    </>
  );
}
