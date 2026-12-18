import { useScene, useScrolling, useGallery, jump } from "./motion";
import { useEffect, useLayoutEffect, useState } from "react";
import {
  Link,
  Outlet,
  useLocation,
  useParams,
  useNavigationType,
  useViewTransitionState,
} from "react-router-dom";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  ArrowLeft,
  GithubLogo,
  SquaresFour,
  List,
  Equals,
  X,
  Copy,
  Check,
  GlobeHemisphereEast,
} from "@phosphor-icons/react";
import { projectBySlug } from "./data/projects";
import { stories } from "./stories";
import type { Project } from "./types";
const github = "https://github.com/WynnDev-rill";
const email = "indonesiafilmku@gmail.com";
const works = Object.keys(stories).map((id) => projectBySlug.get(id)!);
const clock = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
function Location() {
  const [time, set] = useState(() => clock.format(new Date()));
  useEffect(() => {
    const t = setInterval(() => set(clock.format(new Date())), 15000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="location">
      <GlobeHemisphereEast size={19} /> Jawa Timur, ID <span>{time} WIB</span>
    </span>
  );
}
function Header() {
  const [open, set] = useState(false);
  const home = useLocation().pathname === "/";
  return (
    <header
      className="wrap"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          document.getElementById("toggle")?.focus();
        }
      }}
    >
      <Link className="brand" to="/" onClick={() => set(false)}>
        <img width="39" height="32" src="/favicon.svg" alt="" />
        Wynn Dev
      </Link>
      <nav id="nav" className={open ? "open" : ""} onClick={() => set(false)}>
        {home ? (
          <a href="#projects">Proyek</a>
        ) : (
          <Link viewTransition to="/#projects">
            Proyek
          </Link>
        )}
        {home ? (
          <a href="#about">Tentang</a>
        ) : (
          <Link viewTransition to="/#about">
            Tentang
          </Link>
        )}
        <a href="#contact">Kontak</a>
      </nav>
      <a className="git" href={github}>
        <GithubLogo weight="fill" size={20} />
        GitHub <ArrowUpRight />
      </a>
      <button
        id="toggle"
        aria-label={open ? "Tutup menu" : "Buka menu"}
        aria-expanded={open}
        aria-controls="nav"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Equals />}
      </button>
    </header>
  );
}
function Art({ p }: { p: Project }) {
  const shared = useViewTransitionState("/projects/" + p.slug);
  return (
    <div
      style={{ viewTransitionName: shared ? "art-" + p.slug : undefined }}
      className={"art " + p.slug}
      aria-hidden="true"
    >
      {p.screenshot ? (
        <div className="device">
          <img
            loading="lazy"
            width="1280"
            height="880"
            src={p.screenshot}
            alt=""
          />
        </div>
      ) : (
        <img className="flower" src={p.icon} alt="" />
      )}
    </div>
  );
}
function Gallery() {
  const [list, set] = useState(() => {
    try {
      return sessionStorage.getItem("view") === "list";
    } catch {
      return false;
    }
  });
  useGallery(list);
  return (
    <section id="projects" className="wrap">
      <div className="sectionTitle">
        <h2 aria-label="Proyek pilihan">
          <span aria-hidden="true">
            {"Proyek pilihan".split("").map((letter, i) => (
              <span className="glyph" key={i}>
                {letter === " " ? " " : letter}
              </span>
            ))}
          </span>
          <sup aria-hidden="true">06</sup>
        </h2>
        <div className="switch">
          {[SquaresFour, List].map((Icon, i) => (
            <button
              key={i}
              aria-label={i ? "Tampilan daftar" : "Tampilan galeri"}
              aria-pressed={list === !!i}
              onClick={() => {
                set(!!i);
                try {
                  sessionStorage.setItem("view", i ? "list" : "grid");
                } catch {
                  /* Storage disabled */
                }
              }}
            >
              <Icon size={21} weight={i ? "regular" : "bold"} />
            </button>
          ))}
        </div>
      </div>
      <div className={list ? "rows" : "grid"}>
        {works.map((p) => (
          <Link
            viewTransition
            id={"work-" + p.slug}
            className="project"
            key={p.slug}
            to={"/projects/" + p.slug}
          >
            {!list && <Art p={p} />}
            <div className="caption">
              <img width="44" height="44" src={p.icon} alt="" />
              <div>
                <h3>{p.name}</h3>
                <span>{stories[p.slug][0]}</span>
              </div>
              <ArrowUpRight size={27} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
let opened = false;
export function Home() {
  const [intro] = useState(() => !opened && !window.location.hash);
  useEffect(() => {
    opened = true;
  }, []);
  return (
    <>
      {intro && (
        <div className="opening" aria-hidden="true">
          <svg viewBox="0 0 132 86" width="132" height="86">
            <path
              d="M10 10L33 75L56 10L79 75L102 10"
              fill="none"
              stroke="white"
              strokeWidth="14"
              strokeLinejoin="round"
              pathLength="1"
            />
            <circle cx="118" cy="74" r="8" fill="#ff5919" />
          </svg>
        </div>
      )}
      <section className={intro ? "hero entering" : "hero"}>
        <img
          className="land"
          fetchPriority="high"
          alt=""
          src="/images/semeru.webp"
        />
        <div className="wrap intro">
          <div className="hello">
            <i /> Halo, saya Wynn
          </div>
          <h1>
            <span className="headline">Full-stack</span>{" "}
            <span className="headline">
              Developer<span>.</span>
            </span>
          </h1>
          <p>
            Pengembang otodidak dari Jawa Timur. Saya merancang dan membangun
            aplikasi web dan Android.
          </p>
          <div className="actions">
            <a className="primary" href="#projects">
              Lihat proyek <ArrowDown size={19} />
            </a>
            <a className="talk" href="#contact">
              Hubungi saya <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>
      <Gallery />
      <section className="wrap about" id="about">
        <div>
          <h2>Tentang saya</h2>
          <Location />
        </div>
        <div>
          <p>
            Saya belajar membuat aplikasi dengan memecahkan masalah yang saya
            temui sendiri. Bagaimana memilih buku berikutnya? Kapan kartu yang
            lupa harus muncul lagi?
          </p>
          <p>
            Di setiap proyek, saya mengerjakan desain antarmuka, menulis kode,
            dan mengatur proses rilis. Saya memakai React dan TypeScript untuk
            web, Expo atau Capacitor untuk Android, serta Supabase untuk
            autentikasi dan sinkronisasi data.
          </p>
          <a className="talk" href={github}>
            Lihat profil GitHub <ArrowUpRight />
          </a>
        </div>
      </section>
    </>
  );
}
export function Details() {
  const p = projectBySlug.get(useParams().slug || "");
  if (!p)
    return (
      <section className="wrap detail">
        <h1>Halaman tidak ditemukan.</h1>
        <Link className="primary" to="/">
          Kembali ke beranda
        </Link>
      </section>
    );
  const [category, question, choice] = stories[p.slug];
  const next = works[(works.indexOf(p) + 1) % works.length];
  return (
    <article className="wrap detail">
      <Link
        viewTransition
        className="talk"
        to="/#projects"
        state={{ fromProject: p.slug }}
      >
        <ArrowLeft /> Semua proyek
      </Link>
      <div className="case">
        <div>
          <h1>{p.name}</h1>
          <p>
            {category} · {p.year}
          </p>
          {p.demo ? (
            <a className="primary" href={p.demo.url}>
              Buka demo web <ArrowUpRight />
            </a>
          ) : (
            <p>Demo publik belum tersedia.</p>
          )}
        </div>
        <Art p={p} />
      </div>
      <div className="story">
        <aside>
          <h3>Teknologi</h3>
          {p.technologies.map((t) => (
            <div key={t}>{t}</div>
          ))}
        </aside>
        <div>
          <h2>Masalah desain</h2>
          <p>{question}</p>
          <h2>Keputusan teknis</h2>
          <p>{choice}</p>
          {p.screenshot && (
            <a className="talk" href={p.screenshot}>
              Lihat tangkapan layar penuh <ArrowUpRight />
            </a>
          )}
        </div>
      </div>
      <Link viewTransition className="next" to={"/projects/" + next.slug}>
        Proyek berikutnya <strong>{next.name} ↗</strong>
      </Link>
    </article>
  );
}
function Footer() {
  const [status, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      set("Disalin");
    } catch {
      set("Salin alamat email secara manual");
    }
    setTimeout(() => set(""), 3000);
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>
          Mari bicara<span>.</span>
        </h2>
        <div className="email">
          <a href={"mailto:" + email}>
            {email} <ArrowUpRight />
          </a>
          <button aria-label="Salin email" onClick={copy}>
            {status === "Disalin" ? <Check /> : <Copy />}
          </button>
        </div>
        <div role="status">{status}</div>
        <div className="bottom">
          © 2026 Wynn Dev
          <a href={github}>
            GitHub <ArrowUpRight />
          </a>
          <a href="#top">
            Ke atas <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
const positions = new Map<string, number>();
export function App() {
  const { pathname, hash, key, state } = useLocation();
  const action = useNavigationType();
  useScrolling();
  useScene(pathname);
  useLayoutEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    return () => {
      history.scrollRestoration = previous;
    };
  }, []);
  useLayoutEffect(() => {
    document.title =
      pathname === "/"
        ? "Wynn Dev — Full-stack Developer"
        : (projectBySlug.get(pathname.split("/").pop()!)?.name ||
            "Halaman tidak ditemukan") + " — Wynn Dev";
    const target = document.getElementById(hash.slice(1) || "top");
    const work =
      state?.fromProject &&
      document.getElementById("work-" + state.fromProject);
    const saved = action === "POP" ? positions.get(key) : undefined;
    if (saved !== undefined) jump(saved);
    else if (work)
      jump(
        Math.max(
          0,
          scrollY +
            work.getBoundingClientRect().top -
            Math.max(20, (innerHeight - work.offsetHeight) / 2),
        ),
      );
    else if (target) jump(scrollY + target.getBoundingClientRect().top);
    if (!hash) document.querySelector("main")?.focus({ preventScroll: true });
    else if (work) work.focus({ preventScroll: true });
    const save = () => positions.set(key, scrollY);
    window.addEventListener("scroll", save, { passive: true });
    return () => {
      window.removeEventListener("scroll", save);
      if (positions.size > 50) positions.delete(positions.keys().next().value!);
    };
  }, [pathname, hash, key, state, action]);
  return (
    <div id="top">
      <a className="skip" href="#main">
        Lewati navigasi
      </a>
      <Header key={key} />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
