import {
    Container,
    Row,
    Col,
    Card,
    Form,
    Button
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  body { font-family: 'Inter', sans-serif; background: #F3F2EF; }

  /* ── HERO ── */
  .hero {
    background: #fff;
    border-bottom: 1px solid #E5E5E5;
    padding: 4.5rem 0 4rem;
  }

  .hero-eyebrow {
    display: inline-flex; align-items: center; gap: 7px;
    font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em;
    text-transform: uppercase; color: #0A66C2;
    background: #EEF3FB; border: 1px solid #C5D8F0;
    padding: 5px 13px; border-radius: 99px; margin-bottom: 1.25rem;
    animation: fadeDown 0.5s ease both;
  }

  .hero-title {
    font-size: 3rem; font-weight: 800; line-height: 1.15;
    color: #000; letter-spacing: -0.04em; margin-bottom: 1rem;
    animation: fadeDown 0.55s 0.08s ease both; opacity: 0; animation-fill-mode: forwards;
  }
  .hero-title span {
    background: linear-gradient(135deg, #0A66C2, #6C63FF);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }

  .hero-sub {
    font-size: 1rem; color: #555; line-height: 1.65; max-width: 520px;
    animation: fadeDown 0.55s 0.16s ease both; opacity: 0; animation-fill-mode: forwards;
  }

  @keyframes fadeDown {
    from { opacity:0; transform:translateY(-14px); }
    to   { opacity:1; transform:translateY(0); }
  }

  /* search */
  .hero-search-wrap {
    animation: fadeDown 0.55s 0.24s ease both; opacity: 0; animation-fill-mode: forwards;
  }
  .search-box {
    display: flex; gap: 0; max-width: 540px;
    background: #fff; border: 1.5px solid #D0D5DD;
    border-radius: 10px; overflow: hidden;
    box-shadow: 0 2px 12px rgba(0,0,0,0.07);
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .search-box:focus-within {
    border-color: #0A66C2;
    box-shadow: 0 0 0 3px rgba(10,102,194,0.1), 0 4px 16px rgba(0,0,0,0.08);
  }
  .search-box input {
    flex: 1; border: none; outline: none; padding: 13px 16px;
    font-size: 0.92rem; font-family: 'Inter', sans-serif; color: #111;
    background: transparent;
  }
  .search-box input::placeholder { color: #AAA; }
  .search-box button {
    padding: 12px 22px; border: none; border-left: 1.5px solid #E5E5E5;
    background: #0A66C2; color: #fff; font-size: 0.85rem; font-weight: 700;
    font-family: 'Inter', sans-serif; cursor: pointer; white-space: nowrap;
    transition: background 0.15s;
  }
  .search-box button:hover { background: #084FA1; }

  .hero-quick {
    display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 1rem;
    animation: fadeDown 0.55s 0.32s ease both; opacity: 0; animation-fill-mode: forwards;
  }
  .hero-quick-label { font-size: 0.75rem; color: #999; font-weight: 500; }
  .hero-quick-pill {
    font-size: 0.74rem; font-weight: 600; color: #444;
    background: #F3F2EF; border: 1px solid #E0E0E0; border-radius: 99px;
    padding: 4px 12px; cursor: pointer; text-decoration: none;
    transition: border-color 0.15s, color 0.15s, background 0.15s;
  }
  .hero-quick-pill:hover { border-color: #0A66C2; color: #0A66C2; background: #EEF3FB; }

  /* hero right illustration */
  .hero-visual {
    display: flex; flex-direction: column; gap: 10px;
    animation: fadeUp 0.6s 0.2s ease both; opacity: 0; animation-fill-mode: forwards;
  }
  @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }

  .hv-card {
    background: #fff; border: 1px solid #E5E5E5; border-radius: 12px;
    padding: 14px 16px; display: flex; align-items: center; gap: 12px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .hv-card:hover { transform: translateX(4px); box-shadow: 0 4px 18px rgba(0,0,0,0.09); }
  .hv-avatar {
    width: 40px; height: 40px; border-radius: 50%; flex-shrink: 0;
    background: linear-gradient(135deg, #0A66C2, #6C63FF);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.85rem; font-weight: 700; color: #fff;
  }
  .hv-name  { font-size: 0.85rem; font-weight: 700; color: #111; margin: 0 0 1px; }
  .hv-role  { font-size: 0.72rem; color: #777; margin: 0; }
  .hv-badge {
    margin-left: auto; padding: 3px 10px; border-radius: 99px;
    background: #E6F4EA; color: #1A7F37; font-size: 0.68rem; font-weight: 700;
    flex-shrink: 0;
  }

  /* ── STATS STRIP ── */
  .stats-strip {
    background: #fff; border-top: 1px solid #E5E5E5; border-bottom: 1px solid #E5E5E5;
    padding: 1.5rem 0;
  }
  .stats-inner {
    max-width: 960px; margin: 0 auto; padding: 0 1.5rem;
    display: flex; align-items: center; justify-content: space-around; flex-wrap: wrap; gap: 1rem;
  }
  .stat-item { text-align: center; }
  .stat-num  { font-size: 1.5rem; font-weight: 800; color: #0A66C2; letter-spacing: -0.03em; line-height: 1; }
  .stat-lbl  { font-size: 0.72rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.07em; color: #999; margin-top: 3px; }
  .stat-div  { width: 1px; height: 36px; background: #E5E5E5; }

  /* ── PAGE BODY ── */
  .page-body { background: #F3F2EF; padding: 2.5rem 0 4rem; }

  /* section labels */
  .sec-label {
    font-size: 0.68rem; font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.09em; color: #999; margin-bottom: 1rem;
  }
  .sec-title {
    font-size: 1.15rem; font-weight: 700; color: #000;
    margin-bottom: 1.25rem; letter-spacing: -0.02em;
  }

  /* ── CATEGORY CARDS ── */
  .cat-card {
    background: #fff; border: 1px solid #E5E5E5; border-radius: 12px;
    padding: 1.1rem 1.25rem; cursor: pointer; display: flex; align-items: center;
    justify-content: space-between;
    box-shadow: 0 1px 4px rgba(0,0,0,0.04);
    transition: border-color 0.18s, box-shadow 0.18s, transform 0.18s;
    animation: fadeUp 0.5s ease both; opacity: 0; animation-fill-mode: forwards;
  }
  .cat-card:hover {
    border-color: #0A66C2; box-shadow: 0 4px 18px rgba(10,102,194,0.1);
    transform: translateY(-2px);
  }
  .cat-card-left { display: flex; align-items: center; gap: 10px; }
  .cat-icon { font-size: 1.2rem; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; background: #F3F2EF; border-radius: 8px; }
  .cat-name  { font-size: 0.88rem; font-weight: 600; color: #111; margin: 0; }
  .cat-arrow { color: #BBB; font-size: 0.9rem; transition: color 0.15s, transform 0.15s; }
  .cat-card:hover .cat-arrow { color: #0A66C2; transform: translateX(3px); }

  /* stagger */
  .cat-card:nth-child(1){animation-delay:.04s} .cat-card:nth-child(2){animation-delay:.08s}
  .cat-card:nth-child(3){animation-delay:.12s} .cat-card:nth-child(4){animation-delay:.16s}
  .cat-card:nth-child(5){animation-delay:.20s} .cat-card:nth-child(6){animation-delay:.24s}

  /* ── SKILL PILLS ── */
  .skills-wrap { display: flex; flex-wrap: wrap; gap: 8px; }
  .sk-pill {
    padding: 7px 16px; border-radius: 99px;
    border: 1.5px solid #D0D5DD; background: #fff; color: #444;
    font-size: 0.8rem; font-weight: 600; cursor: pointer; font-family: 'Inter', sans-serif;
    transition: border-color 0.15s, color 0.15s, background 0.15s, transform 0.18s;
  }
  .sk-pill:hover { border-color: #0A66C2; color: #0A66C2; background: #EEF3FB; transform: translateY(-2px); }

  /* ── HOW IT WORKS ── */
  .hiw-card {
    background: #fff; border: 1px solid #E5E5E5; border-radius: 12px;
    padding: 1.5rem; text-align: center;
    box-shadow: 0 1px 4px rgba(0,0,0,0.04);
    transition: box-shadow 0.2s, transform 0.2s;
  }
  .hiw-card:hover { box-shadow: 0 6px 20px rgba(0,0,0,0.07); transform: translateY(-3px); }
  .hiw-num  { width: 36px; height: 36px; border-radius: 50%; background: #EEF3FB; color: #0A66C2; font-size: 0.85rem; font-weight: 800; display: flex; align-items: center; justify-content: center; margin: 0 auto 0.85rem; }
  .hiw-title { font-size: 0.9rem; font-weight: 700; color: #111; margin-bottom: 6px; }
  .hiw-desc  { font-size: 0.8rem; color: #777; line-height: 1.55; margin: 0; }

  /* ── CTA STRIP ── */
  .cta-strip {
    background: #0A66C2; border-radius: 14px; padding: 2.5rem 2rem;
    display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; flex-wrap: wrap;
  }
  .cta-strip h3 { font-size: 1.2rem; font-weight: 800; color: #fff; margin: 0 0 4px; letter-spacing: -0.02em; }
  .cta-strip p  { font-size: 0.85rem; color: rgba(255,255,255,0.7); margin: 0; }
  .cta-btn {
    padding: 11px 24px; border-radius: 99px;
    background: #fff; color: #0A66C2; border: none;
    font-size: 0.85rem; font-weight: 700; font-family: 'Inter', sans-serif; cursor: pointer;
    white-space: nowrap; flex-shrink: 0;
    transition: background 0.15s, transform 0.15s;
  }
  .cta-btn:hover { background: #EEF3FB; transform: translateY(-1px); }

  /* reveal */
  .reveal { opacity:0; transform:translateY(18px); transition:opacity 0.55s ease, transform 0.55s ease; }
  .reveal.visible { opacity:1; transform:translateY(0); }
`;

const CATEGORIES = [
  { label: "Frontend Developer",   icon: "🎨" },
  { label: "Backend Developer",    icon: "⚙️" },
  { label: "Full Stack Developer", icon: "🔷" },
  { label: "Java Developer",       icon: "☕" },
  { label: "Python Developer",     icon: "🐍" },
  { label: "UI UX Designer",       icon: "✏️" },
];

const SKILLS = ["React", "Node.js", "Java", "Python", "MySQL", "AWS"];

const PREVIEW_PROFILES = [
  { initial: "A", name: "Aarav Mehta",   role: "Full Stack Developer · 4 yrs",   status: "Open to work" },
  { initial: "P", name: "Priya Sharma",  role: "Frontend Developer · 3 yrs",     status: "Available" },
  { initial: "R", name: "Rahul Nair",    role: "Python Developer · 6 yrs",       status: "Open to work" },
];

const HOW_IT_WORKS = [
  { step: "01", title: "Search profiles",    desc: "Find candidates by name, skill, role, or project type." },
  { step: "02", title: "Explore their work", desc: "View skills, projects, and resume at a glance." },
  { step: "03", title: "Ask AI",             desc: "Chat with an AI trained on the candidate's profile." },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Home() {
  const navigate = useNavigate();
  useReveal();

  const handleSearch = (e) => {
    e.preventDefault();
    const keyword = e.target.search.value;
    if (!keyword.trim()) return;
    navigate(`/search?q=${keyword}`);
  };

  return (
    <>
      <style>{styles}</style>

      {/* ── HERO ── */}
      <section className="hero">
        <Container>
          <Row className="align-items-center" style={{ gap: "2rem 0" }}>
            <Col lg={6}>
              <div className="hero-eyebrow">⚡ AI-Powered Talent Discovery</div>
              <h1 className="hero-title">
                Find talent that<br /><span>speaks for itself</span>
              </h1>
              <p className="hero-sub">
                Search professional profiles, explore real projects, and chat with an AI trained on each candidate's resume and skills.
              </p>
              <div className="hero-search-wrap mt-4">
                <form onSubmit={handleSearch}>
                  <div className="search-box">
                    <input name="search" placeholder="Search by name, skill, role, or project…" />
                    <button type="submit">Search</button>
                  </div>
                </form>
                <div className="hero-quick mt-3">
                  <span className="hero-quick-label">Popular:</span>
                  {SKILLS.map(s => (
                    <span key={s} className="hero-quick-pill" onClick={() => navigate(`/search?q=${s}`)}>{s}</span>
                  ))}
                </div>
              </div>
            </Col>
            <Col lg={5} className="offset-lg-1 d-none d-lg-block">
              <div className="hero-visual">
                {PREVIEW_PROFILES.map(({ initial, name, role, status }) => (
                  <div className="hv-card" key={name}>
                    <div className="hv-avatar">{initial}</div>
                    <div>
                      <p className="hv-name">{name}</p>
                      <p className="hv-role">{role}</p>
                    </div>
                    <span className="hv-badge">{status}</span>
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ── STATS STRIP ── */}
      <div className="stats-strip">
        <div className="stats-inner">
          <div className="stat-item"><p className="stat-num">100+</p><p className="stat-lbl">Profiles</p></div>
          <div className="stat-div"/>
          <div className="stat-item"><p className="stat-num">500+</p><p className="stat-lbl">Skills listed</p></div>
          <div className="stat-div"/>
          <div className="stat-item"><p className="stat-num">200+</p><p className="stat-lbl">Projects</p></div>
          <div className="stat-div"/>
          <div className="stat-item"><p className="stat-num">AI</p><p className="stat-lbl">Candidate chat</p></div>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="page-body">
        <Container>

          {/* CATEGORIES + HOW IT WORKS side by side */}
          <Row className="g-4 mb-4 reveal">
            <Col lg={7}>
              <p className="sec-label">Browse by role</p>
              <Row className="g-2">
                {CATEGORIES.map(({ label, icon }) => (
                  <Col md={6} key={label}>
                    <div className="cat-card" onClick={() => navigate(`/search?q=${label}`)}>
                      <div className="cat-card-left">
                        <div className="cat-icon">{icon}</div>
                        <p className="cat-name">{label}</p>
                      </div>
                      <span className="cat-arrow">→</span>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>

            <Col lg={5}>
              <p className="sec-label">How it works</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {HOW_IT_WORKS.map(({ step, title, desc }) => (
                  <div className="hiw-card" key={step} style={{ textAlign: "left", display: "flex", alignItems: "flex-start", gap: "12px" }}>
                    <div className="hiw-num" style={{ flexShrink: 0 }}>{step}</div>
                    <div>
                      <p className="hiw-title">{title}</p>
                      <p className="hiw-desc">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Col>
          </Row>

          {/* SKILLS */}
          <div className="reveal" style={{ background: "#fff", borderRadius: "12px", border: "1px solid #E5E5E5", padding: "1.5rem", marginBottom: "1.25rem" }}>
            <p className="sec-label" style={{ marginBottom: "0.75rem" }}>Trending skills</p>
            <div className="skills-wrap">
              {SKILLS.map(skill => (
                <button key={skill} className="sk-pill" onClick={() => navigate(`/search?q=${skill}`)}>{skill}</button>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="reveal cta-strip">
            <div>
              <h3>Ready to get discovered?</h3>
              <p>Create your profile and let AI help recruiters find you.</p>
            </div>
            <button className="cta-btn" onClick={() => navigate("/my-profiles")}>Create your profile</button>
          </div>

        </Container>
      </div>
    </>
  );
}

export default Home;