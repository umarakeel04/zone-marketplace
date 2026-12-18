(()=>{
const el=document.querySelector('canvas'),ctx=el.getContext('2d'),pi=Math.PI,rad=pi/180
let yaw=-49*rad,start=null,visible=true,last=0,motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
function xyz([lon,lat]){
 let a=lon*rad,b=lat*rad
 return [Math.sin(a)*Math.cos(b),-Math.sin(b),Math.cos(a)*Math.cos(b)]
}
const points=land.map(xyz),cities=[[-74,40],[-1,51],[3,6],[31,30],[55,25],[77,13],[104,1],[139,36],[116,40],[151,-34],[-46,-24],[18,-34],[-122,38],[-99,19],[-70,-33],[37,56],[90,23],[72,19]].map(xyz)
let routes=[[0,1],[1,4],[1,2],[1,15],[2,5],[4,5],[5,6],[5,8],[5,11],[6,7],[6,9],[3,8],[11,2],[0,10],[10,2],[12,0],[13,14],[12,7],[14,10],[17,16],[15,8]].map(([a,b])=>Array.from({length:71},(_,i)=>{
 let t=i/70,v=cities[a].map((n,j)=>n*(1-t)+cities[b][j]*t)
 let scale=(1+.22*Math.sin(pi*t))/Math.hypot(...v)
 return v.map(n=>n*scale)
}))
function draw(time){
 const size=el.width
 ctx.setTransform(size/620,0,0,size/620,size/2,size/2);ctx.clearRect(-310,-310,620,620)
 const s=Math.sin(yaw),c=Math.cos(yaw)
 function project([x,y,z]){
  let d=z*c-x*s
  return [(x*c+z*s)*211,(y*.94+d*.341)*211,d*.94-y*.341]
 }
 function circle(x,y,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,pi*2);ctx.fill()}
 ctx.lineWidth=.7
 for(let k=0;k<2;k++){
 ctx.beginPath();ctx.ellipse(0,0,295,119,k?-.49:.37,0,pi*2);ctx.strokeStyle='#849aff70';ctx.stroke()
 }
 let grad=ctx.createRadialGradient(-70,-105,8,0,0,213)
 ;['#304898','#192e78','#101e58','#0d1448','#3348b7','#92eaff'].forEach((col,i)=>grad.addColorStop([0,.47,.77,.91,.978,1][i],col))
 ctx.shadowBlur=44;ctx.shadowColor='#415fff';circle(0,0,211,grad);ctx.shadowBlur=0
 for(let k=0;k<12;k++){
 ctx.beginPath();ctx.ellipse(0,0,Math.max(1,Math.abs(Math.cos(yaw+k*pi/12))*211),211,0,0,pi*2);ctx.strokeStyle='#738dfc25';ctx.stroke()
 }
 for(let p of points){
 let [x,y,z]=project(p)
 if(z>0)circle(x,y,.65+1.19*z,y<-50?'#92dfff':x>40?'#928dff':'#669aff')
 }
 routes.forEach((route,i)=>{
 let path=route.map(project)
 ctx.beginPath()
 let first=true
 for(let [x,y,z] of path){
 if(z<0&&x*x+y*y<44521){first=true;continue}
 if(first)ctx.moveTo(x,y);else ctx.lineTo(x,y)
 first=false
 }
 ctx.strokeStyle=i%3?'#7ceaffca':'#dbb8ff';ctx.lineWidth=1.25;ctx.stroke()
 let [x,y,z]=path[Math.floor((time/48+i*17)%70)]
 if(z>0){circle(x,y,6,'#9ceaff33');circle(x,y,2.4,'white')}
 })
 for(let p of cities){
 let [x,y,z]=project(p)
 if(z<=0)continue
 circle(x,y,11,'#8fdcff36');circle(x,y,6,'#46e7ff88');circle(x,y,3.3,'#fff')
 }
}
function frame(t){
 if(!visible||!motion)return
 if(t-last>=33){if(start===null)yaw+=.002;draw(t);last=t}
 requestAnimationFrame(frame)
}
function update(){if(visible&&motion)requestAnimationFrame(frame)}
el.onpointerdown=e=>{start=e.clientX;el.setPointerCapture(e.pointerId)}
el.onpointermove=e=>{if(start===null)return;yaw+=(e.clientX-start)*4/el.clientWidth;start=e.clientX;draw(last)}
el.onlostpointercapture=()=>start=null
el.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){yaw+=e.key==='ArrowRight'?.25:-.25;draw(last)}}
const pause=document.querySelector('#pause')
function label(){pause.textContent=motion?'❚❚':'▷';pause.setAttribute('aria-label',motion?'Pause globe':'Play globe')}
pause.onclick=()=>{motion=!motion;label();update()}
label();draw(0)
visible=false
new IntersectionObserver(([e])=>{if(visible!==e.isIntersecting){visible=e.isIntersecting;update()}}).observe(el)
})()
