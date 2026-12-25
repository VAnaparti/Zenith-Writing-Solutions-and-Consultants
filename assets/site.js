'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
if(menu && nav){
 menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('is-open',!open);menu.textContent=open?'Menu':'Close';});
 nav.addEventListener('click',e=>{if(e.target.closest('a')){menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open');menu.textContent='Menu';}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open')){menu.click();menu.focus();}});
}
const search = document.querySelector('#directory-search');
if(search){
 const items=[...document.querySelectorAll('.directory-card')], buttons=[...document.querySelectorAll('[data-filter]')];
 let category='all';
 function filter(){let n=0;const q=search.value.trim().toLowerCase();
  for(const item of items){const show=(category==='all'||item.dataset.kind===category)&&item.textContent.toLowerCase().includes(q);item.hidden=!show;if(show)n++;}
  document.querySelector('#result-count').textContent=n+' matching '+(n===1?'entry':'entries');document.querySelector('#no-results').hidden=n!==0;
 }
 buttons.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.filter;buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter()}));
 search.addEventListener('input',filter);filter();
}
const form=document.querySelector('#proposal-form');
if(form){
 const kind=form.querySelector('#inquiry-type'), status=document.querySelector('#form-status'), copy=document.querySelector('#copy-inquiry');
 const q=new URLSearchParams(location.search);
 if(q.get('type')==='consultation')kind.value='Introductory consultation';
 function getMessage(){
  const f=new FormData(form);const fields=[['Inquiry',f.get('type')],['Name',f.get('name')],['Organization',f.get('organization')],['Work email',f.get('email')],['Service',f.get('service')],['Timing',f.get('timing')],['Brief',f.get('brief')],['Preferred meeting windows (include time zone)',f.get('availability')]];
  return fields.map(([k,v])=>k+': '+(String(v||'').trim()||'Not specified')).join('\n\n');
 }
 function validate(){return form.reportValidity();}
 function updateAvailability(){const el=document.querySelector('#availability-field');el.hidden=kind.value!=='Introductory consultation';if(el.hidden)el.querySelector('input').value='';}
 kind.addEventListener('change',updateAvailability);updateAvailability();
 form.addEventListener('submit',e=>{e.preventDefault();if(!validate())return;const msg=getMessage();const subject='Zenith inquiry: '+kind.value;const uri='mailto:projects@zenithwritingsolutions.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(msg);
  if(uri.length>6500){status.textContent='Your message is long. Use Copy inquiry, then paste it into your email.';return;}
  status.textContent='Your email application should open with your inquiry. Review and send it there. No message has been sent by this website.';location.href=uri;
 });
 copy.addEventListener('click',async()=>{if(!validate())return;const msg='To: projects@zenithwritingsolutions.com\nSubject: Zenith inquiry: '+kind.value+'\n\n'+getMessage();
  try{await navigator.clipboard.writeText(msg);status.textContent='Inquiry copied. Paste it into your email application and send it to the address shown.';}
  catch{const area=document.querySelector('#copy-fallback');area.hidden=false;area.value=msg;area.select();status.textContent='Select and copy the inquiry below, then paste it into your email application.';}
 });
 document.querySelector('#form-controls').disabled=false;
}
