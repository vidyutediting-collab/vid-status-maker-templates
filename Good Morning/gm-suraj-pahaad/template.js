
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
return __vsmH("Good Morning/gm-suraj-pahaad/template.js",(function(){
return function(ctx,t,S){
  const rise=easeOut(t/4.5);const sy=lerp(800,430,rise),cx=W/2;
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,lerp1('#1e1b4b','#38bdf8',rise));g.addColorStop(.6,lerp1('#7c2d12','#fde68a',rise));g.addColorStop(1,'#fbbf24');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  function lerp1(a,b,k){const pa=[1,3,5].map(i=>parseInt(a.substr(i,2),16)),pb=[1,3,5].map(i=>parseInt(b.substr(i,2),16));return 'rgb('+pa.map((v,i)=>Math.round(lerp(v,pb[i],k))).join(',')+')'}
  const gl=ctx.createRadialGradient(cx,sy,20,cx,sy,420);gl.addColorStop(0,'rgba(255,240,170,.8)');gl.addColorStop(1,'rgba(255,200,100,0)');ctx.fillStyle=gl;ctx.fillRect(0,0,W,H);
  ctx.save();ctx.beginPath();ctx.arc(cx,sy,115,0,TAU);ctx.clip();cover(ctx,S.photos[0],cx-115,sy-115,230,230,1.15,0,-.1);ctx.restore();ctx.strokeStyle='#fff7c2';ctx.lineWidth=6;ctx.shadowColor='#fbbf24';ctx.shadowBlur=30;ctx.beginPath();ctx.arc(cx,sy,118,0,TAU);ctx.stroke();ctx.shadowBlur=0;
  [['#fb923c',640,70,.25,.07],['#16a34a',720,90,.45,.05],['#166534',810,110,.8,.04]].forEach(([c,y,a,sp,fr],i)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,H);for(let x=0;x<=W;x+=20)ctx.lineTo(x,y-a*(.5+.5*Math.sin(x*fr*.15+i*2+t*sp*.3))-Math.abs(Math.sin(x*.012+i))*a*.6);ctx.lineTo(W,H);ctx.closePath();ctx.fill()});
  ctx.strokeStyle='#1f2937';ctx.lineWidth=2.5;ctx.lineCap='round';for(let i=0;i<4;i++){const x=((t*40+i*180)%(W+120))-60,y=180+i*50+Math.sin(t*2+i)*8,fl=Math.sin(t*9+i)*5;ctx.beginPath();ctx.moveTo(x-14,y-fl);ctx.quadraticCurveTo(x-6,y-8,x,y);ctx.quadraticCurveTo(x+6,y-8,x+14,y-fl);ctx.stroke()}
  ctx.textAlign='center';ctx.textBaseline='middle';const f=fit(ctx,S.text.caption||'','italic 800 $px '+SERIF,470,3,46,24);ctx.font=`italic 800 ${f.size}px ${SERIF}`;ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowBlur=16;
  f.lines.forEach((l,i)=>{const a=easeOut((t-1-i*.4)/1);ctx.globalAlpha=a;ctx.fillText(l,W/2,110+i*(f.size+6)+(1-a)*-18)});ctx.globalAlpha=easeOut((t-2)/1);ctx.font=`700 32px ${SANS}`;ctx.fillStyle='#fffbe6';ctx.fillText(S.text.name||'',W/2,900);ctx.globalAlpha=1;ctx.shadowBlur=0;
}
})(),"gm-suraj-pahaad");
