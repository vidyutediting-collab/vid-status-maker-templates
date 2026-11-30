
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
return __vsmH("Birthday/birthday-glow/template.js",(function(){
const conf=(()=>{const r=rng(21);const cols=['#ff4d6d','#ffd23f','#3bceac','#4cc9f0','#b967ff','#ff9f1c','#fff'];return Array.from({length:80},()=>({x:r()*W,sp:70+r()*130,ph:r()*H,w:6+r()*8,h:10+r()*10,c:cols[(r()*cols.length)|0],rot:r()*TAU,rs:2+r()*6,sw:r()*TAU,sa:10+r()*30}))})();
return function(ctx,t,S){
  ctx.fillStyle='#1a0a2e';ctx.fillRect(0,0,W,H);
  slides(S.photos,t,4,.8).forEach(o=>{ctx.save();ctx.globalAlpha=o.a;cover(ctx,o.img,0,0,W,H,1.04+.16*Math.min(1,o.lt/4),lerp(-.5,.5,Math.min(1,o.lt/4)),0);ctx.restore()});
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(60,0,100,.55)');g.addColorStop(.35,'rgba(0,0,0,0)');g.addColorStop(.62,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(30,0,60,.9)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const gl=ctx.createRadialGradient(W/2,H*.78,10,W/2,H*.78,380);gl.addColorStop(0,`rgba(255,200,80,${.3+.12*Math.sin(t*3)})`);gl.addColorStop(1,'rgba(255,120,200,0)');ctx.fillStyle=gl;ctx.fillRect(0,300,W,H-300);
  conf.forEach(c=>{const y=((t*c.sp+c.ph)%(H+60))-30;const x=c.x+Math.sin(t*1.5+c.sw)*c.sa;ctx.save();ctx.translate(x,y);ctx.rotate(c.rot+t*c.rs);ctx.scale(1,Math.abs(Math.cos(t*c.rs*.7+c.sw))*.8+.2);ctx.fillStyle=c.c;ctx.fillRect(-c.w/2,-c.h/2,c.w,c.h);ctx.restore()});
  const balloons=[['#ff5d8f',80,0],['#ffd23f',460,1.7],['#4cc9f0',270,3.1]];
  balloons.forEach(([c,x,ph])=>{const y=H+120-(((t*55+ph*200)%(H+320)));ctx.save();ctx.translate(x+Math.sin(t*1.3+ph)*20,y);ctx.fillStyle=c;ctx.shadowColor=c;ctx.shadowBlur=18;ctx.beginPath();ctx.ellipse(0,0,34,44,0,0,TAU);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(-11,-14,8,13,.5,0,TAU);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.moveTo(0,44);ctx.quadraticCurveTo(10,70,0,100);ctx.stroke();ctx.restore()});
  ctx.textAlign='center';ctx.textBaseline='middle';
  const sc=easeOutBack(t/.9);ctx.save();ctx.translate(W/2,760);ctx.scale(sc,sc);
  const tt=S.text.caption||'';const f=fit(ctx,tt,'italic 900 $px '+SERIF,480,2,64,30);
  f.lines.forEach((l,i)=>{ctx.font=`italic 900 ${f.size}px ${SERIF}`;const y=i*(f.size+4)-(f.lines.length-1)*(f.size+4)/2;const gg=ctx.createLinearGradient(0,y-f.size/2,0,y+f.size/2);gg.addColorStop(0,'#fff6bf');gg.addColorStop(.5,'#ffd23f');gg.addColorStop(1,'#ff9f1c');ctx.shadowColor='#ff9f1c';ctx.shadowBlur=24+8*Math.sin(t*4);ctx.fillStyle=gg;ctx.fillText(l,0,y);ctx.shadowBlur=0;ctx.lineWidth=2;ctx.strokeStyle='rgba(120,40,0,.55)';ctx.strokeText(l,0,y)});
  ctx.restore();
  ctx.font=`700 30px ${SANS}`;ctx.fillStyle='#fff';ctx.shadowColor='#ff4fd8';ctx.shadowBlur=14;ctx.globalAlpha=easeOut((t-.6)/.8);ctx.fillText('\u2728 '+(S.text.name||'')+' \u2728',W/2,865+Math.sin(t*2.2)*5);ctx.globalAlpha=1;ctx.shadowBlur=0;
  ctx.strokeStyle='rgba(255,215,90,.85)';ctx.lineWidth=5;ctx.shadowColor='#ffd23f';ctx.shadowBlur=14;rr(ctx,10,10,W-20,H-20,26);ctx.stroke();ctx.shadowBlur=0;
}
})(),"birthday-glow");
