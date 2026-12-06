import { ugLang, ugSetLang, L, LP, ugApplyStatic, ugTranslateDOM, hiNum, hiRef, ugTranslateDigits } from "./content-i18n.js";
import "./content-trans1.js";
import "./content-trans2.js";
import "./content-trans3.js";
import "./content-concepts.js";
import "./content-guides.js";
import "./content-days.js";
import "./i18n-chrome.js";
import "./content-hi-a.js";
import "./content-hi-b.js";
import "./content-hi-c.js";

const T = () => {
  const base = Object.assign({}, window.UG_T1 || {}, window.UG_T2 || {}, window.UG_T3 || {});
  if(ugLang()!=='hi') return base;
  const H = window.UG_TH || {}, out = {};
  for(const k of Object.keys(base)) out[k] = Object.assign({}, base[k], H[k]);
  return out;
};
const CONCEPTS = () => (ugLang()==='hi'&&window.UG_CONCEPTS_HI)||window.UG_CONCEPTS || [];
const BASICS = () => (ugLang()==='hi'&&window.UG_BASICS_HI)||window.UG_BASICS || [];
const PURPOSE = () => (ugLang()==='hi'&&window.UG_PURPOSE_HI)||window.UG_PURPOSE || [];
const BHAKTI = () => (ugLang()==='hi'&&window.UG_BHAKTI_HI)||window.UG_BHAKTI || [];
const PATHWAYS = () => (ugLang()==='hi'&&window.UG_PATHWAYS_HI)||window.UG_PATHWAYS || [];
const MAHAVAKYAS = () => (ugLang()==='hi'&&window.UG_MAHAVAKYAS_HI)||window.UG_MAHAVAKYAS || [];
const ABOUTD = () => (ugLang()==='hi'&&window.UG_ABOUT_HI)||window.UG_ABOUT || {};
const GLOSSEXTRA = () => (ugLang()==='hi'&&window.UG_GLOSS_EXTRA_HI)||window.UG_GLOSS_EXTRA || [];
const SUMMARIES = () => (ugLang()==='hi'&&window.UG_SUMMARIES_HI)||window.UG_SUMMARIES || {};
const DIAGRAMS = () => (ugLang()==='hi'&&window.UG_DIAGRAMS_HI)||window.UG_DIAGRAMS || {};
const UPAM = () => {
  if(ugLang()==='hi' && window.UG_UPA_META_HI_MAP){
    const M = window.UG_UPA_META_HI_MAP;
    return UPA_META.map(u=>{
      const o = Object.assign({}, u, M[u.id]||{});
      if(!M[u.id] || !M[u.id].name) o.name = u.sa; // display name in Devanagari
      return o;
    });
  }
  return UPA_META;
};
let UPA_BY_ID = {};
function refreshUpaById(){ UPA_BY_ID = Object.fromEntries(UPAM().map(u=>[u.id,u])); }
const GLOSS_EXTRA = () => (ugLang()==='hi'&&window.UG_GLOSS_EXTRA_HI)||window.UG_GLOSS_EXTRA || [];
const App = document.getElementById("ugApp");

/* routing: clean History-API URLs when standalone (own hosting),
   hash URLs inside Perchance (app lives in an iframe there) */
const STANDALONE = !/(^|\.)perchance\.org$/.test(location.hostname);
function getRoute(){
  const h = location.hash||"";
  if(h.startsWith("#/")) return h.slice(1)+"" === "" ? "/" : h.slice(1);
  if(STANDALONE){
    let p = location.pathname||"/";
    p = p.replace(/\/(standalone|index)\.html$/,"/")||"/";
    return p+location.search;
  }
  return "/";
}
function navTo(path){ // path like "/days/day-1" or "/search?q=x"
  if(STANDALONE){ try{ history.pushState(null,"",path); render(); return; }catch(_){} }
  location.hash = "#"+path;
}
function navReplace(path){
  if(STANDALONE){ try{ history.replaceState(null,"",path); return; }catch(_){} }
  history.replaceState(null,"","#"+path);
}

const UPA_META = [
{id:"isha", name:"Isha", sa:"ईश", iast:"Īśa", aka:"Īśāvāsya", veda:"Shukla Yajurveda", form:"18 mantras · one chapter", len:"18", q:"How to live in the world without being possessed by it", intro:"Also called the Īśāvāsya, after its opening words. The shortest principal Upanishad and the tradition's first text. Vision and action held together: the world pervaded by the Lord, acts offered without clinging, prayer at the end."},
{id:"kena", name:"Kena", sa:"केन", iast:"Kena", veda:"Samaveda", form:"4 khandas · 35 mantras", len:"35", q:"By whom are the senses empowered?", intro:"The question of the empowerer: the faculty of faculties, the gods humbled, Uma reveals. Philosophy then myth then method."},
{id:"katha", name:"Katha", sa:"कठ", iast:"Kaṭha", veda:"Krishna Yajurveda", form:"2 adhyayas · 6 vallis · 119 mantras", len:"119", q:"What survives death — and what is worth refusing heavens for?", intro:"Nachiketa, given to Death, refuses kingdoms for one answer. The most human Upanishad: chariot, razor's edge, the inward turn."},
{id:"prashna", name:"Prashna", sa:"प्रश्न", iast:"Praśna", veda:"Atharvaveda", form:"6 questions · 67 mantras", len:"67", q:"Six seekers, six answers: what holds life together?", intro:"Catechism-like and systematic: creation's pairs, prana, states of the self, Om, the sixteen-part person. Read after Kena."},
{id:"mundaka", name:"Mundaka", sa:"मुण्डक", iast:"Muṇḍaka", veda:"Atharvaveda", form:"3 mundakas · 64 mantras (16 selected here)", len:"16 sel.", q:"Which knowledge makes all known?", intro:"Two knowledges (higher/lower), frail boats of rite, sparks, bow-and-arrow, two birds, truth conquers. This edition publishes 16 selected verses with full apparatus."},
{id:"mandukya", name:"Mandukya", sa:"माण्डूक्य", iast:"Māṇḍūkya", veda:"Atharvaveda", form:"12 mantras · one chapter", len:"12", q:"What is Om — and what is the fourth?", intro:"Densest in canon: Om is all; the self has four quarters; Turiya defined by negation, affirmed as peace. Memorise it; spend a year on it."},
{id:"taittiriya", name:"Taittiriya", sa:"तैत्तिरीय", iast:"Taittirīya", veda:"Krishna Yajurveda", form:"3 vallis · 31 mantras", len:"31", q:"What are the sheaths of the self — and what is bliss?", intro:"The sheaths map (food → bliss), emanation sequence, rasa: Brahman as savour. Bhrigu learns by tapas, layer by layer."},
{id:"aitareya", name:"Aitareya", sa:"ऐतरेय", iast:"Aitareya", veda:"Rigveda", form:"3 adhyayas · 33 mantras", len:"33", q:"How does consciousness enter — and what is it?", intro:"Creation through the cosmic person, the entry through the crown, closing in two words: prajnanam brahma — consciousness is Brahman."},
{id:"chandogya", name:"Chandogya", sa:"छान्दोग्य", iast:"Chāndogya", veda:"Samaveda", form:"8 adhyayas · 626 mantras", len:"626", q:"What is the teaching a father repeats nine times?", intro:"Udgitha, Shandilya (all is Brahman), Uddalaka's Tat Tvam Asi ×9, Bhuma (the infinite), Prajapati's school of the self. Read via key verses first."},
{id:"brihadaranyaka", name:"Brihadaranyaka", sa:"बृहदारण्यक", iast:"Bṛhadāraṇyaka", veda:"Shukla Yajurveda", form:"6 adhyayas · 427 mantras", len:"427", q:"What is the self beneath everything — debated by kings?", intro:"Oldest and longest: aham brahmasmi, Yajnavalkya–Maitreyi, Janaka's court, honey doctrine, transmigration. Read fourth or fifth."},
{id:"svetasvatara", name:"Shvetashvatara", sa:"श्वेताश्वतर", iast:"Śvetāśvatara", veda:"Krishna Yajurveda", form:"6 adhyayas · 113 mantras", len:"113+", q:"Can the absolute be addressed as God?", intro:"The devotional Upanishad: cause-question, wheel of Brahman, Rudra as one God, grace, two birds, guru-bhakti seal. First yoga-method passages."},
{id:"kaushitaki", name:"Kaushitaki", sa:"कौषीतकि", iast:"Kauṣītaki", veda:"Rigveda", form:"4 adhyayas · 49 mantras", len:"49", q:"What is prana — and what happens at departure?", intro:"Ascent of the knower, prana as Brahman, Indra to Pratardana, Ajatashatru and the sleeping man. Prana-vidya's great source."},
{id:"maitri", name:"Maitri", sa:"मैत्री", iast:"Maitrī", veda:"Krishna Yajurveda", form:"7 prapathakas · 99 mantras", len:"99", q:"What remains when the body disgusts the king?", intro:"King Brihadratha's disgust, the self in the heart, breath-control and early yoga, time, Om. Latest of the thirteen; bridge to later yoga."}
];

const dataCache = {};
async function getUpa(id){
  if(dataCache[id]) return dataCache[id];
  const r = await fetch("src/data/"+id+".json");
  const j = await r.json();
  dataCache[id]=j; return j;
}

