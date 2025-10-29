import { useFormik } from "formik";
import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import { registerChild } from "../services/userapi"; // ✅ make sure path is correct
import { useState } from "react";

export default function ChildRegister() {
  const [message, setMessage] = useState("");

  const mutation = useMutation({
    mutationFn: registerChild,
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      age: "",
      gender: "",
      guardian_name: "",
      address: "",
      mob_no: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string().min(6).required("Password is required"),
      age: Yup.number().required("Age is required").positive().integer(),
      gender: Yup.string().required("Gender is required"),
      guardian_name: Yup.string().required("Guardian name is required"),
      address: Yup.string().required("Address is required"),
      mob_no: Yup.string()
        .matches(/^[0-9]{10}$/, "Must be a valid 10-digit number")
        .required("Mobile number is required"),
    }),
    onSubmit: async(values) => {
      try {
          const data= await mutation.mutateAsync(values);
          alert('hfdjhfkfdgjk')
      } catch (error) {
        console.log(error)
      }
   
    },
  });

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card p-4 shadow-lg" style={{ maxWidth: "500px", width: "100%" }}>
        <h2 className="text-center mb-4 fw-bold text-primary">Child Registration</h2>
        <form onSubmit={formik.handleSubmit}>
          {/* Username */}
          <div className="mb-3">
            <label>Username</label>
            <input
              name="name"
              className="form-control"
              onChange={formik.handleChange}
              value={formik.values.username}
            />
            {formik.touched.username && formik.errors.username && (
              <div className="text-danger small">{formik.errors.username}</div>
            )}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label>Email</label>
            <input
              name="email"
              type="email"
              className="form-control"
              onChange={formik.handleChange}
              value={formik.values.email}
            />
            {formik.touched.email && formik.errors.email && (
              <div className="text-danger small">{formik.errors.email}</div>
            )}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label>Password</label>
            <input
              name="password"
              type="password"
              className="form-control"
              onChange={formik.handleChange}
              value={formik.values.password}
            />
            {formik.touched.password && formik.errors.password && (
              <div className="text-danger small">{formik.errors.password}</div>
            )}
          </div>

          {/* Age */}
          <div className="mb-3">
            <label>Age</label>
            <input
              name="age"
              type="number"
              className="form-control"
              onChange={formik.handleChange}
              value={formik.values.age}
            />
            {formik.touched.age && formik.errors.age && (
              <div className="text-danger small">{formik.errors.age}</div>
            )}
          </div>

          {/* Gender */}
          <div className="mb-3">
            <label>Gender</label>
            <select
              name="gender"
              className="form-select"
              onChange={formik.handleChange}
              value={formik.values.gender}
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {formik.touched.gender && formik.errors.gender && (
              <div className="text-danger small">{formik.errors.gender}</div>
            )}
          </div>

          {/* Guardian */}
          <div className="mb-3">
            <label>Guardian Name</label>
            <input
              name="guardian_name"
              className="form-control"
              onChange={formik.handleChange}
              value={formik.values.guardian_name}
            />
            {formik.touched.guardian_name && formik.errors.guardian_name && (
              <div className="text-danger small">{formik.errors.guardian_name}</div>
            )}
          </div>

          {/* Address */}
          <div className="mb-3">
            <label>Address</label>
            <textarea
              name="address"
              className="form-control"
              onChange={formik.handleChange}
              value={formik.values.address}
            />
            {formik.touched.address && formik.errors.address && (
              <div className="text-danger small">{formik.errors.address}</div>
            )}
          </div>

          {/* Mobile */}
          <div className="mb-3">
            <label>Mobile Number</label>
            <input
              name="mob_no"
              className="form-control"
              onChange={formik.handleChange}
              value={formik.values.mob_no}
            />
            {formik.touched.mob_no && formik.errors.mob_no && (
              <div className="text-danger small">{formik.errors.mob_no}</div>
            )}
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={mutation.isLoading}>
            {mutation.isLoading ? "Registering..." : "Register"}
          </button>
        </form>

        {message && <div className="alert alert-info mt-3">{message}</div>}
      </div>
    </div>
  );
}
