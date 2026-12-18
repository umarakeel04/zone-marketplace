import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
function mount(host,index){
const r=new T.WebGLRenderer({alpha:true,antialias:true}),s=new T.Scene(),c=new T.OrthographicCamera(-4.15,4.15,3.55,-4.75,.1,100)
r.setSize(560,560,false);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
c.position.set(6,6,11);c.lookAt(0,2,0)
const g=new T.Group();s.add(g,new T.HemisphereLight(0xfffaff,0xd1eeee,1.85))
let light=new T.DirectionalLight(0xfff5de,2.4);light.position.set(-4,9,5);light.castShadow=true;light.shadow.mapSize.set(1024,1024);light.shadow.bias=-.0004;light.shadow.normalBias=.015;s.add(light)
let white=0xfff9e9,green=0x6753fa,dark=0x202e70,gold=0xff9419
function add(geo,color,x,y,z){
 let m=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.52}))
 m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m
}
function box(x,y,z,w,h,d,col,b=.06){return add(new RoundedBoxGeometry(w,h,d,4,b),col,x,y,z)}
function ball(x,y,z,a,b,d,col){let m=add(new T.SphereGeometry(1,36,26),col,x,y,z);m.scale.set(a,b,d);return m}
if(index===0){
box(0,-.15,0,5.7,.43,4.5,green,.2)
box(0,.03,0,5.8,.34,4.6,0xe1e3ff,.16)
box(0,1.58,-.25,4,2.8,2.7,white,.17)
box(0,3,-.25,4.25,.26,2.95,green,.12)
box(0,3.15,-.25,4.32,.22,3,0x9a8fff,.1)
box(0,3.26,-.25,3.94,.04,2.65,0x4840d5)
for(let [x,w,y,h,z] of [[-.68,2.14,1.26,1.63,1.12],[1.15,1.08,1.16,1.97,1.12],[2,1.55,1.4,1.42,-.28]]){
 let side=x==2
 function pane(a,b,width,height,depth,col){let m=box(x+(side?depth:a),b,z+(side?-a:depth),width,height,.08,col);if(side)m.rotation.y=Math.PI/2}
 pane(0,y,w,h,0,dark);pane(0,y,w-.17,h-.17,.05,0x608fe3);pane(0,y,.06,h,.1,dark)
 for(let a of [-.24,-.13])pane(a,y,.05,h*.58,.11,0x94d8d2)
}
box(-.68,.46,1.28,2.32,.13,.44,white)
box(1.15,.25,1.4,1.34,.18,.74,white)
ball(.84,1.12,1.31,.07,.07,.07,gold)
for(let i=-4;i<=4;i++){
 let col=i%2?white:green,x=i*.48
 box(x,2.61,1.38,.495,.22,1.14,col,.08).rotation.x=.53
 box(x,2.22,1.84,.49,.42,.23,col,.115)
 ball(x,2.11,1.84,.244,.22,.116,col)
}
for(let [x,z,h] of [[-2.34,1.25,.95],[2.37,.84,1.12],[2.39,-1.12,1.43]]){
 add(new T.CylinderGeometry(.31,.23,.48,36),0xffaa51,x,.44,z)
 ball(x,.58+h*.5,z,.39,h*.6,.39,0x27be76)
}
for(let [x,y,z,w] of [[-1.23,.54,1.7,.6],[-.66,.45,1.74,.43]]){
 box(x,y,z,w,w,.48,0xf7aa52);box(x,y,z,w*.24,w+.012,.49,0xffdc8b)
}
let pin=new T.Group();g.add(pin)
let shape=new T.Shape();shape.moveTo(0,-1);shape.bezierCurveTo(-.25,-.69,-.75,-.13,-.75,.27);shape.absarc(0,.27,.75,Math.PI,0,true);shape.bezierCurveTo(.75,-.13,.25,-.69,0,-1)
let hole=new T.Path();hole.absarc(0,.27,.34,0,Math.PI*2,false);shape.holes.push(hole)
pin.add(add(new T.ExtrudeGeometry(shape,{depth:.2,bevelSegments:6,bevelSize:.065,bevelThickness:.07,curveSegments:40}),gold,0,0,0))
pin.scale.setScalar(.87);pin.position.set(0,4.35,-.2);pin.rotation.y=.21
}else{
 c.position.set(index===1?-4:5,4.7,12);c.lookAt(0,2,0)
 const violet=0x6348ed,mint=0x20d8be,ice=0xe5edff
 if(index===1){
  box(0,1.6,0,5.7,4,.48,violet,.23)
  box(0,1.6,.22,5.52,3.82,.23,ice,.11)
  box(0,3.58,0,1.28,1,.66,0x30336a,.18)
  box(0,3.62,.36,.84,.16,.1,white)
  box(0,4.24,-.08,.72,1.25,.23,0x866aff)
  ball(-1.37,1.76,.37,1.05,1.05,.11,0xb8caff)
  ball(-1.37,2.03,.52,.41,.41,.22,violet)
  ball(-1.37,1.21,.5,.73,.39,.21,violet)
  for(let i=0;i<3;i++)box(1-i*.15,2.36-i*.54,.39,2.36-i*.3,.22,.14,i?0x90a3e8:dark)
  for(let i=0;i<10;i++)box(-2.13+i*.23,.32,.37,i%3?.09:.17,.4,.08,dark)
  for(let i=0;i<12;i++)ball(1.91+.84*Math.sin(i*Math.PI/6),.44+.84*Math.cos(i*Math.PI/6),.62,.36,.36,.25,mint)
  ball(1.91,.44,.65,1,1,.31,mint)
  box(1.55,.32,.99,.73,.2,.15,white,.07).rotation.z=-.8
  box(2.13,.47,.99,1.18,.2,.15,white,.07).rotation.z=.86
 }else{
  box(0,1.08,0,4.4,3.65,2.05,violet,.24)
  box(0,2.89,0,4.02,.08,1.66,0x281a82)
  for(let z of [-.78,.78]){
   add(new T.TorusGeometry(1,.15,20,60,Math.PI),gold,0,3.45,z)
   for(let x of [-1,1])box(x,3.17,z,.3,.75,.3,gold,.15)
  }
  for(let x of [-1,1])ball(x,2.43,1.03,.16,.16,.07,gold)
  ball(0,1,1.04,.91,.91,.12,0xffeffe)
  for(let y of [.6,1.4])box(0,y,1.19,.93,.19,.12,violet)
  box(0,1,1.19,1.18,.19,.12,violet).rotation.z=.83
  box(1.92,-.04,1.12,1.65,1.39,1.5,0xff9d32,.13)
  box(1.92,-.04,1.12,.34,1.42,1.52,0xffdf84)
  box(1.92,.53,1.12,1.69,.31,1.53,gold)
  for(let x of [-1,1])add(new T.TorusGeometry(.25,.08,12,36),gold,1.92+x*.26,.91,1.12).rotation.z=x*.5
 }
}
let yaw=0,down=null
function draw(){g.rotation.y=yaw;r.render(s,c)}
draw();host.append(r.domElement)
host.onpointerdown=e=>{down=e.clientX;host.setPointerCapture(e.pointerId)}
host.onpointermove=e=>{if(down===null)return;yaw+=(e.clientX-down)*5/host.clientWidth;down=e.clientX;draw()}
host.onlostpointercapture=()=>down=null
host.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();yaw+=e.key==='ArrowLeft'?-.3:.3;draw()}}
host.ondblclick=()=>{yaw=0;draw()}
host.addEventListener('turn',e=>{yaw=e.detail;draw()})
r.domElement.onwebglcontextlost=()=>r.domElement.remove()
}
document.querySelectorAll('.object').forEach((host,i)=>{
 const obs=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return
  obs.disconnect()
  if(document.createElement('canvas').getContext('webgl2'))mount(host,i)
 },{rootMargin:'150px'})
 obs.observe(host)
})
