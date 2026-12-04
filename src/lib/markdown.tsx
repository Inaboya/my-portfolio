import { Fragment, type ReactNode } from "react";

// A tiny, safe Markdown renderer for "Ask about David" answers: paragraphs, bullet and
// numbered lists, **bold**, *italic*, `code` and [links](https://…). Builds
// React nodes directly — never sets innerHTML.

const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|\*[^*\s][^*]*\*|https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+)/g;

function safeHref(url: string): string | null {
  if (/^mailto:/i.test(url)) return url;
  if (/^\/(?!\/)/.test(url)) return url; // same-site path, e.g. the CV PDF
  if (/^#[\w-]+$/.test(url)) return url; // in-page link, e.g. #book
  try {
    const u = new URL(url);
    return u.protocol === "https:" || u.protocol === "http:" ? u.href : null;
  } catch {
    return null;
  }
}

function link(href: string, label: ReactNode, key: number) {
  const external = /^https?:/i.test(href);
  const file = /\.pdf$/i.test(href);
  return (
    <a
      key={key}
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...(file ? { download: href.split("/").pop() } : {})}
      className="text-green underline decoration-green/40 underline-offset-2 hover:decoration-green"
    >
      {label}
    </a>
  );
}

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of text.matchAll(INLINE)) {
    const token = m[0];
    const start = m.index ?? 0;
    if (start > last) out.push(text.slice(last, start));
    last = start + token.length;

    if (token.startsWith("**")) {
      out.push(<strong key={k++} className="font-semibold text-text">{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("`")) {
      out.push(<code key={k++} className="rounded bg-white/5 px-1 font-mono text-[0.85em]">{token.slice(1, -1)}</code>);
    } else if (token.startsWith("[")) {
      const [, label, url] = token.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/) ?? [];
      const href = url ? safeHref(url) : null;
      out.push(href ? link(href, label, k++) : label);
    } else if (token.startsWith("*")) {
      out.push(<em key={k++}>{token.slice(1, -1)}</em>);
    } else if (token.includes("@") && !token.startsWith("http")) {
      out.push(link(`mailto:${token.replace(/\.$/, "")}`, token, k++));
    } else {
      const clean = token.replace(/[.,;:]$/, "");
      const href = safeHref(clean);
      out.push(href ? link(href, clean, k++) : clean);
      if (clean.length < token.length) out.push(token.slice(clean.length));
    }
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ text }: { text: string }) {
  const blocks: ReactNode[] = [];
  const lines = text.split("\n");
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    const bullet = /^\s*[-*•]\s+/;
    const numbered = /^\s*\d+[.)]\s+/;
    if (bullet.test(line) || numbered.test(line)) {
      const ordered = numbered.test(line);
      const re = ordered ? numbered : bullet;
      const items: string[] = [];
      while (i < lines.length && re.test(lines[i])) items.push(lines[i++].replace(re, ""));
      const List = ordered ? "ol" : "ul";
      blocks.push(
        <List key={key++} className={`my-2 flex flex-col gap-1 pl-5 ${ordered ? "list-decimal" : "list-disc"} marker:text-green/70`}>
          {items.map((item, j) => (
            <li key={j}>{inline(item)}</li>
          ))}
        </List>,
      );
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !bullet.test(lines[i]) && !numbered.test(lines[i])) {
      para.push(lines[i++].replace(/^#+\s*/, ""));
    }
    blocks.push(
      <p key={key++} className="my-2 first:mt-0 last:mb-0">
        {para.map((p, j) => (
          <Fragment key={j}>
            {j > 0 && <br />}
            {inline(p)}
          </Fragment>
        ))}
      </p>,
    );
  }
  return <>{blocks}</>;
}
