import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./AuthPage.css";

export default function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const isRegistering = location.pathname === "/register";
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const change = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const { data } = await API.post(isRegistering ? "/auth/register" : "/auth/login", isRegistering ? form : { email: form.email, password: form.password });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      window.dispatchEvent(new Event("auth-change"));
      const destinations = { admin: "/admin-dashboard", technician: "/technician-dashboard", user: "/user-dashboard" };
      navigate(destinations[data.user.role] || "/user-dashboard", { replace: true });
    } catch (err) { setError(err.response?.data?.message || "We couldn't sign you in. Check your details and try again."); }
    finally { setLoading(false); }
  };

  return <main className="auth-page">
    <section className="auth-story">
      <div className="auth-brand"><span className="brand-mark">f.</span><span>fixit<span className="brand-period">.</span></span></div>
      <div className="story-copy"><span className="story-overline"><i/> THE EVERYDAY FIX, MADE EASIER</span><h1>Good spaces<br/>don't <em>happen.</em><br/>They're cared for.</h1><p>One thoughtful place to report what's wrong, bring the right people together and see every fix through.</p><div className="story-proof"><span className="proof-icon">↗</span><div><strong>From first report to final repair.</strong><small>Everything connected. Nothing lost in the shuffle.</small></div></div></div>
      <div className="story-foot"><span>BUILT FOR THE PLACES WE SHARE</span><span>01 — 03</span></div>
      <div className="story-graphic" aria-hidden="true"><span className="graphic-orbit orbit-a"/><span className="graphic-orbit orbit-b"/><span className="graphic-orbit orbit-c"/><span className="graphic-star">✳</span><span className="graphic-dot"/></div>
    </section>
    <section className="auth-entry"><div className="auth-entry-top"><span>YOUR FIXIT WORKSPACE</span><span className="secure-label">⌑ SECURE ACCESS</span></div><div className="auth-card-wrap"><div className="auth-card-kicker">{isRegistering ? "A BETTER WAY TO GET THINGS DONE" : "WELCOME BACK"}</div><h2>{isRegistering ? "Make room for better." : "Let's pick up where you left off."}</h2><p className="auth-intro">{isRegistering ? "Create your account and keep every request in good hands." : "Sign in to see what's moving and what needs your attention."}</p>
      <form className="auth-form" onSubmit={submit}>
        {isRegistering && <label className="auth-field"><span>FULL NAME</span><input name="name" autoComplete="name" placeholder="Your name" value={form.name} onChange={change} required/></label>}
        <label className="auth-field"><span>EMAIL ADDRESS</span><input name="email" type="email" autoComplete="email" placeholder="you@yourplace.com" value={form.email} onChange={change} required/></label>
        <label className="auth-field"><span>PASSWORD</span><div className="auth-password"><input name="password" type={showPassword ? "text" : "password"} autoComplete={isRegistering ? "new-password" : "current-password"} placeholder={isRegistering ? "At least 8 characters" : "Enter your password"} minLength={isRegistering ? 8 : undefined} value={form.password} onChange={change} required/><button type="button" onClick={() => setShowPassword(v => !v)}>{showPassword ? "HIDE" : "SHOW"}</button></div></label>
        {error && <div className="auth-error" role="alert">{error}</div>}
        <button className="auth-submit" disabled={loading}>{loading ? "PLEASE WAIT…" : isRegistering ? "CREATE MY ACCOUNT" : "ENTER FIXIT"}<span>↗</span></button>
      </form>
      <div className="auth-switch">{isRegistering ? "Already part of FixIt?" : "New around here?"}<button type="button" onClick={() => { setError(""); setForm({ name: "", email: "", password: "" }); navigate(isRegistering ? "/login" : "/register"); }}>{isRegistering ? "Sign in" : "Create an account"}</button></div>
      <div className="auth-card-foot"><span>✳</span> Thoughtful maintenance starts here.</div></div><div className="auth-entry-foot"><span>© {new Date().getFullYear()} FIXIT</span><span>REPORT IT. TRACK IT. RESOLVE IT.</span></div></section>
  </main>;
}
