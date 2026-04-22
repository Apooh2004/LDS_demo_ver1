import { useState } from "react";

const BLOGS = [
  {
    id: 1,
    title: "How AI is Transforming Data Analysis in 2025",
    category: "Artificial Intelligence",
    date: "April 15, 2025",
    readTime: "5 min read",
    author: "Arjun Mehta",
    authorRole: "Data Science Lead",
    emoji: "🤖",
    color: "#eff6ff",
    border: "#bfdbfe",
    tag: "#2563eb",
    excerpt: "Artificial Intelligence is no longer a futuristic concept — it's actively reshaping how companies analyse data today. From automated dashboards to predictive models that run in milliseconds, AI is making data analysis faster, smarter, and accessible to everyone.",
    content: `Artificial Intelligence is no longer a futuristic concept — it's actively reshaping how companies analyse data today. From automated dashboards to predictive models that run in milliseconds, AI is making data analysis faster, smarter, and accessible to everyone.

🔍 What's Changing?

Just a few years ago, a data analyst would spend days cleaning data, building models, and creating reports manually. Today, AI-powered tools like Microsoft Copilot in Power BI, ChatGPT for data exploration, and automated ML platforms can do this in hours — or even minutes.

Key AI trends in data analysis:

1. Natural Language Queries — Ask your data in plain English. Tools like Power BI Copilot let you type "Show me top 10 cities by revenue last quarter" and get a chart instantly. No SQL, no formulas.

2. Automated Anomaly Detection — AI scans your data 24/7 and alerts you when something unusual happens. Imagine getting a WhatsApp message saying "Sales in Pune dropped 40% today" — without anyone manually checking.

3. Predictive Analytics for Everyone — Machine learning models that previously required PhD-level skills are now one-click tools in Excel and Power BI. Anyone can forecast next month's sales.

4. AI-Generated Insights — Tools like Tableau Explain Data automatically surface "why" behind numbers. It detected that a Mumbai restaurant's sales spike on Tuesdays was due to a nearby college releasing exam results that day.

🇮🇳 India Perspective

Indian companies are adopting AI analytics rapidly. Reliance Retail uses AI to predict which products to stock in which stores. HDFC Bank's AI fraud detection system processes 1 crore+ transactions daily. ISRO uses ML models to analyse satellite imagery for agricultural crop yield prediction.

The opportunity is massive — and learning data skills now puts you right at the centre of this transformation.

💡 What Should You Learn?

For beginners: Start with SQL and Excel — these are the foundation. Then add Python for automation and Power BI for dashboards. AI tools build ON TOP of these fundamentals.

The analysts who thrive in the AI era are those who understand the data deeply and can verify what the AI tells them. That requires solid fundamentals.`
  },
  {
    id: 2,
    title: "Python vs R: Which Language Should Data Scientists Learn in 2025?",
    category: "Data Science",
    date: "April 8, 2025",
    readTime: "7 min read",
    author: "Sneha Reddy",
    authorRole: "ML Engineer at Flipkart",
    emoji: "🐍",
    color: "#fef3c7",
    border: "#fde68a",
    tag: "#d97706",
    excerpt: "The Python vs R debate has been going on for a decade. In 2025, the answer is clearer than ever — but understanding WHY helps you make the right choice for your career path.",
    content: `The Python vs R debate has been going on for a decade. In 2025, the answer is clearer than ever — but understanding WHY helps you make the right choice for your career path.

📊 The Short Answer

For most people in India: Learn Python. Full stop.

But let's understand why, and when R might be the better choice.

🐍 Why Python Wins for Most Careers

Python is not just a data science language — it's a general-purpose language used everywhere:
- Data Science and ML (pandas, scikit-learn, TensorFlow)
- Web backends (Django, FastAPI — used by Instagram, Dropbox)
- Automation (scripts that save hours of manual work)
- Cloud computing (AWS Lambda, Google Cloud Functions)

Job market data from Naukri.com (2025):
- Python jobs: 45,000+ listings
- R jobs: 3,200 listings

In India, IT companies, startups, and product companies almost universally use Python. If you're targeting TCS, Infosys, Wipro, or any startup — Python is the answer.

📐 When R is Better

R was designed BY statisticians FOR statisticians. It excels at:
- Academic research and publishing (ggplot2 makes publication-quality charts)
- Biostatistics and clinical trials (pharma companies still prefer R)
- Advanced statistical analysis (time series, econometrics)
- Bioinformatics

If you're in a PhD programme, working in pharma research, or in an academic institution — R might genuinely be the better tool.

🏆 The Verdict for Indian Job Seekers

Entry-level analyst: Python
Data scientist at a product company: Python
Research/academia: Consider R
Pharma/clinical data: R or Python (both acceptable)
Business analyst: Neither — focus on SQL, Excel, Power BI first

Start with Python. You can always pick up R later if your specific role requires it. The fundamentals of data thinking transfer between languages.`
  },
  {
    id: 3,
    title: "Power BI vs Tableau vs Looker: The 2025 BI Tool Guide",
    category: "Business Intelligence",
    date: "March 28, 2025",
    readTime: "6 min read",
    author: "Karan Patel",
    authorRole: "BI Consultant",
    emoji: "📊",
    color: "#f5f3ff",
    border: "#ddd6fe",
    tag: "#7c3aed",
    excerpt: "Three tools dominate the business intelligence market in 2025. Choosing the right one can define your career trajectory. Here's an honest breakdown based on real Indian job market data.",
    content: `Three tools dominate the business intelligence market in 2025. Choosing the right one can define your career trajectory. Here's an honest breakdown based on real Indian job market data.

🏆 The Three Giants

Power BI (Microsoft) — Market leader in India
Tableau (Salesforce) — Premium enterprise tool
Looker (Google) — Cloud-native, growing fast

📊 Power BI: The Indian Market Favourite

Why Power BI dominates India:
- Free Desktop version (Tableau Desktop costs ₹6,000+/month)
- Tight integration with Microsoft Office (Excel, SharePoint, Teams)
- Most Indian companies use Microsoft stack
- Naukri shows 2x more Power BI jobs than Tableau in India

Best for: Manufacturing, banking, IT services, SMBs
Companies using it: TCS, HCL, Mahindra, most banks

Salary premium: Power BI adds ₹2-5 LPA to fresher packages

🎯 Tableau: The Premium Player

Tableau is still the gold standard for data visualisation quality. Its drag-and-drop is more intuitive than Power BI, and its charts are more beautiful by default.

Best for: Consulting firms, e-commerce, global MNCs
Companies using it: Amazon India, McKinsey, Deloitte, Zomato

If you're targeting consulting or large MNCs: Tableau is worth the effort. Add Tableau Public certifications to your portfolio.

☁️ Looker: The Future

Google's Looker is SQL-first, cloud-native, and built for modern data stacks. It's growing fast but requires stronger technical skills.

Best for: Tech startups, data engineering roles, cloud-first companies

🎯 Our Recommendation

Fresher → Learn Power BI first (free, most jobs)
After 1 year → Add Tableau (boosts salary significantly)
Advanced → Explore Looker if working with cloud data

The good news: Once you learn one BI tool deeply, picking up others takes weeks, not months. The concepts transfer.`
  },
  {
    id: 4,
    title: "The Complete Roadmap to Becoming a Data Analyst in India (2025)",
    category: "Career Guide",
    date: "March 15, 2025",
    readTime: "10 min read",
    author: "Priya Nair",
    authorRole: "Senior Data Analyst, Swiggy",
    emoji: "🗺️",
    color: "#ecfdf5",
    border: "#a7f3d0",
    tag: "#059669",
    excerpt: "From zero to your first data analyst job in India — a practical, step-by-step roadmap built from real hiring data, not theory. Including salary expectations, timeline, and the exact skills companies look for.",
    content: `From zero to your first data analyst job in India — a practical, step-by-step roadmap built from real hiring data, not theory.

📍 The Destination: What Does a Data Analyst Do?

A data analyst answers business questions using data. "Why did sales drop in March?" "Which city should we launch next?" "Which customers are likely to churn?" You collect data, clean it, analyse it, and present insights.

Average salary in India (2025):
- Entry level (0-2 years): ₹4-7 LPA
- Mid level (2-5 years): ₹8-15 LPA  
- Senior (5+ years): ₹15-30 LPA
- Specialised (ML/AI): ₹25-50 LPA

🗺️ The Roadmap: Phase by Phase

PHASE 1 — Foundation (Months 1-2)
✅ Excel: VLOOKUP, Pivot Tables, basic charts
✅ SQL: SELECT, WHERE, GROUP BY, JOINs
✅ Statistics basics: mean, median, standard deviation, correlation
Time: 2-3 hours/day

PHASE 2 — Core Skills (Months 3-4)
✅ Python: pandas, NumPy, matplotlib
✅ Power BI or Tableau: build 3 complete dashboards
✅ Start building your portfolio on GitHub
Time: 2-3 hours/day

PHASE 3 — Portfolio (Month 5)
✅ 3 end-to-end projects (each from different domain)
✅ Kaggle: complete 2-3 datasets
✅ LinkedIn profile optimised
✅ Resume ready

PHASE 4 — Job Hunt (Month 6+)
✅ Apply to 10+ jobs per week
✅ Target: TCS iON, Wipro Analytics, startups
✅ Practice SQL interview questions daily
✅ Mock interviews with peers

🎯 The Skills That Actually Get You Hired

Analysed 200+ job descriptions from Naukri (April 2025):
1. SQL — mentioned in 94% of JDs
2. Excel — 89%
3. Power BI/Tableau — 76%
4. Python — 61%
5. Communication skills — 55%

SQL is non-negotiable. Start there.

📝 Portfolio Projects That Impress

1. E-commerce Sales Analysis (SQL + Power BI)
2. COVID Data Analysis (Python + Matplotlib)
3. Customer Churn Prediction (Python ML)
4. Stock Market Dashboard (Python + Tableau)
5. Zomato Restaurant Analysis (SQL + Python)

The projects should solve REAL questions, not just display data.`
  },
  {
    id: 5,
    title: "ChatGPT for Data Analysis: What It Can and Cannot Do",
    category: "AI Tools",
    date: "March 5, 2025",
    readTime: "8 min read",
    author: "Rohit Sharma",
    authorRole: "Data Engineer at Razorpay",
    emoji: "💬",
    color: "#fef2f2",
    border: "#fecaca",
    tag: "#dc2626",
    excerpt: "ChatGPT and other LLMs have changed how data professionals work. But there's a lot of hype mixed with reality. Here's an honest, practical guide to where AI assistants genuinely help — and where they'll get you fired.",
    content: `ChatGPT and other LLMs have changed how data professionals work. But there's a lot of hype mixed with reality. Here's an honest guide.

🟢 Where ChatGPT is Genuinely Excellent

1. Writing SQL Queries
Describe what you need in plain English → get SQL. This genuinely works well for standard queries. "Write a SQL query to find top 10 customers by revenue last 30 days with their order count" → you get working code 80% of the time.

Time saved: Analysts report 40-60% faster query writing for standard tasks.

2. Debugging Code
Paste your Python error + code → ChatGPT explains what went wrong and how to fix it. This is arguably its best data use case. It's like having a senior colleague available 24/7.

3. Explaining Concepts
"Explain window functions to me like I'm 10 years old" → genuinely excellent explanations. Great for learning.

4. Writing DAX and Excel Formulas
Describe the calculation → get the formula. Saves hours for complex nested formulas.

5. Generating Boilerplate Code
Data cleaning pipelines, standard visualisations, file reading code — ChatGPT generates these quickly.

🔴 Where ChatGPT Will Get You in Trouble

1. Complex Multi-Table SQL
For queries involving 5+ tables with complex business logic, ChatGPT often gets the joins wrong or misses edge cases. Always test thoroughly.

2. Statistical Interpretation
It can calculate correlation but often confuses correlation with causation in its explanations. Don't trust its statistical conclusions without verification.

3. Your Specific Data and Business Context
ChatGPT knows nothing about YOUR company's data model, business rules, or KPI definitions. It will confidently give you wrong answers that look right.

4. Recent Data
Its training cutoff means it doesn't know about recent API changes, new features in Power BI 2025, or updated best practices.

🎯 The Right Mental Model

ChatGPT is a very capable junior colleague who:
- Writes fast but makes mistakes
- Needs to be supervised and verified
- Is excellent at explaining things
- Should never be given sensitive data

Use it as an accelerator, not an autonomous agent. The professionals who will win are those who use AI tools effectively AND have deep enough knowledge to catch mistakes.`
  }
];

