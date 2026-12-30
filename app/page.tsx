"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import {
  Moon,
  Sun,
  Menu,
  X,
  MessageCircle,
  Download,
  Mail,
  Layers,
  MapPin,
  Scan,
  Search,
  ChevronDown,
  BadgeCheck,
  CirclePause,
  FileBadge2,
  Link2,
  CodeXml,
  Award,
  GraduationCap,
  ChartNoAxesColumn,
  PanelsTopLeft,
  Info,
  RotateCcw,
} from "lucide-react";
import {
  nav,
  tech,
  socials,
  github,
  certificates,
  badges,
  projects,
  type Project,
} from "./content";
import Journey from "./journey";
import Coding from "./coding";
import Contact from "./contact";

function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Aditya, home">
      <img width="38" height="36" src="/favicon.svg" alt="" />
      Aditya<span>.</span>
    </a>
  );
}
function Header() {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("home"),
    [dark, setDark] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]"),
    );
    function sync() {
      let next = "home";
      for (const el of els)
        if (
          el.getBoundingClientRect().top <=
          Math.min(230, window.innerHeight * 0.36)
        )
          next = el.id;
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8
      )
        next = "contact";
      setActive(next);
    }
    const keys = (e: KeyboardEvent) => {
      if (
        e.key === "Escape" &&
        menu.current?.getAttribute("aria-expanded") === "true"
      ) {
        setOpen(false);
        menu.current.focus();
      }
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    window.addEventListener("keydown", keys);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      window.removeEventListener("keydown", keys);
    };
  }, []);
  function toggle() {
    const next = !dark;
    document.documentElement.dataset.theme = next ? "dark" : "light";
    setDark(next);
    try {
      localStorage.setItem("aditya-theme", next ? "dark" : "light");
    } catch {}
  }
  return (
    <header className="topbar">
      <div
        className="wrap top-inner"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        <Logo />
        <nav
          id="nav"
          aria-label="Main navigation"
          className={open ? "open" : ""}
        >
          {nav.map(([id, name]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
            >
              {name}
            </a>
          ))}
          <a href="#contact" className="mobileContact">
            Contact
          </a>
        </nav>
        <div className="top-actions">
          <button
            className="theme bare"
            type="button"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={toggle}
          >
            {dark ? <Sun size={21} /> : <Moon size={21} />}
          </button>
          <a className="button talk" href="#contact">
            <MessageCircle size={18} />
            Let’s talk
          </a>
          <button
            ref={menu}
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-controls="nav"
            className="menu bare"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <button
          tabIndex={-1}
          className="curtain"
          aria-label="Dismiss navigation"
          onClick={() => setOpen(false)}
        />
      )}
    </header>
  );
}
function Socials() {
  return (
    <div className="socials">
      {socials.map(([name, url]) => (
        <a
          href={url}
          aria-label={name}
          title={name}
          target={url.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          key={name}
        >
          {name === "Email" ? (
            <Mail size={23} />
          ) : (
            <img src={"/logos/" + name.toLowerCase() + ".svg"} alt="" />
          )}
        </a>
      ))}
    </div>
  );
}
function HeroArt() {
  function move(e: PointerEvent<HTMLDivElement>) {
    if (
      e.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion:reduce)").matches
    )
      return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--rx",
      ((e.clientX - rect.left) / rect.width - 0.5) * 24 + "px",
    );
    e.currentTarget.style.setProperty(
      "--ry",
      ((e.clientY - rect.top) / rect.height - 0.5) * 18 + "px",
    );
  }
  return (
    <div
      className="art"
      onPointerMove={move}
      onPointerLeave={(e) => {
        e.currentTarget.style.setProperty("--rx", "0px");
        e.currentTarget.style.setProperty("--ry", "0px");
      }}
    >
      <div className="orbit-bg" aria-hidden="true">
        <div className="orb"></div>
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
      </div>
      <div className="floor" aria-hidden="true" />
      <img
        className="avatar"
        src="/assets/aditya.webp"
        fetchPriority="high"
        alt="3D portrait of Aditya working on his laptop"
        width="1000"
        height="1000"
      />
      <div className="float-layer" aria-hidden="true">
        {["python", "aws", "code", "db"].map((item, index) => (
          <span className={"floating " + item} key={item}>
            <i
              style={{
                backgroundPosition:
                  (index % 2) * 100 + "% " + Math.floor(index / 2) * 100 + "%",
              }}
            />
          </span>
        ))}
        <b className="spark s1" />
        <b className="spark s2" />
        <b className="spark s3" />
        <b className="bead b1" />
        <b className="bead b2" />
        <b className="bead b3" />
        <b className="bead b4" />
      </div>
    </div>
  );
}
function Hero() {
  return (
    <section id="home" className="home">
      <div className="hero-stage">
        <div className="wrap hero">
          <div className="hero-copy">
            <div className="greeting">
              <span className="wave" aria-hidden="true">
                👋
              </span>{" "}
              Hi, I’m
            </div>
            <h1>
              Indana Aditya<span>.</span>
            </h1>
            <p className="role">
              Python Developer
              <span className="caret" aria-hidden="true" />
            </p>
            <p className="intro">
              I build web apps with Django and Flask, automate AWS tasks, and
              turn machine learning models into tools people can use.
            </p>
            <div className="ctas">
              <a className="button primary" href="#projects">
                <Layers size={20} />
                View Projects
              </a>
              <a
                className="button outline"
                href="/Indana-Aditya-Resume.pdf"
                download
              >
                <Download size={19} />
                Download Résumé
              </a>
            </div>
            <div className="social-line">
              <Socials />
              <i />
              <a className="available" href="#contact">
                <span />
                Open to work
              </a>
            </div>
          </div>
          <HeroArt />
        </div>
      </div>
      <div className="strip">
        <div className="wrap strip-inner">
          <strong>Tech Stack</strong>
          <div className="tools">
            {tech.map((item) => (
              <div className={"tech tech-" + item.toLowerCase()} key={item}>
                <img
                  src={"/logos/" + item.toLowerCase() + ".svg"}
                  alt={item === "AWS" ? "AWS" : ""}
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function About() {
  return (
    <section id="about" className="section wrap about">
      <div className="profile">
        <img
          loading="lazy"
          width="1184"
          height="864"
          src="/assets/portrait.webp"
          alt="Indana Aditya in a black jacket and white shirt"
        />
        <span>
          <MapPin size={16} />
          Kakinada, India
        </span>
      </div>
      <div>
        <div className="eyebrow">A little background</div>
        <h2>
          About me<span>.</span>
        </h2>
        <p>
          I’m Aditya, a Python developer from Andhra Pradesh. I graduated in
          2026 from Aditya College of Engineering &amp; Technology, where I
          studied computer science with a focus on AI and machine learning.
        </p>
        <p>
          My first AWS scripts automated tasks I used to do by hand. Since then,
          I’ve built a Flask app to estimate wind power and worked with my team
          on HeartFL, a Django project that lets hospitals train models locally.
        </p>
        <p>
          I’m looking for a backend role where I can work on Python APIs,
          databases and cloud services.
        </p>
        <div className="shortcuts">
          <a href="#journey">
            <GraduationCap />
            My journey
          </a>
          <a href="#projects">
            <CodeXml />
            Projects
          </a>
          <a href="#certifications">
            <Award />
            Certifications
          </a>
          <a href="#coding">
            <ChartNoAxesColumn />
            Coding activity
          </a>
        </div>
      </div>
    </section>
  );
}
function ProjectArt({ p }: { p: Project }) {
  return (
    <div
      className={"artwork project-" + p.art}
      aria-hidden="true"
      style={{ "--tint": p.color } as CSSProperties}
    >
      <i className="shard one" />
      <i className="shard two" />
      <i className="shard three" />
      <div className="shadow" />
      <div className="mini-model">
        <div
          style={{
            backgroundPosition:
              (p.art % 3) * 50 + "% " + Math.floor(p.art / 3) * 50 + "%",
          }}
        />
      </div>
    </div>
  );
}
function CaseStudy({
  project: p,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = modal.current!;
    d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      d.close();
    };
  }, []);
  return (
    <dialog
      aria-labelledby="work-title"
      className="case"
      ref={modal}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === modal.current) onClose();
      }}
    >
      <div className="case-body">
        <button
          className="dismiss bare"
          aria-label="Close project"
          onClick={onClose}
          autoFocus
        >
          <X />
        </button>
        <ProjectArt p={p} />
        <article>
          <div className="eyebrow">
            {p.category} · {p.year}
          </div>
          <h2 id="work-title">{p.title}</h2>
          <p>{p.body}</p>
          <div className="chips">
            {p.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          {"note" in p && (
            <div className="notice">
              {Number(p.art) === 0 || Number(p.art) === 6 ? <CirclePause /> : <Info />}
              {p.note}
            </div>
          )}
          <div className="case-actions">
            {"demo" in p && (
              <a
                className="button primary"
                href={p.demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                <PanelsTopLeft size={18} />
                {"preview" in p ? "Preview UI" : "Live demo"}
              </a>
            )}
            <a
              className={"button " + ("demo" in p ? "outline" : "primary")}
              href={github + "/" + p.repo}
              target="_blank"
              rel="noopener noreferrer"
            >
              <CodeXml size={20} />
              View source
            </a>
          </div>
        </article>
      </div>
    </dialog>
  );
}
function Work({ select }: { select: (p: Project) => void }) {
  const [category, setCategory] = useState("All"),
    [search, setSearch] = useState(""),
    [sort, setSort] = useState("featured"),
    [all, setAll] = useState(false);
  const shown = projects.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      [p.title, p.intro, p.category, ...p.stack]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  if (sort === "new") shown.sort((a, b) => b.year - a.year);
  if (sort === "old") shown.sort((a, b) => a.year - b.year);
  if (sort === "az") shown.sort((a, b) => a.title.localeCompare(b.title));
  const less = !all && category === "All" && !search && sort === "featured";
  function tilt(e: PointerEvent<HTMLButtonElement>) {
    if (
      e.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion:reduce)").matches
    )
      return;
    const r = e.currentTarget.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.35;
    e.currentTarget.style.setProperty("--sx", x * 20 + "deg");
    e.currentTarget.style.setProperty("--sy", -y * 20 + "deg");
  }
  return (
    <section className="section wrap work" id="projects">
      <div className="eyebrow">Selected work</div>
      <div className="section-head">
        <h2>
          Projects<span>.</span>
        </h2>
        <a
          className="text-link"
          href={github + "?tab=repositories"}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="/logos/github.svg" width="19" alt="" />
          All repositories
        </a>
      </div>
      <div className="filters">
        <div className="seg" aria-label="Filter by category">
          {["All", "AI & ML", "AWS", "Web apps", "Desktop"].map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="work-search">
          <label>
            <Search size={17} />
            <input
              value={search}
              type="search"
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects"
              aria-label="Search projects and tools"
            />
          </label>
          <label>
            <select
              value={sort}
              aria-label="Sort projects"
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="new">Newest</option>
              <option value="old">Oldest</option>
              <option value="az">A to Z</option>
            </select>
            <ChevronDown size={16} />
          </label>
        </div>
      </div>
      <div className="project-grid">
        {shown.slice(0, less ? 6 : shown.length).map((p) => (
          <button
            key={p.art}
            className="project-card"
            onPointerMove={tilt}
            onPointerLeave={(e) => {
              e.currentTarget.style.removeProperty("--sx");
              e.currentTarget.style.removeProperty("--sy");
            }}
            onClick={() => select(p)}
            aria-haspopup="dialog"
          >
            <ProjectArt p={p} />
            <span className="card-info">
              <span className="small">
                {p.category} · {p.year}
              </span>
              <strong>{p.title}</strong>
              <span>{p.intro}</span>
              <span className="detail-link">
                <Scan size={16} />
                View project
              </span>
            </span>
          </button>
        ))}
      </div>
      {shown.length === 0 && (
        <div className="empty">
          <p>No projects match those filters.</p>
          <button
            className="text-link"
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
          >
            <RotateCcw size={17} />
            Reset filters
          </button>
        </div>
      )}
      {category === "All" && !search && sort === "featured" && (
        <div className="more">
          <button
            className="button outline"
            aria-expanded={all}
            onClick={() => setAll(!all)}
          >
            {all
              ? "Show fewer projects"
              : "View all " + projects.length + " projects"}
            <ChevronDown className={all ? "up" : ""} size={18} />
          </button>
        </div>
      )}
    </section>
  );
}
function BadgeLogo({ path }: { path: string }) {
  const [error, setError] = useState(false);
  return error ? (
    <Award size={52} className="blue" />
  ) : (
    <img
      loading="lazy"
      src={
        path.startsWith("/") ? path : "https://images.credly.com/images/" + path
      }
      onError={() => setError(true)}
      alt=""
    />
  );
}
function Credentials() {
  const [all, setAll] = useState(false);
  return (
    <div className="band">
      <section id="certifications" className="section wrap certs">
        <div className="eyebrow">Professional credentials</div>
        <div className="section-head">
          <h2>
            Certifications<span>.</span>
          </h2>
        </div>
        <div className="cert-grid">
          {certificates
            .slice(0, all ? certificates.length : 6)
            .map(([title, org, sub, icon, url]) => (
              <a
                className="cert"
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                key={title}
              >
                <span className="cert-mark">
                  {icon === "ms" ? (
                    <span className="ms">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                  ) : (
                    <img
                      loading="lazy"
                      src={
                        icon === "hr"
                          ? "/logos/hackerrank.svg"
                          : "/credentials/cert" + icon + ".webp"
                      }
                      alt=""
                    />
                  )}
                </span>
                <span className="cert-text">
                  <span className="issuer">{org}</span>
                  <strong>{title}</strong>
                  <span className="small">{sub}</span>
                  <span className="detail-link">
                    <FileBadge2 size={16} />
                    View certificate
                  </span>
                </span>
              </a>
            ))}
        </div>
        <div className="more">
          <button
            className="button outline"
            aria-expanded={all}
            onClick={() => setAll(!all)}
          >
            {all ? "Show fewer certificates" : "Show 6 HackerRank certificates"}
            <ChevronDown size={18} className={all ? "up" : ""} />
          </button>
        </div>
      </section>
      <section id="badges" className="section wrap badges">
        <div className="section-head">
          <h2>
            Digital badges<span>.</span>
          </h2>
          <a
            href="https://www.credly.com/users/indana-aditya.f3d179d3"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            <BadgeCheck size={20} />
            Credly profile
          </a>
        </div>
        <div className="badge-grid">
          {badges.map(([title, org, date, id, path]) => (
            <a
              key={id}
              className="badge"
              href={"https://www.credly.com/badges/" + id}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="badge-img">
                <BadgeLogo path={path} />
              </span>
              <strong>{title}</strong>
              <span className="small">
                {org}
                <br />
                {date}
              </span>
              <span className="detail-link">
                <Link2 size={16} />
                View badge
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
export default function Page() {
  const [selected, setSelected] = useState<Project | null>(null);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (changes) => {
        for (const change of changes)
          change.target.classList.toggle("still", !change.isIntersecting);
      },
      { rootMargin: "50px 0px" },
    );
    document
      .querySelectorAll(".hero-stage,.map,.project-card")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selected]);
  return (
    <>
      <a href="#home" className="skip">
        Skip to main content
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Journey onProject={(i) => setSelected(projects[i])} />
        <Work select={setSelected} />
        <Credentials />
        <Coding />
        <Contact social={<Socials />} />
      </main>
      <footer>
        <div className="wrap">
          <Logo />
          <span>© 2026 Indana Aditya</span>
          <a href="#home">Back to top</a>
        </div>
      </footer>
      {selected && (
        <CaseStudy project={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
