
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
return __vsmH("Love/love-petals/template.js",(function(){
const pt=(()=>{const r=rng(7);return Array.from({length:34},()=>({x:r()*W,sp:40+r()*70,ph:r()*H,s:8+r()*12,sw:r()*TAU,rs:1+r()*3,c:['#e11d48','#fb7185','#be123c','#fda4af'][(r()*4)|0]}))})();
return function(ctx,t,S){
  let g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#ffd1dc');g.addColorStop(1,'#ff8fab');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const cx=W/2,cy=410;ctx.save();ctx.translate(cx,cy);ctx.rotate(Math.sin(t*.6)*.03);ctx.shadowColor='rgba(120,0,40,.4)';ctx.shadowBlur=30;ctx.fillStyle='#fff';rr(ctx,-215,-310,430,620,30);ctx.fill();ctx.shadowBlur=0;
  ctx.save();rr(ctx,-195,-290,390,500,18);ctx.clip();slides(S.photos,t,3.5,.8).forEach(o=>{ctx.globalAlpha=o.a;cover(ctx,o.img,-195,-290,390,500,1.04+.1*Math.min(1,o.lt/3.5),Math.sin(o.lt*.6)*.3,0)});ctx.globalAlpha=1;ctx.restore();
  const cap=S.text.caption||'';const f=fit(ctx,cap,'italic 700 $px '+SERIF,370,2,42,22);ctx.font=`italic 700 ${f.size}px ${SERIF}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#be123c';ctx.globalAlpha=easeOut((t-.3)/1);
  f.lines.forEach((l,i)=>ctx.fillText(l,0,250+(i-(f.lines.length-1)/2)*(f.size+4)));ctx.globalAlpha=1;ctx.restore();
  pt.forEach(p=>{const y=((t*p.sp+p.ph)%(H+60))-30;ctx.save();ctx.translate(p.x+Math.sin(t*1.1+p.sw)*30,y);ctx.rotate(t*p.rs*.5+p.sw);ctx.scale(1,Math.abs(Math.cos(t*p.rs+p.sw))*.7+.3);ctx.globalAlpha=.85;ctx.fillStyle=p.c;ctx.beginPath();ctx.ellipse(0,0,p.s,p.s*.62,0,0,TAU);ctx.fill();ctx.restore()});
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 800 38px ${SERIF}`;ctx.fillStyle='#fff';ctx.shadowColor='#9f1239';ctx.shadowBlur=14;ctx.fillText('♥ '+(S.text.name||'')+' ♥',W/2,H-60+Math.sin(t*2)*4);ctx.shadowBlur=0;
}
})(),"love-petals");
