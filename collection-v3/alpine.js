;(()=>{
const online=location.hostname==='thefriendsinfotech.com'||location.host==='127.0.0.1:19862'
const identifier=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('')
let pending=new Map()
async function callDesk(shop,body){
 const key=JSON.stringify([shop,body])
 if(!body.action){if(!pending.has(key))pending.set(key,identifier());body={...body,nonce:pending.get(key)}}
 const response=await fetch('/portfolio-desk.php',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','X-Studio':'demo'},body:JSON.stringify({...body,shop})})
 let obj=await response.json().catch(()=>({}))
 if(!response.ok)throw Error(obj.error||'Could not reach the demo desk. Try again.')
 if(body.nonce&&!obj.ref)throw Error('Please retry.')
 pending.delete(key)
 return obj
}
function deskHistory(shop,kind,anchor){
 if(!online||!anchor)return
 const wrap=document.createElement('section')
 wrap.style.cssText='margin:28px auto;padding:24px 4%;width:100%;max-width:1450px;border:1px solid currentColor;box-sizing:border-box;overflow-wrap:anywhere;font:16px/1.55 system-ui;text-align:left'
 anchor.before(wrap)
 const tool=kind==='tool',shopfront=kind==='shop'
 const label=tool?'Server reports':shopfront?'Order history':'Reservation history'
 wrap.innerHTML='<h2 style="font-size:28px;margin:0 0 12px">'+label+'</h2><p>Demo records for this browser · 48 hours · No real payment or fulfilment</p><button type="button">Refresh history ↻</button><p role="status"></p><div></div>'
 const button=wrap.querySelector('button'),status=wrap.querySelector('[role=status]'),box=wrap.querySelector('div')
 function decorate(b){b.style.cssText='font:inherit;border:1px solid currentColor;color:inherit;background:transparent;border-radius:6px;padding:9px 16px;margin:6px 10px 6px 0;cursor:pointer;display:inline-block'}
 decorate(button)
 async function load(){
 button.disabled=true;status.textContent='Loading…'
 try{
 let {rows}=await callDesk(shop,{action:'list'})
 status.textContent=rows.length?'':'Nothing saved on the server yet.'
 box.replaceChildren()
 for(let r of rows){
 const card=document.createElement('article')
 card.style.cssText='border-top:1px solid;padding:16px 0;margin-top:18px'
 const row=(tag,text)=>{let child=document.createElement(tag);child.textContent=text;card.append(child);return child}
 row('strong',r.stage+(r.amount!==null?' · $'+r.amount:''));row('p',r.detail);row('small',new Date(r.created*1000).toLocaleString()+' · #'+r.ref)
 card.append(document.createElement('br'))
 if(tool){const a=row('a','Open report →');a.href=shop+'-report.html?values='+JSON.parse(r.vals).join(',');decorate(a)}
 const dl=row('button','Download ↓');decorate(dl)
 dl.onclick=()=>{let a=document.createElement('a');a.href='data:text/plain;charset=utf-8,'+encodeURIComponent([shop,'Sample only',r.ref,r.stage,r.detail,r.amount===null?'':'Total $'+r.amount].join('\n'));a.download=shop+'-'+r.ref+'.txt';a.click()}
 if(tool||r.stage==='Received'){
 const cancel=row('button',tool?'Remove server copy':'Cancel sample');decorate(cancel)
 cancel.onclick=async()=>{
 if(!confirm(tool?'Remove the server copy of this report?':'Cancel this demo entry and release its allocation?'))return
 cancel.disabled=true
 try{await callDesk(shop,{action:tool?'remove':'cancel',ref:r.ref});await load()}
 catch(e){cancel.disabled=false;status.textContent=e.message}
 }}
 box.append(card)
 }
 }catch(e){status.textContent='Could not refresh. Please try again.'}
 finally{button.disabled=false}
 }
 button.onclick=load;load()
}


;(()=>{
const decor=document.createElement('style');decor.textContent="@media(prefers-reduced-motion:no-preference){.card,.item,.photo,.cta,.choices button,.primary{transition:transform .23s ease,box-shadow .23s ease}.cta:hover,.primary:hover{transform:translateY(-2px)}.item:focus-within,.card:hover{transform:translateY(-4px)}.intro,.hero>div{animation:fiIn .45s ease-out}@keyframes fiIn{from{opacity:.55;transform:translateY(8px)}}}h1,h2{overflow-wrap:anywhere;text-wrap:balance}.hero{border-radius:0 0 0 12vw}.hero h1{font-style:italic}.scene:hover{filter:saturate(1.25)}.hero .primary{border-radius:6px}header{border-top:6px solid #173e33}";document.head.append(decor)
const cabins=[['Needle House','A-frame under the pines',2,185,'A loft for two above a quiet stretch of forest. Bring a light for the last walk from the car park.'],['Lake Lodge','Two bedrooms on the water',4,240,'Four seats at the table and steps down to the shore. Drive right up to the front door.'],['Glass Nest','A treetop hideaway',2,215,'A glass wall faces east. Climb a flight of stairs to the reading nook and watch the morning mist.'],['Granite Hall','Stone chalet with a hearth',6,365,'Three bedrooms off a central lounge. The covered terrace looks across the valley.']]
const $=id=>document.getElementById(id),page=document.body.dataset.page,link=x=>'10-PineLatitude'+(x==='home'?'':'-'+x)+'.html',pic=i=>'<div class="scene" role="img" aria-label="'+(['Needle House','Lake Lodge','Glass Nest','Granite Hall','Pine bedroom','Lake lounge','Loft','Stone hearth','Breakfast basket','Firewood','Hot tub','Bikes','Footbridge','Trail','Lake','Ridge'][i])+'" style="background-position:'+((i%4*105+2.5)/3.2)+'% '+((Math.floor(i/4)*105+2.5)/3.2)+'%"></div>'
const defaults={i:1,guests:2,extras:[],arrival:'',departure:''}
let state={...defaults};try{Object.assign(state,JSON.parse(sessionStorage.getItem('pine26')||'{}'))}catch{}
const save=()=>{try{sessionStorage.setItem('pine26',JSON.stringify(state))}catch{}}
let extras=[['Breakfast basket',28],['Firewood',12],['Hot tub session',60],['Bike hire for two',35]]
let c=cabins[state.i],dates=n=>{let d=new Date();d.setDate(d.getDate()+n);d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)}
if(!state.arrival||state.arrival<dates(0)){state.arrival=dates(1);state.departure=dates(4)}
function draw(){if(page==='home'){
 $('cabins').innerHTML=cabins.map(([name,tip,g,p],i)=>'<a href="'+link('cabin')+'?stay='+i+'">'+pic(i)+'<h3>'+name+' ↗</h3>'+tip+'<hr>'+g+' guests · $'+p+' / night</a>').join('')
 $('party').value=state.guests;$('party').onchange=()=>{state.guests=+$('party').value;save();filter()};filter()
 function filter(){document.querySelectorAll('#cabins a').forEach((a,i)=>a.hidden=cabins[i][2]<state.guests)}
 $('trail').innerHTML=['Creek crossing','Forest loop','Lake walk','Sunset ridge'].map((t,i)=>'<div>'+pic(12+i)+'<h3>'+t+'</h3>'+['25 min · easy','50 min · woodland','75 min · shoreline','2 h · uphill'][i]+'</div>').join('')
}else if(page==='cabin'){
 let id=Number(new URLSearchParams(location.search).get('stay'));if(cabins[id])state.i=id;c=cabins[state.i];state.guests=Math.min(c[2],state.guests);save()
 $('content').innerHTML='<div class="two"><div>'+pic(state.i)+'</div><div><small>THE CABINS / 0'+(state.i+1)+'</small><h1>'+c[0]+'</h1><p>'+c[4]+'</p><hr>Up to '+c[2]+' guests · $'+c[3]+' per night<p>Arrival from 3 pm · Departure by 11 am</p><a class="primary" href="'+link('plan')+'">Plan a stay →</a></div></div><div class="two"><div><h2>Inside the cabin</h2><p>'+['A sloped ceiling, linen bedding and a small writing desk.','An open living area gives everyone a view over the water.','A compact loft above a sheltered deck for two.','Gather around the stone fireplace after a day on the hill.'][state.i]+'</p><a href="'+link('home')+'#stays">Compare cabins ↗</a></div>'+pic(state.i+4)+'</div>'
}else if(page==='plan'){
 $('content').innerHTML='<small>YOUR STAY / '+c[0]+'</small><h1>Make it yours.</h1><div class="dates"><label>Arrival<input id="arr" type="date" min="'+dates(0)+'" value="'+state.arrival+'"></label><label>Departure<input id="dep" type="date" value="'+state.departure+'"></label><label>Guests<select id="g">'+Array.from({length:c[2]},(_,i)=>'<option>'+(i+1)+'</option>').join('')+'</select></label></div><h2>For the weekend</h2><div class="four">'+extras.map(([n,p],i)=>'<label>'+pic(i+8)+'<p><input type="checkbox" '+(state.extras.includes(i)?'checked':'')+'> '+n+' · $'+p+'</p></label>').join('')+'</div><div class="bill"><strong id="cost" aria-live="polite"></strong><button class="primary" id="next">Review stay →</button></div>'
 $('g').value=Math.min(state.guests,c[2]);function update(){state.arrival=$('arr').value;state.departure=$('dep').value;state.guests=+$('g').value;state.extras=[...document.querySelectorAll('[type=checkbox]')].flatMap((e,i)=>e.checked?[i]:[]);let nights=(Date.parse(state.departure)-Date.parse(state.arrival))/86400000;let ok=nights>0&&state.arrival>=dates(0)&&nights<=30
 $('next').disabled=!ok;state.nights=nights;state.total=nights*c[3]+state.extras.reduce((v,i)=>v+extras[i][1],0);$('cost').textContent=ok?nights+' nights · $'+state.total+' total':'Choose a future stay of 1–30 nights.';if(ok)save()}
 $('content').oninput=update;update();$('next').onclick=()=>location.href=link('review')
}else{
 let valid=state.nights>0&&state.total===state.nights*c[3]+state.extras.reduce((v,i)=>v+extras[i][1],0)
 $('content').innerHTML='<div class="two">'+pic(state.i)+'<div><small>DEMO ONLY / SAMPLE DATES HELD UP TO 48 HOURS</small><h1>'+c[0]+'</h1>'+(valid?'<p>'+state.arrival+' → '+state.departure+'<br>'+state.guests+' guests · '+state.nights+' nights × $'+c[3]+'</p>'+state.extras.map(i=>'<p>'+extras[i][0]+' · $'+extras[i][1]+'</p>').join('')+'<hr><h3>Total $'+state.total+'</h3><button class="primary" id="finish">Confirm sample stay →</button><p id="done" role="status"></p>':'')+'<a href="'+link('plan')+'">Edit dates & extras</a></div></div>'
 if(valid)$('finish').onclick=async()=>{let b=$('finish');b.disabled=true;try{if(!online){b.textContent='Local preview only';return}let data=await callDesk('10-PineLatitude',{i:state.i,guests:state.guests,arrival:state.arrival,departure:state.departure,extras:state.extras});$('done').textContent='Test booking '+data.ref+' · $'+data.total+' · Demo only. Manage it under Stay checklist.'}catch(e){$('done').textContent=e.message;b.disabled=false;return}b.disabled=false;$('finish').textContent='Print itinerary';$('finish').onclick=()=>window.print()}
}}
draw()

;
if(document.querySelector('#party')){
const shelf=document.createElement('div'),party=document.querySelector('#party')
shelf.className='lodge'
shelf.innerHTML='<small>FIND YOUR BASE CAMP</small><h2>How many guests?</h2>'+[1,2,3,4,5,6].map(i=>'<button type="button">'+i+'</button>').join('')+'<p aria-live="polite"></p>'
const hero=document.querySelector('.hero');hero.append(shelf)
function cabinStats(){
 const subset=cabins.filter(row=>row[2]>=+party.value)
 shelf.querySelector('p').textContent=subset.length?subset.length+' suitable '+(subset.length===1?'cabin':'cabins')+' · from $'+Math.min(...subset.map(row=>row[3]))+' / night':'Try a smaller party'
 shelf.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===party.value))
}
shelf.querySelectorAll('button').forEach(b=>b.onclick=()=>{party.value=b.textContent;party.dispatchEvent(new Event('change'))})
party.addEventListener('change',cabinStats);cabinStats()
const st=document.createElement('style')
st.textContent='.lodge{padding:26px;background:#f4f0e5;color:#183b30;border-radius:80px 80px 0 0;text-align:center;max-width:100%;margin-top:30px}.lodge h2{font:normal 28px Georgia;margin:16px 0}.lodge button{padding:8px;width:36px;margin:2px;border-radius:50%;border:1px solid}.lodge button[aria-pressed=true]{background:#183b30;color:white}.lodge p{margin:14px 0 0}@media(min-width:1060px){body .hero{position:relative;padding-right:39%;border-radius:0 0 0 16vw}.lodge{position:absolute;right:6vw;bottom:6vw;padding:42px 24px;border-radius:160px 160px 8px 8px;padding-top:88px}}'
document.head.append(st)
}


})()

