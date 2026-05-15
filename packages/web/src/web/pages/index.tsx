import { useState, useMemo, useEffect, useRef } from "react";
import { novels, seriesList } from "../data/novels";
import { ImranLogo } from "../components/imran-logo";

/* ─── Series colour tokens ───────────────────────────── */
const SC: Record<string, { bg: string; text: string; border: string; pale: string }> = {
  "Fareedi Series":         { bg: "#f59e0b", text: "#78350f", border: "#fcd34d", pale: "#fffbeb" },
  "Imran Fareedi Series":   { bg: "#f59e0b", text: "#78350f", border: "#fcd34d", pale: "#fffbeb" },
  "Israel Mission":         { bg: "#3b82f6", text: "#1e3a8a", border: "#93c5fd", pale: "#eff6ff" },
  "Black Thunder Series":   { bg: "#6366f1", text: "#312e81", border: "#a5b4fc", pale: "#eef2ff" },
  "Mystic Series":          { bg: "#a855f7", text: "#581c87", border: "#d8b4fe", pale: "#faf5ff" },
  "Water Power Series":     { bg: "#06b6d4", text: "#164e63", border: "#67e8f9", pale: "#ecfeff" },
  "Four Stars Series":      { bg: "#f97316", text: "#7c2d12", border: "#fdba74", pale: "#fff7ed" },
  "Muskhbar Series":        { bg: "#ec4899", text: "#831843", border: "#f9a8d4", pale: "#fdf2f8" },
  "The Maka Zonga":         { bg: "#22c55e", text: "#14532d", border: "#86efac", pale: "#f0fdf4" },
};
const DC = { bg: "#22c55e", text: "#14532d", border: "#86efac", pale: "#f0fdf4" };
const gc = (s?: string | null) => (s ? SC[s] || DC : DC);

