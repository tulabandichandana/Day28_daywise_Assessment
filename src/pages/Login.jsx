import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { ApiService } from "../services/ApiService";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const schema = Yup.object({
    email: Yup.string().email("Invalid email").required("Required"),
    password: Yup.string().required("Required")
  });

  return (
    <div className="container mt-5">
      <h2>Login</h2>
      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={schema}
        onSubmit={async ({ email, password }) => {
          const user = await ApiService.login(email, password);
          if (user) {
            localStorage.setItem("user", JSON.stringify(user));
            navigate(user.role === "admin" ? "/admin" : "/user");
          } else {
            alert("Invalid credentials");
          }
        }}
      >
        <Form>
          <div className="mb-3">
            <Field name="email" type="email" placeholder="Email" className="form-control" />
            <ErrorMessage name="email" component="div" className="text-danger"/>
          </div>
          <div className="mb-3">
            <Field name="password" type="password" placeholder="Password" className="form-control" />
            <ErrorMessage name="password" component="div" className="text-danger"/>
          </div>
          <button type="submit" className="btn btn-primary">Login</button>
        </Form>
      </Formik>
    </div>
  );
}
