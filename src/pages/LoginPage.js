import { useState } from "react";
import { useAuth } from "../components/AuthContext";

const S = {
  wrap: { minHeight: "100vh", background: "linear-gradient(135deg,#e8f0ff 0%,#ede9ff 60%,#e8fdf0 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 },
  card: { background: "#fff", borderRadius: 20, padding: "44px 40px", maxWidth: 420, width: "100%", boxShadow: "0 20px 60px rgba(37,99,235,.15)", border: "1px solid #e5e7eb" },
  logo: { display: "flex", alignItems: "center", gap: 10, justifyContent: "center", marginBottom: 28 },
  logoMark: { width: 40, height: 40, background: "linear-gradient(135deg,#2563eb,#4f46e5)", borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 20 },
  logoText: { fontWeight: 800, fontSize: 18, color: "#111827" },
  title: { fontSize: 22, fontWeight: 800, color: "#111827", textAlign: "center", marginBottom: 6 },
  sub: { fontSize: 14, color: "#6b7280", textAlign: "center", marginBottom: 28, lineHeight: 1.6 },
  tabs: { display: "flex", background: "#f3f4f6", borderRadius: 10, padding: 4, marginBottom: 22, gap: 4 },
  tab: { flex: 1, padding: "8px 0", borderRadius: 8, fontSize: 13.5, fontWeight: 700, cursor: "pointer", border: "none", transition: "all .2s", fontFamily: "inherit" },
  label: { fontSize: 12.5, fontWeight: 700, color: "#374151", marginBottom: 6, display: "block" },
  input: { width: "100%", padding: "11px 14px", borderRadius: 10, border: "1.5px solid #e5e7eb", fontSize: 14, fontFamily: "inherit", outline: "none", boxSizing: "border-box", transition: "border .2s" },
  inputFocus: { borderColor: "#2563eb" },
  btnPrimary: { width: "100%", padding: "12px 0", background: "linear-gradient(135deg,#2563eb,#4f46e5)", color: "#fff", border: "none", borderRadius: 11, fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", marginTop: 16, transition: "all .2s" },
  divider: { display: "flex", alignItems: "center", gap: 12, margin: "20px 0" },
  divLine: { flex: 1, height: 1, background: "#e5e7eb" },
  divText: { fontSize: 12, color: "#9ca3af", fontWeight: 600 },
  googleBtn: { width: "100%", padding: "11px 0", background: "#fff", color: "#374151", border: "1.5px solid #e5e7eb", borderRadius: 11, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, transition: "all .2s" },
  otpRow: { display: "flex", gap: 8 },
  otpInput: { flex: 1, padding: "11px 14px", borderRadius: 10, border: "1.5px solid #e5e7eb", fontSize: 14, fontFamily: "inherit", outline: "none", boxSizing: "border-box" },
  otpBtn: { padding: "11px 16px", background: "#eff6ff", color: "#2563eb", border: "1.5px solid #bfdbfe", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" },
  success: { background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 10, padding: "12px 16px", fontSize: 13.5, color: "#065f46", fontWeight: 600, marginBottom: 14, textAlign: "center" },
  error: { background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, padding: "12px 16px", fontSize: 13.5, color: "#991b1b", fontWeight: 600, marginBottom: 14, textAlign: "center" },
  terms: { fontSize: 11.5, color: "#9ca3af", textAlign: "center", marginTop: 18, lineHeight: 1.6 },
};

export default function LoginPage({ onBack }) {
  const { login } = useAuth();
  const [tab, setTab] = useState("mobile"); // mobile | email
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [msg, setMsg] = useState(null);
  const [focused, setFocused] = useState("");

  const sendOtp = () => {
    const val = tab === "mobile" ? mobile : email;
    if (tab === "mobile" && !/^\d{10}$/.test(val)) { setMsg({ type: "error", text: "Enter a valid 10-digit mobile number" }); return; }
    if (tab === "email" && !/\S+@\S+\.\S+/.test(val)) { setMsg({ type: "error", text: "Enter a valid email address" }); return; }
    setOtpSent(true);
    setMsg({ type: "success", text: `OTP sent to ${val}! (Demo: use 123456)` });
  };

  const verifyOtp = () => {
    if (otp !== "123456") { setMsg({ type: "error", text: "Incorrect OTP. Demo OTP is 123456" }); return; }
    const identifier = tab === "mobile" ? mobile : email;
    const name = tab === "mobile" ? "User " + mobile.slice(-4) : email.split("@")[0];
    login({ name, email: tab === "email" ? email : "", mobile: tab === "mobile" ? mobile : "", avatar: name[0].toUpperCase(), method: tab });
    onBack();
  };

  const googleLogin = () => {
    login({ name: "Google User", email: "user@gmail.com", mobile: "", avatar: "G", method: "google" });
    onBack();
  };

  return (
    <div style={S.wrap}>
      <div style={S.card}>
        <div style={S.logo}>
          <div style={S.logoMark}>L</div>
          <div style={S.logoText}>Learn<span style={{ color: "#2563eb" }}>Data</span>Skills</div>
        </div>
        <div style={S.title}>Welcome Back 👋</div>
        <div style={S.sub}>Sign in to track your progress and access all courses</div>

        {msg && <div style={msg.type === "error" ? S.error : S.success}>{msg.text}</div>}

        {/* TABS */}
        <div style={S.tabs}>
          {[["mobile", "📱 Mobile"], ["email", "✉️ Email"]].map(([id, label]) => (
            <button key={id} style={{ ...S.tab, background: tab === id ? "#fff" : "transparent", color: tab === id ? "#2563eb" : "#6b7280", boxShadow: tab === id ? "0 2px 8px rgba(0,0,0,0.08)" : "none" }}
              onClick={() => { setTab(id); setOtpSent(false); setMsg(null); setOtp(""); }}>{label}</button>
          ))}
        </div>

        {/* INPUT */}
        {tab === "mobile" ? (
          <div style={{ marginBottom: 14 }}>
            <label style={S.label}>Mobile Number</label>
            <div style={S.otpRow}>
              <span style={{ display: "flex", alignItems: "center", padding: "0 12px", background: "#f3f4f6", borderRadius: "10px 0 0 10px", border: "1.5px solid #e5e7eb", borderRight: "none", fontSize: 14, color: "#374151", fontWeight: 600 }}>+91</span>
              <input style={{ ...S.otpInput, borderRadius: "0 10px 10px 0", flex: 1 }} placeholder="Enter 10-digit number" maxLength={10}
                value={mobile} onChange={e => setMobile(e.target.value.replace(/\D/g, ""))} />
            </div>
          </div>
        ) : (
          <div style={{ marginBottom: 14 }}>
            <label style={S.label}>Email Address</label>
            <input style={{ ...S.input, borderColor: focused === "email" ? "#2563eb" : "#e5e7eb" }}
              placeholder="your@email.com" type="email" value={email} onChange={e => setEmail(e.target.value)}
              onFocus={() => setFocused("email")} onBlur={() => setFocused("")} />
          </div>
        )}

        {/* OTP */}
        {otpSent && (
          <div style={{ marginBottom: 4 }}>
            <label style={S.label}>Enter OTP</label>
            <div style={S.otpRow}>
              <input style={S.otpInput} placeholder="6-digit OTP" maxLength={6}
                value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, ""))} />
              <button style={S.otpBtn} onClick={sendOtp}>Resend</button>
            </div>
          </div>
        )}

        {!otpSent
          ? <button style={S.btnPrimary} onClick={sendOtp}>Send OTP →</button>
          : <button style={S.btnPrimary} onClick={verifyOtp}>Verify & Login ✓</button>
        }

        <div style={S.divider}><div style={S.divLine} /><span style={S.divText}>OR</span><div style={S.divLine} /></div>

        <button style={S.googleBtn} onClick={googleLogin}
          onMouseEnter={e => e.currentTarget.style.borderColor = "#2563eb"}
          onMouseLeave={e => e.currentTarget.style.borderColor = "#e5e7eb"}>
          <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          Continue with Google
        </button>

        <div style={S.terms}>By signing in, you agree to our Terms of Service and Privacy Policy</div>
        <div style={{ textAlign: "center", marginTop: 16 }}>
          <button onClick={onBack} style={{ background: "none", border: "none", color: "#6b7280", fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>← Back to Home</button>
        </div>
      </div>
    </div>
  );
}
