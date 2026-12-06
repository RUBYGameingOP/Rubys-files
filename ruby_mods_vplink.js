javascript:(()=>{
  'use strict';
  const HOST_ID='ruby-mods-max-ui';
  const existing=document.getElementById(HOST_ID);
  if(existing){existing.remove();return;}

  const host=document.createElement('div');
  host.id=HOST_ID;
  Object.assign(host.style,{position:'fixed',inset:'0',zIndex:'2147483647',pointerEvents:'none'});
  (document.documentElement||document.body).appendChild(host);
  const root=host.attachShadow?host.attachShadow({mode:'open'}):host;

  const style=document.createElement('style');
  style.textContent=`
    :host{all:initial;color-scheme:dark;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
    *{box-sizing:border-box}
    #rm-app{--red:#ff294f;--red2:#b90e35;--muted:#a99ba2;--panel:rgba(18,13,18,.94);color:#fff;pointer-events:none}
    .rm-backdrop{position:fixed;inset:0;display:grid;place-items:center;padding:18px;background:rgba(3,2,5,.76);backdrop-filter:blur(12px);pointer-events:auto;opacity:0;animation:rmFade .28s ease forwards}
    .rm-shell{width:min(100%,410px);max-height:min(88dvh,720px);overflow:auto;position:relative;border:1px solid rgba(255,41,79,.42);border-radius:24px;background:linear-gradient(145deg,rgba(31,19,27,.98),rgba(9,9,13,.98) 58%);box-shadow:0 25px 90px rgba(0,0,0,.72),0 0 45px rgba(255,25,70,.14);padding:22px;transform:translateY(18px) scale(.97);animation:rmEnter .42s cubic-bezier(.2,.8,.2,1) forwards;isolation:isolate}
    .rm-shell:before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:radial-gradient(ellipse at 8% 0%,rgba(255,41,79,.18),transparent 42%),radial-gradient(ellipse at 100% 100%,rgba(185,14,53,.13),transparent 40%)}
    .rm-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:22px}
    .rm-brand{display:flex;align-items:center;gap:11px;min-width:0}
    .rm-mark{width:42px;height:42px;display:grid;place-items:center;border-radius:14px;background:linear-gradient(145deg,#ff365b,#8d0929);box-shadow:0 0 24px rgba(255,41,79,.32);font-weight:950;font-size:17px;letter-spacing:-1px}
    .rm-name{font-weight:900;letter-spacing:1.7px;font-size:15px;white-space:nowrap}.rm-sub{font-size:10px;color:var(--muted);letter-spacing:2px;margin-top:3px}
    .rm-actions{display:flex;gap:7px}.rm-icon{width:34px;height:34px;border:1px solid #ffffff18;border-radius:11px;background:#ffffff08;color:#eee;display:grid;place-items:center;font-size:17px;cursor:pointer;transition:.2s}
    .rm-icon:active{transform:scale(.92)}.rm-icon:hover{border-color:#ff294f88;color:#ff8297}
    .rm-eyebrow{font-size:10px;letter-spacing:2.4px;color:#ff7890;font-weight:800;margin:2px 0 8px}
    h1{font-size:clamp(23px,6vw,29px);line-height:1.12;margin:0 0 9px;letter-spacing:-.8px;font-weight:900}
    .rm-desc{font-size:12px;line-height:1.65;color:#b9adb3;margin:0 0 21px}
    .rm-grid{display:grid;grid-template-columns:1fr 1fr;gap:11px}
    .rm-engine{position:relative;text-align:left;min-width:0;border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:16px 13px;background:linear-gradient(150deg,rgba(255,255,255,.065),rgba(255,255,255,.018));color:#fff;cursor:pointer;overflow:hidden;transition:transform .22s,border-color .22s,box-shadow .22s,background .22s}
    .rm-engine:before{content:"";position:absolute;inset:-70% 40% auto -50%;height:130px;background:rgba(255,41,79,.15);filter:blur(28px);opacity:0;transition:opacity .25s}
    .rm-engine:hover{transform:translateY(-3px);border-color:#ff4969aa;box-shadow:0 12px 28px #0007,0 0 22px #ff294f18}.rm-engine:hover:before{opacity:1}.rm-engine:active{transform:scale(.975)}
    .rm-engine-icon{width:39px;height:39px;display:grid;place-items:center;border-radius:13px;background:rgba(255,41,79,.13);border:1px solid rgba(255,41,79,.28);color:#ff6b85;font-size:19px;margin-bottom:15px}
    .rm-engine strong{display:block;font-size:13px;letter-spacing:1px;margin-bottom:5px}.rm-engine small{display:block;color:#a99ba2;font-size:10px;line-height:1.45}
    .rm-engine .arrow{position:absolute;right:12px;bottom:13px;color:#ff6b85;font-size:15px}
    .rm-status{display:flex;align-items:center;gap:10px;margin-top:16px;padding:12px 13px;border-radius:14px;border:1px solid #ffffff12;background:rgba(0,0,0,.24)}
    .rm-led{width:8px;height:8px;flex:0 0 auto;border-radius:50%;background:#55d99b;box-shadow:0 0 12px #55d99b;animation:rmPulse 1.8s infinite}
    .rm-status-copy{min-width:0;flex:1}.rm-status-label{font-size:11px;font-weight:750}.rm-status-text{font-size:10px;color:#a99ba2;margin-top:3px;overflow-wrap:anywhere}
    .rm-foot{display:flex;justify-content:space-between;gap:10px;margin-top:16px;color:#746a70;font-size:9px;letter-spacing:1px}
    .rm-notice{display:none;margin-top:13px;padding:12px;border-radius:13px;border:1px solid #ffb44b55;background:#ffb44b0d;color:#f4d4a8;font-size:11px;line-height:1.55}.rm-notice.show{display:block;animation:rmFade .2s ease}
    .rm-toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,15px);max-width:calc(100vw - 30px);padding:11px 15px;border:1px solid #ff496966;border-radius:12px;background:#170d13;color:#fff;font-size:12px;box-shadow:0 10px 35px #0009;opacity:0;transition:.25s;pointer-events:none;white-space:normal;text-align:center}.rm-toast.show{opacity:1;transform:translate(-50%,0)}
    .rm-mini{position:fixed;right:14px;top:14px;display:none;align-items:center;gap:9px;padding:10px 14px;border:1px solid #ff4969a6;border-radius:15px;background:rgba(17,10,15,.94);color:#fff;box-shadow:0 8px 30px #0009,0 0 20px #ff294f22;pointer-events:auto;cursor:pointer;backdrop-filter:blur(12px)}.rm-mini.show{display:flex;animation:rmEnter .25s ease}.rm-mini-dot{width:8px;height:8px;background:#ff365b;border-radius:50%;box-shadow:0 0 10px #ff365b}.rm-mini b{font-size:11px;letter-spacing:1.2px}
    @keyframes rmFade{to{opacity:1}}@keyframes rmEnter{to{opacity:1;transform:translateY(0) scale(1)}}@keyframes rmPulse{50%{opacity:.4;box-shadow:0 0 3px #55d99b}}
    @media(max-width:360px){.rm-shell{padding:17px;border-radius:20px}.rm-engine{padding:13px 10px}.rm-engine small{font-size:9px}.rm-mark{width:38px;height:38px}}
    @media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.01ms!important}}
  `;
  root.appendChild(style);

  const app=document.createElement('div');app.id='rm-app';
  app.innerHTML=`
    <section class="rm-backdrop" id="rm-backdrop" role="dialog" aria-modal="true" aria-labelledby="rm-title">
      <div class="rm-shell">
        <header class="rm-top">
          <div class="rm-brand"><div class="rm-mark">R</div><div><div class="rm-name">RUBY MODS</div><div class="rm-sub">CONTROL INTERFACE</div></div></div>
          <div class="rm-actions"><button class="rm-icon" id="rm-min" aria-label="Minimize" title="Minimize">−</button><button class="rm-icon" id="rm-close" aria-label="Close" title="Close">×</button></div>
        </header>
        <div class="rm-eyebrow">SYSTEM INTERFACE / 01</div>
        <h1 id="rm-title">Choose your<br>workspace.</h1>
        <p class="rm-desc">Select an interface to view its status. Website verification and access steps remain under your control.</p>
        <div class="rm-grid">
          <button class="rm-engine" id="rm-vp"><span class="rm-engine-icon">↗</span><strong>VPLINK</strong><small>VpLink interface<br>Manual workflow</small><span class="arrow">→</span></button>
          <button class="rm-engine" id="rm-ar"><span class="rm-engine-icon">⌁</span><strong>AROLINK</strong><small>AroLink interface<br>Manual workflow</small><span class="arrow">→</span></button>
        </div>
        <div class="rm-status"><span class="rm-led" id="rm-led"></span><div class="rm-status-copy"><div class="rm-status-label" id="rm-status-label">SYSTEM READY</div><div class="rm-status-text" id="rm-status-text">Interface loaded successfully</div></div></div>
        <div class="rm-notice" id="rm-notice" role="status">Automation is not active. Complete any website prompts yourself; this interface does not remove ads, skip verification, or change website controls.</div>
        <footer class="rm-foot"><span>RUBY MODS</span><span>UI EDITION • 2.0</span></footer>
      </div>
    </section>
    <button class="rm-mini" id="rm-restore" aria-label="Restore RUBY MODS"><span class="rm-mini-dot"></span><b>RUBY MODS</b><span>＋</span></button>
    <div class="rm-toast" id="rm-toast" role="status" aria-live="polite"></div>
  `;
  root.appendChild(app);

  const $=id=>root.getElementById(id);
  const backdrop=$('rm-backdrop'),mini=$('rm-restore'),notice=$('rm-notice');
  let toastTimer;
  function toast(message){const el=$('rm-toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
  function setStatus(label,message,active=true){$('rm-status-label').textContent=label;$('rm-status-text').textContent=message;$('rm-led').style.background=active?'#55d99b':'#ffb44b';$('rm-led').style.boxShadow=active?'0 0 12px #55d99b':'0 0 12px #ffb44b'}
  function minimize(){backdrop.style.display='none';mini.classList.add('show')}
  function restore(){backdrop.style.display='grid';mini.classList.remove('show')}
  function close(){host.remove();document.removeEventListener('keydown',onKey)}
  function choose(name){setStatus(name+' SELECTED','Manual workflow selected. No page automation is running.',false);notice.classList.add('show');toast(name+' interface selected')}
  function onKey(e){if(e.key==='Escape')close()}
  $('rm-vp').addEventListener('click',()=>choose('VPLINK'));
  $('rm-ar').addEventListener('click',()=>choose('AROLINK'));
  $('rm-min').addEventListener('click',minimize);
  $('rm-close').addEventListener('click',close);
  mini.addEventListener('click',restore);
  backdrop.addEventListener('click',e=>{if(e.target===backdrop)minimize()});
  document.addEventListener('keydown',onKey);
})();

