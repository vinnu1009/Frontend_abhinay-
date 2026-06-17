import React, { useState } from "react";
import { useHistory, Link } from "react-router-dom";
import { registerUser } from "../../api/authApi";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

  * { box-sizing: border-box; }

  .fg-root {
    min-height: 100vh;
    display: flex;
    font-family: 'Inter', sans-serif;
    background: #0a0f1e;
  }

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
    width: 520px; height: 520px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(22,163,74,0.15) 0%, transparent 70%);
    top: -100px; right: -80px;
    pointer-events: none;
  }
  .fg-hero-glow2 {
    position: absolute;
    width: 360px; height: 360px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%);
    bottom: -80px; left: 40px;
    pointer-events: none;
  }
  .fg-hero-content { position: relative; z-index: 1; }

  .fg-brand-lockup {
    display: flex; align-items: center; gap: 12px; margin-bottom: 3rem;
  }
  .fg-brand-icon {
    width: 44px; height: 44px; background: #2563eb;
    border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 20px;
  }
  .fg-brand-name { font-size: 20px; font-weight: 700; color: #fff; letter-spacing: -0.3px; }
  .fg-brand-name span { color: #facc15; }

  .fg-hero-eyebrow {
    font-size: 11px; font-weight: 600; letter-spacing: 2px;
    text-transform: uppercase; color: #22c55e; margin-bottom: 16px;
  }
  .fg-hero-headline {
    font-size: 38px; font-weight: 700; line-height: 1.15;
    color: #fff; letter-spacing: -1px; margin-bottom: 20px;
  }
  .fg-hero-headline em { font-style: normal; color: #facc15; }
  .fg-hero-sub {
    font-size: 15px; color: rgba(255,255,255,0.5);
    line-height: 1.7; max-width: 360px; margin-bottom: 3rem;
  }

  .fg-steps { display: flex; flex-direction: column; gap: 20px; }
  .fg-step { display: flex; align-items: flex-start; gap: 16px; }
  .fg-step-num {
    width: 32px; height: 32px; border-radius: 50%;
    background: rgba(37,99,235,0.15); border: 1px solid rgba(37,99,235,0.3);
    display: flex; align-items: center; justify-content: center;
    font-size: 13px; font-weight: 600; color: #60a5fa; flex-shrink: 0;
  }
  .fg-step-text { padding-top: 4px; }
  .fg-step-title { font-size: 14px; font-weight: 600; color: #fff; margin-bottom: 2px; }
  .fg-step-desc { font-size: 12px; color: rgba(255,255,255,0.4); }

  /* Auth panel */
  .fg-auth-panel {
    width: 460px; flex-shrink: 0;
    background: #fff;
    display: flex; flex-direction: column; justify-content: center;
    padding: 2.5rem 3rem;
    position: relative; overflow-y: auto;
  }
  .fg-auth-tab-row {
    display: flex; gap: 0;
    background: #f1f5f9; border-radius: 10px; padding: 4px; margin-bottom: 1.75rem;
  }
  .fg-auth-tab {
    flex: 1; padding: 8px; border: none; background: transparent;
    border-radius: 7px; font-size: 14px; font-weight: 500; cursor: pointer;
    color: #64748b; transition: all 0.18s; font-family: 'Inter', sans-serif;
    text-decoration: none; text-align: center; display: block;
  }
  .fg-auth-tab.active { background: #fff; color: #0f172a; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
  .fg-auth-tab:hover:not(.active) { color: #0f172a; }

  .fg-auth-heading { font-size: 22px; font-weight: 700; color: #0f172a; letter-spacing: -0.5px; margin-bottom: 6px; }
  .fg-auth-subheading { font-size: 13px; color: #94a3b8; margin-bottom: 22px; }

  .fg-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

  .fg-field-label {
    font-size: 12px; font-weight: 600; color: #374151;
    letter-spacing: 0.3px; margin-bottom: 5px; text-transform: uppercase; display: block;
  }
  .fg-field { margin-bottom: 14px; }
  .fg-input-wrap {
    display: flex; align-items: center;
    border: 1.5px solid #e2e8f0; border-radius: 10px;
    overflow: hidden; background: #f8fafc;
    transition: border-color 0.15s, box-shadow 0.15s;
  }
  .fg-input-wrap:focus-within {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37,99,235,0.1);
    background: #fff;
  }
  .fg-input-icon { padding: 0 11px; color: #94a3b8; font-size: 15px; flex-shrink: 0; }
  .fg-input {
    flex: 1; border: none; background: transparent;
    padding: 10px 11px 10px 0; font-size: 13.5px;
    color: #0f172a; font-family: 'Inter', sans-serif; outline: none;
  }
  .fg-input::placeholder { color: #cbd5e1; }
  .fg-select {
    flex: 1; border: none; background: transparent;
    padding: 10px 11px 10px 0; font-size: 13.5px;
    color: #0f172a; font-family: 'Inter', sans-serif; outline: none;
    cursor: pointer;
  }

  .fg-btn-primary {
    width: 100%; padding: 12px; background: #2563eb; border: none;
    border-radius: 10px; color: #fff; font-size: 14px; font-weight: 600;
    cursor: pointer; font-family: 'Inter', sans-serif;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    transition: transform 0.13s, box-shadow 0.13s, background 0.13s;
    margin-top: 6px;
  }
  .fg-btn-primary:hover:not(:disabled) {
    background: #1d4ed8; transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(37,99,235,0.3);
  }
  .fg-btn-primary:active:not(:disabled) { transform: translateY(0) scale(0.98); }
  .fg-btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }

  .fg-alert {
    display: flex; align-items: center; gap: 8px;
    border-radius: 8px; padding: 10px 14px;
    font-size: 13px; margin-bottom: 16px;
  }
  .fg-alert-danger  { background: #fef2f2; border: 1px solid #fecaca; color: #dc2626; }
  .fg-alert-success { background: #f0fdf4; border: 1px solid #bbf7d0; color: #16a34a; }

  .fg-signin-link {
    text-align: center; font-size: 13px; color: #94a3b8; margin-top: 16px;
  }
  .fg-signin-link a { color: #2563eb; font-weight: 600; text-decoration: none; }
  .fg-signin-link a:hover { text-decoration: underline; }

  .fg-success-overlay {
    display: flex; flex-direction: column; align-items: center;
    justify-content: center; text-align: center; padding: 3rem 2rem;
  }
  .fg-success-icon {
    width: 80px; height: 80px; border-radius: 50%;
    background: #f0fdf4; border: 2px solid #bbf7d0;
    display: flex; align-items: center; justify-content: center;
    font-size: 40px; margin-bottom: 20px;
    animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  @keyframes slideIn { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
  @keyframes shake {
    0%,100% { transform:translateX(0); } 20% { transform:translateX(-6px); }
    40% { transform:translateX(6px); } 60% { transform:translateX(-4px); } 80% { transform:translateX(4px); }
  }
  @keyframes popIn {
    0% { transform:scale(0); opacity:0; } 60% { transform:scale(1.15); opacity:1; } 100% { transform:scale(1); }
  }
  .fg-slide-in { animation: slideIn 0.4s ease-out; }
  .fg-shake    { animation: shake 0.4s ease-in-out; }

  @media (max-width: 768px) {
    .fg-root { flex-direction: column; }
    .fg-hero { padding: 2rem 1.5rem; }
    .fg-hero-headline { font-size: 28px; }
    .fg-auth-panel { width: 100%; padding: 2rem 1.5rem; }
    .fg-row { grid-template-columns: 1fr; }
  }
`;

function Register() {
  const history = useHistory();
  const [form, setForm]       = useState({ name: "", email: "", password: "", roles: "USER", phone: "" });
  const [message, setMessage] = useState("");
  const [msgType, setMsgType] = useState("danger");
  const [loading, setLoading] = useState(false);
  const [shake, setShake]     = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const register = async () => {
    if (!form.name || !form.email || !form.password || !form.phone) {
      setMsgType("danger");
      setMessage("Please fill in all required fields.");
      setShake(true); setTimeout(() => setShake(false), 400);
      return;
    }
    setLoading(true);
    try {
      await registerUser(form);
      setMsgType("success");
      setMessage("Account created! Redirecting…");
      setSuccess(true);
      setTimeout(() => history.push("/login"), 1500);
    } catch {
      setMsgType("danger");
      setMessage("Registration failed. Username or email may already exist.");
      setShake(true); setTimeout(() => setShake(false), 400);
    }
    setLoading(false);
  };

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
          <p className="fg-hero-eyebrow">Join 2 million+ customers</p>
          <h1 className="fg-hero-headline">
            Open your account<br />in <em>under 2 minutes.</em>
          </h1>
          <p className="fg-hero-sub">
            No paperwork, no branch visits. Set up your digital banking account instantly and start transacting right away.
          </p>
          <div className="fg-steps">
            <div className="fg-step">
              <div className="fg-step-num">1</div>
              <div className="fg-step-text">
                <div className="fg-step-title">Create your profile</div>
                <div className="fg-step-desc">Enter your name, email, and phone number</div>
              </div>
            </div>
            <div className="fg-step">
              <div className="fg-step-num">2</div>
              <div className="fg-step-text">
                <div className="fg-step-title">Verify your identity</div>
                <div className="fg-step-desc">Confirm via OTP sent to your registered contact</div>
              </div>
            </div>
            <div className="fg-step">
              <div className="fg-step-num">3</div>
              <div className="fg-step-text">
                <div className="fg-step-title">Start banking</div>
                <div className="fg-step-desc">Transfer, invest, and manage — all from your dashboard</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right auth panel ── */}
      <div className={`fg-auth-panel ${shake ? "fg-shake" : "fg-slide-in"}`}>

        {success ? (
          <div className="fg-success-overlay">
            <div className="fg-success-icon">✅</div>
            <h2 className="fg-auth-heading">Account Created!</h2>
            <p style={{ color: "#94a3b8", fontSize: "14px" }}>Redirecting you to sign in…</p>
          </div>
        ) : (
          <>
            <div className="fg-auth-tab-row">
              <Link to="/login" className="fg-auth-tab">Sign In</Link>
              <span className="fg-auth-tab active">Create Account</span>
            </div>

            <h2 className="fg-auth-heading">Create your account</h2>
            <p className="fg-auth-subheading">Fill in your details to get started with FinGenie</p>

            {message && (
              <div className={`fg-alert fg-alert-${msgType}`}>
                <i className={`bi ${msgType === "success" ? "bi-check-circle-fill" : "bi-exclamation-circle-fill"}`}></i>
                {message}
              </div>
            )}

            <div className="fg-row">
              <div className="fg-field">
                <label className="fg-field-label">Full Name</label>
                <div className="fg-input-wrap">
                  <span className="fg-input-icon"><i className="bi bi-person"></i></span>
                  <input name="name" type="text" className="fg-input" placeholder="John Doe" onChange={handleChange} />
                </div>
              </div>
              <div className="fg-field">
                <label className="fg-field-label">Phone</label>
                <div className="fg-input-wrap">
                  <span className="fg-input-icon"><i className="bi bi-telephone"></i></span>
                  <input name="phone" type="tel" className="fg-input" placeholder="+91 98765 43210" onChange={handleChange} />
                </div>
              </div>
            </div>

            <div className="fg-field">
              <label className="fg-field-label">Email Address</label>
              <div className="fg-input-wrap">
                <span className="fg-input-icon"><i className="bi bi-envelope"></i></span>
                <input name="email" type="email" className="fg-input" placeholder="you@example.com" onChange={handleChange} />
              </div>
            </div>

            <div className="fg-field">
              <label className="fg-field-label">Password</label>
              <div className="fg-input-wrap">
                <span className="fg-input-icon"><i className="bi bi-lock"></i></span>
                <input name="password" type="password" className="fg-input" placeholder="Create a strong password" onChange={handleChange} />
              </div>
            </div>

            <div className="fg-field">
              <label className="fg-field-label">Account Role</label>
              <div className="fg-input-wrap">
                <span className="fg-input-icon"><i className="bi bi-shield-check"></i></span>
                <select name="roles" className="fg-select" onChange={handleChange}>
                  <option value="USER">User</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </div>
            </div>

            <button className="fg-btn-primary" onClick={register} disabled={loading}>
              {loading
                ? <><span className="spinner-border spinner-border-sm" role="status"></span> Creating account…</>
                : <><i className="bi bi-person-plus"></i> Create Account</>
              }
            </button>

            <p className="fg-signin-link">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default Register;