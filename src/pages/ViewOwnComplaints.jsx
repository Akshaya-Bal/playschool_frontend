import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getOwnComplaints, deleteComplaintById } from "../services/userapi";
import { useNavigate } from "react-router-dom";

export default function ViewOwnComplaints() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // ✅ Fetch user's complaints
  const { data, isLoading, isError } = useQuery({
    queryKey: ["ownComplaints"],
    queryFn: getOwnComplaints,
  });

  // ✅ Delete complaint mutation
  const deleteMutation = useMutation({
    mutationFn: (id) => deleteComplaintById(id),
    onSuccess: () => {
      alert("Complaint deleted successfully ✅");
      queryClient.invalidateQueries(["ownComplaints"]);
    },
    onError: () => {
      alert("Failed to delete complaint ❌");
    },
  });

  // ✅ Handle delete click
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this complaint?")) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading)
    return (
      <div className="d-flex flex-column align-items-center justify-content-center vh-100 bg-light">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3 text-primary fw-semibold">Loading your complaints...</p>
      </div>
    );

  if (isError)
    return (
      <div className="alert alert-danger text-center mt-5">
        Failed to load complaints. Please try again later.
      </div>
    );

  return (
    <div
      className="container-fluid py-5"
      style={{
        background: "linear-gradient(135deg, #e3f2fd, #ffffff)",
        minHeight: "100vh",
      }}
    >
      <div className="text-center mb-5">
        <h2 className="fw-bold display-6 text-primary text-shadow">
          My Complaints
        </h2>
        <p className="text-secondary">
          View, manage, or delete your complaints anytime.
        </p>
      </div>

      {data && data.length > 0 ? (
        <div className="row justify-content-center">
          {data.map((complaint) => (
            <div key={complaint._id} className="col-md-6 col-lg-4 mb-4">
              <div
                className="card border-0 shadow-lg h-100"
                style={{
                  borderRadius: "15px",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  background: "white",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0, 123, 255, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 10px rgba(0, 123, 255, 0.1)";
                }}
              >
                <div className="card-body">
                  <h5 className="card-title fw-bold text-primary">
                    {complaint.title}
                  </h5>
                  <p className="card-text text-secondary">
                    {complaint.description}
                  </p>

                  <p className="small text-muted mb-2">
                    <strong>Date:</strong>{" "}
                    {new Date(complaint.createdAt).toLocaleString()}
                  </p>

                  <div className="mt-3 p-2 rounded-3" style={{ background: "#f1f7ff" }}>
                    <p
                      className={`fw-semibold mb-0 ${
                        complaint.response
                          ? "text-success"
                          : "text-secondary fst-italic"
                      }`}
                    >
                      {complaint.response
                        ? `Response: ${complaint.response}`
                        : "No reply yet"}
                    </p>
                  </div>

                  {/* Delete Button */}
                  <div className="mt-4 text-end">
                    <button
                      className="btn btn-outline-danger btn-sm px-3 fw-semibold"
                      onClick={() => handleDelete(complaint._id)}
                      disabled={deleteMutation.isLoading}
                    >
                      🗑 Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          className="alert alert-info text-center fw-semibold mx-auto"
          style={{
            maxWidth: "600px",
            backgroundColor: "#e3f2fd",
            borderColor: "#90caf9",
            color: "#0d6efd",
          }}
        >
          You haven't filed any complaints yet 💬
        </div>
      )}

      <div className="text-center mt-5">
        <button
          className="btn btn-outline-primary px-4 py-2 rounded-pill fw-semibold shadow-sm"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
      </div>
    </div>
  );
}