/* ─── NovelCard ──────────────────────────────────────── */
function NovelCard({ novel, index }: { novel: (typeof novels)[0]; index: number }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const c = gc(novel.series);
  const shortName = novel.series
    ?.replace(" Series", "")
    .replace(" Mission", " ✦")
    .replace("Imran Fareedi", "Fareedi")
    .replace("The Maka Zonga", "Maka Zonga")
    || null;

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(18px)",
        transition: `opacity 0.4s ease ${(index % 12) * 0.03}s, transform 0.4s ease ${(index % 12) * 0.03}s`,
      }}
      className="group relative bg-white rounded-2xl border border-gray-100 p-3.5 flex flex-col hover:shadow-xl hover:shadow-gray-200/60 hover:-translate-y-1 transition-all duration-250"
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-1 mb-2.5">
        <span className="text-[9px] font-mono font-semibold text-gray-400 bg-gray-50 border border-gray-100 px-1.5 py-0.5 rounded-md shrink-0">
          #{String(novel.id).padStart(4, "0")}
        </span>
        {shortName && (
          <span
            className="text-[9px] font-black px-1.5 py-0.5 rounded-md leading-tight text-right max-w-[80px] line-clamp-1"
            style={{ background: c.pale, color: c.text, border: `1px solid ${c.border}` }}
          >
            {shortName}
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="text-xs font-bold text-gray-800 leading-snug mb-1 line-clamp-2 group-hover:text-green-700 transition-colors flex-1">
        {novel.title}
      </h3>

      {/* Urdu title */}
      {novel.urdu && (
        <p
          className="text-[11px] mb-3 line-clamp-1 leading-relaxed"
          dir="rtl" lang="ur"
          style={{ fontFamily: "'Noto Nastaliq Urdu', serif", color: "#b45309" }}
        >
          {novel.urdu}
        </p>
      )}

      {/* Download button */}
      <a
        href={novel.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        aria-label={`Download ${novel.title} PDF`}
        className="mt-auto flex items-center justify-center gap-1.5 w-full py-2 rounded-xl text-[11px] font-bold text-white transition-all duration-200 hover:scale-[1.03] hover:brightness-110 active:scale-[0.98]"
        style={{ background: `linear-gradient(135deg, ${c.bg}, ${c.bg}cc)`, boxShadow: `0 3px 10px ${c.bg}35` }}
      >
        <svg className="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        مفت ڈاؤنلوڈ
      </a>
    </div>
  );
}

/* ─── StatBadge ──────────────────────────────────────── */
function StatBadge({ value, label, icon, color, pale }: { value: string; label: string; icon: string; color: string; pale: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1.5 bg-white rounded-2xl px-4 py-5 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      <span className="text-2xl">{icon}</span>
      <span className="text-2xl sm:text-3xl font-black font-mono" style={{ color }}>{value}</span>
      <span className="text-xs text-gray-500 font-semibold text-center leading-tight">{label}</span>
    </div>
  );
}

/* ─── FAQs ───────────────────────────────────────────── */
const FAQS = [
  { q: "What is Imran Series? (عمران سیریز کیا ہے؟)", a: "Imran Series is Pakistan's most famous Urdu spy fiction novel series written by Mazhar Kaleem MA. It features Ali Imran — a genius secret agent working for Pakistani intelligence — and spans 269+ thrilling novels. عمران سیریز پاکستان کا مشہور ترین اردو جاسوسی ناول سلسلہ ہے۔" },
  { q: "Who wrote Imran Series? (عمران سیریز کس نے لکھی؟)", a: "Imran Series was originally created by Ibn-e-Safi (ابن صفی). After his passing, Mazhar Kaleem MA (مظہر کلیم ایم اے) took over and wrote 269+ novels, turning it into the biggest Urdu novel series in history." },
  { q: "How many novels are there? (کتنے ناول ہیں؟)", a: "There are 269+ novels including the main series plus sub-series: Fareedi Series, Israel Mission, Black Thunder, Mystic Series, Water Power Series, Four Stars Series, and Muskhbar Series." },
  { q: "Where can I download free PDFs? (مفت ڈاؤنلوڈ کہاں سے؟)", a: "Right here on imranseries.com! Every novel card has a 'مفت ڈاؤنلوڈ' button. Files are hosted on MediaFire for fast, reliable access — no registration, completely free." },
  { q: "Who is Ali Imran? (علی عمران کون ہے؟)", a: "Ali Imran is Pakistan's top fictional spy — a genius working for X-2 intelligence with extraordinary wit, martial arts skills, and master-of-disguise abilities. Despite serious missions, he's also known for his humour. علی عمران پاکستانی خفیہ ایجنسی کا سب سے بڑا جاسوس ہے۔" },
  { q: "What is Fareedi Series? (فریدی سیریز کیا ہے؟)", a: "Fareedi Series is a sub-series where Ali Imran teams up with Inspector Fareedi — a legendary detective also created by Ibn-e-Safi — to solve complex spy and criminal cases." },
  { q: "Can I read on mobile? (موبائل پر پڑھ سکتے ہیں؟)", a: "Yes! All novels are free PDFs you can read on any device — phone, tablet, or computer. Click Download PDF on any novel card and open it in any PDF reader app. No account needed." },
];

/* ─── Main Page ──────────────────────────────────────── */
export default function Index() {
  const [search, setSearch] = useState("");
  const [activeSeries, setActiveSeries] = useState("All");
  const [page, setPage] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const PER_PAGE = 48;

  const filtered = useMemo(() => novels.filter((n) => {
    const q = search.toLowerCase();
    return (
      (n.title.toLowerCase().includes(q) || (n.urdu && n.urdu.includes(search))) &&
      (activeSeries === "All" || n.series === activeSeries)
    );
  }), [search, activeSeries]);

  const paginated = useMemo(() => filtered.slice(0, page * PER_PAGE), [filtered, page]);
  const hasMore = paginated.length < filtered.length;

  useEffect(() => { setPage(1); }, [search, activeSeries]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen text-gray-800 overflow-x-hidden" style={{ fontFamily: "'Poppins', sans-serif", background: "#f9fafb" }}>

      {/* ══════════════════════════════════════
          STICKY NAV
      ══════════════════════════════════════ */}
      <div className="sticky top-0 z-50 w-full" style={{ background: "rgba(255,255,255,0.92)", backdropFilter: "blur(20px)", borderBottom: "1px solid #e5e7eb", boxShadow: "0 1px 12px rgba(0,0,0,0.06)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="focus:outline-none" aria-label="Go to top">
              <ImranLogo size={34} variant="full" />
            </button>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
              <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="px-3 py-1.5 text-sm font-medium text-gray-500 hover:text-green-700 hover:bg-green-50 rounded-lg transition-all duration-150">
                Home
              </button>
              {[["Novels","novels"],["Sub-Series","series"],["About","about"],["Author","author"],["FAQ","faq"]].map(([label, id]) => (
                <button key={id} onClick={() => scrollTo(id)}
                  className="px-3 py-1.5 text-sm font-medium text-gray-500 hover:text-green-700 hover:bg-green-50 rounded-lg transition-all duration-150">
                  {label}
                </button>
              ))}
              <button onClick={() => scrollTo("novels")}
                className="ml-3 px-5 py-2 text-sm font-bold text-white rounded-xl transition-all hover:shadow-lg hover:shadow-green-400/30 hover:scale-105"
                style={{ background: "linear-gradient(135deg,#22c55e,#16a34a)" }}>
                Browse 269+ ↓
              </button>
            </nav>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/></svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 flex flex-col gap-1 shadow-lg">
            <button onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); setMenuOpen(false); }}
              className="text-left px-4 py-2.5 text-sm font-semibold text-gray-600 hover:text-green-700 hover:bg-green-50 rounded-xl transition-colors">
              🏠 Home
            </button>
            {[["📚 Novels","novels"],["📂 Sub-Series","series"],["ℹ️ About","about"],["✍️ Author","author"],["❓ FAQ","faq"]].map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)}
                className="text-left px-4 py-2.5 text-sm font-semibold text-gray-600 hover:text-green-700 hover:bg-green-50 rounded-xl transition-colors">
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <header className="relative overflow-hidden">
        {/* Gradient bg */}
        <div className="absolute inset-0" style={{
          background: "linear-gradient(160deg, #f0fdf4 0%, #ecfeff 30%, #eff6ff 65%, #faf5ff 100%)"
        }} />
        {/* Blobs */}
        <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full opacity-25 pointer-events-none"
          style={{ background: "radial-gradient(circle, #86efac 0%, transparent 70%)" }} />
        <div className="absolute -bottom-10 -left-20 w-[400px] h-[400px] rounded-full opacity-20 pointer-events-none"
          style={{ background: "radial-gradient(circle, #a5b4fc 0%, transparent 70%)" }} />
        <div className="absolute top-1/3 left-1/2 w-[300px] h-[300px] rounded-full opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(circle, #f9a8d4 0%, transparent 70%)" }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 sm:pt-20 sm:pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left: text */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full mb-6 sm:mb-8"
                style={{ background: "#dcfce7", color: "#15803d", border: "1.5px solid #86efac" }}>
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Pakistan's #1 Urdu Spy Novel Series
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.05] mb-4 text-gray-900"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                Imran<br />
                <span style={{
                  background: "linear-gradient(135deg, #16a34a 0%, #22c55e 40%, #0ea5e9 75%, #8b5cf6 100%)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
                }}>
                  Series
                </span>
              </h1>

              <p className="text-lg sm:text-xl font-bold mb-2" dir="rtl" lang="ur"
                style={{ fontFamily: "'Noto Nastaliq Urdu', serif", color: "#b45309" }}>
                عمران سیریز — مکمل مجموعہ
              </p>

              <p className="text-base sm:text-lg text-gray-600 mb-2 leading-relaxed max-w-lg">
                By <strong className="text-gray-900">Mazhar Kaleem MA</strong> — Pakistan's legendary Urdu spy fiction featuring Agent{" "}
                <strong className="text-green-600">Ali Imran</strong>.
              </p>
              <p className="text-sm text-gray-500 mb-8 max-w-lg leading-relaxed">
                <strong className="text-green-600">{novels.length}+</strong> novels · 100% free PDF · No registration · All sub-series included
              </p>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-3 mb-8">
                <button onClick={() => scrollTo("novels")}
                  className="inline-flex items-center gap-2 font-bold px-7 py-3.5 rounded-2xl text-white transition-all hover:shadow-xl hover:shadow-green-400/35 hover:scale-105 active:scale-100 text-sm sm:text-base"
                  style={{ background: "linear-gradient(135deg,#22c55e,#16a34a)" }}>
                  Browse All Novels
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7"/></svg>
                </button>
                <button onClick={() => scrollTo("series")}
                  className="inline-flex items-center gap-2 font-bold px-7 py-3.5 rounded-2xl text-gray-700 bg-white border-2 border-gray-200 hover:border-indigo-300 hover:text-indigo-700 hover:bg-indigo-50 transition-all text-sm sm:text-base">
                  Sub-Series
                </button>
              </div>

              {/* Series color dots */}
              <div className="flex flex-wrap gap-2">
                {Object.entries(SC).slice(0,6).map(([name, c]) => (
                  <button key={name} onClick={() => { setActiveSeries(name); scrollTo("novels"); }}
                    className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all hover:scale-105"
                    style={{ background: c.pale, color: c.text, borderColor: c.border }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: c.bg }} />
                    {name.replace(" Series","").replace(" Mission","")}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: floating stats cards */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              {[
                { icon: "📚", val: `${novels.length}+`, label: "Total Novels", sub: "کل ناول", color: "#22c55e", pale: "#f0fdf4" },
                { icon: "🏆", val: "10+", label: "Sub-Series", sub: "سب سیریز", color: "#6366f1", pale: "#eef2ff" },
                { icon: "🆓", val: "100%", label: "Free Downloads", sub: "بالکل مفت", color: "#f59e0b", pale: "#fffbeb" },
                { icon: "⭐", val: "30+ Yrs", label: "Legacy", sub: "ورثہ", color: "#ec4899", pale: "#fdf2f8" },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-250"
                  style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="text-3xl mb-3">{s.icon}</div>
                  <div className="text-3xl font-black font-mono mb-1" style={{ color: s.color }}>{s.val}</div>
                  <div className="text-sm font-bold text-gray-700">{s.label}</div>
                  <div className="text-xs text-gray-400 mt-0.5" dir="rtl" lang="ur"
                    style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}>{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile stats bar */}
        <div className="lg:hidden bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 py-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: "📚", val: `${novels.length}+`, label: "Novels", color: "#22c55e" },
              { icon: "🏆", val: "10+", label: "Sub-Series", color: "#6366f1" },
              { icon: "🆓", val: "100%", label: "Free", color: "#f59e0b" },
              { icon: "⭐", val: "30+ Yrs", label: "Legacy", color: "#ec4899" },
            ].map((s) => (
              <div key={s.label} className="text-center bg-gray-50 rounded-xl p-3 border border-gray-100">
                <div className="text-xl mb-1">{s.icon}</div>
                <div className="font-black font-mono text-lg" style={{ color: s.color }}>{s.val}</div>
                <div className="text-xs text-gray-500 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* ══════════════════════════════════════
          ABOUT / SERIES INFO
      ══════════════════════════════════════ */}
      <section id="about" className="py-16 sm:py-20 bg-white border-b border-gray-100" aria-labelledby="about-h">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <div className="text-center mb-12">
            <span className="inline-block text-green-600 text-xs font-bold uppercase tracking-widest bg-green-50 border border-green-200 px-3 py-1 rounded-full mb-3">About the Series</span>
            <h2 id="about-h" className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Who is <span className="text-green-600">Ali Imran</span>?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div className="space-y-4 text-gray-500 leading-relaxed text-sm sm:text-base">
              <p><strong className="text-gray-800">Imran Series</strong> (عمران سیریز) is Pakistan's most beloved Urdu spy fiction series by <strong className="text-gray-800">Mazhar Kaleem MA</strong>. It features <strong className="text-green-600">Ali Imran</strong> — a genius secret agent of X-2 intelligence with unmatched wit, martial arts mastery, and brilliant disguise abilities.</p>
              <p>Originally created by the legendary <strong className="text-gray-800">Ibn-e-Safi</strong> (ابن صفی) in the 1950s, continued by Mazhar Kaleem MA — captivating <strong className="text-gray-900">millions of readers</strong> for 30+ years.</p>
              <p>The series spans iconic sub-series: <strong style={{ color: "#b45309" }}>Fareedi Series</strong>, <strong style={{ color: "#1d4ed8" }}>Israel Mission</strong>, <strong style={{ color: "#4f46e5" }}>Black Thunder</strong>, <strong style={{ color: "#9333ea" }}>Mystic Series</strong>, <strong style={{ color: "#0891b2" }}>Water Power</strong>, and more.</p>

              {/* Urdu box */}
              <div className="rounded-2xl p-5 border-2" style={{ background: "#fffbeb", borderColor: "#fde68a" }}
                dir="rtl" lang="ur">
                <p className="text-gray-700 leading-loose text-sm"
                  style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}>
                  عمران سیریز مظہر کلیم ایم اے کی لکھی ہوئی پاکستان کی مشہور ترین جاسوسی ناول سیریز ہے۔ اس سیریز کا مرکزی کردار علی عمران ہے جو پاکستانی خفیہ ایجنسی X-2 کا ذہین اور بہادر جاسوس ہے۔
                </p>
              </div>
            </div>

            {/* Feature grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: "🕵️", title: "Pakistan's Top Agent", desc: "Genius spy, martial artist, master of disguise — working for X-2 intelligence", bg: "#f0fdf4", border: "#86efac" },
                { icon: "🌍", title: "Global Missions", desc: "Adventures across Israel, Africa, Russia, Europe and beyond", bg: "#eff6ff", border: "#93c5fd" },
                { icon: "📚", title: "269+ Novels", desc: "Longest-running and most beloved Urdu novel series in history", bg: "#faf5ff", border: "#d8b4fe" },
                { icon: "🆓", title: "100% Free", desc: "All novels as free PDFs — no account, no payment, ever", bg: "#fffbeb", border: "#fcd34d" },
              ].map((f) => (
                <div key={f.title} className="rounded-2xl p-5 border-2 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                  style={{ background: f.bg, borderColor: f.border }}>
                  <div className="text-2xl sm:text-3xl mb-2">{f.icon}</div>
                  <div className="font-bold text-gray-800 text-sm mb-1">{f.title}</div>
                  <div className="text-xs text-gray-500 leading-relaxed">{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SUB-SERIES
      ══════════════════════════════════════ */}
      <section id="series" className="py-16 sm:py-20 border-b border-gray-100" style={{ background: "#f9fafb" }} aria-labelledby="series-h">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block text-indigo-600 text-xs font-bold uppercase tracking-widest bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full mb-3">Sub-Series</span>
            <h2 id="series-h" className="text-2xl sm:text-3xl font-black text-gray-900"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Explore by Sub-Series
            </h2>
            <p className="text-gray-400 text-sm mt-2">Tap any series to filter novels</p>
          </div>

          {/* Pill filter row */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {seriesList.slice(1).map((s) => {
              const c = SC[s] || DC;
              const count = novels.filter((n) => n.series === s).length;
              return (
                <button key={s} onClick={() => { setActiveSeries(s); scrollTo("novels"); }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border-2 transition-all hover:scale-105 hover:shadow-md"
                  style={{ background: c.pale, color: c.text, borderColor: c.border }}>
                  {s}
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full font-black text-white" style={{ background: c.bg }}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Series cards grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Fareedi Series", urdu: "فریدی سیریز", desc: "Ali Imran + Inspector Fareedi tackle high-stakes criminal and spy investigations together." },
              { name: "Israel Mission", urdu: "اسرائیل مشن", desc: "Ali Imran vs Mossad. International espionage, geopolitics, and high-risk global missions." },
              { name: "Black Thunder Series", urdu: "بلیک تھنڈر سیریز", desc: "Dark ops and covert missions. The most intense sub-series in the Imran collection." },
              { name: "Mystic Series", urdu: "مسٹک سیریز", desc: "Supernatural meets spy action. Mysterious cases that test even Ali Imran's extraordinary abilities." },
              { name: "Water Power Series", urdu: "واٹر پاور سیریز", desc: "Underwater threats, naval operations, and oceanic conspiracies in this unique sub-series." },
              { name: "Four Stars Series", urdu: "فور اسٹارز سیریز", desc: "Four elite agents alongside Ali Imran on complex, multi-front missions." },
            ].map((s) => {
              const c = SC[s.name] || DC;
              return (
                <button key={s.name} onClick={() => { setActiveSeries(s.name); scrollTo("novels"); }}
                  className="text-left bg-white rounded-2xl p-5 sm:p-6 border-2 transition-all hover:scale-[1.02] hover:shadow-xl"
                  style={{ borderColor: c.border }}>
                  <div className="flex items-center justify-between mb-2 gap-2">
                    <span className="font-black text-sm" style={{ color: c.text }}>{s.name}</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full font-black text-white shrink-0" style={{ background: c.bg }}>
                      {novels.filter((n) => n.series === s.name).length}
                    </span>
                  </div>
                  <p className="text-xs mb-2" dir="rtl" lang="ur"
                    style={{ fontFamily: "'Noto Nastaliq Urdu', serif", color: c.text + "99" }}>
                    {s.urdu}
                  </p>
                  <p className="text-xs text-gray-400 leading-relaxed">{s.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          NOVELS GRID
      ══════════════════════════════════════ */}
      <section id="novels" className="py-16 sm:py-20 bg-white" aria-labelledby="novels-h">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header + filters */}
          <div className="flex flex-col gap-5 mb-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="inline-block text-green-600 text-xs font-bold uppercase tracking-widest bg-green-50 border border-green-200 px-3 py-1 rounded-full mb-2">Complete Library</span>
                <h2 id="novels-h" className="text-xl sm:text-2xl md:text-3xl font-black text-gray-900"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  All Imran Series Novels
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 mt-1">
                  Showing <strong className="text-gray-600">{paginated.length}</strong> of <strong className="text-gray-600">{filtered.length}</strong> novels
                  {activeSeries !== "All" && <span className="font-bold text-green-600"> · {activeSeries}</span>}
                </p>
              </div>

              {/* Search + filter */}
              <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
                <div className="relative w-full sm:w-64 md:w-72">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                  </svg>
                  <input
                    type="search"
                    placeholder="Search English or اردو..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    aria-label="Search novels"
                    className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border-2 border-gray-200 focus:border-green-400 focus:bg-white rounded-xl text-sm text-gray-800 placeholder-gray-400 outline-none transition-all"
                  />
                </div>
                <select
                  value={activeSeries}
                  onChange={(e) => setActiveSeries(e.target.value)}
                  aria-label="Filter by sub-series"
                  className="px-3 py-2.5 bg-gray-50 border-2 border-gray-200 focus:border-indigo-400 text-gray-700 rounded-xl text-sm outline-none transition-all w-full sm:w-auto"
                >
                  {seriesList.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {/* Active filter badge */}
            {activeSeries !== "All" && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 font-medium">Filtered:</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border-2"
                  style={{ background: gc(activeSeries).pale, color: gc(activeSeries).text, borderColor: gc(activeSeries).border }}>
                  {activeSeries}
                  <button onClick={() => setActiveSeries("All")} aria-label="Clear filter"
                    className="ml-0.5 hover:opacity-60 transition-opacity">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12"/></svg>
                  </button>
                </span>
              </div>
            )}
          </div>

          {/* Grid or empty state */}
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-lg font-bold text-gray-500">No novels found for "{search}"</p>
              <button onClick={() => { setSearch(""); setActiveSeries("All"); }}
                className="mt-4 px-6 py-2.5 text-sm font-bold text-white rounded-xl"
                style={{ background: "linear-gradient(135deg,#22c55e,#16a34a)" }}>
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5 sm:gap-3">
                {paginated.map((novel, i) => <NovelCard key={novel.id} novel={novel} index={i} />)}
              </div>
              {hasMore && (
                <div className="text-center mt-10">
                  <button onClick={() => setPage(p => p + 1)}
                    className="inline-flex items-center gap-2 font-bold px-8 py-3.5 rounded-2xl text-white transition-all hover:shadow-xl hover:shadow-green-400/30 hover:scale-105"
                    style={{ background: "linear-gradient(135deg,#22c55e,#16a34a)" }}>
                    Load More
                    <span className="opacity-80 text-sm">({filtered.length - paginated.length} remaining)</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════
          AUTHOR
      ══════════════════════════════════════ */}
      <section id="author" className="py-16 sm:py-20 border-t border-gray-100" style={{ background: "#f9fafb" }} aria-labelledby="author-h">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div>
              <span className="inline-block text-amber-600 text-xs font-bold uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mb-4">The Author</span>
              <h2 id="author-h" className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-1"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                Mazhar Kaleem MA
              </h2>
              <p className="text-lg font-semibold mb-5" dir="rtl" lang="ur"
                style={{ fontFamily: "'Noto Nastaliq Urdu', serif", color: "#b45309" }}>مظہر کلیم ایم اے</p>
              <div className="space-y-3 text-gray-500 text-sm sm:text-base leading-relaxed">
                <p><strong className="text-gray-800">Mazhar Kaleem MA</strong> is a renowned Pakistani Urdu novelist who took over the Imran Series from its original creator <strong className="text-gray-800">Ibn-e-Safi</strong> and elevated it to legendary status with complex international plots and memorable characters.</p>
                <p>His novels are the finest examples of <strong className="text-gray-800">Urdu spy fiction</strong> — fast-paced yet full of depth, balancing international espionage with authentic Pakistani culture.</p>
              </div>
              <div className="flex flex-wrap gap-2 mt-6">
                {["Urdu Spy Fiction", "Pakistani Literature", "Action & Thriller", "Classic Novels", "جاسوسی ادب", "اردو ناول"].map((t) => (
                  <span key={t} className="text-xs px-3 py-1.5 bg-white border-2 border-gray-200 text-gray-500 rounded-full font-medium">{t}</span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {/* Ibn-e-Safi */}
              <div className="bg-white rounded-2xl p-5 sm:p-6 border-2 border-amber-100 shadow-sm">
                <span className="inline-block text-amber-600 text-xs font-bold uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mb-3">Original Creator</span>
                <h3 className="text-xl font-black text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Ibn-e-Safi <span className="text-gray-400 font-normal">—</span> ابن صفی
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Born in 1928 in Allahabad, Ibn-e-Safi is considered the father of Urdu spy fiction — creator of both the Imran Series and Jasoosi Dunya in the 1950s.
                </p>
              </div>

              {/* Timeline */}
              <div className="bg-white rounded-2xl p-5 sm:p-6 border-2 border-green-100 shadow-sm">
                <h3 className="text-xs font-black text-gray-600 uppercase tracking-widest mb-4">Series Timeline</h3>
                <div className="space-y-3">
                  {[
                    { yr: "1950s", ev: "Ibn-e-Safi creates Imran Series in Allahabad", color: "#a855f7" },
                    { yr: "1960s", ev: "Series moves to Pakistan; explosive popularity", color: "#3b82f6" },
                    { yr: "1980s", ev: "Mazhar Kaleem MA takes over, expands the universe", color: "#22c55e" },
                    { yr: "1990s", ev: "Sub-series launch: Fareedi, Israel Mission, Black Thunder", color: "#f59e0b" },
                    { yr: "2000s+", ev: "269+ novels complete; free digital PDFs available", color: "#ec4899" },
                  ].map((t) => (
                    <div key={t.yr} className="flex gap-3 items-start">
                      <span className="font-black text-xs pt-0.5 w-14 shrink-0 font-mono" style={{ color: t.color }}>{t.yr}</span>
                      <span className="text-gray-500 text-xs leading-relaxed">{t.ev}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          WHY READ
      ══════════════════════════════════════ */}
      <section className="py-16 sm:py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <span className="inline-block text-purple-600 text-xs font-bold uppercase tracking-widest bg-purple-50 border border-purple-200 px-3 py-1 rounded-full mb-3">Why Read?</span>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
              Pakistan's Greatest Literary Legacy
            </h2>
            <p className="text-amber-600 text-sm mt-2 font-semibold" dir="rtl" lang="ur"
              style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}>پاکستان کا عظیم ادبی ورثہ</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {[
              { icon: "🏆", title: "Pakistan's #1 Spy Series", desc: "Unanimously considered Pakistan's greatest and longest-running Urdu spy fiction series, beloved by millions.", bg: "#f0fdf4", border: "#86efac" },
              { icon: "🧠", title: "Brilliant Protagonist", desc: "Ali Imran — one of Urdu literature's most iconic characters, solving impossible missions with intelligence and humor.", bg: "#eff6ff", border: "#93c5fd" },
              { icon: "🌐", title: "International Scope", desc: "Missions across Israel, Africa, Europe and beyond — introducing readers to global geopolitics through fiction.", bg: "#ecfeff", border: "#67e8f9" },
              { icon: "📖", title: "Improves Urdu", desc: "Written in flowing, elegant Urdu — the series has helped countless readers grow their Urdu vocabulary.", bg: "#faf5ff", border: "#d8b4fe" },
              { icon: "❤️", title: "Pakistani Pride", desc: "Ali Imran represents Pakistani intelligence, values, and courage on the world stage.", bg: "#fdf2f8", border: "#f9a8d4" },
              { icon: "📱", title: "Available Digitally", desc: "All 269+ novels as free PDFs — read on any device, anytime. No registration, completely free.", bg: "#fffbeb", border: "#fcd34d" },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl p-5 sm:p-6 border-2 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                style={{ background: f.bg, borderColor: f.border }}>
                <div className="text-3xl sm:text-4xl mb-4">{f.icon}</div>
                <h3 className="font-black text-gray-800 text-sm mb-2">{f.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FAQ
      ══════════════════════════════════════ */}
      <section id="faq" className="py-16 sm:py-20 border-t border-gray-100" style={{ background: "#f9fafb" }} aria-labelledby="faq-h">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12">
            <span className="inline-block text-cyan-600 text-xs font-bold uppercase tracking-widest bg-cyan-50 border border-cyan-200 px-3 py-1 rounded-full mb-3">FAQ</span>
            <h2 id="faq-h" className="text-2xl sm:text-3xl font-black text-gray-900"
              style={{ fontFamily: "'Playfair Display', serif" }}>Frequently Asked Questions</h2>
            <p className="text-gray-400 text-sm mt-2" dir="rtl" lang="ur"
              style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}>اکثر پوچھے جانے والے سوالات</p>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <details key={i} className="group bg-white border-2 border-gray-100 rounded-2xl overflow-hidden hover:border-green-200 transition-colors">
                <summary className="flex items-center justify-between p-4 sm:p-5 cursor-pointer text-gray-800 font-bold text-sm hover:text-green-700 transition-colors list-none gap-4">
                  <span>{faq.q}</span>
                  <svg className="w-5 h-5 text-gray-400 shrink-0 group-open:rotate-180 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7"/>
                  </svg>
                </summary>
                <div className="px-4 sm:px-5 pb-5 text-gray-500 text-sm leading-relaxed border-t border-gray-100 pt-4">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          DISCLAIMER
      ══════════════════════════════════════ */}
      <div className="py-6 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs text-gray-400 leading-relaxed">
            <strong className="text-gray-500">Content Note:</strong> All Imran Series novels are property of their respective authors and publishers. PDF links are provided for educational and archival purposes only. This is a fan-made archive site dedicated to preserving classic Urdu literature.
          </p>
        </div>
      </div>

      {/* ══════════════════════════════════════
          FOOTER
      ══════════════════════════════════════ */}
      <footer className="border-t-4 border-green-400 pt-12 pb-8"
        style={{ background: "linear-gradient(160deg, #f0fdf4 0%, #eff6ff 60%, #faf5ff 100%)" }}
        aria-label="Site footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div className="sm:col-span-2">
              <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="focus:outline-none mb-4 block" aria-label="Go to top">
                <ImranLogo size={36} variant="full" />
              </button>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs mb-3">
                Pakistan's greatest spy novel series — all {novels.length}+ novels by Mazhar Kaleem MA, free to read and download.
              </p>
              <p className="text-green-700 text-sm mb-4 font-medium" dir="rtl" lang="ur"
                style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}>
                پاکستان کا عظیم جاسوسی ناول سلسلہ — تمام ناول مفت ڈاؤنلوڈ کریں
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["Urdu Novels", "Free PDF", "Spy Fiction", "جاسوسی"].map((t) => (
                  <span key={t} className="text-xs px-2 py-1 bg-white border border-gray-200 text-gray-500 rounded-full">{t}</span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-gray-700 text-xs font-black uppercase tracking-widest mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                {[["All Novels (269+)","novels"],["Sub-Series","series"],["About the Series","about"],["About Author","author"],["FAQ","faq"]].map(([l,id]) => (
                  <li key={id}><button onClick={() => scrollTo(id)} className="hover:text-green-600 transition-colors font-medium text-left">{l}</button></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-gray-700 text-xs font-black uppercase tracking-widest mb-4">Sub-Series</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                {[
                  ["Fareedi Series","#b45309"],["Israel Mission","#1d4ed8"],
                  ["Black Thunder","#4f46e5"],["Mystic Series","#9333ea"],["Water Power","#0891b2"],
                ].map(([name, color]) => (
                  <li key={name}>
                    <button onClick={() => { setActiveSeries(name + (name === "Israel Mission" ? "" : " Series").replace("Israel Mission Series","Israel Mission")); scrollTo("novels"); }}
                      className="font-medium transition-colors hover:underline text-left"
                      style={{ color: "inherit" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = color)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "")}>
                      {name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
            <p className="text-center sm:text-left max-w-lg">All novels are property of their respective authors. Links for educational and archival purposes only.</p>
            <div className="flex items-center gap-4">
              <span dir="rtl" lang="ur" style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}>عمران سیریز آرکائیو</span>
              <span>© {new Date().getFullYear()} Imran Series Archive</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
