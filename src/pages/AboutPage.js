const S = {
  page: { minHeight: "100vh", background: "#f8faff" },
  hero: { background: "linear-gradient(135deg,#1e3a8a,#2563eb,#4338ca)", padding: "60px 32px 52px", textAlign: "center" },
  heroEmoji: { fontSize: 52, marginBottom: 14 },
  heroTitle: { fontSize: 36, fontWeight: 800, color: "#fff", marginBottom: 10 },
  heroSub: { fontSize: 15.5, color: "rgba(255,255,255,.85)", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 },
  section: { maxWidth: 1000, margin: "0 auto", padding: "52px 32px" },
  missionBox: { background: "#fff", borderRadius: 18, padding: "40px 44px", border: "1px solid #e5e7eb", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", marginBottom: 40, textAlign: "center" },
  missionTitle: { fontSize: 22, fontWeight: 800, color: "#111827", marginBottom: 14 },
  missionText: { fontSize: 15.5, color: "#4b5563", lineHeight: 1.85, maxWidth: 680, margin: "0 auto" },
  valuesGrid: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, marginBottom: 44 },
  valueCard: { background: "#fff", borderRadius: 14, padding: "26px 22px", border: "1px solid #e5e7eb", textAlign: "center" },
  valueEmoji: { fontSize: 36, marginBottom: 12 },
  valueTitle: { fontSize: 15, fontWeight: 800, color: "#111827", marginBottom: 8 },
  valueText: { fontSize: 13.5, color: "#6b7280", lineHeight: 1.7 },
  teamGrid: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, marginBottom: 44 },
  teamCard: { background: "#fff", borderRadius: 14, padding: "28px 20px", border: "1px solid #e5e7eb", textAlign: "center" },
  avatar: { width: 68, height: 68, borderRadius: "50%", margin: "0 auto 14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 800, color: "#fff" },
  teamName: { fontSize: 15, fontWeight: 800, color: "#111827", marginBottom: 4 },
  teamRole: { fontSize: 12.5, color: "#6b7280", marginBottom: 8 },
  teamBio: { fontSize: 13, color: "#9ca3af", lineHeight: 1.6 },
  statsRow: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 44 },
  statBox: { background: "linear-gradient(135deg,#eff6ff,#dbeafe)", borderRadius: 14, padding: "24px 16px", textAlign: "center", border: "1px solid #bfdbfe" },
  statNum: { fontSize: 28, fontWeight: 800, color: "#1e40af", marginBottom: 4 },
  statLbl: { fontSize: 12.5, color: "#3b82f6", fontWeight: 600 },
};

const TEAM = [
  { name: "Aditya Sharma", role: "Founder & CEO", bio: "10 years in data science at Flipkart and Amazon. Passionate about making data education accessible.", emoji: "👨‍💻", color: "#2563eb" },
  { name: "Priya Nair", role: "Head of Content", bio: "Ex-Zomato data analyst. Believes everyone deserves access to quality data education.", emoji: "👩‍🏫", color: "#059669" },
  { name: "Karan Patel", role: "Tech Lead", bio: "Full-stack developer with 8 years experience. Built the platform from scratch.", emoji: "⚙️", color: "#7c3aed" },
  { name: "Sneha Reddy", role: "Data Science Instructor", bio: "PhD in Statistics. Former faculty at BITS Pilani. Expert in Python and ML.", emoji: "📊", color: "#d97706" },
  { name: "Raj Mehta", role: "Community Manager", bio: "Connects 2000+ learners. Runs weekly live sessions and doubt-clearing workshops.", emoji: "🤝", color: "#dc2626" },
  { name: "Ananya Singh", role: "UX Designer", bio: "Designed the platform to be clean, simple, and distraction-free for learners.", emoji: "🎨", color: "#0891b2" },
];

const VALUES = [
  { emoji: "🆓", title: "Always Free", text: "We believe quality education should cost nothing. All 60+ modules are and will always be free." },
  { emoji: "🇮🇳", title: "India First", text: "Examples from Zomato, Paytm, IRCTC — content built for Indian learners with Indian context." },
  { emoji: "🎯", title: "Practical Focus", text: "No theory for the sake of theory. Every concept is tied to a real business problem you'll face at work." },
  { emoji: "🚀", title: "Career Driven", text: "We track what skills companies actually hire for and build content around real job requirements." },
  { emoji: "💬", title: "Community", text: "Learning is better together. Join 2000+ learners on our Discord and WhatsApp communities." },
  { emoji: "🔄", title: "Always Updated", text: "Data tools evolve fast. We update content quarterly to reflect the latest industry practices." },
];

