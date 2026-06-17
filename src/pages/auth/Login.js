import React, { useState } from "react";
import { Link } from "react-router-dom";
import { loginUser } from "../../api/authApi";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

  * { box-sizing: border-box; }

  .fg-root {
    min-height: 100vh;
    display: flex;
    font-family: 'Inter', sans-serif;
    background: #0a0f1e;
  }

  /* ── Left hero panel ── */
  .fg-hero {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 3rem 4rem;
    position: relative;
    overflow: hidden;
  }
  .fg-hero-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(37,99,235,0.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(37,99,235,0.06) 1px, transparent 1px);
    background-size: 48px 48px;
  }
  .fg-hero-glow {
    position: absolute;
    width: 520px;
    height: 520px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(37,99,235,0.18) 0%, transparent 70%);
    top: -100px;
    left: -100px;
    pointer-events: none;
  }
  .fg-hero-glow2 {
    position: absolute;
    width: 360px;
    height: 360px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(250,204,21,0.08) 0%, transparent 70%);
    bottom: -80px;
    right: 40px;
    pointer-events: none;
  }
  .fg-hero-content {
    position: relative;
    z-index: 1;
  }
  .fg-brand-lockup {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 3rem;
  }
  .fg-brand-icon {
    width: 44px;
    height: 44px;
    background: #2563eb;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
  }
  .fg-brand-name {
    font-size: 20px;
    font-weight: 700;
    color: #fff;
    letter-spacing: -0.3px;
  }
  .fg-brand-name span { color: #facc15; }

  .fg-hero-eyebrow {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #2563eb;
    margin-bottom: 16px;
  }
  .fg-hero-headline {
    font-size: 40px;
    font-weight: 700;
    line-height: 1.15;
    color: #fff;
    letter-spacing: -1px;
    margin-bottom: 20px;
  }
  .fg-hero-headline em {
    font-style: normal;
    color: #facc15;
  }
  .fg-hero-sub {
    font-size: 15px;
    color: rgba(255,255,255,0.5);
    line-height: 1.7;
    max-width: 360px;
    margin-bottom: 3rem;
  }
  .fg-trust-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .fg-pill {
    display: flex;
    align-items: center;
    gap: 6px;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 100px;
    padding: 6px 14px;
    font-size: 12px;
    color: rgba(255,255,255,0.65);
  }
  .fg-pill-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #22c55e;
    flex-shrink: 0;
  }

  /* ── Right auth panel ── */
  .fg-auth-panel {
    width: 440px;
    flex-shrink: 0;
    background: #fff;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 3rem 3rem;
    position: relative;
  }
  .fg-auth-tab-row {
    display: flex;
    gap: 0;
    background: #f1f5f9;
    border-radius: 10px;
    padding: 4px;
    margin-bottom: 2rem;
  }
  .fg-auth-tab {
    flex: 1;
    padding: 8px;
    border: none;
    background: transparent;
    border-radius: 7px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    color: #64748b;
    transition: all 0.18s;
    font-family: 'Inter', sans-serif;
    text-decoration: none;
    text-align: center;
    display: block;
  }
  .fg-auth-tab.active {
    background: #fff;
    color: #0f172a;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  }
  .fg-auth-tab:hover:not(.active) {
    color: #0f172a;
  }

  .fg-auth-heading {
    font-size: 22px;
    font-weight: 700;
    color: #0f172a;
    letter-spacing: -0.5px;
    margin-bottom: 6px;
  }
  .fg-auth-subheading {
    font-size: 13px;
    color: #94a3b8;
    margin-bottom: 28px;
  }

  .fg-field-label {
    font-size: 12px;
    font-weight: 600;
    color: #374151;
    letter-spacing: 0.3px;
    margin-bottom: 6px;
    text-transform: uppercase;
  }
  .fg-input-wrap {
    display: flex;
    align-items: center;
    border: 1.5px solid #e2e8f0;
    border-radius: 10px;
    overflow: hidden;
    background: #f8fafc;
    transition: border-color 0.15s, box-shadow 0.15s;
    margin-bottom: 18px;
  }
  .fg-input-wrap:focus-within {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37,99,235,0.1);
    background: #fff;
  }
  .fg-input-icon {
    padding: 0 12px;
    color: #94a3b8;
    font-size: 16px;
    flex-shrink: 0;
  }
  .fg-input {
    flex: 1;
    border: none;
    background: transparent;
    padding: 11px 12px 11px 0;
    font-size: 14px;
    color: #0f172a;
    font-family: 'Inter', sans-serif;
    outline: none;
  }
  .fg-input::placeholder { color: #cbd5e1; }

  .fg-btn-primary {
    width: 100%;
    padding: 12px;
    background: #2563eb;
    border: none;
    border-radius: 10px;
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: transform 0.13s, box-shadow 0.13s, background 0.13s;
    letter-spacing: 0.1px;
    margin-top: 6px;
  }
  .fg-btn-primary:hover:not(:disabled) {
    background: #1d4ed8;
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(37,99,235,0.3);
  }
  .fg-btn-primary:active:not(:disabled) { transform: translateY(0) scale(0.98); }
  .fg-btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }

  .fg-error {
    display: flex;
    align-items: center;
    gap: 8px;
    background: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 8px;
    padding: 10px 14px;
    font-size: 13px;
    color: #dc2626;
    margin-bottom: 18px;
  }

  .fg-footer-note {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    font-size: 11px;
    color: #94a3b8;
    margin-top: 20px;
  }

  @keyframes slideIn {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20%     { transform: translateX(-6px); }
    40%     { transform: translateX(6px); }
    60%     { transform: translateX(-4px); }
    80%     { transform: translateX(4px); }
  }
  .fg-slide-in { animation: slideIn 0.4s ease-out; }
  .fg-shake    { animation: shake 0.4s ease-in-out; }

  @media (max-width: 768px) {
    .fg-root { flex-direction: column; }
    .fg-hero { padding: 2rem 1.5rem; }
    .fg-hero-headline { font-size: 28px; }
    .fg-auth-panel { width: 100%; padding: 2rem 1.5rem; }
  }
