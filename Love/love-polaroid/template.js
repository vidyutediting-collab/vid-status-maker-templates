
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
return __vsmH("Love/love-polaroid/template.js",(function(){
const tw=(()=>{const r=rng(17);return Array.from({length:26},()=>({x:r()*W,y:r()*H,s:1.5+r()*3.5,ph:r()*TAU}))})();
return function(ctx,t,S){
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3d1b2e');g.addColorStop(1,'#8c2f4b');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#ffd6e0';tw.forEach(p=>{ctx.globalAlpha=.25+.55*Math.abs(Math.sin(t*1.5+p.ph));ctx.beginPath();ctx.arc(p.x,p.y,p.s,0,TAU);ctx.fill()});ctx.globalAlpha=1;
  ctx.strokeStyle='#e8c9a0';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,100);ctx.quadraticCurveTo(W/2,190,W,100);ctx.stroke();
  [[140,-.1,0,150],[400,.09,1,190]].forEach(([x,r0,i,y])=>{ctx.save();ctx.translate(x,y);ctx.rotate(r0+Math.sin(t*1.4+i*1.7)*.05);ctx.fillStyle='#e8c9a0';ctx.fillRect(-5,-34,10,44);
    ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=24;ctx.fillStyle='#fffaf0';ctx.fillRect(-115,0,230,290);ctx.shadowBlur=0;
    ctx.save();ctx.beginPath();ctx.rect(-101,14,202,202);ctx.clip();cover(ctx,S.photos[i%S.photos.length],-101,14,202,202,1.06+.05*Math.sin(t*.8+i),Math.sin(t*.5+i)*.3,0);ctx.restore();ctx.restore()});
  ctx.textAlign='center';ctx.textBaseline='middle';const f=fit(ctx,S.text.caption||'','italic 700 $px '+SERIF,460,3,50,24);ctx.font=`italic 700 ${f.size}px ${SERIF}`;ctx.fillStyle='#ffe4ec';ctx.shadowColor='#ff5d8f';ctx.shadowBlur=18;
  f.lines.forEach((l,i)=>{ctx.globalAlpha=easeOut((t-.5-i*.5)/1);ctx.fillText(l,W/2,620+i*(f.size+8)+Math.sin(t*1.5)*5)});ctx.globalAlpha=1;ctx.shadowBlur=0;
  ctx.fillStyle='#ff7aa8';for(let i=0;i<7;i++){const y=H-((t*50+i*150)%(H+60))+20;ctx.globalAlpha=.4;heartPath(ctx,60+i*70+Math.sin(t+i)*20,y,.5);ctx.fill()}ctx.globalAlpha=1;
  ctx.font=`600 34px ${SANS}`;ctx.fillStyle='#fff';ctx.fillText('♥ '+(S.text.name||'')+' ♥',W/2,870);
}
})(),"love-polaroid");
