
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