`;

function Login(props) {
  const [form, setForm]       = useState({ name: "", password: "" });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);
  const [shake, setShake]     = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitLogin = () => {
    setError("");
    setLoading(true);
    loginUser(form)
      .then((res) => {
        if (res.data && res.data.userId) {
          localStorage.setItem("tempUserId", res.data.userId);
          props.history.push("/verify-otp");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Invalid credentials. Please check your username and password.");
        setShake(true);
        setTimeout(() => setShake(false), 400);
        setLoading(false);
      });
  };

  const handleKeyDown = (e) => { if (e.key === "Enter") submitLogin(); };

  return (
    <div className="fg-root">
      <style>{styles}</style>

      {/* ── Left hero ── */}
      <div className="fg-hero">
        <div className="fg-hero-grid"></div>
        <div className="fg-hero-glow"></div>
        <div className="fg-hero-glow2"></div>

        <div className="fg-hero-content">
          <div className="fg-brand-lockup">
            <div className="fg-brand-icon">🏦</div>
            <span className="fg-brand-name">Fin<span>Genie</span> Bank</span>
          </div>

          <p className="fg-hero-eyebrow">Next-gen digital banking</p>
          <h1 className="fg-hero-headline">
            Your finances,<br /><em>intelligently</em><br />managed.
          </h1>
          <p className="fg-hero-sub">
            Seamless transfers, smart investments, and real-time fraud protection — all from one secure dashboard.
          </p>

          <div className="fg-trust-pills">
            <span className="fg-pill"><span className="fg-pill-dot"></span>256-bit encryption</span>
            <span className="fg-pill"><span className="fg-pill-dot"></span>RBI regulated</span>
            <span className="fg-pill"><span className="fg-pill-dot"></span>Zero-fee transfers</span>
            <span className="fg-pill"><span className="fg-pill-dot"></span>24/7 support</span>
          </div>
        </div>
      </div>

      {/* ── Right auth panel ── */}
      <div className={`fg-auth-panel ${shake ? "fg-shake" : "fg-slide-in"}`}>

        {/* Tab switcher */}
        <div className="fg-auth-tab-row">
          <span className="fg-auth-tab active">Sign In</span>
          <Link to="/register" className="fg-auth-tab">Create Account</Link>
        </div>

        <h2 className="fg-auth-heading">Welcome back</h2>
        <p className="fg-auth-subheading">Sign in to access your FinGenie account</p>

        {error && (
          <div className="fg-error">
            <i className="bi bi-exclamation-circle-fill"></i>
            {error}
          </div>
        )}

        <label className="fg-field-label">Username</label>
        <div className="fg-input-wrap">
          <span className="fg-input-icon"><i className="bi bi-person"></i></span>
          <input
            name="name"
            type="text"
            className="fg-input"
            placeholder="Enter your username"
            value={form.name}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
          />
        </div>

        <label className="fg-field-label">Password</label>
        <div className="fg-input-wrap">
          <span className="fg-input-icon"><i className="bi bi-lock"></i></span>
          <input
            name="password"
            type="password"
            className="fg-input"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
          />
        </div>

        <button className="fg-btn-primary" onClick={submitLogin} disabled={loading}>
          {loading
            ? <><span className="spinner-border spinner-border-sm" role="status"></span> Signing in…</>
            : <><i className="bi bi-box-arrow-in-right"></i> Sign In</>
          }
        </button>

        <div className="fg-footer-note">
          <i className="bi bi-shield-check" style={{ color: "#22c55e" }}></i>
          Secured with bank-grade 256-bit TLS encryption
        </div>
      </div>
    </div>
  );
}

export default Login;