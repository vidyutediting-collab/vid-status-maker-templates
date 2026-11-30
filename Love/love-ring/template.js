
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
return __vsmH("Love/love-ring/template.js",(function(){
const bk=(()=>{const r=rng(5);return Array.from({length:22},()=>({x:r()*W,y:r()*H,s:18+r()*46,sp:8+r()*20,ph:r()*TAU}))})();
return function(ctx,t,S){
const __vsmBase=ctx.getTransform();const __vsmClip0=Object.getPrototypeOf(ctx).clip;
ctx.clip=function(){ctx.setTransform(__vsmBase);ctx.beginPath();ctx.rect(0,0,W,H);__vsmClip0.call(ctx);ctx.setTransform(__vsmBase)};
function cover(ctx,src,x,y,w,h,zoom=1,px=0,py=0){const [sw,sh]=srcSize(src);const sc=Math.max(W/sw,H/sh)*(zoom||1);const dw=sw*sc,dh=sh*sc;const dx=(W-dw)/2+(px||0)*(dw-W)/2,dy=(H-dh)/2+(py||0)*(dh-H)/2;ctx.setTransform(__vsmBase);ctx.drawImage(src,dx,dy,dw,dh);ctx.setTransform(__vsmBase)}
  const bg=ctx.createRadialGradient(W/2,380,40,W/2,380,760);bg.addColorStop(0,'#6b0f2a');bg.addColorStop(1,'#12020a');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  bk.forEach(b=>{const y=((b.y-t*b.sp)%H+H)%H;ctx.fillStyle=`rgba(255,110,150,${.08+.07*Math.sin(t+b.ph)})`;ctx.beginPath();ctx.arc(b.x+Math.sin(t*.5+b.ph)*16,y,b.s,0,TAU);ctx.fill()});
  const cx=W/2,cy=380;ctx.save();ctx.beginPath();ctx.arc(cx,cy,165,0,TAU);ctx.clip();cover(ctx,S.photos[0],cx-165,cy-165,330,330,1.1+.06*Math.sin(t*.7),Math.sin(t*.4)*.3,-.1);ctx.restore();
  ctx.save();ctx.strokeStyle='#ffd1dc';ctx.lineWidth=4;ctx.shadowColor='#ff4d6d';ctx.shadowBlur=22;ctx.beginPath();ctx.arc(cx,cy,170,0,TAU);ctx.stroke();ctx.restore();
  ctx.save();ctx.shadowColor='#ff4d6d';ctx.shadowBlur=16;for(let i=0;i<16;i++){const a=i/16*TAU+t*.5;const k=.75+.2*Math.sin(t*3+i);ctx.fillStyle=i%2?'#ff4d6d':'#ff9fb5';heartPath(ctx,cx+Math.cos(a)*215,cy+Math.sin(a)*215,k);ctx.fill()}ctx.restore();
  ctx.textAlign='center';ctx.textBaseline='middle';const f=fit(ctx,S.text.caption||'','italic 800 $px '+SERIF,470,2,54,26);ctx.font=`italic 800 ${f.size}px ${SERIF}`;
  f.lines.forEach((l,i)=>{const y=730+i*(f.size+6);const gg=ctx.createLinearGradient(0,y-28,0,y+28);gg.addColorStop(0,'#fff1b8');gg.addColorStop(1,'#f6b93b');ctx.save();ctx.globalAlpha=easeOut((t-.2)/1.1);ctx.translate(0,(1-easeOut((t-.2)/1.1))*30);ctx.shadowColor='#f6b93b';ctx.shadowBlur=18;ctx.fillStyle=gg;ctx.fillText(l,W/2,y);ctx.restore()});
  ctx.font=`600 30px ${SANS}`;ctx.fillStyle='#ffd1dc';ctx.fillText(S.text.name||'',W/2,880+Math.sin(t*2)*4);
}
})(),"love-ring");
