import { useState } from "react";
import { api } from "../api.js";
import Masthead from "../components/Masthead.jsx";

const BRANCHES = [
  { value: "CSE", label: "CSE" },
  { value: "AIML", label: "AIML" },
  { value: "ECE", label: "ECE" },
  { value: "EEE", label: "EEE" },
  { value: "IT", label: "IT" },
  { value: "MECH", label: "MECH" },
  { value: "CIVIL", label: "CIVIL" }
];

export default function Login({ onLogin }) {
  const [tab, setTab] = useState("login");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [signupForm, setSignupForm] = useState({
    fullName: "", rollNumber: "", branch: "", email: "", currentSemester: "", password: ""
  });

  function switchTab(t) {
    setTab(t);
    setError("");
    setSuccess("");
  }

  async function handleLogin(e) {
    e.preventDefault();
    setError(""); setSuccess(""); setBusy(true);
    try {
      const student = await api.login(loginForm);
      onLogin(student);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleSignup(e) {
    e.preventDefault();
    setError(""); setSuccess(""); setBusy(true);
    try {
      const student = await api.signup({
        ...signupForm,
        currentSemester: parseInt(signupForm.currentSemester, 10)
      });
      setSuccess("Registration successful. Redirecting…");
      setTimeout(() => onLogin(student), 500);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Masthead />
      <main className="auth-wrap">
        <div className="auth-card">
          <div className="auth-card-header">
            <svg className="seal" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
              <path d="M32 4 L56 14 V30 C56 45 46 55 32 60 C18 55 8 45 8 30 V14 Z" fill="#7a1f2b" stroke="#b3872f" strokeWidth="2"/>
              <path d="M32 14 V46 M22 22 H42 M20 32 H44" stroke="#f2ede1" strokeWidth="2" fill="none"/>
            </svg>
            <h2>Student Portal</h2>
            <p>Sign in to your account, or register as a new student</p>
          </div>

          <div className="tabs">
            <div className={`tab ${tab === "login" ? "active" : ""}`} onClick={() => switchTab("login")}>Login</div>
            <div className={`tab ${tab === "signup" ? "active" : ""}`} onClick={() => switchTab("signup")}>New Registration</div>
          </div>

          {error && <div className="alert alert-error show">{error}</div>}
          {success && <div className="alert alert-success show">{success}</div>}

          {tab === "login" && (
            <form className="form-panel active" onSubmit={handleLogin}>
              <div className="field">
                <label>College Email</label>
                <input type="email" required value={loginForm.email}
                  onChange={e => setLoginForm({ ...loginForm, email: e.target.value })}
                  placeholder="you@mallareddyuniversity.ac.in" />
              </div>
              <div className="field">
                <label>Password</label>
                <input type="password" required value={loginForm.password}
                  onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                  placeholder="••••••••" />
              </div>
              <button className="btn-primary" disabled={busy}>{busy ? "Signing in…" : "Sign In"}</button>
            </form>
          )}

          {tab === "signup" && (
            <form className="form-panel active" onSubmit={handleSignup}>
              <div className="field">
                <label>Full Name</label>
                <input required value={signupForm.fullName}
                  onChange={e => setSignupForm({ ...signupForm, fullName: e.target.value })}
                  placeholder="As per university records" />
              </div>
              <div className="field-row">
                <div className="field">
                  <label>Roll Number</label>
                  <input required value={signupForm.rollNumber}
                    onChange={e => setSignupForm({ ...signupForm, rollNumber: e.target.value })}
                    placeholder="e.g. 23K91A6601" />
                </div>
                <div className="field">
                  <label>Branch</label>
                  <select required value={signupForm.branch}
                    onChange={e => setSignupForm({ ...signupForm, branch: e.target.value })}>
                    <option value="">Select</option>
                    {BRANCHES.map(b => <option key={b.value} value={b.value}>{b.label}</option>)}
                  </select>
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label>College Email</label>
                  <input type="email" required value={signupForm.email}
                    onChange={e => setSignupForm({ ...signupForm, email: e.target.value })}
                    placeholder="you@mallareddyuniversity.ac.in" />
                </div>
                <div className="field">
                  <label>Current Semester</label>
                  <select required value={signupForm.currentSemester}
                    onChange={e => setSignupForm({ ...signupForm, currentSemester: e.target.value })}>
                    <option value="">Select</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n} value={n}>Semester {n}</option>)}
                  </select>
                </div>
              </div>
              <div className="field">
                <label>Create Password</label>
                <input type="password" required minLength={6} value={signupForm.password}
                  onChange={e => setSignupForm({ ...signupForm, password: e.target.value })}
                  placeholder="At least 6 characters" />
              </div>
              <button className="btn-primary" disabled={busy}>{busy ? "Registering…" : "Register"}</button>
            </form>
          )}
        </div>
      </main>
      <footer className="site-footer">MALLA REDDY UNIVERSITY · ACADEMIC YEAR 2026–27</footer>
    </>
  );
}
