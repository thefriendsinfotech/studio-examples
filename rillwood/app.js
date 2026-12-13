const items=[["Dining chair", 320, "Curved walnut back / 46 cm seat"], ["Counter stool", 275, "Foot rail / 65 cm seat"], ["Reading chair", 490, "Wide arms / 40 cm seat"]],mode="cart",unit="guests",labels=[],hint="Enter whole numbers in the allowed range."
const valid=(a,b,c)=>true, calc=(a,b,c)=>[]
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const inputs=$$('input'), out=$('#total'), list=$('#detail')
const money=n=>'$'+n.toFixed(2)
function update(){
 let [a,b,c]=inputs.map(x=>x.valueAsNumber)
 let error=inputs.some(x=>!x.validity.valid||!Number.isFinite(x.valueAsNumber))||!valid(a,b,c)
 if(mode==='visit')error=!$('#date').value||!$('#date').checkValidity()
 if(error){out.textContent='Check entries';list.textContent=hint;return}
 let i=+($('#choice')?.value||0), line=items[i], [name,price]=line
 if(mode==='tool'){
 let result=calc(a,b,c).map((x,j)=>labels[j]+'  '+Number(x.toFixed(3)).toLocaleString('en-US',{maximumFractionDigits:3}))
 out.textContent=result[0];list.textContent=result.slice(1).join('\n')
 }else if(mode==='visit'){
 out.textContent=name+' · '+money(price)
 list.textContent='Requested date  '+$('#date').value+'\n'+line[2]+'\nDraft only. No slot reserved.'
 }else if(mode==='trip'){
 out.textContent=money(price*a)
 list.textContent=name+' · '+money(price)+' × '+a+' '+unit+'\n'+line[2]
 }else{
 let q=[a,b,c]
 out.textContent=money(items.reduce((n,row,j)=>n+row[1]*q[j],0))
 list.textContent=items.map(([s,p],j)=>q[j]?q[j]+' × '+s+'   '+money(q[j]*p):'').filter(Boolean).join('\n')||'Choose a quantity to begin.'
 }
}
if(mode==='visit'){let now=new Date();now.setMinutes(now.getMinutes()-now.getTimezoneOffset());$('#date').min=now.toISOString().slice(0,10);$('#date').value=$('#date').defaultValue=$('#date').min}
$('form').oninput=update
$('form').onsubmit=e=>e.preventDefault()
$('form').onreset=()=>setTimeout(update,0)
$$('[data-pick]').forEach((btn,j)=>btn.onclick=()=>{
 if($('#choice'))$('#choice').value=j
 else if(mode!=='tool')inputs[j].value=Math.min(99,(inputs[j].valueAsNumber||0)+1)
 update();$('#plan').scrollIntoView();(mode==='tool'?inputs[j]:$('#total')).focus({preventScroll:true})
})
$('#save').onclick=()=>{update();if(out.textContent==='Check entries'){document.querySelector(':invalid:not(form)')?.focus();return}
let url=URL.createObjectURL(new Blob([document.title+'\nConcept preview • No transaction\n'+inputs.map(x=>x.name+' = '+x.value).join('\n')+'\n'+out.textContent+'\n'+list.textContent],{type:'text/plain'}))
let el=document.createElement('a');el.download='summary.txt';el.href=url;el.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
update()

const picks=$$('[data-focus]'),snapshot=$('#snap'),shelf=$('#saved')
let saved=[]
function showSaved(){
 shelf.replaceChildren()
 if(!saved.length)shelf.textContent='No plans yet. Save a version above to compare it here.'
 saved.forEach((text,k)=>{
 let box=document.createElement('div');box.className='shelf';box.textContent=(k+1)+'  /  '+text
 let remove=document.createElement('button');remove.type='button';remove.textContent='Remove'
 remove.onclick=()=>{saved.splice(k,1);showSaved()};box.append(remove);shelf.append(box)
 })
}
snapshot.onclick=()=>{
 update()
 if(out.textContent==='Check entries')return
 saved.unshift(out.textContent+'\n'+list.textContent+'\n'+inputs.map(x=>x.name+' · '+x.value).join('   /   '))
 saved=saved.slice(0,5);showSaved();shelf.scrollIntoView()
}
showSaved()
picks.forEach((btn,j)=>btn.onclick=()=>{
 picks.forEach(b=>b.setAttribute('aria-pressed',String(btn===b)))
 $('#answer').textContent=items[j][0]+' — '+items[j][2]+' · '+(mode==='tool'?'Example value '+items[j][1]:money(items[j][1]))
 $('#apply').onclick=()=>$$('[data-pick]')[j].click()
})
picks[0].click()
let pick=new URLSearchParams(location.search).get('pick')
if(['0','1','2'].includes(pick)){
 picks[+pick].click()
 if(mode==='cart')inputs.forEach(x=>x.value=0)
 $('#apply').click()
}
