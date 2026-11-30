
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
return __vsmH("Good Morning/gm-taazi-subah/template.js",(function(){
const bo=(()=>{const r=rng(14);return Array.from({length:20},()=>({x:r()*W,y:r()*H,s:20+r()*60,sp:10+r()*25,ph:r()*TAU,c:['255,255,255','255,240,160','190,255,220'][(r()*3)|0]}))})();
return function(ctx,t,S){
  ctx.fillStyle='#0f766e';ctx.fillRect(0,0,W,H);
  slides(S.photos,t,4,1).forEach(o=>{ctx.save();ctx.globalAlpha=o.a;cover(ctx,o.img,0,0,W,H,1.06+.1*Math.min(1,o.lt/4),Math.sin(o.lt*.4)*.4,0);ctx.restore()});
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(250,204,21,.28)');g.addColorStop(.5,'rgba(20,184,166,.1)');g.addColorStop(1,'rgba(6,78,59,.85)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const lk=ctx.createRadialGradient(W*.9,0,10,W*.9,0,650);lk.addColorStop(0,`rgba(255,244,180,${.7+.1*Math.sin(t*1.5)})`);lk.addColorStop(1,'rgba(255,244,180,0)');ctx.fillStyle=lk;ctx.fillRect(0,0,W,H);
  bo.forEach(b=>{const y=((b.y-t*b.sp)%H+H)%H;ctx.fillStyle=`rgba(${b.c},${.1+.08*Math.sin(t+b.ph)})`;ctx.beginPath();ctx.arc(b.x+Math.sin(t*.4+b.ph)*20,y,b.s,0,TAU);ctx.fill()});
  ctx.textAlign='left';ctx.textBaseline='middle';const f=fit(ctx,(S.text.caption||'').toUpperCase(),'900 $px '+SANS,470,3,86,32);ctx.font=`900 ${f.size}px ${SANS}`;
  f.lines.forEach((l,i)=>{const a=easeOut((t-i*.25)/.8);ctx.save();ctx.globalAlpha=a;ctx.translate(35-(1-a)*260,650+i*(f.size+4));ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,60,50,.8)';ctx.shadowBlur=18;ctx.fillText(l,0,0);ctx.restore()});
  const a2=easeOut((t-.9)/.8);ctx.globalAlpha=a2;ctx.fillStyle='#fde047';ctx.fillRect(35,650+f.lines.length*(f.size+4)-10,120*a2,6);ctx.font=`600 32px ${SANS}`;ctx.fillStyle='#fef9c3';ctx.fillText(S.text.name||'',35,650+f.lines.length*(f.size+4)+40);ctx.globalAlpha=1;
}
})(),"gm-taazi-subah");
