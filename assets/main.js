'use strict';
const menu = document.querySelector('#menu');
menu.hidden = !matchMedia('(max-width:900px)').matches;
const mobile = matchMedia('(max-width:900px)');
const closeMenu = () => menu.setAttribute('aria-expanded','false');
mobile.addEventListener('change', () => { menu.hidden=!mobile.matches; closeMenu() });
menu.onclick = () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!menu.contains(e.target))closeMenu()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}
});
document.addEventListener('sterzo:booking',closeMenu);

const selector=document.querySelector('.switch');
if(selector){
 selector.hidden=false;
 const buttons=[...selector.querySelectorAll('button')];
 buttons.forEach(active=>active.onclick=()=>{
  for(const button of buttons){
   document.getElementById(button.getAttribute('aria-controls')).hidden=button!==active;
   button.setAttribute('aria-pressed',button===active);
  }
 });
 const products=[...document.querySelectorAll('#benefits details')];
 const cards=[...document.querySelectorAll('.sample .card')];
 function displayProduct(i){
  products.forEach((item,n)=>{item.open=i===n; cards[n].hidden=i!==n});
 }
 products.forEach((item,i)=>item.addEventListener('toggle',()=>{if(item.open)displayProduct(i)}));
 const useAnchor=()=>{
  if(location.hash==='#recon')displayProduct(2);
  if(location.hash==='#example')location.replace('/tour/'+location.search+'#example');
 };
 useAnchor();
 addEventListener('hashchange',useAnchor);
}

const player=document.querySelector('video');
if(player){
 const start=document.querySelector('#startFilm');
 const list=document.querySelector('.chapters');
 const items=[...list.querySelectorAll('button')];
 list.hidden=false;
 start.hidden=false;
 const jump=Number(items.find(el=>'#'+el.dataset.chapter===location.hash)?.dataset.time||0);
 let seekTo=jump;
 function setChapter(t){
  const active=items.filter(el=>Number(el.dataset.time)<=t).pop();
  for(const button of items){
   if(active===button)button.setAttribute('aria-current','true');
   else button.removeAttribute('aria-current');
  }
 }
 if(jump){
  player.preload='metadata';
  player.addEventListener('loadedmetadata',()=>{player.currentTime=seekTo},{once:true});
 }
 function playAt(t){
  seekTo=t;
  player.currentTime=t;
  player.play().catch(()=>{start.hidden=false});
 }
 start.onclick=()=>playAt(player.currentTime||seekTo);
 for(const button of items)button.onclick=()=>{
  playAt(Number(button.dataset.time));
  if(mobile.matches)player.scrollIntoView({block:'center'});
 };
 player.onplay=()=>{start.hidden=true};
 player.onended=()=>{start.hidden=false;player.currentTime=0;seekTo=0};
 player.ontimeupdate=()=>setChapter(player.currentTime);
 player.onerror=()=>{start.hidden=true;list.hidden=true};
 document.addEventListener('sterzo:booking',()=>player.pause());
 setChapter(jump);
}
