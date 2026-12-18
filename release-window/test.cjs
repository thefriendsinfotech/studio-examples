const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const source=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('const labels=')[0]
const compute=vm.runInNewContext(source+';compute')
assert.equal(compute([120, 48, 22, 30]).value,'20 min')
assert.equal(compute([20, 48, 22, 30]).value,'80 min')
for(const v of [-1,0,0.5,Infinity,10001,NaN])assert.equal(compute([1,v,1,1]),null)
console.log('8 checks passed')
