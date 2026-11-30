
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
return __vsmH("Good Morning/gm-chai/template.js",(function(){
return function(ctx,t,S){
const __vsmBase=ctx.getTransform();const __vsmClip0=Object.getPrototypeOf(ctx).clip;
ctx.clip=function(){ctx.setTransform(__vsmBase);ctx.beginPath();ctx.rect(0,0,W,H);__vsmClip0.call(ctx);ctx.setTransform(__vsmBase)};
function cover(ctx,src,x,y,w,h,zoom=1,px=0,py=0){const [sw,sh]=srcSize(src);const sc=Math.max(W/sw,H/sh)*(zoom||1);const dw=sw*sc,dh=sh*sc;const dx=(W-dw)/2+(px||0)*(dw-W)/2,dy=(H-dh)/2+(py||0)*(dh-H)/2;ctx.setTransform(__vsmBase);ctx.drawImage(src,dx,dy,dw,dh);ctx.setTransform(__vsmBase)}
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#fff1d6');g.addColorStop(1,'#e0a96d');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.save();ctx.shadowColor='rgba(90,40,10,.4)';ctx.shadowBlur=24;ctx.fillStyle='#fff';rr(ctx,70,70,400,330,24);ctx.fill();ctx.shadowBlur=0;rr(ctx,84,84,372,302,16);ctx.clip();cover(ctx,S.photos[0],84,84,372,302,1.06+.06*Math.min(1,t/6),Math.sin(t*.5)*.3,0);ctx.restore();
  const cx=W/2,cy=560;for(let i=0;i<3;i++){ctx.save();ctx.strokeStyle='rgba(120,70,30,.45)';ctx.lineWidth=7;ctx.lineCap='round';ctx.globalAlpha=.5+.4*Math.sin(t*1.5+i*2);ctx.beginPath();for(let y=0;y<=110;y+=6){const x=cx-40+i*40+Math.sin(y*.08+t*3+i)*14;y?ctx.lineTo(x,cy-60-y-((t*24+i*30)%30)):ctx.moveTo(x,cy-60)}ctx.stroke();ctx.restore()}
  ctx.fillStyle='#8b5a3c';ctx.beginPath();ctx.ellipse(cx,cy+130,170,34,0,0,TAU);ctx.fill();
  ctx.strokeStyle='#fff';ctx.lineWidth=18;ctx.beginPath();ctx.arc(cx+125,cy+40,48,-1.3,1.3);ctx.stroke();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(cx-120,cy-20);ctx.lineTo(cx+120,cy-20);ctx.quadraticCurveTo(cx+110,cy+130,cx,cy+135);ctx.quadraticCurveTo(cx-110,cy+130,cx-120,cy-20);ctx.fill();
  ctx.fillStyle='#b8733a';ctx.beginPath();ctx.ellipse(cx,cy-20,120,22,0,0,TAU);ctx.fill();ctx.fillStyle='#d99a5b';ctx.beginPath();ctx.ellipse(cx,cy-20,100,15,0,0,TAU);ctx.fill();
  ctx.textAlign='center';ctx.textBaseline='middle';const q=S.text.caption||'';const f=fit(ctx,q,'800 $px '+SERIF,470,3,42,22);ctx.font=`800 ${f.size}px ${SERIF}`;const n=Math.min(q.length,Math.floor(t*14));const shown=q.slice(0,n);
  const f2=fit(ctx,shown,`800 ${f.size}px `+SERIF,470,3,f.size,f.size);ctx.fillStyle='#5a2d0c';f2.lines.forEach((l,i)=>ctx.fillText(l,W/2,765+i*(f.size+6)));
  ctx.font=`600 28px ${SANS}`;ctx.fillStyle='#7c4a1e';ctx.fillText('☕ '+(S.text.name||''),W/2,915);
}
})(),"gm-chai");
