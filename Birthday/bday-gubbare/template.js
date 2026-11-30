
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
return __vsmH("Birthday/bday-gubbare/template.js",(function(){
const sb=(()=>{const r=rng(70);const cs=['#ff5d8f','#ffd23f','#4cc9f0','#b967ff','#3bceac','#ff9f1c'];return Array.from({length:9},()=>({x:r()*W,sp:40+r()*50,ph:r()*H,c:cs[(r()*cs.length)|0],sw:r()*TAU}))})();
return function(ctx,t,S){
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7dd3fc');g.addColorStop(1,'#fef3c7');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(255,255,255,.8)';[[0,90,.6],[.5,260,.8],[.25,780,.5]].forEach(([ph,y,s])=>{const x=((t*14+ph*800)%(W+300))-150;[[0,0,60,24],[-40,8,44,18],[44,8,46,20]].forEach(([dx,dy,rx,ry])=>{ctx.beginPath();ctx.ellipse(x+dx*s*1.4,y+dy,rx*s*1.4,ry*s*1.4,0,0,TAU);ctx.fill()})});
  sb.forEach(b=>{const y=H+60-((t*b.sp+b.ph)%(H+160));ctx.save();ctx.translate(b.x+Math.sin(t+b.sw)*14,y);ctx.fillStyle=b.c;ctx.globalAlpha=.9;ctx.beginPath();ctx.ellipse(0,0,18,24,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(80,80,80,.5)';ctx.beginPath();ctx.moveTo(0,24);ctx.quadraticCurveTo(6,40,0,56);ctx.stroke();ctx.restore()});
  [[165,'#ff5d8f',0],[375,'#ffb703',1.6]].forEach(([x,c,ph],i)=>{const by=380+Math.sin(t*1.3+ph)*18,bx=x+Math.sin(t*.9+ph)*8;ctx.save();ctx.translate(bx,by);ctx.strokeStyle='rgba(60,60,60,.55)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,150);ctx.quadraticCurveTo(14*Math.sin(t*2+ph),230,0,300);ctx.stroke();
    ctx.shadowColor='rgba(0,0,0,.25)';ctx.shadowBlur=22;ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,0,112,146,0,0,TAU);ctx.fill();ctx.shadowBlur=0;ctx.save();ctx.beginPath();ctx.ellipse(0,0,98,132,0,0,TAU);ctx.clip();cover(ctx,S.photos[i%S.photos.length],-98,-132,196,264,1.06+.05*Math.sin(t+i),0,-.1);ctx.restore();
    ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(-60,-90,12,26,.5,0,TAU);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,146);ctx.lineTo(-10,160);ctx.lineTo(10,160);ctx.closePath();ctx.fill();ctx.restore()});
  ctx.textAlign='center';ctx.textBaseline='middle';const f=fit(ctx,S.text.caption||'','italic 900 $px '+SERIF,480,2,58,30);ctx.font=`italic 900 ${f.size}px ${SERIF}`;const sc=easeOutBack(t/.9);ctx.save();ctx.translate(W/2,765);ctx.scale(sc,sc);
  f.lines.forEach((l,i)=>{const y=i*(f.size+4);ctx.lineWidth=9;ctx.strokeStyle='#fff';ctx.strokeText(l,0,y);const gg=ctx.createLinearGradient(0,y-30,0,y+30);gg.addColorStop(0,'#ff5d8f');gg.addColorStop(1,'#b967ff');ctx.fillStyle=gg;ctx.fillText(l,0,y)});ctx.restore();
  ctx.font=`700 32px ${SANS}`;ctx.fillStyle='#7c2d12';ctx.fillText('🎈 '+(S.text.name||'')+' 🎈',W/2,905+Math.sin(t*2)*4);
}
})(),"bday-gubbare");
