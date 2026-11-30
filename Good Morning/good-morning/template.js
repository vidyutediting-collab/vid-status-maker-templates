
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
return __vsmH("Good Morning/good-morning/template.js",(function(){
const dust=(()=>{const r=rng(31);return Array.from({length:30},()=>({x:r()*W,y:r()*H,s:2+r()*4,sp:10+r()*25,ph:r()*TAU}))})();
return function(ctx,t,S){
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ff7e5f');g.addColorStop(.45,'#feb47b');g.addColorStop(1,'#ffe9a8');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const sx=W/2,sy=760;ctx.save();ctx.translate(sx,sy);ctx.rotate(t*.12);
  for(let i=0;i<18;i++){ctx.rotate(TAU/18);ctx.fillStyle=`rgba(255,255,220,${.13+.06*Math.sin(t*2+i)})`;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-34,-900);ctx.lineTo(34,-900);ctx.closePath();ctx.fill()}ctx.restore();
  const sg=ctx.createRadialGradient(sx,sy,10,sx,sy,330);sg.addColorStop(0,'rgba(255,255,230,.95)');sg.addColorStop(.25,'rgba(255,225,120,.6)');sg.addColorStop(1,'rgba(255,200,100,0)');ctx.fillStyle=sg;ctx.fillRect(0,350,W,610);
  [[.0,140,.7],[.5,330,.5],[.25,560,.6]].forEach(([ph,y,a])=>{const x=((t*18+ph*700)%(W+400))-200;ctx.fillStyle=`rgba(255,255,255,${a*.55})`;[[0,0,70,26],[-46,8,50,20],[50,10,56,22]].forEach(([dx,dy,rx,ry])=>{ctx.beginPath();ctx.ellipse(x+dx,y+dy,rx,ry,0,0,TAU);ctx.fill()})});
  const ax=W/2-190,ay=170,aw=380,ah=500;
  ctx.save();ctx.shadowColor='rgba(120,40,0,.45)';ctx.shadowBlur=30;ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(ax-10,ay+ah+10);ctx.lineTo(ax-10,ay+aw/2);ctx.arc(W/2,ay+aw/2,aw/2+10,Math.PI,0);ctx.lineTo(ax+aw+10,ay+ah+10);ctx.closePath();ctx.fill();ctx.restore();
  ctx.save();ctx.beginPath();ctx.moveTo(ax,ay+ah);ctx.lineTo(ax,ay+aw/2);ctx.arc(W/2,ay+aw/2,aw/2,Math.PI,0);ctx.lineTo(ax+aw,ay+ah);ctx.closePath();ctx.clip();
  slides(S.photos,t,3.5,.8).forEach(o=>{ctx.globalAlpha=o.a;cover(ctx,o.img,ax,ay,aw,ah,1.05+.12*Math.min(1,o.lt/3.5),0,-.3)});ctx.globalAlpha=1;
  const wg=ctx.createLinearGradient(0,ay,0,ay+ah);wg.addColorStop(0,'rgba(255,220,150,.25)');wg.addColorStop(1,'rgba(255,140,90,.2)');ctx.fillStyle=wg;ctx.fillRect(ax,ay,aw,ah);ctx.restore();
  ctx.fillStyle='#fff';dust.forEach(d=>{ctx.globalAlpha=.4+.4*Math.sin(t*2+d.ph);const y=(d.y-t*d.sp+H*3)%H;ctx.beginPath();ctx.arc(d.x+Math.sin(t+d.ph)*20,y,d.s,0,TAU);ctx.fill()});ctx.globalAlpha=1;
  ctx.textAlign='center';ctx.textBaseline='middle';
  const f=fit(ctx,S.text.caption||'','italic 800 $px '+SERIF,480,2,64,30);ctx.font=`italic 800 ${f.size}px ${SERIF}`;
  const bob=Math.sin(t*1.8)*8,ap=easeOut(t/1);ctx.globalAlpha=ap;
  f.lines.forEach((l,i)=>{ctx.shadowColor='rgba(150,50,0,.6)';ctx.shadowBlur=16;ctx.fillStyle='#fff';ctx.fillText(l,W/2,95+bob+i*(f.size+4))});ctx.shadowBlur=0;
  ctx.font=`600 28px ${SANS}`;ctx.fillStyle='#fffbe8';ctx.shadowColor='rgba(150,50,0,.6)';ctx.shadowBlur=10;ctx.fillText(S.text.name||'',W/2,800+Math.sin(t*1.8+1)*6);ctx.globalAlpha=1;ctx.shadowBlur=0;
  ctx.font='64px '+SANS;ctx.fillText('\u2600\uFE0F',W/2+Math.sin(t)*10,880);
}
})(),"good-morning");
