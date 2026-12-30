'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),root=document.documentElement;
const menu=$('#menu'),trigger=$('.hamburger'),toast=$('#toast');
const systems=['windows','linux','macos'];
const chinese=()=>root.lang==='zh-CN';
function pressed(e,on){e.setAttribute('aria-pressed',String(on))}
function translate(lang){
 root.lang=lang;
 document.title=chinese()?'UNIXWIN — 原生运行于 Windows、Linux 和 macOS 的 Bash':'UNIXWIN — Native Bash for Windows, Linux and macOS';
 $('meta[name="description"]').content=chinese()?'探索 niubash 在 Windows、Linux 和 macOS 上的 Git、管道与 AI 编程体验。':'Meet niubash, a native Bash shell for Windows, Linux and macOS. Explore Git, pipelines and AI coding tools.';
 all('[data-en]').forEach(e=>e.setAttribute('aria-label',chinese()?e.dataset.zh:e.dataset.en));
 all('[data-lang]').forEach(e=>pressed(e,e.dataset.lang===lang));toast.textContent='';
}
// Scope the preferences to this URL. The docs and other pages own their settings.
function remember(){
 const url=new URL(location.href);
 if(chinese())url.searchParams.set('lang','zh');else url.searchParams.delete('lang');
 if(root.classList.contains('dark'))url.searchParams.set('theme','dark');else url.searchParams.delete('theme');
 try{history.replaceState(history.state,'',url.href)}catch{}
}
all('[data-lang]').forEach(el=>el.onclick=()=>{translate(el.dataset.lang);remember()});
$('#theme').onclick=event=>{pressed(event.currentTarget,root.classList.toggle('dark'));remember()};
function toggleMenu(open){
 menu.classList.toggle('open',open);trigger.setAttribute('aria-expanded',String(open));
}
trigger.onclick=()=>{toggleMenu(!menu.classList.contains('open'));if(menu.classList.contains('open'))menu.querySelector('a').focus({preventScroll:true})};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){toggleMenu(false);trigger.focus()}});
document.addEventListener('click',e=>{if(!trigger.contains(e.target))toggleMenu(false)});
document.addEventListener('focusin',e=>{if(!menu.contains(e.target)&&!trigger.contains(e.target))toggleMenu(false)});
const narrow=matchMedia('(max-width:960px)');
if(narrow.addEventListener)narrow.addEventListener('change',()=>toggleMenu(false));
else if(narrow.addListener)narrow.addListener(()=>toggleMenu(false));
function choose(n,buttons,panels){
 all(buttons).forEach((el,i)=>pressed(el,i===n));all(panels).forEach((el,i)=>el.hidden=n!==i)
}
all('[data-example]').forEach((el,i)=>el.onclick=()=>choose(i,'[data-example]','.sample'));
const setOS=i=>choose(i,'[data-os]','.inst');
function newHash(id){
 try{history.replaceState(null,'','#'+id)}catch{}
}
function move(id){
 if(!['top','main','workflow','install','faq'].includes(id))return;
 const dest=document.getElementById(id);if(!dest)return;
 dest.setAttribute('tabindex','-1');dest.focus({preventScroll:true});dest.scrollIntoView({block:'start'});
}
all('[data-os]').forEach((el,i)=>el.onclick=()=>{setOS(i);newHash('install-'+systems[i])});
function pickHash(){
 let hash=location.hash.slice(1);
 const i=systems.findIndex(name=>'install-'+name===hash);
 if(i!==-1){setOS(i);hash='install'}
 // Backlinks from the previous homepage, Docs, Agents and Benchmarks.
 if(hash==='family'){document.querySelector('#faq details').open=true;hash='faq'}
 if(hash==='agents'||hash==='contrast'||hash==='philosophy'){
  choose(hash==='agents'?3:hash==='contrast'?2:0,'[data-example]','.sample');
  hash='workflow'
 }
 if(hash)move(hash)
}
all('a[href^="#"]').forEach(a=>a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 e.preventDefault();toggleMenu(false);
 const dest=a.getAttribute('href');
 if(location.hash!==dest)location.hash=dest;else pickHash();
});
window.addEventListener('hashchange',pickHash);
const opts=new URLSearchParams(location.search);
translate(opts.get('lang')==='zh'?'zh-CN':'en');
if(opts.get('theme')==='dark'){root.classList.add('dark');pressed($('#theme'),true)}
if(location.hash){
 requestAnimationFrame(pickHash);
 addEventListener('load',()=>document.fonts.ready.then(pickHash),{once:true});
}
let timer;
function notify(msg){clearTimeout(timer);toast.textContent=msg;timer=setTimeout(()=>toast.textContent='',2800)}
all('[data-copy]').forEach(el=>el.onclick=async()=>{
 const cmd=el.dataset.copy;let ok=false;
 try{await navigator.clipboard.writeText(cmd);ok=true}catch{
 const area=document.createElement('textarea');area.className='visually';area.value=cmd;document.body.append(area);
 area.focus({preventScroll:true});area.select();try{ok=document.execCommand('copy')}catch{}
 area.remove();el.focus({preventScroll:true});
 }
 if(ok){notify(chinese()?'命令已复制':'Command copied');return}
 const code=el.closest('.terminal,.command').querySelector('code');
 const selection=getSelection();selection.removeAllRanges();
 const range=document.createRange();range.selectNodeContents(code);selection.addRange(range);
 notify(chinese()?'请在示例中手动复制命令':'Select the command and copy it manually');
});
