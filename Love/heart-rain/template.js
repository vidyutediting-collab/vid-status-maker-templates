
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
return __vsmH("Love/heart-rain/template.js",(function(){
const hr=(()=>{const r=rng(123);return Array.from({length:34},()=>({x:r()*W,sp:60+r()*120,ph:r()*H,s:10+r()*30,sw:r()*TAU,c:['#ff4d8d','#ff7aa8','#ffc2d9','#fff'][(r()*4)|0]}))})();
return function(ctx,t,S){
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ff5c8a');g.addColorStop(.5,'#c2185b');g.addColorStop(1,'#4a0a36');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  hr.forEach((h,i)=>{const y=((t*h.sp+h.ph)%(H+100))-50;ctx.save();ctx.globalAlpha=i%3?.45:.8;ctx.fillStyle=h.c;ctx.shadowColor=h.c;ctx.shadowBlur=14;ctx.translate(h.x+Math.sin(t*1.2+h.sw)*24,y);ctx.rotate(Math.sin(t+h.sw)*.4);heartPath(ctx,0,0,h.s/32);ctx.fill();ctx.restore()});
  const cx=W/2,cy=420;ctx.save();ctx.translate(cx,cy);ctx.rotate(-.06+Math.sin(t*.9)*.03);ctx.shadowColor='#ff4fd8';ctx.shadowBlur=40;ctx.fillStyle='#fff';rr(ctx,-210,-290,420,580,26);ctx.fill();ctx.shadowBlur=0;ctx.save();rr(ctx,-192,-272,384,470,14);ctx.clip();
  slides(S.photos,t,3.5,.8).forEach(o=>{ctx.globalAlpha=o.a;cover(ctx,o.img,-192,-272,384,470,1.05+.12*Math.min(1,o.lt/3.5),Math.sin(o.lt*.5)*.3,0)});ctx.globalAlpha=1;ctx.restore();
  const full=S.text.caption||'';const n=Math.min(full.length,Math.floor(t*9));const f=fit(ctx,full,'italic 700 $px '+SERIF,370,1,44,22);ctx.font=`italic 700 ${f.size}px ${SERIF}`;ctx.fillStyle='#b0124d';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(full.slice(0,n),0,236);ctx.restore();
  ctx.fillStyle='#fff';ctx.save();ctx.shadowColor='#fff';ctx.shadowBlur=14;for(let i=0;i<16;i++){const a=i*.9+t*.4;star(ctx,cx+Math.cos(a)*(250+(i%3)*10),cy+Math.sin(a*1.3)*(330),4+(i%3)*2,.5+.5*Math.sin(t*3+i))}ctx.restore();
  ctx.textAlign='center';ctx.font=`italic 800 46px ${SERIF}`;ctx.fillStyle='#fff';ctx.shadowColor='#ff2f87';ctx.shadowBlur=22;ctx.fillText('\u2665 '+(S.text.name||'')+' \u2665',W/2,H-70+Math.sin(t*2)*5);ctx.shadowBlur=0;
}
})(),"heart-rain");
