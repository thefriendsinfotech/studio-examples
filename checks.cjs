const fs=require('fs'),vm=require('vm'),assert=require('assert')
for(const row of [{"id": "rillwood", "name": "Rillwood", "cat": "Shop", "sector": "Furniture", "title": "A seat for slow dinners", "mode": "cart", "expected": "$320.00"}, {"id": "pine-latitude", "name": "Pine Latitude", "cat": "Travel", "sector": "Mountain cabins", "title": "Wake among the pines", "mode": "trip", "expected": "$290.00"}]){
 const path=''+row.id+'/',html=fs.readFileSync(path+'index.html','utf8'),js=fs.readFileSync(path+'app.js','utf8')
 let nodes={},make=()=>({value:0,validity:{valid:true},checkValidity(){return true},focus(){},scrollIntoView(){},click(){},replaceChildren(){},append(){},setAttribute(){}})
 let input=[...html.matchAll(/<input [^>]+>/g)].map(([t])=>({...make(),value:t.match(/value="(\d+)"/)?.[1],get valueAsNumber(){return Number(this.value)}})),btn=[make(),make(),make()]
 nodes['#date']=input[0]
 const doc={querySelector:k=>(k==='#choice'&&!html.includes('id="choice"'))?null:nodes[k]??=make(),querySelectorAll:k=>k==='input'?input:k==='[data-focus]'?[make(),make(),make()]:btn,createElement:make}
 vm.runInNewContext(js,{document:doc,URLSearchParams,location:{search:''},Date,Blob,URL,setTimeout:f=>f()})
 const total=()=>nodes['#total'].textContent
 assert(total()&&!total().includes('NaN')&&total()!='Check entries')
 if(row.mode==='tool')assert.equal(total().replace(/\s+/g,' '),row.expected.replace(/\s+/g,' '))
 if(row.mode==='trip'||row.mode==='cart')assert.equal(total(),row.expected)
 const before=total()
 btn[2].onclick()
 if(row.mode!=='tool')assert.notEqual(total(),before)
 else{input[0].value=Number(input[0].value)+100;nodes.form.oninput();assert(!total().includes('NaN'))}
 nodes['#save'].onclick()
 if(row.mode!=='visit'){input[0].validity.valid=false;nodes.form.oninput();assert.equal(total(),'Check entries')}
}
console.log('2 interaction logic checks passed')

{
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
for (const [name, scenario, expected] of [
  ['Adfolio', "totals(rows.filter(r=>r[1]==='Search'))[2][1]", '3.48×']
]) {
  const source = fs.readFileSync('adfolio/app.js','utf8').split('function paint()')[0];
  const result = vm.runInNewContext(source+'\n'+scenario,{document:{getElementById:()=>({})}});
  assert.deepEqual(JSON.parse(JSON.stringify(result)),expected);
  console.log(name,'OK');
}
}