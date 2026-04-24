import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addMember } from "../api";

const ROLES = [
  "Team Lead",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "UI/UX Designer",
  "Database Engineer",
  "DevOps Engineer",
  "QA Tester",
  "Project Manager",
];

const DEPARTMENTS = [
  "Computer Science and Engineering",
  "Information Technology",
  "Electronics and Communication",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "AI & Data Science",
];

export default function AddMemberPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    registerNumber: "",
    role: "",
    email: "",
    phone: "",
    department: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // { type: 'success'|'error', msg }
  const [loading, setLoading] = useState(false);

  /* ─ Validation ─ */
  function validate() {
    const errs = {};

    // Name – letters and spaces only
    if (!form.name.trim()) {
      errs.name = "Name is required.";
    } else if (!/^[A-Za-z\s]+$/.test(form.name)) {
      errs.name = "Name must contain only letters and spaces.";
    }

    // Register Number – alphanumeric (letters + numbers), no spaces/symbols
    if (!form.registerNumber.trim()) {
      errs.registerNumber = "Register number is required.";
    } else if (!/^[A-Za-z0-9]+$/.test(form.registerNumber)) {
      errs.registerNumber =
        "Register number must be alphanumeric (letters and numbers only, no spaces or symbols).";
    }

    if (!form.role) errs.role = "Role is required.";

    if (!form.email.trim()) {
      errs.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      errs.email = "Enter a valid email address.";
    }

    if (form.phone && !/^[0-9]{10}$/.test(form.phone)) {
      errs.phone = "Phone must be exactly 10 digits.";
    }

    return errs;
  }

  /* ─ Handlers ─ */
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => formData.append(k, v));
      if (image) formData.append("image", image);

      await addMember(formData);
      setStatus({ type: "success", msg: "✅ Member added successfully!" });

      // Reset form
      setForm({ name: "", registerNumber: "", role: "", email: "", phone: "", department: "" });
      setImage(null);
      setPreview(null);
      setErrors({});

      setTimeout(() => navigate("/members"), 1500);
    } catch (err) {
      const msg =
        err.response?.data?.message || "Something went wrong. Please try again.";
      setStatus({ type: "error", msg: `❌ ${msg}` });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Add New Member</h1>
        <p>Fill in the details below to register a team member.</p>
      </div>

      <div className="form-card">
        {status && (
          <div className={`alert alert-${status.type}`}>{status.msg}</div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">

            {/* Name */}
            <div className="form-group">
              <label>Full Name <span className="required">*</span></label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Arun Kumar"
                className={errors.name ? "error" : ""}
              />
              <span className="form-hint">Letters and spaces only</span>
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            {/* Register Number */}
            <div className="form-group">
              <label>Register Number <span className="required">*</span></label>
              <input
                type="text"
                name="registerNumber"
                value={form.registerNumber}
                onChange={handleChange}
                placeholder="e.g. RA2111003010001"
                className={errors.registerNumber ? "error" : ""}
              />
              <span className="form-hint">Alphanumeric only (letters + numbers)</span>
              {errors.registerNumber && (
                <span className="error-text">{errors.registerNumber}</span>
              )}
            </div>

            {/* Role */}
            <div className="form-group">
              <label>Role <span className="required">*</span></label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className={errors.role ? "error" : ""}
              >
                <option value="">-- Select Role --</option>
                {ROLES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
              {errors.role && <span className="error-text">{errors.role}</span>}
            </div>

            {/* Department */}
            <div className="form-group">
              <label>Department</label>
              <select name="department" value={form.department} onChange={handleChange}>
                <option value="">-- Select Department --</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            {/* Email */}
            <div className="form-group">
              <label>Email <span className="required">*</span></label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="e.g. arun@srmist.edu.in"
                className={errors.email ? "error" : ""}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            {/* Phone */}
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="10-digit number"
                maxLength={10}
                className={errors.phone ? "error" : ""}
              />
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>

            {/* Image Upload */}
            <div className="form-group full-width">
              <label>Profile Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
              <span className="form-hint">JPEG / PNG / WEBP – max 5 MB</span>
              {preview && (
                <div className="image-preview-box">
                  <img src={preview} alt="Preview" />
                  <span style={{ color: "#718096", fontSize: "0.9rem" }}>
                    Preview
                  </span>
                </div>
              )}
            </div>

          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/members")}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Saving…" : "➕ Add Member"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
