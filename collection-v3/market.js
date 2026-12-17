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
const {id,brand,items,cats,offset,stem,guide,signature}=shopConfig
const art=document.createElement('style'),family={
  "1": [
    "Around the table",
    ".hero picture{border-radius:0 44% 0 0;overflow:hidden}.hero h1{font-style:italic}.card .frame{border-radius:3px}"
  ],
  "2": [
    "Scent edit",
    ".brand{letter-spacing:.09em;text-transform:uppercase}.hero>div{text-align:center}.hero p{margin-inline:auto}.frame{border-radius:50% 50% 0 0}"
  ],
  "3": [
    "Layer up",
    ".hero h1{font-family:Georgia;font-style:italic}.card{padding:10px;border:1px dashed currentColor}.card .frame{border-radius:24px}"
  ],
  "4": [
    "From the kiln",
    ".hero{margin:2vw auto;width:90%}.hero picture{border-radius:50% 50% 4px 4px;overflow:hidden}.brand{font-weight:400;letter-spacing:.08em}"
  ],
  "5": [
    "On the track",
    ".hero h1,.brand{font-family:Arial;font-weight:950;text-transform:uppercase;font-style:italic}.cta{border-radius:0!important}.pickline button{border-radius:0;font-weight:bold}"
  ],
  "6": [
    "Fine details",
    ".hero>div{text-align:center}.hero p{margin-inline:auto}.hero h1{font-weight:400;letter-spacing:-.04em}.frame{border-radius:140px 140px 6px 6px}.brand{letter-spacing:.12em}"
  ],
  "7": [
    "Pack light",
    ".hero h1,.card .caption{font:700 1.1em monospace}.hero h1{font-size:clamp(38px,5vw,82px)}.hero{border-block:2px solid}.brand{text-transform:uppercase}"
  ],
  "8": [
    "In bloom",
    ".hero picture{border-radius:48% 48% 48% 6px;overflow:hidden}.hero h1{font-style:italic}.card .frame{border-radius:50%}"
  ],
  "9": [
    "Listening room",
    ".hero h1{font-family:Arial;font-weight:900}.brand{font-family:monospace}.card{background:var(--faint);padding:14px;border-radius:24px}"
  ],
  "19": [
    "Morning counter",
    ".hero picture{border-radius:0 0 50% 50%;overflow:hidden}.brand{font-style:italic}.hero h1{font-family:Georgia}.pickline{border-bottom:1px dotted;padding-bottom:15px}"
  ],
  "20": [
    "Brew bar",
    ".brand,.tag,.caption{text-transform:uppercase;letter-spacing:.06em}.hero h1{font-weight:bold}.card{border-top:2px solid;padding-top:12px}"
  ],
  "21": [
    "Noodle counter",
    ".hero h1{font:900 clamp(43px,6vw,100px)/.95 Arial;text-transform:uppercase}.frame{border-radius:100%}.brand{font-style:italic}"
  ],
  "22": [
    "Seasonal picks",
    ".brand{letter-spacing:.11em;font-weight:400}.hero>div{text-align:center}.hero p{margin-inline:auto}.frame{border-radius:6px 110px 6px 6px}"
  ],
  "23": [
    "Flavour flight",
    ".hero h1,.brand{font-family:Arial Rounded MT Bold,system-ui;font-weight:900}.card{border:2px solid;border-radius:30px;padding:14px}.frame{border-radius:22px}"
  ],
  "24": [
    "Tasting notes",
    ".brand{letter-spacing:.14em}.hero h1{font-style:italic}.caption{font:14px monospace}.hero{border:6px double}"
  ],
  "25": [
    "Citrus pick",
    ".frame,.hero picture{border-radius:50%;overflow:hidden}.hero h1{font-family:Georgia}.cta{border-radius:50px!important}"
  ],
  "26": [
    "Market basket",
    ".card{border:1px solid;padding:8px}.hero h1{font-weight:800;letter-spacing:-.06em}.hero picture{border-radius:80px 0 80px 0;overflow:hidden}"
  ],
  "27": [
    "Harvest picks",
    ".hero>div{text-align:center}.hero p{margin-inline:auto}.frame{clip-path:polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)}.hero h1{font-style:italic}"
  ]
}
art.textContent="@media(prefers-reduced-motion:no-preference){.card,.item,.photo,.cta,.choices button,.primary{transition:transform .23s ease,box-shadow .23s ease}.cta:hover,.primary:hover{transform:translateY(-2px)}.item:focus-within,.card:hover{transform:translateY(-4px)}.intro,.hero>div{animation:fiIn .45s ease-out}@keyframes fiIn{from{opacity:.55;transform:translateY(8px)}}}h1,h2{overflow-wrap:anywhere;text-wrap:balance}.pickline{display:flex;gap:12px;overflow:auto;align-items:center;max-width:91%;margin:25px auto 6px}.pickline button{font:inherit;font-size:14px;padding:10px 15px;white-space:nowrap;border-radius:100px;border:1px solid var(--line)}.pickline button:hover{background:var(--i);color:var(--p)}.pickline b{font-size:13px;white-space:nowrap;margin-right:12px}.hero>div{min-width:0}"+family[id][1];document.head.append(art)
const page=document.body.dataset.view||'home',key='studio.'+stem
const read=()=>{try{return JSON.parse(sessionStorage.getItem(key)||'{}')}catch{return {}}}
let state=read(), liked=new Set(state.liked||[]), bag=new Map(state.bag||[]),ship=state.ship||0,group=-1,saved=false
const $=x=>document.querySelector(x),D=$('dialog'),usd=n=>'$'+n.toLocaleString('en-US'),food=id>=19,menu=[21,22].includes(id)
const path=(type,query='')=>stem+(type==='home'?'':'-'+type)+'.html'+query
const persist=()=>{try{sessionStorage.setItem(key,JSON.stringify({...state,ship,bag:[...bag],liked:[...liked]}))}catch{}}
const heart='<svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z"/></svg>'
const photo=i=>{let j=i<8?i+offset:i-8;return '<span class="pic" role="img" aria-label="'+items[i][0]+'" style="'+(i>=8?'background-image:var(--more);':'')+'background-position:'+((j%4*105+2.5)/3.2)+'% '+((Math.floor(j/4)*105+2.5)/3.2)+'%"></span>'}
const pic=i=>i===24?'<span class="pair">'+photo(0)+photo(1)+'</span>':photo(i)
function variants(i){if(id===3&&!items[i][2].includes('one size'))return ['XS','S','M','L','XL'];if(id===5)return ['UK 5','UK 6','UK 7','UK 8','UK 9','UK 10','UK 11'];if(id===6&&cats[items[i][3]]==='Rings')return ['US 5','US 6','US 7','US 8','US 9'];if(id===20&&cats[items[i][3]]==='Coffee')return ['Whole bean','Espresso','Filter'];if(id===21&&i<4)return ['Mild','Medium','Hot'];return []}
function counts(){$('#qty').textContent=[...bag.values()].reduce((a,x)=>a+x.q,0);$('#likes').textContent=liked.size;$('#saved').classList.toggle('saved',saved);$('#saved').setAttribute('aria-pressed',saved);persist()}
function cards(list){return list.map(i=>{let [name,price,spec]=items[i];return '<article class="card"><a class="view" href="'+path('item','?id='+i)+'"><span class="frame">'+pic(i)+'</span><span class="caption"><b>'+name+'</b><span>'+usd(price)+'</span></span><span class="spec">'+spec+'</span></a><button class="heart" aria-label="Save '+name+'" aria-pressed="'+liked.has(i)+'" data-like="'+i+'">'+heart+'</button><button class="add" data-'+(variants(i).length?'open':'add')+'="'+i+'">'+(variants(i).length?'Choose options ↗':'Add to bag +')+'</button></article>'}).join('')}
function draw(){
 if(!$('#grid'))return
 const query=$('#search').value.trim().toLowerCase(),order=$('#sort').value
 let list=items.map((a,i)=>i).filter(i=>(!saved||liked.has(i))&&(group<0||items[i][3]===group)&&[items[i][0],items[i][2],cats[items[i][3]]].join(' ').toLowerCase().includes(query))
 if(order!=='0')list.sort((a,b)=>Number(order)*(items[a][1]-items[b][1]))
 $('#amount').textContent=list.length+' / '+items.length;$('#empty').hidden=!!list.length
 $('#grid').innerHTML=cards(list)
 document.querySelectorAll('.cats button').forEach((b,i)=>b.setAttribute('aria-pressed',!saved&&group===i-1));counts()
}
function reset(){group=-1;saved=false;$('#search').value='';$('#sort').value='0';draw()}
function openBox(html){D.className='drawer';D.innerHTML='<button class="close" aria-label="Close">×</button>'+html;$('.close').onclick=()=>D.close();if(!D.open)D.showModal();D.scrollTop=0}
function add(i,v){let code=i+'-'+v;let item=bag.get(code)||{i,v,q:0};item.q=Math.min(99,item.q+1);bag.set(code,item);counts();basket()}
function basket(){
 let sum=0,lines='',summary=[]
 for(let [k,{i,v,q}] of bag){let [n,p]=items[i],opt=variants(i)[v]||'';sum+=q*p;summary.push(q+' × '+n+' '+opt+'   '+usd(q*p))
 lines+='<div class="cartrow"><a class="thumb" href="'+path('item','?id='+i)+'">'+pic(i)+'</a><div><b>'+n+'</b><div class="spec">'+opt+'</div><div class="step"><button data-d="-1" aria-label="Decrease '+n+'" data-k="'+k+'">−</button>'+q+'<button data-d="1" aria-label="Increase '+n+'" data-k="'+k+'" '+(q>=99?'disabled':'')+'>+</button></div><button class="remove" data-k="'+k+'" data-d="-99">Remove</button></div><b>'+usd(q*p)+'</b></div>'}
 let choices=menu?['Dine in','Takeaway']:food?['Store pickup','Local delivery +$5']:['Standard delivery','Express delivery +$15'],fee=ship*(menu?0:food?5:15)
 let full=page==='checkout',html='<div class="tag">'+brand+' / Demo</div><h2>'+(full?'Review order':'Your bag')+'</h2>'+(!bag.size?'<p>Your bag is empty.</p>':lines+'<label>Fulfilment<select id="ship">'+choices.map((a,i)=>'<option '+(i===ship?'selected':'')+'>'+a+'</option>').join('')+'</select></label><div class="row"><span>Subtotal</span>'+usd(sum)+'</div><div class="row"><span>Delivery</span>'+usd(fee)+'</div><div class="row"><b>Total</b><strong>'+usd(sum+fee)+'</strong></div><button id="next" class="cta">'+(full?'Confirm demo order →':'Review order →')+'</button><small>Sample stock · 99 per variant. Orders are available in this browser for 48 hours. No payment.</small>')+'<button class="outline" id="back">Continue browsing</button>'
 if(full)$('#summary').innerHTML=html;else openBox(html)
 if($('#ship'))$('#ship').onchange=e=>{ship=e.target.selectedIndex;persist();basket()}
 if($('#next'))$('#next').onclick=async e=>{if(!full){location.href=path('checkout');return}
 let b=e.currentTarget;b.disabled=true;let rec={total:sum+fee,ref:stem.slice(0,2)+'-'+String(Date.now()).slice(-5)}
 if(online)try{rec=await callDesk(stem,{lines:[...bag.values()],ship})}catch(error){b.textContent=error.message+' Retry →';b.disabled=false;return}
 state.order={lines:summary,total:rec.total,method:choices[ship],status:0,ref:rec.ref};bag.clear();ship=0;persist();location.href=path('order')}
 $('#back').onclick=()=>{if(full)location.href=path('home','#catalog');else D.close()}
 document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{let k=b.dataset.k,r=bag.get(k);r.q+=Number(b.dataset.d);if(r.q<=0)bag.delete(k);counts();basket()})
}
function order(){let o=state.order,steps=menu?['Received','In the kitchen','Ready to serve']:['Received','Preparing',o?.method==='Store pickup'?'Ready for pickup':'Dispatched']
 $('#summary').innerHTML='<div class="tag">Order tracking · Simulation</div>'+(o?'<h2>'+steps[o.status]+'</h2><p>Sample #'+o.ref+' · '+o.method+'</p><progress max="3" value="'+(o.status+1)+'"></progress><pre>'+o.lines.join('\n')+'</pre><h3>Total '+usd(o.total)+'</h3>'+(o.status<2?'<button class="cta" id="advance">Simulate next step →</button>':'')+'<button class="outline" id="receipt">Save summary ↓</button>':'<p>No sample order in this tab.</p>')+'<p><a href="'+path('home','#catalog')+'">Return to collection ↗</a></p>'
 if($('#advance'))$('#advance').onclick=()=>{o.status++;persist();order()}
 if($('#receipt'))$('#receipt').onclick=()=>{let a=document.createElement('a');a.href='data:text/plain;charset=utf-8,'+encodeURIComponent(brand+' · DEMO ONLY\n'+$('#summary').innerText);a.download=brand+'-sample.txt';a.click()}
}
if(page==='item'){
 let i=Number(new URLSearchParams(location.search).get('id'));if(!Number.isInteger(i)||!items[i])i=0
 let [n,p,s,c]=items[i],v=variants(i),extra=items.map((a,j)=>j).filter(j=>j!==i).sort((a,b)=>Number(items[b][3]===c)-Number(items[a][3]===c)).slice(0,4)
 document.title=n+' · '+brand
 $('main').innerHTML='<a href="'+path('home','#catalog')+'">← Collection</a><div class="product"><div class="art">'+pic(i)+'</div><div><div class="tag">'+brand+' / '+cats[c]+'</div><h1>'+n+'</h1><h3>'+usd(p)+'</h3><p>'+s+'</p>'+(v.length?'<label>'+(id===20?'Grind':id===21?'Heat':'Size')+'<select id="opt">'+v.map(x=>'<option>'+x+'</option>').join('')+'</select></label>':'')+'<button class="cta" id="add">Add to bag <span>+</span></button><button class="outline" data-like="'+i+'">'+(liked.has(i)?'Saved ♥':'Save ♡')+'</button><details open><summary>Selection notes</summary>'+signature+'</details><details><summary>Delivery &amp; collection</summary>'+(menu?'Choose dine in or takeaway.':food?'Collect in store or select local delivery for $5.':'Standard delivery is included. Express adds $15 per order.')+' This store uses simulated orders.</details></div></div><h2>Explore more</h2><div class="grid">'+cards(extra)+'</div>'
 $('#add').onclick=()=>add(i,$('#opt')?.selectedIndex||0)
}else if(page==='checkout')basket()
else if(page==='order'){order();if(online){deskHistory(stem,'shop',document.querySelector('footer'));const h=$('#summary h2');if(h)h.textContent='Checkout snapshot';$('#advance')?.remove()}}
else{
 $('#reset').onclick=reset;$('#search').oninput=draw;$('#sort').onchange=draw
 document.querySelectorAll('.cats button').forEach((b,i)=>b.onclick=()=>{group=i-1;saved=false;draw()})
 let rail=document.createElement('nav');rail.className='pickline';rail.setAttribute('aria-label','Quick picks')
 rail.innerHTML='<b>'+family[id][0]+'</b>'+[0,2,4,6].map(i=>'<button data-open="'+i+'">'+items[i][0]+' ↗</button>').join('');document.querySelector('.hero').after(rail)
 $('#art').innerHTML=pic(5);saved=location.hash==='#saved';draw();if(saved)$('#catalog').scrollIntoView()
}
$('#saved').onclick=()=>{if(!$('#grid')){location.href=path('home','#saved');return}let next=!saved;reset();saved=next;draw();$('#catalog').scrollIntoView()}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return
 if(b.hasAttribute('data-like')){let i=+b.dataset.like;liked.has(i)?liked.delete(i):liked.add(i);if($('#grid'))draw();else{if(!b.classList.contains('heart'))b.textContent=liked.has(i)?'Saved ♥':'Save ♡';b.setAttribute('aria-pressed',liked.has(i));counts()}}
 else if(b.hasAttribute('data-open'))location.href=path('item','?id='+b.dataset.open)
 else if(b.hasAttribute('data-add'))add(+b.dataset.add,0)})
