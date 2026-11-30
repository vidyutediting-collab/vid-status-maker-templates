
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
return __vsmH("Sad/sad-rain/template.js",(function(){
const rain=(()=>{const r=rng(88);return Array.from({length:120},()=>({x:r()*(W+200),sp:600+r()*500,ph:r()*H,l:18+r()*30,a:.15+r()*.3}))})();
return function(ctx,t,S){
  ctx.fillStyle='#050a14';ctx.fillRect(0,0,W,H);
  slides(S.photos,t,4,1).forEach(o=>{ctx.save();ctx.globalAlpha=o.a;try{ctx.filter='grayscale(.85) contrast(1.1) brightness(.75)'}catch(e){}cover(ctx,o.img,0,0,W,H,1.05+.1*Math.min(1,o.lt/4),0,Math.sin(o.lt*.4)*.3);ctx.restore()});ctx.filter='none';
  ctx.fillStyle='rgba(20,50,100,.42)';ctx.fillRect(0,0,W,H);
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,5,20,.75)');g.addColorStop(.4,'rgba(0,5,20,.1)');g.addColorStop(1,'rgba(0,5,20,.85)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='#bcd7ff';ctx.lineWidth=1.4;rain.forEach(r=>{const y=((t*r.sp+r.ph)%(H+80))-40;const x=r.x-(y*.18)-60;ctx.globalAlpha=r.a;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-r.l*.18,y+r.l);ctx.stroke()});ctx.globalAlpha=1;
  const fg=ctx.createLinearGradient(0,H*.6,0,H);fg.addColorStop(0,'rgba(120,150,200,0)');fg.addColorStop(1,`rgba(120,150,200,${.2+.08*Math.sin(t*.7)})`);ctx.fillStyle=fg;ctx.fillRect(0,H*.6,W,H*.4);
  const fl=Math.pow(Math.max(0,Math.sin(t*.9+Math.sin(t*3))),40);if(fl>.05){ctx.fillStyle=`rgba(200,220,255,${fl*.28})`;ctx.fillRect(0,0,W,H)}
  vignette(ctx,.55);
  const f=fit(ctx,S.text.caption||'','italic 400 $px '+SERIF,440,3,50,24);ctx.font=`italic 400 ${f.size}px ${SERIF}`;ctx.textAlign='center';ctx.textBaseline='middle';
  const ap=.55+.45*Math.sin(t*.8-1)*.5+.45*easeOut(t/1.5)*.0;const fa=easeOut(t/1.6)*(.8+.2*Math.sin(t*1.2));
  f.lines.forEach((l,i)=>{ctx.globalAlpha=fa;ctx.fillStyle='#e8f0ff';ctx.shadowColor='rgba(120,170,255,.9)';ctx.shadowBlur=18;ctx.fillText(l,W/2,H*.76+Math.sin(t*1.1)*7+i*(f.size+10))});ctx.globalAlpha=1;ctx.shadowBlur=0;
  ctx.font='46px '+SANS;ctx.globalAlpha=.9;ctx.fillText('\uD83D\uDC94',W/2,H*.9+Math.sin(t*2)*4);ctx.globalAlpha=1;
}
})(),"sad-rain");