function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
// Verse mantra text: one pada per line — breaks fall after each danda (। / ॥,
// | / || in IAST), never mid-phrase. Data newlines are source-formatting
// artefacts, so the text is reflowed from scratch.
function br(t, iast){
  let s = esc(t).replace(/\s+/g," ").trim();
  if(iast) s = s.replace(/(\|\||\|)\s*/g,"$1<br>");
  else s = s.replace(/(॥|।)\s*/g,"$1<br>");
  return s.replace(/(?:<br>)+$/,"");
}
function upaName(u){ return u.aka?u.name+' ('+u.aka+')':u.name; }
function crumbs(items){
  return '<div class="ug-crumbs">'+items.map((it,i)=> i<items.length-1 ? '<a href="'+it[1]+'">'+esc(L(it[0]))+'</a><span> / </span>' : '<span>'+esc(L(it[0]))+'</span>').join("")+'</div>';
}
const ICO_COPY = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
const ICO_SHARE = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.6l6.8-4M8.6 13.4l6.8 4"/></svg>';
function scriptBtns(){
  return '<div class="ug-scriptrow">'
  +'<button type="button" class="ug-badge shruti on" data-script="deva" aria-pressed="true">'+L('Shruti')+'</button>'
  +'<button type="button" class="ug-badge on" data-script="iast" aria-pressed="true">IAST</button>'
  +'<button type="button" class="ug-iconbtn" data-copy aria-label="'+esc(L('Copy visible text'))+'" title="'+esc(L('Copy visible text'))+'">'+ICO_COPY+'</button>'
  +'<button type="button" class="ug-iconbtn" data-share aria-label="'+esc(L('Share verse'))+'" title="'+esc(L('Share verse'))+'">'+ICO_SHARE+'</button>'
  +'</div>';
}
function syncScriptPill(p, vis){ p.classList.toggle("on",vis); p.classList.toggle("off",!vis); try{ p.setAttribute("aria-pressed",String(vis)); }catch(_){} }
function visibleVerseText(art){
  const parts=[];
  const refEl=art.querySelector(".ug-verse-no");
  const h1=document.querySelector("#ugApp h1");
  const ref=refEl?refEl.innerText.trim():(h1?h1.innerText.trim():"");
  if(ref) parts.push(ref);
  const d=art.querySelector(".ug-deva"), x=art.querySelector(".ug-iast");
  if(d&&!d.hidden) parts.push(d.innerText.trim());
  if(x&&!x.hidden) parts.push(x.innerText.trim());
  art.querySelectorAll(".ug-layer").forEach(l=>{ if(!l.hidden&&l.innerText.trim()) parts.push(l.innerText.trim()); });
  return parts.join("\n");
}
async function copyText(txt){
  try{ await navigator.clipboard.writeText(txt); return true; }
  catch(_){
    try{
      const ta=document.createElement("textarea"); ta.value=txt;
      ta.style.position="fixed"; ta.style.opacity="0"; document.body.appendChild(ta);
      ta.select(); const ok=document.execCommand("copy"); ta.remove(); return !!ok;
    }catch(_2){ return false; }
  }
}
function flashBtn(btn, restoreHTML){
  try{
    btn.innerHTML='<span class="ug-tick">✓</span>';
    setTimeout(()=>{ try{ btn.innerHTML=restoreHTML; }catch(_){} },1200);
  }catch(_){}
}
function closeCopyFallback(){ try{ const o=document.getElementById("ugCopyOv"); if(o) o.remove(); }catch(_){} }
function showCopyFallback(txt){
  closeCopyFallback();
  try{
    const ov=document.createElement("div"); ov.className="ug-copyov"; ov.id="ugCopyOv";
    ov.innerHTML='<div class="ug-copybox" role="dialog" aria-modal="true" aria-label="'+esc(L("Copy visible text"))+'"><p>'+esc(L("Copy this text"))+'</p><textarea readonly></textarea><div class="ug-copyrow"><button type="button" class="ug-btn" data-copyclose>'+L("Close")+'</button></div></div>';
    ov.querySelector("textarea").value=txt;
    document.body.appendChild(ov);
    const ta=ov.querySelector("textarea"); ta.focus(); ta.select();
    ov.addEventListener("click",(e)=>{ if(e.target===ov||(e.target&&e.target.closest&&e.target.closest("[data-copyclose]"))) closeCopyFallback(); });
  }catch(_){}
}
function shareLinkFor(art){
  try{
    const upa=art.getAttribute("data-upa")||"", vid=art.getAttribute("data-vid")||"";
    if(STANDALONE&&upa) return String(location.origin)+"/upanishad/"+upa+(vid?"?v="+encodeURIComponent(vid):"");
    const gen=(window.generatorName||"").trim();
    if(gen&&upa) return "https://perchance.org/"+gen+"#/upanishad/"+upa+(vid?"?v="+encodeURIComponent(vid):"");
  }catch(_){}
  try{ return String(location.href).split("#")[0]+"#/upanishad/"+(art.getAttribute("data-upa")||""); }catch(_2){ return ""; }
}
function showShareFallback(art, txt){
  closeCopyFallback();
  try{
    const link=shareLinkFor(art);
    const ov=document.createElement("div"); ov.className="ug-copyov"; ov.id="ugCopyOv";
    ov.innerHTML='<div class="ug-copybox" role="dialog" aria-modal="true" aria-label="'+esc(L("Share this verse"))+'"><p>'+esc(L("Share this verse"))+'</p><textarea readonly></textarea>'
    +'<div class="ug-sharerow"><input readonly value="'+esc(link)+'" aria-label="'+esc(L("Copy link"))+'"><button type="button" class="ug-btn ghost" data-shcopy="text">'+L("Copy text")+'</button><button type="button" class="ug-btn ghost" data-shcopy="link">'+L("Copy link")+'</button><a class="ug-btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(txt+"\n"+link)+'">'+L("Share on WhatsApp")+'</a></div>'
    +'<div class="ug-copyrow"><button type="button" class="ug-btn" data-copyclose>'+L("Close")+'</button></div></div>';
    ov.querySelector("textarea").value=txt;
    document.body.appendChild(ov);
    const ta=ov.querySelector("textarea"); ta.focus(); ta.select();
    ov.querySelectorAll("[data-shcopy]").forEach(b=>b.addEventListener("click", async ()=>{
      const what=b.getAttribute("data-shcopy");
      const ok=await copyText(what==="link"?link:txt);
      if(ok){ const old=b.textContent; b.textContent=L("Copied"); setTimeout(()=>{ try{ b.textContent=old; }catch(_){} },1200); }
    }));
    ov.addEventListener("click",(e)=>{ if(e.target===ov||(e.target&&e.target.closest&&e.target.closest("[data-copyclose]"))) closeCopyFallback(); });
  }catch(_){}
}
const SCRIPT_MODES=["both","deva","iast"];
function scriptModeLabel(m){ return m==="deva"?L("Shruti only"):m==="iast"?L("IAST only"):L("Both scripts"); }
function applyScriptMode(mode){
  document.querySelectorAll("#ugApp .ug-verse").forEach(art=>{
    const d=art.querySelector(".ug-deva"), x=art.querySelector(".ug-iast");
    const showD=(mode==="both"||mode==="deva"), showX=(mode==="both"||mode==="iast");
    if(d) d.hidden=!showD;
    if(x) x.hidden=!showX;
    art.querySelectorAll("[data-script]").forEach(p=>{
      syncScriptPill(p, p.getAttribute("data-script")==="deva"?showD:showX);
    });
  });
  const mb=document.getElementById("ugScriptMode");
  if(mb){ mb.dataset.mode=mode; mb.textContent=scriptModeLabel(mode); }
}
function verseCard(upaId, v){
  const deva = br(v.deva);
  const iast = br(v.iast, true);
  const inner = '<div class="ug-verse-no">'+esc(LP(v.no))+' · '+esc(upaId)+' <span class="ug-kicker">'+esc(hiRef(v.id))+'</span></div>'
    + '<div class="ug-deva" lang="sa">'+deva+'</div>'
    + '<div class="ug-iast">'+iast+'</div>' + scriptBtns();
  return '<article class="ug-verse" id="v-'+esc(v.id)+'" data-upa="'+esc(upaId)+'" data-vid="'+esc(v.id)+'">'+inner+'</article>';
}
function relLinks(list){ if(!list||!list.length) return ""; return '<div class="ug-related">'+list.map(l=>'<a href="'+l[1]+'">'+esc(L(l[0]))+'</a>').join("")+'</div>'; }
function setNav(route){
  document.querySelectorAll(".ug-nav a").forEach(a=>a.classList.toggle("on", a.getAttribute("data-nav")===route));
}

