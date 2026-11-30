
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
return __vsmH("Lyrical/lyr-shabd-dhamaka/template.js",(function(){
const pal=[['#ff0a54','#fff'],['#ffd60a','#14213d'],['#00b4d8','#fff'],['#7209b7','#ffe14d'],['#06d6a0','#073b4c']];
return function(ctx,t,S){
  const words=(S.text.caption||'').split(/\s+/).filter(Boolean);const n=words.length||1;const D=.65;const k=Math.floor(t/D),lt=t-k*D,i=k%n;const p=pal[k%pal.length];
  ctx.fillStyle=p[0];ctx.fillRect(0,0,W,H);
  ctx.save();ctx.globalAlpha=.22;cover(ctx,S.photos[0],0,0,W,H,1.1+.05*Math.sin(t),0,0);ctx.restore();
  ctx.fillStyle='rgba(255,255,255,.12)';for(let j=0;j<8;j++){const a=j/8*TAU+t*.6;ctx.beginPath();ctx.moveTo(W/2,H/2);ctx.arc(W/2,H/2,900,a,a+.2);ctx.closePath();ctx.fill()}
  ctx.textAlign='center';ctx.textBaseline='middle';const w=(words[i]||'').toUpperCase();const f=fit(ctx,w,'900 $px '+SANS,W-70,1,170,40);const sc=easeOutBack(lt/.22);
  ctx.save();ctx.translate(W/2,H/2-20);ctx.rotate(((k%3)-1)*.06);ctx.scale(sc,sc);ctx.font=`900 ${f.size}px ${SANS}`;ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillText(w,6,8);ctx.fillStyle=p[1];ctx.fillText(w,0,0);ctx.restore();
  ctx.font=`700 28px ${SANS}`;ctx.fillStyle=p[1];ctx.globalAlpha=.85;for(let j=1;j<=3;j++){const pw=words[(i-j+n*3)%n];if(n>1&&pw)ctx.fillText(pw,W/2,H/2-150-j*44)}ctx.globalAlpha=1;
  ctx.font=`800 28px ${SANS}`;ctx.fillStyle=p[1];ctx.fillText('♪ '+(S.text.name||'')+' ♪',W/2,H-70);
  ctx.fillStyle=p[1];ctx.fillRect(0,H-14,W*((t%(D*n))/(D*n)),8);
}
})(),"lyr-shabd-dhamaka");