export default function AboutPage() {
  return (
    <div style={S.page}>
      <div style={S.hero}>
        <div style={S.heroEmoji}>🎓</div>
        <div style={S.heroTitle}>About LearnDataSkills</div>
        <div style={S.heroSub}>We're on a mission to make data education free, practical, and accessible to every Indian learner — regardless of their background or budget.</div>
      </div>

      <div style={S.section}>
        {/* MISSION */}
        <div style={S.missionBox}>
          <div style={S.missionTitle}>Our Mission</div>
          <div style={S.missionText}>
            We started LearnDataSkills in 2023 from Hyderabad with one belief: the skills that get you hired as a data analyst shouldn't be locked behind expensive courses or college degrees. SQL, Python, Power BI, Tableau, Excel, Java — these are learnable by anyone with dedication and the right guidance.
            <br /><br />
            Every lesson is written in plain language with real Indian examples. Every concept is explained as if you're hearing it for the first time. Because that's exactly how we wish someone had taught us.
          </div>
        </div>

        {/* STATS */}
        <div style={{ fontSize: 20, fontWeight: 800, color: "#111827", marginBottom: 20 }}>Our Impact</div>
        <div style={S.statsRow}>
          {[["2,000+", "Active Learners"], ["60+", "Free Modules"], ["6", "Courses"], ["4.8★", "Avg Rating"]].map(([n, l]) => (
            <div key={l} style={S.statBox}><div style={S.statNum}>{n}</div><div style={S.statLbl}>{l}</div></div>
          ))}
        </div>

        {/* VALUES */}
        <div style={{ fontSize: 20, fontWeight: 800, color: "#111827", marginBottom: 20 }}>Our Values</div>
        <div style={S.valuesGrid}>
          {VALUES.map(v => (
            <div key={v.title} style={S.valueCard}>
              <div style={S.valueEmoji}>{v.emoji}</div>
              <div style={S.valueTitle}>{v.title}</div>
              <div style={S.valueText}>{v.text}</div>
            </div>
          ))}
        </div>

        {/* TEAM */}
        <div style={{ fontSize: 20, fontWeight: 800, color: "#111827", marginBottom: 20 }}>Meet the Team</div>
        <div style={S.teamGrid}>
          {TEAM.map(t => (
            <div key={t.name} style={S.teamCard}>
              <div style={{ ...S.avatar, background: t.color }}>{t.name[0]}</div>
              <div style={S.teamName}>{t.name}</div>
              <div style={S.teamRole}>{t.role}</div>
              <div style={S.teamBio}>{t.bio}</div>
            </div>
          ))}
        </div>

        {/* STORY */}
        <div style={{ background: "linear-gradient(135deg,#f0f9ff,#e0f2fe)", borderRadius: 16, padding: "36px 40px", border: "1px solid #bae6fd", marginTop: 8 }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#0369a1", marginBottom: 14 }}>📍 Our Story</div>
          <p style={{ fontSize: 14.5, color: "#075985", lineHeight: 1.85, margin: 0 }}>
            LearnDataSkills was born in a small apartment in Hyderabad in 2023. Our founder Aditya, after years of working in data at Flipkart, noticed that most of his colleagues with non-technical backgrounds struggled to upskill — not because they weren't smart, but because available courses were either too expensive, too theoretical, or used examples that felt irrelevant to Indian work contexts.
            <br /><br />
            He started writing simple, jargon-free SQL tutorials with examples from Zomato and IRCTC. Friends shared them. Then colleagues. Then strangers from LinkedIn. Within 6 months, 500 people were learning from his notes.
            <br /><br />
            Today, LearnDataSkills is a full platform with 6 courses, 60+ modules, interactive code editors, and a community of 2000+ learners — all completely free. We're based in Hyderabad and proud of it. 🇮🇳
          </p>
        </div>
      </div>
    </div>
  );
}
