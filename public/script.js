
const nav=document.querySelector('nav'),menu=document.querySelector('#menu');
nav.onclick=e=>{const open=e.target===menu&&!nav.classList.contains('open');nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)};
const fields=['title','desc','route'].map(k=>document.getElementById(k)),data=[fields.map(f=>f.textContent),['Who can mark attendance?','The service checks the instructor’s session ownership, batch and module assignments before returning the class roster.','GET /api/instructors/me/class-sessions'],['Can I schedule this class?','The scheduling service verifies that the lesson matches the course and that the instructor is assigned to the batch and module.','POST /api/admin/class-sessions']];
const buttons=document.querySelectorAll('#roles button');buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));fields.forEach((f,j)=>f.textContent=data[i][j])});
const c=document.querySelector('canvas'),g=c.getContext('2d'),{sin,cos,PI}=Math;
function point(t,u){
let a=2*t+.28,r=295+123*cos(3*t)+117*cos(u),x=r*cos(a),y=r*sin(a),z=158*sin(3*t)+117*sin(u);
return [600+x,560+y*.85-z*.527,z*.85+y*.527]}
let faces=[];
for(let i=0;i<264;i++)for(let j=0;j<40;j++){
let t=i*PI/132,u=j*PI/20,k=PI/132,h=PI/20,p=[point(t,u),point(t+k,u),point(t+k,u+h),point(t,u+h)];faces.push([p,p.reduce((s,v)=>s+v[2],0)/4,u,t])}
faces.sort((a,b)=>a[1]-b[1]);for(let [p,z,u,t] of faces){let v=(z+500)/1000,l=20+45*v+12*cos(u-1),h=222-52*v+12*sin(t*2);g.beginPath();p.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fillStyle='hsl('+h+' 76% '+(6+15*v)+'%)';g.fill();g.strokeStyle='hsl('+h+' 92% '+l+'%)';g.lineWidth=1.45;g.stroke()}

document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){menu.click();menu.focus()}
});
const anchors=[...nav.querySelectorAll('.links a[href^="#"]')];
function activeLink(){
  let active;
  for(const link of anchors){
    if(document.querySelector(link.hash).getBoundingClientRect().top<160)active=link;
  }
  if(window.innerHeight+scrollY>=document.documentElement.scrollHeight-3)active=anchors.at(-1);
  anchors.forEach(link=>link.classList.toggle('current',link===active));
}
addEventListener('scroll',activeLink,{passive:true});
activeLink();