$('#bag').onclick=()=>{if(page==='order')location.href=path('checkout');else basket()};counts()
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})

;
// Each storefront has a different shop window and set of featured items.
if(page==='home' && $('.hero')){
const [layout,cols,edit,cut,style,tracks]={
1:['a b b/c b b','1.15fr 1fr .54fr','Three seats for the table','0 45% 0 0','h1{font-weight:400}.window{border-top:1px solid;padding-top:16px}',3],
2:['b a c','1fr 1.2fr .58fr','The note library','50% 50% 0 0','.window{display:grid}.hero{margin-top:35px}.window a{display:flex;align-items:center;gap:9px}.window .pic{width:40%}',4],
3:['a a b/c c b','1fr 1fr 1.35fr','Colour studies','44px','.window a:nth-child(2){transform:translateY(-14px) rotate(6deg)}.window a:first-child{transform:rotate(-5deg)}.hero .pic{border-radius:50%}.hero{background:var(--p)}',3],
4:['a b/c c','1fr 1fr','Kiln shelf','48% 48% 0 0','.hero{border-bottom:1px solid}.hero .window{justify-content:space-evenly}.hero .window a{max-width:185px}.window .pic{border-radius:50%}',4],
5:['a a/c b',' .8fr 1.5fr','Starting line','0','.hero picture{clip-path:polygon(13% 0,100% 0,87% 100%,0 100%)}.hero h1{letter-spacing:-.08em}.hero>div{display:flex;gap:24px;align-items:center;flex-wrap:wrap}.window{flex-direction:column;align-items:stretch}.window a{width:100%}.window a{display:flex;align-items:center;gap:18px}.window .pic{width:38%}',3],
6:['c b a','.6fr 1.25fr 1fr','The gold edit','50%','.window{flex-direction:column;align-items:center}.window a{width:100%;max-width:130px;text-align:center}.window .pic{border-radius:50%}.hero h1{font-style:italic}.hero{background:transparent}',3],
7:['b b a/b b c','1fr .45fr 1.1fr','On the road','0','.hero{border:1px solid}.hero .window{font-family:monospace}.hero .tag{border:1px solid;padding:7px}.hero h1{font-family:Arial;font-weight:900}',4],
8:['c a a/b b b','1fr 1fr 1fr','The flower stand','130px 0 130px 0','.hero .window .pic{border-radius:50% 50% 0 0}.hero h1{font-style:italic}.hero picture{min-height:300px!important}.hero img{object-position:center 42%}',3],
9:['a b c','1fr 1fr .8fr','Listening rack','20px','.hero{background:var(--i);color:var(--p)}.window{flex-wrap:wrap}.window a{min-width:40%}.window .pic{border-radius:10px}.hero .cta{background:var(--p);color:var(--i)}',4],
19:['b a/c c','1fr 1.4fr','Morning board','0 0 56% 56%','.window{border-block:2px solid;padding:14px 0}.window a{display:flex;align-items:center;gap:12px}.window .pic{width:35%}.hero{text-align:center}',4],
20:['a c/b c','1.7fr .8fr','Brew counter','16px','.window{display:grid}.window a{display:flex;gap:12px;align-items:center;border-bottom:1px dotted;padding:8px}.window .pic{width:36%}.hero picture{min-height:270px!important}',3],
21:['c b/c a','1.05fr 1fr','Kitchen specials','50%','.hero h1{font:900 clamp(46px,6vw,112px)/.91 Arial;text-transform:uppercase}.window{display:grid}.window a{display:flex;align-items:center;gap:18px;border-bottom:2px solid}.window .pic{width:28%}.hero .pic{border-radius:50%}',2],
22:['b c/b a','1fr 1.15fr','From the garden','0 0 50% 0','.hero .window{padding-bottom:20px;border-bottom:1px solid}.hero .window a:nth-child(2){padding-top:26px}.hero h1{font-style:italic}',2],
23:['a a a/c b b','1fr .6fr 1fr','Build a flight','100px 0 0 100px','.hero{border:3px solid;border-radius:36px}.hero>div{text-align:center}.hero p{margin-inline:auto}.window{display:grid;grid-template-columns:1fr 1fr}.window .pic{border-radius:50%;border:2px solid}.window b{grid-column:1/-1}',4],
24:['b a/b c','1fr 1fr','Tasting sequence','0','.hero picture{outline:1px solid;outline-offset:9px}.window a{border:1px solid;padding:8px}.window b{writing-mode:vertical-lr}.hero .tag{letter-spacing:.34em}',3],
25:['b a a/b c c','1.3fr .6fr .7fr','The citrus cart','50% 0 50% 0','.window .pic{border-radius:50%}.hero .window{transform:rotate(-3deg)}.hero h1{font-style:italic;text-align:right}.hero{background:var(--p)}',4],
26:['c a/b b','1.2fr 1fr','In the crate','0','.hero picture{min-height:260px!important}.window a{border:1px dashed;padding:6px}.hero .tag{font-family:monospace}.hero{border-top:3px solid}',3],
27:['a b c','1fr 1.2fr .68fr','Honey flight','50% 50% 8px 8px','.window{flex-direction:column;align-items:stretch}.window a{width:100%}.window a{display:flex;align-items:center}.window .pic{width:55%;clip-path:polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)}.hero h1{font-weight:400}',3]
}[id]
const win=document.createElement('section');win.className='window';win.setAttribute('aria-label',edit)
let idx=0
function refresh(){
 win.innerHTML='<b>'+edit+'</b>'+Array.from({length:[9,23].includes(id)?4:3},(_,j)=>{let k=(idx+j)%items.length;return '<a href="'+path('item','?id='+k)+'">'+pic(k)+'<span>'+items[k][0]+'<br>'+usd(items[k][1])+'</span></a>'}).join('')+'<button type="button" aria-label="Next featured products">Next →</button>'
 win.querySelector('button').onclick=()=>{idx=(idx+([9,23].includes(id)?4:3))%items.length;refresh();win.querySelector('button').focus({preventScroll:true})}
}
refresh();$('.hero').append(win)
const sc=document.createElement('style')
sc.textContent=`
.window{grid-area:c;display:flex;align-items:center;gap:12px;min-width:0;font-size:13px;line-height:1.32;overflow-wrap:anywhere}.window a{flex:1;min-width:0}.window .pic{margin-bottom:8px}.window button{padding:9px;border:1px solid;border-radius:100px;font-size:12px}.window b{font:600 11px/1.5 system-ui;text-transform:uppercase;letter-spacing:.12em;max-width:11ch}
body[data-view=home] .hero{width:94%;padding:2.4vw;gap:2vw;align-items:center;margin:16px auto;color:var(--i);background:var(--faint);overflow:hidden}
body[data-view=home] .hero>div{grid-area:a;padding:1vw;min-width:0}
body[data-view=home] .hero picture{grid-area:b;position:relative;order:0;inset:auto;z-index:0;display:block;width:100%;height:100%;min-height:clamp(340px,34vw,600px);border-radius:${cut};overflow:hidden}
body[data-view=home] .hero picture:after{display:none}
body[data-view=home] .hero picture img{inset:0;width:100%;height:100%;border-radius:0}
body[data-view=home] .hero h1{font-size:clamp(38px,4.8vw,98px);line-height:1;overflow-wrap:normal;max-width:100%;hyphens:auto}
body[data-view=home] .hero .cta{color:var(--p);background:var(--i)}
@media(min-width:1060px){
 body[data-view=home] .hero{display:grid;grid-template-areas:${layout.split('/').map(r=>'"'+r+'"').join(' ')};grid-template-columns:${cols}}
 #grid{grid-template-columns:repeat(${tracks},minmax(0,1fr))}
 ${style.replace(/(^|})([^{}]+){/g,'$1body[data-view=home] $2{')}
}
@media(max-width:1059px){body[data-view=home] .hero{display:flex;flex-direction:column;padding:5%;gap:26px;align-items:stretch}.window{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.window b{grid-column:1/-1;max-width:none}.window button{grid-column:1/-1}.window a:nth-child(5){display:none}body[data-view=home] .hero picture{min-height:280px;max-height:425px;aspect-ratio:1.25}body[data-view=home] .hero h1{font-size:clamp(36px,9vw,72px)}}`
document.head.append(sc)
}


})()