;(()=>{
const sites={"10-PineLatitude": ["Pine Latitude", "pine", ["Field notes", "Compare cabins", "Stay checklist"], ["10-PineLatitude-guide.html", "10-PineLatitude-explore.html", "10-PineLatitude-plans.html"]]}
const stem=location.pathname.split('/').pop().split('.')[0].split('-').slice(0,2).join('-')
if(!sites[stem])return
const [brand,kind,titles,urls]=sites[stem],home=stem+'.html',q=new URLSearchParams(location.search),shop=kind==='shop',tool=kind==='tool',visit=kind==='visit',pine=kind==='pine'
const $=s=>document.querySelector(s)
const read=(k,d)=>{try{return JSON.parse(sessionStorage.getItem(stem+'.'+k))??d}catch{return d}}
const put=(k,v)=>{try{sessionStorage.setItem(stem+'.'+k,JSON.stringify(v));return true}catch{return false}}
const css=document.createElement('style')
css.textContent=`
.fi-paths,.fi-deeper,.fi-lower{--edge:color-mix(in srgb,currentColor 24%,transparent);--base:var(--p,#f4f0e5);--ink:var(--i,#183b30);font:15px/1.45 system-ui;color:var(--ink);margin-inline:auto;width:${shop||pine?'91%':'100%'};max-width:1600px}
.fi-paths{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:9px 3vw;padding:12px 0;border-block:1px solid var(--edge);font-size:14px}
.fi-paths a,.fi-deeper a,.fi-lower a{color:inherit;text-decoration:none}.fi-paths a:hover,.fi-lower a:hover{text-decoration:underline;text-underline-offset:5px}
.fi-deeper{display:grid;grid-template-columns:1.45fr 1fr 1fr;margin-block:5vw;gap:1px;overflow:hidden;border-block:1px solid var(--edge)}
.fi-deeper a{display:flex;flex-direction:column;justify-content:space-between;padding:clamp(22px,3vw,56px);gap:20px;background:color-mix(in srgb,var(--ink) 5%,var(--base))}
.fi-deeper a:first-child{background:var(--ink);color:var(--base)}.fi-deeper b{font:500 clamp(24px,2.6vw,46px)/1.08 var(--head,Georgia);letter-spacing:-.045em}
.fi-deeper a:hover b{text-decoration:underline;text-underline-offset:5px}.fi-deeper small,.fi-lower b{font:600 12px monospace;text-transform:uppercase;letter-spacing:.08em}
.fi-lower{display:flex;justify-content:space-between;gap:16px 28px;flex-wrap:wrap;margin-block:42px}.fi-lower section{display:grid;gap:9px;align-content:start}.fi-lower section:first-child b{font:600 24px/1 system-ui;letter-spacing:-.055em;text-transform:none}.fi-lower section p{font-size:14px;max-width:30ch;margin:0}
@media(max-width:800px){.fi-deeper{grid-template-columns:1fr}.fi-deeper a{gap:10px}.fi-paths{justify-content:start;gap:12px 18px;font-size:13px}.fi-lower section:first-child{width:100%}}
@media print{.fi-paths,.fi-deeper,.fi-lower{display:none!important}}`
document.head.append(css)
const link=(url,label)=>'<a href="'+url+'">'+label+'</a>',nav=urls.map((u,i)=>link(u,titles[i])).join('')
const header=$('header')
if(header)header.insertAdjacentHTML('afterend','<nav class="fi-paths" aria-label="More from '+brand+'">'+link(home,tool?'Calculator':'Home')+nav+'</nav>')
const footer=$('footer')
const last=footer||$('body>script:last-of-type')
const mainPage=location.pathname.endsWith('/'+home)
const intro=shop?['What to look for before choosing.','See two selections, their details and the price difference.','Find a sample order or prepare a question.']:tool?['See what changes across three operating conditions.','Change inputs and export a summary with the calculations.','Reopen your results and compare earlier decisions.']:pine?['Plan the journey to your cabin.','Check party size and compare nightly rates.','Review your dates and pack for the trail.']:['Check the details before you decide.','Compare cost, timing and what is included.','Revisit a saved plan and adjust your selection.']
const sections=shop?[[home+'#catalog','Collection'],[stem+'-studio.html','Interactive studio'],[stem+'-order.html','Order status']]:pine?[[home+'#stays','Cabins'],[stem+'-calendar.html','Calendar'],[stem+'-plan.html','Plan a stay']]:[[home+'#startPoint',tool?'Calculator':'Choose an option'],[home+'#review',tool?'Method':'Review'],[home+'#help','FAQ']]
if(last){
 if(mainPage)last.insertAdjacentHTML('beforebegin','<section class="fi-deeper">'+urls.map((u,i)=>link(u,'<small>0'+(i+1)+' &nbsp; ↗</small><b>'+titles[i]+'</b><span>'+intro[i]+'</span>')).join('')+'</section>')
 last.insertAdjacentHTML('beforebegin','<div class="fi-lower"><section><b>'+brand+'</b><p>Interactive concept by Friends Infotech. Explore with sample data.</p></section><section><b>Explore</b>'+sections.map(([u,l])=>link(u,l)).join('')+'</section><section><b>Resources</b>'+nav+'</section><section><b>Studio</b>'+link('index.html','All projects')+link('https://thefriendsinfotech.com/brief/','Request a similar site ↗')+'</section></div>')
}
if(tool&&$('#v0')){
 let values=q.get('values')?.split(',').map(Number)
 if(values?.length===3&&values.every((x,i)=>Number.isInteger(x)&&x>=1&&x<=+$('#v'+i).max)&&valid(...values)){values.forEach((x,i)=>$('#v'+i).value=x);render()}
 const out=document.createElement('a');out.className='launch';out.textContent='Build report →'
 const update=()=>{out.href=urls[1]+'?values='+[0,1,2].map(i=>$('#v'+i).value).join(',');out.hidden=$('#save').disabled;out.style.display=out.hidden?'none':'inline-flex'}
 $('#startPoint .pay').append(out);new MutationObserver(update).observe($('#viz'),{childList:true});update()
}
if(visit&&$('#confirm')){
 const form=[...document.querySelectorAll('main input,main select,#review select,#review input[type=checkbox]')]
 const list=read('plans',[])
 let pick=+q.get('pick')
 const row=list.find(r=>r.id===q.get('resume'))
 if(row){
  row.values.forEach((v,i)=>{const e=form[i];if(e){if(e.type==='checkbox')e.checked=!!v;else e.value=v}})
  pick=row.pick
 }
 if((row||q.has('pick'))&&[0,1,2].includes(pick))selectItem(pick)
 const status=document.createElement('p');status.setAttribute('role','status');$('#after').append(status)
 $('#confirm').addEventListener('click',()=>{
 if(!$('#confirm').hidden||$('#after').hidden)return
 let values=form.map(e=>e.type==='checkbox'?e.checked:e.value)
 const record={values,pick:choice,label:items[choice][0],sum:$('#total2').textContent,date:$('#date').value,id:Date.now().toString(36)}
 const old=read('plans',[]).filter(x=>x.pick!==choice||JSON.stringify(x.values)!==JSON.stringify(values))
 status.innerHTML=put('plans',[record,...old].slice(0,12))?'Saved in this tab. '+link(urls[2],'Open my plans →'):'Session storage unavailable. Download the plan before leaving.'
 })
}
})()


})();
