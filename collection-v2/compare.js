(()=>{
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