/* ---------- pages ---------- */
function pHome(){
  setNav("home");
  const routes = [
    [L("Shortest · 20 min"),LP(upaName(UPA_BY_ID.isha)+' Upanishad'),L("Eighteen mantras, one sitting. The traditional first text — vision, action, prayer."),"#/upanishad/isha",L("Read all 18 mantras")],
    [L("Best story · one evening"),L("The Katha Upanishad"),L("A boy refuses kingdoms from Death for one answer. The most human text."),"#/upanishad/katha",L("Read the Katha")],
    [L("Densest · 12 verses"),L("The Mandukya"),L("Om and the four states of consciousness. Short enough to memorise, deep enough for a year."),"#/upanishad/mandukya",L("Read all 12")],
    [L("Devotion"),L("The Shvetashvatara"),L("Where the absolute is addressed as God — grace, yoga, guru-bhakti."),"#/upanishad/svetasvatara",L("Read Shvetashvatara")]
  ].map(r=>'<a class="ug-card route" href="'+r[3]+'"><span class="ug-route-k">'+esc(r[0])+'</span><h3>'+esc(r[1])+'</h3><p>'+esc(r[2])+'</p><span class="ug-route-go">'+esc(r[4])+' →</span></a>').join("");
  const lib = UPAM().map(u=>'<tr><td><a href="#/upanishad/'+u.id+'">'+esc(upaName(u))+'</a></td><td>'+esc(u.veda)+'</td><td>'+esc(u.form)+'</td><td>'+esc(u.q)+'</td></tr>').join("");
  const mvs = MAHAVAKYAS().map(m=>'<a class="ug-card" href="#/mahavakyas"><div class="ug-deva">'+esc(m.sa)+'</div><div class="ug-iast">'+esc(m.iast)+'</div><p><span class="ug-kicker">'+esc(m.src)+'</span></p></a>').join("");
  return crumbs([["Home","#/"]])
  +'<div class="ug-eyebrow">'+L('The principal Upanishads · study edition')+'</div><div class="ug-hero"><h1>'+L('The Upanishads, verse by verse — and what they are for')+'</h1>'
  +'<p class="ug-lead">Thirteen Sanskrit teachings that close the Vedas. Read them here in Devanagari with IAST transliteration, keeping <b>shruti, interpretation and devotion</b> strictly separate.</p>'
  +'<p class="ug-standfirst">These are not one book. They are thirteen separate teachings — one eighteen verses, another longer than the Gospel of Mark — held together by one question: what is the self, and what underlies the world? And a second, deeper one this site follows to its end: what is human life <i>for</i>?</p>'
  +'<div class="ug-answer"><p class="ug-answer-label">'+L('The larger aim')+'</p><p>In the teaching of Shri Maharajji, the goal is <b>Bhagwat Prapti</b> — God-realisation in this very human life. This site is the study companion to that aim: full Upanishadic education (texts, concepts, pathways) whose devotional perspective is always labelled as such. See <a href="#/about">editorial method</a>.</p></div>'
  +'<div class="ug-grid2"><a class="ug-btn" href="#/upanishad/isha">'+L('Start with Isha (Īśāvāsya) · 18 mantras')+'</a><a class="ug-btn ghost" href="#/pathways">'+L('Choose a learning pathway')+'</a></div></div>'
  +'<h2>'+L('Where to begin')+'</h2><div class="ug-grid2">'+routes+'</div>'
  +'<h2>'+L('The thirteen principal Upanishads')+'</h2><p>Tradition counts 108 Upanishads. Thirteen are <i>mukhya</i> (principal) — oldest, longest, most debated. Sanskrit + IAST are published for all thirteen; the site carries no translations — read with the chapter summaries and a teacher.</p><div class="ug-table-scroll"><table class="ug-table"><thead><tr><th>'+L('Upanishad')+'</th><th>'+L('Veda')+'</th><th>'+L('Form')+'</th><th>'+L('Central question')+'</th></tr></thead><tbody>'+lib+'</tbody></table></div>'
  +'<h2>'+L('The four great sayings')+'</h2><div class="ug-grid2">'+mvs+'</div>'
  +'<h2>'+L('Fourteen evenings of discourse')+'</h2><div class="ug-grid2"><a class="ug-card route" href="#/days"><span class="ug-route-k">Janjgir · 25 Sept – 8 Oct 2026</span><h3>'+L('14 Days of Upanishad Gyanamrit')+'</h3><p>'+L('Raseshwari Devi Ji unfolds the Upanishads as a living path — human birth, surrender to the Guru, selfless love of Shri Krishna — with day-by-day conclusions, diagrams and full Hindi transcripts.')+'</p><span class="ug-route-go">'+L('Enter the 14 days →')+'</span></a></div>'
  +'<h2>'+L('Three doors into depth')+'</h2><div class="ug-grid3">'
  +'<a class="ug-card route" href="#/concepts"><span class="ug-route-k">16 concepts</span><h3>Atman · Brahman · Maya · Turiya…</h3><p>Each with sources, named interpretations, and devotional reflection kept separate.</p></a>'
  +'<a class="ug-card route" href="#/glossary"><span class="ug-route-k">Reference</span><h3>Searchable glossary + search</h3><p>Every term and every concept — searchable from the header.</p></a></div>'
  +'<div class="ug-answer"><p class="ug-answer-label">'+L('How to read a mantra here')+'</p><p><b>1.</b> Read the transliteration aloud. <b>2.</b> Restate the claim in your own words. <b>3.</b> Find the question it answers. <b>4.</b> Leave it a day. Then hear → reflect → meditate (Brihadaranyaka 2.4.5). Read alongside a teacher (Mundaka 1.2.12). The <a href="#/plan">development plan &amp; audit</a> shows what exists, what was added, and what is still in progress.</p></div>';
}
function pLibrary(){
  setNav("library");
  return crumbs([["Home","#/"],["Library","#/library"]])
  +'<div class="ug-eyebrow">Library</div><h1>'+L('The Upanishads Library')+'</h1>'
  +'<p class="ug-lead">'+L('Thirteen principal texts. Sanskrit + IAST for all thirteen, with chapter summaries and study pathways. No translations — read with a teacher.')+'</p>'
  +'<div class="ug-grid2">'+UPAM().map(u=>'<a class="ug-card" href="#/upanishad/'+u.id+'"><span class="ug-route-k">'+esc(u.veda)+' · '+esc(u.form)+'</span><h3>'+esc(upaName(u))+'</h3><p>'+esc(u.intro)+'</p><p class="ug-kicker">Central question: '+esc(u.q)+'</p></a>').join("")+'</div>';
}
function railBtn(v){ return '<button class="ug-rail-link" data-scroll="v-'+esc(v.id)+'" data-verse-link="'+esc(v.id)+'">'+esc(v.no)+'</button>'; }
const TAI_NAMES={1:"Śikṣā",2:"Brahmānanda",3:"Bhṛgu"};
function railGroupLabel(id, key){
  const A=key.split(".");
  if(id==="kena") return L('Khaṇḍa')+" "+A[0];
  if(id==="katha") return L('Adhyāya')+" "+A[0]+" · "+L('Vallī')+" "+A[1];
  if(id==="mundaka") return L('Muṇḍaka')+" "+A[0]+" · "+L('Khaṇḍa')+" "+A[1];
  if(id==="prashna") return L('Question')+" "+A[0];
  if(id==="taittiriya") return L('Vallī')+" "+A[0]+(TAI_NAMES[A[0]]?" · "+TAI_NAMES[A[0]]:"");
  if(id==="maitri") return L('Prapāṭhaka')+" "+A[0];
  return L('Adhyāya')+" "+A[0];
}
function railGroups(id, verses){
  const segs=v=>v.id.replace(/^mantra-/,"").split(".");
  if(!verses.some(v=>segs(v).length>1)) return null;
  const keyOf=v=>{const s=segs(v);if(s.length>=3&&(id==="katha"||id==="mundaka"))return s[0]+"."+s[1];return s[0];};
  const order=[],map={};
  verses.forEach(v=>{const k=keyOf(v);if(!map[k]){map[k]=[];order.push(k);}map[k].push(v);});
  if(order.length<2) return null;
  return order.map(k=>({key:k, verses:map[k]}));
}
async function pUpanishad(id){
  setNav("library");
  const meta = UPA_BY_ID[id];
  if(!meta) return '<h1>'+L("Not found")+'</h1><p>'+L("No such Upanishad.")+' <a href="#/library">'+L("Back to library")+'</a>.</p>';
  const data = await getUpa(id);
  const total = data.verses.length;
  const status = L("Sanskrit + IAST");
  const sum = SUMMARIES()[id] || "";
  const groups = railGroups(id, data.verses);
  const rail = groups
    ? groups.map((gr,i)=>'<details class="ug-rail-group"'+(i===0?" open":"")+ '><summary>'+esc(railGroupLabel(id,gr.key))+' <span class="ug-kicker">'+gr.verses.length+'</span></summary>'+gr.verses.map(railBtn).join("")+'</details>').join("")
    : data.verses.map(railBtn).join("");
  const verses = data.verses.map(v=>verseCard(id, v)).join("");
  const rel = relatedForUpa(id);
  const order = UPA_META.map(u=>u.id);
  const at = Math.max(0, order.indexOf(id));
  const prevMeta = UPA_BY_ID[order[(at-1+order.length)%order.length]];
  const nextMeta = UPA_BY_ID[order[(at+1)%order.length]];
  const upaOptions = UPAM().map(u=>'<option value="'+u.id+'"'+(u.id===id?" selected":"")+'>'+esc(upaName(u))+'</option>').join("");
  const upaPills = UPAM().map(u=> u.id===id
    ? '<span class="ug-cur" aria-current="page">'+esc(upaName(u))+'</span>'
    : '<a href="#/upanishad/'+u.id+'">'+esc(upaName(u))+'</a>').join("");
  return crumbs([["Home","#/"],["Library","#/library"],[upaName(meta)+" Upanishad","#/upanishad/"+id]])
  +'<div class="ug-eyebrow">'+L('One of the 13 principal Upanishads · ')+esc(meta.veda)+'</div>'
  +'<h1>'+esc(LP(upaName(meta)+' Upanishad'))+'</h1>'
  +'<p class="ug-lead">'+esc(meta.intro)+'</p>'
  +'<div class="ug-chips"><span class="ug-chip"><b>'+esc(String(total))+'</b>&nbsp;'+L('mantras here')+'</span><span class="ug-chip">'+esc(meta.veda)+'</span><span class="ug-chip">'+esc(status)+'</span></div>'
  +(sum?'<div class="ug-answer"><p class="ug-answer-label">'+L('Reading guide')+'</p><p>'+esc(sum)+'</p></div>':"")
  +'<div class="ug-tools"><span>'+L('Text size:')+'</span><button data-font="dec">A−</button><button data-font="inc">A+</button><button data-scripts="master" id="ugScriptMode" data-mode="both">'+L('Both scripts')+'</button><label class="ug-upa-jump"><span>'+L('Other Upanishad:')+'</span> <select id="ugUpaJump" aria-label="'+esc(L('Other Upanishads'))+'">'+upaOptions+'</select></label></div>'
  +'<button class="ug-rail-toggle" data-rail-toggle>☰ Verses · '+total+'</button>'
  +'<div class="ug-reader"><aside class="ug-verse-rail" aria-label="Verse navigation"><div class="ug-rail-h">Verses · '+total+'</div>'+rail+'</aside>'
  +'<div class="ug-reader-main"><h2>'+L('The verses')+'</h2>'+verses
  +'<div class="ug-verse-nav"><a class="ug-btn ghost" href="#/upanishad/'+prevMeta.id+'"><span class="ug-kicker">'+L('Previous Upanishad')+'</span><br>← '+esc(upaName(prevMeta))+'</a><a class="ug-btn ghost" href="#/upanishad/'+nextMeta.id+'"><span class="ug-kicker">'+L('Next Upanishad')+'</span><br>'+esc(upaName(nextMeta))+' →</a></div>'
  +'<h2>'+L('Other Upanishads')+'</h2><div class="ug-related">'+upaPills+'</div>'
  +'<div class="ug-verse-nav"><a class="ug-btn ghost" href="#/library">← Library</a><a class="ug-btn" href="#/pathways">'+L('Continue in a pathway →')+'</a></div>'
  +'<h2>'+L('Related')+'</h2>'+relLinks(rel)+'</div></div>';
}
function relatedForUpa(id){
  const map = {
    isha:[["Isha 1 · pervaded by the Lord","#/concept/brahman"],["Action without binding","#/concept/karma"]],
    kena:[["Consciousness","#/concept/consciousness"],["Guru reveals (Uma)","#/concept/guru-tattva"]],
    katha:[["Atman","#/concept/atman"],["Moksha","#/concept/moksha"],["Beginner pathway","#/pathways"]],
    mundaka:[["Vidya (two knowledges)","#/concept/vidya"],["Grace","#/concept/moksha"]],
    mandukya:[["Turiya","#/concept/turiya"],["AUM","#/concept/aum"],["Consciousness pathway","#/pathways"]],
    taittiriya:[["Pancha Kosha","#/concept/pancha-kosha"],["Ananda","#/concept/ananda"]],
    aitareya:[["Consciousness is Brahman","#/mahavakyas"]],
    chandogya:[["Tat Tvam Asi","#/mahavakyas"],["Brahman","#/concept/brahman"]],
    brihadaranyaka:[["Aham Brahmasmi","#/mahavakyas"],["Atman","#/concept/atman"]],
    svetasvatara:[["Bhagwan","#/concept/bhagwan"],["Guru-bhakti","#/concept/guru-tattva"]],
    prashna:[["Prana / Koshas","#/concept/pancha-kosha"]],
    kaushitaki:[["Prana-vidya","#/concept/pancha-kosha"]],
    maitri:[["Advanced pathway","#/pathways"]]
  };
  return map[id]||[["Library","#/library"],["Concepts","#/concepts"]];
}
function pBasics(){
  setNav("basics");
  const items = BASICS().map(b=>'<div class="ug-card" id="b-'+b.slug+'"><h3>'+esc(b.q)+'</h3>'+b.a+'</div>').join("");
  return crumbs([["Home","#/"],["Understanding","#/basics"]])+'<div class="ug-eyebrow">Understanding the Upanishads</div><h1>'+L('First questions, answered straight')+'</h1><p class="ug-lead">Nine answers for the sincere beginner — no Sanskrit assumed, no depth sacrificed.</p>'+items;
}
function pConcepts(){
  setNav("concepts");
  return crumbs([["Home","#/"],["Concepts","#/concepts"]])+'<div class="ug-eyebrow">'+L('Philosophical concepts · 16 hubs')+'</div><h1>'+L('One idea at a time, with sources')+'</h1><p class="ug-lead">Each page: definition, Upanishadic evidence, named traditional interpretations, and separately-labelled devotional reflection. Related verses included.</p><div class="ug-grid2">'+CONCEPTS().map(c=>'<a class="ug-card" href="#/concept/'+c.slug+'"><span class="ug-route-k">'+esc(c.iast)+'</span><h3>'+esc(c.title)+'</h3><div class="ug-deva">'+esc(c.sa)+'</div><p>'+esc(c.def)+'</p></a>').join("")+'</div>';
}
function pConcept(slug){
  setNav("concepts");
  const c = CONCEPTS().find(x=>x.slug===slug);
  if(!c) return '<h1>'+L("Not found")+'</h1>';
  const verses = (c.verses||[]).map(v=>{return '<div class="ug-card"><b><a href="#/upanishad/'+v[0]+'">'+esc(UPA_BY_ID[v[0]]?UPA_BY_ID[v[0]].name:v[0])+' · '+esc(hiRef(v[1]))+'</a></b><p class="ug-kicker">'+L('Sanskrit + IAST on the text page.')+'</p></div>';}).join("");
  const rel = (c.related||[]).map(r=>{const t=CONCEPTS().find(x=>x.slug===r);return t?[""+t.title,"#/concept/"+t.slug]:null;}).filter(Boolean);
  return crumbs([["Home","#/"],["Concepts","#/concepts"],[c.title,"#/concept/"+c.slug]])
  +'<div class="ug-eyebrow">'+esc(c.iast)+' · '+esc(c.sa)+'</div><h1>'+esc(c.title)+'</h1><p class="ug-lead">'+esc(c.def)+'</p>'
  +'<div class="ug-card">'+c.body+'</div>'
  +'<h2>'+L('Scripture references')+'</h2><ul>'+c.sources.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ul>'
  +'<div class="ug-layer tradition"><h4>'+L('Traditional interpretations (named)')+'</h4><p>'+esc(c.trad)+'</p></div>'

  +(verses?'<h2>'+L('Key verses')+'</h2><div class="ug-grid2">'+verses+'</div>':"")
  +'<h2>'+L('Related')+'</h2>'+relLinks(rel.concat([["Glossary","#/glossary"],["All concepts","#/concepts"]]))
  +'<p class="ug-kicker">Further: '+esc(c.further||"")+'</p>';
}
/* ---------- Shri Maharajji section: separate tab for all Shri Maharajji–specific material ---------- */
function kripaluFind(slug){
  return PURPOSE().concat(BHAKTI()).find(x=>x.slug===slug);
}
function kripaluGroup(slug){
  return PURPOSE().some(x=>x.slug===slug) ? "Purpose of human life" : "Scripture and Bhakti";
}
const CONCEPT_KRIPALU = {
"atman":["ultimate-purpose"],"brahman":["ultimate-purpose"],
"bhagwan":["krishna-bhakti","bhagwan-soul"],"jeev":["bhagwan-soul","human-birth"],"maya":[],
"avidya":["knowledge-insufficient"],"vidya":["knowledge-insufficient"],"aum":["scripture-practice"],
"turiya":[],"consciousness":[],"pancha-kosha":[],"karma":["karmayog-sanyas"],"moksha":["goal"],
"ananda":["everlasting-bliss"],"guru-tattva":["guru-bhakti","guru-knowledge-realisation"],
"bhagwat-prapti":["what-is-bhagwat-prapti","ultimate-purpose"]
};
function kripaluBox(conceptSlug){
  const slugs = CONCEPT_KRIPALU[conceptSlug]||[];
  const links = slugs.map(s=>{const a=kripaluFind(s);return a?'<a href="#/kripalu/'+s+'">'+esc(a.title)+'</a>':"";}).filter(Boolean).join("");
  return '<div class="ug-kripalu-link"><span class="ug-kicker">In the Shri Maharajji section (separate tab): </span>'+(links||'<a href="#/kripalu">Open the Shri Maharajji section →</a>')+'</div>';
}
function upaLinkForRef(ref){
  const rl=ref.toLowerCase();
  const HI_N = {isha:"ईश",kena:"केन",katha:"कठ",prashna:"प्रश्न",mundaka:"मुण्डक",mandukya:"माण्डूक्य",taittiriya:"तैत्तिरीय",aitareya:"ऐतरेय",chandogya:"छान्दोग्य",brihadaranyaka:"बृह",svetasvatara:"श्वेत",kaushitaki:"कौषीतकि",maitri:"मैत्री"};
  for(const u of UPA_META){ if(rl.includes(u.name.toLowerCase())||(HI_N[u.id]&&rl.includes(HI_N[u.id]))) return '<a href="#/upanishad/'+u.id+'">'+esc(ref)+'</a>'; }
  if(rl.includes("brihad")||rl.includes("brhad")||rl.includes("बृह")) return '<a href="#/upanishad/brihadaranyaka">'+esc(ref)+'</a>';
  if(rl.includes("shvet")||rl.includes("svet")||rl.includes("श्वेत")) return '<a href="#/upanishad/svetasvatara">'+esc(ref)+'</a>';
  return esc(ref);
}
function pKripalu(){
  setNav("kripalu");
  const keyTeachings=[[L("Nar Tanu · the rare human birth"),"human-birth"],[L("Guru Sang · the authentic Guru"),"guru-knowledge-realisation"],[L("Prem Pipasa · longing for God"),"ultimate-purpose"],[L("Bhagwat Prapti · the goal"),"what-is-bhagwat-prapti"],[L("Bhakti Yog · the path"),"knowledge-bhakti"],[L("Roopdhyan & Sankirtan · practice"),"scripture-practice"],[L("Karmayog & Karmasanyas · action"),"karmayog-sanyas"],[L("Kripa · divine grace"),"guru-bhakti"]];
  const plist=PURPOSE().map(p=>'<a class="ug-card route" href="#/kripalu/'+p.slug+'"><span class="ug-route-k">'+L('Purpose · Shri Maharajji')+'</span><h3>'+esc(p.title)+'</h3></a>').join("");
  const blist=BHAKTI().map(p=>'<a class="ug-card route" href="#/kripalu/'+p.slug+'"><span class="ug-route-k">'+L('Bhakti · Shri Maharajji')+'</span><h3>'+esc(p.title)+'</h3></a>').join("");
  return crumbs([["Home","#/"],["Shri Maharajji","#/kripalu"]])
  +'<div class="ug-eyebrow">'+L('Devotional perspective · separate section')+'</div><h1>'+L('Shri Maharajji')+'</h1>'
  +'<p class="ug-lead">Everything specific to the teaching of Shri Maharajji — and to the discourses of Pujaniya Raseshwari Devi Ji — lives in this section, on its own tab. The study pages (texts, concepts, pathways) carry no Shri Maharajji material; they link here instead.</p>'
  +'<div class="ug-answer"><p class="ug-answer-label">'+L('The separation rule')+'</p><p>'+L('Study pages present shruti — Sanskrit + IAST — with chapter summaries, concepts and pathways. This section presents the devotional reading — paraphrase with verification notices, never quotation. Read the verse first, then come here.')+'</p></div>'
  +'<h2>'+L('Key teachings')+'</h2><div class="ug-grid2">'+keyTeachings.map(k=>'<a class="ug-card route" href="#/kripalu/'+k[1]+'"><h3>'+esc(k[0])+'</h3></a>').join("")+'</div>'
  +'<h2>'+L('Purpose of human life · 7 articles')+'</h2><div class="ug-grid2">'+plist+'</div>'
  +'<h2>'+L('Scripture and Bhakti · 7 articles')+'</h2><div class="ug-grid2">'+blist+'</div>'
  +'<h2>'+L('The teacher')+'</h2><div class="ug-card"><p>Pujaniya Raseshwari Devi Ji — teacher of the Upanishads in the Sanatan Vedic tradition. Her discourses explain these subjects in full; this site links topics to her explanations without duplicating them.</p><p><a class="ug-btn" href="https://www.raseshwarideviji.org" target="_blank" rel="noopener">RaseshwariDeviJi.org ↗</a></p></div>';
}
function pKripaluArticle(slug){
  setNav("kripalu");
  const it=kripaluFind(slug);
  if(!it) return '<h1>'+L("Not found")+'</h1><p><a href="#/kripalu">'+L("Back to the Shri Maharajji section")+'</a>.</p>';
  return crumbs([["Home","#/"],["Shri Maharajji","#/kripalu"],[it.title,"#/kripalu/"+slug]])
  +'<div class="ug-eyebrow">'+L(kripaluGroup(slug))+' · '+L('Shri Maharajji')+'</div><h1>'+esc(it.title)+'</h1>'
  +'<div class="ug-card">'+(it.body||"")+'</div>'
  +(it.sources?'<h2>'+L('Shruti roots (study pages)')+'</h2><ul>'+it.sources.map(s=>'<li>'+upaLinkForRef(s)+'</li>').join("")+'</ul>':"")
  +(it.kripalu?'<div class="ug-layer bhakti"><h4>Shri Maharajji teaching (paraphrase — verify in authorised sources)</h4><p>'+esc(it.kripalu)+'</p></div>':"")
  +(it.links?'<p class="ug-kicker">Study pages: '+it.links.map(l=>{const t=CONCEPTS().find(x=>x.slug===l);return t?'<a href="#/concept/'+t.slug+'">'+esc(t.title)+'</a>':esc(l);}).join(" · ")+'</p>':"")
  +'<div class="ug-verse-nav"><a class="ug-btn ghost" href="#/kripalu">'+L('← Shri Maharajji section')+'</a></div>';
}
async function pKripaluVerse(upa, vid){
  setNav("kripalu");
  const meta=UPA_BY_ID[upa];
  const tr=(T()[upa]||{})[vid];
  if(!meta||!tr) return '<h1>'+L("Not found")+'</h1><p><a href="#/kripalu">'+L("Back to the Shri Maharajji section")+'</a>.</p>';
  const data=await getUpa(upa);
  const v=data.verses.find(x=>x.id===vid);
  if(!v) return '<h1>'+L("Not found")+'</h1><p><a href="#/kripalu">'+L("Back to the Shri Maharajji section")+'</a>.</p>';
  const deva=br(v.deva);
  const iast=br(v.iast, true);
  return crumbs([["Home","#/"],["Shri Maharajji","#/kripalu"],[upaName(meta)+" · "+v.no,"#/kripalu/verse/"+upa+"/"+vid]])
  +'<div class="ug-eyebrow">'+L('Shri Maharajji perspective on one verse')+'</div><h1>'+esc(upaName(meta))+' · '+esc(LP(v.no))+'</h1>'
  +'<article class="ug-verse" data-upa="'+esc(upa)+'" data-vid="'+esc(vid)+'"><div class="ug-deva" lang="sa">'+deva+'</div><div class="ug-iast">'+iast+'</div>'+scriptBtns()
  +'<div class="ug-layer bhakti"><h4>Shri Maharajji teaching (paraphrase — verify in authorised sources)</h4><p>'+esc(tr.bhakti)+'</p></div></article>'
  +'<div class="ug-verse-nav"><a class="ug-btn ghost" href="#/upanishad/'+upa+'">'+L('← Study page (no devotional material)')+'</a><a class="ug-btn" href="#/kripalu">'+L('Shri Maharajji section →')+'</a></div>';
}
function pPathways(){
  setNav("pathways");
  return crumbs([["Home","#/"],["Pathways","#/pathways"]])+'<div class="ug-eyebrow">'+L('Structured learning · 8 journeys')+'</div><h1>'+L('Learning pathways')+'</h1><p class="ug-lead">Ordered lessons for different seekers — beginner to advanced. Each step links to the exact page to read.</p><div class="ug-grid2">'
  +PATHWAYS().map(p=>'<a class="ug-card route" href="#/pathway/'+p.slug+'"><span class="ug-route-k">'+esc(p.duration)+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.desc)+'</p><span class="ug-route-go">'+p.steps.length+' steps →</span></a>').join("")+'</div>';
}
function pPathway(slug){
  setNav("pathways");
  const p = PATHWAYS().find(x=>x.slug===slug);
  if(!p) return '<h1>'+L("Not found")+'</h1>';
  return crumbs([["Home","#/"],["Pathways","#/pathways"],[p.title,"#/pathway/"+p.slug]])+'<div class="ug-eyebrow">'+esc(p.duration)+'</div><h1>'+esc(p.title)+'</h1><p class="ug-lead">'+esc(p.desc)+'</p>'
  + p.steps.map((s,i)=>'<div class="ug-card"><h3>Step '+(i+1)+': '+esc(s.t)+'</h3><p>'+esc(s.d)+'</p><a class="ug-btn ghost" href="'+s.link+'">'+L('Open →')+'</a></div>').join("")
  +'<div class="ug-verse-nav"><a class="ug-btn ghost" href="#/pathways">'+L('← All pathways')+'</a></div>';
}
function pMahavakyas(){
  setNav("concepts");
  return crumbs([["Home","#/"],["Mahavakyas","#/mahavakyas"]])+'<div class="ug-eyebrow">'+L('Four great sayings · four Vedas')+'</div><h1>'+L('The Mahavakyas')+'</h1><p class="ug-lead">Four lines later tradition treats as the whole teaching in miniature. Each is a full sentence about self and ground — presented first, debated second.</p>'
  +(MAHAVAKYAS().map(m=>'<div class="ug-card" id="mv-'+m.slug+'"><div class="ug-deva ug-mv-lg">'+esc(m.sa)+'</div><div class="ug-iast">'+esc(m.iast)+' — '+esc(m.src)+'</div><p>'+esc(m.meaning)+'</p><div class="ug-layer tradition"><h4>'+L('The debate (named)')+'</h4><p>'+esc(m.debate)+'</p></div></div>').join("")
  +'<h2>'+L('Enter through the texts')+'</h2>'+relLinks([[UPA_BY_ID.aitareya.name+" · Prajnanam","#/upanishad/aitareya"],[UPA_BY_ID.chandogya.name+" · Tat Tvam Asi","#/upanishad/chandogya"],[UPA_BY_ID.mandukya.name+" · Ayam Atma","#/upanishad/mandukya"],[UPA_BY_ID.brihadaranyaka.name+" · Aham Brahmasmi","#/upanishad/brihadaranyaka"]]));
}
function pGlossary(q){
  setNav("glossary");
  q=(q||"").toLowerCase();
  const base = CONCEPTS().map(c=>({t:c.title, sa:c.sa, iast:c.iast, d:c.def, link:"#/concept/"+c.slug}));
  const extra = GLOSSEXTRA().map(e=>{const i=e.indexOf("—");const t=e.slice(0,Math.max(0,e.indexOf(" ")));return {t:t, sa:"", iast:"", d:e, link:"#/glossary"};});
  const all = base.concat(extra).filter(g=>!q || (g.t+" "+g.d+" "+g.iast).toLowerCase().includes(q));
  return crumbs([["Home","#/"],["Glossary","#/glossary"]])+'<div class="ug-eyebrow">'+L('Reference · searchable')+'</div><h1>'+L('Glossary')+'</h1><p class="ug-lead">Working definitions — to be used, not merely admired. '+(CONCEPTS().length+GLOSSEXTRA().length)+' terms.</p>'
  +'<input id="ugGlossQ" class="ug-search" style="width:100%;max-width:480px" placeholder="'+L('Filter terms… (e.g. maya, guru, bliss)')+'" value="'+esc(q)+'" />'
  +'<dl class="ug-gloss">'+all.map(g=>'<dt>'+esc(g.t)+(g.sa?' <span class="ug-iast">'+esc(g.sa)+' · '+esc(g.iast)+'</span>':"")+'</dt><dd>'+esc(g.d)+'</dd>').join("")+'</dl>';
}
function pAbout(){
  setNav("about");
  const A = ABOUTD();
  return crumbs([["Home","#/"],["About","#/about"]])+'<div class="ug-eyebrow">'+L('About · method · teacher')+'</div><h1>'+L('About this edition')+'</h1>'
  +'<div class="ug-answer"><p class="ug-answer-label">'+L('What this is')+'</p><p>A study edition of the thirteen principal Upanishads: received Sanskrit + IAST for every verse, chapter summaries, concepts, pathways. To be read alongside a teacher. The site carries no translations, by editorial decision.</p></div>'
  +'<h2>'+L('Editorial method')+'</h2><div class="ug-card"><p>'+esc(A.method||"")+'</p></div>'
  +'<h2>'+L('The teacher')+'</h2><div class="ug-card"><p>'+esc(A.teacher||"")+'</p><p><a class="ug-btn" href="https://www.raseshwarideviji.org" target="_blank" rel="noopener">RaseshwariDeviJi.org ↗</a></p></div>'
  +'<h2>'+L('Relation between the two sites')+'</h2><div class="ug-card"><p>'+esc(A.relation||"")+'</p></div>'
  +'<h2>'+L('On the Shri Maharajji perspective')+'</h2><div class="ug-layer bhakti"><h4>'+L('How devotional material is handled')+'</h4><p>'+esc(A.kripaluNote||"")+'</p></div>'
  +'<h2>'+L('Sources & verification')+'</h2><ul><li>Verse numbering follows the standard used in Shankara\u2019s commentaries; recensions as received in the principal-Upanishad collections.</li><li>Sanskrit + IAST preserved from the existing edition (audited repo, Dec 2026) — 13 texts, ~1,500 verses.</li><li>No translations are carried, by editorial decision; chapter summaries and concepts are kept strictly separate from the text. For Shri Maharajji teachings: paraphrase only, with notices to verify in authorised primary sources. No fabricated quotations — by rule.</li></ul>';
}
function pPlan(){
  setNav("about");
  return crumbs([["Home","#/"],["Plan","#/plan"]])+'<div class="ug-eyebrow">'+L('Audit · plan · architecture')+'</div><h1>'+L('Development plan & audit')+'</h1>'
  +'<p class="ug-lead">The strategic brief asked for an audit first, preservation second, additions third. This page is that record — and the site\u2019s living roadmap.</p>'
  +'<h2>1. What existed (retained verbatim)</h2><ul><li>'+L('13 Upanishads’ Sanskrit + IAST (~1,500 verses), standard numbering — preserved into ')+'<span class="mono">src/data/*.json</span> '+L('and rendered on every text page.')+'</li><li>'+L('Start-here logic (4 routes by temperament), Mahavakyas hub, glossary core (~20 terms), basics (what/are, Vedas, how-many), Hindi mirror awareness, SEO discipline (titles, descriptions, JSON-LD, sitemap-minded slugs).')+'</li><li>Tone: restrained, scholarly, “read alongside a teacher”, honest “translation not yet published”.</li></ul>'
  +'<h2>2. What needed correction</h2><ul><li>No English at all (“Sanskrit + IAST” only) — the largest gap for beginners. Rendered Isha (18), Mandukya (12), Kena (35), Mundaka selections (16) plus key-verse elsewhere — all removed Dec 2026: the site now carries no translations, by editorial decision.</li><li>No verse-level explanation, no concepts hub, no pathways beyond start-here, no search, no separate devotional section. Fixed in this build.</li><li>Devotional dimension absent. Added as its own Shri Maharajji tab (kept strictly separate), with anti-fabrication rule.</li></ul>'
  +'<h2>3. What is still missing (roadmap)</h2><ul><li>No translations, by editorial decision (Dec 2026) — Sanskrit + IAST with chapter summaries and concepts kept separate.</li><li>Hindi renderings (Isha + Mahavakyas begun; full mirror lives on the main domain\u2019s /hi).</li><li>Downloadable study PDFs, audio recitation, verse-audio alignment; Search Console-driven SEO clusters per brief §8.</li></ul>'
  +'<h2>4. Content clusters &amp; SEO</h2><div class="ug-table-scroll"><table class="ug-table"><thead><tr><th>Cluster</th><th>Parent</th><th>Intent</th><th>Priority</th></tr></thead><tbody>'
  +'<tr><td>Individual Upanishads (13)</td><td>Library</td><td>read X Upanishad with meaning</td><td>Highest — Isha/Katha/Mandukya first</td></tr>'
  +'<tr><td>Verses &amp; meanings (Isha 1, Tat Tvam Asi…)</td><td>Text pages</td><td>verse meaning</td><td>Highest</td></tr>'
  +'<tr><td>Atman / Brahman / Turiya / AUM</td><td>Concepts</td><td>understand idea</td><td>High</td></tr>'
  +'<tr><td>Mahavakyas (4)</td><td>Mahavakyas hub</td><td>the four sayings</td><td>High</td></tr>'
  +'<tr><td>Purpose of life / bliss / Guru</td><td>Shri Maharajji</td><td>existential + devotional</td><td>High</td></tr>'
  +'<tr><td>Pathways (8)</td><td>Pathways</td><td>how to study</td><td>Medium-high</td></tr>'
  +'<tr><td>Bhakti foundations</td><td>Shri Maharajji</td><td>philosophy of devotion</td><td>Medium-high</td></tr>'
  +'</tbody></table></div>'
  +'<h2>5. Interlinking rule</h2><p>Every text → its concepts; every concept → its verses; every verse → chapter summary + related concept; every Shri Maharajji claim → its shruti root. Study pages link out to the Shri Maharajji tab; the Shri Maharajji tab links back. Contextual links only.</p>'
  +'<h2>6. Homepage logic</h2><p>Hero states both aims (education + purpose) in two sentences; routes by temperament (not canon order); library table with honest status; Mahavakyas as four doors; three deeper doors (concepts / purpose / reference). Nothing here duplicates the teacher\u2019s site.</p>';
}
function pSearch(q){
  setNav("");
  q=(q||"").trim();
  const ql=q.toLowerCase();
  let html = crumbs([["Home","#/"],["Search","#/search"]])+'<div class="ug-eyebrow">'+L('Search')+'</div><h1>'+L('Search')+'</h1>';
  if(!ql){ return html+'<p class="ug-lead">'+L('Type in the header box — verse references, concepts, guides.')+'</p>'; }
  const out=[];
  CONCEPTS().forEach(c=>{ if((c.title+" "+c.def+" "+c.iast+" "+c.body).toLowerCase().includes(ql)) out.push(['Concept: '+c.title,"#/concept/"+c.slug, c.def]); });
  BASICS().forEach(b=>{ if((b.q+" "+b.a).toLowerCase().includes(ql)) out.push(['Basics: '+b.q,"#/basics", ""]); });
  (DAYS14()).forEach(d=>{ if(((d.title||"")+" "+(d.theme||"")+" "+(d.saar||"")).toLowerCase().includes(ql)) out.push(["14 Days · Day "+d.day+": "+d.title,"#/days/day-"+d.day, String(d.saar||"").replace(/<[^>]+>/g,"").slice(0,160)]); });

  const tr=T();
  for(const upa of Object.keys(tr)){ const uname=UPA_BY_ID[upa]?UPA_BY_ID[upa].name:upa; for(const vid of Object.keys(tr[upa])){ const ref=(uname+" "+vid.replace("mantra-","")).toLowerCase(); if(ref.includes(ql)){ out.push([uname+" "+vid.replace("mantra-",""),"#/upanishad/"+upa, ""]); if(out.length>60) break; } } if(out.length>60) break; }
  html+=(ugLang()==='hi'?'<p class="ug-lead">“'+esc(q)+'” हेतु '+out.length+' परिणाम</p>':'<p class="ug-lead">'+out.length+' '+L('result(s) for “')+esc(q)+'”</p>');
  if(!out.length) html+='<div class="ug-answer"><p class="ug-answer-label">'+L('No matches')+'</p><p>Try “atman”, “bliss”, “grace”, “Om”, “Tat Tvam Asi”, “guru”. Sanskrit IAST also works (e.g. “prajnanam”).</p></div>';
  else html+=out.slice(0,60).map(o=>'<a class="ug-card" style="display:block;margin:8px 0" href="'+o[1]+'"><b>'+esc(LP(o[0]))+'</b>'+(o[2]?'<br><span class="ug-kicker">'+esc(String(o[2]).slice(0,160))+'</span>':"")+'</a>').join("");
  return html;
}

