import { useState } from "react";
import { loginUser } from "../../api/authApi";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";

const styles = `
  /* ── LOGIN CARD ── */
  .login-card {
    width: 100%;
    max-width: 420px;
    animation: loginCardIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes loginCardIn {
    from { opacity: 0; transform: translateY(28px) scale(0.97); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  /* Header */
  .login-eyebrow {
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
  .login-title {
    font-size: 1.9rem;
    font-weight: 800;
    color: #0D0B1F;
    letter-spacing: -0.03em;
    margin-bottom: 0.35rem;
    animation: fadeUp 0.5s 0.2s ease both;
    opacity: 0;
    animation-fill-mode: forwards;
  }
  .login-sub {
    font-size: 0.9rem;
    color: #94A3B8;
    margin-bottom: 2rem;
    animation: fadeUp 0.5s 0.25s ease both;
    opacity: 0;
    animation-fill-mode: forwards;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── FIELD ── */
  .login-field {
    margin-bottom: 1rem;
    position: relative;
    animation: fadeUp 0.5s ease both;
    opacity: 0;
    animation-fill-mode: forwards;
  }
  .login-field:nth-of-type(1) { animation-delay: 0.3s; }
  .login-field:nth-of-type(2) { animation-delay: 0.38s; }

  .login-label {
    display: block;
    font-size: 0.8rem;
    font-weight: 600;
    color: #475569;
    margin-bottom: 6px;
    letter-spacing: 0.02em;
  }

  .login-input {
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
  .login-input::placeholder { color: #CBD5E1; }
  .login-input:hover {
    border-color: #C4B5FD;
  }
  .login-input:focus {
    border-color: #6C63FF;
    box-shadow: 0 0 0 4px rgba(108,99,255,0.1);
    transform: translateY(-1px);
  }

  /* Password toggle */
  .login-input-wrap {
    position: relative;
  }
  .login-pw-toggle {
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
  .login-pw-toggle:hover { color: #6C63FF; }

  /* Forgot password */
  .login-forgot {
    display: flex;
    justify-content: flex-end;
    margin-top: 6px;
  }
  .login-forgot a {
    font-size: 0.78rem;
    color: #94A3B8;
    text-decoration: none;
    transition: color 0.2s;
  }
  .login-forgot a:hover { color: #6C63FF; }

  /* ── SUBMIT BUTTON ── */
  .login-btn-wrap {
    margin-top: 1.5rem;
    animation: fadeUp 0.5s 0.46s ease both;
    opacity: 0;
    animation-fill-mode: forwards;
  }
  .login-btn {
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
  .login-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(255,255,255,0);
    transition: background 0.2s;
  }
  .login-btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 28px rgba(108,99,255,0.45);
  }
  .login-btn:hover:not(:disabled)::after { background: rgba(255,255,255,0.07); }
  .login-btn:active:not(:disabled) { transform: scale(0.98); }
  .login-btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  /* Loading spinner inside button */
  .login-spinner {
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

  /* ── DIVIDER ── */
  .login-divider {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 1.5rem 0;
    animation: fadeUp 0.5s 0.52s ease both;
    opacity: 0;
    animation-fill-mode: forwards;
  }
  .login-divider-line {
    flex: 1;
    height: 1px;
    background: #E2E8F0;
  }
  .login-divider span {
    font-size: 0.75rem;
    color: #94A3B8;
    font-weight: 500;
    white-space: nowrap;
  }

  /* ── FOOTER ── */
  .login-footer {
    text-align: center;
    font-size: 0.875rem;
    color: #94A3B8;
    animation: fadeUp 0.5s 0.58s ease both;
    opacity: 0;
    animation-fill-mode: forwards;
  }
  .login-footer a {
    color: #6C63FF;
    font-weight: 600;
    text-decoration: none;
    transition: color 0.2s;
  }
  .login-footer a:hover { color: #4B44CC; }
`;

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await loginUser(formData);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      toast.success("Welcome back!");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="login-card">
        <p className="login-eyebrow">Welcome back</p>
        <h2 className="login-title">Log in to TalentAI</h2>
        <p className="login-sub">Enter your credentials to continue</p>

        <form onSubmit={handleSubmit} noValidate>

          {/* Email */}
          <div className="login-field">
            <label className="login-label" htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              name="email"
              placeholder="you@example.com"
              className="login-input"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="login-field">
            <label className="login-label" htmlFor="login-password">Password</label>
            <div className="login-input-wrap">
              <input
                id="login-password"
                type={showPw ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                className="login-input"
                style={{ paddingRight: "44px" }}
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="login-pw-toggle"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? "Hide password" : "Show password"}
              >
                {showPw ? "🙈" : "👁️"}
              </button>
            </div>
            <div className="login-forgot">
              <a href="#">Forgot password?</a>
            </div>
          </div>

          {/* Submit */}
          <div className="login-btn-wrap">
            <button type="submit" className="login-btn" disabled={loading}>
              {loading && <span className="login-spinner" />}
              {loading ? "Logging in…" : "Log in"}
            </button>
          </div>

        </form>

        <div className="login-divider">
          <div className="login-divider-line" />
          <span>Don't have an account?</span>
          <div className="login-divider-line" />
        </div>

        <p className="login-footer">
          <Link to="/signup">Create a free account →</Link>
        </p>
      </div>
    </>
  );
}

export default Login;