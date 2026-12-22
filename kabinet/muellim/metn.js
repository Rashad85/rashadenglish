/* Sınaq mətnini suallara çevirir. Qaytarır: {sual, xeta} */
function metniOxu(metn) {
  const out = [], xeta = []; let q = null, mt = null, sahe = "h", mtAu = "";
  const bitir = () => {
    if (!q) return; const n = out.length + 1, x = m => xeta.push(`Sual ${n}: ${m}`);
    const a = (q.a || "").trim(), s = { h: q.h.trim(), b: q.b || 1 };
    ["s", "e"].forEach(k => { if (q[k] && q[k].trim()) s[k] = q[k].trim(); });
    if (q.mt) s.mt = q.mt; if (q.au) s.au = q.au;
    if (q.i.length) s.i = q.i; if (q.o.length) s.o = q.o;
    if (q.esse) { s.tip = "esse"; s.b = q.esse; }
    else if (q.o.length) {
      s.tip = "test"; s.a = q.ul.length ? q.ul.join("") : a.toUpperCase().replace(/[^A-H]/g, "");
      if (q.o.length < 2) x("ən azı iki variant lazımdır"); else if (!s.a) x("düzgün variant göstərilməyib"); else if (s.a.length > 1) x("yalnız bir variant düzgün ola bilər"); else if (s.a.charCodeAt(0) - 65 >= q.o.length) x(`${s.a} variantı yoxdur`);
    } else if (!a) { s.tip = "yazi"; s.a = ""; x("variant və ya «Cavab:» yoxdur"); }
    else if (q.i.length && /^[TFDS][\s,;TFDS]*$/i.test(a)) { s.tip = "tf"; s.a = a.toUpperCase().replace(/[^TFDS]/g, "").replace(/D/g, "T").replace(/S/g, "F"); if (s.a.length !== q.i.length) x(`${q.i.length} bənd var, amma ${s.a.length} cavab yazılıb`); }
    else if (q.i.length && /^[\d\s,;]+$/.test(a)) { s.tip = "reqem"; s.a = [...new Set(a.replace(/\D/g, ""))].sort().join(""); if ([...s.a].some(d => +d < 1 || +d > q.i.length)) x("cavabda olmayan bənd nömrəsi var"); }
    else { s.tip = "yazi"; s.a = a.split("|").map(v => v.trim()).filter(Boolean).join("|"); }
    if (!s.h) x("sualın mətni boşdur");
    out.push(s); q = null;
  };
  let bos = false;
  for (const xam of String(metn).replace(/\r/g, "").split("\n")) {
    const l = xam.trim(); let m;
    if (!l) { bos = true; if (mt !== null) mt += "\n"; continue; }
    const oncekiBos = bos; bos = false;
    if ((m = /^(?:mətn|metn|text)\s*:\s*(.*)$/i.exec(l))) { bitir(); mt = m[1]; continue; }
    if ((m = /^audio\s*:\s*(\S+)$/i.exec(l))) { if (q) q.au = m[1]; else mtAu = m[1]; continue; }
    /* Yeni sual yalnız növbəti nömrə ilə başlayır: 1. 2. 3. … */
    if ((m = /^(\d{1,3})\.\s*(.*)$/.exec(l)) && +m[1] === out.length + (q ? 2 : 1)) {
      bitir(); q = { h: m[2], s: "", e: "", i: [], o: [], ul: [], a: "" }; sahe = "h";
      if (mt !== null && mt.trim()) q.mt = mt.trim(); mt = null; if (mtAu) { q.au = mtAu; mtAu = ""; } continue;
    }
    if (mt !== null) { mt += (mt && !mt.endsWith("\n") ? "\n" : "") + l; continue; }
    if (!q) { xeta.push(`«${l.slice(0, 40)}» sətri heç bir suala aid deyil`); continue; }
    if ((m = /^(?:cavab|answer)\s*:\s*(.*)$/i.exec(l))) { q.a = m[1]; sahe = "x"; continue; }
    if ((m = /^[İIiı]̇?zah\s*:\s*(.*)$/i.exec(l))) { q.e = m[1]; sahe = "e"; continue; }
    if ((m = /^bal\s*:\s*([\d.,]+)$/i.exec(l))) { q.b = parseFloat(m[1].replace(",", ".")); continue; }
    if ((m = /^esse\s*:\s*([\d.,]+)$/i.exec(l))) { q.esse = parseFloat(m[1].replace(",", ".")); continue; }
    if (sahe !== "e" && (m = /^(\*?)\s*([A-H])\s*[).]\s*(.*)$/.exec(l)) && m[2].charCodeAt(0) - 65 === q.o.length) {
      let v = m[3], d = !!m[1]; if (/(^|[^*])\*$/.test(v)) { d = true; v = v.slice(0, -1).trim(); }
      q.o.push(v); if (d) q.ul.push(m[2]); sahe = "o"; continue;
    }
    if (sahe !== "e" && (m = /^(\d)\)\s*(.*)$/.exec(l)) && +m[1] === q.i.length + 1) { q.i.push(m[2]); sahe = "i"; continue; }
    if (sahe === "h") { q.s += (q.s ? "\n" : "") + l; }
    else if (sahe === "e") q.e += "\n" + l;
    else if (sahe === "i") q.i[q.i.length - 1] += " " + l;
    else if (sahe === "o") q.o[q.o.length - 1] += " " + l;
    else xeta.push(`Sual ${out.length + 1}: «${l.slice(0, 40)}» sətri anlaşılmadı`);
  }
  bitir(); if (mt !== null && mt.trim()) xeta.push("Mətndən sonra sual yoxdur");
  return { sual: out, xeta };
}
/* Saxlanmış sınağı redaktə üçün yenidən mətnə çevirir */
function metneCevir(sual) {
  return sual.map((s, k) => [
    s.mt && `Mətn: ${s.mt}\n`, s.mt && s.au && `Audio: ${s.au}`, `${k + 1}. ${s.h}`, !s.mt && s.au && `Audio: ${s.au}`, s.s,
    ...(s.i || []).map((v, i) => `${i + 1}) ${v}`), ...(s.o || []).map((v, i) => `${"ABCDEFGH"[i]}) ${v}${s.a === "ABCDEFGH"[i] ? " *" : ""}`),
    s.tip === "esse" ? `Esse: ${s.b}` : s.tip !== "test" && `Cavab: ${s.tip === "yazi" ? s.a.replace(/\|/g, " | ") : [...s.a].join(", ")}`,
    s.tip !== "esse" && s.b !== 1 && `Bal: ${s.b}`, s.e && `İzah: ${s.e}`
  ].filter(Boolean).join("\n")).join("\n\n");
}
const NUMUNE = `1. Choose the correct variant.
My sister ... to school by bus every day.
A) go
B) goes *
C) going
D) gone
E) is go
İzah: every day vərdişi göstərir: Present Simple, tək üçüncü şəxsdə -es.

2. Choose the correct variants.
1) much sugar
2) many money
3) a few apples
4) little water
Cavab: 1, 3, 4
İzah: money sayılmayandır: much money.

Mətn: Leyla lives in a small village near the mountains. She gets up at six o'clock because her school is far away. After school she helps her mother in the garden.

3. Read the text and mark the sentences True (T) or False (F).
1) Leyla lives in a big city.
2) Her school is far from her home.
3) She gets up early.
4) She helps her father after school.
Cavab: F, T, T, F

4. Complete the sentence with the correct form of the verb.
They ... (live) here since 2015.
Cavab: have lived | 've lived

5. Write an opinion paragraph: Should students wear a school uniform?
Esse: 5`;
