import { useFormik } from "formik";
import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import { createComplaint } from "../services/userapi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateComplaint() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: createComplaint,
    onSuccess: () => {
      setMessage("Complaint submitted successfully!");
    },
    onError: () => {
      setMessage("Failed to submit complaint. Try again.");
    },
  });

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Title is required"),
      description: Yup.string().required("Description is required"),
    }),
    onSubmit: async (values) => {
      try {
        await mutation.mutateAsync(values);
      } catch (error) {
        console.log(error);
      }
    },
  });

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card p-4 shadow-lg" style={{ maxWidth: "500px", width: "100%" }}>
        <h2 className="text-center mb-4 fw-bold text-primary">File a Complaint</h2>

        <form onSubmit={formik.handleSubmit}>
          {/* Title */}
          <div className="mb-3">
            <label>Complaint Title</label>
            <input
              name="title"
              className="form-control"
              onChange={formik.handleChange}
              value={formik.values.title}
            />
            {formik.touched.title && formik.errors.title && (
              <div className="text-danger small">{formik.errors.title}</div>
            )}
          </div>

          {/* Description */}
          <div className="mb-3">
            <label>Description</label>
            <textarea
              name="description"
              className="form-control"
              rows="4"
              onChange={formik.handleChange}
              value={formik.values.description}
            />
            {formik.touched.description && formik.errors.description && (
              <div className="text-danger small">{formik.errors.description}</div>
            )}
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={mutation.isLoading}
          >
            {mutation.isLoading ? "Submitting..." : "Submit Complaint"}
          </button>
        </form>

        {/* View Complaints button */}
        <button
          className="btn btn btn-primary w-100 mt-3"
          onClick={() => navigate("/viewOwnComplaint")}
        >
          View Your Complaints
        </button>

        {message && <div className="alert alert-info mt-3">{message}</div>}
      </div>
    </div>
  );
}
