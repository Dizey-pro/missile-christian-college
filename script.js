const btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
nav.addEventListener('click',e=>{if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded',false)}});
document.getElementById('yr').textContent=new Date().getFullYear();
const f=document.getElementById('enquiry'),err=f.querySelector('.error');
f.addEventListener('submit',e=>{
  e.preventDefault();
  const d=Object.fromEntries(new FormData(f));
  if(!d.name.trim()||!d.form||!/^[+\d][\d\s-]{8,}$/.test(d.phone.trim())){
    err.hidden=false;err.textContent='Please enter your name, a valid phone number and the form you are applying for.';return;
  }
  err.hidden=true;
  const text=`Admissions enquiry – Chegutu\nName: ${d.name}\nPhone: ${d.phone}\nForm: ${d.form}\nMessage: ${d.msg||'-'}`;
  window.open('https://wa.me/263780706904?text='+encodeURIComponent(text),'_blank','noopener');
});
