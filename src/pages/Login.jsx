import { useFormik } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../services/userapi";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/authSlice";

export default function Login() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // ✅ Mutation setup
  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      console.log("✅ Login response:", data);
      const user = data?.user || data;

      if (data?.token && user?.role) {
        // ✅ Store in Redux
        dispatch(
          loginSuccess({
            token: data.token,
            role: user.role,
            userId: user._id || user.userId || user.id,
          })
        );

        // ✅ Role-based login flow
        const role = user.role;
        if (role === "admin") {
          navigate("/admin/dashboard");
        } else if (role === "teacher") {
          navigate("/teacher/dashboard");
        } else if (role === "child") {
          // 👇 Store the childId for profile access
          const childId = user._id || user.userId || user.id;
          if (childId) {
            localStorage.setItem("childId", childId);
          }
          navigate("/child/dashboard");
        } else {
          navigate("/");
        }

        setMessage("Login successful!");
      } else {
        setMessage("Login failed: Invalid response from server");
      }
    },
    onError: (error) => {
      console.error("❌ Login error:", error);
      setMessage(error.response?.data?.message || "Login failed");
    },
  });

  // ✅ Validation schema
  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  // ✅ Formik setup
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setMessage("");
      try {
        await mutation.mutateAsync(values);
      } catch (err) {
        console.error(err);
      }
    },
  });

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
      <div className="card shadow-lg border-0" style={{ maxWidth: "450px", width: "100%", borderRadius: "15px" }}>
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <i className="bi bi-person-circle-fill text-primary" style={{ fontSize: "3rem" }}></i>
            <h2 className="card-title mt-3 fw-bold text-primary">Welcome Back</h2>
            <p className="text-muted">Sign in to your account</p>
          </div>

          <form onSubmit={formik.handleSubmit}>
            {/* Email Field */}
            <div className="mb-4">
              <label htmlFor="email" className="form-label fw-semibold">
                <i className="bi bi-envelope-fill me-2 text-primary"></i>Email Address
              </label>
              <input
                type="email"
                className="form-control form-control-lg border-0 shadow-sm"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                style={{ borderRadius: "10px" }}
              />
              {formik.touched.email && formik.errors.email && (
                <div className="text-danger mt-1 small">{formik.errors.email}</div>
              )}
            </div>

            {/* Password Field */}
            <div className="mb-4">
              <label htmlFor="password" className="form-label fw-semibold">
                <i className="bi bi-lock-fill me-2 text-primary"></i>Password
              </label>
              <input
                type="password"
                className="form-control form-control-lg border-0 shadow-sm"
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                style={{ borderRadius: "10px" }}
              />
              {formik.touched.password && formik.errors.password && (
                <div className="text-danger mt-1 small">{formik.errors.password}</div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-primary btn-lg w-100 fw-bold shadow-sm"
              disabled={mutation.isLoading}
              style={{ borderRadius: "10px" }}
            >
              {mutation.isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Signing in...
                </>
              ) : (
                <>
                  <i className="bi bi-box-arrow-in-right me-2"></i>Sign In
                </>
              )}
            </button>
          </form>

          {/* Alert Message */}
          {message && (
            <div
              className={`alert mt-4 ${
                mutation.isError ? "alert-danger" : "alert-success"
              } border-0 shadow-sm`}
              style={{ borderRadius: "10px" }}
            >
              <i
                className={`bi ${
                  mutation.isError ? "bi-exclamation-triangle-fill" : "bi-check-circle-fill"
                } me-2`}
              ></i>
              {message}
            </div>
          )}

          {/* Signup Link */}
          <div className="text-center mt-4">
            <p className="text-muted mb-0">
              Don't have an account?{" "}
              <a href="/Register" className="text-primary fw-semibold text-decoration-none">
                Sign up
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
