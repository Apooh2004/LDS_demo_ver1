import { useAuth } from "../components/AuthContext";

const ALL_COURSE_IDS = [
  { id: "sql", title: "SQL for Data Analysis", color: "#0078d4", emoji: "🗄️", modules: 10 },
  { id: "python", title: "Python for Data Science", color: "#3776ab", emoji: "🐍", modules: 10 },
  { id: "excel", title: "Excel for Data Analysis", color: "#217346", emoji: "📊", modules: 10 },
  { id: "powerbi", title: "Power BI Bootcamp", color: "#f2c811", emoji: "📈", modules: 10 },
  { id: "tableau", title: "Tableau Visualisation", color: "#1f77b4", emoji: "🎨", modules: 10 },
  { id: "java", title: "Java Programming", color: "#e76f00", emoji: "☕", modules: 10 },
];

function getProgress(id) {
  const done = parseInt(localStorage.getItem("lds_" + id + "_done") || "0");
  const mods = 10;
  return { done, total: mods, pct: Math.round((done / mods) * 100) };
}

const S = {
  page: { minHeight: "100vh", background: "#f8faff" },
  hero: { background: "linear-gradient(135deg,#1e3a8a,#2563eb)", padding: "44px 32px", display: "flex", alignItems: "center", gap: 22 },
  avatar: { width: 72, height: 72, borderRadius: "50%", background: "rgba(255,255,255,.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 800, color: "#fff", border: "3px solid rgba(255,255,255,.4)", flexShrink: 0 },
  heroName: { fontSize: 24, fontWeight: 800, color: "#fff", marginBottom: 4 },
  heroSub: { fontSize: 14, color: "rgba(255,255,255,.75)" },
  section: { maxWidth: 1000, margin: "0 auto", padding: "40px 32px" },
  statsRow: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 36 },
  statBox: { background: "#fff", borderRadius: 14, padding: "20px 18px", border: "1px solid #e5e7eb", textAlign: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" },
  statNum: { fontSize: 26, fontWeight: 800, color: "#111827", marginBottom: 4 },
  statLbl: { fontSize: 12, color: "#9ca3af", fontWeight: 600 },
  sectionTitle: { fontSize: 18, fontWeight: 800, color: "#111827", marginBottom: 18 },
  courseGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 36 },
  courseCard: { background: "#fff", borderRadius: 14, padding: "22px", border: "1px solid #e5e7eb", display: "flex", flexDirection: "column", gap: 12 },
  courseTop: { display: "flex", alignItems: "center", gap: 12 },
  courseEmoji: { fontSize: 28 },
  courseTitle: { fontSize: 14, fontWeight: 800, color: "#111827", lineHeight: 1.3 },
  progRow: { display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 700, color: "#6b7280", marginBottom: 6 },
  bar: { height: 8, background: "#f0f4ff", borderRadius: 99, overflow: "hidden" },
  fill: { height: 8, borderRadius: 99, transition: "width .8s ease" },
  statusBadge: { fontSize: 11.5, fontWeight: 700, padding: "3px 10px", borderRadius: 99, display: "inline-block", alignSelf: "flex-start" },
  activityBox: { background: "#fff", borderRadius: 14, padding: "24px", border: "1px solid #e5e7eb" },
  actItem: { display: "flex", alignItems: "center", gap: 13, padding: "10px 0", borderBottom: "1px solid #f3f4f6" },
  actDot: { width: 8, height: 8, borderRadius: "50%", flexShrink: 0 },
  actText: { fontSize: 13.5, color: "#374151", fontWeight: 600, flex: 1 },
  actTime: { fontSize: 12, color: "#9ca3af" },
};

