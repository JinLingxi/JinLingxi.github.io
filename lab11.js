// B003. The shared chord is the x-axis. The two sections lie in z=0 and y=0.
(()=>{
const {sin,cos,PI,hypot,sqrt,abs}=Math,rad=PI/180,ink='#584298',blue='#307695',gold='#b27e35';
const xy=p=>p.slice(0,2).map(t=>t.toFixed(2)).join(',');
function colorAttr(name,c){
 if(/^#[0-9a-f]{8}$/i.test(c))return name+'="'+c.slice(0,7)+'" '+name+'-opacity="'+(parseInt(c.slice(-2),16)/255).toFixed(3)+'"';
 return name+'="'+c+'"';
}
const path=(pts,color=ink,width=1.6,fill='none',dashed=false)=>'<path d="M'+pts.map(xy).join('L')+'" '+colorAttr('stroke',color)+' stroke-width="'+width+'" '+colorAttr('fill',fill)+' '+(dashed?'stroke-dasharray="4 4"':'')+'/>';
const dot=(p,c,r=3.2)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" fill="'+c+'" stroke="#fff" stroke-width="1.3"/>';
const tex8={"A":[7.472,6.808,0.0,"<use href=\"#texglyph0\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/>"],"B":[8.057,6.808,0.0,"<use href=\"#texglyph1\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/>"],"C":[7.833,6.808,0.0,"<use href=\"#texglyph2\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/>"],"M":[10.751,6.808,0.0,"<use href=\"#texglyph3\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/>"],"O":[7.876,6.808,0.0,"<use href=\"#texglyph4\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/>"],"I":[5.161,6.808,0.0,"<use href=\"#texglyph5\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/>"],"P":[7.78,6.808,0.0,"<use href=\"#texglyph6\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/>"],"O₁":[12.069,8.302,1.494,"<use href=\"#texglyph4\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/><use href=\"#texglyph7\" transform=\"matrix(6.9738,0,0,-6.9738,7.599,8.302)\"/>"],"O₂":[12.069,8.302,1.494,"<use href=\"#texglyph4\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,7.599,8.302)\"/>"],"F₁":[10.876,8.302,1.494,"<use href=\"#texglyph9\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/><use href=\"#texglyph7\" transform=\"matrix(6.9738,0,0,-6.9738,6.407,8.302)\"/>"],"F₂":[10.876,8.302,1.494,"<use href=\"#texglyph9\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,6.407,8.302)\"/>"],"R":[7.641,6.808,0.0,"<use href=\"#texglyph10\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/>"],"R₁":[12.034,8.302,1.494,"<use href=\"#texglyph10\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/><use href=\"#texglyph7\" transform=\"matrix(6.9738,0,0,-6.9738,7.565,8.302)\"/>"],"R₂":[12.034,8.302,1.494,"<use href=\"#texglyph10\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,7.565,8.302)\"/>"],"L":[6.78,6.808,0.0,"<use href=\"#texglyph11\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/>"],"AB":[15.529,6.808,0.0,"<use href=\"#texglyph0\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/><use href=\"#texglyph1\" transform=\"matrix(9.9626,0,0,-9.9626,7.4719507,6.808)\"/>"],"O₁M":[22.82,8.302,1.494,"<use href=\"#texglyph4\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/><use href=\"#texglyph7\" transform=\"matrix(6.9738,0,0,-6.9738,7.599,8.302)\"/><use href=\"#texglyph3\" transform=\"matrix(9.9626,0,0,-9.9626,12.069,6.808)\"/>"],"O₂M":[22.82,8.302,1.494,"<use href=\"#texglyph4\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,7.599,8.302)\"/><use href=\"#texglyph3\" transform=\"matrix(9.9626,0,0,-9.9626,12.069,6.808)\"/>"],"L²/4":[21.212,11.098,2.491,"<use href=\"#texglyph11\" transform=\"matrix(9.9626,0,0,-9.9626,0,8.606999)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,6.78,4.4939997)\"/><use href=\"#texglyph12\" transform=\"matrix(9.9626,0,0,-9.9626,11.25,8.606999)\"/><use href=\"#texglyph13\" transform=\"matrix(9.9626,0,0,-9.9626,16.230999,8.606999)\"/>"],"AM²":[22.693,8.608,0.0,"<use href=\"#texglyph0\" transform=\"matrix(9.9626,0,0,-9.9626,0,8.608)\"/><use href=\"#texglyph3\" transform=\"matrix(9.9626,0,0,-9.9626,7.4719507,8.608)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,18.223,4.495)\"/>"],"R₁ ≈":[22.55,8.302,1.494,"<use href=\"#texglyph10\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/><use href=\"#texglyph7\" transform=\"matrix(6.9738,0,0,-6.9738,7.565,8.302)\"/><use href=\"#texglyph14\" transform=\"matrix(9.9626,0,0,-9.9626,14.801001,6.808)\"/>"],"R₂ ≈":[22.55,8.302,1.494,"<use href=\"#texglyph10\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,7.565,8.302)\"/><use href=\"#texglyph14\" transform=\"matrix(9.9626,0,0,-9.9626,14.801001,6.808)\"/>"],"R ≈":[18.158,6.808,0.0,"<use href=\"#texglyph10\" transform=\"matrix(9.9626,0,0,-9.9626,0,6.808)\"/><use href=\"#texglyph14\" transform=\"matrix(9.9626,0,0,-9.9626,10.409,6.808)\"/>"],"OM² = O₁M² + O₂M²":[103.135,10.102,1.494,"<use href=\"#texglyph4\" transform=\"matrix(9.9626,0,0,-9.9626,0,8.608)\"/><use href=\"#texglyph3\" transform=\"matrix(9.9626,0,0,-9.9626,7.8804166,8.608)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,18.627,4.4940006)\"/><use href=\"#texglyph15\" transform=\"matrix(9.9626,0,0,-9.9626,25.864,8.608)\"/><use href=\"#texglyph4\" transform=\"matrix(9.9626,0,0,-9.9626,36.38,8.608)\"/><use href=\"#texglyph7\" transform=\"matrix(6.9738,0,0,-6.9738,43.979,10.102)\"/><use href=\"#texglyph3\" transform=\"matrix(9.9626,0,0,-9.9626,48.449,8.608)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,59.2,4.4940006)\"/><use href=\"#texglyph16\" transform=\"matrix(9.9626,0,0,-9.9626,65.883,8.608)\"/><use href=\"#texglyph4\" transform=\"matrix(9.9626,0,0,-9.9626,75.846,8.608)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,83.445,10.102)\"/><use href=\"#texglyph3\" transform=\"matrix(9.9626,0,0,-9.9626,87.915,8.608)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,98.666,4.4940006)\"/>"],"O₁M² = R₁² − AM²":[87.553,11.071,2.463,"<use href=\"#texglyph4\" transform=\"matrix(9.9626,0,0,-9.9626,0,8.608)\"/><use href=\"#texglyph7\" transform=\"matrix(6.9738,0,0,-6.9738,7.599,10.102)\"/><use href=\"#texglyph3\" transform=\"matrix(9.9626,0,0,-9.9626,12.069,8.608)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,22.82,4.495)\"/><use href=\"#texglyph15\" transform=\"matrix(9.9626,0,0,-9.9626,30.057,8.608)\"/><use href=\"#texglyph10\" transform=\"matrix(9.9626,0,0,-9.9626,40.572999,8.608)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,48.213998,4.495)\"/><use href=\"#texglyph7\" transform=\"matrix(6.9738,0,0,-6.9738,48.136999,11.071)\"/><use href=\"#texglyph17\" transform=\"matrix(9.9626,0,0,-9.9626,54.898,8.608)\"/><use href=\"#texglyph0\" transform=\"matrix(9.9626,0,0,-9.9626,64.86,8.608)\"/><use href=\"#texglyph3\" transform=\"matrix(9.9626,0,0,-9.9626,72.331958,8.608)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,83.083,4.495)\"/>"],"O₂M² = R₂² − AM²":[87.553,11.071,2.463,"<use href=\"#texglyph4\" transform=\"matrix(9.9626,0,0,-9.9626,0,8.608)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,7.599,10.102)\"/><use href=\"#texglyph3\" transform=\"matrix(9.9626,0,0,-9.9626,12.069,8.608)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,22.82,4.495)\"/><use href=\"#texglyph15\" transform=\"matrix(9.9626,0,0,-9.9626,30.057,8.608)\"/><use href=\"#texglyph10\" transform=\"matrix(9.9626,0,0,-9.9626,40.572999,8.608)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,48.213998,4.495)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,48.136999,11.071)\"/><use href=\"#texglyph17\" transform=\"matrix(9.9626,0,0,-9.9626,54.898,8.608)\"/><use href=\"#texglyph0\" transform=\"matrix(9.9626,0,0,-9.9626,64.86,8.608)\"/><use href=\"#texglyph3\" transform=\"matrix(9.9626,0,0,-9.9626,72.331958,8.608)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,83.083,4.495)\"/>"],"R² = OM² + AM²":[83.36,9.438,0.83,"<use href=\"#texglyph10\" transform=\"matrix(9.9626,0,0,-9.9626,0,8.608)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,7.641,4.494)\"/><use href=\"#texglyph15\" transform=\"matrix(9.9626,0,0,-9.9626,14.878,8.608)\"/><use href=\"#texglyph4\" transform=\"matrix(9.9626,0,0,-9.9626,25.394001,8.608)\"/><use href=\"#texglyph3\" transform=\"matrix(9.9626,0,0,-9.9626,33.274419,8.608)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,44.022005,4.494)\"/><use href=\"#texglyph16\" transform=\"matrix(9.9626,0,0,-9.9626,50.705,8.608)\"/><use href=\"#texglyph0\" transform=\"matrix(9.9626,0,0,-9.9626,60.667,8.608)\"/><use href=\"#texglyph3\" transform=\"matrix(9.9626,0,0,-9.9626,68.13895,8.608)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,78.891,4.494)\"/>"],"R² = R₁² + R₂² − L²/4":[87.609,21.683,6.834,"<use href=\"#texglyph10\" transform=\"matrix(9.9626,0,0,-9.9626,0,14.849001)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,7.641,10.736)\"/><use href=\"#texglyph15\" transform=\"matrix(9.9626,0,0,-9.9626,14.878,14.849)\"/><use href=\"#texglyph10\" transform=\"matrix(9.9626,0,0,-9.9626,25.394001,14.849)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,33.036005,10.736)\"/><use href=\"#texglyph7\" transform=\"matrix(6.9738,0,0,-6.9738,32.959005,17.312)\"/><use href=\"#texglyph16\" transform=\"matrix(9.9626,0,0,-9.9626,39.719,14.849)\"/><use href=\"#texglyph10\" transform=\"matrix(9.9626,0,0,-9.9626,49.682004,14.849)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,57.323,10.736)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,57.246004,17.312)\"/><use href=\"#texglyph17\" transform=\"matrix(9.9626,0,0,-9.9626,64.006008,14.849)\"/><use href=\"#texglyph11\" transform=\"matrix(9.9626,0,0,-9.9626,75.164,8.109)\"/><use href=\"#texglyph8\" transform=\"matrix(6.9738,0,0,-6.9738,81.945,4.4939997)\"/><path transform=\"matrix(1,0,0,-1,75.164,12.358001)\" stroke-width=\".398\" stroke=\"currentColor\" fill=\"none\" d=\"M0 0H11.25\"/><use href=\"#texglyph13\" transform=\"matrix(9.9626,0,0,-9.9626,78.299,21.683)\"/>"]};
const formula8=s=>{
 const [w,h,d,g]=tex8[s];
 return '<svg class="math8 depth'+Math.round(d*1000)+'" role="img" aria-label="'+s+'" width="'+w/10+'em" height="'+h/10+'em" viewBox="0 0 '+w+' '+h+'">'+g+'</svg>'
};
const text8=(p,s,c=ink,size=16)=>{
 const [w,h,d,g]=tex8[s],scale=size/9.96;
 const trans='translate('+(p[0]-w*scale/2)+' '+(p[1]-(h-d)*scale)+') scale('+scale+')';
 return '<g transform="'+trans+'" fill="white" stroke="white" stroke-width=".14" stroke-linejoin="round">'+g+'</g><g transform="'+trans+'" fill="'+c+'">'+g+'</g>'
};
const panel8=$('.params8');
if(panel8){
 const typeset=(el,re)=>{el.innerHTML=el.innerHTML.replace(re,t=>formula8(t))};
 panel8.querySelectorAll('p i').forEach(e=>e.outerHTML=formula8(e.textContent));
 const eq=panel8.querySelector('.eq8');eq.innerHTML=formula8(eq.textContent);
 panel8.querySelectorAll('label').forEach(el=>{
  const node=el.firstChild,s=node.textContent.trim().split('　');
  node.textContent=s[0];node.after(document.createRange().createContextualFragment(formula8(s[1])))
 });
 typeset(panel8.querySelector('summary'),/L²\/4/g);
 panel8.querySelectorAll('details p').forEach(e=>typeset(e,/OM² = O₁M² \+ O₂M²|O₁M² = R₁² − AM²|O₂M² = R₂² − AM²|R² = OM² \+ AM²|AM²|L²\/4|O₁|O₂|AB|M|O/g));
}
const ring=(p,r,c,fill='none',w=1.6)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" '+colorAttr('fill',fill)+' stroke="'+c+'" stroke-width="'+w+'"/>';
const sample=(f,n=112)=>Array.from({length:n+1},(_,i)=>f(2*PI*i/n));
for(const root of $$('[data-space]')){
 const main=root.dataset.space==='home',id='globe-'+root.dataset.space,svg=root.querySelector('svg.space8'),spin=root.querySelector('[data-spin]');
 const controls=root.querySelectorAll('[data-layer],[data-param]');
 let angle=-48,el=29,anim=0,drag,last=0;
 const camBtn=$('#view11'), angles=$('#angles11'), yaw11=$('#yaw11'), pitch11=$('#pitch11');
 camBtn.onclick=()=>{
  angles.hidden=!angles.hidden;
  camBtn.setAttribute('aria-expanded',String(!angles.hidden));
 };
 function syncView(){
  const deg=Math.round(angle),a=deg>180||deg<-180?((deg+180)%360+360)%360-180:deg;
  for(const [ctl,val,node] of [[yaw11,a,$('#yawval11')],[pitch11,Math.round(el),$('#pitchval11')]]){
   ctl.value=val;node.textContent=val+'°';ctl.setAttribute('aria-valuetext',val+'°');
   ctl.style.setProperty('--amount',(val-ctl.min)*100/(ctl.max-ctl.min)+'%')
  }
 }
 yaw11.oninput=pitch11.oninput=()=>{stop();adjust(+yaw11.value,+pitch11.value)};
 function paint(){
  syncView();
  const config={L:2,u:1.6,v:2.2,sphere:true,discs:true,faces:false,lines:true};
  controls.forEach(a=>{if(a.dataset.layer)config[a.dataset.layer]=a.checked;else{a.style.setProperty('--amount',100*(a.value-a.min)/(a.max-a.min)+'%');config[a.dataset.param]=+a.value;a.nextElementSibling.value=(+a.value).toFixed(1)}});
  const {L,u,v}=config,h=L/2,r=hypot(h,u,v),r1=hypot(h,u),r2=hypot(h,v),k=165/r;
  const ca=cos(angle*rad),sa=sin(angle*rad),cb=cos(el*rad),sb=sin(el*rad);
  function pr(x,y,z){y-=u;z-=v;const a=x*sa-y*ca;return [270+k*(x*ca+y*sa),185+k*(a*sb-z*cb),k*(a*cb+z*sb)]}
  const A=pr(-h,0,0),B=pr(h,0,0),M=pr(0,0,0),C=pr(0,u+r1,0),P=pr(0,0,v+r2),O=pr(0,u,v),I=pr(0,u,0),J=pr(0,0,v);
  let s='<defs><radialGradient id="'+id+'" cx="36%" cy="29%" r="75%"><stop stop-color="#ffffff"/><stop offset=".55" stop-color="#f2f3ff"/><stop offset="1" stop-color="#dfdafa"/></radialGradient></defs>';
  function arc(pts,c,w){
   let out='',p=[pts[0]];
   for(let i=1;i<pts.length;i++){
    p.push(pts[i]);
    if((pts[i][2]>=0)!==(pts[i-1][2]>=0)||i===pts.length-1){
     const hidden=config.sphere&&pts[i-1][2]<0;
     out+=path(p,hidden?c+'88':c,hidden?w*.76:w,'none',hidden);p=[pts[i]]
    }
   }return out
  }
  if(config.sphere){
   s+=ring(O,165,'#988aca','url(#'+id+')',1.25);
   for(const a of [0,PI/2])s+=arc(sample(t=>pr(r*cos(t)*cos(a),u+r*cos(t)*sin(a),v+r*sin(t))),'#c6c0dc',.85);
   s+=arc(sample(t=>pr(r*cos(t),u+r*sin(t),v)),'#b1a7ce',1);
  }
  if(config.discs){
   const c1=sample(t=>pr(r1*cos(t),u+r1*sin(t),0),160),c2=sample(t=>pr(r2*cos(t),0,v+r2*sin(t)),160);
   s+=path(c1,'none',0,'#9470dc33')+path(c2,'none',0,'#7ec6dc38')+arc(c1,ink,2.1)+arc(c2,blue,2.1);
  }
  if(config.faces)s+=path([A,C,B,A,P,B],'#443d67',1.45,'#7561b816')+path([C,P],'#443d67',1.45);
  if(config.lines){
   s+=path([M,I,O,J,M],'#6a6485',1.55,'none',true)+path([I,A],ink,1.8)+path([J,A],blue,1.8)+path([A,O],'#534565',1.6)+path([O,M],'#696183',1.1,'none',true);
  }
  s+=path([A,B],gold,3.6);
  const labels=[[A,'A',gold],[B,'B',gold],[O,'O','#453671']];
  if(config.lines)labels.push([M,'M',gold],[I,'O₁',ink],[J,'O₂',blue]);
  if(config.faces)labels.push([C,'C',ink],[P,'P',blue]);
  const placed=[];
  for(const [p,t,c] of labels){
   s+=dot(p,c,4);
   let best=null,score=-1e4;
   for(let i=0;i<16;i++){
    const a=i*PI/8,q=[p[0]+17*cos(a),p[1]+17*sin(a)];
    const dist=(r)=>hypot(q[0]-r[0],q[1]-r[1]);
    let val=cos(a)*(p[0]-270)/165+sin(a)*(p[1]-185)/165;
    for(const [other] of labels)val-=Math.max(0,17-dist(other))*3;
    for(const other of placed)val-=Math.max(0,24-dist(other))*4;
    if(q[1]<10||q[1]>360)val-=100;
    if(val>score){score=val;best=q}
   }
   placed.push(best);s+=text8([best[0],best[1]+6],t,c,18)
  }
  svg.innerHTML=s;
  if(!main)root.querySelector('[data-values]').innerHTML='<span>'+formula8('R₁ ≈')+' '+r1.toFixed(2)+'</span><span>'+formula8('R₂ ≈')+' '+r2.toFixed(2)+'</span><b>'+formula8('R ≈')+' '+r.toFixed(2)+'</b>';
 }
 function stop(){if(anim)cancelAnimationFrame(anim);anim=0;if(spin){spin.textContent='▷ 自动旋转';spin.setAttribute('aria-pressed','false')}}
 function frame(now){
  if(!root.getClientRects().length){stop();return}
  if(now-last>=32){angle=(angle+Math.min(now-last,64)*.018)%360;last=now;paint()}
  anim=requestAnimationFrame(frame)
 }
 if(spin)spin.onclick=()=>{if(anim)stop();else{spin.textContent='Ⅱ 暂停旋转';spin.setAttribute('aria-pressed','true');last=performance.now();anim=requestAnimationFrame(frame)}};
 controls.forEach(a=>a.oninput=paint);
 const adjust=(a,b)=>{angle=a;el=Math.min(88,Math.max(-88,b));paint()};
 svg.onpointerdown=e=>{if(e.button!==0)return;stop();svg.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,angle,el]};
 svg.onpointermove=e=>{if(drag)adjust(drag[2]+(e.clientX-drag[0])*.45,drag[3]+(e.clientY-drag[1])*.4)};
 svg.onpointerup=svg.onpointercancel=svg.onlostpointercapture=()=>drag=null;
 svg.onkeydown=e=>{if(e.key.startsWith('Arrow')){stop();e.preventDefault();adjust(angle+6*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),el+6*((e.key==='ArrowUp')-(e.key==='ArrowDown')))}};
 root.querySelector('[data-reset]').onclick=()=>{stop();controls.forEach(c=>{if(c.type==='checkbox')c.checked=c.defaultChecked;else c.value=c.defaultValue});adjust(-48,29)};
 paint()
}
;(()=>{
const grid=$('.gallerygrid');
if(!grid)return;
const dlg=$('#demo8'), big=$('#mc-scene'), rotate=$('#mc-spin'), inputs=[...dlg.querySelectorAll('input')];
const [param,yaw,pitch]=inputs, fmt=n=>n.toFixed(2), distance=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]);
// All curves are computed in model coordinates. Only project the points; keep the TeX labels upright.
function planar(turn,tilt){
 const a=turn*rad,b=tilt*rad,ca=cos(a),sa=sin(a),cb=cos(b);
 const scale=Math.min(1,114/(174*abs(sa)+109*abs(ca)));
 return ([x,y])=>{
  const u=scale*((x-200)*ca-(y-126)*sa),v=scale*((x-200)*sa+(y-126)*ca);
  const k=1/(1+v*sin(b)/940);
  return [200+k*u,126+k*cb*v]
 };
}
function spatial(turn,tilt,scale){
 const a=turn*rad,b=tilt*rad;
 return (x,y,z)=>[200+scale*(x*cos(a)-y*sin(a)),126+scale*((x*sin(a)+y*cos(a))*sin(b)-z*cos(b))];
}
function marks(list){
 const taken=[];
 return list.map(([p,s,dx,dy,col=ink])=>{
  let best,score=-Infinity;
  for(let i=0;i<24;i++){
   const a=2*PI*i/24,q=[p[0]+17*cos(a),p[1]+17*sin(a)];
   if(q[0]<12||q[0]>388||q[1]<10||q[1]>242)continue;
   let n=cos(a)*dx+sin(a)*dy;
   for(const v of taken)n-=Math.max(0,24-distance(v,q))*5;
   for(const [v] of list)n-=Math.max(0,16-distance(v,q))*4;
   if(n>score){best=q;score=n}
  }
  best=best||[200,126];taken.push(best);
  return dot(p,col)+text8([best[0],best[1]+5],s,col,16)
 }).join('');
}
const axes=f=>path([[23,126],[377,126]].map(f),'#bdb7ce',1)+path([[200,16],[200,236]].map(f),'#bdb7ce',1);
function cone(a,turn,tilt){
 const t=.12+.8*a,m=.44,k=m*hypot(1,t)/hypot(1,m),sc=53;
 const project=spatial(turn,tilt,sc),f=(x,y,z)=>project(x,y,1.65-z),bottom=b=>f(1.452*cos(b),1.452*sin(b),3.3);
 const ellipse=sample(b=>{const z=1/(1-m*t*cos(b));return f(m*z*cos(b),m*z*sin(b),z)});
 const edge=m*Math.tan(tilt*rad);
 let s=path(sample(bottom),'#9689b5',1.15,'#c6b1ea12')+path([f(0,0,0),f(0,0,3.3)],'#aaa0b8',1,'none',true);
 if(abs(edge)<1){
  const w=Math.asin(-edge);
  s+=path([bottom(w-turn*rad),f(0,0,0),bottom(PI-w-turn*rad)],ink,1.5)
 }
 const labels=[];
 for(const z of [1/(1+k),1/(1-k)]){
  const r=z*m/hypot(1,m),x=t*(z-1)/(1+t*t),F=f(x,0,1+t*x),C=f(0,0,z);
  s+=ring(C,sc*r,'#5495ab','#b6e1ed55',1.3)+path([C,F],blue,1,'none',true)+dot(C,blue,2);
  const h=z/(1+m*m);
  s+=path(sample(b=>f(m*h*cos(b),m*h*sin(b),h)),'#78adbc',.85,'none',true);
  labels.push([F,z<1?'F₁':'F₂',z<1?-1:1,-.5,gold])
 }
 const q=(x,y)=>f(x,y,1+t*x);
 s+=path([q(-.72,-.67),q(.89,-.67),q(.89,.67),q(-.72,.67),q(-.72,-.67)],'#ac95cf',1,'#bca2ec30')+path(ellipse,ink,2.3);
 return [s+marks(labels),(Math.atan(t)/rad).toFixed(1)+'°','两球半径　'+fmt(m/(1+k)/hypot(1,m))+' · '+fmt(m/(1-k)/hypot(1,m))]
}
function incircle(a,turn,tilt){
 const f=planar(turn,tilt),A=[100+190*a,27],B=[42,219],C=[358,219],b=distance(A,C),c=distance(A,B),d=316+b+c;
 const I=[(316*A[0]+42*b+358*c)/d,219-316*192/d],r=219-I[1];
 let s=path([A,B,C,A].map(f),ink,1.9)+path(sample(u=>f([I[0]+r*cos(u),I[1]+r*sin(u)])),blue,1.6,'#c2dfea40');
 for(const [p,q] of [[A,B],[B,C],[C,A]]){
  const x=q[0]-p[0],y=q[1]-p[1],l=((I[0]-p[0])*x+(I[1]-p[1])*y)/(x*x+y*y),D=[p[0]+l*x,p[1]+l*y];
  s+=path([f(p),f(I)],'#9c8ac5',1.15)+path([f(I),f(D)],gold,1.45,'none',true)+dot(f(D),gold)
 }
 return [s+marks([[f(A),'A',0,-1],[f(B),'B',-1,1],[f(C),'C',1,1],[f(I),'I',1,-.45]]),Math.round(100*a)+'%','底边长为 10 时，内切圆半径 ≈ '+fmt(r/31.6)]
}
function foci(a,turn,tilt,hyper){
 const f=planar(turn,tilt),t=hyper?(a-.5)*2:2*PI*a;
 const scale=hyper?21:30,c=hyper?105:120,A=[200-c,126],B=[200+c,126];
 const curve=(u,b=1)=>hyper?[200+b*63*Math.cosh(u),126-84*Math.sinh(u)]:[200+150*cos(u),126-90*sin(u)];
 const P=curve(t),u=distance(P,A)/scale,v=distance(P,B)/scale;
 let s=axes(f);
 if(hyper)for(const b of [-1,1]){
  s+=path([[117,126+b*110.67],[283,126-b*110.67]].map(f),'#b8a4d1',1,'none',true)+path(sample(w=>f(curve((w/PI-1)*1.08,b))),ink,2)
 }else s+=path(sample(w=>f(curve(w))),ink,2,'#c7b7f31a');
 s+=path([f(A),f(P)],blue,2)+path([f(P),f(B)],gold,2);
 s+=marks([[f(A),'F₁',0,1,blue],[f(B),'F₂',0,1,gold],[f(P),'P',1,-.8,ink]]);
 return [s,hyper?fmt(t):Math.round(t/rad)+'°',fmt(u)+(hyper?' − ':' + ')+fmt(v)+' = '+fmt(hyper?u-v:u+v)]
}
function prism(a,turn,tilt){
 const f=spatial(turn,tilt,62),corners=[[-1,-1],[1,-1],[1,1],[-1,1]],h=.08+.84*a;
 const square=z=>corners.map(([x,y])=>f(x,y,z)).concat([f(-1,-1,z)]);
 const T=square(1),B=square(-1),slice=square(2*h-1);
 const front=[-cos(turn*rad),sin(turn*rad),cos(turn*rad),-sin(turn*rad)];
 let s=path(tilt>=0?T:B,'none',0,'#c9bbf12e'),edges='';
 for(let i=0;i<4;i++){
  for(const [p,q,back] of [[T[i],T[i+1],tilt<0&&front[i]<0],[B[i],B[i+1],tilt>=0&&front[i]<0],[T[i],B[i],front[i]<0&&front[(i+3)%4]<0]]){
   if(back)s+=path([p,q],'#aa9ac9',1.1,'none',true);else edges+=path([p,q],ink,1.6)
  }
 }
 s+=path(slice,blue,2,'#9cd4e886')+edges+slice.slice(0,4).map(v=>dot(v,blue)).join('');
 return [s,Math.round(h*100)+'%','截面面积 ÷ 底面积 = 1']
}
function secant(a,turn,tilt){
 const f=planar(turn,tilt),P=[29,126],O=[253,126],r=94,ang=(a-.5)*.77,h=224*cos(ang),d=sqrt(r*r-(224*sin(ang))**2);
 const F=l=>[29+l*cos(ang),126+l*sin(ang)],A=[253-r*r/224,126-r*sqrt(1-(r/224)**2)],B=F(h-d),C=F(h+d);
 const s=path(sample(b=>f([O[0]+r*cos(b),O[1]+r*sin(b)])),ink,1.9,'#c6bbea25')+path([P,A,O].map(f),blue,1.8)+path([P,O].map(f),'#b1a5c9',1,'none',true)+path([P,C].map(f),gold,1.8);
 return [s+marks([[f(P),'P',-.6,1],[f(O),'O',1,-.5],[f(A),'A',0,-1,blue],[f(B),'B',-.65,1,gold],[f(C),'C',1,-.65,gold]]),(ang/rad).toFixed(1)+'°','PB × PC = PA² ≈ '+fmt((h-d)*(h+d)/(r*r))+'（半径为 1）']
}
const examples=[
 ['空间几何','丹德林双球与椭圆','截面倾角','两个球都与圆锥面和截平面相切。它们与截平面的切点 F₁、F₂，恰好是椭圆的两个焦点。',cone,65,29,18],
 ['平面几何','三角形内心与三个切点','顶点位置','改变顶点 A 的位置，三条角平分线的交点 I 也随之移动。金色虚线表示 I 到三条边的距离，它们始终相等。',incircle,34,0,0],
 ['圆锥曲线','椭圆上的焦距和','动点角度','这条椭圆的长半轴为 5，短半轴为 3。沿椭圆移动 P，观察 PF₁ 和 PF₂ 的长度如何互补。',foci,16,0,0],
 ['空间几何','正四棱柱的平行截面','截面高度','用平行于底面的平面截正四棱柱。上下移动截面，观察它和底面的对应边。',prism,46,34,23],
 ['平面几何','圆的切线与割线','割线倾角','PA 与圆相切于 A，割线经过 P，与圆交于 B、C。改变割线方向，观察两个交点的移动。',secant,71,0,0],
 ['圆锥曲线','双曲线上的焦距差','动点参数','双曲线的实半轴为 3，虚半轴为 4。P 在右支上移动时，PF₁ 始终比 PF₂ 多 6。',(a,y,p)=>foci(a,y,p,true),84,0,0]
];
let active=0,anim=0,last=0,drag=null;
function render(){
 const [drawing,value,result]=examples[active][4](+param.value/100,+yaw.value,+pitch.value);
 big.innerHTML=drawing;
 const values=[value,yaw.value+'°',pitch.value+'°'];
 inputs.forEach((s,i)=>{
  s.nextElementSibling.value=values[i];s.setAttribute('aria-valuetext',values[i]);
  s.style.setProperty('--amount',(s.value-s.min)*100/(s.max-s.min)+'%')
 });
 $('#mc-readout').textContent=result;
}
function stop(){
 if(anim)cancelAnimationFrame(anim);anim=0;
 rotate.textContent='▷ 自动旋转';rotate.setAttribute('aria-pressed','false')
}
function reset(){
 stop();drag=null;inputs.forEach((s,i)=>s.value=examples[active][5+i]);render()
}
function select(i){
 active=i;
 const [category,title,label,note]=examples[i];
 $('#sampletitle').textContent=title;$('#samplecat').textContent='0'+(i+1)+'　/　'+category;
 big.setAttribute('aria-label',title+'，拖动或用方向键旋转和俯仰');
 $('#mc-caption').textContent=label;$('#mc-note').textContent=note;
 $('#mc-hint').textContent=category==='空间几何'?'拖动旋转和俯仰，或使用方向键':'左右旋转图面，上下改变俯仰角';
 reset()
}
function move(y,p){
 yaw.value=y>180||y< -180?((y+180)%360+360)%360-180:y;
 pitch.value=Math.max(-80,Math.min(80,p));render()
}
function animateGallery(now){
 if(!dlg.open||document.hidden){stop();return}
 if(now-last>=40){move(+yaw.value+Math.min(now-last,80)*.025,+pitch.value);last=now}
 anim=requestAnimationFrame(animateGallery)
}
rotate.onclick=()=>{
 if(anim){stop();return}
 rotate.textContent='Ⅱ 暂停旋转';rotate.setAttribute('aria-pressed','true');
 last=performance.now();anim=requestAnimationFrame(animateGallery)
};
$('#mc-reset').onclick=reset;
inputs.forEach(s=>s.oninput=()=>{if(s!==param)stop();render()});
big.onpointerdown=e=>{
 if(e.button!==0||drag)return;
 stop();big.setPointerCapture(e.pointerId);drag=[e.pointerId,e.clientX,e.clientY,+yaw.value,+pitch.value]
};
big.onpointermove=e=>{if(drag&&drag[0]===e.pointerId)move(drag[3]+(e.clientX-drag[1])*.6,drag[4]+(drag[2]-e.clientY)*.48)};
big.onpointerup=big.onpointercancel=big.onlostpointercapture=()=>drag=null;
big.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;
 e.preventDefault();stop();if(e.key==='Home'){reset();return}
 move(+yaw.value+5*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),+pitch.value+5*((e.key==='ArrowUp')-(e.key==='ArrowDown')))
};
dlg.addEventListener('close',()=>{stop();drag=null});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
examples.forEach(([category,title,label,note,draw,v,y,p],i)=>{
 const b=document.createElement('button');b.type='button';b.className='thumb8';b.dataset.group=category;
 b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-controls','demo8');
 b.innerHTML='<svg viewBox="0 0 400 252" aria-hidden="true">'+draw(v/100,y,p)[0]+'</svg><small>0'+(i+1)+'　/　'+category+'</small><strong>'+title+'　↗</strong>';
 b.onclick=()=>{select(i);show(dlg)};
 grid.append(b)
});
$$('[data-filter]').forEach(btn=>btn.onclick=()=>{
 $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));
 $$('.thumb8').forEach(b=>b.hidden=btn.dataset.filter!=='全部'&&b.dataset.group!==btn.dataset.filter)
});
for(const step of [-1,1])$(step===1?'#mc-next':'#mc-prev').onclick=()=>{
 const visible=$$('.thumb8').map((b,i)=>b.hidden?-1:i).filter(i=>i!==-1);
 select(visible[(visible.indexOf(active)+step+visible.length)%visible.length])
};
})();
})();
