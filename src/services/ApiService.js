// src/services/ApiService.js
import axios from "axios";

const API = "http://localhost:5000";

export const ApiService = {
  // ---------- Auth ----------
  login: async (email, password) => {
    const { data } = await axios.get(`${API}/users?email=${email}&password=${password}`);
    return data.length > 0 ? data[0] : null;
  },
  register: async (user) => {
    const { data } = await axios.post(`${API}/users`, { ...user, role: "user" });
    return data;
  },

  // ---------- Turfs ----------
  getTurfs: async () => {
    const { data } = await axios.get(`${API}/turfs`);
    return data;
  },
  getTurf: async (id) => {
    const { data } = await axios.get(`${API}/turfs/${id}`);
    return data;
  },
  addTurf: async (turf) => {
    const { data } = await axios.post(`${API}/turfs`, turf);
    return data;
  },
  updateTurf: async (id, turf) => {
    const { data } = await axios.put(`${API}/turfs/${id}`, turf);
    return data;
  },
  deleteTurf: async (id) => {
    await axios.delete(`${API}/turfs/${id}`);
    return true;
  },

  // ---------- Cart ----------
  // We store: { id, userId, turfId, title, price, qty }
  getCart: async (userId) => {
    const { data } = await axios.get(`${API}/cart?userId=${userId}`);
    return data;
  },
  addToCart: async (item) => {
    // Check if same turf already in cart for this user, then increment qty
    const { data: existing } = await axios.get(
      `${API}/cart?userId=${item.userId}&turfId=${item.turfId}`
    );
    if (existing.length) {
      const row = existing[0];
      const { data: updated } = await axios.put(`${API}/cart/${row.id}`, {
        ...row,
        qty: row.qty + (item.qty || 1),
      });
      return updated;
    }
    const { data } = await axios.post(`${API}/cart`, { ...item, qty: item.qty || 1 });
    return data;
  },
  updateCartItem: async (id, payload) => {
    const { data } = await axios.patch(`${API}/cart/${id}`, payload);
    return data;
  },
  removeCartItem: async (id) => {
    await axios.delete(`${API}/cart/${id}`);
    return true;
  },
  clearCart: async (userId) => {
    const items = await ApiService.getCart(userId);
    await Promise.all(items.map((i) => axios.delete(`${API}/cart/${i.id}`)));
    return true;
  },

  // ---------- Bookings ----------
  createBooking: async (booking) => {
    // booking: { userId, items: [], total, date }
    const { data } = await axios.post(`${API}/bookings`, booking);
    return data;
  },
  getBookings: async () => {
    const { data } = await axios.get(`${API}/bookings`);
    return data;
  },
  getUserBookings: async (userId) => {
    const { data } = await axios.get(`${API}/bookings?userId=${userId}`);
    return data;
  },
};
