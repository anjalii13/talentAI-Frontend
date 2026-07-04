import { Outlet } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap');

  .auth-root {
    min-height: 100vh;
    display: flex;
    font-family: 'Inter', sans-serif;
    background: #F8F7FF;
  }

  /* ── LEFT PANEL ── */
  .auth-panel {
    width: 50%;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 3rem 3.5rem;
    background: #0D0B1F;
    overflow: hidden;
  }

  /* Mesh gradient orbs */
  .auth-panel-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    pointer-events: none;
  }
  .auth-panel-orb-1 {
    width: 420px;
    height: 420px;
    background: radial-gradient(circle, rgba(108,99,255,0.55), transparent 70%);
    top: -120px;
    left: -100px;
    animation: orbDrift1 12s ease-in-out infinite;
  }
  .auth-panel-orb-2 {
    width: 320px;
    height: 320px;
    background: radial-gradient(circle, rgba(139,92,246,0.35), transparent 70%);
    bottom: 60px;
    right: -80px;
    animation: orbDrift2 16s ease-in-out infinite;
  }
  .auth-panel-orb-3 {
    width: 200px;
    height: 200px;
    background: radial-gradient(circle, rgba(255,101,132,0.2), transparent 70%);
    bottom: 200px;
    left: 60px;
    animation: orbDrift1 10s ease-in-out infinite reverse;
  }

  @keyframes orbDrift1 {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33%       { transform: translate(20px, -30px) scale(1.06); }
    66%       { transform: translate(-15px, 15px) scale(0.96); }
  }
  @keyframes orbDrift2 {
    0%, 100% { transform: translate(0, 0) scale(1); }
    50%       { transform: translate(-25px, 20px) scale(1.08); }
  }

  /* Grid overlay texture */
  .auth-panel-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
  }

  .auth-panel-content {
    position: relative;
    z-index: 1;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  /* Logo mark */
  .auth-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 3.5rem;
    animation: fadeSlideUp 0.7s ease both;
  }
  .auth-logo-mark {
    width: 40px;
    height: 40px;
    border-radius: 12px;
    background: linear-gradient(135deg, #6C63FF, #8B5CF6);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    box-shadow: 0 4px 16px rgba(108,99,255,0.5);
  }
  .auth-logo-text {
    font-size: 1.15rem;
    font-weight: 700;
    color: #fff;
    letter-spacing: -0.01em;
  }

  .auth-panel-headline {
    font-size: 2.6rem;
    font-weight: 800;
    line-height: 1.15;
    color: #fff;
    letter-spacing: -0.03em;
    margin-bottom: 1rem;
    animation: fadeSlideUp 0.7s 0.1s ease both;
    opacity: 0;
    animation-fill-mode: forwards;
  }
  .auth-panel-headline span {
    background: linear-gradient(135deg, #A78BFA, #818CF8);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .auth-panel-sub {
    font-size: 1rem;
    color: rgba(255,255,255,0.5);
    line-height: 1.65;
    max-width: 360px;
    animation: fadeSlideUp 0.7s 0.2s ease both;
    opacity: 0;
    animation-fill-mode: forwards;
  }

  /* Feature pills */
  .auth-features {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 2.5rem;
  }
  .auth-feature {
    display: flex;
    align-items: center;
    gap: 12px;
    opacity: 0;
    animation: fadeSlideUp 0.6s ease both;
    animation-fill-mode: forwards;
  }
  .auth-feature:nth-child(1) { animation-delay: 0.3s; }
  .auth-feature:nth-child(2) { animation-delay: 0.42s; }
  .auth-feature:nth-child(3) { animation-delay: 0.54s; }

  .auth-feature-icon {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.95rem;
    flex-shrink: 0;
    backdrop-filter: blur(4px);
  }
  .auth-feature-text {
    font-size: 0.9rem;
    color: rgba(255,255,255,0.65);
    font-weight: 500;
  }

  /* Social proof at bottom */
  .auth-social-proof {
    position: relative;
    z-index: 1;
    border-top: 1px solid rgba(255,255,255,0.08);
    padding-top: 1.5rem;
    animation: fadeSlideUp 0.7s 0.65s ease both;
    opacity: 0;
    animation-fill-mode: forwards;
  }
  .auth-social-proof p {
    font-size: 0.82rem;
    color: rgba(255,255,255,0.3);
    margin: 0;
    font-style: italic;
  }
  .auth-avatars {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-bottom: 8px;
  }
  .auth-avatar {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 2px solid #0D0B1F;
    font-size: 0.65rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: -8px;
    color: white;
  }
  .auth-avatar:first-child { margin-left: 0; }

  /* ── RIGHT PANEL ── */
  .auth-right {
    width: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #F8F7FF;
    padding: 2rem;
    animation: fadeIn 0.5s ease both;
  }

  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  /* Responsive */
  @media (max-width: 991px) {
    .auth-panel { display: none; }
    .auth-right  { width: 100%; background: #fff; }
  }
`;

const features = [
  { icon: "🔍", text: "Search and discover professionals by skill" },
  { icon: "🤖", text: "Analyze resumes with AI-powered insights" },
  { icon: "🚀", text: "Showcase your projects and expertise" }
];

const avatars = [
  { initials: "AK", bg: "#6C63FF" },
  { initials: "MR", bg: "#8B5CF6" },
  { initials: "PS", bg: "#A78BFA" },
  { initials: "JT", bg: "#818CF8" },
];

function AuthLayout() {
  return (
    <>
      <style>{styles}</style>
      <div className="auth-root">

        {/* ── LEFT PANEL ── */}
        <div className="auth-panel">
          <div className="auth-panel-orb auth-panel-orb-1" />
          <div className="auth-panel-orb auth-panel-orb-2" />
          <div className="auth-panel-orb auth-panel-orb-3" />
          <div className="auth-panel-grid" />

          <div className="auth-panel-content">
            <div className="auth-logo">
              <div className="auth-logo-mark">⚡</div>
              <span className="auth-logo-text">TalentAI</span>
            </div>

            <h1 className="auth-panel-headline">
              Hire smarter.<br />
              <span>Get discovered.</span>
            </h1>

            <p className="auth-panel-sub">
              AI-powered professional profiles, resume intelligence, and talent discovery — all in one place.
            </p>

            <div className="auth-features">
              {features.map(({ icon, text }) => (
                <div className="auth-feature" key={text}>
                  <div className="auth-feature-icon">{icon}</div>
                  <span className="auth-feature-text">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="auth-social-proof">
            <div className="auth-avatars">
              {avatars.map(({ initials, bg }) => (
                <div className="auth-avatar" key={initials} style={{ background: bg }}>
                  {initials}
                </div>
              ))}
            </div>
            <p>Trusted by 100+ professionals already on the platform</p>
          </div>
        </div>

        {/* ── RIGHT PANEL (login / signup rendered here) ── */}
        <div className="auth-right">
          <Outlet />
        </div>

      </div>
    </>
  );
}

export default AuthLayout;