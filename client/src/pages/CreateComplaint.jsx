import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/operations.css";

const categories = [
  ["Electrical", "electrical", "Power, lighting and equipment"],
  ["Plumbing", "plumbing", "Leaks, taps and drainage"],
  ["Cleaning", "cleaning", "Shared spaces and hygiene"],
  ["Internet", "internet", "Wi-Fi and connectivity"],
  ["Furniture", "furniture", "Fixtures and fittings"],
  ["Other", "other", "Something else"],
];
export default function CreateComplaint() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", description: "", category: "Electrical", location: "", site: "", building: "", floor: "", room: "", priority: "Medium" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const change = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const getAiSuggestion = async () => {
    if (!form.title.trim() && !form.description.trim()) { setError("Add a title or description first so FixIt Assist can review it."); return; }
    setAiLoading(true); setError("");
    try { const result = await API.post("/ai/triage", { title: form.title, description: form.description }); setAiSuggestion(result.data.suggestion); setForm(prev => ({ ...prev, category: result.data.suggestion.category, priority: result.data.suggestion.priority })); }
    catch (err) { setError(err.response?.data?.message || "AI suggestions are temporarily unavailable."); }
    finally { setAiLoading(false); }
  };
  const submit = async e => {
    e.preventDefault(); setLoading(true); setError("");
    try { await API.post("/complaints", form); setSuccess(true); }
    catch (err) { setError(err.response?.data?.message || "We couldn't submit your request. Please try again."); }
    finally { setLoading(false); }
  };
  if (success) return <div className="page-content"><div className="success-card"><div className="success-mark">✓</div><div className="eyebrow">REQUEST RECEIVED</div><h1>It's in good hands.</h1><p>Your request has been submitted. You can follow its progress from your FixIt space.</p><button className="button button-primary" onClick={() => navigate("/user-dashboard")}>Track my request ↗</button></div></div>;
  return <div className="page-content form-page"><div className="page-topline"><div><div className="eyebrow">FIXIT / NEW REQUEST</div><h1>Let's get it sorted.</h1><p className="page-subtitle">Tell us what needs attention. FixIt Assist can suggest the right category and priority.</p></div><Link className="back-link" to="/user-dashboard">← Back to my requests</Link></div>
    <div className="form-layout"><form className="panel complaint-form" onSubmit={submit}><div className="form-section-title"><span className="section-number">01</span><div><h2>Tell us what's wrong</h2><p>Give your request a clear name and describe what happened.</p></div></div>
      <label className="field-label" htmlFor="title">Request title</label><input className="field-control" id="title" name="title" value={form.title} onChange={change} placeholder="e.g. Water leaking under the kitchen sink" maxLength="100" required />
      <label className="field-label" htmlFor="description">A little more detail</label><textarea className="field-control" id="description" name="description" rows="5" value={form.description} onChange={change} placeholder="Tell us what happened, when you noticed it and anything that might help…" maxLength="1500" required />
      <div className="ops-ai-suggest"><button type="button" className="ops-button ops-button-light" onClick={getAiSuggestion} disabled={aiLoading}>{aiLoading ? "Reviewing issue…" : "✦ Suggest category & priority with AI"}</button>{aiSuggestion && <span>Suggested: {aiSuggestion.category} · {aiSuggestion.priority}{aiSuggestion.isEmergency ? " · Potential emergency — contact onsite support immediately" : ""}</span>}</div>
      <div className="form-section-title second-section"><span className="section-number">02</span><div><h2>Where should we look?</h2><p>Help the team find the issue quickly.</p></div></div>
      <label className="field-label" htmlFor="location">Area / location description</label><input className="field-control" id="location" name="location" value={form.location} onChange={change} placeholder="e.g. Near reception, west wing" maxLength="120" required />
      <div className="ops-location-grid"><label className="field-label">Site / campus<input className="field-control" name="site" value={form.site} onChange={change} placeholder="Main campus" maxLength="80"/></label><label className="field-label">Building / block<input className="field-control" name="building" value={form.building} onChange={change} placeholder="Block A" maxLength="80"/></label><label className="field-label">Floor<input className="field-control" name="floor" value={form.floor} onChange={change} placeholder="Ground / 2" maxLength="40"/></label><label className="field-label">Room / asset<input className="field-control" name="room" value={form.room} onChange={change} placeholder="Room 204 / AC-02" maxLength="40"/></label></div>
      <div className="form-section-title second-section"><span className="section-number">03</span><div><h2>Choose a category</h2><p>We'll route it to the right team.</p></div></div>
      <div className="category-grid">{categories.map(([name, icon, desc]) => <button type="button" key={name} className={`category-option ${form.category === name ? "selected" : ""}`} onClick={() => setForm(prev => ({ ...prev, category: name }))}><span className="category-icon"><CategoryIcon name={icon}/></span><strong>{name}</strong><small>{desc}</small></button>)}</div>
      <div className="ops-ai-priority"><b>Suggested priority: {form.priority}</b><span>FixIt Assist recommends an initial priority. The operations team reviews and confirms it.</span></div>
      {error && <div className="inline-error" role="alert">{error}</div>}
      <div className="form-footer"><p>By submitting, you'll be able to track updates in your dashboard.</p><button className="button button-primary" type="submit" disabled={loading}>{loading ? "Sending request…" : "Submit request ↗"}</button></div>
    </form><aside className="form-aside"><div className="aside-illustration"><span className="aside-sun">✳</span><div className="aside-card"><span className="aside-check">✓</span><div><strong>We've got this.</strong><small>Your request is on its way.</small></div></div></div><h3>What happens next?</h3><ol className="next-steps"><li><span>1</span><div><strong>We receive your request</strong><p>Your issue is safely recorded.</p></div></li><li><span>2</span><div><strong>Our team reviews it</strong><p>We'll assign the right technician.</p></div></li><li><span>3</span><div><strong>You follow the progress</strong><p>See every status update in one place.</p></div></li></ol></aside></div>
  </div>;
}

function CategoryIcon({ name }) { const paths = { electrical: "M13 2 4 14h7l-1 8 10-13h-7l1-7z", plumbing: "M12 2v7m0 0a4 4 0 1 0 4 4", cleaning: "m4 20 6-6m-3-3 6 6m-2-13 7 7", internet: "M3 8a14 14 0 0 1 18 0M6 12a9 9 0 0 1 12 0m-9 4a4 4 0 0 1 6 0m-3 4h.01", furniture: "M4 10h16v8H4zM6 18v3m12-3v3M6 10V6h12v4", other: "M12 3v18M3 12h18" }; return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name] || paths.other}/></svg>; }
