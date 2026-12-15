// Lightweight offline smoke tests. No external calls or installed packages.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
function start(path){
 const nodes={}
 function create(){return {textContent:'',value:'',selectedOptions:[{text:'London'}],children:[],add(){},setAttribute(){},focus(){},append(b){this.children.push(b)},replaceChildren(){this.children=[]},checkValidity:()=>true}}
 const get=id=>nodes[id]??=create()
 const src=fs.readFileSync(path,'utf8')
 for(const [,id,val] of src.matchAll(/<input[^>]*id=(\w+)[^>]*value="([^"]*)"/g))get(id).value=val
 get('clock').valueAsNumber=18.5*3600000
 get('zone').value='Europe/London'
 get('duration').value=30
 const ctx=vm.createContext({document:{getElementById:get,querySelector:create,createElement:create},Option:function(){},Date,URL,Intl,setTimeout})
 vm.runInContext(src.split('<script>')[1].split('</script>')[0],ctx)
 return {get,update:()=>vm.runInContext('update()',ctx),ctx}
}
const a=start('overlap/index.html')
a.get('day').value='2026-12-15';a.update();assert.equal(a.get('there').textContent,'13:00')
a.get('day').value='2026-06-15';a.update();assert.equal(a.get('there').textContent,'14:00')
a.get('zone').value='America/New_York';a.get('clock').valueAsNumber=0;a.update()
assert.match(a.get('thereDate').textContent,/14 Jun/)
assert.equal(a.get('strip').children.length,24)
a.get('day').value='';a.update();assert(a.get('copy').disabled)
const b=start('tagbench/index.html')
b.get('dest').value='https://example.org/?keep=ok&UTM_SOURCE=old#now';b.update()
let u=new URL(b.get('result').value)
assert.equal(u.hash,'#now')
assert.equal(u.searchParams.get('keep'),'ok')
assert.equal(u.searchParams.get('utm_campaign'),'studio-launch')
assert(!u.searchParams.has('UTM_SOURCE'))
for(const dest of ['javascript:alert(1)','https://name@example.org','bad url']){
 b.get('dest').value=dest;b.update();assert(b.get('copy').disabled)
}
console.log('12 tool checks passed')
