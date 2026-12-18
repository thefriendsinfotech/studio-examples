const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const source=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('const labels=')[0]
const compute=vm.runInNewContext(source+';compute')
assert.equal(compute([48, 3, 4, 12]).value,'7.2 min')
assert.equal(compute([1, 1, 2, 6]).value,'0.1 min')
for(const v of [-1,0,0.5,Infinity,10001,NaN])assert.equal(compute([1,v,1,1]),null)
console.log('8 checks passed')
