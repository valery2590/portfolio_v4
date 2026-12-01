import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { getPost, POSTS, type Post } from "@/lib/blog";
import { brandFonts, OG_COLORS as C, splitHighlight } from "@/lib/og";

/**
 * Generated assets for each blog post, so a post can be published from anywhere (even a phone):
 *   /social/<lang>/<slug>/square.png   Blog / link-preview image, 1200×1200 (no photo)
 *   /social/<lang>/<slug>/linkedin.png LinkedIn image, 1200×1200 (same, with Valery's round photo)
 *   /social/<lang>/<slug>/story.png    Instagram story, 1080×1920 (with photo; space left for the link sticker)
 *   /social/<lang>/<slug>/linkedin.txt LinkedIn text; blank lines carry U+2800 so LinkedIn keeps them on paste
 *   /social/<lang>/<slug>/article.txt  Full blog article as plain text (title, description and body)
 */
const FILES = ["square.png", "linkedin.png", "story.png", "linkedin.txt", "article.txt"] as const;
type File = (typeof FILES)[number];

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => POSTS.flatMap((p) => FILES.map((file) => ({ lang, slug: p.slug, file }))));
}

const STORY_HINT = { es: "↑ artículo completo en la web", en: "↑ full article on the web", it: "↑ articolo completo sul web" };
const NEW = { es: "Nuevo", en: "New", it: "Nuovo" };

/** One colour per takeaway, from the site palette (violet, orange, green, cyan). */
const POINT_COLORS = [C.accent, C.signal, C.ok, "#4CC6E6"];

function Headline({ hook, highlight, size }: { hook: string; highlight?: string; size: number }) {
  const [a, b, c] = splitHighlight(hook, highlight);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: size * 0.4 }}>
      <div style={{ display: "flex", flexWrap: "wrap", fontFamily: "Display", fontSize: size, lineHeight: 1.02, letterSpacing: -size * 0.03 }}>
        {a && <span style={{ color: C.ink, whiteSpace: "pre-wrap" }}>{a}</span>}
        {b && <span style={{ color: C.accent, whiteSpace: "pre-wrap" }}>{b}</span>}
        {c && <span style={{ color: C.ink, whiteSpace: "pre-wrap" }}>{c}</span>}
      </div>
      <div style={{ display: "flex", width: size * 2.2, height: size * 0.12, borderRadius: size, backgroundImage: `linear-gradient(90deg, ${C.accent}, ${C.signal})` }} />
    </div>
  );
}

function Points({ points, size }: { points: string[]; size: number }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: size * 0.55, width: "100%" }}>
      {points.map((p, i) => {
        const color = POINT_COLORS[i % POINT_COLORS.length];
        return (
          <div key={p} style={{ display: "flex", alignItems: "center", gap: size * 0.75, background: C.surface, border: `2px solid ${C.line}`, borderRadius: size * 0.6, padding: `${size * 0.7}px ${size * 0.9}px ${size * 0.7}px ${size * 0.6}px` }}>
            <div style={{ display: "flex", alignSelf: "stretch", width: size * 0.2, borderRadius: size, background: color }} />
            <span style={{ fontFamily: "Mono", fontSize: size * 0.9, color }}>{`0${i + 1}`}</span>
            <span style={{ display: "flex", flex: 1, fontFamily: "Body", fontSize: size, lineHeight: 1.3, color: C.ink }}>{p}</span>
          </div>
        );
      })}
    </div>
  );
}

/** Dark background with two soft glows (violet top right, orange bottom left) over the dot grid. */
const glow = {
  backgroundColor: C.bg,
  backgroundImage: [
    "radial-gradient(circle at 88% 8%, rgba(141,137,255,0.38), rgba(141,137,255,0) 45%)",
    "radial-gradient(circle at 6% 96%, rgba(255,154,85,0.30), rgba(255,154,85,0) 42%)",
    `radial-gradient(${C.surface} 2px, transparent 2px)`,
  ].join(", "),
  backgroundSize: "100% 100%, 100% 100%, 28px 28px",
};

/** Round photo of Valery (public/social/avatar.jpg), embedded as a data URI so Satori can draw it. */
async function loadAvatar(): Promise<string> {
  const buf = await readFile(join(process.cwd(), "public/social/avatar.jpg"));
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

function Avatar({ src, size }: { src: string; size: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} width={size} height={size} alt="" style={{ width: size, height: size, borderRadius: size, border: `${Math.round(size * 0.04)}px solid ${C.accent}` }} />
  );
}

