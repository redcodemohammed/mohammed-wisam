/**
 * First-visit "cargo build" intro.
 *
 * Injected as an inline script at the top of <body>, so it runs before the page paints and
 * the overlay never flashes in after the content. The overlay is not in the prerendered
 * HTML: crawlers, no-JS visitors and link previews get the page untouched.
 *
 * Shown when: first visit in this browser and no reduced-motion setting, or `?intro` is in
 * the URL (forces a replay). Any key, click, touch or scroll skips it.
 * `window.__mwIntro` is a promise that resolves once the overlay is gone, so the hero
 * animations can wait for it (see `whenIntroDone`).
 *
 * Kept as a plain JS string on purpose: the server build rewrites `window`/`location` in
 * real functions, which would break `fn.toString()`.
 */
const LINES = [
  ['Compiling', 'ferris v0.1.0'],
  ['Compiling', 'nuxt v4.0.0'],
  ['Compiling', 'mohammed_wisam v4.0.0'],
  ['Finished', '`release` profile [optimized] in 0.48s'],
  ['Running', '`target/release/mohammed_wisam`']
]
const AT = [0, 90, 180, 320, 420] // ms each line appears
const FADE_AT = 600
const FADE_MS = 200

const CSS = `#mw-intro{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;\
background:#110d0b;color:#d6c7b8;font:400 clamp(10.5px,2.9vw,15px)/1.75 'Fira Code',ui-monospace,monospace;padding:24px;\
animation:mw-intro-out ${FADE_MS}ms ease-out ${FADE_AT}ms forwards}\
#mw-intro .l{white-space:pre-wrap;padding-left:12ch;text-indent:-12ch;opacity:0;animation:mw-intro-in 1ms linear forwards}\
#mw-intro b{color:#8fbf6a;font-weight:700;display:inline-block;width:11ch;text-align:right;text-indent:0}\
#mw-intro i{display:inline-block;width:.6em;height:1.1em;vertical-align:text-bottom;background:#fb7a3c;margin-left:1ch;\
animation:mw-intro-blink .5s steps(1) infinite}\
@keyframes mw-intro-in{to{opacity:1}}@keyframes mw-intro-out{to{opacity:0;visibility:hidden}}@keyframes mw-intro-blink{50%{opacity:0}}`

export const buildIntroScript = `(function(){
var show=false;
try{
var forced=/[?&]intro(=|&|$)/.test(location.search);
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
show=forced||(!localStorage.getItem('mw:intro-seen')&&!reduced);
localStorage.setItem('mw:intro-seen','1');
}catch(e){}
if(!show)return;
var lines=${JSON.stringify(LINES)},at=${JSON.stringify(AT)};
var style=document.createElement('style');style.textContent=${JSON.stringify(CSS)};
var el=document.createElement('div');el.id='mw-intro';el.setAttribute('aria-hidden','true');
var box=document.createElement('div');
lines.forEach(function(l,i){
var line=document.createElement('div');line.className='l';line.style.animationDelay=at[i]+'ms';
var b=document.createElement('b');b.textContent=l[0];line.appendChild(b);line.appendChild(document.createTextNode(' '+l[1]));
if(i===lines.length-1)line.appendChild(document.createElement('i'));
box.appendChild(line);
});
el.appendChild(box);document.head.appendChild(style);document.body.insertBefore(el,document.body.firstChild);
var events=['keydown','pointerdown','wheel','touchstart'],done,timer;
window.__mwIntro=new Promise(function(resolve){
done=function(){clearTimeout(timer);events.forEach(function(e){removeEventListener(e,done,true)});el.remove();style.remove();resolve()};
timer=setTimeout(done,${FADE_AT + FADE_MS});
});
events.forEach(function(e){addEventListener(e,done,{capture:true,passive:true})});
})()`

/** Run `cb` once the first-visit intro has finished (immediately if there is none). */
export const whenIntroDone = (cb: () => void) => {
  const intro = import.meta.client
    ? (window as Window & { __mwIntro?: Promise<void> }).__mwIntro
    : undefined
  if (intro) intro.then(cb)
  else cb()
}
