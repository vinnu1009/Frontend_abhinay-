import React, { useState, useRef, useEffect } from "react";
import { verifyOtp } from "../../api/authApi";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

  * { box-sizing: border-box; }

  .fg-root {
    min-height: 100vh;
    display: flex;
    font-family: 'Inter', sans-serif;
    background: #0a0f1e;
  }

  /* ── Left hero ── */
  .fg-hero {
    flex: 1; display: flex; flex-direction: column;
    justify-content: center; padding: 3rem 4rem;
    position: relative; overflow: hidden;
  }
  .fg-hero-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(37,99,235,0.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(37,99,235,0.06) 1px, transparent 1px);
    background-size: 48px 48px;
  }
  .fg-shield-graphic {
    position: absolute; bottom: -60px; right: -60px;
    width: 320px; height: 320px; opacity: 0.04;
    font-size: 280px; line-height: 1;
    display: flex; align-items: center; justify-content: center;
    pointer-events: none; user-select: none;
  }
  .fg-hero-glow {
    position: absolute; width: 400px; height: 400px; border-radius: 50%;
    background: radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 70%);
    top: -60px; left: -60px; pointer-events: none;
    animation: glowPulse 4s ease-in-out infinite;
  }
  @keyframes glowPulse {
    0%,100% { opacity: 0.6; transform: scale(1); }
    50%      { opacity: 1; transform: scale(1.05); }
  }
  .fg-hero-content { position: relative; z-index: 1; }
  .fg-brand-lockup { display: flex; align-items: center; gap: 12px; margin-bottom: 3rem; }
  .fg-brand-icon {
    width: 44px; height: 44px; background: #2563eb; border-radius: 10px;
    display: flex; align-items: center; justify-content: center; font-size: 20px;
  }
  .fg-brand-name { font-size: 20px; font-weight: 700; color: #fff; letter-spacing: -0.3px; }
  .fg-brand-name span { color: #facc15; }

  .fg-hero-eyebrow {
    font-size: 11px; font-weight: 600; letter-spacing: 2px;
    text-transform: uppercase; color: #facc15; margin-bottom: 16px;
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

  .fg-security-features { display: flex; flex-direction: column; gap: 16px; }
  .fg-sec-item { display: flex; align-items: center; gap: 14px; }
  .fg-sec-icon {
    width: 38px; height: 38px; border-radius: 10px;
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
    display: flex; align-items: center; justify-content: center;
    font-size: 16px; flex-shrink: 0;
  }
  .fg-sec-text { font-size: 13px; color: rgba(255,255,255,0.55); }
  .fg-sec-title { font-size: 14px; font-weight: 600; color: #fff; margin-bottom: 2px; }

  /* ── Right OTP panel ── */
  .fg-auth-panel {
    width: 440px; flex-shrink: 0; background: #fff;
    display: flex; flex-direction: column; justify-content: center;
    padding: 3rem 3rem;
  }

  .fg-otp-icon-wrap {
    width: 72px; height: 72px; border-radius: 20px;
    background: #eff6ff; border: 2px solid #bfdbfe;
    display: flex; align-items: center; justify-content: center;
    font-size: 32px; margin-bottom: 20px;
    animation: float 3s ease-in-out infinite;
  }
  @keyframes float {
    0%,100% { transform: translateY(0); }
    50%      { transform: translateY(-5px); }
  }

  .fg-auth-heading { font-size: 22px; font-weight: 700; color: #0f172a; letter-spacing: -0.5px; margin-bottom: 6px; }
  .fg-auth-subheading { font-size: 13px; color: #94a3b8; margin-bottom: 28px; line-height: 1.6; }
  .fg-auth-subheading strong { color: #475569; font-weight: 600; }

  /* 6-box OTP input */
  .fg-otp-boxes {
    display: flex; gap: 10px; margin-bottom: 28px; justify-content: center;
  }
  .fg-otp-box {
    width: 52px; height: 60px; border: 1.5px solid #e2e8f0; border-radius: 12px;
    font-size: 24px; font-weight: 700; text-align: center; color: #0f172a;
    background: #f8fafc; font-family: 'Inter', sans-serif; outline: none;
    transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
    caret-color: transparent;
  }
  .fg-otp-box:focus {
    border-color: #2563eb; background: #fff;
    box-shadow: 0 0 0 3px rgba(37,99,235,0.12);
  }
  .fg-otp-box.filled {
    border-color: #2563eb; background: #eff6ff; color: #1d4ed8;
  }

  .fg-btn-primary {
    width: 100%; padding: 13px; background: #2563eb; border: none;
    border-radius: 10px; color: #fff; font-size: 14px; font-weight: 600;
    cursor: pointer; font-family: 'Inter', sans-serif;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    transition: transform 0.13s, box-shadow 0.13s, background 0.13s;
  }
  .fg-btn-primary:hover:not(:disabled) {
    background: #1d4ed8; transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(37,99,235,0.3);
  }
  .fg-btn-primary:active:not(:disabled) { transform: translateY(0) scale(0.98); }
  .fg-btn-primary:disabled { opacity: 0.55; cursor: not-allowed; }

  .fg-otp-hint {
    display: flex; align-items: center; gap: 8px;
    font-size: 12px; color: #94a3b8; margin-top: 18px;
    padding: 10px 14px; background: #f8fafc;
    border-radius: 8px; border: 1px solid #f1f5f9;
  }

  .fg-alert {
    display: flex; align-items: center; gap: 8px;
    border-radius: 8px; padding: 10px 14px;
    font-size: 13px; margin-bottom: 20px;
  }
  .fg-alert-danger  { background: #fef2f2; border: 1px solid #fecaca; color: #dc2626; }
  .fg-alert-success { background: #f0fdf4; border: 1px solid #bbf7d0; color: #16a34a; }

  /* Progress dots */
  .fg-progress {
    display: flex; align-items: center; gap: 8px; margin-bottom: 28px;
  }
  .fg-prog-step {
    display: flex; align-items: center; gap: 6px;
    font-size: 12px; font-weight: 500;
  }
  .fg-prog-dot {
    width: 20px; height: 20px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 10px; font-weight: 700;
  }
  .fg-prog-dot.done { background: #dcfce7; color: #16a34a; }
  .fg-prog-dot.active { background: #2563eb; color: #fff; }
  .fg-prog-dot.pending { background: #f1f5f9; color: #94a3b8; }
  .fg-prog-label.done { color: #16a34a; }
  .fg-prog-label.active { color: #0f172a; font-weight: 600; }
  .fg-prog-label.pending { color: #cbd5e1; }
  .fg-prog-line { flex: 1; height: 1.5px; background: #e2e8f0; }
  .fg-prog-line.done { background: #86efac; }

  /* Success overlay */
  .fg-success-overlay {
    display: flex; flex-direction: column; align-items: center;
    justify-content: center; text-align: center;
  }
  .fg-success-icon {
    width: 88px; height: 88px; border-radius: 24px;
    background: #f0fdf4; border: 2px solid #bbf7d0;
    display: flex; align-items: center; justify-content: center;
    font-size: 44px; margin-bottom: 20px;
    animation: popIn 0.5s cubic-bezier(0.175,0.885,0.32,1.275);
  }
  @keyframes popIn {
    0% { transform:scale(0); opacity:0; } 60% { transform:scale(1.15); } 100% { transform:scale(1); opacity:1; }
  }

  @keyframes slideIn { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
  @keyframes shake {
    0%,100% { transform:translateX(0); } 20% { transform:translateX(-6px); }
    40% { transform:translateX(6px); } 60% { transform:translateX(-4px); } 80% { transform:translateX(4px); }
  }
  .fg-slide-in { animation: slideIn 0.4s ease-out; }
  .fg-shake    { animation: shake 0.4s ease-in-out; }

  @media (max-width: 768px) {
    .fg-root { flex-direction: column; }
    .fg-hero { padding: 2rem 1.5rem; }
    .fg-hero-headline { font-size: 26px; }
    .fg-auth-panel { width: 100%; padding: 2rem 1.5rem; }
    .fg-otp-box { width: 44px; height: 54px; font-size: 20px; }
  }
`;

function VerifyOtp(props) {
  const [digits, setDigits]   = useState(["", "", "", "", "", ""]);
  const [message, setMessage] = useState("");
  const [msgType, setMsgType] = useState("danger");
  const [loading, setLoading] = useState(false);
  const [shake, setShake]     = useState(false);
  const [verified, setVerified] = useState(false);
  const inputsRef = useRef([]);

  const otp = digits.join("");

  const handleDigit = (index, value) => {
    const char = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = char;
    setDigits(next);
    if (char && index < 5) inputsRef.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (digits[index]) {
        const next = [...digits]; next[index] = ""; setDigits(next);
      } else if (index > 0) {
        inputsRef.current[index - 1]?.focus();
      }
    }
    if (e.key === "Enter" && otp.length === 6) verify();
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pasted.length === 6) {
      setDigits(pasted.split(""));
      inputsRef.current[5]?.focus();
    }
    e.preventDefault();
  };

  const verify = async () => {
    setLoading(true);
    try {
      const response = await verifyOtp({ userId: localStorage.getItem("tempUserId"), otp });
      const data = response.data;
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("userId", data.userId);
      setMsgType("success");
      setMessage("Identity verified successfully!");
      setVerified(true);
      setTimeout(() => {
        props.history.push(data.role === "ADMIN" ? "/admin" : "/dashboard");
      }, 900);
    } catch {
      setMsgType("danger");
      setMessage("Incorrect OTP. Please check and try again.");
      setShake(true); setTimeout(() => setShake(false), 400);
      setDigits(["", "", "", "", "", ""]);
      inputsRef.current[0]?.focus();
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
        <div className="fg-shield-graphic">🛡</div>
        <div className="fg-hero-content">
          <div className="fg-brand-lockup">
            <div className="fg-brand-icon">🏦</div>
            <span className="fg-brand-name">Fin<span>Genie</span> Bank</span>
          </div>
          <p className="fg-hero-eyebrow">Two-factor authentication</p>
          <h1 className="fg-hero-headline">
            One step away<br />from your <em>secure</em><br />dashboard.
          </h1>
          <p className="fg-hero-sub">
            We sent a one-time password to your registered email and phone. This keeps your account safe even if your password is ever compromised.
          </p>
          <div className="fg-security-features">
            <div className="fg-sec-item">
              <div className="fg-sec-icon">🔐</div>
              <div>
                <div className="fg-sec-title">OTP expires in 10 minutes</div>
                <div className="fg-sec-text">Time-limited codes prevent replay attacks</div>
              </div>
            </div>
            <div className="fg-sec-item">
              <div className="fg-sec-icon">📱</div>
              <div>
                <div className="fg-sec-title">Delivered to your device</div>
                <div className="fg-sec-text">Check your registered email or phone number</div>
              </div>
            </div>
            <div className="fg-sec-item">
              <div className="fg-sec-icon">🚫</div>
              <div>
                <div className="fg-sec-title">Never share your OTP</div>
                <div className="fg-sec-text">FinGenie will never ask for your code by phone or chat</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right OTP panel ── */}
      <div className={`fg-auth-panel ${shake ? "fg-shake" : "fg-slide-in"}`}>

        {verified ? (
          <div className="fg-success-overlay">
            <div className="fg-success-icon">✅</div>
            <h2 className="fg-auth-heading">Identity Verified</h2>
            <p style={{ color: "#94a3b8", fontSize: "14px", marginTop: "8px" }}>
              Taking you to your dashboard…
            </p>
          </div>
        ) : (
          <>
            {/* Step progress */}
            <div className="fg-progress">
              <div className="fg-prog-step">
                <div className="fg-prog-dot done">✓</div>
                <span className="fg-prog-label done">Sign in</span>
              </div>
              <div className="fg-prog-line done"></div>
              <div className="fg-prog-step">
                <div className="fg-prog-dot active">2</div>
                <span className="fg-prog-label active">Verify OTP</span>
              </div>
              <div className="fg-prog-line"></div>
              <div className="fg-prog-step">
                <div className="fg-prog-dot pending">3</div>
                <span className="fg-prog-label pending">Dashboard</span>
              </div>
            </div>

            <div className="fg-otp-icon-wrap">🔑</div>

            <h2 className="fg-auth-heading">Enter verification code</h2>
            <p className="fg-auth-subheading">
              We sent a <strong>6-digit OTP</strong> to your registered email and phone number. It expires in 10 minutes.
            </p>

            {message && (
              <div className={`fg-alert fg-alert-${msgType}`}>
                <i className={`bi ${msgType === "success" ? "bi-check-circle-fill" : "bi-exclamation-circle-fill"}`}></i>
                {message}
              </div>
            )}

            {/* 6-box OTP input */}
            <div className="fg-otp-boxes" onPaste={handlePaste}>
              {digits.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => (inputsRef.current[i] = el)}
                  className={`fg-otp-box ${d ? "filled" : ""}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={d}
                  onChange={(e) => handleDigit(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  autoFocus={i === 0}
                />
              ))}
            </div>

            <button
              className="fg-btn-primary"
              onClick={verify}
              disabled={loading || otp.length < 6}
            >
              {loading
                ? <><span className="spinner-border spinner-border-sm" role="status"></span> Verifying…</>
                : <><i className="bi bi-shield-check"></i> Verify & Continue</>
              }
            </button>

            <div className="fg-otp-hint">
              <i className="bi bi-info-circle" style={{ color: "#64748b" }}></i>
              Didn't get a code? Check your spam folder or contact support.
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default VerifyOtp;