export default function DashboardPage({ onGoToCourse }) {
  const { user, logout } = useAuth();

  const progresses = ALL_COURSE_IDS.map(c => ({ ...c, ...getProgress(c.id) }));
  const totalDone = progresses.reduce((a, c) => a + c.done, 0);
  const totalMods = progresses.reduce((a, c) => a + c.total, 0);
  const coursesStarted = progresses.filter(c => c.done > 0).length;
  const coursesCompleted = progresses.filter(c => c.pct === 100).length;
  const overallPct = Math.round((totalDone / totalMods) * 100);

  const getBarColor = (id) => {
    const colors = { sql: "#0078d4", python: "#3776ab", excel: "#217346", powerbi: "#f2c811", tableau: "#1f77b4", java: "#e76f00" };
    return colors[id] || "#2563eb";
  };

  const getStatus = (pct) => {
    if (pct === 0) return { label: "Not Started", bg: "#f3f4f6", color: "#6b7280" };
    if (pct === 100) return { label: "✓ Completed", bg: "#d1fae5", color: "#065f46" };
    return { label: "In Progress", bg: "#eff6ff", color: "#2563eb" };
  };

  if (!user) {
    return (
      <div style={{ ...S.page, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ background: "#fff", borderRadius: 18, padding: "48px 44px", textAlign: "center", maxWidth: 400, border: "1px solid #e5e7eb", boxShadow: "0 8px 32px rgba(0,0,0,0.08)" }}>
          <div style={{ fontSize: 52, marginBottom: 16 }}>🔐</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#111827", marginBottom: 8 }}>Login Required</div>
          <div style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.7, marginBottom: 24 }}>Please sign in to view your dashboard and track your learning progress.</div>
          <button onClick={() => window.location.hash = "login"} style={{ background: "#2563eb", color: "#fff", border: "none", borderRadius: 11, padding: "12px 28px", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>Sign In →</button>
        </div>
      </div>
    );
  }

  return (
    <div style={S.page}>
      {/* HERO */}
      <div style={S.hero}>
        <div style={S.avatar}>{user.avatar || user.name[0]}</div>
        <div>
          <div style={S.heroName}>Welcome back, {user.name}! 👋</div>
          <div style={S.heroSub}>{user.email || (user.mobile ? "+91 " + user.mobile : "")}</div>
          <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
            <span style={{ background: "rgba(255,255,255,.2)", color: "#fff", fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 99 }}>🎓 {overallPct}% overall progress</span>
            <button onClick={logout} style={{ background: "rgba(255,255,255,.15)", color: "#fff", border: "1px solid rgba(255,255,255,.3)", borderRadius: 8, fontSize: 12, fontWeight: 700, padding: "4px 12px", cursor: "pointer", fontFamily: "inherit" }}>Sign Out</button>
          </div>
        </div>
      </div>

      <div style={S.section}>
        {/* STATS */}
        <div style={S.statsRow}>
          {[
            [totalDone, "Modules Completed"],
            [coursesStarted, "Courses Started"],
            [coursesCompleted, "Courses Finished"],
            [overallPct + "%", "Overall Progress"],
          ].map(([n, l]) => (
            <div key={l} style={S.statBox}><div style={S.statNum}>{n}</div><div style={S.statLbl}>{l}</div></div>
          ))}
        </div>

        {/* COURSE PROGRESS */}
        <div style={S.sectionTitle}>📚 Course Progress</div>
        <div style={S.courseGrid}>
          {progresses.map(c => {
            const status = getStatus(c.pct);
            return (
              <div key={c.id} style={{ ...S.courseCard, cursor: "pointer" }}
                onClick={() => onGoToCourse && onGoToCourse(c.id)}
                onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 24px rgba(0,0,0,0.1)"}
                onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
                <div style={S.courseTop}>
                  <span style={S.courseEmoji}>{c.emoji}</span>
                  <div style={S.courseTitle}>{c.title}</div>
                </div>
                <div>
                  <div style={S.progRow}><span>{c.done}/{c.total} modules</span><span style={{ color: getBarColor(c.id) }}>{c.pct}%</span></div>
                  <div style={S.bar}><div style={{ ...S.fill, width: c.pct + "%", background: getBarColor(c.id) }} /></div>
                </div>
                <span style={{ ...S.statusBadge, background: status.bg, color: status.color }}>{status.label}</span>
              </div>
            );
          })}
        </div>

        {/* RECENT ACTIVITY */}
        <div style={S.sectionTitle}>📋 Learning Summary</div>
        <div style={S.activityBox}>
          {progresses.filter(c => c.done > 0).length === 0 ? (
            <div style={{ textAlign: "center", padding: "32px", color: "#9ca3af", fontSize: 14 }}>
              No activity yet. Start a course to begin tracking your progress!
            </div>
          ) : (
            progresses.filter(c => c.done > 0).map(c => (
              <div key={c.id} style={S.actItem}>
                <div style={{ ...S.actDot, background: getBarColor(c.id) }} />
                <span style={S.actText}>{c.title}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: getBarColor(c.id) }}>{c.done} modules done</span>
              </div>
            ))
          )}
          <div style={{ marginTop: 16, padding: "14px 16px", background: "#f9fafb", borderRadius: 10, fontSize: 13.5, color: "#6b7280", lineHeight: 1.6 }}>
            💡 <strong style={{ color: "#374151" }}>Tip:</strong> Completing a course earns you a certificate of completion. Keep going!
          </div>
        </div>
      </div>
    </div>
  );
}
