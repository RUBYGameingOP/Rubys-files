javascript:(()=>{ 'use strict';
/* ================================================================================
   RUBY MODS PRO • V4.0.0
   Modal (Rabindra style) + real VPLINK/AROLINK bypass logic
   Bypass logic sourced from AdsBypasser PR #4213 (merged 2026-12-14)
   ================================================================================ */

const VERSION='V4.0.0';
const BRAND='RUBY MODS';
const HOST_ID='ruby-mods-pro-v400';
const LS_AUTO='ruby_auto_v4';
const LS_ENGINE='ruby_engine_v4';

try{ if(typeof window.__rm_v4_cleanup==='function') window.__rm_v4_cleanup(); }catch(e){}
try{ document.querySelectorAll('[id^="ruby-mods-pro-"]').forEach(e=>e.remove()); }catch(e){}

/* ---------- popup shield ---------- */
try{
  window.open=function(url){
    if(url&&typeof url==='string'&&url!=='about:blank'&&!url.startsWith('javascript:')){
      try{ location.href=url; }catch(e){}
    }
    return window;
  };
  window.alert=function(){};
  const _ac=HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click=function(){
    try{ this.removeAttribute('target'); this.target='_self'; }catch(e){}
    return _ac.apply(this,arguments);
  };
  setInterval(()=>{ try{ document.querySelectorAll('a[target="_blank"]').forEach(a=>{ a.removeAttribute('target'); a.target='_self'; }); }catch(e){} },400);
}catch(e){}

/* ---------- ad cleaner ---------- */
function rmAds(){
  const sel=['#gcont','#adOverlay','#ggd-container','#stick','#loading-container','#gads','#overcn',
    '#block-cont-1','.ad-container','[id^="div-gpt-ad"]','[id^="google_ads"]',
    'iframe[src*="doubleclick"]','iframe[src*="googlesyndication"]','iframe[src*="safeframe"]',
    'ins.adsbygoogle','.adsbygoogle','.google-auto-placed','#blocks-code','.code-block-2'];
  let st=document.getElementById('_rmAdCss');
  if(!st){
    st=document.createElement('style'); st.id='_rmAdCss';
    st.textContent=sel.join(',')+'{display:none!important;visibility:hidden!important;pointer-events:none!important;height:0!important;max-height:0!important;overflow:hidden!important}';
    (document.head||document.documentElement).appendChild(st);
  }
  sel.forEach(q=>{ try{ document.querySelectorAll(q).forEach(e=>e.remove()); }catch(e){} });
}

/* ---------- status pill ---------- */
let _pill=null;
function setPill(msg){
  try{
    if(!_pill){
      _pill=document.createElement('div'); _pill.id='__rm_pill';
      _pill.style.cssText=['position:fixed','left:50%','top:0','transform:translateX(-50%)',
        'z-index:2147483646','width:min(96vw,760px)',
        'background:linear-gradient(90deg,#1a0a12,#12080e)','color:#fff',
        'font:700 15px/1.4 system-ui,sans-serif','padding:12px 18px 14px',
        'border-radius:0 0 16px 16px','opacity:.97','pointer-events:none',
        'box-shadow:0 8px 28px rgba(0,0,0,.5),0 0 20px rgba(255,36,88,.2)',
        'text-align:center','box-sizing:border-box',
        'border:1px solid rgba(255,36,88,.35)','border-top:none'].join(';');
      const nm=document.createElement('div'); nm.textContent=BRAND;
      nm.style.cssText='color:#ff2d55;font:900 18px/1.2 system-ui,sans-serif;letter-spacing:2px;margin-bottom:4px';
      const tx=document.createElement('div'); tx.id='__rm_pill_text';
      tx.style.cssText='white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#f0e6ea;font-size:13px';
      _pill.appendChild(nm); _pill.appendChild(tx);
      (document.body||document.documentElement).appendChild(_pill);
    }
    const el=document.getElementById('__rm_pill_text');
    if(el) el.textContent=msg;
  }catch(e){}
}

/* ---------- helpers ---------- */
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function vis(el){
  if(!el) return false;
  try{ const s=getComputedStyle(el); return s.display!=='none'&&s.visibility!=='hidden'&&el.offsetParent!==null; }
  catch(e){ return false; }
}
function isHttpLink(link){
  if(!link) return false;
  const rawHref=link.getAttribute('href')||'';
  return !rawHref.startsWith('#') && !/^javascript:/i.test(rawHref) && /^https?:\/\//i.test(link.href);
}
function getCookie(name){
  const m=document.cookie.match(new RegExp('(?:^|;\\s*)'+name+'=([^;]*)'));
  return m?decodeURIComponent(m[1]):'';
}

/* ============================================================
   VPLINK BYPASS — source: AdsBypasser PR #4213
   Handles: pipefitter.in (2 intermediate) + vplink.in (final gate)
   ============================================================ */
async function runVplink(){
  if(window.__rm_vp_active) return;
  window.__rm_vp_active=1;
  rmAds();
  setPill('VPLINK • bypass running…');

  try{
    document.cookie='adcadg=insurance,online_colleges,study_abroad,finance,loan; path=/; max-age=3600;';
    document.cookie='eonudb=insurance,online_colleges,study_abroad,finance,loan; path=/; max-age=3600;';
    document.cookie='user_in=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
  }catch(e){}

  const host=location.hostname.replace(/^www\./,'');

  // ── pipefitter.in (intermediate steps)
  if(/^pipefitter\.in$/.test(host)){
    const stepOneLink=document.querySelector('#tp-snp2')?.closest('a');
    if(isHttpLink(stepOneLink)){
      setPill('VPLINK step 1/2 — waiting 6s…');
      await sleep(6000);
      location.href=stepOneLink.href;
      return;
    }

    const stepTwoLink=document.querySelector('#btn1');
    if(document.querySelector('#btn7') && isHttpLink(stepTwoLink)){
      setPill('VPLINK step 2/2 — waiting 6s…');
      await sleep(6000);
      document.cookie='iotes=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      location.href=stepTwoLink.href;
      return;
    }
    setPill('VPLINK • no pipefitter button found');
    window.__rm_vp_active=0;
    return;
  }

  // ── vplink.in (final gate)
  if(/^vplink\.in$/.test(host)){
    // AdLinkFly anti-bypass: title suffix check
    document.title=document.title.replace(/ - AdsBypasser$/,'');

    // AdLinkFly ab cookie: 1 → 2
    if(getCookie('ab')==='1'){
      document.cookie='ab=2; path=/';
    }

    // Wait for #get-link to be enabled with real URL
    const target=await new Promise((resolve)=>{
      const started=Date.now();
      const iv=setInterval(()=>{
        const link=document.querySelector('#get-link');
        if(link && !link.classList.contains('disabled') && isHttpLink(link)){
          clearInterval(iv);
          resolve(link.href);
        }
        if(Date.now()-started>60000){
          clearInterval(iv);
          resolve(null);
        }
      },200);
    });

    if(target){
      setPill('VPLINK ✓ opening target');
      location.href=target;
      return;
    }

    // Fallback: body > center a[href]
    const redirectLink=document.querySelector('body > center a[href]');
    if(isHttpLink(redirectLink)){
      setPill('VPLINK ✓ fallback redirect');
      location.href=redirectLink.href;
      return;
    }

    setPill('VPLINK • target not found');
    window.__rm_vp_active=0;
    return;
  }

  // ── other hosts — generic clicker
  const IDS=['tp-snp2','cross-snp2','btn7','btn6','btn1','continueBtn','continue-btn','getlink','get-link','startCountdownBtn','cs-block-snp','ce-btn'];
  const WORDS=['continue','verify','get link','next','proceed','download','unlock','go'];
  let hits=0;
  const iv=setInterval(()=>{
    rmAds();
    for(const id of IDS){
      const el=document.getElementById(id);
      if(vis(el)){
        if(id==='cross-snp2'){ try{ document.cookie='_uocat=value;path=/;max-age=86400'; }catch(e){} }
        el.click(); hits++; setPill('VPLINK • #'+id+' ('+hits+')'); return;
      }
    }
    for(const el of document.querySelectorAll('button,input[type="button"],input[type="submit"],a,.ce-btn')){
      const t=(el.innerText||el.value||'').trim().toLowerCase();
      if(WORDS.some(w=>t===w||t.includes(w))&&vis(el)){ el.click(); hits++; setPill('VPLINK • '+t+' ('+hits+')'); return; }
    }
  },900);
  setTimeout(()=>{ clearInterval(iv); setPill(hits?'VPLINK done • '+hits:'VPLINK stopped'); window.__rm_vp_active=0; },180000);
}

/* ============================================================
   AROLINK BYPASS — AdLinkFly pattern (same gate structure)
   Handles: arolink.in and common AdLinkFly mirrors
   ============================================================ */
async function runArolink(){
  if(window.__rm_ar_active) return;
  window.__rm_ar_active=1;
  rmAds();
  setPill('AROLINK • bypass running…');

  const host=location.hostname.replace(/^www\./,'');

  // AdLinkFly pattern hosts
  if(/arolink|arolinks/i.test(host)){
    document.title=document.title.replace(/ - AdsBypasser$/,'');

    if(getCookie('ab')==='1'){
      document.cookie='ab=2; path=/';
    }

    // Wait for #get-link
    const target=await new Promise((resolve)=>{
      const started=Date.now();
      const iv=setInterval(()=>{
        const link=document.querySelector('#get-link') || document.querySelector('a.btn-primary[href*="http"]') || document.querySelector('a[href*="/go/"]');
        if(link && !link.classList.contains('disabled') && isHttpLink(link)){
          clearInterval(iv);
          resolve(link.href);
        }
        if(Date.now()-started>60000){
          clearInterval(iv);
          resolve(null);
        }
      },200);
    });

    if(target){
      setPill('AROLINK ✓ opening target');
      location.href=target;
      return;
    }
  }

  // Generic clicker fallback
  const IDS=['tp-snp2','cross-snp2','btn7','btn6','btn1','continueBtn','continue-btn','getlink','get-link','startCountdownBtn','cs-block-snp','ce-btn'];
  const WORDS=['continue','verify','get link','next','proceed','download','unlock','go'];
  let hits=0;
  const iv=setInterval(()=>{
    rmAds();
    for(const id of IDS){
      const el=document.getElementById(id);
      if(vis(el)){
        if(id==='cross-snp2'){ try{ document.cookie='_uocat=value;path=/;max-age=86400'; }catch(e){} }
        el.click(); hits++; setPill('AROLINK • #'+id+' ('+hits+')'); return;
      }
    }
    for(const el of document.querySelectorAll('button,input[type="button"],input[type="submit"],a,.ce-btn')){
      const t=(el.innerText||el.value||'').trim().toLowerCase();
      if(WORDS.some(w=>t===w||t.includes(w))&&vis(el)){ el.click(); hits++; setPill('AROLINK • '+t+' ('+hits+')'); return; }
    }
  },1100);
  setTimeout(()=>{ clearInterval(iv); setPill(hits?'AROLINK done • '+hits:'AROLINK stopped'); window.__rm_ar_active=0; },120000);
}

/* ============================================================
   RABINDRA-STYLE MODAL — choose engine (matches worker modal UI)
   ============================================================ */
function showModal(){
  if(document.getElementById('__rabindra_vp_aro_modal')) return;
  const modal=document.createElement('div');
  modal.id='__rabindra_vp_aro_modal';
  modal.style.cssText='position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.85);z-index:2147483647;display:flex;justify-content:center;align-items:center;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;';

  const card=document.createElement('div');
  card.style.cssText='background:#0f172a;border:1px solid #334155;border-radius:16px;padding:24px 20px;width:90%;max-width:360px;box-shadow:0 20px 40px rgba(0,0,0,0.8);text-align:center;box-sizing:border-box;';

  card.innerHTML=
    '<div style="font-size:18px;font-weight:800;color:#f8fafc;letter-spacing:1px;margin-bottom:6px;">RUBY MODS</div>'+
    '<div style="font-size:11px;font-weight:600;color:#ff2d55;letter-spacing:2px;margin-bottom:2px;">'+VERSION+'</div>'+
    '<div style="font-size:12px;font-weight:600;color:#94a3b8;letter-spacing:0.5px;margin-bottom:20px;">CHOOSE BYPASS ENGINE:</div>'+
    '<button id="__btn_vplink" style="width:100%;background:#0284c7;color:#ffffff;border:none;border-radius:10px;padding:15px;font-size:16px;font-weight:800;letter-spacing:1px;cursor:pointer;margin-bottom:12px;box-shadow:0 4px 14px rgba(2,132,199,0.3);">VPLINK</button>'+
    '<button id="__btn_arolink" style="width:100%;background:#10b981;border:none;color:#ffffff;border-radius:10px;padding:15px;font-size:16px;font-weight:800;letter-spacing:1px;cursor:pointer;box-shadow:0 4px 14px rgba(16,185,129,0.3);">AROLINK</button>'+
    '<div style="margin-top:14px;font-size:10px;color:#64748b;letter-spacing:1px;">STRICT NOTICE • Use only on links you own</div>';

  modal.appendChild(card);
  (document.body||document.documentElement).appendChild(modal);

  document.getElementById('__btn_vplink').onclick=()=>{
    try{ localStorage.setItem(LS_AUTO,'1'); localStorage.setItem(LS_ENGINE,'VPLINK'); }catch(e){}
    modal.remove();
    runVplink();
  };
  document.getElementById('__btn_arolink').onclick=()=>{
    try{ localStorage.setItem(LS_AUTO,'1'); localStorage.setItem(LS_ENGINE,'AROLINK'); }catch(e){}
    modal.remove();
    runArolink();
  };
  modal.addEventListener('click',e=>{ if(e.target===modal) modal.remove(); });
}

/* ---------- auto-run on next page ---------- */
try{
  const auto=localStorage.getItem(LS_AUTO)==='1';
  const eng=(localStorage.getItem(LS_ENGINE)||'').toUpperCase();
  if(auto && eng==='VPLINK'){ runVplink(); }
  else if(auto && eng==='AROLINK'){ runArolink(); }
  else { showModal(); }
}catch(e){ showModal(); }

/* ---------- cleanup hook ---------- */
window.__rm_v4_cleanup=()=>{
  try{ if(_pill) _pill.remove(); _pill=null; }catch(e){}
  try{ const m=document.getElementById('__rabindra_vp_aro_modal'); if(m) m.remove(); }catch(e){}
};

})();
