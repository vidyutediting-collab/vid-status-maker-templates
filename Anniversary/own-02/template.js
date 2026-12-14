
return function(ctx,t,S){
const P=S.photos||[];const ph=P.length?P[0]:null;
if(ph)cover(ctx,ph,0,0,W,H,1,0,0);else{ctx.fillStyle='#0a0a14';ctx.fillRect(0,0,W,H)}
ctx.fillStyle='rgba(10,0,30,0.14)';ctx.fillRect(0,0,W,H);
const r=rng(77);
for(let i=0;i<40;i++){const x=r()*W,y=r()*H,ph2=r()*TAU,sz=3+r()*7,a=Math.pow(Math.max(0,Math.sin(t*2.2+ph2)),4);
 if(a>0.02){ctx.save();ctx.fillStyle='#fff8dc';ctx.shadowColor='#ffe08a';ctx.shadowBlur=12;star(ctx,x,y,sz,a);ctx.restore()}}
};
