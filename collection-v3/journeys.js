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
'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const D=JSON.parse($('#config').textContent),{n,stem,kind,view,items,urls,brand}=D
const shop=kind==='shop',pine=kind==='pine',tool=kind==='tool',query=new URLSearchParams(location.search),home=stem+'.html',work=$('#work')
const safe=s=>String(s).replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';')
const read=(k,d,raw=false)=>{try{return JSON.parse(sessionStorage.getItem(raw?k:stem+'.'+k))??d}catch{return d}}
const put=(k,v)=>{try{sessionStorage.setItem(stem+'.'+k,JSON.stringify(v));return true}catch{status('Storage unavailable. Download or print before leaving.');return false}}
const fmt=x=>Number(x).toLocaleString('en-US',{maximumFractionDigits:3}),money=x=>'$'+fmt(x),line=(l,v)=>'<div class="line"><span>'+safe(l)+'</span><b>'+safe(v)+'</b></div>'
const cta=(u,t)=>'<a class="cta" href="'+u+'">'+t+' →</a>'
const status=t=>$('#status').textContent=t
const download=(name,text,mime='text/plain')=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:mime}));a.download=stem+'-'+name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
const product=k=>stem+'-item.html?id='+k
const image=k=>{if(k===24)return '<span style="display:grid;grid-template-columns:1fr 1fr">'+image(0)+image(1)+'</span>'
 const j=pine?k:k<8?k+D.offset:k-8
 return '<span role="img" aria-label="'+safe(items[k][0])+'" class="thumb" style="background-image:'+(pine?'url(alpine.webp)':k<8?'var(--sheet)':'var(--more)')+';background-position:'+((j%4*105+2.5)/3.2)+'% '+((Math.floor(j/4)*105+2.5)/3.2)+'%"></span>'}
