import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";   // ✅ ADD THIS
import { getComplaints, replyComplaint, deleteComplaint } from "../services/adminapi";

export default function ViewComplaints() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();   // ✅ ADD THIS
  
  const [replyText, setReplyText] = useState("");
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["complaints"],
    queryFn: getComplaints,
  });

  const replyMutation = useMutation({
    mutationFn: replyComplaint,
    onSuccess: () => {
      alert("Reply sent successfully!");
      queryClient.invalidateQueries(["complaints"]);
      setSelectedComplaint(null);
      setReplyText("");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteComplaint,
    onSuccess: () => {
      alert("Complaint deleted!");
      queryClient.invalidateQueries(["complaints"]);
    },
  });

  if (isLoading) return <div className="text-center mt-5">Loading complaints...</div>;
  if (isError) return <div className="text-center mt-5 text-danger">Failed to load complaints.</div>;

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 fw-bold text-primary">All Complaints</h2>

      {data?.length === 0 ? (
        <div className="alert alert-info text-center">No complaints found.</div>
      ) : (
        <div className="row">
          {data.map((complaint) => (
            <div className="col-md-6 mb-4" key={complaint._id}>
              <div className="card shadow-sm p-3">
                
                {/* 🟢 CLICKABLE TITLE TO DETAILS PAGE */}
                <h5
                  className="text-primary fw-bold"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate(`/complaints/${complaint._id}`)}
                >
                  {complaint.title}
                </h5>

                <p className="text-muted">{complaint.description.substring(0, 100)}...</p>
                <small className="text-secondary">
                  Submitted on: {new Date(complaint.createdAt).toLocaleDateString()}
                </small>

                {/* ✅ Show Admin Reply if Exists */}
                {complaint.response && (
                  <div className="mt-3 p-2 border rounded bg-light">
                    <strong className="text-success">Admin Reply:</strong>
                    <p className="mb-0">{complaint.response}</p>
                  </div>
                )}

                {/* Reply Section */}
                {selectedComplaint === complaint._id ? (
                  <div className="mt-3">
                    <textarea
                      className="form-control mb-2"
                      placeholder="Write your reply..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                    />
                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={() =>
                        replyMutation.mutate({ id: complaint._id, response: replyText })
                      }
                    >
                      Send Reply
                    </button>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => setSelectedComplaint(null)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="mt-3">
                    <button
                      className="btn btn-primary btn-sm me-2"
                      onClick={() => setSelectedComplaint(complaint._id)}
                    >
                      Reply
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteMutation.mutate(complaint._id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
