// Hindi/English language switch — framework.
// lang persisted in localStorage 'ug-lang' ('en' default). Dictionaries live in
// src/i18n-chrome.js (UG_L, chrome strings keyed by exact English) and the
// src/content-hi-*.js mirrors (structured Hindi data). Patterns in UG_LP.
window.UG_L = window.UG_L || {};
window.UG_LP = window.UG_LP || [];
export function ugLang(){ try{ return localStorage.getItem('ug-lang')||'en'; }catch(e){ return 'en'; } }
export function ugSetLang(l){
  try{ localStorage.setItem('ug-lang', l); }catch(e){}
  try{ document.documentElement.lang = (l==='hi'?'hi':'en'); }catch(e){}
}
// Normalise: trimmed variants of every key (many EN keys carry trailing spaces for
// inline concatenation, but the DOM walk looks up trimmed text nodes).
function ensureNorm(){
  try{
    const L = window.UG_L||{};
    for(const k of Object.keys(L)){
      const t = String(k).trim();
      if(t && t!==k && L[t]==null) L[t] = String(L[k]).trim();
    }
  }catch(e){}
}
// L: exact-match lookup for static English strings. Unknown or EN mode: identity.
// In HI mode, falls back to UG_LP patterns so L() covers dynamic strings too.
export function L(s){
  if(ugLang()!=='hi') return s;
  ensureNorm();
  const v = window.UG_L[s];
  if(v!=null) return v;
  const arr = window.UG_LP||[];
  for(let i=0;i<arr.length;i++){
    try{ const r = String(s).replace(arr[i][0], arr[i][1]); if(r!==s) return r; }catch(e){}
  }
  return s;
}
// LP: regex-pattern lookup for dynamic strings (verse numbers, rail labels...).
// Each entry: [RegExp, replacement]. First match wins.
export function LP(s){
  if(ugLang()!=='hi') return s;
  ensureNorm();
  const v = window.UG_L[s];
  if(v!=null) return v;
  const arr = window.UG_LP||[];
  for(let i=0;i<arr.length;i++){
    const r = String(s).replace(arr[i][0], arr[i][1]);
    if(r!==s) return r;
  }
  return s;
}
// Devanagari digits for Hindi mode. Verbatim sources (transcript bodies, code,
// verse ids) are never touched — only UI/chrome numbers are converted.
const HI_DIGITS = "०१२३४५६७८९";
export function hiNum(s){ return String(s).replace(/[0-9]/g, d=>HI_DIGITS[+d]); }
// Verse-id display in Hindi: mantra-3.2 → मंत्र ३.२ (functional ids/anchors untouched).
export function hiRef(id){
  if(ugLang()!=='hi') return id;
  const m = String(id).match(/^mantra-([\d.]+)$/);
  if(m) return "मंत्र "+hiNum(m[1]);
  return hiNum(id);
}
// English month names → Hindi, only in date context (digits adjacent). Then hiNum.
const HI_MONTHS = {january:"जनवरी",february:"फ़रवरी",march:"मार्च",april:"अप्रैल",may:"मई",june:"जून",july:"जुलाई",august:"अगस्त",september:"सितंबर",october:"अक्टूबर",november:"नवंबर",december:"दिसंबर",jan:"जनवरी",feb:"फ़रवरी",mar:"मार्च",apr:"अप्रैल",jun:"जून",jul:"जुलाई",aug:"अगस्त",sep:"सितंबर",sept:"सितंबर",oct:"अक्टूबर",nov:"नवंबर",dec:"दिसंबर"};
const MONTH_RE = "(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)";
export function hiDates(s){
  if(ugLang()!=='hi') return String(s);
  try{
    return String(s).replace(new RegExp("\\b(\\d{1,2})\\s*"+MONTH_RE+"\\b\\s*(\\d{4})?","gi"),
      (m,d,mon,y)=> d+" "+(HI_MONTHS[String(mon).toLowerCase()]||mon)+(y?" "+y:""));
  }catch(e){ return String(s); }
}
function inVerbatim(el){
  try{ return el && el.closest && el.closest('.ug-tx-body,.mono,code,pre'); }catch(e){ return null; }
}
export function ugTranslateDigits(root){
  if(ugLang()!=='hi') return;
  root = root||document;
  let walker;
  try{ walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode(n){
    const v = n.nodeValue;
    if(!v || !/[0-9]/.test(v)) return NodeFilter.FILTER_REJECT;
    const p = n.parentElement;
    if(!p) return NodeFilter.FILTER_REJECT;
    if(p.closest('[lang="sa"],.ug-deva,.ug-iast')) return NodeFilter.FILTER_REJECT;
    if(inVerbatim(p)) return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT;
  }});}catch(e){ return; }
  try{ while(walker.nextNode()){ const n = walker.currentNode; n.nodeValue = hiNum(hiDates(n.nodeValue)); } }catch(e){}
}
// Static header/footer (index.html + standalone.html) carry data-i18n="<English>".
export function ugApplyStatic(){  const hi = ugLang()==='hi';
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    el.innerHTML = hi ? hiNum(window.UG_L[key]||key) : key;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{
    const key = el.getAttribute('data-i18n-ph');
    el.placeholder = hi ? hiNum(window.UG_L[key]||key) : key;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>{
    const key = el.getAttribute('data-i18n-aria');
    el.setAttribute('aria-label', hi ? hiNum(window.UG_L[key]||key) : key);
  });
  const btn = document.getElementById('ugLangBtn');
  if(btn){ btn.textContent = hi ? 'English' : 'हिन्दी'; btn.setAttribute('aria-label', hi ? 'Switch to English' : 'हिन्दी में देखें'); }
}
// Post-render DOM translation: exact-match every remaining Latin-script text node
// (and title/alt/placeholder/aria-label attributes) against UG_L, with UG_LP fallback.
// Sanskrit/IAST (.ug-deva, .ug-iast, [lang=sa]) and URLs are skipped. Mantra ids
// (mantra-3.2) are rendered in Hindi by the templates via hiRef(); any ASCII
// remainder (counts, "Central question:", rail totals) is translated here.
// Idempotent: Hindi output never matches an English key, so re-runs are no-ops.
export function ugTranslateDOM(root){
  if(ugLang()!=='hi') return;
  ensureNorm();
  root = root||document;
  const skipTags = {SCRIPT:1, STYLE:1, NOSCRIPT:1, TEXTAREA:1, OPTION:1};
  let walker;
  try{ walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode(n){
    const v = n.nodeValue;
    if(!v || !/[A-Za-z0-9]/.test(v)) return NodeFilter.FILTER_REJECT;
    const p = n.parentElement;
    if(!p) return NodeFilter.FILTER_REJECT;
    if(skipTags[p.tagName]) return NodeFilter.FILTER_REJECT;
    if(p.closest('[lang="sa"],.ug-deva,.ug-iast,[data-i18n]')) return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT;
  }});}catch(e){ return; }
  const nodes = [];
  try{ while(walker.nextNode()) nodes.push(walker.currentNode); }catch(e){}
  for(const n of nodes){
    const orig = n.nodeValue, k = orig.trim();
    if(!k) continue;
    let out = orig;
    if(/[A-Za-z]/.test(k)){
      let h = window.UG_L[k];
      if(h==null) h = LP(k);
      if(h!==k) out = orig.replace(k, h);
    }
    if(/[0-9]/.test(out) && !inVerbatim(n.parentElement)) out = hiNum(hiDates(out));
    if(out!==orig) n.nodeValue = out;
  }
  let els = [];
  try{ els = root.querySelectorAll ? [...root.querySelectorAll('[title],[alt],[placeholder],[aria-label]')] : []; }catch(e){}
  for(const el of els){
    try{ if(el.closest && el.closest('[lang="sa"],.ug-deva,.ug-iast')) continue; }catch(e){}
    for(const at of ['title','alt','placeholder','aria-label']){
      let v = null;
      try{ v = el.getAttribute(at); }catch(e){}
      if(!v || !/[A-Za-z0-9]/.test(v)) continue;
      if(/^(https?:|#\/|src\/)/.test(v)) continue;
      if(at==='alt' && /[\\/_.]\w+\.(png|webp|jpg|jpeg|svg|json|js|html)/i.test(v)) continue;
      if(at==='alt' && /_/.test(v) && !window.UG_L[v]) continue;
      let h = v;
      if(/[A-Za-z]/.test(v)){
        h = window.UG_L[v];
        if(h==null) h = LP(v);
      }
      if(/[0-9]/.test(h)) h = hiNum(hiDates(h));
      if(h!==v){ try{ el.setAttribute(at, h); }catch(e){} }
    }
  }
}
