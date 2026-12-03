(function(){
'use strict';
var root=document.documentElement;root.classList.add('js');
var $=function(s,c){return(c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var tBtn=$('#theme');
function label(){tBtn.setAttribute('aria-label',root.dataset.theme==='dark'?'Switch to light theme':'Switch to dark theme')}
label();
tBtn.addEventListener('click',function(){
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}
  label();
});
var burger=$('#burger'),menu=$('#menu');
function closeMenu(){menu.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open menu')}
burger.addEventListener('click',function(){
  var open=menu.classList.toggle('open');
  burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Close menu':'Open menu');
});
$$('#menu a').forEach(function(a){a.addEventListener('click',closeMenu)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});
var nav=$('#nav');
window.addEventListener('scroll',function(){nav.classList.toggle('scrolled',window.scrollY>8)},{passive:true});
if('IntersectionObserver' in window){
  var links=$$('#menu a');
  var spy=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){links.forEach(function(l){l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id)})}
  })},{rootMargin:'-45% 0px -50% 0px'});
  ['home','about','skills','projects','experience','contact'].forEach(function(id){var s=document.getElementById(id);if(s)spy.observe(s)});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  $$('.reveal').forEach(function(el){io.observe(el)});
}else{$$('.reveal').forEach(function(el){el.classList.add('in')})}
$('#yr').textContent=new Date().getFullYear();
var TO='daviddurojaiye683@gmail.com';
var form=$('#form'),status=$('#status'),send=$('#send');
function say(msg,cls){status.textContent=msg;status.className='status '+(cls||'')}
form.addEventListener('submit',function(e){
  e.preventDefault();
  var bad=null;
  $$('input[required],textarea',form).forEach(function(f){
    var ok=f.value.trim()&&(f.type!=='email'||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
    f.setAttribute('aria-invalid',ok?'false':'true');if(!ok&&!bad)bad=f;
  });
  if(bad){say('Please complete every field with valid details.','err');bad.focus();return}
  var fd=new FormData(form);
  if(fd.get('_honey'))return;
  fd.set('_subject','Portfolio enquiry: '+fd.get('subject'));
  fd.set('_replyto',fd.get('email'));
  send.disabled=true;send.textContent='Sending…';say('');
  fetch('https://formsubmit.co/ajax/'+TO,{method:'POST',headers:{Accept:'application/json'},body:fd})
    .then(function(r){return r.json().then(function(j){if(!r.ok||j.success==='false'||j.success===false)throw new Error(j.message||'failed');return j})})
    .then(function(){form.reset();say('Thank you — your message has been sent. I will reply soon.','ok')})
    .catch(function(){say('Could not send right now. Please email '+TO+' or use WhatsApp.','err')})
    .then(function(){send.disabled=false;send.textContent='Send message'});
});
$$('input,textarea',form).forEach(function(f){f.addEventListener('input',function(){f.setAttribute('aria-invalid','false')})});
})();
