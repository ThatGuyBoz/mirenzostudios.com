const $=s=>document.querySelector(s), menu=$('.menu'),nav=$('nav'),dialog=$('dialog');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
function active(){nav.querySelectorAll('a').forEach(a=>{if(a.hash===(location.hash||'#top'))a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
window.onhashchange=active;active();
const guide=[[$('h3').textContent,$('.guide p').textContent],['Hold the line','Sweep your flashlight across the tree line and fire on the zombies that break through. Survive until dawn to choose a perk for the next night.'],['Arcade or Endless','In Arcade, survive a set number of nights to unlock the next area. In Endless, stay at the relay and see how many nights your defences can hold.']];
const choices=document.querySelectorAll('.choices button');
choices.forEach((b,i)=>b.onclick=()=>{choices.forEach(item=>item.setAttribute('aria-pressed',item===b));$('h3').textContent=guide[i][0];$('.guide p').textContent=guide[i][1]});
let avatar=false;
function display(showAvatar){avatar=showAvatar;$('#image').src=avatar?'LastRelay-Avatar.webp':'LastRelay-KeyArt.webp';$('#image').alt=avatar?'Orange-hooded defender':'Floodlit relay outpost under siege';$('.controls span').textContent=avatar?'Character art · 2 / 2':'Key art · 1 / 2'}
$('#art').onclick=()=>{display(false);dialog.showModal()};
$('#prev').onclick=$('#next').onclick=()=>display(!avatar);
dialog.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key))display(!avatar)};
$('#close').onclick=()=>dialog.close();
const email=$('#email');if(!email.textContent.endsWith('@example.com')) email.href='mailto:'+email.textContent;
