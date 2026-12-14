// LIFE OS vault · interactive multiple-choice questions, one card per question (choose → Submit → see right/wrong)
// dv.view(base + "Scripts/quiz", { source: "path/to/questions.md" })  (no source = this note)
// source format: "- [ ] **A1.** question  a) … b) …" then "> [!success]- Answer" / "> **a, c.** explanation"
const root = dv.container; root.innerHTML = "";
const h = (tag, attrs, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs || {})) { if (k === "style") e.style.cssText = v; else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else if (v !== false && v != null) e.setAttribute(k, v === true ? "" : v); } for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c))); return e; };
const srcPath = (input && input.source) ? (app.metadataCache.getFirstLinkpathDest(input.source, dv.current().file.path) || app.vault.getAbstractFileByPath(input.source)) : app.vault.getAbstractFileByPath(dv.current().file.path);
if (!srcPath) { root.append(h("div", {}, "⚠️ Question file not found: " + input.source)); return; }
const text = await app.vault.read(srcPath);
const STORE = "zz-quiz2:" + srcPath.path;
const load = () => { try { return JSON.parse(localStorage.getItem(STORE) || "{}"); } catch (e) { return {}; } };
const save = v => { try { localStorage.setItem(STORE, JSON.stringify(v)); } catch (e) { } };
const md = (el, s) => { el.innerHTML = ""; const tmp = dv.el("div", s || ""); el.append(tmp); return tmp; };

