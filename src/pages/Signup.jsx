import { useState } from "react";
import { signupUser } from "../../api/authApi";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";

const styles = `
  .signup-card {
    width: 100%;
    max-width: 420px;
    animation: signupCardIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes signupCardIn {
    from { opacity: 0; transform: translateY(28px) scale(0.97); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  .signup-eyebrow {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #6C63FF;
    margin-bottom: 0.5rem;
    animation: fadeUp 0.5s 0.15s ease both;
    opacity: 0;
    animation-fill-mode: forwards;
  }
  .signup-title {
    font-size: 1.9rem;
    font-weight: 800;
    color: #0D0B1F;
    letter-spacing: -0.03em;
    margin-bottom: 0.35rem;
    animation: fadeUp 0.5s 0.2s ease both;
    opacity: 0;
    animation-fill-mode: forwards;
  }
  .signup-sub {
    font-size: 0.9rem;
    color: #94A3B8;
    margin-bottom: 1.75rem;
    animation: fadeUp 0.5s 0.25s ease both;
    opacity: 0;
    animation-fill-mode: forwards;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── FIELDS ── */
  .signup-field {
    margin-bottom: 1rem;
    position: relative;
    opacity: 0;
    animation: fadeUp 0.5s ease both;
    animation-fill-mode: forwards;
  }
  .signup-field:nth-of-type(1) { animation-delay: 0.3s; }
  .signup-field:nth-of-type(2) { animation-delay: 0.38s; }
  .signup-field:nth-of-type(3) { animation-delay: 0.46s; }

  .signup-label {
    display: block;
    font-size: 0.8rem;
    font-weight: 600;
    color: #475569;
    margin-bottom: 6px;
    letter-spacing: 0.02em;
  }

  .signup-input {
    width: 100%;
    padding: 13px 16px;
    border: 1.5px solid #E2E8F0;
    border-radius: 12px;
    font-size: 0.95rem;
    font-family: 'Inter', sans-serif;
    color: #0D0B1F;
    background: #fff;
    outline: none;
    transition: border-color 0.22s, box-shadow 0.22s, transform 0.22s;
    -webkit-appearance: none;
  }
  .signup-input::placeholder { color: #CBD5E1; }
  .signup-input:hover  { border-color: #C4B5FD; }
  .signup-input:focus  {
    border-color: #6C63FF;
    box-shadow: 0 0 0 4px rgba(108,99,255,0.1);
    transform: translateY(-1px);
  }

  /* Password field */
  .signup-input-wrap { position: relative; }
  .signup-pw-toggle {
    position: absolute;
    right: 14px;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    color: #94A3B8;
    font-size: 1rem;
    line-height: 1;
    transition: color 0.2s;
  }
  .signup-pw-toggle:hover { color: #6C63FF; }

  /* Password strength bar */
  .signup-strength {
    margin-top: 8px;
    opacity: 0;
    transform: translateY(4px);
    transition: opacity 0.25s, transform 0.25s;
  }
  .signup-strength.visible {
    opacity: 1;
    transform: translateY(0);
  }
  .signup-strength-track {
    height: 3px;
    border-radius: 10px;
    background: #E2E8F0;
    overflow: hidden;
  }
  .signup-strength-fill {
    height: 100%;
    border-radius: 10px;
    transition: width 0.4s cubic-bezier(0.34,1.56,0.64,1), background 0.4s;
  }
  .signup-strength-label {
    font-size: 0.72rem;
    font-weight: 600;
    margin-top: 4px;
    transition: color 0.3s;
  }

  /* ── TERMS ── */
  .signup-terms {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin: 1.25rem 0 0;
    opacity: 0;
    animation: fadeUp 0.5s 0.54s ease both;
    animation-fill-mode: forwards;
  }
  .signup-terms input[type="checkbox"] {
    width: 16px;
    height: 16px;
    margin-top: 2px;
    accent-color: #6C63FF;
    cursor: pointer;
    flex-shrink: 0;
  }
  .signup-terms label {
    font-size: 0.8rem;
    color: #94A3B8;
    line-height: 1.5;
    cursor: pointer;
  }
  .signup-terms a {
    color: #6C63FF;
    text-decoration: none;
    font-weight: 600;
  }
  .signup-terms a:hover { color: #4B44CC; }

  /* ── SUBMIT ── */
  .signup-btn-wrap {
    margin-top: 1.25rem;
    opacity: 0;
    animation: fadeUp 0.5s 0.6s ease both;
    animation-fill-mode: forwards;
  }
  .signup-btn {
    width: 100%;
    padding: 14px;
    border-radius: 12px;
    border: none;
    background: linear-gradient(135deg, #6C63FF 0%, #8B5CF6 100%);
    color: #fff;
    font-size: 0.95rem;
    font-weight: 700;
    font-family: 'Inter', sans-serif;
    letter-spacing: 0.02em;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(108,99,255,0.35);
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .signup-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(255,255,255,0);
    transition: background 0.2s;
  }
  .signup-btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 28px rgba(108,99,255,0.45);
  }
  .signup-btn:hover:not(:disabled)::after { background: rgba(255,255,255,0.07); }
  .signup-btn:active:not(:disabled) { transform: scale(0.98); }
  .signup-btn:disabled { opacity: 0.65; cursor: not-allowed; }

  .signup-spinner {
    display: inline-block;
    width: 16px;
    height: 16px;
    border: 2px solid rgba(255,255,255,0.4);
    border-top-color: #fff;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
    vertical-align: middle;
    margin-right: 8px;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* ── DIVIDER + FOOTER ── */
  .signup-divider {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 1.5rem 0;
    opacity: 0;
    animation: fadeUp 0.5s 0.66s ease both;
    animation-fill-mode: forwards;
  }
  .signup-divider-line { flex: 1; height: 1px; background: #E2E8F0; }
  .signup-divider span { font-size: 0.75rem; color: #94A3B8; font-weight: 500; white-space: nowrap; }

  .signup-footer {
    text-align: center;
    font-size: 0.875rem;
    color: #94A3B8;
    opacity: 0;
    animation: fadeUp 0.5s 0.72s ease both;
    animation-fill-mode: forwards;
  }
  .signup-footer a {
    color: #6C63FF;
    font-weight: 600;
    text-decoration: none;
    transition: color 0.2s;
  }
  .signup-footer a:hover { color: #4B44CC; }
`;

