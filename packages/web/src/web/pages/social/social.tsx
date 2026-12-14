import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Chrome,
  Clock3,
  Cloud,
  Copy,
  FolderOpen,
  Globe,
  Instagram,
  Layers3,
  LayoutGrid,
  List,
  Menu,
  Music2,
  Plus,
  ScanLine,
  Settings2,
  Sparkles,
  Video,
  X,
  Image as ImageIcon,
  CircleHelp,
} from "lucide-react";
import {
  type Post,
  type Brand,
  type Format,
  type Status,
  mainBrand,
  samplePosts,
  statusClass,
  dateKey,
  download,
  readStore,
  appAsset,
  mediaURL,
} from "./social-data";
import { useSocialDocument } from "../../lib/social-document";
import { socialPath } from "../../lib/social-route";
import "./social.css";
const icons = { Carousel: Layers3, Reel: Video, Post: ImageIcon };
const panels = {
  Calendar: CalendarDays,
  "Asset library": FolderOpen,
  "DOM Intel": ScanLine,
  "Agent M": Sparkles,
  Connections: Cloud,
  Settings: Settings2,
};
const date0 = new Date(2026, 11, 14);
const previewWidths: Record<string, number> = {
  "iPhone 15": 393,
  "iPhone 17": 402,
  "Pixel 9": 412,
  "Galaxy S25": 360,
};
const devices = ["Desktop", ...Object.keys(previewWidths)];
function useLocal<T>(key: string, fallback: T) {
  const [val, set] = useState<T>(() => readStore(key, fallback));
  useEffect(() => {
    try {
      localStorage.setItem(`moodiac:${key}`, JSON.stringify(val));
    } catch {
      /* Storage can be unavailable in private preview. */
    }
  }, [val, key]);
  return [val, set] as const;
}
const blank = (date: string, brand: string): Post => ({
  id: crypto.randomUUID(),
  date,
  brand,
  time: "12:00",
  title: "",
  format: "Carousel",
  status: "Draft",
  caption: "",
  song: "",
  cover: "",
  media: [],
});
const human = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
export default function Social() {
  useSocialDocument();
  const [posts, setPosts] = useLocal("posts", samplePosts),
    [brands, setBrands] = useLocal("brands", [mainBrand]),
    [active, setActive] = useLocal("active", "moodiac");
  const brand = brands.find((b) => b.id === active) || brands[0] || mainBrand;
  const [tab, setTab] = useState<keyof typeof panels>("Calendar"),
    [month, setMonth] = useState(new Date(2026, 11, 1)),
    [day, setDay] = useState(dateKey(date0)),
    [sel, select] = useState("06"),
    [view, setView] = useState<"Month" | "List">("Month"),
    [filter, setFilter] = useState("All formats"),
    [edit, setEdit] = useState<Post | null>(null),
    [toast, setToast] = useState(""),
    [menu, setMenu] = useState(false),
    [pricing, setPricing] = useState(false),
    [slide, setSlide] = useState<number | null>(null);
  const [rules, setRules] = useLocal("agent-rules", { caption: true, music: true, assets: true }),
    [report, setReport] = useState<string[] | null>(null),
    [snapshot, setSnapshot] = useState<{
      title: string;
      headings: number;
      images: number;
      missingAlt: number;
    } | null>(null),
    [html, setHtml] = useState("");
  const [folderSetup, setFolderSetup] = useLocal<Record<string, string>>("folder-setup", {});
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setEdit(null);
        setPricing(false);
        setSlide(null);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  const entries = posts
    .filter((p) => p.brand === brand.id)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const filtered = entries.filter((p) => filter === "All formats" || p.format === filter);
  const monthly = filtered.filter((p) => p.date.slice(0, 7) === dateKey(month).slice(0, 7));
  const selected = entries.find((p) => p.id === sel) || entries.find((p) => p.date === day);
  const move = (n: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  first.setDate(1 - ((first.getDay() + 6) % 7));
  const rows = Math.ceil(
    (((new Date(month.getFullYear(), month.getMonth(), 1).getDay() + 6) % 7) +
      new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()) /
      7,
  );
  const days = Array.from(
    { length: rows * 7 },
    (_, i) => new Date(first.getFullYear(), first.getMonth(), first.getDate() + i),
  );
  function toastIt(text: string) {
    setToast(text);
    window.setTimeout(() => setToast((t) => (t === text ? "" : t)), 3100);
  }
  function choose(p: Post) {
    select(p.id);
    setDay(p.date);
    setSlide(null);
  }
  function savePost(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!edit) return;
    const fixed: Post = {
      ...edit,
      title: edit.title.trim(),
      status:
        edit.format === "Carousel" && edit.song.trim() && edit.status === "Queued"
          ? "Manual handoff"
          : edit.status,
    };
    if (!fixed.title) return;
    setPosts((v) => [...v.filter((p) => p.id !== fixed.id), fixed]);
    choose(fixed);
    setMonth(new Date(`${fixed.date.slice(0, 7)}-01T12:00:00`));
    setFilter("All formats");
    setTab("Calendar");
    setEdit(null);
    toastIt(
      fixed.status === "Queued" ? "Saved to the local queue. No live publishing." : "Content saved",
    );
  }
  function changeBrand(id: string) {
    setActive(id);
    select("");
    setSlide(null);
    setReport(null);
  }
  function updateBrand(values: Partial<Brand>) {
    setBrands((v) => v.map((b) => (b.id === brand.id ? { ...b, ...values } : b)));
  }
  function makeBrand() {
    const id = crypto.randomUUID();
    setBrands((v) => [...v, { ...mainBrand, id, name: "New brand", handle: "", logo: "" }]);
    changeBrand(id);
  }
  function handoff(p: Post) {
    download(
      `moodiac-handoff-${p.id}.json`,
      JSON.stringify(
        {
          version: 1,
          title: p.title,
          handle: brand.handle,
          caption: p.caption,
          song: p.song,
          format: p.format,
          date: p.date,
          time: p.time,
          timezone: brand.zone,
          media: p.media.map((u) => new URL(mediaURL(u), location.origin).href),
        },
        null,
        2,
      ),
    );
    toastIt("Handoff downloaded");
  }
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      toastIt("Copied to clipboard");
    } catch {
      toastIt("Clipboard unavailable in this preview");
    }
  }
  const specs: Record<keyof typeof panels, [string, string]> = {
    Calendar: ["Publishing calendar", "Plan, review, and hand off your content."],
    "Asset library": ["Asset library", "Keep approved media together, ready for your next post."],
    "DOM Intel": ["DOM Intel", "Turn page structure into a usable content brief."],
    "Agent M": ["Agent M", "Run a preflight before your content leaves the studio."],
    Connections: ["Connections", "Configure media sources and publishing destinations."],
    Settings: ["Workspace settings", "Make the studio yours."],
  };
  const formatIcon = (p: Post) => {
    const Icon = icons[p.format];
    return <Icon size={13} />;
  };
  function inspect() {
    const template = document.createElement("template");
    template.innerHTML = html;
    const doc = template.content,
      pics = [...doc.querySelectorAll("img")];
    setSnapshot({
      title:
        doc.querySelector("title")?.textContent ||
        doc.querySelector("h1")?.textContent ||
        "Untitled page",
      headings: doc.querySelectorAll("h1,h2,h3").length,
      images: pics.length,
      missingAlt: pics.filter((x) => !x.hasAttribute("alt")).length,
    });
  }
  function checkPost() {
    if (!selected) {
      setReport(["Select a piece of content in the calendar first."]);
      return;
    }
    const notes = [];
    if (rules.caption && !selected.caption.trim()) notes.push("Caption is missing.");
    if (rules.music && selected.format === "Carousel" && !selected.song.trim())
      notes.push("No music cue set. Add one if this carousel needs audio.");
    if (rules.assets && selected.media.length < (selected.format === "Carousel" ? 2 : 1))
      notes.push("Attach the media before handoff.");
    if (selected.format === "Carousel" && selected.song.trim())
      notes.push("Use manual handoff to add Instagram music.");
    setReport(notes.length ? notes : ["No issues found in your selected checks."]);
  }
  return (
    <div className="moodiac-social" style={{ "--mint": brand.accent } as React.CSSProperties}>
      <aside className={`rail ${menu ? "shown" : ""}`}>
        <a className="wordmark" href={socialPath} aria-label="Moodiac Social home">
          <img src={appAsset("/images/social-mark.svg")} alt="" />
          <span>
            moodiac<span className="wordmark-sep">/</span>social
          </span>
        </a>
        <div className="workspace">
          <span className="workspace-logo">
            {brand.logo ? (
              <img alt="" src={brand.logo} />
            ) : (
              <img alt="" className="default-brand-mark" src={appAsset("/images/moodiac.svg")} />
            )}
          </span>
          <label>
            <small>WORKSPACE</small>
            <select
              aria-label="Workspace"
              value={brand.id}
              onChange={(e) => changeBrand(e.target.value)}
            >
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </label>
          <ChevronDown size={15} />
        </div>
        <div className="nav-label">WORKSPACE</div>
        {(Object.keys(panels) as (keyof typeof panels)[]).map((name, i) => {
          const Icon = panels[name];
          return (
            <div key={name}>
              {i === 2 && <div className="nav-label tools-label">STUDIO TOOLS</div>}
              {i === 4 && <div className="nav-label tools-label">MANAGE</div>}
              <button
                className={`nav-btn ${tab === name ? "social-active" : ""}`}
                onClick={() => {
                  setTab(name);
                  setMenu(false);
                }}
              >
                <Icon size={18} />
                <span>{name}</span>
                {name === "Agent M" && <span className="beta">BETA</span>}
              </button>
            </div>
          );
        })}
        <div className="rail-bottom">
          <button onClick={() => setPricing(true)} className="companion">
            <CircleHelp size={18} />
            <span>Plans & pricing</span>
            <ArrowUpRight size={14} />
          </button>
          <button
            onClick={() => {
              setTab("Connections");
              setMenu(false);
            }}
            className="companion"
          >
            <Chrome size={18} />
            <span>Chrome companion</span>
            <ArrowUpRight size={14} />
          </button>
          <div className="account">
            <div className="avatar">M</div>
            <div>
              <b>{brand.name}</b>
              <small>Local preview</small>
            </div>
            <span className="online" />
          </div>
        </div>
      </aside>
      {menu && (
        <button className="menu-scrim" aria-label="Close menu" onClick={() => setMenu(false)} />
      )}
      <main className="studio-main">
        <header className="top">
          <div>
            <button
              className="icon-btn mobile-menu"
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              <Menu size={20} />
            </button>
            <span className="crumb">Workspace</span>
            <ChevronRight size={13} />
            <span>{tab}</span>
          </div>
          <div>
            <span className="live">
              <i /> PILOT MODE
            </span>
            <button className="social-button primary" onClick={() => setEdit(blank(day, brand.id))}>
              <Plus size={17} /> New post
            </button>
          </div>
        </header>
        <div className="body-pad">
          <div className="page-intro">
            <div>
              <div className="social-eyebrow">
                <span className="eyeline" /> SOCIAL WORKSPACE
              </div>
              <h1>
                {specs[tab][0]}
                <span>.</span>
              </h1>
              <p>{specs[tab][1]}</p>
            </div>
            {tab === "Calendar" && (
              <button className="social-button channel" onClick={() => setTab("Connections")}>
                <Instagram size={17} />
                {brand.handle || "Set Instagram handle"}
                <ChevronDown size={14} />
              </button>
            )}
          </div>
          {tab === "Calendar" && (
            <div className="dashboard-grid">
              <section className="calendar">
                <div className="cal-top">
                  <div className="month-tools">
                    <strong>
                      {month.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
                    </strong>
                    <button
                      className="icon-btn"
                      aria-label="Previous month"
                      onClick={() => move(-1)}
                    >
                      <ChevronLeft size={17} />
                    </button>
                    <button className="icon-btn" aria-label="Next month" onClick={() => move(1)}>
                      <ChevronRight size={17} />
                    </button>
                    <button
                      className="social-button quiet today"
                      onClick={() => {
                        const now = new Date();
                        setMonth(new Date(now.getFullYear(), now.getMonth(), 1));
                        setDay(dateKey(now));
                        select("");
                      }}
                    >
                      Today
                    </button>
                  </div>
                  <div className="cal-actions">
                    <select
                      aria-label="Filter formats"
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                    >
                      {["All formats", "Carousel", "Reel", "Post"].map((f) => (
                        <option key={f}>{f}</option>
                      ))}
                    </select>
                    <div className="switch">
                      <button
                        title="Month view"
                        aria-label="Month view"
                        className={view === "Month" ? "social-selected" : ""}
                        onClick={() => setView("Month")}
                      >
                        <LayoutGrid size={15} />
                      </button>
                      <button
                        title="List view"
                        aria-label="List view"
                        className={view === "List" ? "social-selected" : ""}
                        onClick={() => setView("List")}
                      >
                        <List size={17} />
                      </button>
                    </div>
                  </div>
                </div>
                {view === "Month" ? (
                  <div className="calendar-scroll">
                    <div className="weekdays">
                      {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d) => (
                        <div key={d}>{d}</div>
                      ))}
                    </div>
                    <div className="month-grid">
                      {days.map((d) => {
                        const k = dateKey(d),
                          pd = filtered.filter((p) => p.date === k);
                        return (
                          <div
                            className={`cell ${d.getMonth() !== month.getMonth() ? "outside" : ""} ${day === k ? "focus-day" : ""}`}
                            key={k}
                          >
                            <div className="day-row">
                              <button
                                aria-label={`Select ${k}`}
                                onClick={() => {
                                  setDay(k);
                                  select(pd[0]?.id || "");
                                  setSlide(null);
                                }}
                              >
                                {d.getDate()}
                              </button>
                              <button
                                className="add-day"
                                title={`Create post on ${k}`}
                                aria-label={`Create post on ${k}`}
                                onClick={() => setEdit(blank(k, brand.id))}
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            {pd.map((p) => (
                              <button
                                title={p.title}
                                className={`event ${statusClass(p.status)} ${selected?.id === p.id ? "sel-event" : ""}`}
                                key={p.id}
                                onClick={() => choose(p)}
                              >
                                {formatIcon(p)}
                                <span>{p.title}</span>
                              </button>
                            ))}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="list-view">
                    {monthly.length === 0 && <p>No content this month.</p>}
                    {monthly.map((p) => (
                      <button key={p.id} onClick={() => choose(p)}>
                        <span>
                          {human(p.date)} · {p.time}
                        </span>
                        {formatIcon(p)}
                        <b>{p.title}</b>
                        <span className={`pill ${statusClass(p.status)}`}>{p.status}</span>
                        <ChevronRight size={15} />
                      </button>
                    ))}
                  </div>
                )}
                <footer className="cal-foot">
                  <div>
                    {(["Draft", "Queued", "Manual handoff"] as Status[]).map((s) => (
                      <span className={statusClass(s)} key={s}>
                        <i />
                        {s}
                      </span>
                    ))}
                  </div>
                  <span>
                    <Globe size={13} />
                    {brand.zone}
                  </span>
                </footer>
              </section>
              <aside className="detail">
                <div className="section-label">
                  <span>CONTENT DETAILS</span>
                  {selected ? (
                    <button
                      className="icon-btn"
                      title="Edit post"
                      aria-label="Edit selected post"
                      onClick={() => setEdit(selected)}
                    >
                      <Settings2 size={16} />
                    </button>
                  ) : (
                    <Layers3 size={16} />
                  )}
                </div>
                {selected ? (
                  <>
                    <div
                      className="detail-art"
                      style={{
                        backgroundImage: selected.cover
                          ? `linear-gradient(0deg,#181124 0%,transparent 70%),url("${mediaURL(selected.cover)}")`
                          : undefined,
                      }}
                    >
                      <div>
                        <span>
                          {formatIcon(selected)} {selected.format}
                        </span>
                        {selected.media.length > 0 && (
                          <button onClick={() => setSlide(0)}>
                            <Layers3 size={13} /> {selected.media.length}{" "}
                            {selected.format === "Carousel" ? "slides" : "media"}
                          </button>
                        )}
                      </div>
                      <p>{selected.title}</p>
                    </div>
                    <div className="detail-content">
                      <div className="detail-status">
                        <span className={`pill ${statusClass(selected.status)}`}>
                          <i />
                          {selected.status}
                        </span>
                        <small>
                          <Clock3 size={13} />
                          {human(selected.date)} · {selected.time}
                        </small>
                      </div>
                      <h2>{selected.title}</h2>
                      <div className="detail-handle">
                        <Instagram size={14} /> {brand.handle || "No account set"}
                      </div>
                      {selected.song && (
                        <div className="song">
                          <div>
                            <Music2 size={16} />
                          </div>
                          <span>
                            <small>SOUNDTRACK</small>
                            <b>{selected.song}</b>
                          </span>
                        </div>
                      )}
                      <button
                        className="social-button action"
                        onClick={() => (edit ? null : handoff(selected))}
                      >
                        <ArrowDownToLine size={16} /> Download handoff
                      </button>
                      <button
                        className="social-button outline-action"
                        onClick={() => copy(selected.caption)}
                        disabled={!selected.caption}
                      >
                        <Copy size={15} /> Copy caption
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="empty-detail">
                    <Layers3 size={28} />
                    <h3>Nothing selected</h3>
                    <p>Pick a post or add one to this date.</p>
                    <button className="social-button" onClick={() => setEdit(blank(day, brand.id))}>
                      <Plus size={16} /> New post
                    </button>
                  </div>
                )}
              </aside>
            </div>
          )}
          {tab === "Calendar" && (
            <div className="underbar">
              <div>
                <span className="tiny-icon">
                  <Sparkles size={18} />
                </span>
                <span>
                  <b>Agent M preflight</b>
                  <small>Check captions, media, and soundtracks before handoff.</small>
                </span>
              </div>
              <button
                className="social-button"
                onClick={() => {
                  setTab("Agent M");
                  checkPost();
                }}
              >
                Run preflight <ArrowRight size={16} />
              </button>
            </div>
          )}
          {tab === "Asset library" && (
            <section className="assets-grid">
              {entries.flatMap((p) =>
                p.media.slice(0, 1).map((u, i) => (
                  <article className="asset" key={p.id + i}>
                    {p.format === "Reel" ? (
                      <video src={mediaURL(u)} muted preload="metadata" />
                    ) : (
                      <img src={mediaURL(u)} alt={p.title} />
                    )}
                    <div>
                      <b>{p.title}</b>
                      <small>
                        {p.media.length} assets · {p.format}
                      </small>
                      <button
                        className="social-button"
                        onClick={() => {
                          choose(p);
                          setSlide(0);
                        }}
                      >
                        View assets <ArrowUpRight size={15} />
                      </button>
                    </div>
                  </article>
                )),
              )}
              {!entries.some((p) => p.media.length) && (
                <p>No assets yet. Add media URLs in the composer.</p>
              )}
            </section>
          )}
          {tab === "DOM Intel" && (
            <section className="tools-card">
              <span className="tiny-icon">
                <ScanLine size={22} />
              </span>
              <h2>Page snapshot</h2>
              <p>
                Paste page HTML to inspect it locally, or use the Chrome companion to run a snapshot
                on the active tab. The pilot does not send page HTML anywhere.
              </p>
              <label>
                Page HTML
                <textarea
                  value={html}
                  onChange={(e) => setHtml(e.target.value)}
                  placeholder="<h1>Your page heading</h1>"
                  rows={6}
                />
              </label>
              <button className="social-button primary" disabled={!html.trim()} onClick={inspect}>
                Inspect HTML
              </button>
              {snapshot && (
                <div className="result">
                  <b>{snapshot.title}</b>
                  <p>
                    {snapshot.headings} headings · {snapshot.images} images · {snapshot.missingAlt}{" "}
                    missing alt attributes
                  </p>
                  <button
                    className="social-button"
                    onClick={() =>
                      download("dom-intel-snapshot.json", JSON.stringify(snapshot, null, 2))
                    }
                  >
                    <ArrowDownToLine size={16} /> Export snapshot
                  </button>
                </div>
              )}
            </section>
          )}
          {tab === "Agent M" && (
            <section className="tools-card">
              <span className="tiny-icon">
                <Sparkles size={22} />
              </span>
              <h2>Content preflight</h2>
              <p>
                Rules-based checks for{" "}
                {selected ? <strong>{selected.title}</strong> : "the selected post"}. No content is
                changed or sent automatically.
              </p>
              <div className="checks">
                {(Object.keys(rules) as (keyof typeof rules)[]).map((k) => (
                  <label key={k}>
                    <input
                      type="checkbox"
                      checked={rules[k]}
                      onChange={(e) => setRules({ ...rules, [k]: e.target.checked })}
                    />
                    {
                      {
                        caption: "Caption present",
                        music: "Music cue for carousel",
                        assets: "Minimum media count",
                      }[k]
                    }
                  </label>
                ))}
              </div>
              <button className="social-button primary" onClick={checkPost}>
                <Sparkles size={17} /> Run checks
              </button>
              {report && (
                <div className="result" role="status">
                  {report.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              )}
            </section>
          )}
          {tab === "Connections" && (
            <div className="settings-grid">
              <section className="tools-card">
                <Instagram size={24} />
                <h2>Instagram</h2>
                <p>
                  {brand.handle || "No handle set"} · Local handoff only. Live Meta authorization
                  and publishing are not enabled in this preview.
                </p>
                <button className="social-button" onClick={() => setTab("Settings")}>
                  Edit workspace handle
                </button>
              </section>
              <section className="tools-card">
                <Chrome size={24} />
                <h2>Chrome companion</h2>
                <p>
                  Unzip the download, then follow INSTALL.txt to load the companion in desktop
                  Chrome. Open its side panel to import a handoff or inspect the current page.
                </p>
                <a
                  className="social-button"
                  href={appAsset("/downloads/moodiac-social-chrome.zip")}
                  download
                >
                  <ArrowDownToLine size={16} /> Download extension
                </a>
              </section>
              <section className="tools-card">
                <Layers3 size={24} />
                <h2>Install Moodiac Social</h2>
                <p>
                  To open the workspace in its own window, use Chrome’s app install option in the
                  address bar or browser menu. The extension is a separate download.
                </p>
              </section>
              <section className="tools-card">
                <Cloud size={24} />
                <h2>Folder sources</h2>
                <p>
                  Save folder links for this workspace. OAuth and background sync are not live in
                  the pilot.
                </p>
                {["Dropbox", "Google Drive", "OneDrive"].map((p) => (
                  <label key={p}>
                    {p}
                    <input
                      type="url"
                      value={folderSetup[brand.id + p] || ""}
                      onChange={(e) =>
                        setFolderSetup({ ...folderSetup, [brand.id + p]: e.target.value })
                      }
                      placeholder="Paste folder URL"
                    />
                  </label>
                ))}
              </section>
            </div>
          )}
          {tab === "Settings" && (
            <div className="settings-grid">
              <section className="tools-card">
                <h2>Brand profile</h2>
                <label>
                  Workspace name
                  <input
                    value={brand.name}
                    onChange={(e) => updateBrand({ name: e.target.value })}
                  />
                </label>
                <label>
                  Instagram handle
                  <input
                    value={brand.handle}
                    onChange={(e) => updateBrand({ handle: e.target.value })}
                  />
                </label>
                <label>
                  IANA timezone
                  <input
                    value={brand.zone}
                    onChange={(e) => updateBrand({ zone: e.target.value })}
                  />
                </label>
                <button className="social-button" onClick={makeBrand}>
                  <Plus size={16} /> Add workspace
                </button>
              </section>
              <section className="tools-card">
                <h2>Appearance</h2>
                <label>
                  Brand accent
                  <input
                    type="color"
                    value={brand.accent}
                    onChange={(e) => updateBrand({ accent: e.target.value })}
                  />
                </label>
                <label>
                  Logo URL
                  <input
                    type="url"
                    value={brand.logo}
                    onChange={(e) => updateBrand({ logo: e.target.value })}
                    placeholder="https://…"
                  />
                </label>
                <label>
                  Preview device
                  <select
                    value={brand.device}
                    onChange={(e) => updateBrand({ device: e.target.value })}
                  >
                    {devices.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </label>
                <p>
                  Preview settings are saved per workspace. Device presets do not change Instagram
                  capabilities.
                </p>
              </section>
            </div>
          )}
        </div>
      </main>
      {edit && (
        <div className="shade" onClick={() => setEdit(null)}>
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label="Post composer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <span className="social-eyebrow">COMPOSER</span>
                <h2>{posts.some((p) => p.id === edit.id) ? "Edit post" : "New post"}</h2>
              </div>
              <button
                className="icon-btn"
                aria-label="Close composer"
                onClick={() => setEdit(null)}
              >
                <X size={21} />
              </button>
            </div>
            <form onSubmit={savePost}>
              <label>
                Title
                <input
                  required
                  value={edit.title}
                  onChange={(e) => setEdit({ ...edit, title: e.target.value })}
                  autoFocus
                  placeholder="Give this post a name"
                />
              </label>
              <div className="form-row">
                <label>
                  Format
                  <select
                    value={edit.format}
                    onChange={(e) => setEdit({ ...edit, format: e.target.value as Format })}
                  >
                    {["Carousel", "Reel", "Post"].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Status
                  <select
                    value={edit.status}
                    onChange={(e) => setEdit({ ...edit, status: e.target.value as Status })}
                  >
                    {["Draft", "Queued", "Manual handoff"].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="form-row">
                <label>
                  Date
                  <input
                    type="date"
                    required
                    value={edit.date}
                    onChange={(e) => setEdit({ ...edit, date: e.target.value })}
                  />
                </label>
                <label>
                  Time · {brand.zone}
                  <input
                    type="time"
                    required
                    value={edit.time}
                    onChange={(e) => setEdit({ ...edit, time: e.target.value })}
                  />
                </label>
              </div>
              <label>
                Caption
                <textarea
                  rows={3}
                  value={edit.caption}
                  onChange={(e) => setEdit({ ...edit, caption: e.target.value })}
                />
              </label>
              <label>
                Song and clip start
                <input
                  value={edit.song}
                  placeholder="Track — Artist · 00:00"
                  onChange={(e) => setEdit({ ...edit, song: e.target.value })}
                />
              </label>
              <label>
                Media URLs (one per line)
                <textarea
                  rows={2}
                  value={edit.media.join("\n")}
                  onChange={(e) => setEdit({ ...edit, media: e.target.value.split("\n") })}
                  onBlur={() =>
                    setEdit((v) =>
                      v
                        ? {
                            ...v,
                            media: v.media
                              .map((x) => x.trim())
                              .filter((x) => /^https?:\/\//i.test(x) || /^\/(?!\/)/.test(x)),
                          }
                        : v,
                    )
                  }
                />
              </label>
              <div className="modal-foot">
                {posts.some((p) => p.id === edit.id) && (
                  <button
                    type="button"
                    className="social-button warn"
                    onClick={() => {
                      if (window.confirm("Remove this post from the local workspace?")) {
                        setPosts((v) => v.filter((p) => p.id !== edit.id));
                        select("");
                        setEdit(null);
                        toastIt("Local post removed");
                      }
                    }}
                  >
                    Remove
                  </button>
                )}
                <button className="social-button primary" type="submit">
                  <Check size={17} /> Save post
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
      {pricing && (
        <div className="shade" onClick={() => setPricing(false)}>
          <section
            className="modal plans-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Proposed pricing"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <span className="social-eyebrow">PROPOSED · NOT FOR SALE YET</span>
                <h2>Plans & pricing</h2>
              </div>
              <button
                className="icon-btn"
                onClick={() => setPricing(false)}
                aria-label="Close pricing"
              >
                <X size={21} />
              </button>
            </div>
            <div className="plans">
              {[
                [
                  "Free",
                  "€0",
                  "3 channels · 10 queued per channel",
                  "Moodiac branding, calendar and handoff.",
                ],
                [
                  "Essentials",
                  "€6 / channel / mo",
                  "No product queue cap",
                  "White label, logo, scoped CSS, synced folders.",
                ],
                [
                  "Team",
                  "€12 / channel / mo",
                  "No product queue or seat cap",
                  "Approvals, team access, Agent M checklists, DOM Intel snapshots.",
                ],
                [
                  "Custom",
                  "Quoted",
                  "From €2,500 setup + €249/mo",
                  "Custom integrations, workflows and agreed support.",
                ],
              ].map(([n, p, l, d]) => (
                <article key={n}>
                  <span>{n}</span>
                  <h3>{p}</h3>
                  <b>{l}</b>
                  <p>{d}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
      {slide !== null && selected && selected.media[slide] && (
        <div className="shade" onClick={() => setSlide(null)}>
          <div
            className="slide-modal"
            style={
              {
                "--preview-width": previewWidths[brand.device]
                  ? `${previewWidths[brand.device]}px`
                  : undefined,
              } as React.CSSProperties
            }
            role="dialog"
            aria-modal="true"
            aria-label="Media preview"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <b>
                {selected.title} · {slide + 1}/{selected.media.length} · {brand.device}
              </b>
              <button
                className="icon-btn"
                aria-label="Close media preview"
                onClick={() => setSlide(null)}
              >
                <X size={20} />
              </button>
            </div>
            {selected.format === "Reel" ? (
              <video src={mediaURL(selected.media[slide])} controls />
            ) : (
              <img src={mediaURL(selected.media[slide])} alt={`Slide ${slide + 1}`} />
            )}
            <div className="slide-actions">
              <button
                className="social-button"
                disabled={slide === 0}
                onClick={() => setSlide(slide - 1)}
              >
                <ArrowLeft size={16} /> Previous
              </button>
              <button
                className="social-button"
                disabled={slide + 1 === selected.media.length}
                onClick={() => setSlide(slide + 1)}
              >
                Next <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
      {toast && (
        <div className="toast" role="status">
          <Check size={17} /> {toast}
        </div>
      )}
    </div>
  );
}
