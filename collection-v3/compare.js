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
const [title,areas,font,radius]=({
  "11": [
    "Find your room",
    "b a / b c / d d",
    "Georgia",
    "50% 50% 0 0"
  ],
  "12": [
    "Choose a trail",
    "a a / c b / d d",
    "Arial",
    "120px 0 120px 0"
  ],
  "13": [
    "Set sail",
    "a b / c b / d d",
    "Georgia",
    "0 0 100px 0"
  ],
  "14": [
    "Check the floor plan",
    "a a / b c / d d",
    "system-ui",
    "0"
  ],
  "15": [
    "Visit the collection",
    "b a / c c / d d",
    "Georgia",
    "50%"
  ],
  "16": [
    "Select a courtyard",
    "a b / c d",
    "Georgia",
    "90px 90px 4px 4px"
  ],
  "17": [
    "Plan the road trip",
    "b a / b c / d d",
    "monospace",
    "8px"
  ],
  "18": [
    "Walk the garden",
    "a a / c b / d d",
    "Georgia",
    "0 50% 0 50%"
  ],
  "28": [
    "Start the brief",
    "a b / c b / d d",
    "Arial",
    "50% 50% 0 0"
  ],
  "29": [
    "Choose a class",
    "a a / b c / d d",
    "system-ui",
    "120px 0 120px 0"
  ],
  "30": [
    "Plan a session",
    "b a / c c / d d",
    "monospace",
    "0 0 100px 0"
  ],
  "31": [
    "Pick a technique",
    "a b / c d",
    "Georgia",
    "0"
  ],
  "32": [
    "Find your level",
    "b a / b c / d d",
    "Arial",
    "50%"
  ],
  "33": [
    "Reserve a mat",
    "a a / c b / d d",
    "Georgia",
    "90px 90px 4px 4px"
  ],
  "34": [
    "Choose a cut",
    "a b / c b / d d",
    "Georgia",
    "8px"
  ],
  "35": [
    "Book the workshop",
    "a a / b c / d d",
    "monospace",
    "0 50% 0 50%"
  ],
  "36": [
    "Pick a treatment",
    "b a / c c / d d",
    "system-ui",
    "50% 50% 0 0"
  ],
  "37": [
    "Cost per qualified lead",
    "a b / c d",
    "Arial",
    "120px 0 120px 0"
  ],
  "38": [
    "Product return",
    "b a / b c / d d",
    "Georgia",
    "0 0 100px 0"
  ],
  "39": [
    "Email response",
    "a a / c b / d d",
    "monospace",
    "0"
  ],
  "40": [
    "Conversion lift",
    "a b / c b / d d",
    "system-ui",
    "50%"
  ],
  "41": [
    "Server capacity",
    "a a / b c / d d",
    "monospace",
    "90px 90px 4px 4px"
  ],
  "42": [
    "Backup volume",
    "b a / c c / d d",
    "system-ui",
    "8px"
  ],
  "43": [
    "Service availability",
    "a b / c d",
    "Arial",
    "0 50% 0 50%"
  ],
  "44": [
    "Monthly spend",
    "b a / b c / d d",
    "monospace",
    "50% 50% 0 0"
  ],
  "45": [
    "Reorder point",
    "a a / c b / d d",
    "Arial",
    "120px 0 120px 0"
  ],
  "46": [
    "Sprint workload",
    "a b / c b / d d",
    "system-ui",
    "0 0 100px 0"
  ],
  "47": [
    "Fleet demand",
    "a a / b c / d d",
    "monospace",
    "0"
  ],
  "48": [
    "Desk allocation",
    "b a / c c / d d",
    "Georgia",
    "50%"
  ],
  "49": [
    "Class sizes",
    "a b / c d",
    "Georgia",
    "90px 90px 4px 4px"
  ],
  "50": [
    "Support queue",
    "b a / b c / d d",
    "system-ui",
    "8px"
  ]
})[Number(code)]
let skin=document.createElement('style'),wide=areas.split(' / ').map(a=>"'"+a+"'").join(' ')
skin.textContent=`@media(prefers-reduced-motion:no-preference){.card,.item,.photo,.cta,.choices button,.primary{transition:transform .23s ease,box-shadow .23s ease}.cta:hover,.primary:hover{transform:translateY(-2px)}.item:focus-within,.card:hover{transform:translateY(-4px)}.intro,.hero>div{animation:fiIn .45s ease-out}@keyframes fiIn{from{opacity:.55;transform:translateY(8px)}}}h1,h2{overflow-wrap:anywhere;text-wrap:balance}.intro h1,header strong{font-family:${font};font-style:${[11,16,18,29,33].includes(+code)?'italic':'normal'};font-weight:${font==='Georgia'?400:750}}.photo img{border-radius:${radius}}.intro h1{font-size:clamp(39px,${4.1+(Number(code)%5)*.34}vw,82px)}.launch{display:inline-flex;margin-top:18px;padding:10px 17px;border-radius:${Number(code)%3===1?30:4}px;background:var(--i);color:var(--p);font-weight:600}.item{border-radius:${Number(code)%4*6}px}.choices,.intro,.pay,.photo{min-width:0}.choices{scroll-margin-top:40px}.item button{max-width:100%}
@media(min-width:1100px){body #startPoint{grid-template-areas:${wide}!important;grid-template-columns:minmax(0,${(+code%3===0?1.14:1)}fr) minmax(0,1fr);align-items:center}.intro{padding:1.8vw 0}${areas.startsWith('a a')?'.intro{text-align:center}.intro p{margin-inline:auto}.intro h1{max-width:22ch;margin-inline:auto}':''}${+code>=37?'.choices{padding:28px;border:1px solid;border-radius:18px}.photo{padding:14px;background:color-mix(in srgb,var(--i) 5%,var(--p));border-radius:14px}':''}}
`
document.head.append(skin);const start=document.querySelector('main .choices');start.id=start.id||'choose';let goto=document.createElement('a');goto.className='launch';goto.href='#'+start.id;goto.textContent=title+' ↓';document.querySelector('.intro').append(goto)
const fields=[...document.querySelectorAll('main input,main select,#review input,#review select,#review textarea')],key='compare-'+code,tool=mode==='tool'
let records=[]
try{records=JSON.parse(sessionStorage.getItem(key)||'[]')}catch{}
const zone=document.createElement('div')
zone.className='block';zone.id='shortlist'
zone.innerHTML='<span class="ey">This tab · up to three options</span><h2>'+(tool?'Compare scenarios':'My shortlist')+'</h2><p id="captureInfo" role="status"></p><button id="capture" class="primary">Save current '+(tool?'scenario':'plan')+'</button> <button id="forget">Clear comparison</button><div class="trio" id="shortcards"></div>'
$('help').before(zone)
document.querySelector('.jump').insertAdjacentHTML('beforeend','<a href="#shortlist">Compare</a>')
const bar=document.createElement('button')
bar.textContent=tool?'Compare results ↓':'Shortlist this plan ↓'
bar.type='button'
;(tool?$('csv'):$('edit2')).after(bar)
function persist(){try{sessionStorage.setItem(key,JSON.stringify(records))}catch{}}
function store(){
 if($('save').disabled||(!tool&&$('confirm').disabled)){$('captureInfo').textContent='Check the highlighted inputs before saving.';return}
 const v=fields.map(e=>e.type==='checkbox'?e.checked:e.value)
 const row={v,pick:choice,summary:tool?labels.map((l,i)=>l+' · '+fmt(calc(...v.slice(0,3).map(Number))[i])).join('\n')+'\n'+items.map((a,i)=>a[0]+' · '+v[i]).join('\n'):$('receipt').textContent,heading:tool?$('value').textContent:$('total2').textContent}
 records=[row,...records.filter(r=>JSON.stringify(r)!==JSON.stringify(row))].slice(0,3);persist();paint()
}
function paint(){
 $('shortcards').replaceChildren();$('forget').disabled=!records.length
 $('captureInfo').textContent=records.length?'Change the inputs above and save again to see another option.':'Save an option here, change your selections and compare the results.'
 records.forEach((r,i)=>{
 let card=document.createElement('div');card.className='option';card.innerHTML='<span class="ey">Option 0'+(i+1)+'</span><h3></h3><pre></pre><div class="actions"><button>Restore ↑</button><button>Remove</button></div>'
 card.querySelector('h3').textContent=r.heading;card.querySelector('pre').textContent=r.summary
 const [use,remove]=card.querySelectorAll('button')
 use.onclick=()=>{fields.forEach((e,j)=>{if(e.type==='checkbox')e.checked=r.v[j];else e.value=r.v[j]});choice=r.pick;render();fields[0].dispatchEvent(new Event('input'));$('startPoint').scrollIntoView()}
 remove.onclick=()=>{records.splice(i,1);persist();paint()}
 $('shortcards').append(card)
 })
}
bar.onclick=()=>{store();zone.scrollIntoView()};$('capture').onclick=store;$('forget').onclick=()=>{records=[];persist();paint()};paint()
if(tool){
 const demo=document.createElement('div');demo.className='actions';demo.style.marginTop='22px'
 const inputBox=document.querySelector('.choices')
 const stepIndex=+$('varied').value
 for(let j of [-1,0,1]){let btn=document.createElement('button'),values=items.map(a=>a[1]);let el=fields[stepIndex];values[stepIndex]=Math.max(Number(el.min),Math.min(Number(el.max),Math.round(values[stepIndex]*(1+j*.25))));if(!valid(...values))continue;btn.textContent=j?items[stepIndex][0]+' · '+values[stepIndex]:'Baseline';btn.onclick=()=>{values.forEach((v,k)=>fields[k].value=v);render()};demo.append(btn)}
 inputBox.append(demo)
}else{
 let b=document.createElement('button');b.textContent='Calendar file ↓';$('after').append(b)
 b.onclick=()=>{let v=$('date').value.replaceAll('-',''),start=new Date($('date').value+'T00:00:00Z');start.setUTCDate(start.getUTCDate()+(unit==='nights'||unit==='days'?num('count'):1))
 let stamp=x=>x.toISOString().slice(0,19).replace(/[-:]/g,'')+'Z'
 let lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Friends Infotech//Sample Plan//EN','BEGIN:VEVENT','UID:'+Date.now()+'-'+code+'@thefriendsinfotech.com','DTSTAMP:'+stamp(new Date()),'DTSTART;VALUE=DATE:'+v,'DTEND;VALUE=DATE:'+stamp(start).slice(0,8),'SUMMARY:Demo - '+brand+' - '+items[choice][0],'DESCRIPTION:Planning reminder only. No reservation.'+($('time')?' Preferred time '+$('time').value:''),'STATUS:TENTATIVE','END:VEVENT','END:VCALENDAR','']
 let a=document.createElement('a');a.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(lines.join('\r\n'));a.download=brand+'-sample.ics';a.click()}
}

