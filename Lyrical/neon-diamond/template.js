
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
st.pick=function(k,i){
var G={f:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],m:[16,17,18,19,20,21,22,23,24,25,26,27,28],c:[29,30,31,32],o:[33,34,35,36,37,38],s:[39,40,41,42,43,44],a:[45,46,47,48,49]},PO={Love:'cfm',Anniversary:'cfm',Attitude:'asm',Friendship:'of',Devotional:'fcm',Festival:'fcm',Birthday:'fcmo',Sad:'sm'};
var pl=[];(PO[k.split('/')[0]]||'fmcoas').split('').forEach(function(g){pl=pl.concat(G[g])});
var hs=0;for(var j=0;j<k.length;j++)hs=(hs*31+k.charCodeAt(j))%100003;
return st.im[pl[(hs*(i+1)+i*7)%pl.length]%st.im.length];
};
st.map=function(k,S){var N=Object.assign({},S);N.photos=S.photos.map(function(p,i){return st.isPh(p)?st.pick(k,i):p});return N};
var cov=function(c,im){var x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);var s=Math.max(c.width/im.width,c.height/im.height);x.drawImage(im,(c.width-im.width*s)/2,(c.height-im.height*s)/2,im.width*s,im.height*s)};
var fin=function(){
st.n++;if(st.n<50)return;
st.im=st.im.filter(Boolean);if(!st.im.length)return;
try{
st.pend.forEach(function(e){e.S.photos.forEach(function(p){st.isPh(p)})});
st.phs.forEach(function(c,i){cov(c,st.im[i%st.im.length])});
st.pend.forEach(function(e){try{var c=e.c;c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,c.canvas.width,c.canvas.height);c.setTransform(e.m);e.d(c,e.t,st.map(e.k,e.S));c.restore()}catch(x){console.log('vsmR',String(x&&x.message))}});
st.pend.forEach(function(e){try{var cv=e.id&&document.querySelector('.card[data-id="'+e.id+'"] canvas');if(cv)cv.getContext('2d').drawImage(e.c.canvas,0,0,cv.width,cv.height)}catch(x){console.log('vsmC',String(x&&x.message))}});
st.pend=[];st.ok=true;
}catch(e){console.log('vsmF',String(e&&e.message))}
};
for(var i=0;i<50;i++)(function(i){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);st.im[i]=c;fin()};im.onerror=fin;im.src='/remote/samples/p'+(i<9?'0':'')+(i+1)+'.jpg'})(i);
}
return function(c,t,S){
st.calls=(st.calls||0)+1;if(S&&S.photos&&st.ok)st.okc=(st.okc||0)+1;
if(!S||!S.photos)return d(c,t,S);
if(!st.ok){if(c.canvas&&c.canvas.width===270)st.pend.push({c:c,m:c.getTransform(),t:t,d:d,k:k,S:S,id:tid});return d(c,t,S)}
return d(c,t,st.map(k,S));
};
});
return __vsmH("Lyrical/neon-diamond/template.js",(function(){
return function(ctx,t,S){
  ctx.fillStyle='#07041a';ctx.fillRect(0,0,W,H);
  ctx.save();ctx.strokeStyle='rgba(150,80,255,.22)';ctx.lineWidth=1.5;const off=(t*40)%60;for(let y=520;y<H+60;y+=60){const yy=y+off*(y/520);ctx.beginPath();ctx.moveTo(0,yy);ctx.lineTo(W,yy);ctx.stroke()}for(let i=-8;i<=8;i++){ctx.beginPath();ctx.moveTo(W/2+i*30,500);ctx.lineTo(W/2+i*150,H);ctx.stroke()}ctx.restore();
  const hue=(t*40)%360;const c1=`hsl(${(hue+280)%360},100%,65%)`,c2=`hsl(${(hue+190)%360},100%,65%)`;
  const cx=W/2,cy=390,half=190;
  ctx.save();ctx.translate(cx,cy);ctx.rotate(Math.PI/4+Math.sin(t*.8)*.05);
  ctx.save();rr(ctx,-half,-half,half*2,half*2,26);ctx.clip();ctx.rotate(-Math.PI/4-Math.sin(t*.8)*.05);
  slides(S.photos,t,3.5,.7).forEach(o=>{ctx.globalAlpha=o.a;cover(ctx,o.img,-half*1.5,-half*1.5,half*3,half*3,1.1+.12*Math.min(1,o.lt/3.5),0,0)});ctx.globalAlpha=1;ctx.restore();
  ctx.lineWidth=9;ctx.shadowBlur=30;ctx.shadowColor=c1;ctx.strokeStyle=c1;rr(ctx,-half,-half,half*2,half*2,26);ctx.stroke();
  ctx.lineWidth=5;ctx.shadowColor=c2;ctx.strokeStyle=c2;rr(ctx,-half-26,-half-26,half*2+52,half*2+52,34);ctx.stroke();
  ctx.lineWidth=2;ctx.shadowBlur=10;ctx.strokeStyle='#fff';rr(ctx,-half,-half,half*2,half*2,26);ctx.stroke();ctx.restore();
  ctx.save();ctx.translate(cx,cy);ctx.rotate(-t*.5);ctx.setLineDash([10,16]);ctx.lineWidth=3;ctx.strokeStyle=c2;ctx.shadowColor=c2;ctx.shadowBlur=12;ctx.beginPath();ctx.arc(0,0,325,0,TAU);ctx.stroke();ctx.restore();
  const p2=S.photos[1%S.photos.length];ctx.save();const ox=cx+170,oy=700+Math.sin(t*1.5)*6;ctx.beginPath();ctx.arc(ox,oy,62,0,TAU);ctx.clip();cover(ctx,p2,ox-62,oy-62,124,124,1.2,0,-.2);ctx.restore();
  ctx.save();ctx.lineWidth=6;ctx.strokeStyle=c1;ctx.shadowColor=c1;ctx.shadowBlur=22;ctx.beginPath();ctx.arc(ox,oy,62,0,TAU);ctx.stroke();ctx.restore();
  ctx.fillStyle='#fff';ctx.save();ctx.shadowColor=c2;ctx.shadowBlur=12;for(let i=0;i<22;i++){const a=i*2.4+t*.35,d=250+((i*53)%140);star(ctx,cx+Math.cos(a)*d*.95,cy+Math.sin(a)*d*.95,3+(i%4)*1.5,.5+.5*Math.sin(t*3+i))}ctx.restore();
  const full=S.text.caption||'';const n=Math.min(full.length,Math.floor(t*10));const shown=full.slice(0,n);const f=fit(ctx,full,'700 $px '+SERIF,320,2,50,24);ctx.font=`italic 700 ${f.size}px ${SERIF}`;ctx.textAlign='left';ctx.textBaseline='middle';
  const lines=wrap(ctx,shown,320);lines.forEach((l,i)=>glowText(ctx,l,50,730+i*(f.size+8),c1,18,'#fff'));
  if(Math.floor(t*2)%2==0&&n<full.length+5){const l=lines[lines.length-1]||'';ctx.fillStyle=c2;ctx.fillRect(50+ctx.measureText(l).width+6,730+(lines.length-1)*(f.size+8)-f.size*.4,4,f.size*.8)}
}
})(),"neon-diamond");
