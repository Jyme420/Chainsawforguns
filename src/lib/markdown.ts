// A small Markdown renderer for lesson text: headings, paragraphs, lists, checklists,
// tables, quotes and **bold**. Everything is HTML-escaped first, so lesson text can't inject code.
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const safeUrl = (u: string) => (/^(https:\/\/|\/(?!\/))/.test(u) ? u : "#");
const inline = (s: string) => esc(s)
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => {
    const url = safeUrl(u.replace(/&amp;/g, "&"));
    const ext = url.startsWith("https://");
    return `<a href="${esc(url)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`;
  })
  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");

export function renderMarkdown(md: string, opts: { figPrefix?: string } = {}): string {
  let fig = 0;
  const figLabel = () => `Figure ${opts.figPrefix ? opts.figPrefix : ""}${opts.figPrefix ? String.fromCharCode(97 + fig++) : ++fig}`;
  const lines = md.replace(/\r/g, "").split("\n");
  const out: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    let m;
    if ((m = line.match(/^(#{1,4})\s+(.*)$/))) {
      const level = Math.min(4, m[1].length + 1);
      out.push(`<h${level}>${inline(m[2])}</h${level}>`); i++; continue;
    }
    if ((m = line.match(/^!(video)?\[([^\]]*)\]\(([^)\s]+)\)\s*$/))) {
      const url = esc(safeUrl(m[3])), cap = inline(m[2]);
      const media = m[1]
        ? `<video src="${url}" poster="${url.replace(/\.mp4$/, ".jpg")}" controls playsinline muted loop preload="none"></video>`
        : `<img src="${url}" alt="${esc(m[2])}" loading="lazy">`;
      out.push(`<figure class="${m[1] ? "fig vid" : "fig"}">${media}<figcaption><b>${m[1] ? "Video" : figLabel()}.</b> ${cap}</figcaption></figure>`);
      i++; continue;
    }
    if (line.startsWith(">")) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].startsWith(">")) buf.push(lines[i++].replace(/^>\s?/, ""));
      const text = buf.join(" ");
      const kind = /^\*\*Safety/i.test(text) ? "safety" : /^\*\*Watch/i.test(text) ? "watch" : "note";
      const shown = kind === "note" ? text : text.replace(/^\*\*[^*]+:\*\*\s*/, "");
      out.push(`<blockquote class="${kind}">${inline(shown)}</blockquote>`); continue;
    }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        const cells = lines[i++].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        if (!cells.every((c) => /^:?-+:?$/.test(c))) rows.push(cells);
      }
      const [head, ...body] = rows;
      out.push(`<div class="table"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${
        body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      continue;
    }
    if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      const ordered = /^\s*\d+\./.test(line);
      const items: string[] = [];
      let check = false;
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
        let t = lines[i++].replace(/^\s*([-*]|\d+\.)\s+/, "");
        const c = t.match(/^\[( |x)\]\s+(.*)$/i);
        if (c) { check = true; t = c[2]; items.push(`<li><label><input type="checkbox"${c[1].toLowerCase() === "x" ? " checked" : ""}> ${inline(t)}</label></li>`); }
        else items.push(`<li>${inline(t)}</li>`);
      }
      const tag = ordered ? "ol" : "ul";
      out.push(`<${tag}${check ? ' class="checklist"' : ""}>${items.join("")}</${tag}>`);
      continue;
    }
    const buf: string[] = [lines[i++]];
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|>|\||!|\s*([-*]|\d+\.)\s)/.test(lines[i])) buf.push(lines[i++]);
    out.push(`<p>${inline(buf.join(" "))}</p>`);
  }
  return out.join("\n");
}