;
;(()=>{
const n=Number(code)
const [map,weight,shape,accent,face,css]={
11:['b a/b c/d d','1.25 1','50% 50% 0 0','#e4d3af','Georgia','.intro{padding-left:6%}.item{border-bottom:1px solid}.photo img{aspect-ratio:4/5}'],
12:['a b b/c c d','1 .64 1','140px 0','#c9d799','Georgia','.intro h1{font-style:italic}.photo img{aspect-ratio:2}.choices{border-left:3px solid;padding-left:22px}'],
13:['b b b/a c d','1 1.25 1','0 0 45% 0','#9ce2ff','Arial','.photo img{aspect-ratio:3;object-position:50% 43%}.intro{text-transform:uppercase}.pay{border-top:4px double}'],
14:['a a d/b c d','1 1.2 1','0','#f59a61','monospace','.intro{border-top:5px solid}.photo{outline:1px solid;outline-offset:8px}.item{border-left:4px solid;padding-left:10px}'],
15:['a b/c b/d d','1 1.22','0','#e76246','Georgia','.intro h1{font-size:6vw}.photo img{aspect-ratio:3/4}.item{border-top:1px solid}.choices{counter-reset:x}.item:before{counter-increment:x;content:counter(x,decimal-leading-zero)}'],
16:['c b a/c b d','1.03 1.1 1','50% 50% 5px 5px','#dfa778','Georgia','.intro{text-align:center}.photo img{aspect-ratio:2/3}.choices{padding:5%;border:4px double}'],
17:['a a b/d c c','1 .8 1','0','#ffa63c','monospace','.photo img{aspect-ratio:1.5;transform:rotate(3deg);border:10px solid white}.intro h1{text-transform:uppercase}.item{border-bottom:1px dashed}'],
18:['b a a/b c d','1.2 1 1','50% 0 50% 0','#9abe7d','Georgia','.photo img{aspect-ratio:2/3}.intro h1{font-style:italic}.item{border-radius:0 32px 0 32px;padding:14px;border:1px solid}'],
28:['a c/b c/d d','1 1','0','#c6bfb3','Arial','.intro{border-left:1px solid;padding-left:2vw}.photo img{aspect-ratio:2}.choices{border-block:1px solid;padding:16px 0}.item{border-radius:0}'],
29:['a b c/d d c','1 1 1.2','50%','#ff80b8','Arial','.intro h1{transform:rotate(-6deg);font-style:italic;font-weight:900}.choices{border:2px solid;padding:15px;box-shadow:8px 8px}.photo img{aspect-ratio:1}'],
30:['b a d/c c d','1 1.15 1','50%','#dd5d39','monospace','.photo img{aspect-ratio:1;outline:8px double}.intro h1{text-transform:uppercase}.item{border-bottom:2px dotted}'],
31:['a a/c b/d d','1.1 1','0','#fb4848','Arial','.intro h1{font-size:6.8vw;text-transform:uppercase}.photo img{transform:rotate(2deg);box-shadow:-14px 12px var(--accent)}.item{border:2px solid;padding:14px}'],
32:['c a b/c d b','1.3 1 1','0','#c6ef35','Arial','.intro h1{font-style:italic;text-transform:uppercase}.photo img{aspect-ratio:2/3;clip-path:polygon(18% 0,100% 0,82% 100%,0 100%)}.item:nth-child(even){margin-left:8%}'],
33:['a b/d c','1 1.2','100% 100% 0 0','#ceb4cb','Georgia','.intro h1{font-weight:400}.photo img{aspect-ratio:1.65}.choices{padding-inline:2vw}.item{padding:18px;border-bottom:1px solid}'],
34:['a b b/a c d','1 1.2 1','0','#b54934','Georgia','.intro{border-block:6px double;text-align:center}.photo img{aspect-ratio:2.4;filter:grayscale(1)}.item{border-bottom:1px dashed}'],
35:['b a c/b d c','1 1 1.25','0 45% 45% 0','#ff9a3d','monospace','.photo img{aspect-ratio:2/3}.intro h1{text-transform:uppercase}.choices{border:1px solid;padding:14px}.item{border-bottom:4px double}'],
36:['a c c/b b d','1 .6 1','56px','#ffb176','Arial','.item{padding:15px;border-radius:30px;border:2px solid}.photo img{aspect-ratio:1.9}.intro h1{font-weight:900}'],
37:['a b d/c b d','1 1.14 1','0','#8ab944','Arial','.choices{border-left:6px solid var(--accent)}'],
38:['a a/b c/d d','1.15 1','0','#fa7556','Arial','.intro{border-bottom:3px solid}.pay{border-top:4px double}'],
39:['b a/b c/d d','1 1','0','#6e9eff','Georgia','.choices{border:2px dashed}.intro h1{font-style:italic}'],
40:['a c/b c/b d','1.2 1','0','#d9658f','Arial','.intro{text-align:left}.pay{border-left:8px solid var(--accent)}'],
41:['a a c/b d c','1.1 1 1','0','#4ee6bc','monospace','.choices{border-radius:0}.intro h1{text-transform:uppercase}'],
42:['a b b/c c d','1 .6 1','0','#96a7eb','monospace','.photo{border-bottom:4px solid}.choices{border-radius:0}'],
43:['c b a/c b d','1 1.1 1','0','#f8bc50','Arial','.intro{text-align:right}.choices{border-radius:40px 0}'],
44:['a c d/b c d','1.15 1 1','0','#79d7ed','monospace','.pay{border-block:2px dashed}.intro h1{font-size:3.9vw}'],
45:['a a/b d/c d','1.28 1','0','#ffb237','Arial','.intro{border-top:10px solid}.choices{border-radius:0}.pay{border-left:2px solid}'],
46:['a a b/c d b','1 1 1.15','0','#bb92ef','Arial','.intro h1{font-weight:900}.pay{border-radius:26px}'],
47:['b a a/c c d','1 .6 1','0','#ff815b','monospace','.intro{border-bottom:4px dashed}.intro h1{text-transform:uppercase}'],
48:['a b/c b/d d','1 1.33','0','#63beaf','Georgia','.photo{border:1px solid}.intro h1{font-weight:400}'],
49:['a a d/c b d','1 1.1 1','0','#e7ad5f','Georgia','.intro{border-block:3px double}.choices{border:none}'],
50:['c a/c b/d b','1 1.45','0','#779dff','Arial','.intro h1{letter-spacing:-.07em}.choices{border:0;border-left:3px solid}']
}[n]
const sheet=document.createElement('style')
sheet.textContent=`
body{--accent:${accent}}#startPoint .intro h1,header strong{font-family:${face};line-height:1.03}
#startPoint .photo img{border-radius:${shape}}#startPoint .item{min-width:0;overflow-wrap:anywhere}
#startPoint .pay{align-self:center;overflow-wrap:anywhere}
#startPoint .choices,#startPoint .photo{width:100%;min-width:0}
#startPoint .routes{display:flex;gap:9px;flex-wrap:wrap;margin:24px 0 8px}
#startPoint .routes button{font:600 13px/1.25 system-ui;border:1px solid;padding:12px}
.routes button[aria-pressed=true]{background:var(--i);color:var(--p)}
#startPoint .stamp{display:block;font-size:13px;margin-top:10px}
#startPoint .diagram{display:block;width:100%;max-width:550px;margin:auto}
#startPoint .liveplot{padding:18px 0;border-top:1px solid;margin-top:14px;overflow-wrap:anywhere}
#startPoint .liveplot strong{font:600 17px/1.4 system-ui}
#startPoint .liveplot p{font:14px/1.45 system-ui;margin:10px 0}
@media(min-width:1100px){body main#startPoint{grid-template-areas:${map.split('/').map(a=>'"'+a+'"').join(' ')}!important;grid-template-columns:${weight.split(' ').map(v=>'minmax(0,'+v+'fr)').join(' ')}!important;gap:2.5vw;align-items:center}#startPoint .intro{display:block;min-width:0}#startPoint .intro h1{font-size:clamp(34px,3.6vw,77px)}${css.replace(/(^|})([^{}]+){/g,'$1body #startPoint $2{')}}
@media(max-width:1099px){body main#startPoint{display:flex;flex-direction:column;gap:26px;align-items:stretch}#startPoint .intro{display:block}#startPoint .pay{width:100%}#startPoint .photo img{max-height:450px}}
`
document.head.append(sheet)
if(n<37){
 const [topic,...options]=({11:'Who is coming?|Two guests|Three guests|Private stay',12:'Time on the hill|One hour|Two hours|All day',13:'Choose a crossing|Sheltered bay|Island stop|Golden hour',14:'What are you recording?|Still images|Audio|Both studios',15:'Your visit|Self-guided|With a curator|Hands-on',16:'Where would you stay?|Ground level|Upstairs|Family space',17:'Packing for|Two people|Extra height|Family trip',18:'What interests you?|Palms|Ferns|Orchids',28:'Your project stage|Early idea|Existing plan|Full workshop',29:'Your level|Beginner|Intermediate|Advanced',30:'Studio setup|Solo|Playback|Full band',31:'Choose your medium|Paper|Fabric|Edition',32:'Your next goal|Try climbing|Footwork|1:1 tuition',33:'Your pace|Slow|Active|Restorative',34:'Time available|20 min|45 min|Full service',35:'At the bench|Flat tyre|Gears or brakes|Full rebuild',36:'Coat care|Brush|Wash|Full groom'})[n].split('|')
 const section=document.createElement('section')
 section.innerHTML='<strong>'+topic+'</strong><div class="routes">'+options.map(o=>'<button type="button">'+o+'</button>').join('')+'</div><span class="stamp" aria-live="polite"></span>'
 goto.before(section);section.style.marginTop='24px'
 function sync(){section.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===choice));section.lastChild.textContent=items[choice][0]+' · '+items[choice][2]}
 section.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{selectItem(i);sync()})
 new MutationObserver(sync).observe(start,{attributes:true,attributeFilter:['aria-pressed'],subtree:true});sync()
}
})()



