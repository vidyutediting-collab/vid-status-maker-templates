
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
return __vsmH("Devotional/dev-shubh-aarti/template.js",(function(){
const fl=(()=>{const r=rng(55);return Array.from({length:32},()=>({x:r()*W,sp:50+r()*80,ph:r()*H,s:7+r()*9,sw:r()*TAU,rs:1+r()*3,c:['#f59e0b','#f97316','#fbbf24','#ea580c'][(r()*4)|0]}))})();
return function(ctx,t,S){
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7f1d1d');g.addColorStop(1,'#431407');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.save();ctx.translate(W/2,-40);ctx.rotate(Math.sin(t*.3)*.15);for(let i=0;i<14;i++){ctx.rotate(Math.PI/14*(i?1:0)+0);ctx.fillStyle=`rgba(255,210,100,${.1+.05*Math.sin(t*2+i)})`;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-45,1100);ctx.lineTo(45,1100);ctx.closePath();ctx.fill()}ctx.restore();
  const cx=W/2,cy=390;ctx.save();ctx.shadowColor='#fbbf24';ctx.shadowBlur=34;ctx.fillStyle='#fbbf24';rr(ctx,cx-200,cy-250,400,500,30);ctx.fill();ctx.restore();
  ctx.save();rr(ctx,cx-188,cy-238,376,476,22);ctx.clip();slides(S.photos,t,3.5,.8).forEach(o=>{ctx.globalAlpha=o.a;cover(ctx,o.img,cx-188,cy-238,376,476,1.06+.1*Math.min(1,o.lt/3.5),Math.sin(o.lt*.5)*.3,0)});ctx.globalAlpha=1;ctx.restore();
  ctx.strokeStyle='#fff3c4';ctx.lineWidth=3;ctx.setLineDash([6,10]);ctx.lineDashOffset=-t*20;rr(ctx,cx-212,cy-262,424,524,36);ctx.stroke();ctx.setLineDash([]);
  fl.forEach(p=>{const y=((t*p.sp+p.ph)%(H+60))-30;ctx.save();ctx.translate(p.x+Math.sin(t+p.sw)*26,y);ctx.rotate(t*p.rs*.4+p.sw);ctx.scale(1,Math.abs(Math.cos(t*p.rs+p.sw))*.6+.4);ctx.fillStyle=p.c;ctx.globalAlpha=.9;ctx.beginPath();ctx.ellipse(0,0,p.s,p.s*.7,0,0,TAU);ctx.fill();ctx.restore()});
  ctx.textAlign='center';ctx.textBaseline='middle';const f=fit(ctx,S.text.caption||'','italic 900 $px '+SERIF,470,2,66,28);ctx.font=`italic 900 ${f.size}px ${SERIF}`;
  const sc=easeOutBack(t/.9);ctx.save();ctx.translate(W/2,775);ctx.scale(sc,sc);f.lines.forEach((l,i)=>{const y=i*(f.size+4);const gg=ctx.createLinearGradient(0,y-30,0,y+30);gg.addColorStop(0,'#fffbe0');gg.addColorStop(1,'#fbbf24');ctx.shadowColor='#f59e0b';ctx.shadowBlur=24;ctx.fillStyle=gg;ctx.fillText(l,0,y)});ctx.restore();
  ctx.font=`600 28px ${SANS}`;ctx.fillStyle='#ffedd5';ctx.globalAlpha=easeOut((t-.6)/.8);ctx.fillText(S.text.name||'',W/2,880);ctx.globalAlpha=1;ctx.shadowBlur=0;
}
})(),"dev-shubh-aarti");
