import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AIChatModal from "../component/AIChatModal";
import { getProfileById } from "../../api/profileApi";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  .pd { font-family:'Inter',sans-serif; background:#F3F2EF; min-height:100vh; padding:2rem 1rem 6rem; animation:pdIn 0.4s ease both; }
  @keyframes pdIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

  .pd-inner { max-width:960px; margin:0 auto; }

  /* ── HEADER CARD ── */
  .pd-head {
    background:#fff; border-radius:12px; padding:1.75rem 2rem;
    box-shadow:0 0 0 1px rgba(0,0,0,0.08),0 2px 8px rgba(0,0,0,0.04);
    margin-bottom:10px; display:flex; align-items:flex-start;
    justify-content:space-between; gap:1.25rem;
    animation:cardIn 0.4s ease both;
  }
  .pd-head-left { display:flex; align-items:flex-start; gap:1.1rem; }

  .pd-avatar {
    width:72px; height:72px; border-radius:50%; flex-shrink:0;
    background:linear-gradient(135deg,#0A66C2,#6C63FF);
    display:flex; align-items:center; justify-content:center;
    font-size:1.6rem; font-weight:700; color:#fff;
    box-shadow:0 2px 10px rgba(10,102,194,0.25);
  }
  .pd-name     { font-size:1.2rem; font-weight:700; color:#000; margin:0 0 3px; }
  .pd-title    { font-size:0.9rem; color:#444; margin:0 0 5px; font-weight:500; }
  .pd-meta     { font-size:0.8rem; color:#777; display:flex; align-items:center; gap:6px; flex-wrap:wrap; }
  .pd-dot      { color:#CCC; }
  .pd-exp-badge {
    display:inline-flex; align-items:center; gap:4px;
    padding:2px 9px; border-radius:99px;
    background:#EEF3FB; color:#0A66C2;
    font-size:0.72rem; font-weight:600;
  }

  .pd-ask-btn {
    padding:9px 20px; border-radius:99px; border:none;
    background:linear-gradient(135deg,#0A66C2,#6C63FF);
    color:#fff; font-size:0.82rem; font-weight:700;
    font-family:'Inter',sans-serif; cursor:pointer; flex-shrink:0;
    box-shadow:0 3px 14px rgba(10,102,194,0.35);
    display:flex; align-items:center; gap:6px;
    transition:transform 0.15s, box-shadow 0.15s;
  }
  .pd-ask-btn:hover { transform:translateY(-2px); box-shadow:0 6px 20px rgba(10,102,194,0.4); }

  /* ── GRID ── */
  .pd-grid {
    display:grid; grid-template-columns:1fr 300px; gap:10px; align-items:start;
  }
  @media(max-width:720px){ .pd-grid{ grid-template-columns:1fr; } }
.pd-info-grid {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.pd-info-item {
  padding-bottom: 12px;
  border-bottom: 1px solid #F0F0F0;
}

.pd-info-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.pd-info-label {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #999;
  margin-bottom: 4px;
}

.pd-info-value {
  font-size: 0.9rem;
  font-weight: 500;
  color: #222;
  margin: 0;
}

.pd-info-empty {
  font-size: 0.85rem;
  color: #B0B0B0;
  font-style: italic;
  margin: 0;
}
  /* ── CARD ── */
  .pd-card {
    background:#fff; border-radius:12px; padding:1.4rem 1.75rem;
    box-shadow:0 0 0 1px rgba(0,0,0,0.08),0 2px 8px rgba(0,0,0,0.04);
    margin-bottom:10px;
    animation:cardIn 0.45s ease both; opacity:0; animation-fill-mode:forwards;
    transition:box-shadow 0.2s;
  }
  .pd-card:hover { box-shadow:0 0 0 1px rgba(0,0,0,0.1),0 4px 16px rgba(0,0,0,0.07); }
  .pd-card:nth-child(1){animation-delay:.08s}
  .pd-card:nth-child(2){animation-delay:.15s}
  .pd-card:nth-child(3){animation-delay:.1s}
  .pd-card:nth-child(4){animation-delay:.18s}
  @keyframes cardIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }

  .pd-card-title {
    font-size:0.68rem; font-weight:700; text-transform:uppercase;
    letter-spacing:0.09em; color:#999; margin-bottom:1rem;
  }

  /* About */
  .pd-bio { font-size:0.9rem; color:#333; line-height:1.7; margin:0; }

  /* ── PROJECTS ── */
  .pd-proj { padding:0.9rem 0; border-bottom:1px solid #F0F0F0; }
  .pd-proj:first-of-type { padding-top:0; }
  .pd-proj:last-of-type  { border-bottom:none; padding-bottom:0; }
  .pd-proj-row  { display:flex; gap:11px; align-items:flex-start; }
  .pd-proj-ico  {
    width:36px; height:36px; border-radius:8px; flex-shrink:0;
    background:#F3F2EF; display:flex; align-items:center; justify-content:center; font-size:0.95rem;
  }
  .pd-proj-name { font-size:0.9rem; font-weight:700; color:#111; margin:0 0 3px; }
  .pd-proj-desc { font-size:0.82rem; color:#666; line-height:1.5; margin:0 0 7px; }
  .pd-tag { display:inline-block; padding:2px 9px; border-radius:5px; background:#F3F2EF; color:#555; font-size:0.7rem; font-weight:600; margin-right:4px; margin-bottom:2px; }
  .pd-muted { font-size:0.82rem; color:#C0C0C0; font-style:italic; margin:0; }

  /* ── SKILLS ── */
  .pd-pill {
    display:inline-block; padding:5px 13px; border-radius:99px;
    background:#EEF3FB; color:#0A66C2; border:1px solid #C5D8F0;
    font-size:0.78rem; font-weight:600;
    transition:background 0.15s,transform 0.18s;
  }
  .pd-pill:hover { background:#D9EBFA; transform:translateY(-2px); }

  /* ── RESUME ── */
  .pd-resume-row {
    display:flex; align-items:center; gap:10px; padding:0.8rem 1rem;
    border-radius:10px; border:1px solid #E5E5E5; margin-bottom:0.75rem;
    transition:border-color 0.15s,box-shadow 0.15s;
    flex-wrap:wrap;
  }
  .pd-resume-row:hover { border-color:#0A66C2; box-shadow:0 2px 8px rgba(10,102,194,0.1); }
  .pd-resume-ico {
    width:34px; height:34px; border-radius:8px; flex-shrink:0;
    background:linear-gradient(135deg,#0A66C2,#6C63FF);
    display:flex; align-items:center; justify-content:center; color:#fff; font-size:0.85rem;
  }
  .pd-resume-name { font-size:0.83rem; font-weight:600; color:#111; margin:0; }
  .pd-resume-sub  { font-size:0.7rem; color:#AAA; margin:0; }
  .pd-view-btn {
    padding:6px 16px; border-radius:99px;
    border:1.5px solid #0A66C2; background:#fff; color:#0A66C2;
    font-size:0.76rem; font-weight:700; font-family:'Inter',sans-serif;
    text-decoration:none; cursor:pointer; white-space:nowrap;
    transition:background 0.15s;
  }
  .pd-view-btn:hover { background:#EEF3FB; color:#0A66C2; }

  /* ── FLOATING AI ── */
  .pd-float {
    position:fixed; bottom:2rem; right:2rem; z-index:100;
    padding:12px 22px; border-radius:99px; border:none;
    background:linear-gradient(135deg,#0A66C2,#6C63FF);
    color:#fff; font-size:0.85rem; font-weight:700;
    font-family:'Inter',sans-serif; cursor:pointer;
    box-shadow:0 6px 24px rgba(10,102,194,0.4);
    display:flex; align-items:center; gap:7px;
    transition:transform 0.2s,box-shadow 0.2s;
    animation:floatIn 0.5s 0.4s ease both; opacity:0; animation-fill-mode:forwards;
  }
  .pd-float:hover { transform:translateY(-3px); box-shadow:0 10px 32px rgba(10,102,194,0.5); }
  @keyframes floatIn { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }

  /* loader */
  .pd-loader { display:flex;justify-content:center;align-items:center;min-height:60vh;gap:5px; }
  .pd-dot { width:7px;height:7px;border-radius:50%;background:#0A66C2;animation:dot 1.2s ease-in-out infinite; }
  .pd-dot:nth-child(2){animation-delay:.2s} .pd-dot:nth-child(3){animation-delay:.4s}
  @keyframes dot { 0%,100%{transform:scale(0.6);opacity:0.3} 50%{transform:scale(1.1);opacity:1} }
`;

function ProfileDetails() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAI, setShowAI] = useState(false);

  useEffect(() => { fetchProfile(); }, []);

  const fetchProfile = async () => {
    try {
      const res = await getProfileById(id);
      setProfile(res.data.profile);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <><style>{styles}</style>
      <div className="pd-loader"><div className="pd-dot" /><div className="pd-dot" /><div className="pd-dot" /></div></>
  );

  return (
    <>
      <style>{styles}</style>
      <div className="pd">
        <div className="pd-inner">

          {/* HEADER */}
          <div className="pd-head">
            <div className="pd-head-left">
              <div className="pd-avatar">
                {profile.User?.name?.charAt(0)?.toUpperCase()}
              </div>
              <div>
                <p className="pd-name">
                  {profile.User?.name}
                </p>

                <p className="pd-title">
                  {profile.currentPosition ||
                    profile.title}
                </p>

                {profile.currentCompany && (
                  <p
                    style={{
                      margin: "0 0 6px",
                      color: "#555",
                      fontSize: "14px",
                      fontWeight: "500"
                    }}
                  >
                    {profile.currentCompany}
                  </p>
                )}

                {profile.education && (
                  <p
                    style={{
                      margin: "0 0 8px",
                      color: "#777",
                      fontSize: "13px"
                    }}
                  >
                    🎓 {profile.education}
                  </p>
                )}
                <div
                  style={{
                    display: "flex",
                    gap: "12px",
                    flexWrap: "wrap",
                    marginBottom: "8px"
                  }}
                >
                  {profile.linkedinUrl && (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        color: "#0A66C2",
                        fontSize: "13px",
                        textDecoration: "none",
                        fontWeight: "600"
                      }}
                    >
                      LinkedIn
                    </a>
                  )}

                  {profile.githubUrl && (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        color: "#24292e",
                        fontSize: "13px",
                        textDecoration: "none",
                        fontWeight: "600"
                      }}
                    >
                      GitHub
                    </a>
                  )}
                </div>
                <div className="pd-meta">
                  {profile.location && (
                    <span>
                      📍 {profile.location}
                    </span>
                  )}
                  {profile.currentCompany && (
                    <>
                      <span className="pd-dot">·</span>
                      <span>
                        🏢 {profile.currentCompany}
                      </span>
                    </>
                  )}
                  <span className="pd-dot">·</span>
                  <span className="pd-exp-badge">💼 {profile.experienceYears}+ yrs exp</span>
                  <span className="pd-dot">·</span>

                  {profile.isPublic ? (
                    <span
                      style={{
                        background: "#E8F5E9",
                        color: "#2E7D32",
                        padding: "3px 10px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "600"
                      }}
                    >
                      🟢 Open To Work
                    </span>
                  ) : (
                    <span
                      style={{
                        background: "#F5F5F5",
                        color: "#616161",
                        padding: "3px 10px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "600"
                      }}
                    >
                      🔒 Private Profile
                    </span>)}
                </div>
              </div>
            </div>
            <button className="pd-ask-btn" onClick={() => setShowAI(true)}>
              🤖 Ask AI
            </button>
          </div>

          {/* GRID */}
          <div className="pd-grid">
            <div className="pd-card">

  <p className="pd-card-title">
    Professional Information
  </p>

  <div className="pd-info-grid">

    <div className="pd-info-item">
      <p className="pd-info-label">
        Current Position
      </p>

      {profile.currentPosition ? (
        <p className="pd-info-value">
          {profile.currentPosition}
        </p>
      ) : (
        <p className="pd-info-empty">
          Not specified
        </p>
      )}
    </div>

    <div className="pd-info-item">
      <p className="pd-info-label">
        Current Company
      </p>

      {profile.currentCompany ? (
        <p className="pd-info-value">
          {profile.currentCompany}
        </p>
      ) : (
        <p className="pd-info-empty">
          Not specified
        </p>
      )}
    </div>

    <div className="pd-info-item">
      <p className="pd-info-label">
        Experience
      </p>

      <p className="pd-info-value">
        {profile.experienceYears} Years
      </p>
    </div>

    <div className="pd-info-item">
      <p className="pd-info-label">
        Education
      </p>

      {profile.education ? (
        <p className="pd-info-value">
          {profile.education}
        </p>
      ) : (
        <p className="pd-info-empty">
          Not specified
        </p>
      )}
    </div>

  </div>

</div>
            {/* LEFT */}
            <div>
              {/* About */}
              <div className="pd-card">
                <p className="pd-card-title">About</p>
                <p className="pd-bio">{profile.bio || <span className="pd-muted">No bio added</span>}</p>
              </div>

              {/* Projects */}
              <div className="pd-card">
                <p className="pd-card-title">Projects</p>
                {profile.Projects?.length > 0 ? (
                  profile.Projects.map(project => (
                    <div key={project.id} className="pd-proj">
                      <div className="pd-proj-row">
                        <div className="pd-proj-ico">🚀</div>
                        <div>
                          <p className="pd-proj-name">{project.title}</p>
                          <p className="pd-proj-desc">{project.description}</p>
                          {project.techStack && project.techStack.split(",").map(t => (
                            <span key={t} className="pd-tag">{t.trim()}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="pd-muted">No projects added</p>
                )}
              </div>
            </div>

            {/* RIGHT */}
            <div>
              {/* Skills */}
              <div className="pd-card">
                <p className="pd-card-title">Skills</p>
                <div className="d-flex flex-wrap gap-2">
                  {profile.Skills?.length > 0 ? (
                    profile.Skills.map(skill => (
                      <span key={skill.id} className="pd-pill">{skill.name}</span>
                    ))
                  ) : (
                    <p className="pd-muted">No skills added</p>
                  )}
                </div>
              </div>

              {/* Resume */}
              <div className="pd-card">
                <p className="pd-card-title">Resume</p>
                {profile.Resume ? (
                  <div className="pd-resume-row">
                    <div className="pd-resume-ico">📄</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p className="pd-resume-name">{profile.Resume.fileName || "Resume"}</p>
                      <p className="pd-resume-sub">Ready to view</p>
                    </div>
                    <a
                      className="pd-view-btn"
                      href={`http://localhost:5003/${profile.Resume.filePath}`}
                      target="_blank"
                      rel="noreferrer"
                      style={{ marginLeft: "auto", flexShrink: 0 }}
                    >
                      View
                    </a>
                  </div>
                ) : (
                  <p className="pd-muted">No resume uploaded</p>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Floating AI Button */}
        <button className="pd-float" onClick={() => setShowAI(true)}>
          🤖 Ask AI about {profile.User?.name?.split(" ")[0]}
        </button>

        <AIChatModal
          show={showAI}
          onHide={() => setShowAI(false)}
          profileId={profile.id}
          candidateName={profile.User?.name}
        />
      </div>
    </>
  );
}

export default ProfileDetails;