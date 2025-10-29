import React, { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getChildById } from "../services/userapi";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaChild, FaVenusMars, FaPhoneAlt, FaHome, FaUserShield } from "react-icons/fa";

export default function ChildProfile() {
  const navigate = useNavigate();
  const childId = localStorage.getItem("childId");

  useEffect(() => {
    if (!childId) {
      navigate("/login", { replace: true });
    }
  }, [childId, navigate]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["child", childId],
    queryFn: () => getChildById(childId),
    enabled: !!childId,
  });

  if (!childId) return <div></div>;

  if (isLoading)
    return <div className="text-center mt-10 text-blue-600 fs-4">Loading your details...</div>;

  if (isError)
    return (
      <div className="text-center mt-10 text-danger fw-bold">
        Failed to load child data.
      </div>
    );

  const { details, age, gender, guardian_name, address, mob_no } = data;

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-100 via-blue-50 to-indigo-200 py-10 px-4 d-flex align-items-center justify-content-center">
      <div className="max-w-3xl w-100 bg-white rounded-4 shadow-lg p-5 border border-light">
        {/* Header */}
        <div className="text-center mb-5">
          <div className="d-inline-block bg-gradient-to-r from-blue-600 to-indigo-600 p-4 rounded-circle shadow">
            <FaUser className="text-white fs-1" />
          </div>
          <h2 className="mt-4 fw-bold text-primary fs-3">
            👋 Welcome, {details?.name}!
          </h2>
          <p className="text-muted mb-0">Your personal profile information</p>
          <div className="mt-2 h-1 w-25 mx-auto bg-primary rounded-pill"></div>
        </div>

        {/* Details Grid */}
        <div className="row gy-4 text-secondary">
          <ProfileField icon={<FaEnvelope />} label="Email" value={details?.email} />
          <ProfileField icon={<FaUserShield />} label="Role" value={details?.role} />
          <ProfileField icon={<FaChild />} label="Age" value={age} />
          <ProfileField icon={<FaVenusMars />} label="Gender" value={gender} />
          <ProfileField icon={<FaUser />} label="Guardian" value={guardian_name} />
          <ProfileField icon={<FaHome />} label="Address" value={address} />
          <ProfileField icon={<FaPhoneAlt />} label="Mobile" value={mob_no} />
        </div>

        {/* Logout Button */}
        <div className="text-center mt-5">
          <button
            onClick={() => {
              localStorage.removeItem("childId");
              navigate("/login", { replace: true });
            }}
            className="btn btn-primary px-5 py-2 shadow-sm rounded-pill fw-semibold hover:shadow-md transition-all duration-200"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

// 🔹 Reusable Field Component
function ProfileField({ icon, label, value }) {
  return (
    <div className="col-12 col-sm-6">
      <div className="d-flex align-items-center gap-3 border p-3 rounded-3 bg-light hover:bg-blue-50 transition-all shadow-sm">
        <div className="bg-primary text-white rounded-circle p-2 d-flex align-items-center justify-content-center">
          {icon}
        </div>
        <div>
          <h6 className="fw-bold mb-0 text-dark">{label}</h6>
          <p className="mb-0 text-muted small">{value || "—"}</p>
        </div>
      </div>
    </div>
  );
}
