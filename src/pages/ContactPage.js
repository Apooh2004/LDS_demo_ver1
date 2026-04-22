import { useState } from "react";

const S = {
  page: { minHeight: "100vh", background: "#f8faff" },
  hero: { background: "linear-gradient(135deg,#1e3a8a,#2563eb,#4338ca)", padding: "56px 32px 48px", textAlign: "center" },
  heroTitle: { fontSize: 34, fontWeight: 800, color: "#fff", marginBottom: 10 },
  heroSub: { fontSize: 15, color: "rgba(255,255,255,.82)", maxWidth: 480, margin: "0 auto" },
  section: { maxWidth: 960, margin: "0 auto", padding: "48px 32px" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 },
  infoCard: { background: "#fff", borderRadius: 16, padding: "32px", border: "1px solid #e5e7eb", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" },
  formCard: { background: "#fff", borderRadius: 16, padding: "32px", border: "1px solid #e5e7eb", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" },
  cardTitle: { fontSize: 18, fontWeight: 800, color: "#111827", marginBottom: 22 },
  infoRow: { display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 20 },
  infoIco: { width: 44, height: 44, borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 },
  infoLabel: { fontSize: 11.5, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 3 },
  infoValue: { fontSize: 14.5, fontWeight: 700, color: "#111827", lineHeight: 1.5 },
  label: { fontSize: 12.5, fontWeight: 700, color: "#374151", marginBottom: 6, display: "block" },
  input: { width: "100%", padding: "11px 14px", borderRadius: 10, border: "1.5px solid #e5e7eb", fontSize: 14, fontFamily: "inherit", outline: "none", boxSizing: "border-box", marginBottom: 14, transition: "border .2s" },
  textarea: { width: "100%", padding: "11px 14px", borderRadius: 10, border: "1.5px solid #e5e7eb", fontSize: 14, fontFamily: "inherit", outline: "none", boxSizing: "border-box", marginBottom: 14, resize: "vertical", minHeight: 120 },
  btn: { width: "100%", padding: "12px 0", background: "linear-gradient(135deg,#2563eb,#4f46e5)", color: "#fff", border: "none", borderRadius: 11, fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" },
  success: { background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 10, padding: "14px 18px", fontSize: 14, color: "#065f46", fontWeight: 600, textAlign: "center", marginBottom: 14 },
  mapBox: { marginTop: 32, borderRadius: 16, overflow: "hidden", border: "1px solid #e5e7eb" },
  socialRow: { display: "flex", gap: 10, marginTop: 20 },
  socialBtn: { flex: 1, padding: "10px 0", borderRadius: 10, border: "1.5px solid #e5e7eb", background: "#fff", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 700, color: "#374151", display: "flex", alignItems: "center", justifyContent: "center", gap: 7, transition: "all .2s" },
  faqBox: { marginTop: 40 },
  faqItem: { background: "#fff", borderRadius: 12, padding: "18px 22px", border: "1px solid #e5e7eb", marginBottom: 12 },
  faqQ: { fontSize: 14.5, fontWeight: 700, color: "#111827", marginBottom: 7 },
  faqA: { fontSize: 13.5, color: "#6b7280", lineHeight: 1.7 },
};

const INFO = [
  { ico: "🏢", bg: "#eff6ff", label: "Organisation", value: "Learn Data Skill" },
  { ico: "📍", bg: "#ecfdf5", label: "Location", value: "Hyderabad, Telangana, India — 500001" },
  { ico: "📞", bg: "#fef3c7", label: "Phone / WhatsApp", value: "+91 6301773028" },
  { ico: "✉️", bg: "#f5f3ff", label: "Email", value: "hello@learndataskill.com" },
  { ico: "🕐", bg: "#fef2f2", label: "Support Hours", value: "Mon – Sat: 9:00 AM – 7:00 PM IST" },
];

const FAQS = [
  { q: "Are all courses completely free?", a: "Yes! Every course, every module, every quiz is 100% free. No hidden charges, no premium tier. We believe learning should be accessible to everyone." },
  { q: "Do I need to create an account to learn?", a: "No. You can start learning immediately without any account. Creating an account lets you track progress and save your place across devices." },
  { q: "I found an error in a lesson. How do I report it?", a: "We love feedback! Email us at hello@learndataskill.com with the course name, module number, and the error. We typically fix reported errors within 48 hours." },
  { q: "Can I suggest a new course topic?", a: "Absolutely. Use the contact form above or email us. We review all suggestions and have added courses based on community requests before." },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div style={S.page}>
      <div style={S.hero}>
        <div style={{ fontSize: 44, marginBottom: 12 }}>📬</div>
        <div style={S.heroTitle}>Get in Touch</div>
        <div style={S.heroSub}>Have a question, suggestion, or just want to say hi? We'd love to hear from you.</div>
      </div>

      <div style={S.section}>
        <div style={S.grid}>
          {/* INFO */}
          <div>
            <div style={S.infoCard}>
              <div style={S.cardTitle}>Contact Information</div>
              {INFO.map(i => (
                <div key={i.label} style={S.infoRow}>
                  <div style={{ ...S.infoIco, background: i.bg }}>{i.ico}</div>
                  <div><div style={S.infoLabel}>{i.label}</div><div style={S.infoValue}>{i.value}</div></div>
                </div>
              ))}
              <div style={S.socialRow}>
                {[["💬","WhatsApp"],["🐦","Twitter"],["💼","LinkedIn"]].map(([ico, lbl]) => (
                  <button key={lbl} style={S.socialBtn}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#2563eb"; e.currentTarget.style.color = "#2563eb"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.color = "#374151"; }}>
                    {ico} {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* MAP placeholder */}
            <div style={S.mapBox}>
              <div style={{ background: "linear-gradient(135deg,#dbeafe,#ede9fe)", padding: "48px 32px", textAlign: "center" }}>
                <div style={{ fontSize: 40, marginBottom: 10 }}>📍</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: "#1e40af", marginBottom: 6 }}>Hyderabad, Telangana</div>
                <div style={{ fontSize: 13.5, color: "#3b82f6" }}>The City of Pearls 🦪 — India's IT Hub</div>
              </div>
            </div>
          </div>

          {/* FORM */}
          <div style={S.formCard}>
            <div style={S.cardTitle}>Send Us a Message</div>
            {sent && <div style={S.success}>✅ Message sent! We'll reply within 24 hours.</div>}
            <label style={S.label}>Your Name *</label>
            <input style={S.input} placeholder="Priya Sharma" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            <label style={S.label}>Email Address *</label>
            <input style={S.input} type="email" placeholder="priya@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            <label style={S.label}>Subject</label>
            <input style={S.input} placeholder="e.g. Question about SQL module 3" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
            <label style={S.label}>Message *</label>
            <textarea style={S.textarea} placeholder="Type your message here..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
            <button style={S.btn} onClick={handleSubmit}>Send Message 📤</button>
          </div>
        </div>

        {/* FAQS */}
        <div style={S.faqBox}>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#111827", marginBottom: 20 }}>Frequently Asked Questions</div>
          {FAQS.map(f => (
            <div key={f.q} style={S.faqItem}>
              <div style={S.faqQ}>❓ {f.q}</div>
              <div style={S.faqA}>{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
