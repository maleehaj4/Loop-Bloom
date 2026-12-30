const $=id=>document.getElementById(id);
const colors=[["Rose","#e2497f"],["Lilac","#9a6be8"],["Sky","#3f9be8"],["Coral","#ff6b4a"],["Snow","#f7f3ea"]];
const wraps=[["Pink","#f2a7c3"],["Kraft","#c49a6c"],["Blue","#6c7cf0"],["Lime","#c6e04a"]];
let picked=[0,1,3],wrap=0;
function chip(box,[name,c],fn){const b=document.createElement("button");b.style.setProperty("--c",c);b.innerHTML="<i></i>"+name;b.onclick=fn;$(box).append(b);return b}
colors.forEach((c,i)=>chip("colors",c,()=>{if(picked.length<12){picked.push(i);draw()}}));
const wb=wraps.map((w,i)=>chip("wraps",w,()=>{wrap=i;draw()}));
function draw(){
  $("flowers").replaceChildren(...picked.map((p,i)=>{const b=document.createElement("button");b.className="f";b.style.setProperty("--c",colors[p][1]);b.setAttribute("aria-label","Remove "+colors[p][0]);b.onclick=()=>{picked.splice(i,1);draw()};return b}));
  $("wrapper").style.setProperty("--w",wraps[wrap][1]);
  wb.forEach((b,i)=>b.setAttribute("aria-pressed",i===wrap));
  const n=picked.length,msg=$("msg").value.trim();
  $("note").textContent=msg;
  $("total").textContent=n?`${n} flowers, total ₹${n*120}`:"Add a flower to begin";
  const list=colors.map((c,i)=>[c[0],picked.filter(p=>p===i).length]).filter(x=>x[1]).map(x=>x[1]+" "+x[0]).join(", ");
  const a=$("send");
  if(n)a.href="https://wa.me/917386931485?text="+encodeURIComponent(`Demo order: ${list}. ${wraps[wrap][0]} wrap. Note: ${msg||"none"}. Total ₹${n*120}`);
  else a.removeAttribute("href");
}
$("msg").oninput=()=>{const m=$("msg").value.trim();$("note").textContent=m;draw()};
draw();
document.querySelectorAll(".use").forEach(b=>b.onclick=()=>{
  picked=[...b.dataset.f].map(Number);
  wrap=Number(b.dataset.w);
  draw();
  $("build").scrollIntoView();
});