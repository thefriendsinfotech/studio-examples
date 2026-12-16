(()=>{
const dialog=document.querySelector('#viewer'),stage=dialog.querySelector('.stage'),frame=stage.querySelector('iframe'),modes=[...dialog.querySelectorAll('[data-w]')]
let width=1366
function fit(){
 if(!dialog.open)return
 const scale=Math.min(1,stage.clientWidth/width)
 frame.style.cssText='width:'+width+'px;height:'+Math.floor(stage.clientHeight/scale)+'px;transform:scale('+scale+') translateX(-50%)'
 modes.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.w===width))
}
new ResizeObserver(fit).observe(stage)
modes.forEach(b=>b.onclick=()=>{width=+b.dataset.w;fit()})
dialog.querySelector('#exit').onclick=()=>dialog.close()
dialog.onclose=()=>frame.removeAttribute('src')
for(const a of document.querySelectorAll('main a,.spot a')){
 if(!a.closest('article')){const art=document.createElement('article');a.before(art);art.append(a)}
 const title=a.querySelector('.name div')?.lastChild.textContent||a.firstChild.textContent.replace(' ↗','')
 const button=document.createElement('button')
 button.className='play';button.textContent='▷ Live preview';button.setAttribute('aria-label','Live preview of '+title);a.after(button)
 button.onclick=()=>{
  width=innerWidth<680||a.href.endsWith('trail-pocket.html')?390:1366
  dialog.querySelector('strong').textContent=title
  dialog.querySelector('a').href=a.href
  dialog.showModal();fit();frame.src=a.href
 }
}
})()
