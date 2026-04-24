import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllMembers } from "../api";

const API_BASE = "http://localhost:5000";

export default function ViewMembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchMembers() {
      try {
        const res = await getAllMembers();
        setMembers(res.data.data);
      } catch (err) {
        setError("Failed to load members. Make sure the backend server is running.");
      } finally {
        setLoading(false);
      }
    }
    fetchMembers();
  }, []);

  if (loading) {
    return (
      <div className="loader-wrap">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>👥 Team Members</h1>
        <p>
          {members.length > 0
            ? `${members.length} member${members.length !== 1 ? "s" : ""} registered`
            : "No members yet"}
        </p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {members.length === 0 && !error ? (
        <div className="empty-state">
          <div className="empty-icon">👤</div>
          <p>No team members found. Add your first member!</p>
          <button className="btn btn-primary" onClick={() => navigate("/add")}>
            ➕ Add Member
          </button>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "flex-end" }}>
            <button className="btn btn-primary" onClick={() => navigate("/add")}>
              ➕ Add Member
            </button>
          </div>

          <div className="members-grid">
            {members.map((member) => (
              <div key={member._id} className="member-card">
                {member.image ? (
                  <img
                    src={`${API_BASE}/uploads/${member.image}`}
                    alt={member.name}
                    className="member-avatar"
                  />
                ) : (
                  <div className="member-avatar-placeholder">
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <h3>{member.name}</h3>
                <span className="role-badge">{member.role}</span>
                <p className="reg-no">🎓 {member.registerNumber}</p>
                <button
                  className="btn btn-primary"
                  style={{ width: "100%", justifyContent: "center" }}
                  onClick={() => navigate(`/members/${member._id}`)}
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
