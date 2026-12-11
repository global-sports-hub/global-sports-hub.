import { useMemo, useState } from "react";
import { Search, Menu, Trophy, Clock3, ArrowUpRight, ChevronRight, Radio, Mail } from "lucide-react";
import { articles, sports } from "./data";

function App() {
  const [activeSport, setActiveSport] = useState("All");
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const filtered = useMemo(() => articles.filter((article) => {
    const matchesSport = activeSport === "All" || article.category.toLowerCase() === activeSport.toLowerCase();
    const matchesSearch = `${article.title} ${article.summary} ${article.category}`.toLowerCase().includes(search.toLowerCase());
    return matchesSport && matchesSearch;
  }), [activeSport, search]);

  const featured = articles[0];

  return (
    <div className="min-h-screen bg-ink text-white">
      <div className="bg-accent px-4 py-2 text-center text-xs font-black uppercase tracking-[.18em] text-ink">
        Every sport. Every story. One destination.
      </div>
      <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-ink"><Trophy size={22}/></span>
            <span className="leading-tight"><strong className="block text-lg font-black tracking-tight">GLOBAL<span className="text-accent">SPORTS</span></strong><small className="text-[10px] font-bold tracking-[.28em] text-slate-400">HUB</small></span>
          </a>
          <nav className="hidden items-center gap-6 lg:flex">
            {["Home", "News", "Live Scores", "Fixtures", "Teams"].map(item => <a key={item} href="#news" className="text-sm font-semibold text-slate-300 transition hover:text-accent">{item}</a>)}
          </nav>
          <div className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 md:flex">
            <Search size={16} className="text-slate-400"/>
            <input aria-label="Search sports stories" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search stories..." className="w-36 bg-transparent text-sm outline-none placeholder:text-slate-500"/>
          </div>
          <button className="rounded-lg border border-white/15 p-2 lg:hidden" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu"><Menu/></button>
        </div>
        {mobileMenu && <nav className="grid gap-3 border-t border-white/10 px-5 py-4 lg:hidden">{["Home", "News", "Live Scores", "Fixtures", "Teams"].map(item => <a key={item} href="#news" onClick={() => setMobileMenu(false)}>{item}</a>)}</nav>}
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-16 pt-7 lg:px-8">
        <div className="mb-7 flex items-center gap-3 overflow-x-auto border-b border-white/10 pb-4">
          <span className="shrink-0 text-xs font-black uppercase tracking-widest text-accent">Explore</span>
          {sports.map(sport => <button key={sport} onClick={() => setActiveSport(sport === "More sports" ? "All" : sport)} className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${activeSport.toLowerCase() === sport.toLowerCase() ? "bg-accent text-ink" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}>{sport}</button>)}
        </div>

        <section className="grid gap-5 lg:grid-cols-[1.65fr_1fr]">
          <article className="group relative min-h-[390px] overflow-hidden rounded-2xl border border-white/10 bg-panel">
            <img src={featured.image} alt="Cricket match" className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-700 group-hover:scale-105"/>
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent"/>
            <div className="absolute bottom-0 max-w-3xl p-6 md:p-9">
              <span className="mb-4 inline-flex rounded-full bg-accent px-3 py-1 text-[10px] font-black tracking-widest text-ink">EDITOR'S PICK</span>
              <p className="mb-3 text-xs font-black tracking-[.2em] text-accent">{featured.category} · {featured.time}</p>
              <h1 className="max-w-2xl text-3xl font-black leading-tight md:text-5xl">{featured.title}</h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">{featured.summary}</p>
              <a href="#news" className="mt-6 inline-flex items-center gap-2 text-sm font-black text-accent">Explore the story <ArrowUpRight size={17}/></a>
            </div>
          </article>
          <aside className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-2xl border border-white/10 bg-panel p-5">
              <div className="mb-4 flex items-center justify-between"><h2 className="font-black">Match Centre</h2><span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-slate-400"><Radio size={13}/> Data preview</span></div>
              <div className="rounded-xl bg-white/5 p-4">
                <div className="mb-3 flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400"><span>Sample fixture</span><span>Not live</span></div>
                <div className="flex items-center justify-between"><div className="text-center"><div className="text-2xl">🇮🇳</div><b className="text-sm">India</b></div><span className="text-xl font-black text-slate-500">VS</span><div className="text-center"><div className="text-2xl">🇦🇺</div><b className="text-sm">Australia</b></div></div>
                <p className="mt-3 text-center text-xs text-slate-500">Connect a licensed sports data API to show real fixtures and scores.</p>
              </div>
              <a href="#fixtures" className="mt-4 flex items-center justify-between text-sm font-bold text-accent">View match centre <ChevronRight size={16}/></a>
            </div>
            <div className="rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/15 to-panel p-5">
              <p className="text-xs font-black uppercase tracking-[.2em] text-accent">The daily brief</p>
              <h2 className="mt-2 text-2xl font-black">Stay ahead of the game.</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">A future newsletter signup area for your latest original sports coverage.</p>
              <a href="#newsletter" className="mt-4 inline-flex items-center gap-2 text-sm font-black text-accent">Get updates <Mail size={16}/></a>
            </div>
          </aside>
        </section>

        <section id="fixtures" className="mt-12">
          <div className="mb-5 flex items-end justify-between"><div><p className="text-xs font-black uppercase tracking-[.2em] text-accent">On the calendar</p><h2 className="mt-1 text-2xl font-black md:text-3xl">Upcoming fixtures</h2></div><span className="text-xs text-slate-500">Sample layout · connect data provider</span></div>
          <div className="grid gap-3 md:grid-cols-3">
            {[["CRICKET","International match","Fixture data unavailable"],["FOOTBALL","League match","Fixture data unavailable"],["TENNIS","Tour event","Fixture data unavailable"]].map(([sport, title, status]) => <div key={sport} className="rounded-xl border border-white/10 bg-panel p-4"><div className="flex items-center justify-between text-[10px] font-black tracking-widest text-accent"><span>{sport}</span><Clock3 size={14}/></div><h3 className="mt-3 font-bold">{title}</h3><p className="mt-1 text-xs text-slate-500">{status}</p></div>)}
          </div>
        </section>

        <section id="news" className="mt-14">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-black uppercase tracking-[.2em] text-accent">The latest</p><h2 className="mt-1 text-2xl font-black md:text-3xl">Sports stories</h2></div><div className="flex gap-2">{["All","Cricket","Football","Tennis"].map(s => <button key={s} onClick={() => setActiveSport(s)} className={`rounded-full px-3 py-2 text-xs font-bold ${activeSport === s ? "bg-accent text-ink" : "bg-white/5 text-slate-300"}`}>{s}</button>)}</div></div>
          {filtered.length === 0 ? <p className="rounded-xl border border-white/10 p-8 text-center text-slate-400">No demo stories match this search. Try another sport or keyword.</p> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(article => <article key={article.id} className="overflow-hidden rounded-xl border border-white/10 bg-panel transition hover:-translate-y-1 hover:border-accent/40"><img src={article.image} alt="" className="h-48 w-full object-cover"/><div className="p-5"><div className="flex items-center justify-between text-[10px] font-black tracking-widest text-accent"><span>{article.category}</span><span className="text-slate-500">{article.time}</span></div><h3 className="mt-3 text-lg font-black leading-snug">{article.title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{article.summary}</p><a href="#newsletter" className="mt-4 inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-accent">Read more <ArrowUpRight size={14}/></a></div></article>)}</div>}
        </section>

        <section id="newsletter" className="mt-14 rounded-2xl border border-white/10 bg-panel p-7 text-center md:p-10">
          <p className="text-xs font-black uppercase tracking-[.2em] text-accent">Never miss a moment</p>
          <h2 className="mt-2 text-2xl font-black md:text-3xl">Your world of sport, in one place.</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400">Newsletter subscription will be enabled after connecting a mailing service and database.</p>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#050c16]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-4 py-8 text-sm text-slate-500 md:flex-row md:px-8"><div><b className="text-white">GLOBAL<span className="text-accent">SPORTS</span> HUB</b><p className="mt-1 text-xs">Independent sports coverage for a global audience.</p></div><div className="flex flex-wrap gap-5"><a href="#news" className="hover:text-white">About</a><a href="#news" className="hover:text-white">Contact</a><a href="#news" className="hover:text-white">Privacy</a><a href="#news" className="hover:text-white">Disclaimer</a></div><p className="text-xs">© {new Date().getFullYear()} Global Sports Hub. Demo starter.</p></div>
      </footer>
    </div>
  );
}

export default App;