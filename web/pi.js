/* Powered by PharmacyIntel.ai: one line for the bottom of every website (Rishi, 27 Dec 2026). Shared by all sites. Safe to load twice. */
;(function(){
var D=document;function add(){
if(D.getElementById('pi-by'))return;
var f=D.querySelector('.rf .fb'),old=D.getElementById('rbh-footer')||D.querySelector('.footer-wrap')||D.querySelector('footer')||D.body;if(!f&&!old)return;
var h=D.createElement('div');h.id='pi-by';h.style.cssText='display:block!important;width:100%!important;margin:0!important;padding:0!important;float:none!important;clear:both!important';
if(!h.attachShadow)return;var s=h.attachShadow({mode:'open'});
s.innerHTML='<style>*{box-sizing:border-box}.row{display:flex;justify-content:center;padding:'+(f?'4px 16px 100px':'20px 16px 92px')+';background:#0b2a5b;font-family:Poppins,Inter,system-ui,Arial,sans-serif}'+
'a{position:relative;display:inline-flex;align-items:center;gap:14px;max-width:100%;min-height:60px;padding:8px 22px 8px 9px;border-radius:18px;background:#0b1020;border:1px solid rgba(52,227,164,.55);color:#eef2ff;text-decoration:none;overflow:hidden;transition:border-color .2s,transform .2s}'+
'a:hover{border-color:#34e3a4;transform:translateY(-1px)}a:focus-visible{outline:3px solid #ffad1f;outline-offset:3px}'+
'.m{flex:none;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;background:rgba(52,227,164,.14)}svg{display:block;width:32px;height:32px}'+
'.t{display:flex;flex-direction:column;line-height:1.2}.t small{font-size:14px;color:#c8d0e6}.t b{font-size:20px;font-weight:500;letter-spacing:-.02em;white-space:nowrap}.t i{font-style:normal;font-weight:600;color:#34e3a4}.t u{text-decoration:none;color:#c8d0e6}'+
'.p{stroke-dasharray:62;stroke-dashoffset:0}.on .p,a:hover .p{animation:d 1.5s ease-out}.on svg,a:hover svg{animation:b 1.5s ease-out}'+
'@keyframes d{0%{stroke-dashoffset:62}65%,100%{stroke-dashoffset:0}}@keyframes b{0%,55%,100%{transform:scale(1)}68%{transform:scale(1.13)}82%{transform:scale(.98)}}'+
'@media(prefers-reduced-motion:reduce){a,.p,svg{animation:none!important;transition:none!important;transform:none!important}}</style>'+
'<div class="row"><a href="https://pharmacyintel.ai/" target="_blank" rel="nofollow noopener" aria-label="Powered by PharmacyIntel.ai, opens in a new tab"><span class="m"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M18 4h12a2 2 0 0 1 2 2v12h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H32v12a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2V30H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h12V6a2 2 0 0 1 2-2z" fill="#34E3A4"/><polyline class="p" points="7,27 17,27 21,20 26,29 31,17 41,17" fill="none" stroke="#0B1020" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="t"><small>Powered by</small><b>Pharmacy<i>Intel</i><u>.ai</u></b></span></a></div>';
if(f){var w=f.querySelector('.w');if(w)w.style.setProperty('padding-bottom','20px','important');f.appendChild(h);}else if(old===D.body)old.appendChild(h);else old.parentNode.insertBefore(h,old.nextSibling);
/* the pulse draws once when it comes into view, and again if you point at it */
var a=s.querySelector('a');if(window.IntersectionObserver)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){a.className='on';o.disconnect();}},{threshold:.6}).observe(h);
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',add);else add();
})();
