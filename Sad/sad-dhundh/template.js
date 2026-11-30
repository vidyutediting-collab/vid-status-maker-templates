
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
return __vsmH("Sad/sad-dhundh/template.js",(function(){
const fg=(()=>{const r=rng(9);return Array.from({length:9},()=>({y:r()*H,r:200+r()*180,sp:10+r()*22,ph:r()*W,a:.12+r()*.12}))})();
return function(ctx,t,S){
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b2b34');g.addColorStop(1,'#0b141a');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.save();ctx.globalAlpha=.9;try{ctx.filter='grayscale(.7) blur(2px) brightness(.8)'}catch(e){}slides(S.photos,t,4.5,1.2).forEach(o=>{ctx.globalAlpha=o.a*.9;cover(ctx,o.img,0,0,W,H,1.1+.06*Math.min(1,o.lt/4.5),Math.sin(o.lt*.3)*.4,0)});ctx.restore();ctx.filter='none';
  ctx.fillStyle='rgba(15,30,40,.4)';ctx.fillRect(0,0,W,H);
  fg.forEach((c,i)=>{const x=((c.ph+t*c.sp*(i%2?-1:1))%(W+600)+W+600)%(W+600)-300;const rg=ctx.createRadialGradient(x,c.y,10,x,c.y,c.r);rg.addColorStop(0,`rgba(210,225,235,${c.a})`);rg.addColorStop(1,'rgba(210,225,235,0)');ctx.fillStyle=rg;ctx.fillRect(x-c.r,c.y-c.r,c.r*2,c.r*2)});
  vignette(ctx,.6);
  ctx.textAlign='center';ctx.textBaseline='middle';const f=fit(ctx,S.text.caption||'','300 $px '+SERIF,430,4,50,24);ctx.font=`300 ${f.size}px ${SERIF}`;ctx.fillStyle='#eaf2f7';ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=14;
  f.lines.forEach((l,i)=>{const a=easeOut((t-.5-i*.6)/1.4);ctx.globalAlpha=a*(.85+.15*Math.sin(t+i));ctx.fillText(l,W/2+(1-a)*-30,H*.62+i*(f.size+12))});ctx.globalAlpha=.7;ctx.font=`italic 26px ${SERIF}`;ctx.fillText(S.text.name||'',W/2,H*.9);ctx.globalAlpha=1;ctx.shadowBlur=0;
}
})(),"sad-dhundh");
