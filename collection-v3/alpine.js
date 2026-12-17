(()=>{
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
 $('content').innerHTML='<div class="two">'+pic(state.i)+'<div><small>DEMO ONLY / SAMPLE DATES SAVED ON THE SERVER</small><h1>'+c[0]+'</h1>'+(valid?'<p>'+state.arrival+' → '+state.departure+'<br>'+state.guests+' guests · '+state.nights+' nights × $'+c[3]+'</p>'+state.extras.map(i=>'<p>'+extras[i][0]+' · $'+extras[i][1]+'</p>').join('')+'<hr><h3>Total $'+state.total+'</h3><button class="primary" id="finish">Confirm sample stay →</button><p id="done" role="status"></p>':'')+'<a href="'+link('plan')+'">Edit dates & extras</a></div></div>'
 if(valid)$('finish').onclick=async()=>{let b=$('finish');b.disabled=true;try{if(location.hostname!=='thefriendsinfotech.com'){b.textContent='Local preview only';return}let res=await fetch('/order-desk.php',{method:'POST',headers:{'Content-Type':'application/json','X-Studio':'demo'},body:JSON.stringify({...state,shop:'10-PineLatitude'})});if(!res.ok)throw Error(res.status===409?'Dates already held. Choose other dates.':'Check your dates or try again.');let data=await res.json();$('done').textContent='Test booking '+data.ref+' · $'+data.total+' · No real reservation.'}catch(e){$('done').textContent=e.message;b.disabled=false;return}b.disabled=false;$('finish').textContent='Print itinerary';$('finish').onclick=()=>window.print()}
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
