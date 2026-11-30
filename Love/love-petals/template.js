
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
