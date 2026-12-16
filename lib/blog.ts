import type { Locale } from "./i18n";
import cacheCdn from "@/content/blog/cache-cdn";
import idempotency from "@/content/blog/idempotency";
import frontendOrBackend from "@/content/blog/frontend-or-backend";
import errorHandling from "@/content/blog/error-handling";
import alerts from "@/content/blog/alerts";

export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "code"; text: string }
  | { t: "quote"; text: string };

/** Short texts used by the generated social images (/social/<lang>/<slug>/square.png, story.png). */
export type Social = {
  /** Headline on the image (a strong, short phrase: ~6-14 words). */
  hook: string;
  /** Exact substring of `hook` painted in the accent colour. */
  highlight?: string;
  /** 3-4 short takeaways (max ~60 characters each). */
  points: string[];
  /** Optional diagram drawn instead of `points`: nodes in a row, joined by links with one or two attempts each. */
  flow?: Flow;
  /** Optional phone lock-screen scene (noise vs. one useful notification) drawn instead of `points`/`flow`. */
  phone?: Phone;
};

/** A lock screen: several faded, identical notifications (the noise) and one highlighted, useful one. */
export type Phone = {
  date: string;
  time: string;
  /** Text of the faded notifications and how long ago each arrived (one entry per notification). */
  noise: { text: string; ago: string[]; more: string };
  alert: { tag: string; title: string; detail: string; action: string };
  /** Two short lines next to the phone: what is noise and what is useful. */
  legend: [string, string];
};

/** A row of 2-3 nodes. `links[i]` joins `nodes[i]` and `nodes[i + 1]`; each attempt is drawn as its own lane (✗ or ✓). */
export type Flow = {
  nodes: { label: string; caption?: string }[];
  links: { label: string; ok: boolean }[][];
};

export type PostContent = {
  title: string;
  description: string;
  tags: string[];
  body: Block[];
  social: Social;
  /** Ready-to-post LinkedIn text. Blank lines are kept on paste via /social/<lang>/<slug>/linkedin.txt. */
  linkedin?: string;
};

export type Post = {
  slug: string;
  /** Number inside the "Integraciones sin drama" series. */
  number: number;
  date: string; // ISO yyyy-mm-dd
  /** LinkedIn post URL, if published there. */
  linkedinUrl?: string;
  /** True when hand-made images live in public/blog/<slug>-<lang>.png instead of the generated ones. */
  customImage?: boolean;
  content: Record<Locale, PostContent>;
};

// Newest first.
export const POSTS: Post[] = [alerts, errorHandling, frontendOrBackend, idempotency, cacheCdn];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function readingMinutes(c: PostContent): number {
  const text = c.body
    .map((b) => ("text" in b ? b.text : b.items.join(" ")))
    .join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

export function formatDate(iso: string, lang: Locale): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang, { day: "numeric", month: "long", year: "numeric" });
}

/** Image used for link previews and the LinkedIn post. */
export function postImage(post: Post, lang: Locale): string {
  return post.customImage ? `/blog/${post.slug}-${lang}.png` : `/social/${lang}/${post.slug}/square.png`;
}
