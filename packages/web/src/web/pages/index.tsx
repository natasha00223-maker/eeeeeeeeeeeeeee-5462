import { useState, useMemo, useEffect, useRef } from "react";
import { novels, seriesList } from "../data/novels";
import { ImranLogo } from "../components/imran-logo";

const SERIES_COLORS: Record<string, string> = {
  "Fareedi Series": "#f59e0b",
  "Imran Fareedi Series": "#f59e0b",
  "Israel Mission": "#3b82f6",
  "Black Thunder Series": "#6366f1",
  "Mystic Series": "#a855f7",
  "Water Power Series": "#06b6d4",
  "Four Stars Series": "#f97316",
  "Muskhbar Series": "#ec4899",
  "The Maka Zonga": "#22c55e",
};

function NovelCard({ novel, index }: { novel: (typeof novels)[0]; index: number }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const seriesColor = novel.series ? SERIES_COLORS[novel.series] || "#22c55e" : "#22c55e";

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.4s ease ${(index % 12) * 0.04}s, transform 0.4s ease ${(index % 12) * 0.04}s`,
      }}
      className="group relative bg-[#16161e] border border-[#1e293b] rounded-xl p-4 hover:border-green-500/50 hover:bg-[#1a1a25] transition-all duration-300 cursor-pointer"
    >
      {/* Serial Number */}
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-mono text-slate-500 bg-[#0a0a0f] px-2 py-1 rounded-md">
          #{String(novel.id).padStart(4, "0")}
        </span>
        {novel.series && (
          <span
            className="text-xs px-2 py-1 rounded-md font-medium"
            style={{ backgroundColor: seriesColor + "20", color: seriesColor }}
          >
            {novel.series}
          </span>
        )}
      </div>

      {/* English Title */}
      <h3 className="text-sm font-semibold text-slate-100 mb-1 leading-snug group-hover:text-green-400 transition-colors duration-200 line-clamp-2">
        {novel.title}
      </h3>
      {/* Urdu Title */}
      {novel.urdu && (
        <p
          className="text-xs text-amber-400/70 mb-3 line-clamp-1 leading-relaxed"
          dir="rtl"
          lang="ur"
          style={{ fontFamily: "'Noto Nastaliq Urdu', 'Jameel Noori Nastaleeq', serif" }}
        >
          {novel.urdu}
        </p>
      )}

      {/* Download Button */}
      <a
        href={novel.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        aria-label={`Download ${novel.title} PDF`}
        className="flex items-center justify-center gap-2 w-full py-2 px-3 bg-green-500/10 hover:bg-green-500 border border-green-500/30 hover:border-green-500 text-green-400 hover:text-white rounded-lg text-xs font-semibold transition-all duration-200"
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        مفت ڈاؤنلوڈ PDF
      </a>
    </div>
  );
}

function StatCard({ value, label, urdu }: { value: string; label: string; urdu?: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-green-400 font-mono">{value}</div>
      <div className="text-slate-300 text-sm mt-1 font-medium">{label}</div>
      {urdu && (
        <div
          className="text-xs text-slate-500 mt-0.5"
          dir="rtl"
          lang="ur"
          style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
        >
          {urdu}
        </div>
      )}
    </div>
  );
}

const FAQs = [
  {
    q: "What is Imran Series? (عمران سیریز کیا ہے؟)",
    a: "Imran Series is Pakistan's most famous Urdu spy fiction novel series written by Mazhar Kaleem MA. It features Ali Imran — a genius secret agent working for Pakistani intelligence — and spans 269+ thrilling novels across decades. عمران سیریز پاکستان کا مشہور ترین اردو جاسوسی ناول سلسلہ ہے جو مظہر کلیم ایم اے نے لکھا۔",
  },
  {
    q: "Who wrote Imran Series? (عمران سیریز کس نے لکھی؟)",
    a: "Imran Series was originally created by the legendary Ibn-e-Safi (ابن صفی). After his passing, Mazhar Kaleem MA (مظہر کلیم ایم اے) took over and wrote the vast majority of the 269+ novels, turning it into the biggest Urdu novel series in history.",
  },
  {
    q: "How many Imran Series novels are there? (کتنے ناول ہیں؟)",
    a: "There are 269+ novels in the complete Imran Series collection. This includes main-series novels plus sub-series: Fareedi Series (فریدی سیریز), Israel Mission (اسرائیل مشن), Black Thunder Series (بلیک تھنڈر سیریز), Mystic Series (مسٹک سیریز), Water Power Series (واٹر پاور سیریز), Four Stars Series, and Muskhbar Series (مخبر سیریز).",
  },
  {
    q: "Where can I download Imran Series PDF free? (مفت ڈاؤنلوڈ کہاں سے کریں؟)",
    a: "You can download all Imran Series novels for free right here on imranseries.com. Every novel card has a 'مفت ڈاؤنلوڈ PDF' button. Files are hosted on MediaFire for fast, reliable access.",
  },
  {
    q: "Who is Ali Imran? (علی عمران کون ہے؟)",
    a: "Ali Imran is the fictional protagonist of Imran Series — Pakistan's top secret intelligence agent. He is a genius with extraordinary wit, martial arts skills, and an ability to go undercover in any situation. Despite his serious missions, he is also known for his humorous personality. علی عمران پاکستانی خفیہ ایجنسی کا سب سے اہم جاسوس کردار ہے۔",
  },
  {
    q: "What is Fareedi Series? (فریدی سیریز کیا ہے؟)",
    a: "Fareedi Series is a sub-series within Imran Series where Ali Imran teams up with Inspector Fareedi — a legendary detective character also created by Ibn-e-Safi. Together they solve complex criminal and spy cases. The Fareedi Series novels are among the most beloved in the collection.",
  },
  {
    q: "What is Israel Mission in Imran Series? (اسرائیل مشن کیا ہے؟)",
    a: "Israel Mission is a special sub-series within Imran Series focusing on Ali Imran's operations against Israeli intelligence (Mossad) and related international espionage plots. These novels are particularly popular for their international settings and geopolitical intrigue.",
  },
  {
    q: "Can I read Imran Series online? (آن لائن پڑھ سکتے ہیں؟)",
    a: "Yes — all novels are available as PDF downloads which you can read on any device. Simply click Download PDF on any novel card and open the file in your preferred PDF reader or app. All files are free, no registration required.",
  },
];

export default function Index() {
  const [search, setSearch] = useState("");
  const [activeSeries, setActiveSeries] = useState("All");
  const [page, setPage] = useState(1);
  const PER_PAGE = 48;

  const filtered = useMemo(() => {
    return novels.filter((n) => {
      const q = search.toLowerCase();
      const matchSearch =
        n.title.toLowerCase().includes(q) ||
        (n.urdu && n.urdu.includes(search));
      const matchSeries = activeSeries === "All" || n.series === activeSeries;
      return matchSearch && matchSeries;
    });
  }, [search, activeSeries]);

  const paginated = useMemo(() => {
    return filtered.slice(0, page * PER_PAGE);
  }, [filtered, page]);

  const hasMore = paginated.length < filtered.length;

  useEffect(() => { setPage(1); }, [search, activeSeries]);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-slate-100" style={{ fontFamily: "'Poppins', sans-serif" }}>

      {/* ── HEADER / HERO ── */}
      <header className="relative overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, #16a34a22 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 100%, #0f172a 0%, #0a0a0f 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#22c55e 1px, transparent 1px), linear-gradient(90deg, #22c55e 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">
          {/* ── NAV ── */}
          <nav
            className="flex items-center justify-between mb-16 px-5 py-3.5 rounded-2xl"
            style={{
              background: "rgba(10,10,15,0.7)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(34,197,94,0.18)",
              boxShadow: "0 0 30px rgba(34,197,94,0.07)",
            }}
            aria-label="Main navigation"
          >
            <ImranLogo size={38} variant="full" />
            <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
              <a href="#novels" className="hover:text-green-400 transition-colors font-medium">Novels</a>
              <a href="#series" className="hover:text-green-400 transition-colors font-medium">Sub-Series</a>
              <a href="#about" className="hover:text-green-400 transition-colors font-medium">About</a>
              <a href="#faq" className="hover:text-green-400 transition-colors font-medium">FAQ</a>
              <a
                href="#novels"
                className="ml-2 px-4 py-1.5 bg-green-500/10 hover:bg-green-500 border border-green-500/30 hover:border-green-500 text-green-400 hover:text-white rounded-lg text-xs font-bold transition-all duration-200"
              >
                Browse All 269+
              </a>
            </div>
          </nav>

          {/* ── HERO CONTENT ── */}
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              Pakistan's #1 Urdu Spy Novel Series
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Imran Series
              <span className="block text-green-400">Complete Collection</span>
            </h1>
            <p
              className="text-xl text-amber-400/80 mb-4 font-medium"
              dir="rtl"
              lang="ur"
              style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
            >
              عمران سیریز — مظہر کلیم ایم اے
            </p>
            <p className="text-lg text-slate-300 mb-3 max-w-2xl">
              By <strong className="text-white">Mazhar Kaleem MA</strong> — Pakistan's legendary Urdu spy fiction series featuring Agent <strong className="text-green-400">Ali Imran</strong>. All{" "}
              <strong className="text-green-400">{novels.length}+</strong> novels available for <strong className="text-white">free PDF download</strong>.
            </p>
            <p className="text-sm text-slate-500 mb-10 max-w-2xl">
              Free PDF downloads · No registration · All sub-series included · Fareedi Series · Israel Mission · Black Thunder · Mystic Series & more
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#novels"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-green-500/25"
              >
                Browse All Novels
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 border border-slate-700 hover:border-green-500/50 text-slate-300 hover:text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200"
              >
                About the Series
              </a>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="relative border-t border-[#1e293b] bg-[#111118]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <StatCard value="269+" label="Total Novels" urdu="کل ناول" />
              <StatCard value="10+" label="Sub-Series" urdu="سب سیریز" />
              <StatCard value="100%" label="Free Downloads" urdu="بالکل مفت" />
              <StatCard value="30+ Yrs" label="Legacy" urdu="ورثہ" />
            </div>
          </div>
        </div>
      </header>

      {/* ── ABOUT ALI IMRAN ── */}
      <section id="about" className="py-20 border-b border-[#1e293b]" aria-labelledby="about-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-green-400 text-xs font-bold uppercase tracking-widest">About the Series</span>
              <h2
                id="about-heading"
                className="text-3xl md:text-4xl font-bold text-white mt-3 mb-5"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Who is Ali Imran?
              </h2>
              <p className="text-slate-400 leading-relaxed mb-4">
                <strong className="text-slate-200">Imran Series</strong> (عمران سیریز) is a famous Urdu spy fiction novel series written by <strong className="text-slate-200">Mazhar Kaleem MA</strong> (مظہر کلیم ایم اے). The series features the adventures of <strong className="text-green-400">Ali Imran</strong> (علی عمران), Pakistan's top secret agent — a genius with unmatched wit, martial arts mastery, and a brilliant disguise ability who works for the Pakistani intelligence agency known as <em>X-2</em>.
              </p>
              <p className="text-slate-400 leading-relaxed mb-4">
                Originally created by the legendary <strong className="text-slate-200">Ibn-e-Safi</strong> (ابن صفی) in the 1950s–60s, and later continued by Mazhar Kaleem MA, the series has captivated <strong className="text-white">millions of readers</strong> across Pakistan and the Urdu-speaking world for over 30 years.
              </p>
              <p className="text-slate-400 leading-relaxed mb-4">
                The series spans multiple sub-series including <strong className="text-amber-400">Fareedi Series</strong> (فریدی سیریز), <strong className="text-blue-400">Israel Mission</strong> (اسرائیل مشن), <strong className="text-indigo-400">Black Thunder Series</strong> (بلیک تھنڈر سیریز), <strong className="text-purple-400">Mystic Series</strong> (مسٹک سیریز), <strong className="text-cyan-400">Water Power Series</strong> (واٹر پاور سیریز), and more.
              </p>
              <p className="text-slate-400 leading-relaxed">
                What makes Imran Series unique is its blend of <strong className="text-white">high-octane spy action</strong>, <strong className="text-white">international intrigue</strong>, <strong className="text-white">comedy</strong>, and <strong className="text-white">patriotism</strong> — all written in elegant, accessible Urdu that has educated and entertained generations of Pakistani readers.
              </p>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: "🕵️", title: "Pakistan's Top Agent", desc: "Ali Imran — genius spy, martial artist, master of disguise working for X-2 intelligence" },
                  { icon: "🌍", title: "Global Missions", desc: "Adventures spanning Israel, Africa, Russia, Europe and across the world" },
                  { icon: "📚", title: "269+ Novels", desc: "One of the longest-running and most beloved Urdu novel series in history" },
                  { icon: "🆓", title: "100% Free", desc: "All novels available as free PDF downloads — no account, no payment" },
                ].map((item) => (
                  <div key={item.title} className="bg-[#16161e] border border-[#1e293b] rounded-xl p-5 hover:border-green-500/20 transition-colors">
                    <div className="text-2xl mb-3">{item.icon}</div>
                    <div className="text-sm font-semibold text-white mb-1">{item.title}</div>
                    <div className="text-xs text-slate-500 leading-relaxed">{item.desc}</div>
                  </div>
                ))}
              </div>

              {/* Urdu description box */}
              <div
                className="bg-[#16161e] border border-amber-500/20 rounded-xl p-5"
                dir="rtl"
                lang="ur"
                style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
              >
                <p className="text-slate-300 leading-loose text-sm mb-2">
                  عمران سیریز مظہر کلیم ایم اے کی لکھی ہوئی پاکستان کی مشہور ترین جاسوسی ناول سیریز ہے۔ اس سیریز کا مرکزی کردار علی عمران ہے جو پاکستانی خفیہ ایجنسی X-2 کا ذہین اور بہادر جاسوس ہے۔
                </p>
                <p className="text-slate-400 leading-loose text-xs">
                  یہ ناول سیریز ابن صفی نے شروع کی تھی اور بعد میں مظہر کلیم ایم اے نے اسے جاری رکھا۔ اس سیریز میں 269 سے زائد ناول شامل ہیں جن میں فریدی سیریز، اسرائیل مشن، بلیک تھنڈر سیریز اور دیگر سب سیریز شامل ہیں۔
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SUB SERIES ── */}
      <section id="series" className="py-16 border-b border-[#1e293b] bg-[#111118]" aria-labelledby="series-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-green-400 text-xs font-bold uppercase tracking-widest">Sub-Series</span>
            <h2
              id="series-heading"
              className="text-2xl md:text-3xl font-bold text-white mt-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Explore Imran Series by Sub-Series
            </h2>
            <p className="text-slate-500 text-sm mt-2">Click any series to filter novels below</p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {seriesList.slice(1).map((s) => {
              const color = SERIES_COLORS[s] || "#22c55e";
              const count = novels.filter((n) => n.series === s).length;
              return (
                <button
                  key={s}
                  onClick={() => {
                    setActiveSeries(s);
                    document.getElementById("novels")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200 hover:scale-105"
                  style={{
                    borderColor: color + "40",
                    backgroundColor: color + "10",
                    color: color,
                  }}
                  aria-label={`Filter by ${s}`}
                >
                  {s}
                  <span
                    className="text-xs px-1.5 py-0.5 rounded-full font-bold"
                    style={{ backgroundColor: color + "20" }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Series descriptions */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
            {[
              {
                name: "Fareedi Series",
                urdu: "فریدی سیریز",
                color: "#f59e0b",
                desc: "Ali Imran teams with legendary detective Inspector Fareedi. High-stakes criminal and spy investigations.",
              },
              {
                name: "Israel Mission",
                urdu: "اسرائیل مشن",
                color: "#3b82f6",
                desc: "Ali Imran vs Israeli intelligence (Mossad). International espionage, geopolitics, and high-risk missions.",
              },
              {
                name: "Black Thunder Series",
                urdu: "بلیک تھنڈر سیریز",
                color: "#6366f1",
                desc: "Dark ops, covert missions, and powerful enemies. The most intense sub-series in the Imran collection.",
              },
              {
                name: "Mystic Series",
                urdu: "مسٹک سیریز",
                color: "#a855f7",
                desc: "Supernatural elements meet spy action. Mysterious cases that test even Ali Imran's extraordinary abilities.",
              },
              {
                name: "Water Power Series",
                urdu: "واٹر پاور سیریز",
                color: "#06b6d4",
                desc: "Underwater threats, naval operations, and oceanic conspiracies in this unique sub-series.",
              },
              {
                name: "Four Stars Series",
                urdu: "فور اسٹارز سیریز",
                color: "#f97316",
                desc: "Team missions involving four elite agents working alongside Ali Imran on complex cases.",
              },
            ].map((s) => (
              <button
                key={s.name}
                onClick={() => {
                  setActiveSeries(s.name);
                  document.getElementById("novels")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left bg-[#16161e] rounded-xl p-5 border transition-all duration-200 hover:scale-[1.02]"
                style={{ borderColor: s.color + "30" }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm" style={{ color: s.color }}>{s.name}</span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-semibold"
                    style={{ backgroundColor: s.color + "20", color: s.color }}
                  >
                    {novels.filter((n) => n.series === s.name).length} novels
                  </span>
                </div>
                <p
                  className="text-xs mb-2"
                  dir="rtl"
                  lang="ur"
                  style={{ fontFamily: "'Noto Nastaliq Urdu', serif", color: s.color + "99" }}
                >
                  {s.urdu}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── NOVELS GRID ── */}
      <section id="novels" className="py-16" aria-labelledby="novels-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <span className="text-green-400 text-xs font-bold uppercase tracking-widest">Complete Library</span>
              <h2
                id="novels-heading"
                className="text-2xl md:text-3xl font-bold text-white mt-1"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                All Imran Series Novels — مکمل فہرست
              </h2>
              <p className="text-slate-500 text-sm mt-1">
                Showing {paginated.length} of {filtered.length} novels
                {activeSeries !== "All" && <span className="text-green-400"> in {activeSeries}</span>}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 min-w-0 md:w-auto w-full">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="search"
                  placeholder="Search English or Urdu..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Search Imran Series novels"
                  className="pl-9 pr-4 py-2.5 bg-[#16161e] border border-[#1e293b] focus:border-green-500/50 text-slate-100 placeholder-slate-600 rounded-xl text-sm outline-none transition-colors duration-200 w-full sm:w-72"
                />
              </div>
              <select
                value={activeSeries}
                onChange={(e) => setActiveSeries(e.target.value)}
                aria-label="Filter by sub-series"
                className="px-4 py-2.5 bg-[#16161e] border border-[#1e293b] focus:border-green-500/50 text-slate-300 rounded-xl text-sm outline-none transition-colors duration-200"
              >
                {seriesList.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          {activeSeries !== "All" && (
            <div className="mb-6 flex items-center gap-2">
              <span className="text-slate-500 text-sm">Filtered by:</span>
              <span
                className="flex items-center gap-1.5 text-sm px-3 py-1 rounded-full"
                style={{
                  backgroundColor: (SERIES_COLORS[activeSeries] || "#22c55e") + "20",
                  color: SERIES_COLORS[activeSeries] || "#22c55e",
                }}
              >
                {activeSeries}
                <button onClick={() => setActiveSeries("All")} aria-label="Clear filter" className="hover:opacity-70">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-slate-500">
              <svg className="w-12 h-12 mx-auto mb-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-lg">No novels found for "{search}"</p>
              <button onClick={() => { setSearch(""); setActiveSeries("All"); }} className="mt-3 text-green-400 hover:underline text-sm">
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                {paginated.map((novel, i) => (
                  <NovelCard key={novel.id} novel={novel} index={i} />
                ))}
              </div>

              {hasMore && (
                <div className="text-center mt-10">
                  <button
                    onClick={() => setPage((p) => p + 1)}
                    className="inline-flex items-center gap-2 bg-[#16161e] hover:bg-[#1e1e2e] border border-[#1e293b] hover:border-green-500/30 text-slate-300 hover:text-white font-semibold px-8 py-3 rounded-xl transition-all duration-200"
                  >
                    Load More Novels
                    <span className="text-green-400 text-sm">({filtered.length - paginated.length} remaining)</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ── ABOUT AUTHOR ── */}
      <section id="author" className="py-20 border-t border-[#1e293b] bg-[#111118]" aria-labelledby="author-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-green-400 text-xs font-bold uppercase tracking-widest">The Author</span>
              <h2
                id="author-heading"
                className="text-3xl md:text-4xl font-bold text-white mt-3 mb-5"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Mazhar Kaleem MA
                <span
                  className="block text-lg font-normal text-amber-400/80 mt-1"
                  dir="rtl"
                  lang="ur"
                  style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
                >
                  مظہر کلیم ایم اے
                </span>
              </h2>
              <p className="text-slate-400 leading-relaxed mb-4">
                <strong className="text-slate-200">Mazhar Kaleem MA</strong> is a renowned Pakistani Urdu novelist who took over the Imran Series from its original creator <strong className="text-slate-200">Ibn-e-Safi</strong> and elevated it to legendary status. His prolific writing brought complex international plots, memorable characters, and thrilling action sequences that captivated generations of readers.
              </p>
              <p className="text-slate-400 leading-relaxed mb-4">
                His Imran Series novels are widely regarded as some of the finest examples of <strong className="text-white">Urdu spy fiction</strong>, combining intricate plots, humor, patriotism, and suspense into a uniquely Pakistani literary tradition. The series has introduced countless Pakistanis to the joy of reading Urdu literature.
              </p>
              <p className="text-slate-400 leading-relaxed mb-6">
                Mazhar Kaleem's writing style is distinctive — accessible yet intelligent, fast-paced yet full of depth. He masterfully balances <strong className="text-white">international espionage</strong> with authentic Pakistani culture, making Ali Imran a hero that resonates deeply with readers of all ages.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Urdu Spy Fiction", "Pakistani Literature", "Action & Thriller", "Classic Novels", "جاسوسی ادب", "اردو ناول"].map((tag) => (
                  <span key={tag} className="text-xs px-3 py-1.5 bg-[#16161e] border border-[#1e293b] text-slate-400 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div>
              {/* Ibn-e-Safi section */}
              <div className="bg-[#16161e] border border-[#1e293b] rounded-2xl p-6 mb-4">
                <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">Original Creator</span>
                <h3 className="text-xl font-bold text-white mt-2 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Ibn-e-Safi — ابن صفی
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-3">
                  <strong className="text-slate-200">Ibn-e-Safi</strong> (ابن صفی) was the original creator of both the <em>Imran Series</em> and the <em>Jasoosi Dunya</em> series. Born in 1928 in Allahabad (British India), he is considered the father of Urdu spy fiction. His creative genius established the Imran Series in the 1950s before Mazhar Kaleem MA continued his legacy.
                </p>
                <p
                  className="text-slate-500 text-xs leading-loose"
                  dir="rtl"
                  lang="ur"
                  style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
                >
                  ابن صفی اردو جاسوسی ادب کے بانی تھے۔ انہوں نے 1950 کی دہائی میں عمران سیریز اور جاسوسی دنیا کی بنیاد رکھی۔
                </p>
              </div>

              {/* Timeline */}
              <div className="bg-[#16161e] border border-[#1e293b] rounded-2xl p-6">
                <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-widest">Series Timeline</h3>
                <div className="space-y-3">
                  {[
                    { year: "1950s", event: "Ibn-e-Safi creates Imran Series in Allahabad, India" },
                    { year: "1960s", event: "Series moves to Pakistan after Partition; massive popularity" },
                    { year: "1980s", event: "Mazhar Kaleem MA takes over and expands the universe" },
                    { year: "1990s", event: "Sub-series launch: Fareedi, Israel Mission, Black Thunder" },
                    { year: "2000s+", event: "269+ novels complete; digital PDFs made available" },
                  ].map((item) => (
                    <div key={item.year} className="flex gap-3 items-start">
                      <span className="text-green-400 font-mono text-xs font-bold pt-0.5 w-12 shrink-0">{item.year}</span>
                      <span className="text-slate-400 text-xs leading-relaxed">{item.event}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY THIS SERIES ── */}
      <section className="py-20 border-t border-[#1e293b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-green-400 text-xs font-bold uppercase tracking-widest">Why Read Imran Series?</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              Pakistan's Greatest Literary Legacy
            </h2>
            <p
              className="text-amber-400/70 text-sm mt-2"
              dir="rtl"
              lang="ur"
              style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
            >
              پاکستان کا عظیم ادبی ورثہ
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "🏆",
                title: "Pakistan's #1 Spy Series",
                desc: "Imran Series is unanimously considered Pakistan's greatest and longest-running Urdu spy fiction series, beloved by millions across generations.",
              },
              {
                icon: "🧠",
                title: "Brilliant Protagonist",
                desc: "Ali Imran is one of Urdu literature's most iconic characters — a genius who solves impossible missions with intelligence, humor, and courage.",
              },
              {
                icon: "🌐",
                title: "International Scope",
                desc: "Missions across Israel, Africa, Europe, and beyond — Imran Series introduced Pakistani readers to global geopolitics through thrilling fiction.",
              },
              {
                icon: "📖",
                title: "Improves Urdu",
                desc: "Written in flowing, elegant Urdu, the series has helped countless readers improve their Urdu vocabulary and appreciation for literature.",
              },
              {
                icon: "❤️",
                title: "Pakistani Pride",
                desc: "Ali Imran represents Pakistani intelligence, values, and courage on the global stage — a source of pride for every Pakistani reader.",
              },
              {
                icon: "📱",
                title: "Available Digitally",
                desc: "All 269+ novels are available as free PDF downloads — read on phone, tablet, or computer anytime, anywhere, completely free.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[#16161e] border border-[#1e293b] rounded-xl p-6 hover:border-green-500/20 transition-colors"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-white font-bold mb-2 text-sm">{item.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-20 border-t border-[#1e293b] bg-[#111118]" aria-labelledby="faq-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-green-400 text-xs font-bold uppercase tracking-widest">FAQ</span>
            <h2
              id="faq-heading"
              className="text-2xl md:text-3xl font-bold text-white mt-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Frequently Asked Questions
            </h2>
            <p
              className="text-slate-500 text-sm mt-2"
              dir="rtl"
              lang="ur"
              style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
            >
              اکثر پوچھے جانے والے سوالات
            </p>
          </div>
          <div className="space-y-3">
            {FAQs.map((faq, i) => (
              <details
                key={i}
                className="group bg-[#16161e] border border-[#1e293b] rounded-xl overflow-hidden"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer text-slate-100 font-semibold hover:text-green-400 transition-colors list-none text-sm">
                  {faq.q}
                  <svg className="w-5 h-5 text-slate-500 group-open:rotate-180 transition-transform duration-200 flex-shrink-0 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5 text-slate-400 text-sm leading-relaxed border-t border-[#1e293b] pt-4">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── DISCLAIMER / CONTENT NOTE (AdSense compliance) ── */}
      <section className="py-10 border-t border-[#1e293b]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong className="text-slate-500">Content Note:</strong> All Imran Series novels listed on this website are property of their respective authors and publishers. PDF links are provided for educational and archival purposes only. This is a fan-made archive site dedicated to preserving and promoting classic Urdu literature.
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="bg-[#0a0a0f] pt-14 pb-8"
        style={{ borderTop: "1px solid rgba(34,197,94,0.2)", boxShadow: "0 -1px 30px rgba(34,197,94,0.05)" }}
        aria-label="Site footer"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <ImranLogo size={38} variant="full" className="mb-4" />
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs mb-2">
                Pakistan's greatest spy novel series — all 269+ novels by Mazhar Kaleem MA, free to read and download.
              </p>
              <p
                className="text-green-500/70 text-sm mb-4 leading-loose"
                dir="rtl"
                lang="ur"
                style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
              >
                پاکستان کا عظیم جاسوسی ناول سلسلہ — تمام ناول مفت ڈاؤنلوڈ کریں
              </p>
              <div className="flex gap-2 flex-wrap">
                {["Urdu Novels", "Free PDF", "Spy Fiction", "جاسوسی"].map((tag) => (
                  <span key={tag} className="text-xs px-2 py-1 bg-[#16161e] border border-[#1e293b] text-slate-500 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-sm text-slate-500">
                <li><a href="#novels" className="hover:text-green-400 transition-colors">All Novels (269+)</a></li>
                <li><a href="#series" className="hover:text-green-400 transition-colors">Sub-Series</a></li>
                <li><a href="#about" className="hover:text-green-400 transition-colors">About the Series</a></li>
                <li><a href="#author" className="hover:text-green-400 transition-colors">About Mazhar Kaleem</a></li>
                <li><a href="#faq" className="hover:text-green-400 transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* Sub-Series */}
            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">Sub-Series</h4>
              <ul className="space-y-2.5 text-sm text-slate-500">
                <li><a href="#series" className="hover:text-amber-400 transition-colors">Fareedi Series — فریدی</a></li>
                <li><a href="#series" className="hover:text-blue-400 transition-colors">Israel Mission — اسرائیل</a></li>
                <li><a href="#series" className="hover:text-indigo-400 transition-colors">Black Thunder — بلیک تھنڈر</a></li>
                <li><a href="#series" className="hover:text-purple-400 transition-colors">Mystic Series — مسٹک</a></li>
                <li><a href="#series" className="hover:text-cyan-400 transition-colors">Water Power — واٹر پاور</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#1e293b] pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-600 text-center md:text-left max-w-lg">
              All novels are property of their respective authors. Links provided for educational and archival purposes only.
            </p>
            <div className="flex items-center gap-4">
              <p
                className="text-xs text-slate-700"
                dir="rtl"
                lang="ur"
                style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
              >
                عمران سیریز آرکائیو
              </p>
              <p className="text-xs text-slate-700">
                © {new Date().getFullYear()} Imran Series Archive
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