// ---- parse ----
const lines = text.split("\n"), Q = [], intro = [];
let section = "", part = "", started = false;
const qRe = /^- \[[ xX]\] \*\*([A-Z]\d+)\.\*\*\s*(.*)$/;
for (let i = 0; i < lines.length; i++) {
  const L = lines[i];
  if (/^## /.test(L)) { part = L.replace(/^## /, "").trim(); section = part; started = true; continue; }
  if (/^### /.test(L)) { section = L.replace(/^### /, "").trim(); continue; }
  const m = qRe.exec(L);
  if (!m) { if (started && !Q.some(q => q.section === section) && L.trim() && !/^---$/.test(L.trim())) intro.push({ section, line: L }); continue; }
  const body = [m[2]]; let j = i + 1;
  while (j < lines.length && !/^> \[!success\]/.test(lines[j]) && !qRe.test(lines[j]) && !/^#{2,3} /.test(lines[j])) { body.push(lines[j]); j++; }
  let ans = "";
  if (j < lines.length && /^> \[!success\]/.test(lines[j])) { j++; const a = []; while (j < lines.length && /^>/.test(lines[j])) { a.push(lines[j].replace(/^>\s?/, "")); j++; } ans = a.join("\n"); }
  const joined = body.map(s => s.replace(/^\s+/, "")).join("\n");
  const firstOpt = joined.search(/(^|\s)a\)\s/);
  if (firstOpt < 0) { i = j - 1; continue; }
  const stem = joined.slice(0, firstOpt).trim(), parts = joined.slice(firstOpt).split(/(?:^|\s)([a-e])\)\s/).slice(1);
  const opts = []; for (let k = 0; k + 1 < parts.length; k += 2) opts.push({ id: parts[k], text: parts[k + 1].replace(/\s+/g, " ").trim() });
  const bm = /\*\*(.+?)\*\*/.exec(ans); let correct = [];
  if (bm) { const head = bm[1].split(/[.(]/)[0]; correct = /none/i.test(bm[1]) ? [] : [...new Set(head.match(/\b[a-e]\b/g) || [])]; }
  if (opts.length >= 2) Q.push({ id: m[1], part, section, stem, opts, correct, answerHead: bm ? bm[1] : "", expl: ans.replace(/\*\*(.+?)\*\*/, "").trim() });
  i = j - 1;
}

// ---- styles ----
root.append(h("style", {}, `
.zzq-card{border:1px solid var(--background-modifier-border);border-radius:12px;padding:12px 14px;margin:10px 0;background:var(--background-secondary)}
.zzq-card.right{border-color:#2e9e5b}.zzq-card.wrong{border-color:#d24343}
.zzq-head{display:flex;gap:8px;align-items:baseline;justify-content:space-between}
.zzq-opt{display:flex!important;gap:10px;align-items:flex-start;justify-content:flex-start!important;width:100%;text-align:left;padding:8px 12px!important;margin:5px 0;border-radius:10px!important;border:2px solid var(--background-modifier-border)!important;background:var(--background-primary)!important;cursor:pointer;height:auto!important;white-space:normal!important;font-size:.98em;line-height:1.4;box-shadow:none!important}
.zzq-opt:hover{border-color:var(--interactive-accent)!important}
.zzq-opt.sel{border-color:var(--interactive-accent)!important;background:color-mix(in srgb,var(--interactive-accent) 14%,var(--background-primary))!important}
.zzq-opt.ok{border-color:#2e9e5b!important;background:color-mix(in srgb,#2e9e5b 18%,var(--background-primary))!important}
.zzq-opt.bad{border-color:#d24343!important;background:color-mix(in srgb,#d24343 18%,var(--background-primary))!important}
.zzq-opt.miss{border-color:#2e9e5b!important;border-style:dashed!important}
.zzq-letter{font-weight:800;min-width:22px}
.zzq-tag{font-size:.8em;padding:1px 8px;border-radius:999px;background:var(--background-modifier-hover);white-space:nowrap}
.zzq-res{margin-top:8px;padding:8px 12px;border-radius:10px}
.zzq-res p{margin:4px 0}
.zzq-sum{position:sticky;top:0;z-index:5;border:1px solid var(--background-modifier-border);border-radius:12px;padding:8px 12px;background:var(--background-primary);display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between}
`));

// ---- summary bar ----
const results = load();
const sum = h("div", { class: "zzq-sum" }); root.append(sum);
const filterSel = h("select", {}, h("option", { value: "all" }, "Show all"), h("option", { value: "wrong" }, "Only the ones I got wrong"), h("option", { value: "new" }, "Only not tried yet"));
const sumTxt = h("span", { style: "font-weight:700" });
const resetBtn = h("button", { onclick: () => { if (!confirm("Clear all your answers?")) return; for (const k of Object.keys(results)) delete results[k]; save(results); cards.forEach(c => c.reset()); updateSum(); } }, "Reset all");
sum.append(sumTxt, h("div", { style: "display:flex;gap:6px;flex-wrap:wrap" }, filterSel, resetBtn));
const updateSum = () => { const r = Object.values(results).filter(x => x && x.ok === true).length, w = Object.values(results).filter(x => x && x.ok === false).length; sumTxt.textContent = `✅ ${r} right · ❌ ${w} wrong · ${Q.length - r - w} open (of ${Q.length})`; };
filterSel.addEventListener("change", () => cards.forEach(c => c.applyFilter(filterSel.value)));

// ---- question cards ----
const cards = [];
let lastSec = null;
const secHeads = new Map();
for (const q of Q) {
  if (q.section !== lastSec) {
    lastSec = q.section;
    const hd = h("h3", { style: "margin-top:1.4em" }, q.section); root.append(hd); secHeads.set(q.section, hd);
    const extra = intro.filter(x => x.section === q.section).map(x => x.line).join("\n"); if (extra.trim()) { const d = h("div", { style: "font-size:.9em;color:var(--text-muted)" }); root.append(d); md(d, extra); }
  }
  const card = h("div", { class: "zzq-card" });
  const picked = new Set(); let submitted = false;
  const head = h("div", { class: "zzq-head" }, h("div", { style: "font-weight:700" }, `${q.id}.`), h("span", { class: "zzq-tag" }, q.correct.length > 1 ? "more than one answer" : "pick the right one(s)"));
  const stem = h("div", { style: "margin:4px 0 6px" }); md(stem, q.stem);
  const optBtns = q.opts.map(o => {
    const b = h("button", { class: "zzq-opt", onclick: () => { if (submitted) return; picked.has(o.id) ? picked.delete(o.id) : picked.add(o.id); b.classList.toggle("sel", picked.has(o.id)); submit.textContent = picked.size ? "Submit" : "Submit (none of them)"; } }, h("span", { class: "zzq-letter" }, o.id + ")"), h("span", { class: "zzq-txt" }, o.text), h("b", { class: "zzq-mark" }));
    b.dataset.id = o.id; return b;
  });
  const res = h("div", { class: "zzq-res", style: "display:none" });
  const submit = h("button", { class: "mod-cta" }, "Submit (none of them)");
  const again = h("button", { style: "display:none" }, "↻ Try again");
  const show = (ok, chosen) => {
    submitted = true; card.classList.toggle("right", ok); card.classList.toggle("wrong", !ok);
    for (const b of optBtns) {
      const id = b.dataset.id, isC = q.correct.includes(id), isP = chosen.has(id);
      b.className = "zzq-opt" + (isC && isP ? " ok" : isP && !isC ? " bad" : isC ? " miss" : "");
      b.querySelector(".zzq-mark").textContent = isC ? (isP ? " ✅" : "  ← this was correct too") : isP ? " ❌" : "";
    }
    res.style.display = ""; res.style.background = `color-mix(in srgb,${ok ? "#2e9e5b" : "#d24343"} 14%,transparent)`;
    res.innerHTML = ""; res.append(h("div", { style: "font-weight:800" }, ok ? "✅ Correct!" : "❌ Not quite. ", ok ? null : h("span", { style: "font-weight:400" }, `Right answer: ${q.correct.length ? q.correct.join(", ") : "none of the options"}`)));
    const ex = h("div"); res.append(ex); md(ex, (q.answerHead ? "**" + q.answerHead + "** " : "") + q.expl);
    submit.style.display = "none"; again.style.display = "";
  };
  submit.addEventListener("click", () => {
    const ok = q.correct.length === picked.size && q.correct.every(c => picked.has(c));
    results[q.id] = { ok, picked: [...picked] }; save(results); show(ok, picked); updateSum();
  });
  const reset = () => {
    submitted = false; picked.clear(); card.classList.remove("right", "wrong");
    for (const b of optBtns) { b.className = "zzq-opt"; b.querySelector(".zzq-mark").textContent = ""; }
    res.style.display = "none"; submit.style.display = ""; submit.textContent = "Submit (none of them)"; again.style.display = "none";
  };
  again.addEventListener("click", () => { delete results[q.id]; save(results); reset(); updateSum(); });
  card.append(head, stem, ...optBtns, h("div", { style: "display:flex;gap:8px;margin-top:8px" }, submit, again), res);
  root.append(card);
  const prev = results[q.id]; if (prev && typeof prev === "object") show(prev.ok, new Set(prev.picked || []));
  cards.push({ reset, applyFilter: f => { const r = results[q.id]; card.style.display = f === "wrong" ? (r && r.ok === false ? "" : "none") : f === "new" ? (!r ? "" : "none") : ""; } });
}
updateSum();