function getStrength(pw) {
  if (!pw) return { score: 0, label: "", color: "" };
  let score = 0;
  if (pw.length >= 8)              score++;
  if (/[A-Z]/.test(pw))           score++;
  if (/[0-9]/.test(pw))           score++;
  if (/[^A-Za-z0-9]/.test(pw))   score++;
  const map = [
    { label: "Too short",  color: "#F87171", width: "15%" },
    { label: "Weak",       color: "#FB923C", width: "33%" },
    { label: "Fair",       color: "#FBBF24", width: "55%" },
    { label: "Good",       color: "#34D399", width: "78%" },
    { label: "Strong",     color: "#6C63FF", width: "100%" },
  ];
  return map[score];
}

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [showPw, setShowPw]     = useState(false);
  const [agreed, setAgreed]     = useState(false);
  const [loading, setLoading]   = useState(false);

  const strength = getStrength(formData.password);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) { toast.error("Please accept the terms to continue."); return; }
    setLoading(true);
    try {
      await signupUser(formData);
      toast.success("Account created!");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="signup-card">

        <p className="signup-eyebrow">Get started free</p>
        <h2 className="signup-title">Create your account</h2>
        <p className="signup-sub">Join TalentAI and get discovered</p>

        <form onSubmit={handleSubmit} noValidate>

          {/* Full name */}
          <div className="signup-field">
            <label className="signup-label" htmlFor="signup-name">Full name</label>
            <input
              id="signup-name"
              type="text"
              name="name"
              placeholder="Alex Kumar"
              className="signup-input"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="signup-field">
            <label className="signup-label" htmlFor="signup-email">Email address</label>
            <input
              id="signup-email"
              type="email"
              name="email"
              placeholder="you@example.com"
              className="signup-input"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="signup-field">
            <label className="signup-label" htmlFor="signup-password">Password</label>
            <div className="signup-input-wrap">
              <input
                id="signup-password"
                type={showPw ? "text" : "password"}
                name="password"
                placeholder="Min. 8 characters"
                className="signup-input"
                style={{ paddingRight: "44px" }}
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="signup-pw-toggle"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? "Hide password" : "Show password"}
              >
                {showPw ? "🙈" : "👁️"}
              </button>
            </div>

            {/* Strength meter */}
            <div className={`signup-strength ${formData.password ? "visible" : ""}`}>
              <div className="signup-strength-track">
                <div
                  className="signup-strength-fill"
                  style={{ width: strength.width || "0%", background: strength.color }}
                />
              </div>
              <p className="signup-strength-label" style={{ color: strength.color }}>
                {strength.label}
              </p>
            </div>
          </div>

          {/* Terms */}
          <div className="signup-terms">
            <input
              type="checkbox"
              id="signup-terms"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <label htmlFor="signup-terms">
              I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
            </label>
          </div>

          {/* Submit */}
          <div className="signup-btn-wrap">
            <button type="submit" className="signup-btn" disabled={loading || !agreed}>
              {loading && <span className="signup-spinner" />}
              {loading ? "Creating account…" : "Create account"}
            </button>
          </div>

        </form>

        <div className="signup-divider">
          <div className="signup-divider-line" />
          <span>Already have an account?</span>
          <div className="signup-divider-line" />
        </div>

        <p className="signup-footer">
          <Link to="/login">Log in instead →</Link>
        </p>

      </div>
    </>
  );
}

export default Signup;