// src/pages/AdminDashboard.jsx
import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Link } from "react-router-dom";
import { ApiService } from "../services/ApiService";
import AdminNavbar from "../components/AdminNavbar";

const schema = Yup.object({
  title: Yup.string().required("Title required"),
  location: Yup.string().required("Location required"),
  price: Yup.number().min(1, "Price must be > 0").required("Price required"),
  description: Yup.string().required("Description required"),
});

export default function AdminDashboard() {
  const [turfs, setTurfs] = useState([]);
  const [bookings, setBookings] = useState([]);

  const load = async () => {
    setTurfs(await ApiService.getTurfs());
  };
  const loadBookings = async () => {
    setBookings(await ApiService.getBookings());
  };

  useEffect(() => {
    load();
    loadBookings();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Delete this turf?")) {
      await ApiService.deleteTurf(id);
      load();
    }
  };

  return (
    <>
      <AdminNavbar />

      <div className="container py-4">
        <h3 className="mb-3">Manage Turfs</h3>

        {/* Add Turf */}
        <div className="card mb-4">
          <div className="card-header">Add New Turf</div>
          <div className="card-body">
            <Formik
              initialValues={{ title: "", location: "", price: "", description: "" }}
              validationSchema={schema}
              onSubmit={async (values, { resetForm }) => {
                await ApiService.addTurf({
                  title: values.title,
                  location: values.location,
                  price: Number(values.price),
                  description: values.description,
                });
                resetForm();
                load();
              }}
            >
              <Form className="row g-3">
                <div className="col-md-4">
                  <Field name="title" className="form-control" placeholder="Title" />
                  <ErrorMessage name="title" component="div" className="text-danger"/>
                </div>
                <div className="col-md-3">
                  <Field name="location" className="form-control" placeholder="Location" />
                  <ErrorMessage name="location" component="div" className="text-danger"/>
                </div>
                <div className="col-md-2">
                  <Field name="price" type="number" className="form-control" placeholder="Price" />
                  <ErrorMessage name="price" component="div" className="text-danger"/>
                </div>
                <div className="col-md-12">
                  <Field as="textarea" rows="2" name="description" className="form-control" placeholder="Description" />
                  <ErrorMessage name="description" component="div" className="text-danger"/>
                </div>
                <div className="col-12">
                  <button type="submit" className="btn btn-success">Add Turf</button>
                </div>
              </Form>
            </Formik>
          </div>
        </div>

        {/* List Turfs */}
        <div className="table-responsive mb-5">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Title</th><th>Location</th><th>Price</th><th>Description</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {turfs.map(t => (
                <tr key={t.id}>
                  <td>{t.title}</td>
                  <td>{t.location}</td>
                  <td>₹{t.price}</td>
                  <td>{t.description}</td>
                  <td className="d-flex gap-2">
                    <Link to={`/edit/${t.id}`} className="btn btn-sm btn-primary">Edit</Link>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(t.id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {!turfs.length && <tr><td colSpan="5" className="text-center">No turfs</td></tr>}
            </tbody>
          </table>
        </div>

        {/* Bookings Overview */}
        <h4 className="mb-3">All Bookings</h4>
        <div className="table-responsive">
          <table className="table table-bordered">
            <thead>
              <tr><th>ID</th><th>User</th><th>Total</th><th>Date</th><th>Items</th></tr>
            </thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b.id}>
                  <td>{b.id}</td>
                  <td>{b.userId}</td>
                  <td>₹{b.total}</td>
                  <td>{b.date}</td>
                  <td>
                    {b.items?.map(i => (
                      <div key={i.id}>{i.title} × {i.qty} (₹{i.price})</div>
                    ))}
                  </td>
                </tr>
              ))}
              {!bookings.length && <tr><td colSpan="5" className="text-center">No bookings</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