/* ---------- 14 days: discourses at Janjgir ---------- */
function DAYS14(){ return (ugLang()==='hi'&&window.UG_DAYS_HI)||window.UG_DAYS || []; }
function dayThumb(n){ return "src/images/days/thumb-"+n+".jpg"; }
function pDays(){
  setNav("days");
  const cards = DAYS14().map(d=>'<a class="ug-day-card" href="#/days/day-'+d.day+'"><span class="ug-day-thumb"><img src="'+dayThumb(d.day)+'" alt="Day '+d.day+' — '+esc(d.title)+'"><span class="ug-day-badge">DAY '+d.day+'</span></span><span class="ug-day-body"><span class="ug-day-date">'+esc(d.date)+'</span><h3>'+esc(d.title)+'</h3><p class="ug-day-teaser">'+esc(d.themeShort||"")+'</p><span class="ug-day-link">'+L('Read conclusion →')+'</span></span></a>').join("");
  return crumbs([["Home","#/"],["14 Days","#/days"]])
  +'<div class="ug-eyebrow">'+L('Raseshwari Devi Ji · Janjgir, Chhattisgarh')+'</div><h1>'+L('14 Days of Upanishad Gyanamrit')+'</h1>'
  +'<p class="ug-lead">The nectar of the Upanishads — fourteen evenings of discourse on the human birth, surrender to the Guru, and selfless love of Shri Krishna. Read each day\u2019s essence below, then watch the full satsang.</p>'
  +'<div class="ug-chips"><span class="ug-chip">25 Sept – 8 Oct 2026</span><span class="ug-chip">14 discourses · 35+ hours</span><span class="ug-chip">Hindi · with English conclusions</span><span class="ug-chip">Lineage of Shri Maharajji</span></div>'
  +'<div class="ug-grid2"><a class="ug-btn" href="#/days/day-1">'+L('Begin with Day 1 →')+'</a></div>'
  +'<h2>'+L('What are the Upanishads?')+'</h2><p>They are <i>Brahm Vidya</i> — the essence of the Vedas. Across 14 days at Janjgir, Raseshwari Devi Ji unfolds them as a living path: from the rare gift of human birth, through surrender to the Guru, to selfless love of Shri Krishna.</p>'
  +'<div class="ug-grid3">'
  +'<div class="ug-card"><span class="ug-route-k">Manushya Janma · Days 1–3</span><h3>'+L('The rare birth')+'</h3><p>Why this human life is a one-in-a-thousand door: the Kathopanishad\u2019s call to \u201cwake up\u201d (<i>Uttishtha Jagrata</i>), the two birds in the heart (<i>jivatma</i> and <i>Paramatma</i>), and life\u2019s real aim — infinite bliss (<i>parmananda</i>), not temporary relief.</p></div>'
  +'<div class="ug-card"><span class="ug-route-k">Sharanagati · Days 4–10</span><h3>'+L('Surrender and the Guru')+'</h3><p>The intellect cannot grasp the infinite; love can. Dropping ego (<i>ahanta–mamata</i>), abandoning doership (<i>kartapan</i>), purifying the inner faculty (<i>antahkaran shuddhi</i>) — and why a realised Guru is the boat across.</p></div>'
  +'<div class="ug-card"><span class="ug-route-k">Prem-Bhakti · Days 11–14</span><h3>'+L('Love over intellect')+'</h3><p>Karma Yoga amid daily duties, devotion above ritual, <i>Naam Sankirtan</i> and <i>Rupa Dhyana</i> — ending where the series ends: from awe at God\u2019s majesty (<i>aishvarya</i>) to intimacy with His sweetness.</p></div></div>'
  +'<h2>'+L('The 14 days')+'</h2><p>Tap any day to read its conclusion — the central theme, the key teachings and its one-line essence (<i>saar</i>) — with a link to watch the full discourse on YouTube.</p><div class="ug-day-grid">'+cards+'</div>'
  +'<h2>'+L('How to experience the 14 days')+'</h2><ol class="ug-points"><li><b>'+L('Begin at Day 1 and go in order')+'</b> — each discourse builds on the last.</li><li><b>'+L('Give each day one full listening')+'</b> — with chanting before and contemplation after.</li><li><b>End with the day\u2019s essence</b> — every conclusion closes with its <i>saar</i>; carry one line into your day.</li></ol>'
  +'<div class="ug-answer"><p class="ug-answer-label">'+L('Series arc in one line')+'</p><p>Days 1–3 lay the foundation (why the Upanishads, why this birth, what the aim is) → Days 4–8 dismantle intellectual pride and map the inner enemies → Days 9–10 establish the Guru and surrender → Days 11–14 crown the journey with Karma Yoga, devotion over intellect, and selfless love of Shri Krishna.</p></div>'
  +'<div class="ug-answer"><p class="ug-answer-label">'+L('A note on sources')+'</p><p>Day conclusions were distilled by AI from the YouTube auto-transcripts (Hindi) of each discourse, following the speaker\u2019s own order of thought — for study; they cannot replace the full satsang. Please verify quotations against the original videos. Discourses: Pujaniya Raseshwari Devi Ji · Full series: <a href="https://www.youtube.com/playlist?list=PLOMeJjDCo8" target="_blank" rel="noopener">Upanishad Gyanamrit, Janjgir</a>.</p></div>';
}
async function pDay(n){
  setNav("days");
  n=Math.min(14,Math.max(1,parseInt(n,10)||1));
  const d=DAYS14()[n-1];
  if(!d) return crumbs([["Home","#/"],["14 Days","#/days"]])+'<h1>'+L("Not found")+'</h1><p><a href="#/days">'+L('All 14 days')+'</a></p>';
  const dg=DIAGRAMS()[d.day];
  const rail=DAYS14().map(x=>'<a class="ug-rail-link'+(x.day===d.day?' on':'')+'" href="#/days/day-'+x.day+'" title="Day '+x.day+' — '+esc(x.title)+'">'+x.day+'. '+esc(x.title)+'</a>').join("");
  txDay=d.day; txFilter='pravachan_v1';
  let full='';
  try{ const ok=await ensureTranscripts(); if(ok&&UG_TX&&UG_TX[String(d.day)]) full=txBodyHTML(''); }catch(_){}
  if(!full) full='<p class="ug-kicker">'+L('Full text could not be loaded.')+'</p>';
  else full='<div class="ug-tx-body" lang="hi">'+full+'</div>';
  return crumbs([["Home","#/"],["14 Days","#/days"],["Day "+d.day,"#/days/day-"+d.day]])
  +'<div class="ug-eyebrow">Day '+d.day+' · '+esc(d.date)+'</div><h1>'+esc(d.title)+'</h1>'
  +'<button class="ug-rail-toggle" data-rail-toggle="">☰ Days · 14</button>'
  +'<div class="ug-reader"><aside class="ug-verse-rail" aria-label="14 days navigation"><div class="ug-rail-h">14 Days</div>'+rail+'</aside>'
  +'<div class="ug-reader-main">'
  +'<div class="ug-video"><iframe src="https://www.youtube.com/embed/'+d.yt+'" title="Day '+d.day+' — '+esc(d.title)+'" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>'
  +'<p class="ug-theme">'+esc(d.theme)+'</p>'
  +(dg?'<figure class="ug-diagram">'+dg.svg+'<figcaption>'+esc(dg.cap)+'</figcaption></figure>':"")
  +'<h2>'+L('Key teachings')+'</h2><ul class="ug-points">'+d.points.map(p=>'<li>'+p+'</li>').join("")+'</ul>'
  +'<div class="ug-saar"><b>'+L('Saar — essence')+'</b>'+d.saar+'</div>'
  +'<h2 id="ug-day-full">'+L('Full text')+'</h2>'+full
  +'<div class="ug-day-nav">'
  +(n>1?'<a class="ug-btn ghost" href="#/days/day-'+(n-1)+'">← Day '+(n-1)+'</a>':"")
  +'<span class="spacer"></span>'
  +'<a class="ug-btn" href="https://www.youtube.com/watch?v='+d.yt+'" target="_blank" rel="noopener">'+L('Watch on YouTube')+'</a>'
  +(n<14?'<a class="ug-btn ghost" href="#/days/day-'+(n+1)+'">Day '+(n+1)+' →</a>':"")
  +'</div></div></div>';
}
/* transcripts: verbatim Hindi, lazy-loaded (2 MB, fetched only on demand) */
let UG_TX=null, UG_TXINFO=null, __txLoaded=false, __txLoading=null;
function ensureTranscripts(){
  if(__txLoaded) return Promise.resolve(true);
  if(__txLoading) return __txLoading;
  __txLoading=new Promise(res=>{
    const s=document.createElement("script");
    s.src="src/transcripts-14days.js";
    s.onload=()=>{ try{ const g=(0,eval)("typeof TRANSCRIPTS!=='undefined'?TRANSCRIPTS:null"); if(g){ UG_TX=g; try{ UG_TXINFO=(0,eval)("typeof TX_INFO!=='undefined'?TX_INFO:null"); }catch(_){} __txLoaded=true; } }catch(_){} res(__txLoaded); };
    s.onerror=()=>res(false);
    document.head.appendChild(s);
  });
  return __txLoading;
}
const UG_TXSEC={}, UG_TXV1={};
let txDay=1, txFilter="all";
function txChunk(text){
  const out=[]; let start=0;
  if((text.match(/।/g)||[]).length>50){
    const parts=text.split(/(?<=।)\s*/); let cur='';
    for(const s of parts){ cur+=s+' '; if(cur.length>700){ out.push(cur.trim()); cur=''; } }
    if(cur.trim()) out.push(cur.trim());
  }else{
    while(start<text.length){
      let end=Math.min(start+700,text.length);
      if(end<text.length){ const c=text.lastIndexOf(' ',end); if(c>start) end=c; }
      out.push(text.slice(start,end).trim()); start=end;
    }
  }
  return out;
}
function txClassify(dayNum){
  if(UG_TXSEC[dayNum]) return UG_TXSEC[dayNum];
  const t=(UG_TX&&UG_TX[String(dayNum)])||'';
  const paras=txChunk(t), out=[];
  const isOutroP=p=>/(\d{10}|सब्सक्राइब|subscribe|चैनल को|घंटी|bell icon|लाइक.*शेयर|शेयर.*सब्सक्राइब)/i.test(p);
  const isIntroP=p=>/(जय|सरकार की|स्वागत|पधारे|मिशन|आयोजन|मंगलाचरण|वंदना)/.test(p);
  paras.forEach((p,idx)=>{
    const words=p.split(/\s+/).length;
    const chant=(p.match(/राधे|हरि|बोल|कृष्ण|कन्हैया|श्याम|राम|गोविंद|गोपाल|मुरारी|राधा|विठ्ठल|हरे|वृंदावन|युगल|जुगल|किशोर|किशोरी|लाडली|प्यारी|बिहारी|सरकार/g)||[]).length;
    const br=p.match(/\[[^\]]+\]/g)||[];
    const brChars=br.join('').length;
    let kind='pravachan';
    if((br.length>0&&brChars/Math.max(1,p.length)>0.22)||(words<=150&&chant/Math.max(1,words)>0.28)||chant>=22) kind='kirtan';
    else if(idx>=paras.length-3&&paras.length>6&&isOutroP(p)) kind='outro';
    else if(idx<8&&(idx===0||isIntroP(p))&&out.filter(o=>o.kind==='intro').length<5) kind='intro';
    out.push({kind,text:p});
  });
  UG_TXSEC[dayNum]=out; return out;
}
function txHi(text,q){
  const e=esc(text);
  if(!q) return e;
  try{ return e.replace(new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','g'),'<mark>$1</mark>'); }catch(_){ return e; }
}
const TX_VERSE_WORDS=new Set('राधे राधा हरि हरे कृष्ण कन्हैया श्याम राम गोविंद गोविन्द गोपाल मुरारी गिरधर बिहारी लाडली किशोरी युगल जुगल विहग विठ्ठल वृंदावन माधव नारायण शिव शंकर भोले बोल बोलो जय'.split(' '));
function txIsVerseSentence(sn){
  const c=sn.replace(/\[[^\]]*\]/g,' ');
  if(/॥/.test(c)) return true;
  const toks=c.replace(/[।?!,.:"'“”‘’()]+/g,' ').split(/\s+/).filter(Boolean);
  if(toks.length<4) return false;
  let n=0; toks.forEach(w=>{ if(TX_VERSE_WORDS.has(w)) n++; });
  if(n/toks.length>0.4) return true;
  const seen={};
  for(let i=0;i<toks.length-1;i++){
    if(!TX_VERSE_WORDS.has(toks[i])||!TX_VERSE_WORDS.has(toks[i+1])) continue;
    const bg=toks[i]+' '+toks[i+1]; seen[bg]=(seen[bg]||0)+1; if(seen[bg]>=3) return true;
  }
  for(let i=0;i<toks.length-2;i++){ if(TX_VERSE_WORDS.has(toks[i])&&toks[i]===toks[i+1]&&toks[i]===toks[i+2]) return true; }
  return false;
}
const TX_LYRIC_AFTER=new Set('कर कीजिए लीजिए करें करो होगा होगी होगे होता होती गाओ गाइए सुनो सुनिए गाया गाए सुनाया भजन कीर्तन आरती नहीं नही मत के का की में से को पर और करेगा करेगी करेंगे करूंगा करूंगी करता करती करने वाला वाली वाले'.split(' '));
function txLyricSeam(s){
  const re=/(आरती|भजन|कीर्तन|दोहा|चौपाई)\s+(\S+)/g; let m;
  while((m=re.exec(s))!==null){
    const nx=(m[2]||'').replace(/^[।?!,.:"'“”‘’()\[\]{}]+|[।?!,.:"'“”‘’()\[\]{}]+$/g,'');
    if(TX_LYRIC_AFTER.has(nx)) continue;
    if(m.index>60&&s.length-(m.index+m[0].length)>40) return m.index;
  }
  return -1;
}
function txV1Paras(dayNum){
  if(UG_TXV1[dayNum]) return UG_TXV1[dayNum];
  const raw=txClassify(dayNum).map((o,i)=>({text:o.text,src:o.kind==='pravachan'?i:-1})).filter(x=>x.src>=0);
  const out=[];
  raw.forEach(x=>{
    const t=x.text,srcIdx=x.src;
    const s=t.replace(/\[[^\]]*\]/g,' ').replace(/\s+/g,' ').replace(/\s*।\s*/g,'। ').replace(/\s*([?!])\s*/g,'$1 ').replace(/(\S+)(?:\s+\1){3,}/g,'$1').trim();
    const sens=s.match(/[^।?!]+[।?!]/g)||[s];
    const units=[];
    sens.forEach(sn=>{
      sn=sn.trim(); if(!sn) return;
      if(sn.length>250&&txIsVerseSentence(sn)){
        const cut=txLyricSeam(sn);
        if(cut>0){ const a=sn.slice(0,cut).trim(),b=sn.slice(cut).trim(); if(a) units.push(a); if(b) units.push(b); return; }
      }
      units.push(sn);
    });
    let buf='',bverse=false;
    const flush=()=>{ if(buf.trim()) out.push({t:buf.trim(),verse:bverse,src:srcIdx}); buf=''; };
    units.forEach(u=>{
      const v=txIsVerseSentence(u);
      if(buf.length>0&&(v!==bverse||buf.length+u.length>460)) flush();
      if(!buf) bverse=v;
      buf+=(buf?' ':'')+u;
    });
    flush();
  });
  UG_TXV1[dayNum]=out; return out;
}
function txBodyHTML(q){
  if(txFilter==='pravachan_v1'){
    const v=txV1Paras(txDay);
    if(!v.length) return '<p>'+L('No pravachan paragraphs yet.')+'</p>';
    const seen={}, PHM=(window.UG_DAY_PHOTOS||{})[txDay]||{}, PAM=(window.UG_DAY_PHOTO_ALT||{})[txDay]||{};
    return '<div class="ug-tx-v1head">'+L('Reading version — the pravachan lightly formatted for reading: tidier paragraphs, stage directions removed, songs and verses in italics. Words unchanged from the YouTube auto-generated transcript.')+'</div>'+v.map(o=>{ let im=''; const ph=PHM[o.src]; if(ph&&!seen[o.src]){ seen[o.src]=1; const paths=Array.isArray(ph)?ph:[ph]; const aa=PAM[o.src]; const alts=Array.isArray(aa)?aa:[aa]; im=paths.map((pp,pi)=>'<figure class="ug-tx-fig"><img src="'+pp+'" alt="'+esc(alts[pi]||alts[0]||'चित्र')+'"></figure>').join(''); } return im+'<p class="'+(o.verse?'v1-verse':'')+'">'+txHi(o.t,q)+'</p>'; }).join('');
  }
  const all=txClassify(txDay).map((o,i)=>(o.i=i,o));
  const list=all.filter(o=>txFilter==='all'?true:o.kind===txFilter);
  if(!list.length) return '<p>'+L('No paragraphs in this section.')+'</p>';
  return list.map(o=>'<p>'+txHi(o.text,q)+'</p>').join('');
}
/* ---------- router ---------- */
/* sticky offsets follow the real header height (header wraps on mobile) */
function setHeadH(){ try{ const h=document.querySelector(".ug-head"); document.documentElement.style.setProperty("--ug-headH",((h&&h.offsetHeight)||56)+"px"); }catch(_){} }
window.addEventListener("resize",()=>{ clearTimeout(window.__ugHeadT); window.__ugHeadT=setTimeout(setHeadH,120); });
/* back-to-top floating button (bottom-right) */
(function(){
  if(document.getElementById("ugTopBtn")) return;
  const b=document.createElement("button");
  b.id="ugTopBtn"; b.className="ug-top"; b.setAttribute("aria-label","Back to top"); b.title="Back to top";
  b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>';
  b.style.color="#fff";
  b.addEventListener("click",()=>{ const sm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches; window.scrollTo({top:0,behavior:sm?"auto":"smooth"}); });
  document.body.appendChild(b);
  const onScroll=()=>{ b.classList.toggle("show",(window.scrollY||document.documentElement.scrollTop)>600); };
  window.addEventListener("scroll",onScroll,{passive:true});
  onScroll();
})();
/* language toggle (static header button; survives re-renders) */
document.addEventListener("click",e=>{
  const b=e.target&&e.target.closest?e.target.closest("#ugLangBtn"):null;
  if(!b) return;
  ugSetLang(ugLang()==='hi'?'en':'hi');
  ugApplyStatic(); render();
});
try{ document.documentElement.lang = ugLang()==='hi'?'hi':'en'; }catch(e){}
async function render(){
  refreshUpaById();
  let h = getRoute();
  if(h==="/"||h==="") h="/";
  if(!STANDALONE && h && !h.startsWith("/")){
    const el = document.querySelector(h);
    if(el){ el.scrollIntoView({behavior:"smooth",block:"start"}); return; }
    h="/";
  }
  const parts = h.split("?")[0].split("/").filter(Boolean);
  const query = {};
  if(h.includes("?")){ new URLSearchParams(h.split("?")[1]).forEach((v,k)=>query[k]=v); }
  App.innerHTML = '<div class="ug-loading"><span class="ug-spinner"></span><p>'+L('Loading…')+'</p></div>';
  window.scrollTo(0,0);
  try{
    let html="";
    if(parts.length===0) html=pHome();
    else if(parts[0]==="library") html=pLibrary();
    else if(parts[0]==="upanishad"&&parts[1]) html=await pUpanishad(parts[1]);
    else if(parts[0]==="upanishad") html=pLibrary();
    else if(parts[0]==="basics") html=pBasics();
    else if(parts[0]==="concepts") html=pConcepts();
    else if(parts[0]==="concept"&&parts[1]) html=pConcept(parts[1]);
    else if(parts[0]==="kripalu"&&parts[1]==="verse") html=await pKripaluVerse(parts[2],parts[3]);
    else if(parts[0]==="kripalu"&&parts[1]) html=pKripaluArticle(parts[1]);
    else if(parts[0]==="kripalu") html=pKripalu();
    else if(parts[0]==="purpose"||parts[0]==="bhakti"){ navReplace("/kripalu"); html=pKripalu(); }
    else if(parts[0]==="pathways") html=pPathways();
    else if(parts[0]==="pathway"&&parts[1]) html=pPathway(parts[1]);
    else if(parts[0]==="days"&&parts[1]==="transcripts"){ const tn=String(Math.min(14,Math.max(1,parseInt(parts[2],10)||1))); navReplace("/days/day-"+tn); html=await pDay(tn); }
    else if(parts[0]==="days"&&parts[1]&&parts[1].startsWith("day-")) html=await pDay(parts[1].slice(4));
    else if(parts[0]==="days") html=pDays();
    else if(parts[0]==="mahavakyas") html=pMahavakyas();
    else if(parts[0]==="glossary") html=pGlossary(query.q||"");
    else if(parts[0]==="about") html=pAbout();
    else if(parts[0]==="plan") html=pPlan();
    else if(parts[0]==="search") html=pSearch(query.q||"");
    else html='<h1>'+L("Not found")+'</h1><p><a href="#/">'+L("Home")+'</a></p>';
    App.innerHTML=html;
    bindPage();
    ugApplyStatic();
    ugTranslateDOM(App);
    ugTranslateDOM(document.querySelector(".ug-foot"));
    setHeadH();
    if(query.v){ const tel=document.getElementById("v-"+query.v); if(tel) setTimeout(()=>{ try{ tel.scrollIntoView({block:"center"}); }catch(_){} },150); }
  }catch(e){ App.innerHTML='<h1>'+L("Something broke loading this page")+'</h1><p>'+esc(e.message)+'</p>'; console.error(e); }
}
function bindPage(){
  const scrollToVerse=el=>{try{const head=document.querySelector(".ug-head");const off=(head?head.offsetHeight:56)+18;const y=el.getBoundingClientRect().top+window.scrollY-off;window.scrollTo({top:y,behavior:"smooth"});}catch(_){el.scrollIntoView({behavior:"smooth",block:"start"});}};
  App.querySelectorAll("[data-scroll]").forEach(a=>a.addEventListener("click",ev=>{ev.preventDefault();const el=document.getElementById(a.getAttribute("data-scroll"));const vid=(a.getAttribute("data-scroll")||"").replace(/^v-/,"");const link=vid?App.querySelector('[data-verse-link="'+vid+'"]'):null;if(link){App.querySelectorAll(".ug-rail-link.on").forEach(x=>x.classList.remove("on"));link.classList.add("on");}if(el){const y0=el.getBoundingClientRect().top;scrollToVerse(el);setTimeout(()=>{try{if(Math.abs(el.getBoundingClientRect().top-y0)<4){const head=document.querySelector(".ug-head");const off=(head?head.offsetHeight:56)+18;const y=el.getBoundingClientRect().top+window.scrollY-off;window.scrollTo({top:y,behavior:"auto"});}}catch(_){}},650);}const rail=App.querySelector(".ug-verse-rail");if(rail&&rail.classList.contains("open")&&window.innerWidth<=900)rail.classList.remove("open");}));
  const railToggle=App.querySelector("[data-rail-toggle]");
  const railEl=App.querySelector(".ug-verse-rail");
  if(railToggle&&railEl) railToggle.addEventListener("click",()=>railEl.classList.toggle("open"));
  if(railEl){
    const byId={};
    railEl.querySelectorAll("[data-verse-link]").forEach(a=>byId[a.getAttribute("data-verse-link")]=a);
    let cur=null;
    const setActive=link=>{if(!link||link===cur)return;if(cur)cur.classList.remove("on");cur=link;cur.classList.add("on");const d=link.closest("details");if(d&&!d.open)d.open=true;try{const top=cur.offsetTop;if(top<railEl.scrollTop||top>railEl.scrollTop+railEl.clientHeight-40)railEl.scrollTop=top-40;}catch(_){}};
    let lastIO=0;
    const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){lastIO=Date.now();const id=e.target.id.replace(/^v-/,"");setActive(byId[id]);}})},{rootMargin:"-15% 0px -70% 0px"});
    App.querySelectorAll(".ug-verse").forEach(v=>io.observe(v));
    if(window.__ugScrollH) window.removeEventListener("scroll",window.__ugScrollH);
    window.__ugScrollH=()=>{const now=Date.now();if(now-(window.__ugScrollT||0)<150)return;window.__ugScrollT=now;if(now-lastIO<2000)return;const railNow=document.querySelector(".ug-verse-rail");if(!railNow)return;const y=window.innerHeight*0.35;let best=null;document.querySelectorAll("#ugApp .ug-verse").forEach(v=>{if(v.getBoundingClientRect().top<=y)best=v;});if(best)setActive(byId[best.id.replace(/^v-/,"")]);};
    window.addEventListener("scroll",window.__ugScrollH,{passive:true});
  } else if(window.__ugScrollH){ window.removeEventListener("scroll",window.__ugScrollH); window.__ugScrollH=null; }
  App.querySelectorAll("[data-font]").forEach(b=>b.addEventListener("click",()=>{
    const d=b.getAttribute("data-font")==="inc"?1:-1;
    App.querySelectorAll(".ug-deva,.ug-verse .ug-iast").forEach(el=>{const s=parseFloat(getComputedStyle(el).fontSize)||21;el.style.fontSize=Math.min(30,Math.max(15,s+d*2))+"px";});
  }));
  if(!App.__scriptDeleg){
    App.__scriptDeleg=true;
    App.addEventListener("click", async (e)=>{
      const pill=e.target&&e.target.closest?e.target.closest("[data-script]"):null;
      if(pill&&App.contains(pill)){
        const art=pill.closest(".ug-verse"); if(!art) return;
        const which=pill.getAttribute("data-script");
        const el=art.querySelector(which==="deva"?".ug-deva":".ug-iast"); if(!el) return;
        const other=art.querySelector(which==="deva"?".ug-iast":".ug-deva");
        if(!el.hidden&&other&&other.hidden){
          pill.classList.remove("deny"); void pill.offsetWidth; pill.classList.add("deny");
          setTimeout(()=>{ try{ pill.classList.remove("deny"); }catch(_){} },300);
          return;
        }
        el.hidden=!el.hidden; syncScriptPill(pill,!el.hidden); return;
      }
      const cp=e.target&&e.target.closest?e.target.closest("[data-copy]"):null;
      if(cp&&App.contains(cp)){
        const art=cp.closest(".ug-verse"); if(!art) return;
        const txt=visibleVerseText(art);
        if(await copyText(txt)) flashBtn(cp, ICO_COPY);
        else showCopyFallback(txt);
        return;
      }
      const sh=e.target&&e.target.closest?e.target.closest("[data-share]"):null;
      if(sh&&App.contains(sh)){
        const art=sh.closest(".ug-verse"); if(!art) return;
        const txt=visibleVerseText(art);
        if(navigator.share){
          try{ await navigator.share({title:document.title,text:txt,url:shareLinkFor(art)}); return; }
          catch(err){ if(err&&err.name==="AbortError") return; }
        }
        showShareFallback(art, txt);
        return;
      }
      const ms=e.target&&e.target.closest?e.target.closest('[data-scripts="master"]'):null;
      if(ms&&App.contains(ms)){
        const cur=ms.dataset.mode||"both";
        applyScriptMode(SCRIPT_MODES[(SCRIPT_MODES.indexOf(cur)+1)%SCRIPT_MODES.length]);
      }
    });
  }
  const gq=document.getElementById("ugGlossQ");
  if(gq){ gq.addEventListener("input",()=>{ const url="/glossary?q="+encodeURIComponent(gq.value); navReplace(url); App.querySelectorAll(".ug-gloss dt,.ug-gloss dd").forEach(()=>{}); clearTimeout(window.__gq); window.__gq=setTimeout(()=>{ render(); const n=document.getElementById("ugGlossQ"); if(n){n.focus(); n.setSelectionRange(n.value.length,n.value.length);} },400); }); }
  const uj=document.getElementById("ugUpaJump");
  if(uj){ uj.addEventListener("change",()=>{ if(uj.value) navTo("/upanishad/"+uj.value); }); }
}
window.addEventListener("hashchange",()=>{
  if(STANDALONE && (location.hash||"").startsWith("#/")){
    const path=location.hash.slice(1);
    try{ history.pushState(null,"",path); }catch(_){}
  }
  const h=location.hash||"#/";
  if(h.startsWith("#/")||h==="#edit"||h==="#"||h==="") render();
  else { const el=document.querySelector(h); if(el) el.scrollIntoView({behavior:"smooth"}); else render(); }
});
window.addEventListener("popstate",()=>render());
/* standalone: clean URLs — intercept in-app #/ links into pushState navigation */
document.addEventListener("click",e=>{
  if(!STANDALONE) return;
  const a=e.target&&e.target.closest?e.target.closest('a[href^="#/"]'):null;
  if(!a||a.target==="_blank") return;
  e.preventDefault();
  navTo(a.getAttribute("href").slice(1));
});

