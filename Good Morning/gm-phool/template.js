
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
return __vsmH("Good Morning/gm-phool/template.js",(function(){
const fw=(()=>{const r=rng(24);const cs=['#ff6b9d','#ffd166','#ff9f6b','#c77dff','#fff'];return Array.from({length:7},(_,i)=>({x:40+i*76+r()*10,h:40+r()*60,c:cs[i%5],ph:r()*TAU,sz:24+r()*14}))})();
return function(ctx,t,S){
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#d9f99d');g.addColorStop(1,'#86efac');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<8;i++){ctx.beginPath();ctx.arc((i*97+t*12)%(W+80)-40,60+(i*131)%500,30+(i%3)*14,0,TAU);ctx.fill()}
  ctx.textAlign='center';ctx.textBaseline='middle';const f=fit(ctx,S.text.caption||'','italic 800 $px '+SERIF,470,3,52,24);ctx.font=`italic 800 ${f.size}px ${SERIF}`;ctx.fillStyle='#14532d';
  f.lines.forEach((l,i)=>{const a=easeOut((t-i*.3)/1);ctx.globalAlpha=a;ctx.fillText(l,W/2,100+i*(f.size+6)+(1-a)*-20)});ctx.globalAlpha=1;
  const px=W/2-185,py=250,pw=370,ph=420;ctx.save();ctx.shadowColor='rgba(20,83,45,.4)';ctx.shadowBlur=24;ctx.fillStyle='#fff';rr(ctx,px-10,py-10,pw+20,ph+20,26);ctx.fill();ctx.restore();ctx.save();rr(ctx,px,py,pw,ph,18);ctx.clip();slides(S.photos,t,3.5,.8).forEach(o=>{ctx.globalAlpha=o.a;cover(ctx,o.img,px,py,pw,ph,1.05+.1*Math.min(1,o.lt/3.5),Math.sin(o.lt*.5)*.3,0)});ctx.restore();ctx.globalAlpha=1;
  fw.forEach(p=>{const sw=Math.sin(t*1.3+p.ph)*16;const bx=p.x,by=H;const tx=bx+sw,ty=H-p.h-120;ctx.strokeStyle='#15803d';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx+sw*.2,(by+ty)/2,tx,ty);ctx.stroke();
    ctx.save();ctx.translate(tx,ty);ctx.rotate(sw*.01+t*.2);ctx.fillStyle=p.c;for(let k=0;k<6;k++){ctx.rotate(TAU/6);ctx.beginPath();ctx.ellipse(p.sz*.8,0,p.sz*.8,p.sz*.45,0,0,TAU);ctx.fill()}ctx.fillStyle='#f59e0b';ctx.beginPath();ctx.arc(0,0,p.sz*.4,0,TAU);ctx.fill();ctx.restore()});
  ctx.font=`700 32px ${SANS}`;ctx.fillStyle='#14532d';ctx.fillText('🌼 '+(S.text.name||'')+' 🌼',W/2,705+Math.sin(t*2)*3);
}
})(),"gm-phool");
