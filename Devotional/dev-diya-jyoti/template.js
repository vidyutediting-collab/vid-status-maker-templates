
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
return __vsmH("Devotional/dev-diya-jyoti/template.js",(function(){
const sk=(()=>{const r=rng(13);return Array.from({length:44},()=>({x:r()*W,sp:30+r()*60,ph:r()*H,s:1.2+r()*2.6,sw:r()*TAU}))})();
return function(ctx,t,S){
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0f0b3d');g.addColorStop(.6,'#3b1360');g.addColorStop(1,'#7a2a12');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const ax=W/2-175,ay=90,aw=350,ah=470;ctx.save();ctx.shadowColor='#ffcc66';ctx.shadowBlur=28;ctx.fillStyle='#ffd978';ctx.beginPath();ctx.moveTo(ax-10,ay+ah);ctx.lineTo(ax-10,ay+aw/2);ctx.arc(W/2,ay+aw/2,aw/2+10,Math.PI,0);ctx.lineTo(ax+aw+10,ay+ah);ctx.closePath();ctx.fill();ctx.restore();
  ctx.save();ctx.beginPath();ctx.moveTo(ax,ay+ah);ctx.lineTo(ax,ay+aw/2);ctx.arc(W/2,ay+aw/2,aw/2,Math.PI,0);ctx.lineTo(ax+aw,ay+ah);ctx.closePath();ctx.clip();slides(S.photos,t,4,.9).forEach(o=>{ctx.globalAlpha=o.a;cover(ctx,o.img,ax,ay,aw,ah,1.06+.1*Math.min(1,o.lt/4),0,-.2)});ctx.globalAlpha=1;ctx.restore();
  ctx.fillStyle='#ffd27a';sk.forEach(d=>{const y=H-((t*d.sp+d.ph)%(H+40));ctx.globalAlpha=.3+.4*Math.abs(Math.sin(t*3+d.sw));ctx.beginPath();ctx.arc(d.x+Math.sin(t+d.sw)*16,y,d.s,0,TAU);ctx.fill()});ctx.globalAlpha=1;
  for(let i=0;i<7;i++){const x=45+i*75,y=905;const fl=1+Math.sin(t*8+i*2.3)*.14;ctx.fillStyle='#7c2d12';ctx.beginPath();ctx.ellipse(x,y,32,12,0,0,Math.PI);ctx.fill();const fg=ctx.createRadialGradient(x,y-14,2,x,y-14,40);fg.addColorStop(0,'rgba(255,240,150,.95)');fg.addColorStop(1,'rgba(255,150,0,0)');ctx.fillStyle=fg;ctx.fillRect(x-42,y-58,84,84);ctx.fillStyle='#ffd24d';ctx.beginPath();ctx.ellipse(x,y-10,6*fl,16*fl,0,0,TAU);ctx.fill()}
  ctx.textAlign='center';ctx.textBaseline='middle';const f=fit(ctx,S.text.caption||'','italic 800 $px '+SERIF,470,2,64,28);ctx.font=`italic 800 ${f.size}px ${SERIF}`;
  f.lines.forEach((l,i)=>{const y=650+i*(f.size+4)+Math.sin(t*1.6)*5;const gg=ctx.createLinearGradient(0,y-30,0,y+30);gg.addColorStop(0,'#fff6c8');gg.addColorStop(1,'#ffb830');ctx.globalAlpha=easeOut(t/1);ctx.shadowColor='#ff9f1c';ctx.shadowBlur=20;ctx.fillStyle=gg;ctx.fillText(l,W/2,y)});
  ctx.shadowBlur=6;ctx.font=`600 26px ${SANS}`;ctx.fillStyle='#ffe9c0';ctx.fillText(S.text.name||'',W/2,780);ctx.globalAlpha=1;ctx.shadowBlur=0;
}
})(),"dev-diya-jyoti");
