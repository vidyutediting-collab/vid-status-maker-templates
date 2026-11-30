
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
return __vsmH("Love/photo-collage/template.js",(function(){
return function(ctx,t,S){
  const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#ffd6ec');g.addColorStop(.5,'#d8c6ff');g.addColorStop(1,'#b7e4ff');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<40;i++){const x=(i*97)%W,y=((i*211)+t*20*(1+i%3))%H;ctx.beginPath();ctx.arc(x,y,3+(i%4)*2,0,TAU);ctx.fill()}
  const cards=[{x:W/2-70,y:292,r:-.12,w:290,h:310,d:0},{x:W/2+80,y:532,r:.1,w:280,h:300,d:.35},{x:W/2-50,y:756,r:-.06,w:270,h:270,d:.7}];
  cards.forEach((c,i)=>{const p=easeOutBack((t-c.d)/.7);if(p<=0)return;ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.r+Math.sin(t*1.1+i*2)*.025);const sc=lerp(.2,1,p);ctx.scale(sc,sc);ctx.shadowColor='rgba(60,20,120,.4)';ctx.shadowBlur=24;ctx.shadowOffsetY=10;ctx.fillStyle='#fff';rr(ctx,-c.w/2,-c.h/2,c.w,c.h,12);ctx.fill();ctx.shadowColor='transparent';ctx.save();rr(ctx,-c.w/2+14,-c.h/2+14,c.w-28,c.h-60,6);ctx.clip();cover(ctx,S.photos[i%S.photos.length],-c.w/2+14,-c.h/2+14,c.w-28,c.h-60,1.05+.05*Math.sin(t+i),Math.sin(t*.6+i)*.3,0);ctx.restore();
    ctx.fillStyle='rgba(255,210,90,.8)';ctx.save();ctx.translate(0,-c.h/2+2);ctx.rotate(.05);ctx.fillRect(-36,-12,72,24);ctx.restore();
    ctx.fillStyle='#a22be0';ctx.font=`700 22px ${SERIF}`;ctx.textAlign='center';ctx.fillText(['\u2665','\u2605','\u273F'][i],0,c.h/2-18);ctx.restore()});
  const f=fit(ctx,S.text.caption||'','italic 800 $px '+SERIF,400,2,44,24);ctx.font=`italic 800 ${f.size}px ${SERIF}`;ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.save();ctx.globalAlpha=easeOut((t-1)/.8);f.lines.forEach((l,i)=>{ctx.fillStyle='#fff';ctx.shadowColor='rgba(120,30,200,.7)';ctx.shadowBlur=14;ctx.fillText(l,W/2,58+i*(f.size+6)+Math.sin(t*2)*4)});ctx.restore();
  ctx.fillStyle='#ff4f9a';ctx.font='36px '+SANS;ctx.textAlign='center';ctx.fillText('\u2665',W/2+Math.sin(t*1.3)*150,920);
}
})(),"photo-collage");