/* header search */
const si = document.getElementById("ugSearchInput");
const sr = document.getElementById("ugSearchResults");
let sT=null;
function doSearch(q){
  q=(q||"").trim().toLowerCase();
  if(q.length<2){ sr.hidden=true; sr.innerHTML=""; return; }
  const out=[];
  CONCEPTS().forEach(c=>{ if((c.title+" "+c.def).toLowerCase().includes(q)) out.push(['Concept: '+c.title,"#/concept/"+c.slug, c.def.slice(0,100)]); });
  const tr=T();
  for(const upa of Object.keys(tr)){ const uname=UPA_BY_ID[upa]?UPA_BY_ID[upa].name:upa; for(const vid of Object.keys(tr[upa])){ const ref=(uname+" "+vid.replace("mantra-","")).toLowerCase(); if(ref.includes(q)){ out.push([uname+" · "+vid.replace("mantra-",""),"#/upanishad/"+upa,""]); if(out.length>12) break; } } if(out.length>12) break; }
  BASICS().forEach(b=>{ if(b.q.toLowerCase().includes(q)) out.push(["Basics: "+b.q,"#/basics",""]); });
  (DAYS14()).forEach(d=>{ if(((d.title||"")+" "+(d.theme||"")).toLowerCase().includes(q)) out.push(["14 Days · Day "+d.day+": "+d.title,"#/days/day-"+d.day, (d.theme||"").slice(0,100)]); });
  sr.innerHTML = out.length? out.slice(0,12).map(o=>'<a href="'+o[1]+'"><b>'+esc(LP(o[0]))+'</b><br><small>'+esc(o[2]||"")+'</small></a>').join("")+'<a href="#/search?q='+encodeURIComponent(q)+'"><b>'+L('See all results →')+'</b></a>'
    : '<a href="#/search?q='+encodeURIComponent(q)+'">'+L('No quick matches — full search →')+'</a>';
  sr.hidden=false;
  ugTranslateDOM(sr);
}
if(si){
  si.addEventListener("input",()=>{ clearTimeout(sT); sT=setTimeout(()=>doSearch(si.value),200); });
  si.addEventListener("keydown",(e)=>{ if(e.key==="Enter"){ navTo("/search?q="+encodeURIComponent(si.value)); sr.hidden=true; } if(e.key==="Escape"){ sr.hidden=true; } });
  document.addEventListener("click",(e)=>{ if(!sr.contains(e.target)&&e.target!==si) sr.hidden=true; });
}
const menuBtn=document.getElementById("ugMenuBtn");
if(menuBtn) menuBtn.addEventListener("click",()=>document.querySelector(".ug-nav").classList.toggle("open"));
document.querySelectorAll(".ug-nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".ug-nav").classList.remove("open")));

render();
