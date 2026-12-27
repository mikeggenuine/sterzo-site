'use strict';
(() => {
const $ = selector => document.querySelector(selector);
// Only load the selected Tally form after an explicit booking action.
// Keep each form mounted while switching contact methods. Clear both on close.
const dialog=$('#booking'), routes={email:'0VPZV6',tel:'6DxWDB'};
const query=new URLSearchParams(location.search);
const attribution=new URLSearchParams({page:document.body.dataset.page||'home',consent_wording_version:'sterzo-sms-consent-v1'});
const campaign=(query.get('campaign')||query.get('utm_campaign')||'').slice(0,60).replace(/[\uD800-\uDBFF]$/,'');
if(campaign)attribution.set('campaign',campaign);
const tallyOrigin='https://tally.so';
const directLink=id=>tallyOrigin+'/r/'+id+'?'+attribution;
let opener;
function chooseContact(){
 const method=$('#request input:checked').value,id=routes[method];
 const holder=$('#bookingForms');
 $('#directForm').href=directLink(id);
 for(const child of holder.children)child.hidden=child.dataset.route!==method;
 if(holder.querySelector('iframe:not([hidden])'))return;
 const frame=document.createElement('iframe');
 frame.title='Sterzo demo request by '+(method==='tel'?'phone':'email');
 frame.dataset.route=method;
 frame.referrerPolicy='no-referrer';
 const params=new URLSearchParams(attribution);
 for(const key of ['alignLeft','hideTitle','dynamicHeight'])params.set(key,'1');
 frame.src=tallyOrigin+'/embed/'+id+'?'+params;
 holder.append(frame);
}
window.addEventListener('message',event=>{
 if(event.origin!==tallyOrigin||!dialog.open)return;
 const child=[...$('#bookingForms').children].find(f=>f.contentWindow===event.source);
 if(!child)return;
 let msg=event.data;
 if(typeof msg==='string'){try{msg=JSON.parse(msg)}catch{return}}
 if(!msg?.payload||msg.payload.formId!==routes[child.dataset.route])return;
 if(msg.event==='Tally.FormHeight'){
  const height=Number(msg.payload.height);
  if(Number.isFinite(height)&&height>0)child.style.height=Math.max(175,Math.min(3000,Math.ceil(height)+4))+'px';
 }
 // Leave validation, submission and success entirely to Tally.
 if(msg.event==='Tally.FormSubmitted'&&!child.hidden){
  $('#request').hidden=true;
  dialog.scrollTop=0;
 }
});
function openBooking(e){
 if(e?.preventDefault)e.preventDefault();
 document.dispatchEvent(new Event('sterzo:booking'));
 opener=e?.currentTarget||document.activeElement;
 if(typeof dialog.showModal!=='function'){location.assign(directLink('aOY21B'));return}
 $('#request').hidden=false;
 $('#request input[value=email]').checked=true;
 dialog.showModal();dialog.scrollTop=0;
 $('#bookingTitle').focus({preventScroll:true});chooseContact();
}
document.querySelectorAll('.book,.compactBook,.productsBook').forEach(el=>{
 if(el.tagName==='A')el.href=directLink('aOY21B');
 el.onclick=openBooking;
});
dialog.addEventListener('close',()=>{
 $('#bookingForms').replaceChildren();
 if(opener?.isConnected)opener.focus({preventScroll:true});
});
$('.closeForm').onclick=()=>dialog.close();
$('#request').onchange=chooseContact;

// Carry the original campaign only across internal sales pages.
if (campaign) for (const link of document.querySelectorAll('a[href^="/"]')) {
 const next = new URL(link.href);
 if (next.origin !== location.origin || !['/', '/tour/', '/demo/'].includes(next.pathname)) continue;
 next.searchParams.set('campaign', campaign);
 link.href = next.href;
}
window.openBooking = openBooking;
})();
