// "Get the app" routing (two-paths P1, Dec 2026).
//
// Every "Get the app" link on the site points at /early-access, in pages,
// articles, tools and the nav. That page is the one for a computer: the App
// Store badge and a QR code to scan with the iPhone in your pocket.
//
// On an iPhone or an iPad, the detour is a click too many. This script, inlined
// in the root layout's <head> (like the reveal bootstrap, zero bundle JS),
// catches a click on any same-site link to /early-access before React or the
// Next router see it, and sends the visitor straight to the App Store, with
// the campaign (`ct`) App Store Connect uses to count installs per page:
// `?from=x` on the link → "web-x", otherwise the page the click came from
// ("/tools/lpa-unit-converter" → "web-lpa-unit-converter", "/" → "web-home"),
// the same rule as appStoreUrl() / campaignFromPath() in ./appStore.ts.
//
// A link can carry `data-ppid="<custom product page id>"` to open one of the
// App Store's custom product pages (the Apple Watch or the Bloodwork page) once
// they exist in App Store Connect.
//
// What it never does: rewrite an href (the HTML stays the same for crawlers,
// for hydration and on a computer), act on a modified click (cmd, ctrl, shift,
// alt, middle button: the browser's own behaviour wins), or act anywhere but
// iOS and iPadOS (an iPad reports itself as a Mac with touch since iPadOS 13).
// Without JavaScript, the link still reaches /early-access and its badge.

export const GET_APP_SCRIPT = `(function(){try{var n=navigator,u=n.userAgent||'';if(!(/iPhone|iPad|iPod/.test(u)||(/Macintosh/.test(u)&&n.maxTouchPoints>1)))return;var B='https://apps.apple.com/app/merios/id6760352598';var s=function(c){c=(c||'').toLowerCase().replace(/[^a-z0-9-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40);return c||'web';};window.addEventListener('click',function(e){if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var t=e.target,a=t&&t.closest?t.closest('a[href]'):null;if(!a)return;var l;try{l=new URL(a.href,location.href);}catch(x){return;}if(l.origin!==location.origin||l.pathname.replace(/\\/+$/,'')!=='/early-access')return;var f=l.searchParams.get('from'),p=location.pathname.replace(/\\/+$/,''),q=p.split('/').pop();var c=f?'web-'+f:(p.indexOf('/early-access')===0?'web-early-access':(q?'web-'+q:'web-home'));var pp=a.getAttribute('data-ppid');e.preventDefault();e.stopPropagation();location.href=B+'?pt=128637372&ct='+s(c)+'&mt=8'+(pp?'&ppid='+encodeURIComponent(pp):'');},true);}catch(x){}})();`;
