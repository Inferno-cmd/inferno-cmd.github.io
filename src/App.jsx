import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { icons } from "./icons";

const works = [
  { id: "midline", name: "Agricultural Midline Evaluation", description: "Supported household surveys covering farming practices, orchard management, dairy production and agricultural service providers.", tags: ["ODK", "Field Research", "Data Collection"] },
  { id: "aqua", name: "Youth In Aquaculture", description: "Provided economic and business coaching to young women entrepreneurs across Kakamega, Kisumu, Homa Bay, Siaya and Busia.", tags: ["GESI", "Mentorship", "Business Coaching"] },
  { id: "yisa", name: "Data Management", description: "Managed partner and participant records across counties, supporting accurate donor reporting, communication and program monitoring.", tags: ["Clappia", "Google Drive", "Reporting"] },
];

// Each photo belongs to one work. Put the image in public/gallery/<file>; until it exists a placeholder shows.
const gallery = [
  { work: "aqua", file: "aquaculture-1.jpg", ratio: "1400/1050", caption: "" },
  { work: "aqua", file: "aquaculture-2.jpg", ratio: "780/1040", caption: "" },
  { work: "aqua", file: "aquaculture-3.jpg", ratio: "1400/1066", caption: "" },
  { work: "aqua", file: "aquaculture-4.jpg", ratio: "720/1280", caption: "" },
  { work: "aqua", file: "aquaculture-5.jpg", ratio: "960/1280", caption: "" },
  { work: "aqua", file: "aquaculture-6.jpg", ratio: "1280/853", caption: "" },
  { work: "aqua", file: "aquaculture-7.jpg", ratio: "1280/719", caption: "" },
  { work: "aqua", file: "aquaculture-8.jpg", ratio: "1050/1400", caption: "" },
  { work: "aqua", file: "aquaculture-9.jpg", ratio: "1280/853", caption: "" },
  { work: "aqua", file: "aquaculture-10.jpg", ratio: "577/1280", caption: "" },
  { work: "midline", file: "midline-1.jpg", ratio: "853/1280", caption: "" },
  { work: "aqua", file: "aquaculture-11.jpg", ratio: "577/1280", caption: "" },
  { work: "aqua", file: "aquaculture-12.jpg", ratio: "577/1280", caption: "" },
];

const skillGroups = [
  { id: "data", label: "Research & Data", blurb: "Collecting and analysing field data to inform programme decisions.", items: [
    ["Stata", "stata", "ST", "Statistical analysis"],
    ["ODK", "odk.png", "OD", "Field data collection"],
    ["KoboCollect", "kobocollect.png", "KC", "Household surveys"],
    ["Clappia", "clappia.png", "CL", "Programme data apps"],
    ["Data Analysis", null, "DA", "Programme insights"],
    ["Data Visualization", null, "DV", "Charts & reporting"],
  ] },
  { id: "office", label: "Office & Reporting", blurb: "Turning findings into clear documents, decks and donor-ready reports.", items: [
    ["Microsoft Excel", "excel", "XL", "Data analysis"],
    ["Microsoft Word", "word", "WD", "Documentation"],
    ["Microsoft PowerPoint", "powerpoint", "PP", "Presentations"],
    ["Google Drive", "google-drive", "GD", "Records management"],
    ["Report Writing", null, "RW", "Donor reporting"],
    ["AI Tools", null, "AI", "Content & research"],
  ] },
  { id: "social", label: "Digital Marketing", blurb: "Keeping large communities informed and engaged across social platforms.", items: [
    ["Social Media Management", null, "SM", "Digital engagement"],
    ["Facebook", "facebook", "FB"], ["Instagram", "instagram", "IG"], ["LinkedIn", "linkedin", "IN"],
    ["X", "x", "X"], ["TikTok", "tiktok", "TT"], ["YouTube", "youtube", "YT"], ["WhatsApp", "whatsapp", "WA"],
  ] },
  { id: "web", label: "Web Development", blurb: "Building responsive websites and web apps with React.", items: [
    ["HTML5", "html5", "H5", "Structure"], ["CSS", "css3", "CS", "Styling"],
    ["JavaScript", "javascript", "JS", "Interactivity"], ["React", "react", "RE", "UI library"],
  ] },
];

const socials = [
  ["GitHub", "https://github.com/Inferno-cmd", icons.github],
  ["LinkedIn", "https://www.linkedin.com/in/albert-olukwo-4b6b57360", icons.linkedin],
  ["WhatsApp", "https://wa.me/254707776399", icons.whatsapp],
  ["Email", "mailto:olukwoalbert@gmail.com", icons.gmail],
];

