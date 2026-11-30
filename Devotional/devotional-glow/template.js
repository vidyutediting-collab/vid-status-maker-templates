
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
return __vsmH("Devotional/devotional-glow/template.js",(function(){
const dsp=(()=>{const r=rng(99);return Array.from({length:50},()=>({x:r()*W,sp:25+r()*50,ph:r()*H,s:1.5+r()*3.5,sw:r()*TAU}))})();
return function(ctx,t,S){
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3a0a14');g.addColorStop(.55,'#8a2a0e');g.addColorStop(1,'#ff9f1c');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const cx=W/2,cy=370;
  const hg=ctx.createRadialGradient(cx,cy,60,cx,cy,380);hg.addColorStop(0,`rgba(255,220,120,${.55+.15*Math.sin(t*2)})`);hg.addColorStop(1,'rgba(255,150,40,0)');ctx.fillStyle=hg;ctx.fillRect(0,0,W,H);
  for(let ring=0;ring<3;ring++){ctx.save();ctx.translate(cx,cy);ctx.rotate((ring%2?-1:1)*t*.15+ring);const n=12+ring*4,R=215+ring*42;ctx.strokeStyle=`rgba(255,215,110,${.7-ring*.15})`;ctx.lineWidth=2.5;ctx.shadowColor='#ffb347';ctx.shadowBlur=12;for(let i=0;i<n;i++){ctx.save();ctx.rotate(i/n*TAU);ctx.beginPath();ctx.ellipse(R,0,34-ring*4,12,0,0,TAU);ctx.stroke();ctx.restore()}ctx.restore()}
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,175,0,TAU);ctx.clip();slides(S.photos,t,4,.9).forEach(o=>{ctx.globalAlpha=o.a;cover(ctx,o.img,cx-175,cy-175,350,350,1.1+.1*Math.min(1,o.lt/4),0,-.2)});ctx.globalAlpha=1;ctx.fillStyle='rgba(255,170,60,.18)';ctx.fillRect(0,0,W,H);ctx.restore();
  ctx.save();ctx.strokeStyle='#ffd978';ctx.lineWidth=8;ctx.shadowColor='#ffb347';ctx.shadowBlur=26+8*Math.sin(t*2);ctx.beginPath();ctx.arc(cx,cy,179,0,TAU);ctx.stroke();ctx.restore();
  ctx.fillStyle='#ffe9a0';dsp.forEach(d=>{const y=H-((t*d.sp+d.ph)%(H+40));ctx.globalAlpha=.35+.35*Math.sin(t*3+d.sw);ctx.beginPath();ctx.arc(d.x+Math.sin(t+d.sw)*18,y,d.s,0,TAU);ctx.fill()});ctx.globalAlpha=1;
  for(let i=0;i<5;i++){const x=W/2+(i-2)*100,y=880;ctx.fillStyle='#8a3a10';ctx.beginPath();ctx.ellipse(x,y+8,36,14,0,0,Math.PI);ctx.fill();const fl=1+Math.sin(t*9+i*2)*.12;const fg=ctx.createRadialGradient(x,y-18,2,x,y-18,40);fg.addColorStop(0,'rgba(255,240,150,.95)');fg.addColorStop(1,'rgba(255,150,0,0)');ctx.fillStyle=fg;ctx.fillRect(x-45,y-65,90,90);ctx.fillStyle='#ffd24d';ctx.beginPath();ctx.ellipse(x,y-14,7*fl,18*fl,0,0,TAU);ctx.fill()}
  ctx.textAlign='center';ctx.textBaseline='middle';const f=fit(ctx,S.text.caption||'','italic 800 $px '+SERIF,470,2,64,28);ctx.font=`italic 800 ${f.size}px ${SERIF}`;
  ctx.globalAlpha=easeOut(t/1);f.lines.forEach((l,i)=>{const y=710+i*(f.size+4)+Math.sin(t*1.6)*6;const gg=ctx.createLinearGradient(0,y-30,0,y+30);gg.addColorStop(0,'#fff3c0');gg.addColorStop(1,'#ffb830');ctx.shadowColor='#ff9f1c';ctx.shadowBlur=22;ctx.fillStyle=gg;ctx.fillText(l,W/2,y)});
  ctx.shadowBlur=8;ctx.font=`600 26px ${SANS}`;ctx.fillStyle='#ffe9c0';ctx.fillText(S.text.name||'',W/2,(f.lines.length>1?810:790)+Math.sin(t*1.6+.8)*4);ctx.globalAlpha=1;ctx.shadowBlur=0;
}
})(),"devotional-glow");
