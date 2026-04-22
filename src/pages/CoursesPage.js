const COURSES_DATA = [
  { id: "sql", title: "SQL for Data Analysis", subtitle: "Databases, queries, joins & analytics", level: "Beginner", modules: 10, thumb: "linear-gradient(135deg,#e0f2fe,#bae6fd)", emoji: "🗄️", color: "#0078d4", badge: { bg: "#d1fae5", color: "#065f46" }, desc: "Learn to talk to databases using SQL. Used by every company — from Zomato to HDFC Bank. No prior knowledge needed." },
  { id: "python", title: "Python for Data Science", subtitle: "NumPy, Pandas, Matplotlib", level: "Beginner", modules: 10, thumb: "linear-gradient(135deg,#fef3c7,#fde68a)", emoji: "🐍", color: "#3776ab", badge: { bg: "#d1fae5", color: "#065f46" }, desc: "The world's most popular data language. Build data pipelines, create visualisations, and automate analysis." },
  { id: "excel", title: "Excel for Data Analysis", subtitle: "Formulas, Pivot Tables, Dashboards", level: "Beginner", modules: 10, thumb: "linear-gradient(135deg,#d1fae5,#a7f3d0)", emoji: "📊", color: "#217346", badge: { bg: "#d1fae5", color: "#065f46" }, desc: "The most used tool in every office. Master VLOOKUP, Pivot Tables, and build dashboards your manager will love." },
  { id: "powerbi", title: "Power BI Bootcamp", subtitle: "DAX, Reports, Interactive Dashboards", level: "Intermediate", modules: 10, thumb: "linear-gradient(135deg,#fce7f3,#fbcfe8)", emoji: "📈", color: "#f2c811", badge: { bg: "#fef3c7", color: "#92400e" }, desc: "Microsoft's free BI tool. Build stunning interactive dashboards. Most in-demand BI skill in India right now." },
  { id: "tableau", title: "Tableau Visualisation", subtitle: "Charts, Dashboards, Story Points", level: "Intermediate", modules: 10, thumb: "linear-gradient(135deg,#ede9fe,#ddd6fe)", emoji: "🎨", color: "#1f77b4", badge: { bg: "#fef3c7", color: "#92400e" }, desc: "The premium data visualisation tool. Used by Amazon, McKinsey, and the WHO. Beautiful charts with drag-and-drop." },
  { id: "java", title: "Java Programming", subtitle: "OOP, Collections, Real Projects", level: "Beginner", modules: 10, thumb: "linear-gradient(135deg,#fee2e2,#fecaca)", emoji: "☕", color: "#e76f00", badge: { bg: "#d1fae5", color: "#065f46" }, desc: "The backbone of Android and banking software in India. Learn OOP, data structures, and build real applications." },
];

const S = {
  page: { minHeight: "100vh", background: "#f8faff" },
  hero: { background: "linear-gradient(135deg,#1e3a8a,#2563eb,#4338ca)", padding: "52px 32px 44px", textAlign: "center" },
  heroTitle: { fontSize: 34, fontWeight: 800, color: "#fff", marginBottom: 10 },
  heroSub: { fontSize: 15, color: "rgba(255,255,255,.82)", maxWidth: 520, margin: "0 auto" },
  section: { maxWidth: 1100, margin: "0 auto", padding: "44px 32px" },
  filters: { display: "flex", gap: 10, marginBottom: 28, flexWrap: "wrap" },
  filterBtn: { padding: "7px 16px", borderRadius: 99, fontSize: 13, fontWeight: 700, cursor: "pointer", border: "1.5px solid #e5e7eb", background: "#fff", color: "#6b7280", fontFamily: "inherit", transition: "all .18s" },
  grid: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 },
  card: { background: "#fff", borderRadius: 16, overflow: "hidden", border: "1px solid #e5e7eb", cursor: "pointer", transition: "all .22s", display: "flex", flexDirection: "column" },
  thumb: { height: 120, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52 },
  body: { padding: "18px", flex: 1, display: "flex", flexDirection: "column", gap: 8 },
  title: { fontSize: 15, fontWeight: 800, color: "#111827" },
  sub: { fontSize: 12.5, color: "#9ca3af" },
  desc: { fontSize: 13, color: "#6b7280", lineHeight: 1.65, marginTop: 2 },
  meta: { display: "flex", gap: 8, alignItems: "center", marginTop: 4 },
  badge: { fontSize: 11, fontWeight: 700, padding: "2px 9px", borderRadius: 99 },
  modsTag: { fontSize: 11.5, color: "#9ca3af", fontWeight: 600 },
  progArea: { marginTop: 6 },
  progTop: { display: "flex", justifyContent: "space-between", fontSize: 11, fontWeight: 600, color: "#9ca3af", marginBottom: 4 },
  progBar: { height: 5, background: "#f0f4ff", borderRadius: 99, overflow: "hidden" },
  progFill: { height: 5, background: "linear-gradient(90deg,#2563eb,#4f46e5)", borderRadius: 99 },
  footer: { padding: "12px 18px", borderTop: "1px solid #f0f0f0", display: "flex", justifyContent: "space-between", alignItems: "center" },
  freeBadge: { fontSize: 11.5, fontWeight: 700, color: "#059669", background: "#ecfdf5", padding: "2px 9px", borderRadius: 99 },
  startBtn: { fontSize: 12, fontWeight: 700, color: "#2563eb", background: "#eff6ff", padding: "5px 13px", borderRadius: 8 },
};

export default function CoursesPage({ onStartCourse }) {
  return (
    <div style={S.page}>
      <div style={S.hero}>
        <div style={{ fontSize: 44, marginBottom: 12 }}>📚</div>
        <div style={S.heroTitle}>All Courses</div>
        <div style={S.heroSub}>6 courses · 60+ modules · 100% free · No account needed to start</div>
      </div>
      <div style={S.section}>
        <div style={S.grid}>
          {COURSES_DATA.map(c => {
            const done = parseInt(localStorage.getItem("lds_" + c.id + "_done") || 0);
            const pct = Math.round((done / c.modules) * 100);
            return (
              <div key={c.id} style={S.card}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 14px 40px rgba(37,99,235,.12)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
                onClick={() => onStartCourse && onStartCourse(c.id)}>
                <div style={{ ...S.thumb, background: c.thumb }}>{c.emoji}</div>
                <div style={S.body}>
                  <div style={S.meta}>
                    <span style={{ ...S.badge, ...c.badge }}>{c.level}</span>
                    <span style={S.modsTag}>📘 {c.modules} modules</span>
                  </div>
                  <div style={S.title}>{c.title}</div>
                  <div style={S.sub}>{c.subtitle}</div>
                  <div style={S.desc}>{c.desc}</div>
                  <div style={S.progArea}>
                    <div style={S.progTop}><span>Progress</span><span>{pct}%</span></div>
                    <div style={S.progBar}><div style={{ ...S.progFill, width: pct + "%" }} /></div>
                  </div>
                </div>
                <div style={S.footer}>
                  <span style={S.freeBadge}>✓ Free</span>
                  <span style={S.startBtn}>{pct > 0 ? "Continue →" : "Start →"}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
