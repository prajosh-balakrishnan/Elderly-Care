{
const T=window.T||{},$=s=>document.querySelector(s),start=new Date('2027-01-06T08:30:00+05:30'),now=()=>Date.now();
const nav=$('#nav'),menu=$('#menu');
menu.addEventListener('click',()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o);menu.textContent=o?T.close:T.menu});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded',false);menu.textContent=T.menu}});
const top=$('.top'),bar=$('.top .wrap'),fit=()=>{top.classList.remove('slim');if(bar.scrollWidth>bar.clientWidth+1)top.classList.add('slim')};
fit();addEventListener('resize',fit);addEventListener('load',fit);if(document.fonts)document.fonts.ready.then(fit);
$('#lang').addEventListener('change',e=>{location.href=e.target.value});
const c=$('#count');
if(c){const tick=()=>{const left=Math.max(0,start-now());
 if(!left){c.hidden=true;document.querySelectorAll('[data-after]').forEach(e=>{e.textContent=e.dataset.after});return}
 const h=Math.floor(left/36e5);c.innerHTML=`<b>${Math.floor(h/24)}</b> ${T.days} <b>${h%24}</b> ${T.hours}`;c.hidden=false;setTimeout(tick,60000)};tick()}
const f=$('#form');
if(f){const err=$('#err'),box=$('#ready');
 f.addEventListener('submit',e=>{e.preventDefault();const v=Object.fromEntries([...new FormData(f)].map(([k,x])=>[k,String(x).trim()])),age=+v.age;
  const bad=!v.name?['name',T.name]:!(age>=18&&age<=45)?['age',T.age]:v.phone.replace(/\D/g,'').length<10?['phone',T.phone]:!v.city?['city',T.city]:!v.edu?['edu',T.edu]:0;
  box.hidden=true;err.hidden=!bad;if(bad){err.textContent=bad[1];f.elements[bad[0]].focus();return}
  const t=`Hare Krishna,\n\nI would like to know more about the Elderly Caretaker course at Govardhan Skill Centre.\n\nName: ${v.name}\nAge: ${v.age}\nPhone: ${v.phone}\nCity: ${v.city}\nEducation: ${v.edu}\nExtra month of practical: ${v.extra}\n${v.msg?`\n${v.msg}\n`:''}`;
  $('#wa').href='https://wa.me/919382604235?text='+encodeURIComponent(t);
  $('#em').href='mailto:caregivergsc@gmail.com?subject='+encodeURIComponent('Elderly Caretaker course: '+v.name)+'&body='+encodeURIComponent(t);
  box.hidden=false;$('#wa').focus()});
 f.addEventListener('input',()=>{box.hidden=true})}
}
