import { useState, useEffect, useRef } from "react";
import { AuthProvider, useAuth } from "./components/AuthContext";
import LoginPage from "./pages/LoginPage";
import BlogPage from "./pages/BlogPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import DashboardPage from "./pages/DashboardPage";
import CoursesPage from "./pages/CoursesPage";
import sqlCourse from "./courses/sqlCourse";
import pythonCourse from "./courses/pythonCourse";
import { excelCourse, powerbICourse, tableauCourse, javaCourse } from "./courses/otherCourses";

const ALL_COURSES = [sqlCourse, pythonCourse, excelCourse, powerbICourse, tableauCourse, javaCourse];

const REFERENCE_VIDEOS = {
  sql: [
    { title: "SQL Full Course for Beginners", channel: "freeCodeCamp", url: "https://www.youtube.com/watch?v=HXV3zeQKqGY", thumb: "https://img.youtube.com/vi/HXV3zeQKqGY/mqdefault.jpg" },
    { title: "SQL Tutorial – Full Database Course", channel: "freeCodeCamp", url: "https://www.youtube.com/watch?v=4Z9KEBexzcM", thumb: "https://img.youtube.com/vi/4Z9KEBexzcM/mqdefault.jpg" },
    { title: "Advanced SQL | Subqueries & CTEs", channel: "techTFQ", url: "https://www.youtube.com/watch?v=nWeW3sCmD2k", thumb: "https://img.youtube.com/vi/nWeW3sCmD2k/mqdefault.jpg" },
  ],
  python: [
    { title: "Python for Beginners – Full Course", channel: "Programming with Mosh", url: "https://www.youtube.com/watch?v=_uQrJ0TkZlc", thumb: "https://img.youtube.com/vi/_uQrJ0TkZlc/mqdefault.jpg" },
    { title: "Pandas Tutorial in 10 minutes", channel: "Corey Schafer", url: "https://www.youtube.com/watch?v=vmEHCJofslg", thumb: "https://img.youtube.com/vi/vmEHCJofslg/mqdefault.jpg" },
    { title: "Python Data Analysis with Pandas", channel: "Keith Galli", url: "https://www.youtube.com/watch?v=vmEHCJofslg", thumb: "https://img.youtube.com/vi/vmEHCJofslg/mqdefault.jpg" },
  ],
  excel: [
    { title: "Excel for Beginners – Full Course", channel: "Kevin Stratvert", url: "https://www.youtube.com/watch?v=PSNXoAs2FtQ", thumb: "https://img.youtube.com/vi/PSNXoAs2FtQ/mqdefault.jpg" },
    { title: "Excel Pivot Tables Tutorial", channel: "Leila Gharani", url: "https://www.youtube.com/watch?v=m0wI61ahfLc", thumb: "https://img.youtube.com/vi/m0wI61ahfLc/mqdefault.jpg" },
    { title: "VLOOKUP – Everything You Need", channel: "Leila Gharani", url: "https://www.youtube.com/watch?v=sKoVtaEPMsY", thumb: "https://img.youtube.com/vi/sKoVtaEPMsY/mqdefault.jpg" },
  ],
  powerbi: [
    { title: "Power BI Full Course – Beginners", channel: "Guy in a Cube", url: "https://www.youtube.com/watch?v=AGrl-H87pRU", thumb: "https://img.youtube.com/vi/AGrl-H87pRU/mqdefault.jpg" },
    { title: "Power BI DAX Tutorial", channel: "SQLBI", url: "https://www.youtube.com/watch?v=klQAZLr5vxA", thumb: "https://img.youtube.com/vi/klQAZLr5vxA/mqdefault.jpg" },
    { title: "Power BI Dashboard in 20 mins", channel: "Chandoo", url: "https://www.youtube.com/watch?v=ykvAWKML9Gk", thumb: "https://img.youtube.com/vi/ykvAWKML9Gk/mqdefault.jpg" },
  ],
  tableau: [
    { title: "Tableau Full Course for Beginners", channel: "freeCodeCamp", url: "https://www.youtube.com/watch?v=aHaOIvR00So", thumb: "https://img.youtube.com/vi/aHaOIvR00So/mqdefault.jpg" },
    { title: "Tableau Dashboard Tutorial", channel: "Tableau Tim", url: "https://www.youtube.com/watch?v=jEgVto5QME8", thumb: "https://img.youtube.com/vi/jEgVto5QME8/mqdefault.jpg" },
    { title: "Tableau LOD Expressions Explained", channel: "tableau.tim", url: "https://www.youtube.com/watch?v=4B8ILjJyOBg", thumb: "https://img.youtube.com/vi/4B8ILjJyOBg/mqdefault.jpg" },
  ],
  java: [
    { title: "Java Programming for Beginners", channel: "Programming with Mosh", url: "https://www.youtube.com/watch?v=eIrMbAQSU34", thumb: "https://img.youtube.com/vi/eIrMbAQSU34/mqdefault.jpg" },
    { title: "Java OOP Full Course", channel: "Bro Code", url: "https://www.youtube.com/watch?v=6T_HgnjoYwM", thumb: "https://img.youtube.com/vi/6T_HgnjoYwM/mqdefault.jpg" },
    { title: "Java Collections Framework", channel: "telusko", url: "https://www.youtube.com/watch?v=GdAon80-0KA", thumb: "https://img.youtube.com/vi/GdAon80-0KA/mqdefault.jpg" },
  ],
};