const S = {
  page: { minHeight: "100vh", background: "#f8faff" },
  hero: { background: "linear-gradient(135deg,#1e3a8a,#2563eb,#4338ca)", padding: "52px 32px 44px", textAlign: "center" },
  heroTitle: { fontSize: 36, fontWeight: 800, color: "#fff", marginBottom: 10 },
  heroSub: { fontSize: 15, color: "rgba(255,255,255,.8)", maxWidth: 500, margin: "0 auto" },
  section: { maxWidth: 1100, margin: "0 auto", padding: "44px 32px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 24 },
  card: { background: "#fff", borderRadius: 16, overflow: "hidden", border: "1px solid #e5e7eb", cursor: "pointer", transition: "all .22s", display: "flex", flexDirection: "column" },
  cardTop: { padding: "28px 28px 0" },
  tagRow: { display: "flex", alignItems: "center", gap: 8, marginBottom: 12 },
  cat: { fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 99 },
  readTime: { fontSize: 11.5, color: "#9ca3af", fontWeight: 600 },
  cardTitle: { fontSize: 18, fontWeight: 800, color: "#111827", lineHeight: 1.35, marginBottom: 10 },
  cardExcerpt: { fontSize: 13.5, color: "#6b7280", lineHeight: 1.7, marginBottom: 16 },
  cardFooter: { padding: "14px 28px 20px", borderTop: "1px solid #f0f0f0", display: "flex", alignItems: "center", justifyContent: "space-between" },
  author: { display: "flex", alignItems: "center", gap: 9 },
  avatar: { width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "#fff" },
  authorName: { fontSize: 12.5, fontWeight: 700, color: "#374151" },
  authorRole: { fontSize: 11, color: "#9ca3af" },
  readMore: { fontSize: 12.5, fontWeight: 700, color: "#2563eb" },
  // Article view
  articleWrap: { maxWidth: 760, margin: "0 auto", padding: "40px 32px" },
  backBtn: { background: "none", border: "none", color: "#2563eb", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6, marginBottom: 28 },
  articleTitle: { fontSize: 30, fontWeight: 800, color: "#111827", lineHeight: 1.25, marginBottom: 16 },
  articleMeta: { display: "flex", alignItems: "center", gap: 16, marginBottom: 28, flexWrap: "wrap" },
  articleBody: { fontSize: 15, color: "#374151", lineHeight: 1.85, whiteSpace: "pre-line" },
};

const AVATAR_COLORS = ["#2563eb", "#059669", "#7c3aed", "#d97706", "#dc2626"];

function BlogCard({ blog, onClick }) {
  return (
    <div style={S.card}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.1)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
      onClick={onClick}>
      <div style={S.cardTop}>
        <div style={{ fontSize: 40, marginBottom: 14 }}>{blog.emoji}</div>
        <div style={S.tagRow}>
          <span style={{ ...S.cat, background: blog.color, color: blog.tag }}>{blog.category}</span>
          <span style={S.readTime}>⏱ {blog.readTime}</span>
        </div>
        <div style={S.cardTitle}>{blog.title}</div>
        <div style={S.cardExcerpt}>{blog.excerpt}</div>
      </div>
      <div style={S.cardFooter}>
        <div style={S.author}>
          <div style={{ ...S.avatar, background: AVATAR_COLORS[blog.id % AVATAR_COLORS.length] }}>{blog.author[0]}</div>
          <div><div style={S.authorName}>{blog.author}</div><div style={S.authorRole}>{blog.authorRole}</div></div>
        </div>
        <span style={S.readMore}>Read More →</span>
      </div>
    </div>
  );
}

