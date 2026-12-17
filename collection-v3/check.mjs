import {readFileSync} from 'node:fs'
async function test(source){
let pass=0
for(let n=1;n<=50;n++){
 let store=[1,2,3,4,5,6,7,8,9,19,20,21,22,23,24,25,26,27].includes(n)
 for(let view of (store?['home','checkout']:['home'])){
 let nodes={},calls=0,el=k=>nodes[k]??={value:'',min:1,max:100,style:{},dataset:{view,page:view},setAttribute(){},classList:{toggle(){}},after(){},append(){},before(){},insertAdjacentHTML(){},replaceChildren(){}}
 let document={body:el('body'),head:el('head'),addEventListener(){},createElement:el,getElementById:el,querySelector:el,querySelectorAll:()=>[el('1'),el('2'),el('3')]},sessionStorage={getItem:k=>k.startsWith('studio.')?JSON.stringify({bag:[['0-0',{i:0,q:1,v:0}]]}):null,setItem(){}}
 let location={hostname:'thefriendsinfotech.com',hash:''}
 let items=Array.from({length:25},(_,i)=>['Item '+i,30,'spec',0])
 let env={document,sessionStorage,window:{addEventListener(){}},location,shopConfig:{id:n,items,cats:['test'],offset:0,stem:'test'},items,mode:n>=37?'tool':'trip',valid:()=>true,code:String(n),$:el,fetch:async(url,opt)=>{calls++;if(url!='/order-desk.php')throw Error('wrong endpoint');return {ok:true,json:async()=>({total:30,ref:'sample'})}}}
 new Function(...Object.keys(env),source[store?'market':n===10?'alpine':'compare'])(...Object.values(env))
 if(view==='checkout'){
 await el('#next').onclick({currentTarget:el('next')})
 if(!location.href?.endsWith('-order.html')||calls!==Number([1,2,3,5,6,9,20,22,23].includes(n)))throw Error('Checkout '+n)
 }else if(store&&!el('#grid').innerHTML.includes('Item 24'))throw Error('item grid')
 else if(!store&&n!==10&&typeof el('capture').onclick!=='function')throw Error('shortlist')
 pass++
 }
}
return pass
}
const scripts = Object.fromEntries(['market','alpine','compare'].map(key=>[key,readFileSync(new URL('./'+key+'.js',import.meta.url),'utf8')]))
console.log(await test(scripts),'mock UI checks passed')