function Logo({ file, badge }) {
  const [failed, setFailed] = useState(false);
  if (!file || failed) return <b className="tile-logo">{badge}</b>;
  return <b className="tile-logo has-logo"><img src={`/logos/${file.includes(".") ? file : `${file}.svg`}`} alt="" onError={() => setFailed(true)} /></b>;
}

function Skills() {
  const [tab, setTab] = useState(0);
  const group = skillGroups[tab];
  return (
    <>
      <div className="skills-head reveal">
        <div><div className="eyebrow">Skills &amp; technologies</div><h2>Skills that turn data into decisions.</h2></div>
        <p key={group.id}>{group.blurb}</p>
      </div>
      <div className="skills-body reveal">
        <div className="skill-tabs" role="tablist">
          {skillGroups.map((g, i) => (
            <button key={g.id} type="button" role="tab" aria-selected={i === tab} className={i === tab ? "on" : undefined} onClick={() => setTab(i)}>
              {g.label}<small>{g.items.length}</small>
              {i === tab && <i className="tab-progress" onAnimationEnd={() => setTab((t) => (t + 1) % skillGroups.length)} />}
            </button>
          ))}
        </div>
        <div className="skill-stage" key={group.id} role="tabpanel">
          {group.items.map(([name, file, badge, desc], i) => (
            <div className="skill-tile" style={{ "--i": i }} key={name}>
              <Logo file={file} badge={badge} />
              <div>{name}{desc && <small>{desc}</small>}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const wave = [[0,190],[120,170],[240,182],[380,140],[520,150],[660,100],[800,118],[940,70],[1080,90],[1220,40],[1340,58],[1440,20]];
const waveLine = wave.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");

const decos = [
  ["d1", "", <path d="M3 21h18M6 21V11M11 21V5M16 21v-8M21 21V8" />],
  ["d2", "red", <><circle cx="12" cy="12" r="9" /><path d="M12 3v9h9" /></>],
  ["d3", "", <path d="M5 9h14M4 15h14M10 3 8 21M16 3l-2 18" />],
  ["d4", "red", <><circle cx="12" cy="12" r="4" /><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" /></>],
  ["d5", "red", <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />],
  ["d6", "", <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />],
  ["d7", "", <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" /></>],
  ["d8", "", <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />],
  ["d9", "red", <><circle cx="5" cy="6" r="2" /><circle cx="19" cy="5" r="2" /><circle cx="12" cy="13" r="2.4" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /><path d="M7 7l3.5 4.5M17.3 6.5l-3.8 5M7 18l3.6-3.8M17 18l-3.5-3.6" /></>],
  ["d10", "", <path d="M22 7l-8.5 8.5-5-5L2 17M16 7h6v6" />],
  ["d11", "", <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></>],
];

function HeroBg() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <div className="hero-grid" />
      <svg className="hero-wave" viewBox="0 0 1440 240" preserveAspectRatio="none">
        <defs><linearGradient id="waveFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#e11d2e" stopOpacity=".16" /><stop offset="1" stopColor="#e11d2e" stopOpacity="0" /></linearGradient></defs>
        <path d={`${waveLine} L1440 240 L0 240Z`} fill="url(#waveFill)" />
        <path d={waveLine} fill="none" stroke="#e11d2e" strokeOpacity=".35" strokeWidth="2" />
        {wave.map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#fff" stroke="#e11d2e" strokeOpacity=".5" strokeWidth="2" />)}
      </svg>
      {decos.map(([id, tone, shape]) => (
        <div key={id} className={`deco ${id} ${tone}`}><svg viewBox="0 0 24 24">{shape}</svg></div>
      ))}
      <div className="deco-chip c1"><b>♥</b> 12.4K likes</div>
      <div className="deco-chip c2"><b>↗</b> +24% reach</div>
      <div className="deco-chip c3"><b>#</b> insights</div>
    </div>
  );
}

function Photo({ item, workName, large }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    const initials = workName.split(" ").map((w) => w[0]).join("").slice(0, 3);
    return <div className={`photo-ph ${item.work}`} style={{ aspectRatio: large ? "4/3" : item.ratio }}><b>{initials}</b><small>Photo coming soon</small></div>;
  }
  return <img src={`/gallery/${item.file}`} alt={item.caption || workName} loading="lazy" onError={() => setFailed(true)} />;
}

function Gallery() {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);
  const visible = filter === "all" ? gallery : gallery.filter((g) => g.work === filter);
  const work = works.find((w) => w.id === filter);
  const shownWorks = works.filter((w) => gallery.some((g) => g.work === w.id));
  const shape = (ratio) => { const [w, h] = ratio.split("/").map(Number); return w / h >= 1.2 ? "g-wide" : "g-tall"; };
  const nameOf = (id) => works.find((w) => w.id === id).name;
  const cur = open !== null ? visible[open] : null;
  const curWork = cur ? works.find((w) => w.id === cur.work) : null;

  useEffect(() => {
    if (open === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o + 1) % visible.length);
      if (e.key === "ArrowLeft") setOpen((o) => (o - 1 + visible.length) % visible.length);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, visible.length]);

  return (
    <>
      <div className="skills-head reveal">
        <div><div className="eyebrow">Featured work</div><h2>Field and program work, in pictures.</h2></div>
        <p key={filter}>{work ? work.description : "Browse photos from my field research, mentorship and program data work. Tap any photo to see the work behind it."}</p>
      </div>
      <div className="gallery-wrap reveal">
        <div className="skill-tabs" role="tablist">
          <button type="button" role="tab" aria-selected={filter === "all"} className={filter === "all" ? "on" : undefined} onClick={() => setFilter("all")}>All work<small>{gallery.length}</small></button>
          {shownWorks.map((w) => (
            <button key={w.id} type="button" role="tab" aria-selected={filter === w.id} className={filter === w.id ? "on" : undefined} onClick={() => setFilter(w.id)}>
              {w.name}<small>{gallery.filter((g) => g.work === w.id).length}</small>
            </button>
          ))}
        </div>
        <div className="gallery" key={filter}>
          {visible.map((item, i) => (
            <button type="button" className={`gallery-item ${shape(item.ratio)}`} style={{ "--i": i }} key={item.file} onClick={() => setOpen(i)} aria-label={`Open photo: ${nameOf(item.work)}`}>
              <Photo item={item} workName={nameOf(item.work)} />
              <span className="gallery-cap"><strong>{nameOf(item.work)}</strong><small>{item.caption || "View photo →"}</small></span>
            </button>
          ))}
        </div>
      </div>
      {cur && createPortal(
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={curWork.name} onClick={() => setOpen(null)}>
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="lb-close" aria-label="Close" onClick={() => setOpen(null)}>×</button>
            <div className="lb-media"><Photo item={cur} workName={curWork.name} large /></div>
            <div className="lb-info">
              <small className="lb-count">{open + 1} / {visible.length}</small>
              <h3>{curWork.name}</h3>
              {cur.caption && <p className="lb-cap">{cur.caption}</p>}
              <p>{curWork.description}</p>
              <div className="lb-tags">{curWork.tags.map((t) => <i key={t}>{t}</i>)}</div>
              <div className="lb-actions">
                <button type="button" aria-label="Previous photo" onClick={() => setOpen((o) => (o - 1 + visible.length) % visible.length)}>←</button>
                <button type="button" aria-label="Next photo" onClick={() => setOpen((o) => (o + 1) % visible.length)}>→</button>
                {filter === "all" && <button type="button" className="lb-more" onClick={() => { setFilter(cur.work); setOpen(null); }}>More from this work</button>}
              </div>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
const channels = [
  ["Email", "olukwoalbert@gmail.com", "mailto:olukwoalbert@gmail.com", icons.gmail, "olukwoalbert@gmail.com"],
  ["WhatsApp", "+254 707 776 399", "https://wa.me/254707776399", icons.whatsapp, null],
  ["Call", "+254 740 746 138", "tel:+254740746138", icons.phone, "+254740746138"],
  ["LinkedIn", "albert-olukwo", "https://www.linkedin.com/in/albert-olukwo-4b6b57360", icons.linkedin, null],
  ["GitHub", "github.com/Inferno-cmd", "https://github.com/Inferno-cmd", icons.github, null],
];
const topics = ["Research & surveys", "Data & reporting", "Social media", "Web development", "Something else"];

function Contact() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("");
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState("");

  const copy = (label, value) => {
    navigator.clipboard?.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(""), 1600);
  };
  const text = `Hi Albert, ${name ? `I'm ${name}. ` : ""}${topic ? `I'm reaching out about ${topic.toLowerCase()}. ` : ""}${msg}`.trim();
  const wa = `https://wa.me/254707776399?text=${encodeURIComponent(text)}`;
  const mail = `mailto:olukwoalbert@gmail.com?subject=${encodeURIComponent(topic ? `${topic} enquiry` : "Hello Albert")}&body=${encodeURIComponent(text)}`;

  return (
    <div className="cx-card reveal">
      <div className="cx-left">
        <span className="cx-pill"><i className="cx-dot" /> Open to research, data &amp; digital projects</span>
        <h2>Have a project <em>in mind?</em></h2>
        <p>Tell me what you are working on. I usually reply the same day, and the fastest way to reach me is WhatsApp.</p>
        <div className="cx-channels">
          {channels.map(([label, value, href, d, copyValue], i) => (
            <div className="cx-tile" style={{ "--i": i }} key={label}>
              <a className="cx-link" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                <span className="cx-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg></span>
                <b>{label}<small>{value}</small></b>
              </a>
              {copyValue && <button type="button" className="cx-copy" onClick={() => copy(label, copyValue)}>{copied === label ? "Copied ✓" : "Copy"}</button>}
            </div>
          ))}
        </div>
      </div>
      <div className="cx-form">
        <h3>Send a quick message</h3>
        <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Jane Wanjiru" /></label>
        <div>
          <span className="cx-label">What do you need?</span>
          <div className="cx-chips">{topics.map((t) => <button type="button" key={t} className={topic === t ? "on" : undefined} onClick={() => setTopic(topic === t ? "" : t)}>{t}</button>)}</div>
        </div>
        <label>Message<textarea rows="4" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="A few lines about the work, timeline or budget…" /></label>
        <div className="cx-send">
          <a className="button" href={wa} target="_blank" rel="noreferrer">Send on WhatsApp <span>→</span></a>
          <a className="button button-secondary" href={mail}>Send by email <span>✉</span></a>
        </div>
      </div>
    </div>
  );
}

const interests = [
  { n: "01", tag: "Research", title: "Making field evidence useful", text: "Turning household surveys and field observations into reliable insights.", chips: ["Household surveys", "ODK & KoboCollect", "Field observations"], work: "Agricultural Midline Evaluation", art: "research" },
  { n: "02", tag: "Economics", title: "Data for better decisions", text: "Using economics and program data to support resilient communities.", chips: ["Stata", "Excel", "Program data"], work: "YISA Program Data Management", art: "economics" },
  { n: "03", tag: "Development", title: "Inclusive program delivery", text: "Supporting gender-sensitive, youth-led and measurable development work.", chips: ["Gender-sensitive", "Youth-led", "Measurable results"], work: "Youth Aquaculture Mentorship", art: "development" },
];

function InterestArt({ kind }) {
  if (kind === "research") return <svg viewBox="0 0 200 200"><circle cx="82" cy="82" r="48" /><path d="M118 118l54 54M62 72h40M62 90h28M62 108h36" /></svg>;
  if (kind === "economics") return <svg viewBox="0 0 200 200"><path d="M20 172h160M45 172v-60M85 172V72M125 172v-70M165 172V42M30 122l55-50 40 30 45-60" /><circle cx="85" cy="72" r="6" /><circle cx="125" cy="102" r="6" /></svg>;
  return <svg viewBox="0 0 200 200"><circle cx="100" cy="58" r="16" /><circle cx="46" cy="140" r="16" /><circle cx="154" cy="140" r="16" /><circle cx="100" cy="132" r="9" /><path d="M89 72L56 126M111 72l33 54M62 140h76M100 74v49" /></svg>;
}

function Interests() {
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="section-heading reveal">
        <div><div className="eyebrow">Interests</div><h2>Ideas and areas where I contribute.</h2></div>
        <p className="int-hint">Hover or tap a card</p>
      </div>
      <div className="int-panels reveal">
        {interests.map((it, i) => (
          <article key={it.n} className={`int-panel${i === active ? " on" : ""}`} tabIndex={0} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
            <div className="int-art"><InterestArt kind={it.art} /></div>
            <div className="int-top"><span className="int-n">{it.n}</span><span className="int-tag">{it.tag}</span></div>
            <div className="int-body">
              <h3>{it.title}</h3>
              <div className="int-more">
                <p>{it.text}</p>
                <div className="int-chips">{it.chips.map((c) => <i key={c}>{c}</i>)}</div>
                <a className="int-link" href="#projects">See related work: {it.work} →</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

const jobs = [
  { date: "October 2026", role: "Research Assistant", tag: "", org: "iKappal East Africa Limited", text: "Conducted household surveys for an agricultural programme midline evaluation and maintained research protocols and respondent confidentiality." },
  { date: "August 2025 – February 2026", role: "Aquaculture Assistant", tag: "Local Service Provider & Technical Lead", org: "Livingwood Consultants", text: "Delivered gender-sensitive training, coached young women entrepreneurs across five counties and managed program data for donor reporting." },
  { date: "May 2025 – August 2025", role: "Intern", tag: "", org: "Livingwood Consultants Limited", text: "Managed work tickets and payment approvals, audited field reports and organized program data for partners and participants." },
  { date: "June 2024 – August 2024", role: "Industrial Attachment", tag: "", org: "KACRUWASCO", text: "Reconciled financial records, supported billing and revenue collection, maintained petty cash and assisted audit and payroll preparation." },
];
const impact = [
  [150, "", "Gender-sensitive training", "Facilitated training for 150 young people"],
  [50, "", "Women entrepreneurs", "Coached 50 women across 5 counties"],
  [100, "K+", "Digital engagement", "Supported reach to over 100,000 participants"],
];

function Counter({ to, suffix }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      if (reduce) { setVal(to); return; }
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1500);
        setVal(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

function Experience() {
  const tl = useRef(null);
  useEffect(() => {
    const el = tl.current;
    if (!el) return undefined;
    let raf;
    const calc = () => {
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.55;
      el.style.setProperty("--p", Math.min(1, Math.max(0, (mid - r.top) / r.height)));
      el.querySelectorAll(".tl-item").forEach((n) => n.classList.toggle("reached", n.getBoundingClientRect().top < mid));
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  return (
    <>
      <div className="skills-head reveal">
        <div><div className="eyebrow">Experience</div><h2>Where I&apos;ve worked, and what it delivered.</h2></div>
        <a className="text-link" href="/assets/Albert-Olukwo-CV.pdf" download="Albert-Olukwo-CV.pdf">Download full CV →</a>
      </div>
      <div className="impact reveal">
        {impact.map(([to, suffix, label, detail]) => (
          <div className="impact-tile" key={label}>
            <strong><Counter to={to} suffix={suffix} /></strong>
            <b>{label}</b>
            <small>{detail}</small>
          </div>
        ))}
      </div>
      <div className="tl" ref={tl}>
        <div className="tl-rail"><i className="tl-fill" /></div>
        {jobs.map((j, i) => (
          <div className={`tl-item ${i % 2 === 0 ? "l" : "r"}`} key={j.date}>
            <span className="tl-node" />
            <div className="tl-date"><span>{j.date}</span></div>
            <article className="tl-card">
              <small className="tl-org">{j.org}</small>
              <h3>{j.role}</h3>
              {j.tag && <em className="tl-tag">{j.tag}</em>}
              <p>{j.text}</p>
            </article>
          </div>
        ))}
      </div>
    </>
  );
}

const aboutStats = [[5, "", "Counties covered"], [4, "", "Roles since 2024"], [8, "+", "Data & office tools"]];
const aboutFacts = [
  [icons.briefcase, "Experience", "Field research", "Program & data support"],
  [icons.mapmarker, "Based in", "Kenya", "Western Kenya & beyond"],
  [icons.target, "Focus", "Evidence-based", "development programs"],
];

function About() {
  const [photoOk, setPhotoOk] = useState(true);
  return (
    <>
      <div className="ab-visual reveal">
        <div className="ab-shape" />
        <div className="ab-dots" />
        {photoOk
          ? <img className="ab-photo" src="/assets/albert-about.jpg" alt="Albert Olukwo Tsisiche" onError={() => setPhotoOk(false)} />
          : <div className="ab-photo ab-mono">ALBO</div>}
        <div className="ab-script">Field meets data<svg viewBox="0 0 150 26" aria-hidden="true"><path d="M3 18 C40 4 90 2 146 12" /></svg></div>
        <div className="ab-card">
          <span className="ab-card-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons.school} /></svg></span>
          <div><strong>BSc Economics</strong><small>Maasai Mara University · 2025</small></div>
        </div>
      </div>
      <div className="ab-copy reveal">
        <div className="eyebrow">About me</div>
        <h2>Economist by training.<br />Field professional by experience.</h2>
        <p>I hold a Bachelor of Science in Economics from Maasai Mara University. I combine research and field experience with practical data management to support development programs.</p>
        <p>I am proficient in Excel, Stata, ODK, KoboCollect and Clappia, with experience conducting household surveys, analyzing program data, preparing reports and maintaining accurate records.</p>
        <div className="ab-facts">
          {aboutFacts.map(([d, label, title, sub]) => (
            <div className="ab-fact" key={label}>
              <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg></span>
              <div><small>{label}</small><strong>{title}</strong><em>{sub}</em></div>
            </div>
          ))}
        </div>
        <div className="ab-stats">
          {aboutStats.map(([to, suffix, label]) => <div key={label}><strong><Counter to={to} suffix={suffix} /></strong><small>{label}</small></div>)}
        </div>
        <div className="ab-actions">
          <a className="button" href="#contact">Let&apos;s work together <span>→</span></a>
          <a className="text-link" href="#experience">See my experience →</a>
        </div>
      </div>
    </>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [photoOk, setPhotoOk] = useState(true);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const ids = ["home", "about", "projects", "skills", "experience", "interests", "contact"];
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
    return () => spy.disconnect();
  }, []);
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem("theme") || "light"; } catch { return "light"; } });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch { /* storage unavailable */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#080d17" : "#ffffff");
  }, [theme]);

  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
      { threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Go to home"><span className="brand-mark">AO</span><span>Albert Olukwo Tsisiche</span></a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {[["home","Home"],["about","About"],["projects","Projects"],["skills","Skills"],["experience","Experience"],["interests","Interests"],["contact","Contact"]].map(([id, label]) => (
            <a key={id} className={active === id ? "active" : undefined} href={`#${id}`}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" type="button" role="switch" aria-checked={theme === "dark"} aria-label="Dark mode" onClick={() => setTheme((value) => (value === "dark" ? "light" : "dark"))}>
            <span className="tt-clouds" />
            <span className="tt-stars"><i /><i /><i /></span>
            <span className="tt-knob">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <mask id="tt-moon" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="#fff" /><circle className="tt-cut" cx="24" cy="0" r="7.5" fill="#000" /></mask>
                <circle className="tt-core" cx="12" cy="12" r="6.2" mask="url(#tt-moon)" />
                <g className="tt-rays">{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <line key={a} x1="12" y1="1.6" x2="12" y2="3.8" transform={`rotate(${a} 12 12)`} />)}</g>
              </svg>
            </span>
          </button>
          <a className="button button-small" href="/assets/Albert-Olukwo-CV.pdf" download="Albert-Olukwo-CV.pdf">Download CV <span>↓</span></a>
          <button className="menu-button" type="button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {["about", "projects", "skills", "experience", "interests", "contact"].map((section) => (
            <a key={section} href={`#${section}`} onClick={() => setMenuOpen(false)}>{section.charAt(0).toUpperCase() + section.slice(1)}</a>
          ))}
        </nav>
      )}

      <main>
        <section className="hero section" id="home">
          <HeroBg />
          <div className="hero-copy reveal">
            <p className="hello">Hello, I'm</p>
            <h1>Albert <em>Olukwo</em></h1>
            <h2 className="role">Economics &amp; Data Professional</h2>
            <p>Economics graduate experienced in research, data collection, program monitoring, financial administration and business development.</p>
            <div className="hero-actions">
              <a className="button" href="#projects">View My Work <span>→</span></a>
              <a className="button button-secondary" href="mailto:olukwoalbert@gmail.com">Hire Me <span>✉</span></a>
            </div>
            <div className="socials">
              {socials.map(([label, href, d]) => (
                <a key={label} href={href} aria-label={label} title={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg></a>
              ))}
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="portrait">
              <div className="portrait-shape" />
              {photoOk ? <img src="/assets/albert.png" alt="Albert Olukwo Tsisiche" onError={() => setPhotoOk(false)} /> : <div className="portrait-mono">AO</div>}
              <div className="script-tag">Turning Data<br />Into Decisions<svg viewBox="0 0 150 26" aria-hidden="true"><path d="M3 18 C40 4 90 2 146 12" /></svg></div>
              <div className="scroll-hint">Scroll<br />Down<span>↓</span></div>
            </div>
          </div>
        </section>

        <section className="about-section section" id="about">
          <About />
        </section>

        <section className="projects section" id="projects">
          <Gallery />
        </section>

        <section className="skills section" id="skills">
          <Skills />
        </section>

        <section className="experience-section section" id="experience">
          <Experience />
        </section>

        <section className="interests-section section" id="interests">
          <Interests />
        </section>

        <section className="contact-section section" id="contact">
          <Contact />
        </section>
      </main>
      <footer><span>© 2026 Albert Olukwo Tsisiche. All rights reserved.</span><span>Built with React <b>♥</b></span></footer>
    </>
  );
}

export default App;
