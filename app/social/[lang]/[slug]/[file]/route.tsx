import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { getPost, POSTS, type Flow, type Post } from "@/lib/blog";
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

const ERR = "#FF6F91";

/** ✓ or ✗ inside a filled circle. */
function Badge({ ok, size, x, y }: { ok: boolean; size: number; x: number; y: number }) {
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size, background: ok ? C.ok : ERR, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 ${size * 0.6}px ${ok ? "rgba(61,214,140,0.55)" : "rgba(255,111,145,0.55)"}` }}>
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none" stroke={C.bg} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
        <path d={ok ? "M5 12.5l4.5 4.5L19 7.5" : "M7 7l10 10M17 7L7 17"} />
      </svg>
    </div>
  );
}

/**
 * Nodes in a row joined by links. A link with one attempt is a single lane; with two, the lanes split
 * (e.g. ✗ 503 on top, ✓ retry below). Failed attempts stop halfway (dashed); successful ones reach the next node.
 */
function FlowDiagram({ flow, width, s, nodeRatio = 0.21 }: { flow: Flow; width: number; s: number; nodeRatio?: number }) {
  const n = flow.nodes.length;
  const nodeW = width * nodeRatio;
  // Node labels shrink to fit the box (long words like "Integrazione" on the narrower story).
  const labelSize = Math.min(32 * s, nodeW / 7.2);
  const nodeH = 130 * s;
  const gap = (width - n * nodeW) / (n - 1);
  const H = 330 * s;
  const cy = H / 2;
  const off = 42 * s;
  const b = 44 * s;
  const fs = 22 * s;
  const left = (i: number) => i * (nodeW + gap);
  const lanes = flow.links.flatMap((attempts, i) =>
    attempts.map((a, j) => ({ ...a, x0: left(i) + nodeW, x1: left(i + 1), y: attempts.length === 1 ? cy : j === 0 ? cy - off : cy + off, above: attempts.length === 1 || j === 0 })),
  );
  return (
    <div style={{ display: "flex", position: "relative", width, height: H }}>
      <svg width={width} height={H} viewBox={`0 0 ${width} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {lanes.map((l, k) => {
          const xm = (l.x0 + l.x1) / 2;
          const a = 12 * s;
          return l.ok ? (
            <g key={k}>
              <path d={`M${l.x0} ${l.y} L${l.x1 - a} ${l.y}`} stroke={C.ok} strokeWidth={5 * s} strokeLinecap="round" />
              <path d={`M${l.x1 - a * 1.6} ${l.y - a} L${l.x1 - 2} ${l.y} L${l.x1 - a * 1.6} ${l.y + a} Z`} fill={C.ok} />
            </g>
          ) : (
            <g key={k}>
              <path d={`M${l.x0} ${l.y} L${xm} ${l.y}`} stroke={ERR} strokeWidth={5 * s} strokeLinecap="round" strokeDasharray={`${10 * s} ${12 * s}`} />
              <path d={`M${xm} ${l.y} L${l.x1 - 4} ${l.y}`} stroke={C.line} strokeWidth={4 * s} strokeLinecap="round" strokeDasharray={`${4 * s} ${12 * s}`} />
            </g>
          );
        })}
      </svg>
      {flow.nodes.map((node, i) => {
        const mid = i > 0 && i < n - 1;
        return (
          <div key={node.label} style={{ position: "absolute", left: left(i), top: cy - nodeH / 2, width: nodeW, height: nodeH, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 * s, background: mid ? "rgba(141,137,255,0.14)" : C.surface, border: `${3 * s}px solid ${mid ? C.accent : C.line}`, borderRadius: 26 * s, boxShadow: mid ? `0 0 ${40 * s}px rgba(141,137,255,0.35)` : "none" }}>
            <span style={{ fontFamily: "Display", fontSize: labelSize, color: C.ink, letterSpacing: -0.5 * s }}>{node.label}</span>
            {node.caption && <span style={{ fontFamily: "Mono", fontSize: 18 * s, color: mid ? C.accent : C.muted }}>{node.caption}</span>}
          </div>
        );
      })}
      {lanes.map((l, k) => {
        const xm = (l.x0 + l.x1) / 2;
        const color = l.ok ? C.ok : ERR;
        const top = l.above ? l.y - b / 2 - fs * 1.9 : l.y + b / 2 + fs * 0.45;
        return (
          <div key={`t${k}`} style={{ position: "absolute", left: xm - 160 * s, top, width: 320 * s, display: "flex", justifyContent: "center", fontFamily: "Mono", fontSize: fs, color }}>
            {l.label}
          </div>
        );
      })}
      {lanes.map((l, k) => (
        <Badge key={`b${k}`} ok={l.ok} size={b} x={(l.x0 + l.x1) / 2} y={l.y} />
      ))}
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
        {c.social.flow ? <FlowDiagram flow={c.social.flow} width={1040} s={1} /> : <Points points={c.social.points} size={30} />}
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
      {c.social.flow ? <FlowDiagram flow={c.social.flow} width={900} s={1.2} nodeRatio={0.24} /> : <Points points={c.social.points} size={38} />}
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
  const flowText = c.social.flow ? [...c.social.flow.nodes.flatMap((n) => [n.label, n.caption ?? ""]), ...c.social.flow.links.flat().map((l) => l.label)] : [];
  const glyphs = [c.social.hook, ...c.social.points, ...flowText, ...c.tags, series, NEW[lang], STORY_HINT[lang], "Valery Figueroa Huaman valeryfigueroahuaman.com #·→↑0123456789"].join(" ");
  const [fonts, avatar] = await Promise.all([brandFonts(glyphs), loadAvatar()]);

  if (file === "square.png") return new ImageResponse(square(post, lang, series), { width: 1200, height: 1200, fonts });
  if (file === "linkedin.png") return new ImageResponse(square(post, lang, series, avatar), { width: 1200, height: 1200, fonts });
  return new ImageResponse(story(post, lang, series, avatar), { width: 1080, height: 1920, fonts });
}