function checklist(){
 let checks=read('check',[]),tasks=D.tasks
 const box=$('#tasks')
 box.innerHTML=tasks.map((t,i)=>'<label class="line task"><input type="checkbox" '+(checks.includes(i)?'checked':'')+'>'+safe(t)+'</label>').join('')+'<output></output><div class="actions"><button id="download">Download list ↓</button><button id="reset">Start over</button></div>'
 function update(){checks=all('#tasks input').flatMap((e,i)=>e.checked?[i]:[]);$('#tasks output').textContent=checks.length+' of '+tasks.length+' ready';put('check',checks)}
 box.onchange=update;$('#reset').onclick=()=>{all('#tasks input').forEach(el=>el.checked=false);update()}
 $('#download').onclick=()=>download('checklist.txt',[brand,...tasks.map((t,i)=>(checks.includes(i)?'[x] ':'[ ] ')+t),'Friends Infotech · Demo only'].join('\n'));update()
}
if(view==='guide'){
 work.innerHTML='<section class="pair taskbox"><div><small>Before you choose</small><h2>Your checklist</h2><p>'+(D.signature||'Use this list while you compare options. Your ticks stay in this tab, or you can download a copy.')+'</p>'+cta(urls[1],shop?'Compare the range':pine?'Compare cabins':'Explore options')+'</div><div id="tasks"></div></section><div class="top"><small>'+brand+'</small><h2>'+(shop?'From the collection':pine?'Where to stay':'Three ways to begin')+'</h2></div><div id="picks"></div>'
 checklist()
 if(shop){
 const indexes=[...new Set(items.map(x=>x[3]))].map(j=>items.findIndex(x=>x[3]===j))
 for(let i=0;indexes.length<4;i++)if(!indexes.includes(i))indexes.push(i)
 $('#picks').className='shelf';$('#picks').innerHTML=indexes.slice(0,4).map(k=>'<a href="'+product(k)+'">'+image(k)+'<b>'+items[k][0]+'</b>'+items[k][2]+'<br>'+money(items[k][1])+'</a>').join('')
 }else{
 $('#picks').className=pine?'shelf':'trio';$('#picks').innerHTML=items.map(([name,cost,note],k)=>'<article>'+(pine?image(k):'<small>'+D.options[k][0]+'</small>')+'<h3>'+name+'</h3><p>'+(pine?note:D.options[k][1])+'</p>'+cta(pine?stem+'-cabin.html?stay='+k:home+'?pick='+k+'#startPoint','Select · '+money(cost))+'</article>').join('')
 }
}
if(view==='compare'){
 const opts=items.map(([name,price],k)=>'<option value="'+k+'">'+name+' · '+money(price)+'</option>').join('')
 work.innerHTML='<div class="compare">'+['A','B'].map((label,k)=>'<article><label>Selection '+label+'<select id="item'+k+'">'+opts+'</select></label><div class="shot"></div><div class="spec"></div></article>').join('')+'</div><div class="column top"><h2 id="result" aria-live="polite"></h2><p>'+D.signature+'</p><div class="actions"><button id="swap">Swap items</button><button id="save">Download comparison ↓</button>'+cta(home+'#catalog','Full collection')+'</div></div><h2>Try another pairing</h2><p>Choose a product below to change selection B.</p><div class="shelf"></div>'
 const picks=all('select')
 picks.forEach((s,k)=>{const i=Number(query.get(k?'b':'a')??k);s.selectedIndex=items[i]?i:k;s.onchange=draw})
 function draw(){
 let ix=picks.map(s=>s.selectedIndex)
 ix.forEach((i,j)=>{let [name,price,spec,cat]=items[i];all('.shot')[j].innerHTML=image(i);all('.spec')[j].innerHTML='<small>'+D.cats[cat]+'</small><h3>'+name+'</h3><p>'+spec+'</p><p class="big">'+money(price)+'</p>'+cta(product(i),'View item')})
 let delta=items[ix[0]][1]-items[ix[1]][1]
 $('#result').textContent=ix[0]===ix[1]?'Choose a second item to compare.':!delta?'Both cost the same.':items[ix[delta>0?1:0]][0]+' costs '+money(Math.abs(delta))+' less.'
 $('#save').onclick=()=>download('comparison.txt',[brand,...ix.map(i=>items[i][0]+' / '+items[i][2]+' / '+money(items[i][1])),$('#result').textContent,'Sample prices'].join('\n'))
 }
 $('.shelf').innerHTML=items.map(([name],i)=>'<button>'+image(i)+'<b>'+name+'</b></button>').join('')
 all('.shelf button').forEach((el,i)=>el.onclick=()=>{picks[1].selectedIndex=i;draw();picks[1].focus()})
 $('#swap').onclick=()=>{let a=picks[0].value;picks[0].value=picks[1].value;picks[1].value=a;draw()};draw()
}
if(view==='care'){
 const state=read('studio.'+stem,{},true)
 work.innerHTML='<div class="pair"><div><small>In this browser tab</small><h2>'+(state.order?'Order #'+safe(state.order.ref):'Your order desk')+'</h2><p>'+(state.order?'Review the latest sample order and its current stage.':'Your latest order will appear here after demo checkout.')+'</p>'+line('Saved items',state.liked?.length||0)+line('Bag lines',state.bag?.length||0)+'<div class="actions">'+cta(state.order?stem+'-order.html':home+'#catalog',state.order?'Track sample':'Browse items')+'<a href="'+home+'#saved">View saved items</a></div></div><div class="column"><h3>Before ordering</h3><p>'+D.signature+'</p><details><summary>Can I change a selection?</summary><p>Open the bag, adjust the quantity or remove the line, then reopen the item to choose a different option.</p></details><details><summary>What happens at checkout?</summary><p>Prices are illustrative. A sample receipt may be stored on the demo server. No charge, dispatch or refund takes place.</p></details></div></div><div class="pair taskbox"><div><h2>Prepare a question</h2><p>Select a product and write a short note. The file stays with you. Nothing is sent.</p></div><form><label>Product<select>'+items.map(x=>'<option>'+x[0]+'</option>').join('')+'</select></label><label>Question<textarea required maxlength="700" rows="4" placeholder="Leave out contact and payment details."></textarea></label><button class="solid">Download draft ↓</button></form></div>'
 $('form').onsubmit=e=>{e.preventDefault();if(!$('textarea').value.trim())return status('Add a question first.');download('question.txt',[brand,$('select').value,$('textarea').value].join('\n'));status('Draft prepared. No message was sent.')}
}
if(view==='explore'){
 const unit=pine?'night':(D.options[0][2].split(' / ')[1]||'selection')
 work.innerHTML='<div class="pair"><div><h2>What fits your budget?</h2><p>Compare base prices per '+safe(unit)+'. Optional extras are added in the planner.</p></div><div class="column"><label>Maximum base price per '+safe(unit)+' ($)<input type="number" min="0" step="any" placeholder="Any price"></label><output aria-live="polite"></output></div></div><div class="'+(pine?'shelf':'trio')+'" id="rates"></div><div class="actions"><button id="clear">Show all</button>'+cta(urls[0],'Open checklist')+'</div><p class="note">Sample rates only. No availability is held.</p>'
 function rates(){
 let count=0
 $('#rates').innerHTML=items.map(([name,price,spec,more],i)=>{
 if($('input').value!==''&&price>+$('input').value)return ''
 count++
 return '<article class="column">'+(pine?image(i):'<small>'+D.options[i][0]+'</small>')+'<h3>'+name+'</h3><p>'+spec+'</p><p>'+(pine?more:D.options[i][1])+'</p><p class="big">'+money(price)+'</p><p>per '+safe(unit)+'</p>'+cta(pine?stem+'-cabin.html?stay='+i:home+'?pick='+i+'#startPoint',pine?'View cabin':'Plan this option')+'</article>'}).join('')
 $('output').textContent=count?count+' matching '+(count===1?'option':'options'):'No match. Increase your budget or show all options.'
 }
 $('input').oninput=rates;$('#clear').onclick=()=>{$('input').value='';rates()};rates()
}
if(['plans','archive','care'].includes(view))deskHistory(stem,kind,work)
if(view==='plans'){
 if(pine){
 let x=read('pine26',{},true),r=items[x.i??1]
 work.innerHTML='<section class="pair"><div>'+image(x.i??1)+'</div><div><h2>'+r[0]+'</h2><p>'+r[3]+'</p>'+line('Arrival',x.arrival||'Select dates')+line('Departure',x.departure||'Select dates')+line('Guests',x.guests||2)+'<div class="actions">'+cta(stem+'-plan.html','Edit stay')+'</div></div></section><section class="pair taskbox"><h2>Ready to leave?</h2><div id="tasks"></div></section>';checklist()
 }else{
 work.innerHTML='<p class="lead">Local drafts · Up to 12 copies in this tab. Removing a draft does not cancel the server reservation. Reopen a plan to change the details. Private notes are excluded.</p><div id="list"></div><section class="pair taskbox"><div><h2>Before you go</h2>'+cta(home+'#startPoint','New plan')+'</div><div id="tasks"></div></section>';checklist()
 function show(){
 const rows=read('plans',[])
 $('#list').innerHTML=rows.length?rows.map(r=>'<article class="line"><div><small>'+safe(r.date)+'</small><h3>'+safe(r.label)+'</h3></div><b>'+safe(r.sum)+'</b>'+cta(home+'?resume='+encodeURIComponent(r.id)+'#startPoint','Reopen')+'<button>Remove</button></article>').join(''):'<div class="column top"><h3>No plans yet</h3><p>Choose an option, review your details and confirm the sample to keep a copy here.</p>'+cta(urls[1],'Browse options')+'</div>'
 all('#list button').forEach((b,i)=>b.onclick=()=>{put('plans',rows.filter((_,k)=>i!==k));show()})
 }show()
 }
}

