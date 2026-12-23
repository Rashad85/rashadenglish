/* Kabinet və müəllim paneli üçün ortaq hissə */
const $ = i => document.getElementById(i);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const fmt = v => esc(v).replace(/__(.+?)__/g, "<u>$1</u>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const LS = {
  get(k, s = localStorage) { try { return s.getItem(k); } catch { return null; } },
  set(k, v, s = localStorage) { try { s.setItem(k, v); } catch {} },
  del(k, s = localStorage) { try { s.removeItem(k); } catch {} }
};
const gun = s => { const m = /^(\d{4})-(\d\d)-(\d\d)(?: (\d\d:\d\d))?/.exec(s || ""); return m ? `${m[3]}.${m[2]}.${m[1]}${m[4] ? ", " + m[4] : ""}` : ""; };
async function api(a, d = {}, cehd = 3) {
  for (let k = 1; ; k++) {
    let j;
    try {
      const c = new AbortController(), t = setTimeout(() => c.abort(), 45000);
      try {
        const r = await fetch(RN_API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ ...d, a }), signal: c.signal });
        j = await r.json();
      } finally { clearTimeout(t); }
    } catch { j = { ok: false, kod: "sebeke", xeta: "Serverlə əlaqə alınmadı. İnterneti yoxla və yenidən cəhd et." }; }
    if (j.ok) return j;
    if (k < cehd && (j.kod === "mesgul" || j.kod === "sebeke")) { await new Promise(r => setTimeout(r, 1200 * k + Math.random() * 1500)); continue; }
    const e = new Error(j.xeta); e.kod = j.kod; throw e;
  }
}
/* Düyməni sorğu bitənə qədər bağlayır */
async function mesgul(b, f) { const h = b.innerHTML; b.disabled = true; b.textContent = "Gözlə…"; try { return await f(); } finally { b.disabled = false; b.innerHTML = h; } }
/* Ballar serverdə tapşırıq sayı ilə saxlanır, ekranda 100 ballıq sistemlə göstərilir (30 tapşırıq → hərəsi 100/30) */
const yuz = (x, m) => x === "" || !+m ? "" : Math.round(+x * 10000 / +m) / 100;
const HERF = "ABCDEFGH";
/* c: verilən cavab; r=true: düzgün cavabla birlikdə təhlil */
function sualHTML(s, k, c, r, maks) {
  let h = "";
  if (s.mt) h += `<div class="mt">${fmt(s.mt)}</div>`;
  const cls = r ? " rv " + (s.tip === "esse" ? "" : s.bal >= s.b ? "y" : "n") : "";
  h += `<article class="q${cls}" id="q${k}" data-k="${k}"><p class="h"><b>${k + 1}.</b>${fmt(s.h)}</p>`;
  if (s.au) h += `<audio controls preload="none" src="${esc(s.au)}"></audio>`;
  if (s.s) h += `<p class="s">${fmt(s.s)}</p>`;
  if (s.i && (r || s.tip !== "tf")) h += `<ol>${s.i.map(v => `<li>${fmt(v)}</li>`).join("")}</ol>`;
  if (r && s.o) h += `<ol class="ol">${s.o.map((o, i) => `<li>${HERF[i]}) ${fmt(o)}</li>`).join("")}</ol>`;
  if (r) {
    const g = v => s.tip === "test" ? (v ? `${v}) ${fmt(s.o[HERF.indexOf(v)])}` : "") : s.tip === "reqem" ? esc(v.split("").join(", ")) : s.tip === "tf" ? esc(v.replace(/-/g, "–").split("").map((x, i) => `${i + 1}${x}`).join(", ")) : esc(v.split("|")[0]);
    if (s.tip === "esse") h += `<div class="iz">${esc(c) || "Yazılmayıb"}</div>`;
    else h += `<p class="cv c1">Cavab: <b>${c ? g(c) : "boş"}</b> · ${maks ? yuz(s.bal, maks) : s.bal} bal</p>${s.bal < s.b ? `<p class="cv">Düzgün cavab: <b>${g(s.a)}</b></p>` : ""}`;
    if (s.e) h += `<div class="iz">${fmt(s.e)}</div>`;
  } else {
    const b = (v, t, on) => `<button type="button" data-v="${v}" aria-pressed="${on}"><i>${v}</i>${t}</button>`;
    if (s.tip === "test") h += `<div class="op" role="group" aria-label="Variantlar">${s.o.map((o, i) => b(HERF[i], `<span>${fmt(o)}</span>`, c === HERF[i])).join("")}</div>`;
    if (s.tip === "reqem") h += `<p class="mu" style="margin-top:12px">Düzgün olanların hamısını seç:</p><div class="op nums" role="group" aria-label="Rəqəmlər">${s.i.map((_, i) => b(i + 1, "", (c || "").includes(i + 1))).join("")}</div>`;
    if (s.tip === "tf") h += `<div style="margin-top:12px">${s.i.map((v, i) => `<div class="tf" data-i="${i}"><span>${i + 1}. ${fmt(v)}</span><div class="op" role="group" aria-label="Doğru və ya səhv">${b("T", "", (c || "")[i] === "T")}${b("F", "", (c || "")[i] === "F")}</div></div>`).join("")}</div>`;
    if (s.tip === "yazi") h += `<label style="margin:12px 0 0">Cavab<input data-w maxlength="300" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(c)}"></label>`;
    if (s.tip === "esse") h += `<label style="margin:12px 0 0">Mətnini yaz <small data-n>${soz(c)} söz</small><textarea data-w maxlength="5000" spellcheck="false">${esc(c)}</textarea></label>`;
  }
  return h + "</article>";
}
const soz = t => (String(t || "").match(/[^\s]*[\p{L}\p{N}][^\s]*/gu) || []).length;
