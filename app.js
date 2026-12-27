"use strict";
(() => {
const $ = s => document.querySelector(s);
const D = Object.fromEntries(DEVLETLER.map(d => [d.i, d])), P = Object.fromEntries(PARALAR.map(p => [p.i, p]));
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const say = (n, h = 2) => n.toLocaleString("tr-TR", {maximumFractionDigits: h});

/* ---- arama dizini ---- */
const sade = s => s.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{M}/gu, "").replace(/ı/g, "i").replace(/[’']/g, " ");
const ROMA = {1: "i", 2: "ii", 3: "iii", 4: "iv", 5: "v", 6: "vi"};
// "Fatih Sultan Mehmet", "2. Mehmet" ve "II. Mehmed" aynı sonucu verir
const YAZIM = [["mehmet", "mehmed"], ["ahmet", "ahmed"], ["mahmut", "mahmud"], ["murat", "murad"], ["beyazi[td]|bayezit", "bayezid"], ["hamit", "hamid"], ["mecit", "mecid"], ["resat", "resad"], ["vahdettin", "vahdeddin"]].map(([a, b]) => [RegExp(a, "g"), b]);
const ad = s => YAZIM.reduce((t, [a, b]) => t.replace(a, b), sade(s).replace(/\b([1-6])\.(?=\s|$)/g, (_, n) => ROMA[n] + "."));
const dizin = new Map(PARALAR.map(p => [p, " " + ad([D[p.d].a, D[p.d].y, p.h, p.d === "osmanli" && p.h && !/Kaime|bank|nakdiye/i.test(p.h) ? "sultan padişah" : "", p.a, p.t, p.y, p.m, p.p, p.r, p.s, p.ht && "hatıra", p.n ? "banknot kâğıt para" : "sikke madeni para"].filter(Boolean).join(" ").replace(/[()]/g, " "))]));
const uyar = (p, K) => K.every(k => dizin.get(p).includes(/^[iv]+\.$/.test(k) || /^\d+$/.test(k) ? " " + k : k));

/* ---- zaman çizgisi: en üstte bugün, aşağı indikçe geçmiş ---- */
const icerik = $("#icerik"), YIL = [...new Set(PARALAR.map(p => p.y))].sort((a, b) => b - a);
const BUGUN = ["p227", "p226", "p225", "p224", "p223", "p222b", "c5-lira", "w241", "w214", "w211", "w208", "w206", "w139"];
const alt = p => `${D[p.d].a}, ${p.a}${p.h ? ", " + p.h : ""}, ${p.t}`;
const mm = p => p.n ? p.w || 150 : p.c || (/akçe|mangır/i.test(p.a) ? 14 : 22);
// çizgide küçük para görünür, büyük para taşmaz diye fark yumuşatılır; gerçek boy pencerede yan yana gösterilir
const en = p => p.n ? (p.o < 1 ? 84 : 58 + mm(p) * .62) : 34 + mm(p) * 2.1;
const resim = p => `<img src="img/k/${p.i}.webp" alt="" loading="lazy" decoding="async" style="--w:${en(p).toFixed(0)};aspect-ratio:${p.o || p.q}">`;
const modern = p => p.n || p.d === "turkiye" || !p.h || /World Coin/.test(p.k) && p.d === "osmanli";
const kart = p => `<button type="button" class="kart${p.n && p.o >= 1 ? " kn" : ""}" data-p="${p.i}" style="--w:${en(p).toFixed(0)}">${resim(p)}<b>${esc(modern(p) ? p.a : p.h)}</b>${modern(p) ? p.d === "osmanli" && p.h ? `<span>${esc(p.h)}</span>` : "" : `<span>${esc(p.a)}</span>`}</button>`;
const tekli = p => `<button type="button" class="tekli" data-p="${p.i}"><span class="yer">${resim(p)}</span><span class="soz"><b>${esc(p.h && p.d !== "turkiye" ? p.h + ", " + p.a.toLocaleLowerCase("tr") : p.a)}</b>${p.s ? `<span>${esc(p.s)}</span>` : ""}</span></button>`;

function akce() {
  const L = [[1326, 1.15], [1431, 1.18], [1444, 1.06], [1451, 1.01], [1460, .96], [1470, .93], [1475, .77], [1481, .75], [1586, .38], [1618, .31]];
  return `<div class="sekil"><h4>Fatih akçeyi altı kez küçülttü</h4><ul class="paralar akceler">${L.map(([y, g]) => `<li${y > 1431 && y < 1500 ? ' class="on"' : ""}><img src="img/k/orhan.webp" alt="" loading="lazy" style="--w:${(Math.sqrt(g / 1.2) * 74).toFixed(0)}"><b>${y}</b>${say(g)} g</li>`).join("")}</ul><p>Devlet eski akçeyi toplayıp daha hafifini basıyor, aynı gümüşten daha çok para çıkarıyordu. Buna tağşiş denir. 1444 ile 1481 arasındaki altı akçe Fatih'indir. Çizimde tek bir akçe, her yılın ağırlığına göre küçültüldü.</p></div>`;
}
function kurus() {
  const L = [["n-mahmud1k", 1730, 26.48], ["n-mustafa3k", 1773, 19.29], ["n-mustafa4", 1807, 11.88], ["n-m2-7", 1810, 5.1], ["n-m2-24", 1829, 3.37], ["o003", 1844, 1.2]];
  return `<div class="sekil"><h4>Bir kuruşun 114 yılı</h4><ul class="paralar">${L.map(([i, y, g]) => `<li><button type="button" data-p="${i}" aria-label="${esc(alt(P[i]))}"><img src="img/k/${i}.webp" alt="" loading="lazy" style="--w:${(P[i].c * 3).toFixed(0)}"></button><b>${y}</b>${say(g, 1)} g</li>`).join("")}</ul><p>Hepsinin adı bir kuruş ve aralarındaki boy farkı gerçek. Aynı padişah bile paranın ölçüsünü defalarca değiştirdi: II. Mahmud'un kuruşunda 1808'de 5,9 gram, 1831'de yarım gram gümüş vardı. 1844'te para küçüldü ama ayarı düzeldi, içinde yeniden bir gram gümüş oldu.</p></div>`;
}
const SEKIL = {1844: [kurus, "osmanli"], 1481: [akce, "osmanli"]};

const deger = p => parseFloat(p.a.replace(/\./g, "").replace(",", ".")) || 0, yaklasik = L => L.every(p => /yüzyıl|dolay/.test(p.t));
function yil(y, L, sekil) {
  const G = new Map(); for (const p of L) G.has(p.d) ? G.get(p.d).push(p) : G.set(p.d, [p]);
  const S = [...G].sort((a, b) => (b[0] === "turkiye") - (a[0] === "turkiye") || b[1].length - a[1].length);
  return `<li class="yil" id="y${y}"><h3 class="no">${y}${yaklasik(L) ? "<small>dolayları</small>" : ""}</h3><div class="ic">${S.map(([d, H]) => `<div class="grup"><h4>${esc(D[d].a)}</h4>${H.length === 1 ? tekli(H[0]) : [H.filter(p => !p.n), H.filter(p => p.n)].filter(x => x.length).map(x => `<div class="tepsi">${x.sort((a, b) => a.n ? deger(b) - deger(a) : (b.c || 0) - (a.c || 0)).map(kart).join("")}</div>`).join("")}</div>`).join("")}${sekil}</div></li>`;
}
// Göktürk'ten Türkiye'ye uzanan çizgi: bozkır, Selçuklu kolu ve bugünkü Türkiye topraklarında kurulan devletler
const KOL = new Set("gokturk uygur turgis karahan selcuk iraksel rum danismend saltuklu mengucek ahlatsah inal artuk hamid ege eretna germiyan mentese burhan karaman candar saruhan karesi aydin karakoyun akkoyun osmanli turkiye".split(" "));
function ciz() {
  const q = $("#ara").value.trim(), K = q ? ad(q).split(/\s+/) : null, d = $("#devlet").value;
  $("#diger").disabled = !!d;
  const L = PARALAR.filter(p => (d ? p.d === d : $("#diger").checked || KOL.has(p.d)) && (!p.ht || $("#hatira").checked) && (!K || uyar(p, K))), Y = Map.groupBy ? Map.groupBy(L, p => p.y) : L.reduce((m, p) => m.set(p.y, [...m.get(p.y) || [], p]), new Map());
  let yz = null, h = "";
  for (const y of YIL) {
    const H = Y.get(y); if (!H) continue; const c = Math.floor(y / 100) * 100;
    if (c !== yz) { h += (yz === null ? "" : "</ol></section>") + `<section class="yuzyil" id="c${c}" tabindex="-1"><h2>${c}'ler</h2><ol>`; yz = c; }
    const s = SEKIL[y]; h += yil(y, H, s && !K && (!d || d === s[1]) ? s[0]() : "");
  }
  icerik.innerHTML = h ? h + "</ol></section>" : "";
  $("#giris").hidden = !!(K || d);
  const nav = $("#yuzyillar"); nav.innerHTML = [...icerik.querySelectorAll(".yuzyil")].map(s => `<a href="#${s.id}">${s.id.slice(1)}</a>`).join("");
  $("#sonuc").innerHTML = !K && !d ? "" : (d ? `<strong>${esc(D[d].a)}</strong><span>${esc(D[d].t)}. ${esc(D[d].y)}.</span>` : "") + `<span>${L.length ? `${q ? `“${esc(q)}” için ` : ""}${L.length} para` : `“${esc(q)}” için para bulunamadı. ${$("#diger").checked && $("#hatira").checked ? "" : "Yukarıdaki kutuları işaretleyip yeniden bakabilirsin. "}Devlet adı, hükümdar, yıl ya da “altın” gibi bir maden yazabilirsin.`}</span><button type="button" data-sil>Bütün paralara dön</button>`;
  $("#sayi").textContent = `${L.length} para`; $("#suz").classList.toggle("etkin", !!(K || d) || !$("#diger").checked || !$("#hatira").checked);
  izle();
}
const basa = () => scrollTo({top: 0, behavior: "instant"});
// telefonda arama ve kutular kayıp gider; Süz düğmesi onları olduğun yerde açar
$("#suz").onclick = () => { const a = $("#ust").classList.toggle("acik"); $("#suz").setAttribute("aria-expanded", a); };
let zaman; $("#ara").addEventListener("input", () => { clearTimeout(zaman); zaman = setTimeout(() => { ciz(); basa(); }, 120); });
$("#devlet").addEventListener("change", () => { ciz(); basa(); });
// kutu değişince bakılan yıl yerinde kalır
for (const k of ["#diger", "#hatira"]) $(k).addEventListener("change", () => {
  const bar = $("#ust").getBoundingClientRect().bottom, b = [...icerik.querySelectorAll(".yil")].find(e => e.getBoundingClientRect().bottom > bar + 20), y = b && +b.id.slice(1), t = b?.getBoundingClientRect().top, ust = !$("#giris").hidden && $("#giris").getBoundingClientRect().bottom > bar;
  ciz(); if (ust || !b) return;
  const Y = [...icerik.querySelectorAll(".yil")], e = Y.find(e => +e.id.slice(1) <= y) || Y.at(-1); if (e) scrollBy({top: e.getBoundingClientRect().top - (+e.id.slice(1) === y ? t : bar + 8), behavior: "instant"});
});
$("#sonuc").onclick = e => { if (e.target.closest("[data-sil]")) { $("#ara").value = $("#devlet").value = ""; ciz(); basa(); $("#ara").focus({preventScroll: true}); } };
document.addEventListener("click", e => { const b = e.target.closest("main [data-p],#giris [data-p]"); if (b) ac(b.dataset.p); });

/* ---- yüzyıl çubuğu ---- */
let goz; const dik = matchMedia("(min-width:1000px)");
function izle() {
  goz?.disconnect(); isaretle(icerik.querySelector(".yuzyil")?.id);
  const Y = [...icerik.querySelectorAll(".yuzyil")];
  goz = new IntersectionObserver(() => isaretle((Y.findLast(c => c.getBoundingClientRect().top <= innerHeight * .35) || Y[0])?.id), {rootMargin: "-35% 0px -65% 0px"});
  Y.forEach(c => goz.observe(c));
}
function isaretle(i) {
  const nav = $("#yuzyillar");
  for (const a of nav.children) { const s = a.hash === "#" + i; s ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); if (s && !dik.matches) nav.scrollTo({left: a.offsetLeft - nav.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2, behavior: "instant"}); }
}

/* ---- tek para ---- */
const pen = $("#para"); let sus = false;
const ok = d => `<svg viewBox="0 0 12 18" aria-hidden="true"><path d="${d < 0 ? "M9.500 2 2.500 9l7 7" : "m2.500 2 7 7-7 7"}"/></svg>`;
function sira(p) { const L = [...new Set([...icerik.querySelectorAll(".kart,.tekli")].map(b => b.dataset.p))]; return L.includes(p.i) ? L : [...PARALAR].sort((a, b) => b.y - a.y).map(x => x.i); }
// bugünkü 1 lira ya da 200 lira ile gerçek oranda yan yana
function kiyas(p) {
  const r = p.n ? P.p227 : P.w241; if (!mmVar(p) || p.i === r.i) return ""; const k = p.n ? .62 : 2.5, im = x => `<figure><img src="img/k/${x.i}.webp" alt="" style="--w:${((x.w || x.c) * (x.o < 1 ? x.o : 1) * k).toFixed(0)}"><figcaption>${x === r ? "Bugünkü " + x.a : "Bu para"}</figcaption></figure>`;
  return `<div class="kiyas" role="img" aria-label="Gerçek boy karşılaştırması">${im(p)}${im(r)}<p>İkisi gerçek boy oranında</p></div>`;
}
const mmVar = p => p.n ? p.w : p.c;
function boy(p) {
  if (p.c) return say(p.c, 1) + " mm";
  return p.w ? `${p.w} × ${p.hb} mm` : "";
}
function goster(p) {
  const d = D[p.d], L = sira(p), n = L.indexOf(p.i), v = "img/" + p.i, yuz = (y, t) => `<figure><img src="${v}-${y}.webp" alt="${esc(alt(p))}, ${t.toLocaleLowerCase("tr")}"${p.o ? ` style="aspect-ratio:${p.o}"` : ""}><figcaption>${t}</figcaption></figure>`;
  const B = [["Boyu", boy(p)], ["Ağırlığı", p.g && say(p.g) + " gram"], ["Madeni", p.m], ["Basıldığı yer", p.p], ["Arka yüzünde", p.r], ["O yıl alırdı", p.e && `${say(p.e)} kilo ekmek`], ["Türü", p.ht && "Hatıra parası"], ["Fotoğraf", p.k + (p.tek ? " (arka yüzü bulunamadı)" : "")]].filter(x => x[1]);
  pen.innerHTML = `<div class="pust"><button type="button" class="yon" data-git="${L[n - 1] || ""}" ${n > 0 ? "" : "disabled"} aria-label="Daha yeni para">${ok(-1)}<span>Daha yeni</span></button><output>${n + 1} / ${L.length}</output><button type="button" class="yon" data-git="${L[n + 1] || ""}" ${n < L.length - 1 ? "" : "disabled"} aria-label="Daha eski para"><span>Daha eski</span>${ok(1)}</button>
    <button type="button" class="kapat" autofocus>Kapat<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m1.500 1.500 9 9m0-9-9 9"/></svg></button></div>
  <div class="pic"><div class="yuzler${p.n ? " kagit" : ""}${p.o < 1 ? " dik" : ""}" style="--o:${p.o || 1}">${yuz("a", "Ön yüz")}${p.tek ? "" : yuz("b", "Arka yüz")}</div>
    <div class="pyazi"><h2 id="pdevlet">${esc(d.a)}</h2><p class="ne">${esc(d.t)}. ${esc(d.y)}.</p><h3>${esc(p.a)}${p.h && p.h !== d.a ? ", " + esc(p.h) : ""}, ${esc(p.t)}</h3>${p.s ? `<p class="hik">${esc(p.s)}</p>` : ""}<dl>${B.map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join("")}</dl>${kiyas(p)}</div></div>`;
  if (!pen.open) pen.showModal(); pen.scrollTop = 0; pen.dataset.i = p.i;
}
function ac(i) { history.pushState({p: 1}, "", "#para-" + i); goster(P[i]); }
function git(i) { if (!i) return; const s = document.activeElement?.closest?.(".yon")?.getAttribute("aria-label"); history.replaceState(history.state, "", "#para-" + i); goster(P[i]); const b = s && pen.querySelector(`[aria-label="${s}"]`); (b && !b.disabled ? b : pen.querySelector(".kapat")).focus(); }
pen.addEventListener("click", e => { const g = e.target.closest("[data-git]"); if (g) git(g.dataset.git); else if (e.target.closest(".kapat")) pen.close(); });
pen.addEventListener("keydown", e => { if (e.altKey || e.ctrlKey || e.metaKey) return; const k = {ArrowLeft: 0, ArrowRight: 1}[e.key]; if (k !== undefined) { e.preventDefault(); git(pen.querySelectorAll(".yon")[k].dataset.git); } });
let tx = null, ty; pen.addEventListener("touchstart", e => { tx = e.touches.length === 1 ? e.touches[0].clientX : null; ty = e.touches[0].clientY; }, {passive: true});
pen.addEventListener("touchend", e => { if (tx === null) return; const x = e.changedTouches[0].clientX - tx, y = e.changedTouches[0].clientY - ty; tx = null; if (Math.abs(x) > 60 && Math.abs(x) > 2 * Math.abs(y) && (visualViewport?.scale ?? 1) === 1) git(pen.querySelectorAll(".yon")[x < 0 ? 1 : 0].dataset.git); }, {passive: true});
pen.addEventListener("close", () => {
  const b = icerik.querySelector(`[data-p="${pen.dataset.i}"]`); setTimeout(() => b?.focus({preventScroll: false}), 60);
  if (sus) { sus = false; return; }
  if (history.state?.p) history.back(); else history.replaceState(null, "", location.pathname + location.search);
});
function esle() {
  const m = /^#para-(.+)$/.exec(location.hash), p = m && Object.hasOwn(P, m[1]) && P[m[1]];
  if (p) goster(p); else if (pen.open) { sus = true; pen.close(); }
}
addEventListener("popstate", esle);

/* ---- koyu mod: sistem ayarını izler, düğme yalnız bu siteyi değiştirir ---- */
const meta = $('meta[name="color-scheme"]'), sistem = matchMedia("(prefers-color-scheme:dark)");
const koyuMu = () => meta.content === "dark" || (meta.content !== "light" && sistem.matches);
const temaYaz = () => $("#tema").setAttribute("aria-label", koyuMu() ? "Açık moda geç" : "Koyu moda geç");
$("#tema").onclick = () => {
  const h = koyuMu() ? "light" : "dark", ayni = (h === "dark") === sistem.matches; meta.content = ayni ? "light dark" : h;
  try { ayni ? localStorage.removeItem("color-scheme") : localStorage.setItem("color-scheme", h); } catch {}
  temaYaz();
};
sistem.addEventListener("change", temaYaz);
addEventListener("storage", e => { if (e.key === "color-scheme" || e.key === null) { meta.content = e.newValue ?? "light dark"; temaYaz(); } });
temaYaz();

/* ---- açılış ---- */
const say2 = d => PARALAR.filter(p => p.d === d).length;
$("#devlet").insertAdjacentHTML("beforeend", [...DEVLETLER].sort((a, b) => (b.i === "turkiye") - (a.i === "turkiye") || (b.i === "osmanli") - (a.i === "osmanli") || a.a.localeCompare(b.a, "tr")).map(d => `<option value="${d.i}">${esc(d.a)} (${say2(d.i)})</option>`).join(""));
$("#devlet").value = ""; $("#diger").checked = $("#hatira").checked = true;
$("#ozet").textContent = `Bugün cebindeki liradan başla, aşağı indikçe geçmişe git. 1400 yıl, ${DEVLETLER.length} devlet, ${PARALAR.length} para. Paralar ilk çıktıkları yılda duruyor.`;
$("#cep").innerHTML = [BUGUN.slice(0, 6), BUGUN.slice(6)].map(L => `<div class="tepsi">${L.map(i => kart(P[i])).join("")}</div>`).join("");
ciz();
if (/^#[cy]\d+$/.test(location.hash)) document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior: "instant"});
esle();
})();
