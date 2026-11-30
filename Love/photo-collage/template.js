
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
