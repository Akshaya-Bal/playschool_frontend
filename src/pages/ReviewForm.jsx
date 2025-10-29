import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { submitReview } from "../services/reviewapi";

export default function ReviewForm() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [hover, setHover] = useState(null);

  const { mutate, isPending, isSuccess, isError, error } = useMutation({
    mutationFn: submitReview,
    onSuccess: () => {
      setRating(0);
      setComment("");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating < 1 || rating > 5) {
      alert("Please select a rating between 1 and 5.");
      return;
    }
    mutate({ rating, comment });
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card shadow-lg border-0" style={{ maxWidth: "550px", borderRadius: "20px" }}>
        <div className="card-body p-4">
          <h2 className="card-title text-center fw-bold text-danger mb-4">
            Share Your Review 💬
          </h2>

          <form onSubmit={handleSubmit}>
            {/* Rating Section */}
            <div className="text-center mb-4">
              <label className="form-label fw-semibold mb-2">Your Rating:</label>
              <div className="d-flex justify-content-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(null)}
                    className="btn border-0 bg-transparent fs-3"
                  >
                    <span
                      style={{
                        color: (hover || rating) >= star ? "#FFD700" : "#E0E0E0",
                        transition: "color 0.2s ease",
                      }}
                    >
                      ★
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Comment Section */}
            <div className="mb-4">
              <label className="form-label fw-semibold">Your Comment:</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows="4"
                placeholder="Write your feedback..."
                className="form-control shadow-sm"
                style={{ borderRadius: "10px" }}
              />
            </div>

            {/* Submit Button */}
            <div className="d-grid">
              <button
                type="submit"
                disabled={isPending}
                className="btn btn-danger fw-semibold py-2"
                style={{ borderRadius: "10px", backgroundColor: "#ff5c8a" }}
              >
                {isPending ? "Submitting..." : "Submit Review"}
              </button>
            </div>

            {/* Status Messages */}
            <div className="mt-3 text-center">
              {isSuccess && (
                <div className="alert alert-success py-2 mb-0" role="alert">
                  ✅ Review submitted successfully!
                </div>
              )}
              {isError && (
                <div className="alert alert-danger py-2 mb-0" role="alert">
                  ❌ {error.response?.data?.message || "Something went wrong."}
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
