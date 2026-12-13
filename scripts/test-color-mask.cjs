const assert=require('node:assert/strict');const mask=require('../assets/color-mask.js');
const pix=Uint8ClampedArray.from(Array.from({length:25},(_,i)=>i===12?[255,255,255,255]:[6,8,10,255]).flat());
let a=mask(pix,5,5,'edge',[0,0,0],10);assert.equal(a[12],255);assert.equal(a[0],0);
a=mask(pix,5,5,'color',[255,255,255],0);assert.equal(a[12],0);assert.equal(a[0],255);
a=mask(pix,5,5,'manual',[0,0,0],0);assert.ok(a.every(x=>x===255));
assert.throws(()=>mask(new Uint8ClampedArray(4),2,2,'edge',[0,0,0],10));console.log('Traditional mask tests passed');