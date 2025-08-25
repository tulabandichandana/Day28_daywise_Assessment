// src/pages/EditTurf.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { ApiService } from "../services/ApiService";
import AdminNavbar from "../components/AdminNavbar";

const schema = Yup.object({
  title: Yup.string().required("Title required"),
  location: Yup.string().required("Location required"),
  price: Yup.number().min(1, "Price must be > 0").required("Price required"),
  description: Yup.string().required("Description required"),
});

export default function EditTurf() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initial, setInitial] = useState(null);

  useEffect(() => {
    (async () => setInitial(await ApiService.getTurf(id)))();
  }, [id]);

  if (!initial) return (
    <>
      <AdminNavbar />
      <div className="container py-4">Loading...</div>
    </>
  );

  return (
    <>
      <AdminNavbar />
      <div className="container py-4">
        <h3>Edit Turf #{id}</h3>
        <Formik
          initialValues={{
            title: initial.title,
            location: initial.location,
            price: initial.price,
            description: initial.description,
          }}
          validationSchema={schema}
          onSubmit={async (values) => {
            await ApiService.updateTurf(id, {
              title: values.title,
              location: values.location,
              price: Number(values.price),
              description: values.description,
            });
            navigate("/admin");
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
              <Field as="textarea" rows="3" name="description" className="form-control" placeholder="Description" />
              <ErrorMessage name="description" component="div" className="text-danger"/>
            </div>
            <div className="col-12 d-flex gap-2">
              <button type="submit" className="btn btn-primary">Save</button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
            </div>
          </Form>
        </Formik>
      </div>
    </>
  );
}
