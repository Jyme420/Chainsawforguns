// Turns content/course/*.md and content/guide/*.md into supabase/lessons.sql.
// Run: node scripts/build-lessons-sql.mjs   Then paste supabase/lessons.sql into the Supabase SQL Editor.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const q = (s) => `$tic$${s}$tic$`;
const rows = [];
for (const product of ["course", "guide"]) {
  const dir = `content/${product}`;
  readdirSync(dir).filter((f) => f.endsWith(".md")).sort().forEach((file, m) => {
    const text = readFileSync(`${dir}/${file}`, "utf8");
    const module = text.match(/^# (.+)$/m)[1].trim();
    const parts = text.split(/^## /m).slice(1);
    parts.forEach((part, i) => {
      const lines = part.split("\n");
      const title = lines.shift().trim();
      let description = "";
      while (lines.length && !lines[0].trim()) lines.shift();
      if (lines[0]?.startsWith("> ")) description = lines.shift().slice(2).trim();
      const body = lines.join("\n").trim();
      rows.push({ product, module, position: (m + 1) * 100 + i + 1, title, description, body });
    });
  });
}

let sql = `-- Trees Into Cashflow course material. Paste all of this into Supabase > SQL Editor and click Run.
-- Safe to run again: it updates lessons with the same title and keeps any videos you uploaded.
alter table public.lessons add column if not exists body text;

-- Remove the old placeholder lessons that never got a video.
delete from public.lessons where video_path is null and title in (
  'Your starter gear list','Blake''s hitch and figure eight','Throwline and your first ascent','Limb walking and redirects',
  'Clean pruning cuts','Lowering limbs safely','Finding and pricing jobs','Start here');

`;
for (const r of rows) {
  sql += `update public.lessons set module=${q(r.module)}, position=${r.position}, description=${q(r.description)}, body=${q(r.body)} where product_id='${r.product}' and title=${q(r.title)};
insert into public.lessons (product_id, module, position, title, description, body)
select '${r.product}', ${q(r.module)}, ${r.position}, ${q(r.title)}, ${q(r.description)}, ${q(r.body)}
where not exists (select 1 from public.lessons where product_id='${r.product}' and title=${q(r.title)});

`;
}
writeFileSync("supabase/lessons.sql", sql);
console.log(`${rows.filter((r) => r.product === "course").length} course lessons, ${rows.filter((r) => r.product === "guide").length} guide chapters -> supabase/lessons.sql`);