const LOGOS = {
  sql: <svg width="44" height="44" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="#0078d4"/><ellipse cx="24" cy="13" rx="12" ry="5" fill="#fff" opacity=".9"/><rect x="12" y="13" width="24" height="16" fill="#0078d4"/><ellipse cx="24" cy="29" rx="12" ry="5" fill="#fff" opacity=".6"/><ellipse cx="24" cy="21" rx="12" ry="5" fill="#fff" opacity=".4"/></svg>,
  python: <svg width="44" height="44" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="#3776ab"/><path d="M24 7c-5.5 0-8 2-8 5v3h8v1.5H13c-3 0-5.5 2-5.5 7s2 7.5 5.5 7.5h2v-4c0-3.5 2.5-6 6-6h7c2.5 0 4.5-2 4.5-4.5v-5C33 9 29.5 7 24 7zm-2.5 3a1.5 1.5 0 110 3 1.5 1.5 0 010-3z" fill="#ffd43b"/><path d="M24 41c5.5 0 8-2 8-5v-3h-8v-1.5h11c3 0 5.5-2 5.5-7s-2-7.5-5.5-7.5H33v4c0 3.5-2.5 6-6 6h-7c-2.5 0-4.5 2-4.5 4.5v5C15.5 39 18.5 41 24 41zm2.5-3a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" fill="#fff"/></svg>,
  excel: <svg width="44" height="44" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="#217346"/><text x="10" y="34" fontSize="22" fontWeight="900" fill="#fff" fontFamily="Arial">X</text></svg>,
  powerbi: <svg width="44" height="44" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="#f2c811"/><rect x="8" y="28" width="7" height="13" rx="2" fill="#333"/><rect x="18" y="20" width="7" height="21" rx="2" fill="#333"/><rect x="28" y="12" width="7" height="29" rx="2" fill="#333"/></svg>,
  tableau: <svg width="44" height="44" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="#1f77b4"/><rect x="21" y="7" width="6" height="34" rx="3" fill="#fff"/><rect x="7" y="21" width="34" height="6" rx="3" fill="#fff"/></svg>,
  java: <svg width="44" height="44" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="#e76f00"/><text x="7" y="33" fontSize="19" fontWeight="900" fill="#fff" fontFamily="Arial">Java</text></svg>,
};

function runCode(courseId, code) {
  const output = [];
  if (courseId === "python") {
    const re = /print\s*\(\s*(.*)\s*\)/;
    for (const line of code.split("\n")) {
      const t = line.trim();
      if (t.startsWith("#")) continue;
      const m = t.match(re);
      if (m) {
        let v = m[1].trim();
        if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) output.push(v.slice(1, -1));
        else if (v.startsWith("f\"") || v.startsWith("f'")) output.push(v.slice(2, -1).replace(/\{[^}]+\}/g, "[value]"));
        else { try { output.push(String(eval(v))); } catch { output.push(v); } }
      }
    }
    if (!output.length) output.push("Code ran. Add print() to see output.");
  } else if (courseId === "java") {
    const re = /System\.out\.print(?:ln)?\s*\(\s*"([^"]*)"/g;
    let m;
    while ((m = re.exec(code)) !== null) output.push(m[1]);
    if (!output.length) output.push("Java code ready. Add System.out.println() to see output.");
  } else if (courseId === "sql") {
    if (code.toLowerCase().includes("select")) {
      output.push("+--------------+-----------+----------+");
      output.push("| name         | city      | amount   |");
      output.push("+--------------+-----------+----------+");
      output.push("| Priya Sharma | Mumbai    | 12500    |");
      output.push("| Raj Kumar    | Delhi     | 8200     |");
      output.push("| Ananya Singh | Bangalore | 22100    |");
      output.push("+--------------+-----------+----------+");
      output.push("3 rows returned");
    } else output.push("Query executed successfully.");
  } else {
    output.push("Code executed. Output shown here.");
  }
  return output.join("\n") || "No output";
}

