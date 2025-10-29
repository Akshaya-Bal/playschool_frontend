import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getComplaintById } from "../services/adminapi";

export default function ComplaintDetails() {
  const { id } = useParams();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["complaint", id],
    queryFn: () => getComplaintById(id),
  });

  if (isLoading) return <div className="text-center mt-5">Loading complaint...</div>;
  if (isError) return <div className="text-center mt-5 text-danger">Failed to load</div>;

  return (
    <div className="container py-5">
      <h2 className="text-primary fw-bold mb-3">{data.title}</h2>
      <p className="fs-5">{data.description}</p>

      <hr />

      <h5 className="text-success">Admin Reply:</h5>
      {data.response ? (
        <p className="fs-6">{data.response}</p>
      ) : (
        <p className="text-muted">No reply yet</p>
      )}

      <button className="btn btn-secondary mt-3" onClick={() => window.history.back()}>
        Go Back
      </button>
    </div>
  );
}
