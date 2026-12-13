"use strict";
(function(root){
function mask(data,w,h,mode,key,t){
 if(!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||w*h>4194304||data.length!==4*w*h)throw Error("Invalid mask dimensions");
 const n=w*h,alpha=new Uint8ClampedArray(n);alpha.fill(255);
 if(mode==="manual")return alpha;
 if(!["edge","color"].includes(mode)||!Number.isFinite(t)||t<0||t>255)throw Error("Invalid color settings");
 const similar=(p,c)=>{const i=p*4;return (data[i]-c[0])**2+(data[i+1]-c[1])**2+(data[i+2]-c[2])**2<=3*t*t||data[i+3]===0};
 if(mode==="color"){for(let p=0;p<n;p++)if(similar(p,key))alpha[p]=0;return alpha;}
 const seen=new Uint8Array(n),q=new Int32Array(n);
 for(const seed of new Set([0,w-1,(h-1)*w,n-1])){
 const k=seed*4,c=[data[k],data[k+1],data[k+2]];seen.fill(0);let a=0,b=0;
 const add=p=>{if(!seen[p]&&similar(p,c)){seen[p]=1;q[b++]=p;alpha[p]=0;}};
 add(seed);while(a<b){const p=q[a++],x=p%w;if(x>0)add(p-1);if(x<w-1)add(p+1);if(p>=w)add(p-w);if(p<n-w)add(p+w);}
 }return alpha;
}
if(typeof module!=="undefined"&&module.exports)module.exports=mask;else root.PixelFireColorMask=mask;
})(globalThis);
