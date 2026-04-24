import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMemberById, deleteMember } from "../api";

const API_BASE = "http://localhost:5000";

export default function MemberDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function fetchMember() {
      try {
        const res = await getMemberById(id);
        setMember(res.data.data);
      } catch (err) {
        setError("Member not found or server error.");
      } finally {
        setLoading(false);
      }
    }
    fetchMember();
  }, [id]);

  async function handleDelete() {
    if (!window.confirm(`Are you sure you want to remove ${member.name}?`)) return;
    setDeleting(true);
    try {
      await deleteMember(id);
      navigate("/members");
    } catch {
      alert("Failed to delete member.");
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div className="loader-wrap">
        <div className="spinner" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="alert alert-error">{error}</div>
        <button className="btn btn-secondary" onClick={() => navigate("/members")}>
          ← Back to Members
        </button>
      </div>
    );
  }

  const rows = [
    { label: "Register Number", value: member.registerNumber },
    { label: "Role", value: member.role },
    { label: "Department", value: member.department || "—" },
    { label: "Email", value: member.email },
    { label: "Phone", value: member.phone || "—" },
    {
      label: "Joined",
      value: new Date(member.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    },
  ];

  return (
    <div className="container">
      <div style={{ marginBottom: "1.5rem" }}>
        <button className="btn btn-secondary" onClick={() => navigate("/members")}>
          ← Back to Members
        </button>
      </div>

      <div className="detail-card">
        {/* Header */}
        <div className="detail-header">
          {member.image ? (
            <img
              src={`${API_BASE}/uploads/${member.image}`}
              alt={member.name}
            />
          ) : (
            <div className="avatar-ph">
              {member.name.charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <h2>{member.name}</h2>
            <p className="role">{member.role}</p>
          </div>
        </div>

        {/* Info rows */}
        <div className="detail-body">
          {rows.map((row) => (
            <div className="detail-row" key={row.label}>
              <span className="detail-label">{row.label}</span>
              <span className="detail-value">{row.value}</span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="detail-actions">
          <button
            className="btn btn-danger"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? "Removing…" : "🗑 Remove Member"}
          </button>
        </div>
      </div>
    </div>
  );
}
