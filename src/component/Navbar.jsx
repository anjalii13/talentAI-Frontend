import { useState, useEffect, useRef } from "react";

import { Link, useNavigate, useLocation } from "react-router-dom";

import { MdHomeFilled, MdPerson, MdWork, MdBookmark, MdLogout, MdClose } from "react-icons/md";

const styles = `

  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');



  /* ── NAVBAR ── */

  .nav-root {

    position: sticky; top: 0; z-index: 1000;

    background: #fff;

    border-bottom: 1px solid rgba(0,0,0,0.08);

    font-family: 'Inter', sans-serif;

  }

  .nav-inner {

    max-width: 1100px; margin: 0 auto;

    padding: 0 1.25rem;

    height: 56px;

    display: flex; align-items: center; justify-content: space-between; gap: 1rem;

  }



  /* Logo */

  .nav-logo {

    font-size: 1.25rem; font-weight: 800; color: #0A66C2;

    text-decoration: none; letter-spacing: -0.03em; flex-shrink: 0;

    display: flex; align-items: center; gap: 6px;

  }

  .nav-logo:hover { color: #084FA1; }

  .nav-logo-mark {

    width: 30px; height: 30px; border-radius: 8px;

    background: linear-gradient(135deg, #0A66C2, #6C63FF);

    display: flex; align-items: center; justify-content: center;

    font-size: 0.85rem; color: #fff;

  }



  /* Nav links */

  .nav-links {

    display: flex; align-items: center; gap: 4px;

    list-style: none; margin: 0; padding: 0;

  }

  .nav-link-item a {

    display: flex; flex-direction: column; align-items: center; gap: 2px;

    padding: 0 14px; height: 56px; justify-content: center;

    text-decoration: none; color: #666;

    font-size: 0.72rem; font-weight: 500;

    border-bottom: 2px solid transparent;

    transition: color 0.15s, border-color 0.15s;

    white-space: nowrap;

  }

  .nav-link-item a .nl-icon { font-size: 1.1rem; line-height: 1; }

  .nav-link-item a:hover  { color: #000; border-bottom-color: #000; }

  .nav-link-item a.active { color: #000; border-bottom-color: #000; font-weight: 600; }



  /* Right side */

  .nav-right { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }



  .nav-avatar-btn {

    display: flex; flex-direction: column; align-items: center; gap: 1px;

    background: none; border: none; cursor: pointer; padding: 6px 10px;

    border-radius: 6px; height: 56px; justify-content: center;

    transition: background 0.15s;

  }

  .nav-avatar-btn:hover { background: #F3F2EF; }

  .nav-avatar {

    width: 28px; height: 28px; border-radius: 50%;

    background: linear-gradient(135deg, #0A66C2, #6C63FF);

    display: flex; align-items: center; justify-content: center;

    font-size: 0.7rem; font-weight: 700; color: #fff;

  }

  .nav-avatar-label { font-size: 0.68rem; font-weight: 500; color: #666; font-family: 'Inter', sans-serif; }



  /* Dropdown */

  .nav-dropdown-wrap { position: relative; }

  .nav-dropdown {

    position: absolute; top: calc(100% + 4px); right: 0;

    width: 220px;

    background: #fff; border-radius: 10px;

    box-shadow: 0 4px 24px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.06);

    padding: 6px 0; z-index: 200;

    animation: ddIn 0.18s ease both;

  }

  @keyframes ddIn { from{opacity:0;transform:translateY(-6px)} to{opacity:1;transform:translateY(0)} }



  .nav-dd-header { padding: 12px 16px 10px; border-bottom: 1px solid #F0F0F0; }

  .nav-dd-name   { font-size: 0.88rem; font-weight: 700; color: #000; margin: 0 0 1px; }

  .nav-dd-sub    { font-size: 0.74rem; color: #999; margin: 0; }



  .nav-dd-item {

    display: flex; align-items: center; gap: 10px;

    padding: 9px 16px; text-decoration: none;

    color: #333; font-size: 0.82rem; font-weight: 500; font-family: 'Inter', sans-serif;

    transition: background 0.12s;

    cursor: pointer; background: none; border: none; width: 100%; text-align: left;

  }

  .nav-dd-item:hover { background: #F3F2EF; color: #000; }

  .nav-dd-icon { font-size: 0.9rem; width: 18px; text-align: center; }



  .nav-dd-divider { height: 1px; background: #F0F0F0; margin: 4px 0; }



  .nav-dd-logout { color: #B00020 !important; }

  .nav-dd-logout:hover { background: #FFF5F5 !important; }



  /* Mobile hamburger */

  .nav-hamburger {

    display: none; background: none; border: none;

    padding: 6px 8px; border-radius: 6px; cursor: pointer;

    color: #444; font-size: 1.1rem;

    transition: background 0.15s;

  }

  .nav-hamburger:hover { background: #F3F2EF; }



  @media (max-width: 640px) {

    .nav-links      { display: none; }

    .nav-hamburger  { display: flex; align-items: center; }

  }



  /* ── MOBILE DRAWER ── */

  .nav-overlay {

    position: fixed; inset: 0; background: rgba(0,0,0,0.4);

    z-index: 1040; animation: fadeIn 0.2s ease both;

  }

  @keyframes fadeIn { from{opacity:0} to{opacity:1} }



  .nav-drawer {

    position: fixed; top: 0; left: 0;

    width: 280px; height: 100vh;

    background: #fff; z-index: 1050;

    display: flex; flex-direction: column;

    box-shadow: 4px 0 24px rgba(0,0,0,0.12);

    animation: drawerIn 0.25s cubic-bezier(0.22,1,0.36,1) both;

    font-family: 'Inter', sans-serif;

  }

  @keyframes drawerIn { from{transform:translateX(-100%)} to{transform:translateX(0)} }



  .nav-drawer-head {

    padding: 1.25rem 1.25rem 1rem;

    border-bottom: 1px solid #F0F0F0;

    display: flex; align-items: center; gap: 10px;

  }

  .nav-drawer-avatar {

    width: 44px; height: 44px; border-radius: 50%; flex-shrink: 0;

    background: linear-gradient(135deg, #0A66C2, #6C63FF);

    display: flex; align-items: center; justify-content: center;

    font-size: 1rem; font-weight: 700; color: #fff;

  }

  .nav-drawer-name { font-size: 0.92rem; font-weight: 700; color: #000; margin: 0; }

  .nav-drawer-sub  { font-size: 0.75rem; color: #999; margin: 0; }



  .nav-drawer-links { flex: 1; padding: 8px 0; overflow-y: auto; }

  .nav-drawer-item {

    display: flex; align-items: center; gap: 12px;

    padding: 11px 1.25rem; text-decoration: none;

    color: #333; font-size: 0.88rem; font-weight: 500;

    transition: background 0.12s;

  }

  .nav-drawer-item:hover { background: #F3F2EF; color: #000; }

  .nav-drawer-item.active { color: #0A66C2; font-weight: 600; background: #EEF3FB; }

  .nav-drawer-icon { font-size: 1rem; width: 22px; text-align: center; }



  .nav-drawer-footer {

    padding: 1rem 1.25rem;

    border-top: 1px solid #F0F0F0;

  }

  .nav-logout-btn {

    width: 100%; padding: 10px; border-radius: 8px;

    border: 1.5px solid #FFCDD2; background: #fff; color: #B00020;

    font-size: 0.82rem; font-weight: 700; font-family: 'Inter', sans-serif;

    cursor: pointer; transition: background 0.15s;

  }

  .nav-logout-btn:hover { background: #FFF5F5; }

`;



