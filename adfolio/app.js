const config={"name": "Adfolio", "kind": 2, "groups": ["Search", "Social", "Video"], "fields": ["Campaign", "Channel", "Spend ($)", "Sales ($)"], "add": "Add campaign", "seed": [["Blue runner", "Search", 55000, 198000], ["Lake cabins", "Social", 32000, 112000], ["Berry drop", "Video", 21000, 51000], ["Studio sound", "Search", 12000, 35000]]};
const $=id=>document.getElementById(id), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const usd=x=>'$'+(x/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})
const groups=config.groups,key='fi-studio-'+config.name, kind=config.kind, form=$('editor')
let rows=config.seed.map(x=>[...x]),edit=-1, filter='',undo=null
try{const last=localStorage.getItem(key);if(last)rows=JSON.parse(last)}catch{}
function store(){try{localStorage.setItem(key,JSON.stringify(rows));$('sync').textContent='Saved on this browser'}catch{$('sync').textContent='Session only • Export before leaving'}}
function settle(data){
 const paid=groups.map(g=>data.reduce((s,r)=>s+(r[1]===g?r[2]:0),0)),sum=paid.reduce((a,b)=>a+b,0)
 const diff=paid.map((p,i)=>p-Math.floor(sum/3)-(i<sum%3?1:0)),moves=[]
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(diff[i]<0&&diff[j]>0){let v=Math.min(-diff[i],diff[j]);moves.push([groups[i],groups[j],v]);diff[i]+=v;diff[j]-=v}
 return {paid,sum,moves}
}
function totals(data){
 if(kind===0)return groups.map(g=>[g,data.filter(x=>x[1]===g).length])
 if(kind===1){let {sum,moves}=settle(data);return [['Trip total',usd(sum)],['Average share',usd(Math.round(sum/3))],['Transfers',moves.length]]}
 let cost=data.reduce((v,x)=>v+x[2],0),sales=data.reduce((v,x)=>v+x[3],0)
 return [['Spend',usd(cost)],['Sales',usd(sales)],['ROAS',cost?(sales/cost).toFixed(2)+'×':'—']]
}
function paint(){
 const items=rows.map((r,i)=>[r,i]).filter(([r])=>(!filter||r[1]===filter)&&r[0].toLowerCase().includes($('search').value.trim().toLowerCase()))
 const shown=items.map(([r])=>r),data=kind===1?rows:shown
 $('metrics').innerHTML=totals(data).map(([label,n])=>'<div>'+label+'<strong>'+n+'</strong></div>').join('')
 let bars=groups.map(g=>data.reduce((s,r)=>s+(r[1]===g?(kind?r[2]:1):0),0))
 let denom=Math.max(1,...bars)
 $('chart').innerHTML=bars.map((v,i)=>'<div class="bar"><b>'+groups[i]+'</b><i><span style="width:'+100*v/denom+'%"></span></i><b>'+(kind?usd(v):v)+'</b></div>').join('')
 if(kind===1){let moves=settle(rows).moves;$('transfers').innerHTML='<h3>Settle the whole trip</h3>'+(moves.map(([a,b,v])=>'<p>'+a+' pays '+b+' <strong>'+usd(v)+'</strong></p>').join('')||'All settled')+'<p class="muted">Shared equally by three. Spare cents go to the first travellers in order. Filters affect the ledger only.</p>'}
 const card=([r,i])=>'<article><small>'+esc(r[1])+'</small><h3>'+esc(r[0])+'</h3><p>'+(kind===0?esc(r[2]):kind===1?usd(r[2]):usd(r[2])+' → '+usd(r[3])+' · '+(r[3]/r[2]).toFixed(2)+'×')+'</p><div>'+(kind===0&&r[1]!==groups[2]?'<button data-move="'+i+'">Advance →</button>':'')+'<button data-edit="'+i+'">Edit</button><button data-remove="'+i+'">Remove</button></div></article>'
 $('records').innerHTML=(kind===0?groups.filter(g=>!filter||filter===g).map(g=>'<section><h3>'+g+'</h3>'+ (items.filter(([r])=>r[1]===g).map(card).join('')||'<p>No tasks here</p>')+'</section>').join(''):items.map(card).join(''))||'<p>No matches</p>'
 $('undo').disabled=!undo
}
function commit(fn){undo=JSON.stringify(rows);fn();form.reset();edit=-1;$('submit').textContent=config.add;store();paint()}
$('records').onclick=e=>{
 let x=e.target.dataset
 if(x.edit!==undefined){edit=Number(x.edit);rows[edit].forEach((v,i)=>$('f'+i).value=kind&&i>1?(v/100).toFixed(2):v);$('submit').textContent='Save changes';$('f0').focus()}
 if(x.move!==undefined)commit(()=>{let r=rows[x.move];r[1]=groups[groups.indexOf(r[1])+1]})
 if(x.remove!==undefined)commit(()=>rows.splice(Number(x.remove),1))
}
form.onsubmit=e=>{e.preventDefault();let r=config.fields.map((_,i)=>kind&&i>1?Math.round(Number($('f'+i).value)*100):$('f'+i).value.trim())
 if(r.some(x=>x===''))return
 filter=$('filter').value=$('search').value=''
 commit(()=>{if(edit===-1)rows.unshift(r);else rows[edit]=r})
}
$('cancel').onclick=()=>{edit=-1;form.reset();$('submit').textContent=config.add}
$('undo').onclick=()=>{if(undo){rows=JSON.parse(undo);undo=null;$('cancel').click();store();paint()}}
$('filter').onchange=e=>{filter=e.target.value;paint()}
$('search').oninput=paint
$('export').onclick=()=>{let url=URL.createObjectURL(new Blob([JSON.stringify({fields:config.fields,records:rows.map(r=>r.map((x,i)=>kind&&i>1?x/100:x))},null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=config.name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$('print').onclick=()=>window.print()
paint()
