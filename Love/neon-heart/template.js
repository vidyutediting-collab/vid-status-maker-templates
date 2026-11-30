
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
return __vsmH("Love/neon-heart/template.js",(function(){
const sparkP=(()=>{const r=rng(11);return Array.from({length:46},()=>({a:r()*TAU,d:.85+r()*.55,s:3+r()*7,ph:r()*TAU,sp:1.5+r()*2.5}))})();
const floatH=(()=>{const r=rng(5);return Array.from({length:14},()=>({x:r()*W,sp:30+r()*60,ph:r()*H,s:8+r()*16,sw:r()*TAU}))})();
return function(ctx,t,S){
  const bg=ctx.createRadialGradient(W/2,420,60,W/2,420,720);bg.addColorStop(0,'#4a0f6e');bg.addColorStop(.6,'#1d0538');bg.addColorStop(1,'#0a0118');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#ff9ff0';floatH.forEach(h=>{const y=H+30-((t*h.sp+h.ph)%(H+60));ctx.save();ctx.globalAlpha=.25+.2*Math.sin(t*2+h.sw);heartPath(ctx,h.x+Math.sin(t+h.sw)*14,y,h.s/32);ctx.fill();ctx.restore()});
  const pulse=1+Math.sin(t*3)*.025;const cx=W/2,cy=395,s=14.2*pulse;
  ctx.save();heartPath(ctx,cx,cy,s);ctx.clip();
  slides(S.photos,t).forEach(o=>{ctx.globalAlpha=o.a;cover(ctx,o.img,cx-260,cy-240,520,480,1.05+.12*Math.min(1,o.lt/3),Math.sin(o.lt*.5)*.4,0)});ctx.globalAlpha=1;ctx.restore();
  const hue=330+Math.sin(t*1.2)*30;const col=`hsl(${hue},100%,62%)`;
  ctx.save();ctx.lineJoin='round';
  [[34,.25,16],[18,.5,10],[8,.9,6]].forEach(([blur,al,lw])=>{ctx.shadowColor=col;ctx.shadowBlur=blur*(1+.2*Math.sin(t*4));ctx.strokeStyle=col;ctx.globalAlpha=al;ctx.lineWidth=lw;heartPath(ctx,cx,cy,s);ctx.stroke()});
  ctx.globalAlpha=1;ctx.shadowBlur=14;ctx.shadowColor='#fff';ctx.strokeStyle='#fff';ctx.lineWidth=2.5;heartPath(ctx,cx,cy,s);ctx.stroke();
  ctx.shadowColor='#7be0ff';ctx.shadowBlur=22;ctx.strokeStyle='rgba(120,220,255,.75)';ctx.lineWidth=3;heartPath(ctx,cx,cy-4,s*1.12);ctx.stroke();ctx.restore();
  ctx.save();ctx.fillStyle='#fff';ctx.shadowColor='#ff7be8';ctx.shadowBlur=14;
  sparkP.forEach(p=>{const tw=.5+.5*Math.sin(t*p.sp+p.ph);const a=p.a+Math.sin(t*.4+p.ph)*.08;const hx=16*Math.pow(Math.sin(a),3),hy=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a));star(ctx,cx+hx*s*p.d,cy+hy*s*p.d,p.s*tw+1,tw)});ctx.restore();
  const cap=S.text.caption||'';const f=fit(ctx,cap,'italic 700 $px '+SERIF,470,2,52,26);ctx.font=f.size?`italic 700 ${f.size}px ${SERIF}`:ctx.font;ctx.textAlign='center';ctx.textBaseline='middle';
  const bob=Math.sin(t*2)*8;const ap=easeOut(t/1.2);f.lines.forEach((l,i)=>{ctx.save();ctx.globalAlpha=ap;glowText(ctx,l,W/2,790+bob+i*(f.size+8),'#ff4fd8',20,'#fff');ctx.restore()});
}
})(),"neon-heart");