const NAV_LINKS = [
  { to: "/",            icon: <MdHomeFilled size={20} />,  label: "Home"    },
  { to: "/my-profiles", icon: <MdPerson size={20} />,      label: "Profile" },
  { to: "/jobs",        icon: <MdWork size={20} />,        label: "Jobs"    },
  { to: "/saved-jobs",  icon: <MdBookmark size={20} />,    label: "Saved"   },
];



function Navbar() {

  const navigate  = useNavigate();

  const location  = useLocation();

  const [showDrawer,   setShowDrawer]   = useState(false);

  const [showDropdown, setShowDropdown] = useState(false);

  const dropRef = useRef(null);



  const token = localStorage.getItem("token");

  const user  = JSON.parse(localStorage.getItem("user") || "null");



  const logout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/login");

  };

<Link
  to="/saved-jobs"
  className="nav-dd-item"
  onClick={() =>
    setShowDropdown(false)
  }
>
  <span className="nav-dd-icon">
    🔖
  </span>

  Saved Jobs
</Link>

  // Close dropdown on outside click

  useEffect(() => {

    const handler = (e) => {

      if (dropRef.current && !dropRef.current.contains(e.target)) {

        setShowDropdown(false);

      }

    };

    document.addEventListener("mousedown", handler);

    return () => document.removeEventListener("mousedown", handler);

  }, []);



  const initial = user?.name?.charAt(0)?.toUpperCase();



  return (

    <>

      <style>{styles}</style>

      <nav className="nav-root">

        <div className="nav-inner">



          {/* Logo */}

          <Link to="/" className="nav-logo">



            TalentAI

          </Link>



          {/* Center nav links (desktop) */}

          {token && (

            <ul className="nav-links">

              {NAV_LINKS.map(({ to, icon, label }) => (

                <li className="nav-link-item" key={to}>

                  <Link to={to} className={location.pathname === to ? "active" : ""}>

                    <span className="nl-icon">{icon}</span>

                    {label}

                  </Link>

                </li>

              ))}

            </ul>

          )}



          {/* Right side */}

          {token ? (

            <div className="nav-right">

              {/* Avatar dropdown */}

              <div className="nav-dropdown-wrap" ref={dropRef}>

                <button

                  className="nav-avatar-btn"

                  onClick={() => setShowDropdown(v => !v)}

                  type="button"

                >

                  <div className="nav-avatar">{initial}</div>

                  <span className="nav-avatar-label">Me ▾</span>

                </button>



                {showDropdown && (

                  <div className="nav-dropdown">

                    <div className="nav-dd-header">

                      <p className="nav-dd-name">{user?.name}</p>

                      <p className="nav-dd-sub">Welcome back</p>

                    </div>

                    <Link to="/my-profiles" className="nav-dd-item" onClick={() => setShowDropdown(false)}>

                      <span className="nav-dd-icon"><MdPerson size={20} /></span> View Profile

                    </Link>

                    <Link to="/jobs" className="nav-dd-item" onClick={() => setShowDropdown(false)}>

                      <span className="nav-dd-icon"><MdWork size={20} /></span> Jobs

                    </Link>

                    <div className="nav-dd-divider" />

                    <button className="nav-dd-item nav-dd-logout" onClick={logout}>

                      <span className="nav-dd-icon"><MdLogout size={16}/></span> Sign out

                    </button>

                  </div>

                )}

              </div>



              {/* Mobile hamburger */}

              <button className="nav-hamburger" onClick={() => setShowDrawer(true)} type="button">

                ☰

              </button>

            </div>

          ) : (

            <div className="nav-right">

              <Link to="/login"  style={{fontSize:"0.82rem",fontWeight:600,color:"#0A66C2",textDecoration:"none",padding:"7px 14px",borderRadius:"99px",border:"1.5px solid #0A66C2",transition:"background 0.15s"}} onMouseOver={e=>e.target.style.background="#EEF3FB"} onMouseOut={e=>e.target.style.background="transparent"}>Sign in</Link>

              <Link to="/signup" style={{fontSize:"0.82rem",fontWeight:700,color:"#fff",textDecoration:"none",padding:"7px 16px",borderRadius:"99px",background:"#0A66C2",transition:"background 0.15s"}} onMouseOver={e=>e.target.style.background="#084FA1"} onMouseOut={e=>e.target.style.background="#0A66C2"}>Join now</Link>

            </div>

          )}



        </div>

      </nav>



      {/* Mobile Drawer */}

      {showDrawer && (

        <>

          <div className="nav-overlay" onClick={() => setShowDrawer(false)} />

          <div className="nav-drawer">

            <div className="nav-drawer-head">

              <div className="nav-drawer-avatar">{initial}</div>

              <div>

                <p className="nav-drawer-name">{user?.name}</p>

                <p className="nav-drawer-sub">Welcome back</p>

              </div>

            </div>



            <div className="nav-drawer-links">

              {NAV_LINKS.map(({ to, icon, label }) => (

                <Link

                  key={to}

                  to={to}

                  className={`nav-drawer-item ${location.pathname === to ? "active" : ""}`}

                  onClick={() => setShowDrawer(false)}

                >

                  <span className="nav-drawer-icon">{icon}</span>

                  {label}

                </Link>

              ))}

            </div>



            <div className="nav-drawer-footer">

              <button className="nav-logout-btn" onClick={logout}>Sign out</button>

            </div>

          </div>

        </>

      )}

    </>

  );

}



export default Navbar;