if(tool){
 const chart=document.createElement('section');chart.className='liveplot'
 const host=$('viz');const wrap=document.createElement('div');wrap.style.cssText='grid-area:b;min-width:0;width:100%';host.before(wrap);wrap.append(host,chart)
 function paintPlot(){
 const [a,b,c]=[0,1,2].map(i=>num('v'+i))
 if(!host.children.length||!valid(a,b,c)){chart.hidden=true;return}
 chart.hidden=false
 const [x,y,z]=calc(a,b,c),n=+code
 const [name,desc,ratio]=({
 37:['Qualified leads',fmt(c)+' of '+fmt(b)+' leads accepted by sales',c/b],
 38:['Media spend vs sales','$'+fmt(a)+' spent for $'+fmt(b)+' in sales',a/Math.max(.000001,b)],
 39:['Click to purchase',fmt(c)+' buyers from '+fmt(b)+' clickers',c/b],
 40:['Form completion',fmt(b-c)+' starts without a submission',c/b],
 41:['Base nodes vs total',fmt(z)+' base nodes, '+fmt(x-z)+' reserve nodes',z/x],
 42:['Incremental storage',fmt(y)+' GB of changes in '+fmt(x)+' GB',y/x],
 43:['Time online',fmt(b)+' offline minutes in '+fmt(a)+' days',x/100],
 44:['Instance share','$'+fmt(y)+' per machine of $'+fmt(x)+' total',1/a],
 45:['Buffer stock',fmt(c)+' reserve units of '+fmt(x)+' at reorder',c/x],
 46:['Focus allocation',fmt(x)+' of '+fmt(z)+' person-days available for delivery',c/100],
 47:['Fleet load',fmt(z)+' free parcel spaces across '+fmt(x)+' runs',a/(x*b)],
 48:['Desk demand',fmt(y)+' people for '+fmt(c)+' desks',y/c],
 49:['Group occupancy',fmt(z)+' empty seats in '+fmt(x)+' groups',a/(x*b)],
 50:['First day coverage',fmt(y)+' tickets per day for '+fmt(a)+' open tickets',Math.min(1,y/a)]
 })[n]
 const t=Math.min(1,Math.max(0,ratio||0)),ink='currentColor',hi='var(--accent)'
 const rect=(l,u,w,h,f=ink,o=1,r=2)=>'<rect x="'+l+'" y="'+u+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" opacity="'+o+'"/>'
 const dots=(m,fn)=>Array.from({length:m},(_,i)=>fn(i,i/m<t)).join('')
 let svg=''
 switch(n){
 case 37:svg=dots(100,(i,on)=>'<circle cx="'+(18+i%20*16)+'" cy="'+(22+Math.floor(i/20)*22)+'" r="6" fill="currentColor" opacity="'+(on?1:.13)+'"/>');break
 case 38:svg=rect(0,20,330*Math.min(t,1),35)+rect(0,71,330*Math.min(1,1/ratio),35,hi);break
 case 39:svg='<path d="M8 10 H332 L170 96 Z" fill="none" stroke="currentColor" stroke-width="2"/>'+rect(8,107,324,10,ink,.15)+rect(8,107,324*t,10);break
 case 40:svg=[1,b/a,c/a].map((v,i)=>rect(170-165*Math.sqrt(v),5+42*i,330*Math.sqrt(v),36,i===2?hi:ink,.45+i*.25)).join('');break
 case 41:svg=dots(Math.min(x,24),(i,on)=>rect(i%8*42,Math.floor(i/8)*42,36,34,on?ink:hi,1,6));break
 case 42:svg=dots(16,i=>rect(i*21,120-110*(1-t+t*i/15),17,110*(1-t+t*i/15),ink,.35+.04*i));break
 case 43:svg='<path d="M34 115 A136 106 0 0 1 306 115" fill="none" stroke="currentColor" opacity=".16" stroke-width="17"/><path d="M34 115 A136 106 0 0 1 306 115" fill="none" stroke="currentColor" stroke-width="17" pathLength="100" stroke-dasharray="'+(100*t)+' 100"/>';break
 case 44:svg=rect(5,20,325,75,ink,.13)+rect(5,20,325*t,75)+dots(Math.min(a,30),i=>rect(5+i*325/Math.min(a,30),18,1,80,'var(--p)'));break
 case 45:svg=rect(8,8,324,110,ink,.12)+rect(8,8,324*t,110,hi)+dots(11,i=>rect(8+i*32.4,100,2,18));break
 case 46:svg=dots(5,i=>rect(5+i*67,5,59,114,ink,.15)+rect(5+i*67,119-114*t,59,114*t));break
 case 47:svg=rect(10,17,226,74,ink,.15)+rect(10,17,226*t,74)+ '<path d="M243 38h47l35 33v20h-82z" fill="currentColor"/><circle cx="60" cy="108" r="13"/><circle cx="270" cy="108" r="13"/>';break
 case 48:svg=dots(40,(i,on)=>rect(6+i%10*33,Math.floor(i/10)*31+6,26,18,ink,on?1:.16,5)+rect(12+i%10*33,Math.floor(i/10)*31+25,14,4,ink,on?1:.16));break
 case 49:svg=dots(4,i=>rect(8+82*i,10,72,100,ink,.14,10)+rect(8+82*i,110-100*t,72,100*t,ink,1,10));break
 case 50:svg=dots(20,(i,on)=>rect(8+16*i,14,12,94,on?ink:hi,on?1:.65,6));break
 }
 chart.innerHTML='<strong>'+name+' · '+(Number.isFinite(ratio)?fmt(ratio*100)+'%':'—')+'</strong><svg class="diagram" viewBox="0 0 340 128" aria-hidden="true">'+svg+'</svg><p>'+desc+'</p>'
 }
 new MutationObserver(paintPlot).observe(host,{childList:true});paintPlot()
}


})()