function SeriesPill({ text, size }: { text: string; size: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.5, fontFamily: "Mono", fontSize: size, color: C.accent, background: "rgba(141,137,255,0.16)", border: "2px solid rgba(141,137,255,0.35)", padding: `${size * 0.5}px ${size}px`, borderRadius: 999 }}>
      <div style={{ width: size * 0.5, height: size * 0.5, borderRadius: size, background: C.ok }} />
      {text}
    </div>
  );
}

function square(post: Post, lang: keyof typeof NEW, series: string, avatar?: string) {
  const c = post.content[lang];
  const tags = c.tags.slice(0, 3).map((t) => `#${t.replace(/\s+/g, "")}`);
  return (
    <div style={{ ...glow, width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, color: C.ink }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <SeriesPill text={`${series} · #${post.number}`} size={24} />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <span style={{ fontFamily: "Mono", fontSize: 24, color: C.muted }}>Valery Figueroa Huaman</span>
          {avatar && <Avatar src={avatar} size={132} />}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 56 }}>
        <Headline hook={c.social.hook} highlight={c.social.highlight} size={c.social.hook.length > 70 ? 70 : 80} />
        <Points points={c.social.points} size={30} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "Mono", fontSize: 22 }}>
        <div style={{ display: "flex", gap: 12 }}>
          {tags.map((t, i) => (
            <span key={t} style={{ color: POINT_COLORS[i % POINT_COLORS.length], border: `2px solid ${C.line}`, borderRadius: 999, padding: "8px 18px" }}>{t}</span>
          ))}
        </div>
        <span style={{ color: C.accent }}>valeryfigueroahuaman.com</span>
      </div>
    </div>
  );
}

function story(post: Post, lang: keyof typeof NEW, series: string, avatar: string) {
  const c = post.content[lang];
  return (
    <div style={{ ...glow, width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "250px 90px 300px", color: C.ink }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 44 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <SeriesPill text={`${NEW[lang]} · ${series} #${post.number}`} size={30} />
          <Avatar src={avatar} size={160} />
        </div>
        <Headline hook={c.social.hook} highlight={c.social.highlight} size={c.social.hook.length > 55 ? 92 : 108} />
      </div>
      <Points points={c.social.points} size={38} />
      <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        <div style={{ display: "flex", height: 150 }} />
        <div style={{ display: "flex", justifyContent: "center", fontFamily: "Mono", fontSize: 30, color: C.muted }}>{STORY_HINT[lang]}</div>
      </div>
    </div>
  );
}

type Params = { params: Promise<{ lang: string; slug: string; file: string }> };

export async function GET(_req: Request, { params }: Params) {
  const { lang, slug, file } = await params;
  const post = getPost(slug);
  if (!isLocale(lang) || !post || !FILES.includes(file as File)) return new Response("Not found", { status: 404 });
  const c = post.content[lang];

  if (file === "linkedin.txt") {
    if (!c.linkedin) return new Response("Not found", { status: 404 });
    const text = c.linkedin
      .split("\n")
      .map((l) => (l.trim() === "" ? "⠀" : l))
      .join("\n");
    return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
  }

  if (file === "article.txt") {
    const plain = (t: string) => t.replace(/\*\*(.+?)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1");
    const body = c.body.map((b) => {
      if (b.t === "h2") return b.text.toUpperCase();
      if (b.t === "ul") return b.items.map((i) => `• ${plain(i)}`).join("\n");
      if (b.t === "quote") return `⚠️ ${plain(b.text)}`;
      if (b.t === "code") return b.text;
      return plain(b.text);
    });
    const text = [c.title, c.description, ...body].join("\n\n") + "\n";
    return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
  }

  const series = getDictionary(lang).blog.series;
  const glyphs = [c.social.hook, ...c.social.points, ...c.tags, series, NEW[lang], STORY_HINT[lang], "Valery Figueroa Huaman valeryfigueroahuaman.com #·→↑0123456789"].join(" ");
  const [fonts, avatar] = await Promise.all([brandFonts(glyphs), loadAvatar()]);

  if (file === "square.png") return new ImageResponse(square(post, lang, series), { width: 1200, height: 1200, fonts });
  if (file === "linkedin.png") return new ImageResponse(square(post, lang, series, avatar), { width: 1200, height: 1200, fonts });
  return new ImageResponse(story(post, lang, series, avatar), { width: 1080, height: 1920, fonts });
}
