(()=>{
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
})()
