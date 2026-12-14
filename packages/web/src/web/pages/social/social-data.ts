import { socialPath } from "../../lib/social-route";

export type Format = "Carousel" | "Reel" | "Post";
export type Status = "Draft" | "Queued" | "Manual handoff";
export type Post = {
  id: string;
  title: string;
  date: string;
  time: string;
  format: Format;
  status: Status;
  caption: string;
  song: string;
  media: string[];
  cover: string;
  brand: string;
};
export type Brand = {
  id: string;
  name: string;
  handle: string;
  zone: string;
  accent: string;
  logo: string;
  device: string;
};
export const mainBrand: Brand = {
  id: "moodiac",
  name: "Moodiac Studio",
  handle: "@moodiac.ai",
  zone: "Europe/Athens",
  accent: "#B8F2D9",
  logo: "",
  device: "Desktop",
};
const gallery = (end: string) =>
  Array.from({ length: 6 }, (_, i) => `/images/slides/0${i + 1}-moodiac-${end}.jpg`);
const seed = (
  id: string,
  title: string,
  day: number,
  format: Format,
  status: Status,
  cover = "",
  caption = "",
  song = "",
  media: string[] = [],
): Post => ({
  id,
  title,
  date: `2026-12-${String(day).padStart(2, "0")}`,
  time: "12:00",
  format,
  status,
  cover,
  caption,
  song,
  media,
  brand: "moodiac",
});
export const samplePosts = [
  seed("01", "Color sets the tone", 2, "Post", "Draft"),
  seed("02", "A closer look", 5, "Reel", "Queued"),
  seed("03", "Design that feels right", 8, "Post", "Queued"),
  seed(
    "05",
    "Mood boards are where the story starts",
    13,
    "Carousel",
    "Manual handoff",
    "/images/mood.png",
    "A mood board isn’t a folder of things you like. It’s where you decide what your brand should feel like, so your website and feed tell the same story.\n\nGet a free 30-minute brand audit at moodiac.com.\n\n#MoodBoard #BrandStrategy #BrandDesign #WebDesign",
    "Mike Mills — Air · 00:18",
    gallery("mood-boards"),
  ),
  seed(
    "06",
    "Fast tools. Your vision.",
    14,
    "Carousel",
    "Manual handoff",
    "/images/prism.png",
    "Fast tools give you options. A good brief gives you a reason to choose: who it’s for, what they should feel, and what they should do next.\n\nGet a free 30-minute brand audit at moodiac.com.\n\n#BrandStrategy #CreativeBrief #BrandDesign #WebDesign",
    "Building Steam With A Grain Of Salt — DJ Shadow · 00:24",
    gallery("vision"),
  ),
  seed("07", "The consistency check", 16, "Reel", "Queued"),
  seed("08", "White space works", 18, "Post", "Draft"),
  seed("09", "One mood, every touchpoint", 21, "Carousel", "Queued"),
  seed("10", "From brief to browser", 23, "Reel", "Draft"),
  seed("11", "What good design leaves out", 29, "Post", "Draft"),
];
export const statusClass = (s: Status) => (s === "Manual handoff" ? "handoff" : s.toLowerCase());
export const dateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
export function download(name: string, data: string, type = "application/json") {
  const a = document.createElement("a");
  const url = URL.createObjectURL(new Blob([data], { type }));
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function readStore<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(`moodiac:${key}`) || "null") ?? fallback;
  } catch {
    return fallback;
  }
}

export const appAsset = (path: string) => `${socialPath}${path.replace(/^\//, "")}`;
export const mediaURL = (value: string) =>
  /^\/images\/(?:slides\/[^/]+\.jpg$|mood\.png$|prism\.png$)/.test(value) ? appAsset(value) : value;
