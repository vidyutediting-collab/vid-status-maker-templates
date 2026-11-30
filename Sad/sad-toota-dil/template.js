
const __vsmH=window.__vsmW||(window.__vsmW=function(k,d,tid){
if(typeof VSM_LOAD_SAMPLES!=='undefined'||typeof d!=='function')return d;
var st=window.__vsmS;
if(!st){
st=window.__vsmS={ok:false,n:0,im:[],pend:[],phs:[],ph:new WeakMap(),fp:null};
st.isPh=function(p){
if(!p||!p.getContext||p.width!==600||p.height!==800)return false;
if(st.ph.has(p))return st.ph.get(p);
var f=function(c){var x=c.getContext('2d'),a=[];for(var q=0;q<40;q++){a.push(x.getImageData(10+(q%8)*73,10+Math.floor(q/8)*150,1,1).data.join(','))}return a.join('|')};
if(!st.fp&&typeof VSM_PLACEHOLDER==='function'){st.fp=[0,1,2,3,4].map(function(i){return f(VSM_PLACEHOLDER(i))})}
var r=!!st.fp&&st.fp.indexOf(f(p))>=0;st.ph.set(p,r);if(r)st.phs.push(p);return r;
};
st.pick=function(k,i,tid){
var CR={Love:[0,12],Anniversary:[0,12],Sad:[12,9],Attitude:[21,14],Lyrical:[21,14],Quotes:[21,14],Friendship:[35,4],Birthday:[35,4],Festival:[39,13],Devotional:[52,38],'Good Morning':[52,38]};
var r=CR[k.split('/')[0]]||[0,90];
var ts=String(tid==null?'':tid);var nm=/\d+/.exec(ts);var ord=0;
if(nm){ord=parseInt(nm[0],10)}else{for(var j=0;j<ts.length;j++)ord=(ord*31+ts.charCodeAt(j))%100003}
var n=r[1];var base=r[0]+((ord+i)%n);
for(var q=0;q<n;q++){var c=st.im[r[0]+((base-r[0]+q)%n)];if(c)return c}
return null;
};
st.map=function(k,S,tid){var N=Object.assign({},S);N.photos=S.photos.map(function(p,i){return st.isPh(p)?(st.pick(k,i,tid)||p):p});return N};
var cov=function(c,im){var x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);var s=Math.max(c.width/im.width,c.height/im.height);x.drawImage(im,(c.width-im.width*s)/2,(c.height-im.height*s)/2,im.width*s,im.height*s)};
var fin=function(){
st.n++;if(st.n<90)return;
var ok=st.im.filter(Boolean);if(!ok.length)return;
try{
st.pend.forEach(function(e){e.S.photos.forEach(function(p){st.isPh(p)})});
st.phs.forEach(function(c,i){cov(c,ok[i%ok.length])});
st.pend.forEach(function(e){try{var c=e.c;c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,c.canvas.width,c.canvas.height);c.setTransform(e.m);e.d(c,e.t,st.map(e.k,e.S,e.id));c.restore()}catch(x){console.log('vsmR',String(x&&x.message))}});
st.pend.forEach(function(e){try{var cv=e.id&&document.querySelector('.card[data-id="'+e.id+'"] canvas');if(cv)cv.getContext('2d').drawImage(e.c.canvas,0,0,cv.width,cv.height)}catch(x){console.log('vsmC',String(x&&x.message))}});
st.pend=[];st.ok=true;
}catch(e){console.log('vsmF',String(e&&e.message))}
};
for(var i=0;i<90;i++)(function(i){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);st.im[i]=c;fin()};im.onerror=fin;im.src='/remote/samples/s'+(i<9?'0':'')+(i+1)+'.jpg'})(i);
}
return function(c,t,S){
st.calls=(st.calls||0)+1;if(S&&S.photos&&st.ok)st.okc=(st.okc||0)+1;
if(!S||!S.photos)return d(c,t,S);
if(!st.ok){if(c.canvas&&c.canvas.width===270)st.pend.push({c:c,m:c.getTransform(),t:t,d:d,k:k,S:S,id:tid});return d(c,t,S)}
return d(c,t,st.map(k,S,tid));
};
});
return __vsmH("Sad/sad-toota-dil/template.js",(function(){
const tr=(()=>{const r=rng(44);return Array.from({length:22},()=>({x:r()*W,sp:120+r()*220,ph:r()*H,s:3+r()*4}))})();
return function(ctx,t,S){
const __vsmBase=ctx.getTransform();const __vsmClip0=Object.getPrototypeOf(ctx).clip;
ctx.clip=function(){ctx.setTransform(__vsmBase);ctx.beginPath();ctx.rect(0,0,W,H);__vsmClip0.call(ctx);ctx.setTransform(__vsmBase)};
function cover(ctx,src,x,y,w,h,zoom=1,px=0,py=0){const [sw,sh]=srcSize(src);const sc=Math.max(W/sw,H/sh)*(zoom||1);const dw=sw*sc,dh=sh*sc;const dx=(W-dw)/2+(px||0)*(dw-W)/2,dy=(H-dh)/2+(py||0)*(dh-H)/2;ctx.setTransform(__vsmBase);ctx.drawImage(src,dx,dy,dw,dh);ctx.setTransform(__vsmBase)}
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0e0a1f');g.addColorStop(1,'#2a0d1c');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(140,180,255,.5)';tr.forEach(d=>{const y=((t*d.sp+d.ph)%(H+40))-20;ctx.beginPath();ctx.ellipse(d.x,y,d.s*.6,d.s*1.4,0,0,TAU);ctx.fill()});
  const cx=W/2,cy=370,s=14,gap=easeOut(t/2)*16+Math.sin(t*2)*2;
  [-1,1].forEach(side=>{ctx.save();ctx.translate(side*gap,side*Math.sin(t*1.3)*4);ctx.rotate(side*(.03+easeOut(t/2)*.05));heartPath(ctx,cx,cy,s);ctx.clip();ctx.beginPath();ctx.rect(side<0?0:cx,0,side<0?cx:W-cx,H);ctx.clip();
    cover(ctx,S.photos[0],cx-260,cy-240,520,480,1.05,0,0);ctx.fillStyle='rgba(20,0,40,.35)';ctx.fillRect(0,0,W,H);ctx.restore()});
  ctx.save();ctx.strokeStyle='#ff6b8b';ctx.lineWidth=4;ctx.shadowColor='#ff3d6e';ctx.shadowBlur=16;[-1,1].forEach(side=>{ctx.save();ctx.translate(side*gap,side*Math.sin(t*1.3)*4);ctx.rotate(side*(.03+easeOut(t/2)*.05));heartPath(ctx,cx,cy,s);ctx.stroke();ctx.restore()});ctx.restore();
  ctx.textAlign='center';ctx.textBaseline='middle';const f=fit(ctx,S.text.caption||'','italic 700 $px '+SERIF,460,2,52,26);ctx.font=`italic 700 ${f.size}px ${SERIF}`;ctx.fillStyle='#ffd6df';ctx.shadowColor='#ff3d6e';ctx.shadowBlur=14;
  f.lines.forEach((l,i)=>{ctx.globalAlpha=easeOut((t-.8)/1.2);ctx.fillText(l,W/2,740+i*(f.size+6))});ctx.globalAlpha=1;ctx.font=`600 28px ${SANS}`;ctx.fillStyle='#b8a4c9';ctx.shadowBlur=0;ctx.fillText(S.text.name||'',W/2,870);
}
})(),"sad-toota-dil");
