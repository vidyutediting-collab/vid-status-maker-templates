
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
return __vsmH("Birthday/bday-star-night/template.js",(function(){
const sts=(()=>{const r=rng(2);return Array.from({length:80},()=>({x:r()*W,y:r()*H,s:1+r()*3,ph:r()*TAU,sp:1+r()*3}))})();
return function(ctx,t,S){
const __vsmBase=ctx.getTransform();const __vsmClip0=Object.getPrototypeOf(ctx).clip;
ctx.clip=function(){ctx.setTransform(__vsmBase);ctx.beginPath();ctx.rect(0,0,W,H);__vsmClip0.call(ctx);ctx.setTransform(__vsmBase)};
function cover(ctx,src,x,y,w,h,zoom=1,px=0,py=0){const [sw,sh]=srcSize(src);const sc=Math.max(W/sw,H/sh)*(zoom||1);const dw=sw*sc,dh=sh*sc;const dx=(W-dw)/2+(px||0)*(dw-W)/2,dy=(H-dh)/2+(py||0)*(dh-H)/2;ctx.setTransform(__vsmBase);ctx.drawImage(src,dx,dy,dw,dh);ctx.setTransform(__vsmBase)}
  const bg=ctx.createRadialGradient(W/2,380,20,W/2,380,800);bg.addColorStop(0,'#2a1b6e');bg.addColorStop(1,'#050514');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#fff';sts.forEach(s=>{ctx.save();ctx.globalAlpha=.2+.8*Math.abs(Math.sin(t*s.sp+s.ph));star(ctx,s.x,s.y,s.s*2.2,1);ctx.restore()});
  const cx=W/2,cy=380;ctx.save();ctx.translate(cx,cy);ctx.rotate(t*.25);ctx.shadowColor='#ffd23f';ctx.shadowBlur=30;ctx.fillStyle='#ffd23f';ctx.beginPath();for(let i=0;i<20;i++){const rad=i%2?200:265;const a=i/20*TAU;ctx.lineTo(Math.cos(a)*rad,Math.sin(a)*rad)}ctx.closePath();ctx.fill();ctx.restore();
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,190,0,TAU);ctx.clip();cover(ctx,S.photos[0],cx-190,cy-190,380,380,1.1+.05*Math.sin(t*.8),0,-.12);ctx.restore();ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.beginPath();ctx.arc(cx,cy,192,0,TAU);ctx.stroke();
  ctx.textAlign='center';ctx.textBaseline='middle';const f=fit(ctx,S.text.caption||'','italic 800 $px '+SERIF,480,3,56,26);ctx.font=`italic 800 ${f.size}px ${SERIF}`;const pulse=1+.03*Math.sin(t*3);ctx.save();ctx.translate(W/2,750);ctx.scale(pulse,pulse);
  f.lines.forEach((l,i)=>{const y=i*(f.size+6)-(f.lines.length-1)*(f.size+6)/2;ctx.globalAlpha=easeOut((t-.2-i*.3)/.9);const gg=ctx.createLinearGradient(0,y-30,0,y+30);gg.addColorStop(0,'#fff');gg.addColorStop(1,'#ffd23f');ctx.shadowColor='#ffd23f';ctx.shadowBlur=22;ctx.fillStyle=gg;ctx.fillText(l,0,y)});ctx.restore();ctx.globalAlpha=1;
  ctx.font=`700 34px ${SANS}`;ctx.fillStyle='#ffe9a8';ctx.fillText('★ '+(S.text.name||'')+' ★',W/2,885+Math.sin(t*2)*4);ctx.shadowBlur=0;
}
})(),"bday-star-night");
