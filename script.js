
(()=>{
const $=id=>document.getElementById(id);
// Apply the editable text from messages.js without altering HTML structure.
document.title = MESSAGES.browserTabTitle;
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_COMMENT);
while (walker.nextNode()) {
  const marker = walker.currentNode;
  if (!marker.data.startsWith('message:')) continue;
  const key = marker.data.slice(8);
  if (typeof MESSAGES[key] !== 'string') continue;
  const next = marker.nextSibling;
  if (next && next.nodeType === Node.TEXT_NODE) next.data = MESSAGES[key];
  else marker.after(document.createTextNode(MESSAGES[key]));
}
document.querySelector('#sound span').textContent = MESSAGES.soundOff;

const chapters = [
  {date: MESSAGES.chapter1Date, title: MESSAGES.chapter1Title, text: MESSAGES.chapter1Text, art: "<path d=\"M32 5v54M5 32h54M13 13l38 38M51 13L13 51\"/><circle cx=\"32\" cy=\"32\" r=\"19\" stroke-dasharray=\"1 5\"/><circle cx=\"32\" cy=\"32\" r=\"6\"/>"},
  {date: MESSAGES.chapter2Date, title: MESSAGES.chapter2Title, text: MESSAGES.chapter2Text, art: "<path d=\"M3 41C12 41 13 13 23 13s12 39 22 39 11-29 16-29\"/><path d=\"M3 54h58\" stroke-dasharray=\"1 5\"/><circle cx=\"23\" cy=\"13\" r=\"4\"/><circle cx=\"45\" cy=\"52\" r=\"4\"/>"},
  {date: MESSAGES.chapter3Date, title: MESSAGES.chapter3Title, text: MESSAGES.chapter3Text, art: "<path d=\"M28 55C17 45 4 36 4 22 4 9 19 4 28 15l-7 12 13 5-6 23M36 55c11-10 24-19 24-33C60 9 45 4 36 15l-7 12 13 5-6 23\"/>"},
  {date: MESSAGES.chapter4Date, title: MESSAGES.chapter4Title, text: MESSAGES.chapter4Text, art: "<path d=\"M32 58V29M32 42C14 43 8 31 8 19c15 0 24 7 24 23M32 34C32 18 40 8 56 7c0 15-9 27-24 27\"/><path d=\"M21 58h22\"/>"}
];
let current=0;const tabs=[...document.querySelectorAll('.tab')];
function render(n,focus=false){current=n;const c=chapters[n];tabs.forEach((t,i)=>{t.setAttribute('aria-selected',i===n?'true':'false');t.tabIndex=i===n?0:-1});const panel=$('chapter');panel.dataset.no=String(n+1).padStart(2,'0');panel.setAttribute('aria-labelledby','t'+n);$('chapter-content').innerHTML='<div class="chapter-in"><svg class="chapter-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+c.art+'</svg><div class="small"></div><h3></h3><p></p></div>';const content=$('chapter-content');content.querySelector('.small').textContent=c.date;content.querySelector('h3').textContent=c.title;content.querySelector('p').textContent=c.text;$('chapter-count').textContent=String(n+1).padStart(2,'0')+' / 04';$('prev').disabled=n===0;$('next').disabled=n===chapters.length-1;if(focus)tabs[n].focus()}
render(0);
tabs.forEach((t,i)=>{t.addEventListener('click',()=>render(i));t.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%tabs.length;else if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;else return;e.preventDefault();render(n,true)})});$('prev').addEventListener('click',()=>{if(current>0)render(current-1)});$('next').addEventListener('click',()=>{if(current<chapters.length-1)render(current+1)});
$('open-letter').addEventListener('click',()=>{const b=$('open-letter'),open=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!open));$('letter-paper').hidden=open;$('envelope-label').textContent=open?MESSAGES.envelopeOpen:MESSAGES.envelopeClose;if(!open){$('letter-paper').classList.remove('chapter-in');void $('letter-paper').offsetWidth;$('letter-paper').classList.add('chapter-in');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setTimeout(()=>{if(!$('letter-paper').hidden)$('letter-paper').scrollIntoView({behavior:'smooth',block:'start'})},350)}});
const notes=MESSAGES.heartNotes;let note=0;
$('heart').addEventListener('click',()=>{const b=$('heart');if(notes.length) $('lastline').textContent=notes[note++%notes.length];b.classList.remove('beat');void b.offsetWidth;b.classList.add('beat');if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=b.getBoundingClientRect();for(let i=0;i<12;i++){const p=document.createElement('span');p.className='petal';p.setAttribute('aria-hidden','true');p.textContent=i%3?'♡':'♥';const a=i*Math.PI/6,d=65+Math.random()*95;p.style.setProperty('--x',r.left+r.width/2+'px');p.style.setProperty('--y',r.top+r.height/2+'px');p.style.setProperty('--dx',Math.cos(a)*d+'px');p.style.setProperty('--dy',Math.sin(a)*d+'px');p.style.setProperty('--rot',Math.round(Math.random()*120-60)+'deg');document.body.append(p);p.addEventListener('animationend',()=>p.remove());setTimeout(()=>p.remove(),1800)}});
function progress(){const max=document.documentElement.scrollHeight-innerHeight;$('progress').style.width=(max>0?scrollY/max*100:0)+'%'}addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress();
if('IntersectionObserver'in window){document.documentElement.classList.add('js');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.07});document.querySelectorAll('.reveal').forEach(x=>io.observe(x));const nav=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){document.querySelectorAll('.navlinks a').forEach(a=>a.toggleAttribute('aria-current',false));const a=document.querySelector('.navlinks a[href="#'+e.target.id+'"]');if(a)a.setAttribute('aria-current','true')}})},{rootMargin:'-20% 0px -55% 0px'});document.querySelectorAll('section[id]').forEach(x=>nav.observe(x))}
// An original, quiet, synthesized instrumental. No external media or network requests.
let audio=null,master=null,interval=null,playing=false,step=0;const harmony=[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]];const melody=[72,76,79,76,74,72,69,72,69,72,77,76,74,71,67,71];
function tone(midi,t,dur,vol){const osc=audio.createOscillator(),g=audio.createGain();osc.type='sine';osc.frequency.value=440*Math.pow(2,(midi-69)/12);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.07);g.gain.exponentialRampToValueAtTime(.0001,t+dur);osc.connect(g);g.connect(master);osc.start(t);osc.stop(t+dur+.03)}
function tick(){if(!playing||!audio)return;const t=audio.currentTime+.035,n=step++%16,ch=harmony[Math.floor(n/4)];if(n%4===0){tone(ch[0],t,2.5,.08);tone(ch[2],t+.15,2.2,.04)}tone(ch[1+n%3],t,.95,.045);tone(melody[n],t+.12,1.25,.065)}
function updateSound(){const b=$('sound');b.setAttribute('aria-pressed',String(playing));b.setAttribute('aria-label',playing?'Pause instrumental music':'Play gentle instrumental music');b.querySelector('span').textContent=playing?MESSAGES.soundOn:MESSAGES.soundOff}
$('sound').addEventListener('click',async()=>{try{if(playing){playing=false;clearInterval(interval);if(master)master.gain.setTargetAtTime(.0001,audio.currentTime,.12);updateSound();return}const AC=window.AudioContext||window.webkitAudioContext;if(!AC){$('sound').querySelector('span').textContent=MESSAGES.soundUnavailable;return}if(!audio){audio=new AC();master=audio.createGain();master.gain.value=.42;master.connect(audio.destination)}await audio.resume();playing=true;master.gain.setTargetAtTime(.42,audio.currentTime,.12);tick();interval=setInterval(tick,690);updateSound()}catch(e){playing=false;updateSound();$('sound').querySelector('span').textContent=MESSAGES.soundUnavailable}});
})();
