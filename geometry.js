// A pair of parallel circles. Join equally spaced endpoints with twists ±θ.
// At normalized height t in [-1,1], r² = R²(cos²(θ/2)+t²sin²(θ/2)).
(() => {
  const drawing = document.querySelector('#wire'), slider = document.querySelector('#angle');
  const {sin,cos,PI,hypot} = Math, turn=2*PI, deg=PI/180;
  const R=147,H=126, elevation=17*deg, roll=14*deg;
  const project=(x,y,z)=>{
    const v=y*sin(elevation)-z*cos(elevation);
    return [277+x*cos(roll)-v*sin(roll),193+x*sin(roll)+v*cos(roll)];
  };
  const at=(a,t,r=R)=>project(r*cos(a),r*sin(a),H*t);
  const pt=([x,y])=>x.toFixed(2)+','+y.toFixed(2);
  const path=points=>'M'+points.map(pt).join('L');
  const arc=(t,r,start,end)=>path(Array.from({length:85},(_,i)=>at(start+(end-start)*i/84,t,r)));
  const line=(a,b)=>path([a,b]);
  const label=([x,y],s,dx,dy,color)=>'<text x="'+(x+dx)+'" y="'+(y+dy)+'" fill="'+color+'">'+s+'</text>';
  const dot=([x,y],r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="white" stroke="'+c+'" stroke-width="2.4"/>';
  function paint(){
    const angle=Number(slider.value), d=angle*deg/2, waist=R*cos(d);
    const violet='#7452bd', dark='#4c348d', gold='#bc7e23';
    let out='', front='', back='', shell='';
    for (let i=0;i<64;i++){
      const a=turn*i/64;
      for(const sign of [1,-1]){
        const s=at(a-sign*d,-1),e=at(a+sign*d,1);
        const mid=[(s[0]+e[0])/2,(s[1]+e[1])/2];
        if(sin(a-sign*d)>0)front+=line(s,mid);else back+=line(s,mid);
        if(sin(a+sign*d)>0)front+=line(mid,e);else back+=line(mid,e);
      }
    }
    // A translucent skin under the two families of straight rulings.
    for(let j=-40;j<40;j++){
      const ring=k=>arc(k/40,R*hypot(cos(d),k/40*sin(d)),0,turn);
      shell+=ring(j);
    }
    const axis=(p,q,name,x,y)=>'<path d="'+line(p,q)+'" stroke="#9084ad" stroke-width="1" marker-end="url(#tip)"/>'+label(q,name,x,y,'#766995');
    out+=axis(project(0,0,-187),project(0,0,186),'z',10,1);
    out+=axis(project(-216,-108,0),project(216,108,0),'x',10,4);
    out+=axis(project(165,-330,0),project(-178,356,0),'y',-18,8);
    out+='<path d="'+shell+'" stroke="url(#wash)" stroke-width="3.5"/>';
    out+='<path d="'+back+'" stroke="#8765cf" stroke-width=".92" opacity=".46"/>';
    out+='<path d="'+arc(0,waist,PI,turn)+'" stroke="'+dark+'" stroke-width="1.3" stroke-dasharray="4 4"/>';
    out+='<path d="'+front+'" stroke="url(#ink)" stroke-width="1.08" opacity=".93"/>';
    out+='<path d="'+arc(0,waist,0,PI)+'" stroke="'+dark+'" stroke-width="1.9"/>';
    for (const t of [-1,1]) {
      out+='<path d="'+arc(t,R,PI,turn)+'" stroke="'+violet+'" stroke-width="1.5" '+(t<0?'stroke-dasharray="5 4"':'')+'/>';
      out+='<path d="'+arc(t,R,0,PI)+'" stroke="'+dark+'" stroke-width="2.1"/>';
    }
    const a=at(PI/2-d,1),b=at(PI/2+d,-1);
    out+='<path d="'+line(a,b)+'" stroke="#fff" stroke-width="4" opacity=".89"/><path d="'+line(a,b)+'" stroke="'+gold+'" stroke-width="2.45"/>';
    out+=dot(a,4.7,gold)+dot(b,4.7,gold)+label(a,'A',16,11,'#925e10')+label(b,'B',-22,15,'#925e10');
    drawing.innerHTML=out;
    document.querySelector('#degrees').value=angle+'°';
    slider.setAttribute('aria-valuetext',angle+' 度');
    slider.style.setProperty('--amount',(100*(angle-slider.min)/(slider.max-slider.min))+'%');
  }
  slider.oninput=paint;
  document.querySelector('#reset').onclick=()=>{slider.value=slider.defaultValue;paint()};
  paint();
})();
