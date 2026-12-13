(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.PhaseLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
const ROOT3=Math.sqrt(3);
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function star(vl,r){
  const V=num(vl,'الجهد بين الخطين'),R=num(r,'مقاومة الطور');
  if(V<=0)throw Error('الجهد بين الخطين يجب أن يكون أكبر من صفر.');
  if(R<=0)throw Error('مقاومة الطور يجب أن تكون أكبر من صفر.');
  const vPh=V/ROOT3,iPh=vPh/R,pPh=vPh*iPh;
  return {vPh,iPh,iL:iPh,pPh,pTotal:3*pPh};
}
function delta(vl,r){
  const V=num(vl,'الجهد بين الخطين'),R=num(r,'مقاومة الطور');
  if(V<=0)throw Error('الجهد بين الخطين يجب أن يكون أكبر من صفر.');
  if(R<=0)throw Error('مقاومة الطور يجب أن تكون أكبر من صفر.');
  const iPh=V/R,iL=ROOT3*iPh,pPh=V*iPh,pTotal=3*pPh;
  const starTotal=3*Math.pow(V/ROOT3,2)/R;
  return {vPh:V,iPh,iL,pPh,pTotal,starTotal,ratio:pTotal/starTotal};
}
function power(vl,il,pf){
  const V=num(vl,'الجهد بين الخطين'),I=num(il,'تيار الخط'),P=num(pf,'معامل القدرة');
  if(V<=0)throw Error('الجهد بين الخطين يجب أن يكون أكبر من صفر.');
  if(I<=0)throw Error('تيار الخط يجب أن يكون أكبر من صفر.');
  if(P<=0||P>1)throw Error('معامل القدرة يكون أكبر من صفر وحتى واحد.');
  const s=ROOT3*V*I,p=s*P,q=s*Math.sqrt(1-P*P);
  return {s,p,q,pkw:p/1000,skva:s/1000,qkvar:q/1000};
}
return {star,delta,power,fmt,ROOT3};
}));