document.querySelectorAll('.story:not(.rewards)').forEach((section,k)=>{
 const features=[...section.querySelectorAll('.feature')]
 const names=['Marketplace storefront','Verified vendor identity card','Customer shopping bag and parcel']
 const frame=document.createElement('div')
 frame.className='visual visual'+k
 const paths=[
 ['M62 66 Q133 -5 250 150','M438 66 Q367 -5 250 150','M62 234 Q133 305 250 150','M438 234 Q367 305 250 150'],
 ['M62 66H140V120H250','M438 66H360V120H250','M62 234H140V180H250','M438 234H360V180H250'],
 ['M62 66 C150 66 92 217 250 150','M438 66 C350 66 408 217 250 150','M62 234 C150 234 92 83 250 150','M438 234 C350 234 408 83 250 150']
 ][k]
 frame.innerHTML='<div class="stage"><svg class="wires" viewBox="0 0 500 300" aria-hidden="true">'+paths.map(d=>'<g><path d="'+d+'"/><path class="signal" pathLength="100" d="'+d+'"/></g>').join('')+'</svg><div class="object" tabindex="0" role="group" aria-label="'+names[k]+'. Drag or use arrow keys to rotate."><img alt="" src="scene'+k+'.png"></div></div><div class="legend"><button type="button" class="freeze" aria-label="Pause network animation">Ⅱ</button><span>Drag to rotate</span><button class="reset" aria-label="Reset rotation">↺</button></div>'
 section.querySelector('.intro').append(frame)
 const stage=frame.firstChild,object=stage.querySelector('.object'),wires=stage.querySelectorAll('g'),controls=[]
 const hint=()=>object.querySelector('canvas')?'Drag to rotate':'Select a feature'
 const caption=frame.querySelector('.legend span')
 caption.textContent=hint()
 new MutationObserver(()=>{if(selected<0)caption.textContent=hint()}).observe(object,{childList:true})
 const paused=frame.querySelector('.freeze')
 function pause(state){
  frame.classList.toggle('still',state)
  paused.textContent=state?'▷':'Ⅱ'
  paused.setAttribute('aria-label',(state?'Play':'Pause')+' network animation')
 }
 pause(matchMedia('(prefers-reduced-motion: reduce)').matches)
 paused.onclick=()=>pause(!frame.classList.contains('still'))
 const turn=angle=>object.dispatchEvent(new CustomEvent('turn',{detail:angle}))
 frame.querySelector('.reset').onclick=()=>turn(0)
 let selected=-1
 function highlight(active){
  features.forEach((item,i)=>{
   item.classList.toggle('lit',i===active)
   wires[i].classList.toggle('lit',i===active)
   controls[i].classList.toggle('lit',i===active)
   controls[i].setAttribute('aria-pressed',i===selected)
  })
 }
 features.forEach((item,i)=>{
  const btn=document.createElement('button'),title=item.querySelector('h3').textContent
  btn.className='port';btn.setAttribute('aria-label',title)
  btn.append(item.querySelector('svg').cloneNode(true))
  stage.append(btn);controls.push(btn)
  item.id='feature-'+k+'-'+i
  btn.setAttribute('aria-controls',item.id)
  btn.onclick=()=>{
   selected=selected===i?-1:i
   highlight(selected)
   turn(selected<0?0:[-.34,.26,-.19,.43][i])
   frame.querySelector('.legend span').textContent=selected<0?hint():title
   if(selected>=0&&item.getBoundingClientRect().bottom>innerHeight)item.scrollIntoView({block:'center'})
  }
  for(const target of [btn,item]){
   target.addEventListener('pointerenter',()=>highlight(i))
   target.addEventListener('pointerleave',()=>highlight(selected))
  }
  btn.onfocus=()=>highlight(i);btn.onblur=()=>highlight(selected)
 })
 highlight(-1)
 new IntersectionObserver(([entry])=>frame.classList.toggle('offscreen',!entry.isIntersecting)).observe(frame)
})
