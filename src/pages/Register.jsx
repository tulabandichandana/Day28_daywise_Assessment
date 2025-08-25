import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { ApiService } from "../services/ApiService";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const schema = Yup.object({
    name: Yup.string().required("Name required"),
    email: Yup.string().email("Invalid email").required("Required"),
    password: Yup.string().min(6).required("Required")
  });

  return (
    <div className="container mt-5">
      <h2>Register</h2>
      <Formik
        initialValues={{ name: "", email: "", password: "" }}
        validationSchema={schema}
        onSubmit={async (values) => {
          await ApiService.register(values);
          navigate("/login");
        }}
      >
        <Form>
          <div className="mb-3">
            <Field name="name" placeholder="Name" className="form-control" />
            <ErrorMessage name="name" component="div" className="text-danger"/>
          </div>
          <div className="mb-3">
            <Field name="email" type="email" placeholder="Email" className="form-control" />
            <ErrorMessage name="email" component="div" className="text-danger"/>
          </div>
          <div className="mb-3">
            <Field name="password" type="password" placeholder="Password" className="form-control" />
            <ErrorMessage name="password" component="div" className="text-danger"/>
          </div>
          <button type="submit" className="btn btn-success">Register</button>
        </Form>
      </Formik>
    </div>
  );
}
