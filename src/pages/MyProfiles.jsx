import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { uploadResume } from "../../api/resumeApi";
import { getMyProfile, updateProfile, toggleProfileVisibility } from "../../api/profileApi";
import { FaEdit, FaSave, FaTimes, FaTrash, FaFileAlt, FaMapMarkerAlt, FaBriefcase } from "react-icons/fa";
import { toast } from "react-toastify";
import { deleteSkill } from "../../api/skillApi";
import { deleteProject } from "../../api/projectApi";
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  .mp { font-family:'Inter',sans-serif; background:#F3F2EF; min-height:100vh; padding:2rem 1rem 5rem; animation:mpIn 0.4s ease both; }
  @keyframes mpIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

  /* ── HEADER CARD ── */
  .mp-head {
    background:#fff; border-radius:12px; overflow:hidden;
    margin-bottom:8px;
    box-shadow:0 0 0 1px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04);
    animation:cardIn 0.4s ease both;
  }
  .mp-head-body { padding:1.5rem 1.5rem 1.25rem; }

  .mp-avatar {
    width:72px; height:72px; border-radius:50%;
    background:linear-gradient(135deg,#6C63FF,#8B5CF6);
    display:flex; align-items:center; justify-content:center;
    font-size:1.7rem; margin-bottom:0.9rem;
    box-shadow:0 2px 8px rgba(0,0,0,0.12);
  }

  .mp-name     { font-size:1.15rem; font-weight:700; color:#000; margin:0 0 2px; }
  .mp-headline { font-size:0.88rem; color:#444; margin:0 0 4px; }
  .mp-loc      { font-size:0.8rem; color:#666; display:flex; align-items:center; gap:4px; margin-bottom:0.9rem; }
  .mp-loc-link { color:#0A66C2; text-decoration:none; font-weight:500; font-size:0.8rem; }
  .mp-loc-link:hover { text-decoration:underline; }

  /* progress */
  .mp-progress-box {
    background:#EEF3FB; border-radius:8px; padding:10px 14px;
    display:flex; align-items:center; justify-content:space-between; gap:12px;
    margin-bottom:0;
  }
  .mp-progress-left { flex:1; }
  .mp-progress-title { font-size:0.78rem; font-weight:700; color:#000; margin-bottom:4px; }
  .mp-progress-sub   { font-size:0.72rem; color:#666; }
  .mp-bar-track { height:4px; background:#D0D5DD; border-radius:99px; overflow:hidden; margin:5px 0; }
  .mp-bar-fill  { height:100%; border-radius:99px; background:#0A66C2; transition:width 0.9s cubic-bezier(0.34,1.56,0.64,1); }
  .mp-bar-pct   { font-size:0.8rem; font-weight:700; color:#0A66C2; flex-shrink:0; }

  /* ── SECTION CARD ── */
  .mp-card {
    background:#fff; border-radius:12px; padding:1.25rem 1.5rem;
    margin-bottom:8px;
    box-shadow:0 0 0 1px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04);
    animation:cardIn 0.45s ease both; opacity:0; animation-fill-mode:forwards;
    position:relative;
  }
  .mp-card:nth-child(2){animation-delay:.06s} .mp-card:nth-child(3){animation-delay:.12s}
  .mp-card:nth-child(4){animation-delay:.18s} .mp-card:nth-child(5){animation-delay:.24s}
  @keyframes cardIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }

  .mp-card-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; }
  .mp-card-title  { font-size:1rem; font-weight:700; color:#000; margin:0; }

  /* ── FIELD ── */
  .mp-field {
    padding:0.85rem 0; border-bottom:1px solid #EEE;
    position:relative;
  }
  .mp-field:last-of-type { border-bottom:none; padding-bottom:0; }
  .mp-field:first-of-type { padding-top:0; }

  .mp-field-lbl { font-size:0.72rem; font-weight:600; text-transform:uppercase; letter-spacing:0.06em; color:#999; margin-bottom:3px; }
  .mp-field-val { font-size:0.9rem; color:#191919; font-weight:500; margin:0; line-height:1.55; }
  .mp-field-nil { font-size:0.87rem; color:#B0B0B0; font-style:italic; margin:0; }

  /* corner icon group */
  .mp-field-icons {
    position:absolute; top:0.85rem; right:0;
    display:flex; gap:4px; opacity:0;
    transition:opacity 0.15s;
  }
  .mp-field:first-of-type .mp-field-icons { top:0; }
  .mp-field:hover .mp-field-icons { opacity:1; }
  .mp-field-icons.active { opacity:1; }

  .mp-ic {
    width:28px; height:28px; border-radius:50%; border:none;
    display:flex; align-items:center; justify-content:center;
    cursor:pointer; font-size:0.72rem;
    transition:background 0.15s, color 0.15s, transform 0.15s;
  }
  .mp-ic-edit   { background:#F3F2EF; color:#666; }
  .mp-ic-edit:hover   { background:#E8E6E1; color:#0A66C2; transform:scale(1.1); }
  .mp-ic-save   { background:#0A66C2; color:#fff; }
  .mp-ic-save:hover   { background:#084FA1; transform:scale(1.1); }
  .mp-ic-cancel { background:#F3F2EF; color:#666; }
  .mp-ic-cancel:hover { background:#E8E6E1; color:#B00020; transform:scale(1.1); }

  /* edit input */
  .mp-edit { margin-top:8px; padding-right:72px; animation:editIn 0.2s ease both; }
  @keyframes editIn { from{opacity:0;transform:translateY(-4px)} to{opacity:1;transform:translateY(0)} }
  .mp-input {
    width:100%; padding:9px 13px;
    border:1.5px solid #D0D5DD; border-radius:8px;
    font-size:0.88rem; font-family:'Inter',sans-serif; color:#191919;
    background:#FAFAFA; outline:none; resize:vertical;
    transition:border-color 0.18s,box-shadow 0.18s;
  }
  .mp-input:focus { border-color:#0A66C2; box-shadow:0 0 0 2px rgba(10,102,194,0.12); background:#fff; }

  /* ── SKILLS ── */
  .mp-pill {
    display:inline-flex; align-items:center;
    padding:5px 14px; border-radius:99px;
    background:#EEF3FB; color:#0A66C2;
    font-size:0.78rem; font-weight:600; border:1px solid #C5D8F0;
    transition:background 0.15s,transform 0.18s;
  }
  .mp-pill:hover { background:#D9EBFA; transform:translateY(-2px); }

  .mp-add-btn {
    display:inline-flex; align-items:center; gap:5px;
    padding:6px 14px; border-radius:99px;
    border:1.5px solid #0A66C2; background:#fff; color:#0A66C2;
    font-size:0.78rem; font-weight:700; text-decoration:none;
    font-family:'Inter',sans-serif;
    transition:background 0.15s, transform 0.15s;
  }
  .mp-add-btn:hover { background:#EEF3FB; transform:translateY(-1px); color:#0A66C2; }

  /* ── PROJECT ── */
  .mp-proj { padding:0.9rem 0; border-bottom:1px solid #EEE; }
  .mp-proj:last-of-type { border-bottom:none; padding-bottom:0; }
  .mp-proj:first-of-type { padding-top:0; }
  .mp-proj-ico  { width:38px; height:38px; border-radius:8px; background:#F3F2EF; display:flex; align-items:center; justify-content:center; color:#666; font-size:1rem; flex-shrink:0; }
  .mp-proj-row  { display:flex; gap:12px; align-items:flex-start; }
  .mp-proj-body { flex:1; min-width:0; }
  .mp-proj-name { font-size:0.9rem; font-weight:700; color:#000; margin:0 0 2px; }
  .mp-proj-desc { font-size:0.82rem; color:#666; line-height:1.5; margin:0 0 7px; }
  .mp-tag { display:inline-block; padding:2px 9px; border-radius:5px; background:#F3F2EF; color:#444; font-size:0.7rem; font-weight:600; margin-right:4px; margin-bottom:2px; }

  /* ── RESUME ── */
  .mp-resume-row {
    display:flex; align-items:center; justify-content:space-between;
    padding:0.85rem 1rem; border-radius:10px;
    border:1px solid #E0E0E0; margin-bottom:0.75rem;
    transition:border-color 0.15s, box-shadow 0.15s;
  }
  .mp-resume-row:hover { border-color:#0A66C2; box-shadow:0 2px 8px rgba(10,102,194,0.1); }
  .mp-resume-left { display:flex; align-items:center; gap:10px; }
  .mp-resume-ico  { width:36px; height:36px; border-radius:8px; background:linear-gradient(135deg,#0A66C2,#6C63FF); display:flex; align-items:center; justify-content:center; color:#fff; font-size:0.85rem; }
  .mp-resume-name { font-size:0.85rem; font-weight:600; color:#000; margin:0; }
  .mp-resume-sub  { font-size:0.72rem; color:#AAA; margin:0; }
  .mp-view-btn { padding:6px 16px; border-radius:99px; border:1.5px solid #0A66C2; background:#fff; color:#0A66C2; font-size:0.76rem; font-weight:700; font-family:'Inter',sans-serif; text-decoration:none; cursor:pointer; transition:background 0.15s; }
  .mp-view-btn:hover { background:#EEF3FB; color:#0A66C2; }

  .mp-upload {
    display:flex; align-items:center; gap:10px; padding:10px 14px; border-radius:10px;
    border:1.5px dashed #D0D5DD; cursor:pointer;
    transition:border-color 0.15s,background 0.15s;
  }
  .mp-upload:hover { border-color:#0A66C2; background:#F5F9FF; }
  .mp-upload-lbl { font-size:0.8rem; font-weight:600; color:#333; margin:0; }
  .mp-upload-sub { font-size:0.7rem; color:#AAA; margin:0; }
  .mp-upload input { display:none; }

  .mp-nil { font-size:0.82rem; color:#C0C0C0; font-style:italic; margin:0 0 0.75rem; }

  /* loader */
  .mp-loader { display:flex;justify-content:center;align-items:center;min-height:60vh;gap:5px; }
  .mp-dot { width:7px;height:7px;border-radius:50%;background:#0A66C2;animation:dot 1.2s ease-in-out infinite; }
  .mp-dot:nth-child(2){animation-delay:.2s} .mp-dot:nth-child(3){animation-delay:.4s}
  @keyframes dot { 0%,100%{transform:scale(0.6);opacity:0.3} 50%{transform:scale(1.1);opacity:1} }
`;

function MyProfile() {
    const [profile, setProfile] = useState(null);
    const [editingField, setEditingField] = useState(null);
    const [form, setForm] = useState({});

    useEffect(() => { fetchProfile(); }, []);

    const fetchProfile = async () => {
        try { const res = await getMyProfile(); setProfile(res.data.profile); }
        catch (err) { console.log(err); }
    };

    const startEdit = (field, value) => { setEditingField(field); setForm({ [field]: value ?? "" }); };
    const cancelEdit = () => { setEditingField(null); setForm({}); };
    const handleChange = (e) => { setForm({ ...form, [editingField]: e.target.value }); };

    const saveEdit = async () => {
        try { await updateProfile(profile.id, form); toast.success("Updated"); cancelEdit(); fetchProfile(); }
        catch { toast.error("Update failed"); }
    };

    const handleResumeUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try { await uploadResume(profile.id, file);
             toast.success("Resume uploaded"); 
             fetchProfile(); }
        catch { toast.error("Upload failed"); }
    };
    const handleDeleteSkill = async (id) => {
        try {

            await deleteSkill(id);

            toast.success(
                "Skill deleted"
            );

            fetchProfile();

        } catch (error) {

            toast.error(
                "Failed to delete skill"
            );

        }
    };

    const handleDeleteProject = async (id) => {
        try {

            await deleteProject(id);

            toast.success(
                "Project deleted"
            );

            fetchProfile();

        } catch (error) {

            toast.error(
                "Failed to delete project"
            );

        }
    };
    const calculateCompletion = () => {
        if (!profile) return 0;
        const fields = [
            profile.title,
            profile.bio,
            profile.location,
            profile.experienceYears,
            profile.currentPosition,
            profile.currentCompany,
            profile.education,
            profile.linkedinUrl,
            profile.githubUrl,
            profile.Skills?.length > 0,
            profile.Projects?.length > 0,
            profile.Resume
        ];
        return Math.round((fields.filter(Boolean).length / fields.length) * 100);
    };

    if (!profile) return (
        <><style>{styles}</style>
            <div className="mp-loader"><div className="mp-dot" /><div className="mp-dot" /><div className="mp-dot" /></div></>
    );

    const pct = calculateCompletion();
    const handleVisibility = async (id) => {

        console.log("BUTTON CLICKED", id);

        try {

            await toggleProfileVisibility(id);

            toast.success("Status updated");

            fetchProfile();

        } catch (error) {

            console.log(error);

            toast.error("Failed to update status");

        }

    };
    return (
        <>
            <style>{styles}</style>
            <div className="mp">
                <div style={{ maxWidth: 720, margin: "0 auto" }}>

                    {/* HEADER */}
                    <div className="mp-head">
                        <div className="mp-head-body">
                            <div className="mp-avatar"><span>👤</span></div>
                            <p className="mp-name">{profile.title || "Add your title"}</p>
                            {profile.location && (
                                <p className="mp-loc"><FaMapMarkerAlt style={{ fontSize: "0.7rem" }} />{profile.location}</p>
                            )}

                            <div className="mp-progress-box">
                                <div className="mp-progress-left">
                                    <p className="mp-progress-title">Complete your profile</p>
                                    <div className="mp-bar-track"><div className="mp-bar-fill" style={{ width: `${pct}%` }} /></div>
                                    <p className="mp-progress-sub">A complete profile helps you get discovered</p>
                                </div>
                                <span className="mp-bar-pct">{pct}%</span>
                            </div>
                        </div>
                    </div>

                    {/* BASIC INFO */}
                    <div className="mp-card">
                        <div className="mp-card-header">
                            <h2 className="mp-card-title">Basic Information</h2>
                        </div>
                        <Field field="title" label="Title" value={profile.title} editingField={editingField} form={form} onChange={handleChange} onSave={saveEdit} onCancel={cancelEdit} onEdit={() => startEdit("title", profile.title)} />
                        <Field field="location" label="Location" value={profile.location} editingField={editingField} form={form} onChange={handleChange} onSave={saveEdit} onCancel={cancelEdit} onEdit={() => startEdit("location", profile.location)} />
                        <Field field="bio" label="About" value={profile.bio} editingField={editingField} form={form} multiline onChange={handleChange} onSave={saveEdit} onCancel={cancelEdit} onEdit={() => startEdit("bio", profile.bio)} />

                        <Field field="experienceYears" label="Years of Experience" value={profile.experienceYears} editingField={editingField} form={form} type="number" onChange={handleChange} onSave={saveEdit} onCancel={cancelEdit}
                            onEdit={() => startEdit("experienceYears", profile.experienceYears)} />
                        <Field
                            field="currentPosition"
                            label="Current Position"
                            value={profile.currentPosition}
                            editingField={editingField}
                            form={form}
                            onChange={handleChange}
                            onSave={saveEdit}
                            onCancel={cancelEdit}
                            onEdit={() =>
                                startEdit(
                                    "currentPosition",
                                    profile.currentPosition
                                )
                            }
                        />
                        <Field
                            field="currentCompany"
                            label="Current Company"
                            value={profile.currentCompany}
                            editingField={editingField}
                            form={form}
                            onChange={handleChange}
                            onSave={saveEdit}
                            onCancel={cancelEdit}
                            onEdit={() =>
                                startEdit(
                                    "currentCompany",
                                    profile.currentCompany
                                )
                            }
                        />
                        <Field
                            field="education"
                            label="Education"
                            value={profile.education}
                            editingField={editingField}
                            form={form}
                            onChange={handleChange}
                            onSave={saveEdit}
                            onCancel={cancelEdit}
                            onEdit={() =>
                                startEdit(
                                    "education",
                                    profile.education
                                )
                            }
                        />
                        <Field
                            field="linkedinUrl"
                            label="LinkedIn"
                            value={profile.linkedinUrl}
                            editingField={editingField}
                            form={form}
                            onChange={handleChange}
                            onSave={saveEdit}
                            onCancel={cancelEdit}
                            onEdit={() =>
                                startEdit(
                                    "linkedinUrl",
                                    profile.linkedinUrl
                                )
                            }
                        />
                        <Field
                            field="githubUrl"
                            label="GitHub"
                            value={profile.githubUrl}
                            editingField={editingField}
                            form={form}
                            onChange={handleChange}
                            onSave={saveEdit}
                            onCancel={cancelEdit}
                            onEdit={() =>
                                startEdit(
                                    "githubUrl",
                                    profile.githubUrl
                                )
                            }
                        />
                        <div
                            onClick={() =>

                                handleVisibility(profile.id)

                            }
                            style={{
                                cursor: "pointer",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                                padding: "6px 12px",
                                borderRadius: "20px",
                                marginTop: "10px",
                                background: profile.isPublic
                                    ? "#e8f7ee"
                                    : "#f1f1f1",
                                color: profile.isPublic
                                    ? "#198754"
                                    : "#6c757d",
                                fontSize: "14px",
                                fontWeight: "600"
                            }}
                        >
                            <span>
                                {profile.isPublic ? "🟢" : "🔒"}
                            </span>

                            <span>
                                {profile.isPublic
                                    ? "Open To Work"
                                    : "Private"}
                            </span>
                        </div>
                    </div>

                    {/* SKILLS */}
                    <div className="mp-card">
                        <div className="mp-card-header">
                            <h2 className="mp-card-title">Skills</h2>
                            <Link to="/add-skill" className="mp-add-btn">+ Add skill</Link>
                        </div>
                        <div className="d-flex flex-wrap gap-2">
                            {profile.Skills?.length
                                ? profile.Skills.map(
                                    s => (

                                        <div
                                            key={s.id}
                                            className="d-flex align-items-center gap-1"
                                        >

                                            <span className="mp-pill">
                                                {s.name}
                                            </span>

                                            <FaTrash
                                                style={{
                                                    cursor: "pointer",
                                                    color: "#dc3545",
                                                    fontSize: "12px"
                                                }}
                                                onClick={() =>
                                                    handleDeleteSkill(
                                                        s.id
                                                    )
                                                }
                                            />

                                        </div>

                                    )
                                )
                                : <p className="mp-nil" style={{ margin: 0 }}>No skills added yet</p>}
                        </div>
                    </div>

                    {/* PROJECTS */}
                    <div className="mp-card">
                        <div className="mp-card-header">
                            <h2 className="mp-card-title">Projects</h2>
                            <Link to="/add-project" className="mp-add-btn">+ Add project</Link>
                        </div>
                        {profile.Projects?.length
                            ? profile.Projects.map(p => (
                                <div key={p.id} className="mp-proj">
                                    <div className="mp-proj-row">
                                        <div className="mp-proj-ico"><FaBriefcase /></div>
                                        <div className="mp-proj-body">
                                            <div className="d-flex justify-content-between align-items-start">

                                                <p className="mp-proj-name">
                                                    {p.title}
                                                </p>

                                                <FaTrash
                                                    style={{
                                                        cursor: "pointer",
                                                        color: "#dc3545"
                                                    }}
                                                    onClick={() =>
                                                        handleDeleteProject(
                                                            p.id
                                                        )
                                                    }
                                                />

                                            </div>
                                            <p className="mp-proj-desc">{p.description}</p>
                                            {p.techStack && p.techStack.split(",").map(t => <span key={t} className="mp-tag">{t.trim()}</span>)}
                                        </div>
                                    </div>
                                </div>
                            ))
                            : <p className="mp-nil">No projects added yet</p>}
                    </div>

                    {/* RESUME */}
                    <div className="mp-card">
                        <div className="mp-card-header">
                            <h2 className="mp-card-title">Resume</h2>
                        </div>
                        {profile.Resume ? (
                            <div className="mp-resume-row">
                                <div className="mp-resume-left">
                                    <div className="mp-resume-ico"><FaFileAlt /></div>
                                    <div>
                                        <p className="mp-resume-name">Resume</p>
                                        <p className="mp-resume-sub">Uploaded and ready</p>
                                    </div>
                                </div>
                                <a href={`http://localhost:5003/${profile.Resume.filePath}`} target="_blank" rel="noreferrer" className="mp-view-btn">View resume</a>
                            </div>
                        ) : (
                            <p className="mp-nil">No resume uploaded yet</p>
                        )}
                        <label className="mp-upload">
                            <span style={{ fontSize: "1.1rem" }}>📎</span>
                            <div>
                                <p className="mp-upload-lbl">{profile.Resume ? "Replace resume" : "Upload resume"}</p>
                                <p className="mp-upload-sub">PDF, DOC, DOCX</p>
                            </div>
                            <input type="file" onChange={handleResumeUpload} />
                        </label>
                    </div>

                </div>
            </div>
        </>
    );
}

function Field({ field, label, value, editingField, form, onChange, onSave, onCancel, onEdit, type = "text", multiline = false }) {
    const isEditing = editingField === field;
    return (
        <div className={`mp-field`}>
            <p className="mp-field-lbl">{label}</p>

            {/* corner icons */}
            <div className={`mp-field-icons ${isEditing ? "active" : ""}`}>
                {isEditing ? (
                    <>
                        <button className="mp-ic mp-ic-save" onClick={onSave} type="button" title="Save"><FaSave /></button>
                        <button className="mp-ic mp-ic-cancel" onClick={onCancel} type="button" title="Cancel"><FaTimes /></button>
                    </>
                ) : (
                    <button className="mp-ic mp-ic-edit" onClick={onEdit} type="button" title="Edit"><FaEdit /></button>
                )}
            </div>

            {isEditing ? (
                <div className="mp-edit">
                    {multiline
                        ? <textarea className="mp-input" rows={3} value={form[field]} onChange={onChange} />
                        : <input type={type} className="mp-input" value={form[field]} onChange={onChange} />}
                </div>
            ) : (
                value ? <p className="mp-field-val">{value}</p> : <p className="mp-field-nil">Not set</p>
            )}
        </div>
    );
}

export default MyProfile;