;(()=>{
const sites={"01-Rillwood": ["Rillwood", "shop", ["Buying guide", "Compare", "Customer care"], ["01-Rillwood-guide.html", "01-Rillwood-compare.html", "01-Rillwood-care.html"]], "02-OrisVale": ["Oris Vale", "shop", ["Buying guide", "Compare", "Customer care"], ["02-OrisVale-guide.html", "02-OrisVale-compare.html", "02-OrisVale-care.html"]], "03-PurlParade": ["Purl Parade", "shop", ["Buying guide", "Compare", "Customer care"], ["03-PurlParade-guide.html", "03-PurlParade-compare.html", "03-PurlParade-care.html"]], "04-KilnNote": ["Kiln Note", "shop", ["Buying guide", "Compare", "Customer care"], ["04-KilnNote-guide.html", "04-KilnNote-compare.html", "04-KilnNote-care.html"]], "05-LapZero": ["Lap Zero", "shop", ["Buying guide", "Compare", "Customer care"], ["05-LapZero-guide.html", "05-LapZero-compare.html", "05-LapZero-care.html"]], "06-OroFold": ["Oro Fold", "shop", ["Buying guide", "Compare", "Customer care"], ["06-OroFold-guide.html", "06-OroFold-compare.html", "06-OroFold-care.html"]], "07-MileGoods": ["Mile Goods", "shop", ["Buying guide", "Compare", "Customer care"], ["07-MileGoods-guide.html", "07-MileGoods-compare.html", "07-MileGoods-care.html"]], "08-StemLetter": ["Stem Letter", "shop", ["Buying guide", "Compare", "Customer care"], ["08-StemLetter-guide.html", "08-StemLetter-compare.html", "08-StemLetter-care.html"]], "09-LowCurrent": ["Low Current", "shop", ["Buying guide", "Compare", "Customer care"], ["09-LowCurrent-guide.html", "09-LowCurrent-compare.html", "09-LowCurrent-care.html"]], "19-CrumbTide": ["Crumb Tide", "shop", ["Serving guide", "Compare", "Customer care"], ["19-CrumbTide-guide.html", "19-CrumbTide-compare.html", "19-CrumbTide-care.html"]], "20-DialNine": ["Dial Nine", "shop", ["Serving guide", "Compare", "Customer care"], ["20-DialNine-guide.html", "20-DialNine-compare.html", "20-DialNine-care.html"]], "21-NoodleHour": ["Noodle Hour", "shop", ["Serving guide", "Compare", "Customer care"], ["21-NoodleHour-guide.html", "21-NoodleHour-compare.html", "21-NoodleHour-care.html"]], "22-GardenIndex": ["Garden Index", "shop", ["Serving guide", "Compare", "Customer care"], ["22-GardenIndex-guide.html", "22-GardenIndex-compare.html", "22-GardenIndex-care.html"]], "23-ScoopsClub": ["Scoops Club", "shop", ["Serving guide", "Compare", "Customer care"], ["23-ScoopsClub-guide.html", "23-ScoopsClub-compare.html", "23-ScoopsClub-care.html"]], "24-CacaoLedger": ["Cacao Ledger", "shop", ["Serving guide", "Compare", "Customer care"], ["24-CacaoLedger-guide.html", "24-CacaoLedger-compare.html", "24-CacaoLedger-care.html"]], "25-LimonePost": ["Limone Post", "shop", ["Serving guide", "Compare", "Customer care"], ["25-LimonePost-guide.html", "25-LimonePost-compare.html", "25-LimonePost-care.html"]], "26-PatchTable": ["Patch Table", "shop", ["Serving guide", "Compare", "Customer care"], ["26-PatchTable-guide.html", "26-PatchTable-compare.html", "26-PatchTable-care.html"]], "27-GoldenField": ["Golden Field", "shop", ["Serving guide", "Compare", "Customer care"], ["27-GoldenField-guide.html", "27-GoldenField-compare.html", "27-GoldenField-care.html"]]}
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
