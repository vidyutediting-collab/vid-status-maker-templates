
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
var G={f:[0,1,2,3,4,5],m:[6,7],c:[8,9,10,11,12],o:[13,14,15],a:[16]},PO={Love:'cf',Anniversary:'cf',Attitude:'amo',Friendship:'mf',Devotional:'fc',Festival:'fc',Birthday:'fc',Sad:'om'};
var pl=[];(PO[k.split('/')[0]]||'fmcoa').split('').forEach(function(g){pl=pl.concat(G[g])});
var hs=0;for(var j=0;j<k.length;j++)hs=(hs*31+k.charCodeAt(j))%100003;
return st.im[pl[(hs*(i+1)+i*7)%pl.length]%st.im.length];
};
st.map=function(k,S){var N=Object.assign({},S);N.photos=S.photos.map(function(p,i){return st.isPh(p)?st.pick(k,i):p});return N};
var cov=function(c,im){var x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);var s=Math.max(c.width/im.width,c.height/im.height);x.drawImage(im,(c.width-im.width*s)/2,(c.height-im.height*s)/2,im.width*s,im.height*s)};
var fin=function(){
st.n++;if(st.n<17)return;
st.im=st.im.filter(Boolean);if(!st.im.length)return;
try{
st.pend.forEach(function(e){e.S.photos.forEach(function(p){st.isPh(p)})});
st.phs.forEach(function(c,i){cov(c,st.im[i%st.im.length])});
st.pend.forEach(function(e){try{var c=e.c;c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,c.canvas.width,c.canvas.height);c.setTransform(e.m);e.d(c,e.t,st.map(e.k,e.S));c.restore()}catch(x){console.log('vsmR',String(x&&x.message))}});
st.pend.forEach(function(e){try{var cv=e.id&&document.querySelector('.card[data-id="'+e.id+'"] canvas');if(cv)cv.getContext('2d').drawImage(e.c.canvas,0,0,cv.width,cv.height)}catch(x){console.log('vsmC',String(x&&x.message))}});
st.pend=[];st.ok=true;
}catch(e){console.log('vsmF',String(e&&e.message))}
};
for(var i=0;i<17;i++)(function(i){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);st.im[i]=c;fin()};im.onerror=fin;im.src='/remote/samples/s'+(i<9?'0':'')+(i+1)+'.jpg'})(i);
}
return function(c,t,S){
st.calls=(st.calls||0)+1;if(S&&S.photos&&st.ok)st.okc=(st.okc||0)+1;
if(!S||!S.photos)return d(c,t,S);
if(!st.ok){if(st.n<17&&st.pend.length<400&&c.canvas&&c.canvas.width===270)st.pend.push({c:c,m:c.getTransform(),t:t,d:d,k:k,S:S,id:tid});return d(c,t,S)}
return d(c,t,st.map(k,S));
};
});
return __vsmH("Lyrical/cinematic/template.js",(function(){
const grain=rng(77);
return function(ctx,t,S){
  ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
  ctx.save();ctx.beginPath();ctx.rect(0,130,W,H-260);ctx.clip();
  slides(S.photos,t,4.5,.9).forEach(o=>{ctx.globalAlpha=o.a;cover(ctx,o.img,0,130,W,H-260,1.05+.18*Math.min(1,o.lt/4.5),lerp(.4,-.4,Math.min(1,o.lt/4.5)),0)});ctx.globalAlpha=1;
  ctx.globalCompositeOperation='soft-light';ctx.fillStyle='rgba(0,130,160,.55)';ctx.fillRect(0,130,W,(H-260)*.55);ctx.fillStyle='rgba(255,120,30,.55)';ctx.fillRect(0,130+(H-260)*.45,W,(H-260)*.55);ctx.globalCompositeOperation='source-over';
  const lx=((t*80)%(W+500))-250;const lg=ctx.createLinearGradient(lx-120,0,lx+120,0);lg.addColorStop(0,'rgba(255,150,60,0)');lg.addColorStop(.5,'rgba(255,170,80,.22)');lg.addColorStop(1,'rgba(255,150,60,0)');ctx.fillStyle=lg;ctx.fillRect(0,130,W,H-260);
  vignette(ctx,.65);
  ctx.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<110;i++){ctx.globalAlpha=grain()*.3;ctx.fillRect(grain()*W,130+grain()*(H-260),1.6,1.6)}ctx.globalAlpha=1;ctx.restore();
  const txt=S.text.caption||'';const f=fit(ctx,txt,'300 $px '+SERIF,450,3,40,20);ctx.font=`italic 400 ${f.size}px ${SERIF}`;ctx.textAlign='left';ctx.textBaseline='middle';
  let ci=0;f.lines.forEach((l,li)=>{let x=45;const y=H*.62+li*(f.size+14)+Math.sin(t*1.2)*5;for(const ch of l){const d=ci*.07+.6;const a=easeOut((t-d)/.5);ctx.globalAlpha=a;ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=12;ctx.fillText(ch,x,y+(1-a)*14);x+=ctx.measureText(ch).width;ci++}});ctx.globalAlpha=1;ctx.shadowBlur=0;
  ctx.fillStyle='rgba(255,255,255,.75)';ctx.font=`600 15px ${SANS}`;ctx.textAlign='center';ctx.fillText('V I D   S T A T U S',W/2,H-58);
  ctx.fillStyle='#000';ctx.fillRect(0,0,W,130);ctx.fillRect(0,H-130,W,130);
}
})(),"cinematic");
