/**
 * Roda no <head>, antes da primeira pintura. Marca html[data-intro] só quando a abertura deve aparecer:
 * página inicial, primeira visita da sessão, sem preferência por movimento reduzido e fora de rastreadores.
 * Trava de segurança: se nada a remover em 7,5 s (ex.: JS da página falhou), o site é liberado sozinho.
 */
export const INTRO_SCRIPT = `(function(){try{var d=document.documentElement;if(location.pathname!=="/"||location.hash)return;if(sessionStorage.getItem("ad-intro-seen"))return;if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;if(/bot|crawl|spider|slurp|facebookexternalhit/i.test(navigator.userAgent))return;d.setAttribute("data-intro","1");setTimeout(function(){d.removeAttribute("data-intro")},7500)}catch(e){}})();`;
