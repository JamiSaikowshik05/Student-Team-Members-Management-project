import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="home-hero">
        <div className="hero-icon">🎓</div>
        <h1>Student Team Members</h1>
        <p className="subtitle">
          Manage your SRM project team — add members, view profiles, and keep
          everyone's details in one place.
        </p>
        <div className="home-actions">
          <button className="btn btn-primary" onClick={() => navigate("/add")}>
            ➕ Add Member
          </button>
          <button className="btn btn-secondary" onClick={() => navigate("/members")}>
            👥 View Members
          </button>
        </div>
      </div>

      <div className="home-card-row">
        <div className="info-card">
          <div className="card-icon">📝</div>
          <h3>Add Members</h3>
          <p>Fill out the form to register a new team member with their profile photo.</p>
        </div>
        <div className="info-card">
          <div className="card-icon">👀</div>
          <h3>View All</h3>
          <p>Browse the full list of team members with their name, role and photo.</p>
        </div>
        <div className="info-card">
          <div className="card-icon">🔍</div>
          <h3>Member Details</h3>
          <p>Click any member to see their complete profile, contact info, and more.</p>
        </div>
      </div>
    </div>
  );
}