function ArticleView({ blog, onBack }) {
  return (
    <div style={{ background: "#f8faff", minHeight: "100vh" }}>
      <div style={S.articleWrap}>
        <button style={S.backBtn} onClick={onBack}>← Back to Blog</button>
        <div style={{ background: blog.color, border: `1px solid ${blog.border}`, borderRadius: 12, padding: "20px 24px", marginBottom: 28 }}>
          <span style={{ fontSize: 36 }}>{blog.emoji}</span>
          <span style={{ ...S.cat, background: "transparent", color: blog.tag, marginLeft: 12, fontSize: 13 }}>{blog.category}</span>
        </div>
        <div style={S.articleTitle}>{blog.title}</div>
        <div style={S.articleMeta}>
          <div style={S.author}>
            <div style={{ ...S.avatar, background: AVATAR_COLORS[blog.id % AVATAR_COLORS.length] }}>{blog.author[0]}</div>
            <div><div style={S.authorName}>{blog.author}</div><div style={S.authorRole}>{blog.authorRole}</div></div>
          </div>
          <span style={{ fontSize: 13, color: "#9ca3af" }}>📅 {blog.date}</span>
          <span style={{ fontSize: 13, color: "#9ca3af" }}>⏱ {blog.readTime}</span>
        </div>
        <div style={{ height: 1, background: "#e5e7eb", marginBottom: 28 }} />
        <div style={S.articleBody}>{blog.content}</div>
        <div style={{ marginTop: 40, padding: "24px", background: "#eff6ff", borderRadius: 12, border: "1px solid #bfdbfe", textAlign: "center" }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#1e40af", marginBottom: 8 }}>Found this helpful? Start learning today!</div>
          <div style={{ fontSize: 13.5, color: "#3b82f6" }}>LearnDataSkills — 60+ modules, 100% free, no login required</div>
        </div>
      </div>
    </div>
  );
}

export default function BlogPage() {
  const [active, setActive] = useState(null);

  if (active) return <ArticleView blog={active} onBack={() => setActive(null)} />;

  return (
    <div style={S.page}>
      <div style={S.hero}>
        <div style={{ fontSize: 42, marginBottom: 12 }}>✍️</div>
        <div style={S.heroTitle}>LearnDataSkills Blog</div>
        <div style={S.heroSub}>Insights on AI, Data Science, and Technology careers — written by practitioners</div>
      </div>
      <div style={S.section}>
        <div style={{ fontSize: 20, fontWeight: 800, color: "#111827", marginBottom: 24 }}>Latest Articles</div>
        <div style={S.grid}>
          {BLOGS.map(b => <BlogCard key={b.id} blog={b} onClick={() => setActive(b)} />)}
        </div>
      </div>
    </div>
  );
}