function highlight(code, lang) {
  if (!code) return "";
  let e = code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  if (lang === "sql") {
    e = e.replace(/\b(SELECT|FROM|WHERE|AND|OR|NOT|IN|LIKE|BETWEEN|ORDER|BY|GROUP|HAVING|JOIN|INNER|LEFT|RIGHT|ON|AS|LIMIT|DISTINCT|COUNT|SUM|AVG|MAX|MIN|WITH|CASE|WHEN|THEN|ELSE|END|IS|NULL|COALESCE|PARTITION|OVER|RANK|ROW_NUMBER|LAG)\b/gi, '<span style="color:#ff7b72;font-weight:600">$1</span>');
    e = e.replace(/(--[^\n]*)/g, '<span style="color:#6e7681;font-style:italic">$1</span>');
    e = e.replace(/('[^']*')/g, '<span style="color:#a5d6ff">$1</span>');
  } else if (lang === "python") {
    e = e.replace(/\b(def|class|if|elif|else|for|while|in|not|and|or|return|import|from|as|try|except|True|False|None|with|pass|break|continue)\b/g, '<span style="color:#ff7b72;font-weight:600">$1</span>');
    e = e.replace(/(#[^\n]*)/g, '<span style="color:#6e7681;font-style:italic">$1</span>');
    e = e.replace(/("([^"]*)")/g, '<span style="color:#a5d6ff">$1</span>');
    e = e.replace(/\b(\d+\.?\d*)\b/g, '<span style="color:#ffa657">$1</span>');
  } else if (lang === "java") {
    e = e.replace(/\b(public|private|static|void|int|double|long|boolean|String|char|class|new|return|if|else|for|while|switch|case|break|import|extends|this|super|null|true|false)\b/g, '<span style="color:#ff7b72;font-weight:600">$1</span>');
    e = e.replace(/(\/\/[^\n]*)/g, '<span style="color:#6e7681;font-style:italic">$1</span>');
    e = e.replace(/("([^"]*)")/g, '<span style="color:#a5d6ff">$1</span>');
  }
  return e;
}

function Header({ currentPage, setPage, onLoginClick }) {
  const { user, logout } = useAuth();
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef(null);
  const results = search.length > 1 ? ALL_COURSES.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) || c.id.toLowerCase().includes(search.toLowerCase())) : [];
  useEffect(() => {
    const h = (e) => { if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  return (
    <header style={{ position:"sticky",top:0,zIndex:999,background:"rgba(255,255,255,0.97)",backdropFilter:"blur(12px)",borderBottom:"1.5px solid #e5e7eb",display:"flex",alignItems:"center",padding:"0 24px",height:62,gap:16 }}>
      <div style={{ display:"flex",alignItems:"center",gap:9,cursor:"pointer",flexShrink:0 }} onClick={() => setPage("home")}>
        <div style={{ width:36,height:36,background:"linear-gradient(135deg,#2563eb,#4f46e5)",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:19 }}>L</div>
        <div style={{ fontWeight:800,fontSize:15.5,color:"#111827" }}>Learn<span style={{ color:"#2563eb" }}>Data</span>Skills</div>
      </div>
      <div style={{ flex:1,maxWidth:380,position:"relative" }}>
        <div style={{ display:"flex",alignItems:"center",background:"#f3f4f6",borderRadius:10,padding:"0 12px",border:`1.5px solid ${showSearch?"#2563eb":"transparent"}` }}>
          <span style={{ fontSize:15,color:"#9ca3af",marginRight:8 }}>🔍</span>
          <input style={{ flex:1,border:"none",background:"transparent",outline:"none",fontSize:13.5,padding:"9px 0",fontFamily:"inherit",color:"#111827" }} placeholder="Search courses..." value={search} onChange={e => setSearch(e.target.value)} onFocus={() => setShowSearch(true)} onBlur={() => setTimeout(() => setShowSearch(false), 200)} />
          {search && <button onClick={() => setSearch("")} style={{ border:"none",background:"none",cursor:"pointer",color:"#9ca3af",fontSize:16 }}>×</button>}
        </div>
        {showSearch && results.length > 0 && (
          <div style={{ position:"absolute",top:"calc(100% + 6px)",left:0,right:0,background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",boxShadow:"0 12px 40px rgba(0,0,0,0.12)",overflow:"hidden",zIndex:100 }}>
            {results.map(c => (
              <div key={c.id} style={{ display:"flex",alignItems:"center",gap:12,padding:"11px 16px",cursor:"pointer" }}
                onMouseEnter={e => e.currentTarget.style.background="#f8faff"} onMouseLeave={e => e.currentTarget.style.background="transparent"}
                onMouseDown={() => { setSearch(""); setPage("course_"+c.id); }}>
                {LOGOS[c.id]}
                <div><div style={{ fontSize:13.5,fontWeight:700,color:"#111827" }}>{c.title}</div><div style={{ fontSize:11.5,color:"#9ca3af" }}>{c.modules.length} modules</div></div>
              </div>
            ))}
          </div>
        )}
      </div>
      <nav style={{ display:"flex",alignItems:"center",gap:2,marginLeft:"auto" }}>
        {[["blog","Blog"],["courses","Courses"],["about","About Us"],["contact","Contact Us"]].map(([id,label]) => (
          <button key={id} style={{ padding:"7px 12px",borderRadius:8,fontSize:13,fontWeight:600,color:currentPage===id?"#2563eb":"#6b7280",background:currentPage===id?"#eff6ff":"transparent",border:"none",cursor:"pointer",fontFamily:"inherit" }} onClick={() => setPage(id)}>{label}</button>
        ))}
        {user ? (
          <div ref={profileRef} style={{ position:"relative",marginLeft:6 }}>
            <button onClick={() => setShowProfile(p => !p)} style={{ display:"flex",alignItems:"center",gap:8,padding:"6px 12px",borderRadius:10,border:"1.5px solid #e5e7eb",background:"#fff",cursor:"pointer",fontFamily:"inherit" }}>
              <div style={{ width:28,height:28,borderRadius:"50%",background:"linear-gradient(135deg,#2563eb,#4f46e5)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:13,fontWeight:800 }}>{(user.avatar||user.name[0]).toUpperCase()}</div>
              <span style={{ fontSize:13,fontWeight:700,color:"#374151" }}>{user.name.split(" ")[0]}</span>
              <span style={{ fontSize:10,color:"#9ca3af" }}>▼</span>
            </button>
            {showProfile && (
              <div style={{ position:"absolute",top:"calc(100% + 8px)",right:0,background:"#fff",borderRadius:14,border:"1px solid #e5e7eb",boxShadow:"0 16px 48px rgba(0,0,0,0.12)",minWidth:200,overflow:"hidden",zIndex:200 }}>
                <div style={{ padding:"14px 16px",borderBottom:"1px solid #f0f0f0" }}>
                  <div style={{ fontSize:13.5,fontWeight:800,color:"#111827" }}>{user.name}</div>
                  <div style={{ fontSize:11.5,color:"#9ca3af" }}>{user.email||user.mobile}</div>
                </div>
                {[["🏠","Dashboard","dashboard"],["📊","Course Progress","dashboard"],["📚","All Courses","courses"],["👤","My Profile","dashboard"]].map(([ico,lbl,pg]) => (
                  <button key={lbl} style={{ display:"flex",alignItems:"center",gap:10,padding:"10px 16px",width:"100%",textAlign:"left",background:"none",border:"none",cursor:"pointer",fontSize:13.5,fontWeight:600,color:"#374151",fontFamily:"inherit" }}
                    onMouseEnter={e => e.currentTarget.style.background="#f8faff"} onMouseLeave={e => e.currentTarget.style.background="transparent"}
                    onClick={() => { setPage(pg); setShowProfile(false); }}>{ico} {lbl}</button>
                ))}
                <div style={{ borderTop:"1px solid #f0f0f0",padding:"6px 0" }}>
                  <button style={{ display:"flex",alignItems:"center",gap:10,padding:"10px 16px",width:"100%",background:"none",border:"none",cursor:"pointer",fontSize:13.5,fontWeight:600,color:"#dc2626",fontFamily:"inherit" }}
                    onClick={() => { logout(); setShowProfile(false); }}>🚪 Sign Out</button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <button onClick={onLoginClick} style={{ marginLeft:6,padding:"8px 18px",background:"linear-gradient(135deg,#2563eb,#4f46e5)",color:"#fff",border:"none",borderRadius:9,fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit" }}>Sign In</button>
        )}
      </nav>
    </header>
  );
}

function Footer({ setPage }) {
  return (
    <footer style={{ background:"#111827",color:"#9ca3af",padding:"44px 32px 28px" }}>
      <div style={{ maxWidth:1100,margin:"0 auto" }}>
        <div style={{ display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:32,marginBottom:36 }}>
          <div>
            <div style={{ display:"flex",alignItems:"center",gap:9,marginBottom:14 }}>
              <div style={{ width:34,height:34,background:"linear-gradient(135deg,#2563eb,#4f46e5)",borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:18 }}>L</div>
              <div style={{ fontWeight:800,fontSize:15,color:"#fff" }}>Learn<span style={{ color:"#60a5fa" }}>Data</span>Skills</div>
            </div>
            <p style={{ fontSize:13.5,lineHeight:1.75,maxWidth:260,color:"#6b7280" }}>Free data education for every Indian learner. No sign-up. No fees. Just learn.</p>
            <div style={{ marginTop:14,fontSize:13,color:"#4b5563" }}>📍 Hyderabad, Telangana · 📞 +91 6301773028</div>
          </div>
          {[["Courses",[["SQL","course_sql"],["Python","course_python"],["Excel","course_excel"],["Power BI","course_powerbi"],["Tableau","course_tableau"],["Java","course_java"]]],["Company",[["About Us","about"],["Blog","blog"],["Contact Us","contact"]]],["Learn",[["All Courses","courses"],["Dashboard","dashboard"],["Blog","blog"]]]].map(([title,links]) => (
            <div key={title}>
              <div style={{ fontSize:13,fontWeight:700,color:"#fff",marginBottom:14,textTransform:"uppercase",letterSpacing:".06em" }}>{title}</div>
              {links.map(([label,pg]) => (
                <button key={label} onClick={() => setPage(pg)} style={{ display:"block",background:"none",border:"none",cursor:"pointer",color:"#6b7280",fontSize:13.5,padding:"4px 0",fontFamily:"inherit",textAlign:"left" }}
                  onMouseEnter={e => e.currentTarget.style.color="#60a5fa"} onMouseLeave={e => e.currentTarget.style.color="#6b7280"}>{label}</button>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop:"1px solid #1f2937",paddingTop:20,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12 }}>
          <div style={{ fontSize:13.5,color:"#4b5563" }}>© 2025 LearnDataSkills · Hyderabad, India</div>
          <div style={{ fontSize:13.5,color:"#4b5563" }}>Made with ❤️ by <span style={{ color:"#60a5fa",fontWeight:700 }}>Learn Data Skill Team</span></div>
        </div>
      </div>
    </footer>
  );
}

function HomePage({ setPage }) {
  const PATHS = [
    { emoji:"📊",title:"Data Analyst Path",sub:"SQL → Excel → Power BI",desc:"The fastest path to a data analyst job in India. Master the 3 tools every company uses.",color:"#eff6ff",border:"#bfdbfe",btn:"#2563eb" },
    { emoji:"🐍",title:"Data Scientist Path",sub:"Python → SQL → ML",desc:"For those who want to build ML models and work at product companies and startups.",color:"#fef3c7",border:"#fde68a",btn:"#d97706" },
    { emoji:"🎨",title:"BI Developer Path",sub:"Power BI + Tableau + SQL",desc:"Become a dashboard specialist. High demand in every large enterprise in India.",color:"#f5f3ff",border:"#ddd6fe",btn:"#7c3aed" },
    { emoji:"☕",title:"Java Developer Path",sub:"Java → OOP → Collections",desc:"Build the backend systems that power banking, fintech, and enterprise apps.",color:"#fef2f2",border:"#fecaca",btn:"#dc2626" },
  ];
  const FEATURES = [
    { emoji:"💻",title:"Built-in Code Editor",desc:"Write and run code in your browser. No installation needed." },
    { emoji:"🇮🇳",title:"Indian Context",desc:"Examples from Zomato, Paytm, IRCTC — relatable and practical." },
    { emoji:"📝",title:"Quiz After Every Module",desc:"Test your understanding with instant feedback after each lesson." },
    { emoji:"📈",title:"Progress Tracking",desc:"Your progress is saved. Pick up exactly where you left off." },
    { emoji:"🎯",title:"Job-Ready Skills",desc:"Content built from real Indian job descriptions." },
    { emoji:"📖",title:"Expert Blog",desc:"Stay updated with AI, data science, and tech career tips." },
  ];
  return (
    <div style={{ background:"#f8faff" }}>
      <section style={{ background:"linear-gradient(135deg,#e8f0ff 0%,#ede9ff 50%,#e8fdf0 100%)",padding:"72px 32px 60px" }}>
        <div style={{ maxWidth:760,margin:"0 auto",textAlign:"center" }}>
          <div style={{ display:"inline-flex",alignItems:"center",gap:7,background:"#fff",border:"1px solid #dbeafe",color:"#2563eb",fontSize:12.5,fontWeight:700,padding:"5px 14px",borderRadius:99,marginBottom:20 }}>
            <span style={{ width:7,height:7,background:"#2563eb",borderRadius:"50%",display:"inline-block" }} /> 100% Free · No Sign Up · No Login Required
          </div>
          <h1 style={{ fontSize:46,fontWeight:800,lineHeight:1.15,color:"#111827",margin:"0 0 16px" }}>
            Learn Data Skills with <span style={{ color:"#2563eb" }}>real-life examples</span>
          </h1>
          <p style={{ fontSize:16,color:"#6b7280",lineHeight:1.8,maxWidth:560,margin:"0 auto 32px" }}>Interactive courses in SQL, Python, Excel, Power BI, Tableau, and Java. Built for Indian learners. Explained simply.</p>
          <div style={{ display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap" }}>
            <button style={{ background:"#2563eb",color:"#fff",padding:"13px 28px",borderRadius:12,fontWeight:700,fontSize:15,border:"none",cursor:"pointer",fontFamily:"inherit",boxShadow:"0 4px 16px rgba(37,99,235,.35)" }} onClick={() => setPage("courses")}>🚀 Browse All Courses</button>
            <button style={{ background:"#fff",color:"#374151",padding:"13px 24px",borderRadius:12,fontWeight:600,fontSize:15,border:"1.5px solid #e5e7eb",cursor:"pointer",fontFamily:"inherit" }} onClick={() => setPage("blog")}>✍️ Read the Blog</button>
          </div>
        </div>
      </section>
      <div style={{ background:"#fff",borderBottom:"1px solid #e5e7eb" }}>
        <div style={{ maxWidth:1000,margin:"0 auto",padding:"0 32px",display:"grid",gridTemplateColumns:"repeat(4,1fr)" }}>
          {[["2,000+","Active Learners","👥","#eff6ff"],["60+","Free Modules","📚","#f5f3ff"],["6","Expert Courses","🎓","#fef3c7"],["4.8★","Avg Rating","⭐","#f0fdf4"]].map(([n,l,ico,bg],i) => (
            <div key={l} style={{ padding:"22px 18px",borderRight:i<3?"1px solid #e5e7eb":"none",display:"flex",alignItems:"center",gap:14 }}>
              <div style={{ width:46,height:46,borderRadius:12,background:bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22 }}>{ico}</div>
              <div><div style={{ fontSize:22,fontWeight:800,color:"#111827" }}>{n}</div><div style={{ fontSize:12,color:"#9ca3af" }}>{l}</div></div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ maxWidth:1100,margin:"0 auto",padding:"52px 32px 0" }}>
        <div style={{ fontSize:22,fontWeight:800,color:"#111827",marginBottom:6 }}>🗺️ Learning Paths</div>
        <div style={{ fontSize:14.5,color:"#6b7280",marginBottom:26 }}>Not sure where to start? Follow a curated path based on your goal.</div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:20 }}>
          {PATHS.map(p => (
            <div key={p.title} style={{ background:p.color,border:`1px solid ${p.border}`,borderRadius:16,padding:"26px 28px",cursor:"pointer",transition:"all .2s" }}
              onMouseEnter={e => { e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 12px 32px rgba(0,0,0,0.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}
              onClick={() => setPage("courses")}>
              <div style={{ fontSize:36,marginBottom:12 }}>{p.emoji}</div>
              <div style={{ fontSize:17,fontWeight:800,color:"#111827",marginBottom:4 }}>{p.title}</div>
              <div style={{ fontSize:12.5,fontWeight:700,color:p.btn,marginBottom:10,background:"rgba(255,255,255,.6)",display:"inline-block",padding:"2px 10px",borderRadius:99 }}>{p.sub}</div>
              <div style={{ fontSize:13.5,color:"#4b5563",lineHeight:1.7,marginBottom:16 }}>{p.desc}</div>
              <button style={{ background:p.btn,color:"#fff",border:"none",borderRadius:9,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit" }}>Start This Path →</button>
            </div>
          ))}
        </div>
      </div>
      <div style={{ maxWidth:1100,margin:"0 auto",padding:"44px 32px 0" }}>
        <div style={{ fontSize:22,fontWeight:800,color:"#111827",marginBottom:6 }}>✨ Why LearnDataSkills?</div>
        <div style={{ fontSize:14.5,color:"#6b7280",marginBottom:26 }}>We built the platform we wished we had when we were learning.</div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:18 }}>
          {FEATURES.map(f => (
            <div key={f.title} style={{ background:"#fff",border:"1px solid #e5e7eb",borderRadius:14,padding:"22px 20px" }}>
              <div style={{ fontSize:32,marginBottom:12 }}>{f.emoji}</div>
              <div style={{ fontSize:15,fontWeight:800,color:"#111827",marginBottom:8 }}>{f.title}</div>
              <div style={{ fontSize:13.5,color:"#6b7280",lineHeight:1.7 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ maxWidth:1100,margin:"0 auto",padding:"44px 32px 60px" }}>
        <div style={{ background:"linear-gradient(135deg,#1e3a8a,#2563eb,#4338ca)",borderRadius:20,padding:"48px 52px",display:"flex",justifyContent:"space-between",alignItems:"center" }}>
          <div>
            <div style={{ fontSize:26,fontWeight:800,color:"#fff",marginBottom:10 }}>Ready to start your data journey?</div>
            <div style={{ fontSize:14.5,color:"rgba(255,255,255,.8)",maxWidth:380,lineHeight:1.7,marginBottom:24 }}>Everything is free, forever. No account needed. Start right now.</div>
            <button style={{ background:"#fff",color:"#2563eb",padding:"12px 26px",borderRadius:11,fontWeight:700,fontSize:15,border:"none",cursor:"pointer",fontFamily:"inherit" }} onClick={() => setPage("courses")}>🚀 Start Learning Free</button>
          </div>
          <div style={{ fontSize:88 }}>🎓</div>
        </div>
      </div>
      <Footer setPage={setPage} />
    </div>
  );
}

function ContentBlock({ block }) {
  const [copied, setCopied] = useState(false);
  if (block.type === "concept") return <div style={{ background:"#fff",border:"1px solid #e5e7eb",borderRadius:12,padding:"20px 24px",marginBottom:18,boxShadow:"0 2px 10px rgba(0,0,0,0.04)" }}><div style={{ fontSize:15,fontWeight:800,color:"#111827",marginBottom:9 }}>{block.title}</div><p style={{ fontSize:14,color:"#4b5563",lineHeight:1.8,margin:0,whiteSpace:"pre-line" }}>{block.text}</p></div>;
  if (block.type === "code") return <div style={{ margin:"10px 0 18px" }}>{block.label && <div style={{ fontSize:11,fontWeight:700,color:"#2563eb",textTransform:"uppercase",letterSpacing:".07em",marginBottom:7 }}>{block.label}</div>}<div style={{ background:"#0d1117",borderRadius:10,overflow:"hidden",border:"1px solid #30363d" }}><div style={{ background:"#161b22",padding:"7px 15px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"1px solid #30363d" }}><span style={{ fontSize:10.5,fontWeight:700,color:"#58a6ff",fontFamily:"monospace" }}>{(block.language||"code").toUpperCase()}</span><button onClick={() => { navigator.clipboard.writeText(block.code).catch(()=>{}); setCopied(true); setTimeout(() => setCopied(false),2000); }} style={{ fontSize:10.5,fontWeight:600,color:"#8b949e",background:"none",border:"1px solid #30363d",borderRadius:5,padding:"2px 9px",cursor:"pointer" }}>{copied?"✓ Copied":"Copy"}</button></div><pre style={{ padding:"16px 18px",margin:0,overflow:"auto",fontFamily:"'Fira Code','Consolas',monospace",fontSize:13,lineHeight:1.8,color:"#e6edf3",maxHeight:400 }} dangerouslySetInnerHTML={{ __html:highlight(block.code,block.language) }} /></div></div>;
  if (block.type === "tip") return <div style={{ background:"#eff6ff",border:"1px solid #bfdbfe",borderLeft:"4px solid #2563eb",borderRadius:9,padding:"13px 17px",margin:"13px 0" }}><strong style={{ display:"block",fontSize:12.5,fontWeight:700,color:"#2563eb",marginBottom:5 }}>{block.title}</strong><p style={{ fontSize:13.5,color:"#1e40af",lineHeight:1.65,margin:0 }}>{block.text}</p></div>;
  if (block.type === "warn") return <div style={{ background:"#fffbeb",border:"1px solid #fde68a",borderLeft:"4px solid #d97706",borderRadius:9,padding:"13px 17px",margin:"13px 0" }}><strong style={{ display:"block",fontSize:12.5,fontWeight:700,color:"#d97706",marginBottom:5 }}>{block.title}</strong><p style={{ fontSize:13.5,color:"#92400e",lineHeight:1.65,margin:0 }}>{block.text}</p></div>;
  if (block.type === "success") return <div style={{ background:"#ecfdf5",border:"1px solid #a7f3d0",borderLeft:"4px solid #059669",borderRadius:9,padding:"13px 17px",margin:"13px 0" }}><strong style={{ display:"block",fontSize:12.5,fontWeight:700,color:"#059669",marginBottom:5 }}>{block.title}</strong><p style={{ fontSize:13.5,color:"#065f46",lineHeight:1.65,margin:0,whiteSpace:"pre-line" }}>{block.text}</p></div>;
  if (block.type === "realworld") return <div style={{ background:"linear-gradient(135deg,#f0f9ff,#e0f2fe)",border:"1px solid #bae6fd",borderRadius:11,padding:"16px 20px",margin:"16px 0" }}><div style={{ fontSize:12.5,fontWeight:700,color:"#0369a1",marginBottom:6 }}>🌍 {block.title}</div><p style={{ fontSize:13.5,color:"#075985",lineHeight:1.7,margin:0 }}>{block.text}</p></div>;
  return null;
}

function Quiz({ questions }) {
  const [answers, setAnswers] = useState({});
  const [feedback, setFeedback] = useState({});
  const letters = ["A","B","C","D"];
  const pick = (qi,oi) => { if (answers[qi]!==undefined) return; setAnswers(a=>({...a,[qi]:oi})); setFeedback(f=>({...f,[qi]:{correct:oi===questions[qi].ans,exp:questions[qi].exp}})); };
  const score = Object.values(feedback).filter(f=>f.correct).length;
  const allDone = Object.keys(answers).length===questions.length;
  return (
    <div>
      <div style={{ fontSize:16,fontWeight:800,color:"#111827",margin:"28px 0 16px" }}>📝 Quick Quiz</div>
      {questions.map((q,qi) => (
        <div key={qi} style={{ background:"#fff",border:"1px solid #e5e7eb",borderRadius:12,padding:"20px",marginBottom:16 }}>
          <div style={{ fontSize:10.5,fontWeight:700,color:"#2563eb",textTransform:"uppercase",letterSpacing:".06em",marginBottom:7 }}>Question {qi+1} of {questions.length}</div>
          <div style={{ fontSize:14.5,fontWeight:700,color:"#111827",marginBottom:15,lineHeight:1.5 }}>{q.q}</div>
          <div style={{ display:"flex",flexDirection:"column",gap:9 }}>
            {q.opts.map((opt,oi) => {
              const correct=oi===q.ans; const picked=answers[qi]===oi;
              let bg="#fff",border="#e5e7eb",color="#6b7280",lbg="#f3f4f6",lc="#6b7280";
              if (answers[qi]!==undefined) { if (correct){bg="#ecfdf5";border="#059669";color="#065f46";lbg="#059669";lc="#fff";}else if(picked){bg="#fef2f2";border="#dc2626";color="#991b1b";lbg="#dc2626";lc="#fff";} }
              return <button key={oi} disabled={answers[qi]!==undefined} style={{ background:bg,border:`1.5px solid ${border}`,borderRadius:9,padding:"11px 14px",fontSize:13.5,fontWeight:600,color,cursor:answers[qi]!==undefined?"default":"pointer",display:"flex",alignItems:"center",gap:11,textAlign:"left",fontFamily:"inherit",width:"100%" }} onClick={()=>pick(qi,oi)}><span style={{ width:26,height:26,borderRadius:7,background:lbg,color:lc,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11.5,fontWeight:800,flexShrink:0 }}>{letters[oi]}</span>{opt}</button>;
            })}
          </div>
          {feedback[qi] && <div style={{ marginTop:10,padding:"11px 14px",borderRadius:9,fontSize:13,fontWeight:600,background:feedback[qi].correct?"#ecfdf5":"#fef2f2",color:feedback[qi].correct?"#065f46":"#991b1b" }}>{feedback[qi].correct?"✅ Correct! ":"❌ Not quite. "}{feedback[qi].exp}</div>}
        </div>
      ))}
      {allDone && <div style={{ background:"linear-gradient(135deg,#2563eb,#4f46e5)",color:"#fff",borderRadius:13,padding:"24px",textAlign:"center" }}><div style={{ fontSize:20,fontWeight:800,marginBottom:5 }}>🏆 Quiz Complete! {score}/{questions.length}</div><div style={{ fontSize:13.5,opacity:.85 }}>{score===questions.length?"Perfect! 🎉 Ready for next module!":"Review the lesson and try again!"}</div></div>}
    </div>
  );
}

function CodeRunner({ courseId, defaultCode }) {
  const [code,setCode] = useState(defaultCode||"");
  const [output,setOutput] = useState("");
  const [ran,setRan] = useState(false);
  return (
    <div style={{ background:"#0d1117",borderRadius:11,overflow:"hidden",border:"1px solid #30363d" }}>
      <div style={{ background:"#161b22",padding:"9px 15px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"1px solid #30363d" }}>
        <span style={{ fontSize:12.5,fontWeight:700,color:"#58a6ff" }}>💻 Code Editor</span>
        <button style={{ background:"#238636",color:"#fff",border:"none",borderRadius:7,padding:"6px 16px",fontSize:12.5,fontWeight:700,cursor:"pointer",fontFamily:"inherit" }} onClick={()=>{setOutput(runCode(courseId,code));setRan(true);}}>▶ Run Code</button>
      </div>
      <textarea style={{ width:"100%",minHeight:160,background:"#0d1117",color:"#e6edf3",border:"none",outline:"none",padding:"16px 18px",fontFamily:"'Fira Code','Consolas',monospace",fontSize:13,lineHeight:1.8,resize:"vertical",display:"block",boxSizing:"border-box" }} value={code} onChange={e=>setCode(e.target.value)} spellCheck={false} />
      {ran && <div style={{ borderTop:"1px solid #30363d",padding:"14px 18px",background:"#010409" }}><div style={{ fontSize:10.5,fontWeight:700,color:"#8b949e",textTransform:"uppercase",letterSpacing:".07em",marginBottom:7 }}>Output</div><pre style={{ fontFamily:"'Fira Code','Consolas',monospace",fontSize:12.5,color:"#7ee787",lineHeight:1.8,whiteSpace:"pre-wrap",margin:0 }}>{output}</pre></div>}
    </div>
  );
}

function ReferenceVideos({ courseId }) {
  const videos = REFERENCE_VIDEOS[courseId]||[];
  return (
    <div style={{ padding:"14px 14px 18px",borderTop:"1.5px solid #e5e7eb",background:"#f8faff" }}>
      <div style={{ fontSize:11,fontWeight:700,color:"#9ca3af",textTransform:"uppercase",letterSpacing:".07em",marginBottom:12 }}>📹 Reference Videos</div>
      {videos.map((v,i) => (
        <a key={i} href={v.url} target="_blank" rel="noopener noreferrer" style={{ display:"flex",alignItems:"center",gap:9,padding:"9px 8px",borderRadius:9,textDecoration:"none",transition:"background .15s",marginBottom:4 }}
          onMouseEnter={e=>e.currentTarget.style.background="#eff6ff"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
          <div style={{ width:58,height:38,borderRadius:6,overflow:"hidden",flexShrink:0,background:"#0d1117",display:"flex",alignItems:"center",justifyContent:"center" }}>
            <img src={v.thumb} alt="" style={{ width:"100%",height:"100%",objectFit:"cover" }} onError={e=>e.target.style.display="none"} />
          </div>
          <div><div style={{ fontSize:11.5,fontWeight:700,color:"#111827",lineHeight:1.3,marginBottom:2 }}>{v.title}</div><div style={{ fontSize:10.5,color:"#9ca3af" }}>{v.channel}</div></div>
        </a>
      ))}
    </div>
  );
}

function CoursePage({ course, startModule, setPage }) {
  const [modIdx,setModIdx] = useState(startModule||0);
  const [tab,setTab] = useState("learn");
  const [done,setDone] = useState(() => { try { return JSON.parse(localStorage.getItem("lds_"+course.id+"_mods")||"[]"); } catch { return []; } });
  const contentRef = useRef(null);
  const mod = course.modules[modIdx];
  const totalMods = course.modules.length;
  const donePct = Math.round((done.length/totalMods)*100);
  const markDone = () => { if (!done.includes(modIdx)) { const next=[...done,modIdx]; setDone(next); localStorage.setItem("lds_"+course.id+"_mods",JSON.stringify(next)); localStorage.setItem("lds_"+course.id+"_done",next.length); } };
  const goMod = (idx) => { setModIdx(idx); setTab("learn"); if (contentRef.current) contentRef.current.scrollTop=0; };
  return (
    <div style={{ display:"flex",height:"calc(100vh - 62px)",overflow:"hidden" }}>
      <div style={{ width:268,flexShrink:0,background:"#fff",borderRight:"1.5px solid #e5e7eb",overflowY:"auto",display:"flex",flexDirection:"column" }}>
        <div style={{ padding:"16px 16px 13px",borderBottom:"1px solid #f0f0f0" }}>
          <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:10 }}>{LOGOS[course.id]}<div style={{ fontSize:13,fontWeight:800,color:"#111827" }}>{course.title}</div></div>
          <div style={{ height:5,background:"#e5e7eb",borderRadius:99,overflow:"hidden",marginBottom:4 }}><div style={{ height:5,width:donePct+"%",background:"linear-gradient(90deg,#2563eb,#4f46e5)",borderRadius:99,transition:"width .5s" }} /></div>
          <div style={{ fontSize:10.5,color:"#9ca3af",fontWeight:600 }}>{done.length}/{totalMods} modules · {donePct}%</div>
        </div>
        <div style={{ fontSize:9.5,fontWeight:700,color:"#9ca3af",textTransform:"uppercase",letterSpacing:".07em",padding:"12px 16px 5px" }}>Modules</div>
        {course.modules.map((m,idx) => {
          const isActive=idx===modIdx; const isDone=done.includes(idx);
          return <button key={idx} style={{ display:"flex",alignItems:"center",gap:9,padding:"9px 14px",cursor:"pointer",borderLeft:`3px solid ${isActive?"#2563eb":"transparent"}`,background:isActive?"#eff6ff":"transparent",width:"100%",textAlign:"left",border:"none",borderLeft:`3px solid ${isActive?"#2563eb":"transparent"}`,fontFamily:"inherit" }} onClick={()=>goMod(idx)}>
            <span style={{ width:22,height:22,borderRadius:6,background:isDone?"#059669":isActive?"#2563eb":"#f3f4f6",color:isDone||isActive?"#fff":"#9ca3af",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10.5,fontWeight:700,flexShrink:0 }}>{isDone?"✓":idx+1}</span>
            <span style={{ fontSize:12,fontWeight:isActive?700:600,color:isActive?"#2563eb":"#6b7280",lineHeight:1.3 }}>{m.title}</span>
          </button>;
        })}
        <div style={{ marginTop:"auto" }}><ReferenceVideos courseId={course.id} /></div>
      </div>
      <div style={{ flex:1,display:"flex",flexDirection:"column",overflowY:"auto",background:"#f8faff" }} ref={contentRef}>
        <div style={{ background:"#fff",borderBottom:"1px solid #e5e7eb",padding:"12px 28px",display:"flex",alignItems:"center",gap:14,flexShrink:0,position:"sticky",top:0,zIndex:10 }}>
          <button onClick={()=>setPage("home")} style={{ fontSize:12.5,color:"#6b7280",background:"none",border:"none",cursor:"pointer",fontFamily:"inherit",fontWeight:600 }}>🏠 Home</button>
          <span style={{ color:"#d1d5db" }}>›</span>
          <button onClick={()=>setPage("courses")} style={{ fontSize:12.5,color:"#6b7280",background:"none",border:"none",cursor:"pointer",fontFamily:"inherit",fontWeight:600 }}>Courses</button>
          <span style={{ color:"#d1d5db" }}>›</span>
          <span style={{ fontSize:14,fontWeight:800,color:"#111827",flex:1 }}>Module {modIdx+1}: {mod.title}</span>
          <div style={{ display:"flex",gap:8 }}>
            {modIdx>0 && <button onClick={()=>goMod(modIdx-1)} style={{ padding:"6px 14px",borderRadius:7,fontSize:12.5,fontWeight:700,cursor:"pointer",border:"1.5px solid #e5e7eb",background:"#fff",color:"#6b7280",fontFamily:"inherit" }}>← Prev</button>}
            <button onClick={markDone} style={{ padding:"6px 14px",borderRadius:7,fontSize:12.5,fontWeight:700,cursor:"pointer",border:"none",background:done.includes(modIdx)?"#059669":"#2563eb",color:"#fff",fontFamily:"inherit" }}>{done.includes(modIdx)?"✓ Done":"Mark Done"}</button>
            {modIdx<totalMods-1 && <button onClick={()=>goMod(modIdx+1)} style={{ padding:"6px 14px",borderRadius:7,fontSize:12.5,fontWeight:700,cursor:"pointer",border:"1.5px solid #e5e7eb",background:"#fff",color:"#374151",fontFamily:"inherit" }}>Next →</button>}
          </div>
        </div>
        <div style={{ display:"flex",borderBottom:"2px solid #e5e7eb",background:"#fff",padding:"0 28px",flexShrink:0 }}>
          {[["learn","📖 Learn"],["try","💻 Try It"]].map(([id,label]) => (
            <button key={id} style={{ padding:"11px 20px",fontSize:13.5,fontWeight:700,color:tab===id?"#2563eb":"#9ca3af",cursor:"pointer",border:"none",background:"transparent",borderBottom:`3px solid ${tab===id?"#2563eb":"transparent"}`,marginBottom:-2,fontFamily:"inherit" }} onClick={()=>setTab(id)}>{label}</button>
          ))}
        </div>
        {tab==="learn" && (
          <div style={{ padding:"28px 32px",maxWidth:820,width:"100%",margin:"0 auto 40px" }}>
            <h1 style={{ fontSize:22,fontWeight:800,color:"#111827",margin:"0 0 6px" }}>{mod.title}</h1>
            <p style={{ fontSize:14.5,color:"#6b7280",lineHeight:1.75,margin:"0 0 24px",maxWidth:680 }}>{mod.description}</p>
            {mod.content.map((block,i) => <ContentBlock key={i} block={block} />)}
            {mod.quiz&&mod.quiz.length>0 && <Quiz questions={mod.quiz} />}
            <div style={{ marginTop:32,paddingTop:20,borderTop:"1px solid #e5e7eb",display:"flex",gap:12,flexWrap:"wrap" }}>
              <button onClick={markDone} style={{ background:done.includes(modIdx)?"#059669":"#2563eb",color:"#fff",padding:"11px 24px",borderRadius:11,fontSize:14,fontWeight:700,border:"none",cursor:"pointer",fontFamily:"inherit" }}>{done.includes(modIdx)?"✓ Completed":"✅ Mark as Complete"}</button>
              {modIdx<totalMods-1 && <button onClick={()=>{markDone();goMod(modIdx+1);}} style={{ background:"#fff",border:"1.5px solid #e5e7eb",color:"#374151",padding:"11px 22px",borderRadius:11,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit" }}>Next Module →</button>}
            </div>
          </div>
        )}
        {tab==="try" && (
          <div style={{ padding:"28px 32px",maxWidth:820,width:"100%",margin:"0 auto 40px" }}>
            <h2 style={{ fontSize:18,fontWeight:800,marginBottom:6,color:"#111827" }}>💻 Try It Yourself</h2>
            <p style={{ fontSize:14,color:"#6b7280",lineHeight:1.7,marginBottom:18 }}>Edit the code and click Run Code to see output!</p>
            <CodeRunner courseId={course.id} defaultCode={mod.defaultCode} />
          </div>
        )}
      </div>
    </div>
  );
}

function AppInner() {
  const [page,setPage] = useState("home");
  useEffect(() => {
    const style=document.createElement("style");
    style.textContent="*{box-sizing:border-box;margin:0;padding:0}body{font-family:'Segoe UI',system-ui,sans-serif}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:#f1f5f9}::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:3px}";
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  },[]);
  if (page==="login") return <LoginPage onBack={()=>setPage("home")} />;
  if (page.startsWith("course_")) {
    const id=page.replace("course_","");
    const course=ALL_COURSES.find(c=>c.id===id);
    if (course) return <><Header currentPage="courses" setPage={setPage} onLoginClick={()=>setPage("login")} /><CoursePage course={course} startModule={0} setPage={setPage} /></>;
  }
  const pageMap={home:"home",blog:"blog",about:"about",contact:"contact",courses:"courses",dashboard:"dashboard"};
  return (
    <div style={{ minHeight:"100vh",display:"flex",flexDirection:"column" }}>
      <Header currentPage={pageMap[page]||"home"} setPage={setPage} onLoginClick={()=>setPage("login")} />
      <div style={{ flex:1 }}>
        {page==="home" && <HomePage setPage={setPage} />}
        {page==="blog" && <><BlogPage /><Footer setPage={setPage} /></>}
        {page==="about" && <><AboutPage /><Footer setPage={setPage} /></>}
        {page==="contact" && <><ContactPage /><Footer setPage={setPage} /></>}
        {page==="courses" && <><CoursesPage onStartCourse={(id)=>setPage("course_"+id)} /><Footer setPage={setPage} /></>}
        {page==="dashboard" && <><DashboardPage onGoToCourse={(id)=>setPage("course_"+id)} /><Footer setPage={setPage} /></>}
      </div>
    </div>
  );
}

export default function App() {
  return <AuthProvider><AppInner /></AuthProvider>;
}
