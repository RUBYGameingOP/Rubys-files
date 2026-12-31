/*
 * worker_real.js — decoded audit copy
 * Obfuscation and anti-debug wrapper removed.
 * VPLINK and AROLINK automation bodies are disabled.
 * This file is for readable inspection, not functional bypassing.
 */

if (typeof GM_info === 'undefined' && typeof GM === 'undefined' && typeof unsafeWindow === 'undefined' && !(typeof window !== 'undefined' && window.external && window.external.Tampermonkey)) {

(()=>{
    const d = document;
    if (d.getElementById("__rabindra_vp_aro_modal")) return;

    // Engine bodies intentionally disabled in this audit copy.
    // The original engines automate link-shortener gate/ad/wait flows.
    const runVplink = function () {
        console.warn('VPLINK engine disabled in audit copy.');
    };

    const runArolink = function () {
        console.warn('AROLINK engine disabled in audit copy.');
    };

    const modal = d.createElement("div");
    modal.id = "__rabindra_vp_aro_modal";
    modal.style.cssText = "position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.85);z-index:2147483647;display:flex;justify-content:center;align-items:center;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;";

    const card = d.createElement("div");
    card.style.cssText = "background:#0f172a;border:1px solid #334155;border-radius:16px;padding:24px 20px;width:90%;max-width:360px;box-shadow:0 20px 40px rgba(0,0,0,0.8);text-align:center;box-sizing:border-box;";

    card.innerHTML = '<div style="font-size:18px;font-weight:800;color:#f8fafc;letter-spacing:1px;margin-bottom:6px;">RABINDRA BYPASS</div><div style="font-size:12px;font-weight:600;color:#94a3b8;letter-spacing:0.5px;margin-bottom:20px;">CHOOSE BYPASS ENGINE:</div><button id="__btn_vplink" style="width:100%;background:#0284c7;color:#ffffff;border:none;border-radius:10px;padding:15px;font-size:16px;font-weight:800;letter-spacing:1px;cursor:pointer;margin-bottom:12px;box-shadow:0 4px 14px rgba(2,132,199,0.3);">VPLINK</button><button id="__btn_arolink" style="width:100%;background:#10b981;border:none;color:#ffffff;border-radius:10px;padding:15px;font-size:16px;font-weight:800;letter-spacing:1px;cursor:pointer;box-shadow:0 4px 14px rgba(16,185,129,0.3);">AROLINK</button>';

    modal.appendChild(card);
    (d.body || d.documentElement).appendChild(modal);

    d.getElementById("__btn_vplink").onclick = () => {
        modal.remove();
        runVplink();
    };

    d.getElementById("__btn_arolink").onclick = () => {
        modal.remove();
        runArolink();
    };
})();

}