;(()=>{
const sites={"11-CasaBrisa": ["Casa Brisa", "visit", ["Field guide", "Compare options", "My plans"], ["11-CasaBrisa-guide.html", "11-CasaBrisa-explore.html", "11-CasaBrisa-plans.html"]], "12-Cloudleaf": ["Cloudleaf", "visit", ["Field guide", "Compare options", "My plans"], ["12-Cloudleaf-guide.html", "12-Cloudleaf-explore.html", "12-Cloudleaf-plans.html"]], "13-PortAzure": ["Port Azure", "visit", ["Field guide", "Compare options", "My plans"], ["13-PortAzure-guide.html", "13-PortAzure-explore.html", "13-PortAzure-plans.html"]], "14-Brickroom": ["Brickroom", "visit", ["Field guide", "Compare options", "My plans"], ["14-Brickroom-guide.html", "14-Brickroom-explore.html", "14-Brickroom-plans.html"]], "15-AxisHall": ["Axis Hall", "visit", ["Field guide", "Compare options", "My plans"], ["15-AxisHall-guide.html", "15-AxisHall-explore.html", "15-AxisHall-plans.html"]], "16-DarNoura": ["Dar Noura", "visit", ["Field guide", "Compare options", "My plans"], ["16-DarNoura-guide.html", "16-DarNoura-explore.html", "16-DarNoura-plans.html"]], "17-WestboundCo": ["Westbound Co", "visit", ["Field guide", "Compare options", "My plans"], ["17-WestboundCo-guide.html", "17-WestboundCo-explore.html", "17-WestboundCo-plans.html"]], "18-UnderGlass": ["Under Glass", "visit", ["Field guide", "Compare options", "My plans"], ["18-UnderGlass-guide.html", "18-UnderGlass-explore.html", "18-UnderGlass-plans.html"]], "28-PlaneWorks": ["Plane Works", "visit", ["Session guide", "Compare options", "My plans"], ["28-PlaneWorks-guide.html", "28-PlaneWorks-explore.html", "28-PlaneWorks-plans.html"]], "29-Halfbeat": ["Halfbeat", "visit", ["Session guide", "Compare options", "My plans"], ["29-Halfbeat-guide.html", "29-Halfbeat-explore.html", "29-Halfbeat-plans.html"]], "30-TrackTwelve": ["Track Twelve", "visit", ["Session guide", "Compare options", "My plans"], ["30-TrackTwelve-guide.html", "30-TrackTwelve-explore.html", "30-TrackTwelve-plans.html"]], "31-InkUnion": ["Ink Union", "visit", ["Session guide", "Compare options", "My plans"], ["31-InkUnion-guide.html", "31-InkUnion-explore.html", "31-InkUnion-plans.html"]], "32-ChalkLane": ["Chalk Lane", "visit", ["Session guide", "Compare options", "My plans"], ["32-ChalkLane-guide.html", "32-ChalkLane-explore.html", "32-ChalkLane-plans.html"]], "33-StillAssembly": ["Still Assembly", "visit", ["Session guide", "Compare options", "My plans"], ["33-StillAssembly-guide.html", "33-StillAssembly-explore.html", "33-StillAssembly-plans.html"]], "34-SidePart": ["Side Part", "visit", ["Session guide", "Compare options", "My plans"], ["34-SidePart-guide.html", "34-SidePart-explore.html", "34-SidePart-plans.html"]], "35-WheelYard": ["Wheel Yard", "visit", ["Session guide", "Compare options", "My plans"], ["35-WheelYard-guide.html", "35-WheelYard-explore.html", "35-WheelYard-plans.html"]], "36-GoodPaws": ["Good Paws", "visit", ["Session guide", "Compare options", "My plans"], ["36-GoodPaws-guide.html", "36-GoodPaws-explore.html", "36-GoodPaws-plans.html"]], "37-AdOrchard": ["Ad Orchard", "tool", ["Scenarios", "Report builder", "Saved reports"], ["37-AdOrchard-scenarios.html", "37-AdOrchard-report.html", "37-AdOrchard-archive.html"]], "38-ShelfSignal": ["Shelf Signal", "tool", ["Scenarios", "Report builder", "Saved reports"], ["38-ShelfSignal-scenarios.html", "38-ShelfSignal-report.html", "38-ShelfSignal-archive.html"]], "39-Sendline": ["Sendline", "tool", ["Scenarios", "Report builder", "Saved reports"], ["39-Sendline-scenarios.html", "39-Sendline-report.html", "39-Sendline-archive.html"]], "40-FunnelMill": ["Funnel Mill", "tool", ["Scenarios", "Report builder", "Saved reports"], ["40-FunnelMill-scenarios.html", "40-FunnelMill-report.html", "40-FunnelMill-archive.html"]], "41-NodeHarbor": ["Node Harbor", "tool", ["Scenarios", "Report builder", "Saved reports"], ["41-NodeHarbor-scenarios.html", "41-NodeHarbor-report.html", "41-NodeHarbor-archive.html"]], "42-BytePasture": ["Byte Pasture", "tool", ["Scenarios", "Report builder", "Saved reports"], ["42-BytePasture-scenarios.html", "42-BytePasture-report.html", "42-BytePasture-archive.html"]], "43-WatchDial": ["Watch Dial", "tool", ["Scenarios", "Report builder", "Saved reports"], ["43-WatchDial-scenarios.html", "43-WatchDial-report.html", "43-WatchDial-archive.html"]], "44-CloudMeter": ["Cloud Meter", "tool", ["Scenarios", "Report builder", "Saved reports"], ["44-CloudMeter-scenarios.html", "44-CloudMeter-report.html", "44-CloudMeter-archive.html"]], "45-StockroomSix": ["Stockroom Six", "tool", ["Scenarios", "Report builder", "Saved reports"], ["45-StockroomSix-scenarios.html", "45-StockroomSix-report.html", "45-StockroomSix-archive.html"]], "46-SprintFerry": ["Sprint Ferry", "tool", ["Scenarios", "Report builder", "Saved reports"], ["46-SprintFerry-scenarios.html", "46-SprintFerry-report.html", "46-SprintFerry-archive.html"]], "47-ParcelMath": ["Parcel Math", "tool", ["Scenarios", "Report builder", "Saved reports"], ["47-ParcelMath-scenarios.html", "47-ParcelMath-report.html", "47-ParcelMath-archive.html"]], "48-DeskPattern": ["Desk Pattern", "tool", ["Scenarios", "Report builder", "Saved reports"], ["48-DeskPattern-scenarios.html", "48-DeskPattern-report.html", "48-DeskPattern-archive.html"]], "49-ClassLoom": ["Class Loom", "tool", ["Scenarios", "Report builder", "Saved reports"], ["49-ClassLoom-scenarios.html", "49-ClassLoom-report.html", "49-ClassLoom-archive.html"]], "50-QueueBay": ["Queue Bay", "tool", ["Scenarios", "Report builder", "Saved reports"], ["50-QueueBay-scenarios.html", "50-QueueBay-report.html", "50-QueueBay-archive.html"]]}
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
 const confirmButton=$('#confirm'),original=confirmButton.onclick
 const info=document.createElement('p')
 info.style.cssText='font:14px/1.5 system-ui;max-width:50ch'
 info.textContent='Sample inventory only. Confirm to hold this slot on the server for up to 48 hours. Notes stay on this page. No charge or real booking.'
 confirmButton.parentElement.before(info)
 const notify=document.createElement('p');info.after(notify);notify.setAttribute('role','status')
 confirmButton.onclick=async()=>{
 if(confirmButton.disabled)return
 notify.textContent=''
 let server=null
 if(online){
 const payload={i:choice,preference:$('#preference').selectedIndex,extras:[...document.querySelectorAll('#review input[type=checkbox]')].flatMap((e,i)=>e.checked?[i]:[])}
 for(let field of ['date','count','time','party','limit','fuel'])if($('#'+field))payload[field]=['time','date'].includes(field)?$('#'+field).value:Number($('#'+field).value)
 const controls=[...document.querySelectorAll('main button, main input, main select,#review input,#review select,#review button,.xp button, #reset, #shortlist button')].filter(b=>!b.disabled)
 controls.forEach(b=>b.disabled=true)
 try{server=await callDesk(stem,payload)}
 catch(error){notify.textContent=error.message;return}
 finally{controls.forEach(b=>b.disabled=false)}
 }
 original.call(confirmButton)
 if(!confirmButton.hidden||$('#after').hidden)return
 if(server)notify.textContent='Demo reservation #'+server.ref+' · $'+server.total+' · Manage in My plans.'
 let values=form.map(e=>e.type==='checkbox'?e.checked:e.value)
 const record={values,pick:choice,label:items[choice][0],sum:$('#total2').textContent,date:$('#date').value,id:Date.now().toString(36)}
 const old=read('plans',[]).filter(x=>x.pick!==choice||JSON.stringify(x.values)!==JSON.stringify(values))
 status.innerHTML=put('plans',[record,...old].slice(0,12))?'Saved in this tab. '+link(urls[2],'Open my plans →'):'Session storage unavailable. Download the plan before leaving.'
 }
}
})()


})();