if(tool){
 const [valid,calc]=({37:[(a,b,c)=>c<=b,(a,b,c)=>[a/b,a/c,100*c/b]],38:[(a,b,c)=>true,(a,b,c)=>[b/a,a/c,b/c]],39:[(a,b,c)=>a>=b&&b>=c,(a,b,c)=>[100*b/a,100*c/b,100*c/a]],40:[(a,b,c)=>a>=b&&b>=c,(a,b,c)=>[100*b/a,b-c,100*c/a]],41:[(a,b,c)=>true,(a,b,c)=>[Math.ceil(a*(1+c/100)/b),a*(1+c/100),Math.ceil(a/b)]],42:[(a,b,c)=>true,(a,b,c)=>[a+b*c,b*c,(a+b*c)/1000]],43:[(a,b,c)=>b<=1440*a,(a,b,c)=>[100*(1-b/(1440*a)),b/c,1440*a-b]],44:[(a,b,c)=>true,(a,b,c)=>[a*b*c/100,b*c/100,a*b]],45:[(a,b,c)=>true,(a,b,c)=>[a*b+c,a*b,c/a]],46:[(a,b,c)=>true,(a,b,c)=>[a*b*c/100,a*b*(1-c/100),a*b]],47:[(a,b,c)=>true,(a,b,c)=>[Math.ceil(a/b),Math.ceil(a/(b*c)),Math.ceil(a/b)*b-a]],48:[(a,b,c)=>true,(a,b,c)=>[Math.max(0,Math.ceil(a*b/100)-c),Math.ceil(a*b/100),Math.max(0,c-Math.ceil(a*b/100))]],49:[(a,b,c)=>true,(a,b,c)=>[Math.ceil(a/b),Math.ceil(a/(b*c)),Math.ceil(a/b)*b-a]],50:[(a,b,c)=>true,(a,b,c)=>[Math.ceil(a/(b*c)),b*c,Math.ceil(a/b)]]})[n]
 const {labels,variants,limits}=D
 const good=v=>Array.isArray(v)&&v.length===3&&v.every((x,i)=>Number.isInteger(x)&&x>=1&&x<=limits[i])&&valid(...v)
 const route=(u,v)=>u+'?values='+v.join(',')
 const summary=v=>calc(...v).map((x,i)=>line(labels[i],fmt(x))).join('')
 const inputs=v=>v.map((x,i)=>line(items[i][0],fmt(x))).join('')
 function csv(vs){download('results.csv',[[...items.map(x=>x[0]),...labels],...vs.map(v=>[...v,...calc(...v)])].map(r=>r.join(',')).join('\r\n'),'text/csv')}
 if(view==='scenarios'){
 const values=variants.map(([,v])=>v)
 const chart=i=>{
 const x=values.map(v=>calc(...v)[i])
 $('#graph').innerHTML='<h3>'+labels[i]+'</h3>'+x.map((a,j)=>line(variants[j][0],fmt(a))+'<div class="track"><i style="width:'+100*a/Math.max(1,...x)+'%"></i></div>').join('')
 }
 chart(0)
 work.innerHTML='<div class="choices">'+labels.map(l=>'<button>'+l+'</button>').join('')+'</div><div class="trio">'+variants.map(([name,v])=>'<article><small>Scenario</small><h3>'+name+'</h3>'+inputs(v)+'<h3>Results</h3>'+summary(v)+'<div class="actions">'+cta(route(urls[1],v),'Edit report')+'</div></article>').join('')+'</div><p>'+D.note+'</p><div class="actions"><button id="csv">Export all three · CSV ↓</button></div><p>These scenarios use sample inputs.</p>'
 const buttons=all('.choices button')
 buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));chart(i)})
 buttons[0].click();$('#csv').onclick=()=>csv(values)
 }else if(view==='report'){
 let seed=query.get('values')?.split(',').map(Number);if(!good(seed))seed=variants[0][1]
 work.innerHTML='<div class="pair"><form>'+items.map(([l,x,t],i)=>'<label>'+l+'<input type="number" step="1" required min="1" max="'+limits[i]+'" value="'+seed[i]+'"></label><p class="note">'+t+'</p>').join('')+'<div class="choices">'+variants.map(([label])=>'<button type="button">'+label+'</button>').join('')+'</div></form><div class="column"><div id="results" aria-live="polite"></div><div class="actions"><button id="keep" class="solid">Save report</button><button id="csv">CSV ↓</button><button id="print">Print / PDF</button></div><output id="saved"></output></div></div><p>'+D.note+'</p><p>Download a CSV for a permanent copy.</p>'
 const fields=all('input'),current=()=>fields.map(e=>e.valueAsNumber)
 const recalc=()=>{
 let v=current(),ok=good(v)
 all('.actions button').forEach(b=>b.disabled=!ok)
 $('#saved').textContent=''
 $('#results').innerHTML=ok?'<small>Model output</small><h2>'+labels[0]+'</h2><p class="big">'+fmt(calc(...v)[0])+'</p>'+summary(v)+'<p><a href="'+route(home,v)+'#startPoint">Open in calculator ↗</a></p>':'<p>Check the allowed ranges and the order of the figures. Each input must be a positive whole number.</p>'
 }
 $('form').oninput=recalc;$('form').onsubmit=e=>e.preventDefault()
 all('.choices button').forEach((b,i)=>b.onclick=()=>{fields.forEach((e,j)=>e.value=variants[i][1][j]);recalc()})
 if(online){$('#keep').textContent='Save on server';$('#keep').closest('.column').insertAdjacentHTML('beforeend','<p>Only enter sample figures. Saved inputs are available in this browser for up to 48 hours. A separate copy stays in this tab.</p>')}
 $('#keep').onclick=async()=>{let v=current();if(!good(v))return
 if(online){
 let b=$('#keep');b.disabled=true
 try{await callDesk(stem,{values:v})}catch(e){$('#saved').textContent=e.message;return}finally{b.disabled=false}
 }
 let saved=[v,...read('reports',[]).filter(x=>good(x)&&x.join()!==v.join())].slice(0,12)
 if(put('reports',saved))$('#saved').innerHTML='Saved. '+cta(urls[2],'View reports')}
 $('#csv').onclick=()=>csv([current()]);$('#print').onclick=()=>window.print();recalc()
 }else{
 const render=()=>{
 const rows=read('reports',[]).filter(good)
 work.innerHTML='<p class="lead">Local copies · Up to 12 input sets in this tab. Removing a local copy does not remove the server report. The latest is first.</p><div class="actions">'+cta(urls[1],'Create report')+'<button id="csv">Export all · CSV ↓</button></div><div class="trio">'+rows.map((v,i)=>'<article><small>Report '+(rows.length-i)+'</small><h3>'+labels[0]+' · '+fmt(calc(...v)[0])+'</h3>'+inputs(v)+summary(v)+'<div class="actions">'+cta(route(urls[1],v),'Reopen')+'<button>Remove</button></div></article>').join('')+'</div>'+(!rows.length?'<div class="column top"><h3>No reports saved yet.</h3><p>Open a scenario, adjust the inputs and choose Save report.</p>'+cta(urls[0],'Explore scenarios')+'</div>':'')
 $('#csv').disabled=!rows.length;$('#csv').onclick=()=>csv(rows)
 all('article button').forEach((b,i)=>b.onclick=()=>{put('reports',rows.filter((_,j)=>j!==i));render()})
 };render()
 }
}
})()


})();
