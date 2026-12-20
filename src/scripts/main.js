const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
$('#year').textContent=new Date().getFullYear();
// Mobile menu
const menuBtn=$('.mobile-menu-btn'),menu=$('#mobileMenu');
menuBtn?.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuBtn.setAttribute('aria-expanded',open);menuBtn.innerHTML=open?'×':'☰';});
$$('#mobileMenu a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');menuBtn.innerHTML='☰';}));
// Scroll progress + back to top + active nav
const bar=$('.scroll-progress'),toTop=$('#to-top');
const onScroll=()=>{const h=document.documentElement;const p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);bar.style.width=(p*100)+'%';toTop.classList.toggle('show',h.scrollTop>700);};
addEventListener('scroll',onScroll,{passive:true});onScroll();
toTop.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
const navLinks=$$('.nav a');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id));}),{rootMargin:'-40% 0px -55% 0px'});
$$('section[id]').forEach(s=>spy.observe(s));
// Reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.06});
$$('.reveal').forEach(s=>io.observe(s));
// Project cards
$$('.project-card[data-url]').forEach(card=>{const go=()=>open(card.dataset.url,'_blank','noopener');card.addEventListener('click',go);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});});
// Certificate filter + search
const cards=$$('.cert-card'),count=$('#filter-count');let filter='all',query='';
function applyFilter(){let shown=0;cards.forEach(c=>{const ok=(filter==='all'||c.dataset.cat===filter)&&c.textContent.toLowerCase().includes(query);c.hidden=!ok;if(ok)shown++;});count.textContent=`Showing ${shown} of ${cards.length} certificates`;}
$$('.filter-btn').forEach(b=>b.addEventListener('click',()=>{$$('.filter-btn').forEach(x=>x.classList.toggle('active',x===b));filter=b.dataset.filter;applyFilter();}));
$('#cert-search')?.addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();applyFilter();});
applyFilter();
// Lightbox (cert previews + experience photos + view buttons for images)
const lb=$('#lightbox'),lbImg=$('#lightbox-img');
function showLightbox(src,alt){lbImg.src=src;lbImg.alt=alt||'Certificate preview';lb.hidden=false;document.body.style.overflow='hidden';$('.lightbox-close').focus();}
function hideLightbox(){lb.hidden=true;lbImg.removeAttribute('src');document.body.style.overflow='';}
$$('img[data-full]').forEach(img=>{if(img.closest('.hero-image'))return;img.addEventListener('click',()=>showLightbox(img.dataset.full,img.alt));});
$$('a[data-lightbox]').forEach(a=>a.addEventListener('click',e=>{if(a.hasAttribute('download'))return;e.preventDefault();showLightbox(a.href,a.getAttribute('aria-label')||'Certificate preview');}));
$('.lightbox-close').addEventListener('click',hideLightbox);
lb.addEventListener('click',e=>{if(e.target===lb)hideLightbox();});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!lb.hidden)hideLightbox();});
// Contact form -> Formspree
const form=$('#contact-form');
form?.addEventListener('submit',async e=>{
  e.preventDefault();
  if(!form.checkValidity()){form.reportValidity();return;}
  const status=$('#form-status'),btn=form.querySelector('.form-submit');
  status.textContent='Sending…';status.style.color='var(--muted)';btn.disabled=true;
  try{
    const r=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
    if(!r.ok)throw new Error(r.status);
    status.textContent='Message sent. Thank you — I will get back to you soon.';status.style.color='#34d399';form.reset();
  }catch{status.textContent='Something went wrong. Please try again, or email me directly.';status.style.color='#f87171';}
  finally{btn.disabled=false;}
});
