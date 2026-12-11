/* Upscale | Creatieve Direct Mail — scroll header as a Wix custom element.
   Tag: <upscale-dm-header>. Built from the design prototype; edit the source, not this file. */
(()=>{
const BASE='https://imrd81.github.io/upscale-dm/';
const CSS=":host{display:block;width:100%;contain:layout style}\n.wrap{--bg:#E7E1DA;--ink:#2A3B47;--mint:#81EDB5;background:var(--bg);color:var(--ink);font:16px/1.55 Brockmann,\"Helvetica Neue\",Arial,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip;text-align:left}\n*{box-sizing:border-box}\np,h1,h2{color:inherit}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n.journey{height:calc(var(--vh,1vh)*480);position:relative}\n.stage{position:sticky;top:0;height:calc(var(--vh,1vh)*100);overflow:hidden;background:var(--bg);isolation:isolate}\n.layer{position:absolute;inset:0;pointer-events:none}\n#rings{z-index:1;width:100%;height:100%;image-rendering:pixelated;opacity:0;transform-origin:50% 60%}\n.clouds img{position:absolute;left:0;top:0;display:block;will-change:transform,opacity;user-select:none}\n/* Idle hover: a slow drift on top of the scroll position (uses the separate translate/rotate properties, so it never fights the scroll transform) */\n@keyframes drift{0%,100%{translate:0 0}50%{translate:7px -6px}}\n@keyframes bob{0%,100%{translate:0 0;rotate:0deg}33%{translate:3px -8px;rotate:2.5deg}66%{translate:-3px -3px;rotate:-2deg}}\n.clouds img{animation:drift 9s ease-in-out infinite}\n.clouds img:nth-child(2n){animation-duration:11s;animation-delay:-3s;animation-direction:reverse}\n.clouds img:nth-child(3n){animation-duration:13s;animation-delay:-6s}\n.shape,.dock-arrow{animation:bob 6s ease-in-out infinite}\n@keyframes bobSoft{0%,100%{translate:0 0;rotate:0deg}50%{translate:1px -3px;rotate:.6deg}}\n#s-arrow,.dock-arrow{animation:none} /* the arrow does not hover */\n#s-heart{animation-duration:5.5s;animation-delay:-4s}\n#s-star{animation-duration:6.5s;animation-delay:-1s;animation-direction:reverse}\n#rear{z-index:3}#front{z-index:6}\n\n\n.hero{position:absolute;z-index:2;top:15%;left:0;right:0;text-align:center;padding:0 6vw;will-change:transform,opacity}\n.hero .eyebrow{font-size:13px;text-transform:uppercase;letter-spacing:.19em;margin:0 0 17px;font-weight:400}\n.hero h1{font-size:clamp(44px,7.8vw,78px);letter-spacing:-.035em;line-height:1.0256;margin:0;font-weight:700;text-wrap:balance}\n@media(max-width:600px){.hero{top:17%}.hero .eyebrow{font-size:11px}.hero h1{font-size:clamp(54px,14.4vw,84px);line-height:.95}}\n\n.view{position:absolute;inset:0;z-index:5;pointer-events:none;perspective-origin:50% 50%}\n.scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}\n.g{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}\n.f{opacity:var(--bo,1);position:absolute;left:0;top:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background-size:100% 100%;box-shadow:inset 0 0 0 1px rgba(236,232,224,.5)}\n.f.edge{background:linear-gradient(#F3EFE8 0 28%,#D9D1C4 28% 72%,#F3EFE8 72%);box-shadow:none}.f.edge.v{background:linear-gradient(90deg,#F3EFE8 0 28%,#D9D1C4 28% 72%,#F3EFE8 72%)}\n.f::after{content:\"\";position:absolute;inset:0;background:#000;opacity:var(--sh,0)}\n.shadow{position:absolute;left:0;top:0;border-radius:50%;background:radial-gradient(closest-side,rgba(29,37,45,.38),rgba(29,37,45,0));backface-visibility:visible}\n.shape{position:absolute;left:0;top:0;display:block;opacity:0;backface-visibility:visible}\n\n.paper{position:absolute;left:0;top:0;transform-style:preserve-3d}\n.paper .side{opacity:var(--po,1);position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:#F5F5F4 url(assets/paper.webp);background-size:384px;box-shadow:0 1px 0 rgba(0,0,0,.04)}\n.paper .back{transform:rotateY(180deg)}\n.paper .front{container-type:inline-size;display:flex;align-items:center;box-shadow:0 30px 80px rgba(42,59,71,.18),0 2px 6px rgba(42,59,71,.08)}\n.copy{--k:1;width:100%;padding:0 9.3%;opacity:0;color:var(--ink)}\n.copy h2{margin:0 0 calc(3.4cqw*var(--k));font-weight:400;font-size:calc(4.6cqw*var(--k));line-height:1.18;letter-spacing:-.01em}\n.copy h2 b{font-weight:700;display:block}\n.copy p{text-wrap:pretty;margin:0 0 1.15em;font-size:calc(2.15cqw*var(--k));line-height:1.62;letter-spacing:.005em}\n.copy p:last-child{margin-bottom:0}\n.paper.tall .copy{padding:0 9%}\n.paper.tall .copy h2{font-size:calc(9cqw*var(--k));margin-bottom:calc(6cqw*var(--k))}\n.paper.tall .copy p{font-size:calc(max(14px,4.25cqw)*var(--k));line-height:1.5}\n\n.foot{position:absolute;z-index:8;bottom:20px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:12px;font-size:10px;letter-spacing:.13em;text-transform:uppercase;white-space:nowrap}\n.track{height:2px;width:86px;background:rgba(42,59,71,.18)}.track i{display:block;width:0;height:100%;background:var(--ink)}\n.reset{background:none;border:0;color:inherit;cursor:pointer;font:inherit;font-size:14px;padding:12px;min-width:44px;min-height:44px}\n.reset:focus-visible{outline:2px solid var(--ink);outline-offset:3px}\n\n.dock-arrow{position:absolute;left:0;top:0;z-index:9;display:none;pointer-events:none;transform-origin:50% 50%}\n.wrap{position:relative}\n#rings2{position:absolute;left:0;top:0;z-index:-1;pointer-events:none;image-rendering:pixelated}\n.after{position:relative;isolation:isolate;min-height:calc(var(--vh,1vh)*110);padding:clamp(70px,9vw,140px) clamp(24px,10vw,210px);background:var(--bg)}\n.after>*:not(canvas){position:relative}\n.after .small{font-size:11px;letter-spacing:.19em;text-transform:uppercase;margin:0 0 14px}\n.after h2{font-size:clamp(34px,4.2vw,60px);line-height:1.08;letter-spacing:-.03em;margin:0 0 clamp(28px,2.6vw,38px);max-width:11em;font-weight:700}\n.after p{max-width:34em;font-size:17px;text-wrap:pretty}\n.note{font-size:12px;opacity:.6;margin-top:40px}\n\n@media(prefers-reduced-motion:reduce){\n .journey{height:auto}.stage{position:relative;height:auto;min-height:calc(var(--vh,1vh)*100);padding:180px 0 80px}\n #rings,.clouds,.view .scene>*:not(.paper),.foot,#viewBack,#viewPaper,#viewFront{display:none}\n .view{position:relative;inset:auto}.scene{position:relative;left:auto;top:auto;width:auto;height:auto}\n .paper{position:relative!important;transform:none!important;margin:0 auto;width:min(900px,90vw)!important;height:auto!important}\n .paper .back{display:none}.paper .front{position:relative;padding:8% 0}.copy{opacity:1!important}\n}\n".split('url(assets/').join('url('+BASE+'assets/');
const HTML="<div class=\"wrap\"><section class=\"journey\" id=\"journey\" aria-label=\"Introductie\">\n <div class=\"stage\" id=\"stage\">\n  <canvas id=\"rings\" class=\"layer\" aria-hidden=\"true\"></canvas>\n  <div class=\"hero\" id=\"hero\">\n   <p class=\"eyebrow\">Upscale je brand. Met</p>\n   <h1>Creatieve<br>Direct Mail</h1>\n  </div>\n  <div class=\"layer clouds\" id=\"rear\" aria-hidden=\"true\"></div>\n  <div class=\"view\" id=\"view\">\n   <div class=\"scene\" id=\"scene\">\n    <div class=\"g\" id=\"box\">\n     <div class=\"shadow\" id=\"shadow\"></div>\n     <div class=\"g\" id=\"lid\"><div class=\"g\" id=\"flap\"></div></div>\n    </div>\n    <article class=\"paper\" id=\"paper\">\n     <div class=\"side back\"></div>\n     <div class=\"side front\">\n      <div class=\"copy\" id=\"copy\">\n       <h2>Concurrenten strooien <b>Jij landt</b></h2>\n       <p>Banners, e-mails en berichtjes op LinkedIn\u2026 ze zijn makkelijk te negeren. En AI is fantastisch. Je maakt snel honderden uitingen en funnels. Maar, dat doet je concurrent ook.</p>\n       <p>Onze creatieve direct mails belanden in de handen van mensen die je niet makkelijk bereikt. Tastbaar, persoonlijk en volledig in lijn met je merk. Zo kom je aan tafel bij de mensen die er voor jou toe doen.</p>\n      </div>\n     </div>\n    </article>\n   </div>\n  </div>\n  <div class=\"view\" id=\"viewBack\"><div class=\"scene\">\n   <img class=\"shape\" id=\"s-ring\" src=\"assets/ring.webp\" alt=\"\">\n   <img class=\"shape\" id=\"s-heart\" src=\"assets/heart.webp\" alt=\"\">\n  </div></div>\n  <div class=\"view\" id=\"viewPaper\"><div class=\"scene\" id=\"scenePaper\"></div></div>\n  <div class=\"view\" id=\"viewFront\"><div class=\"scene\">\n   <img class=\"shape\" id=\"s-arrow\" src=\"assets/pijl.webp\" alt=\"\">\n   <img class=\"shape\" id=\"s-star\" src=\"assets/ster.webp\" alt=\"\">\n  </div></div>\n  <div class=\"layer clouds\" id=\"front\" aria-hidden=\"true\"></div>\n  <div class=\"foot\"><span id=\"hint\">Scroll om te ontdekken \u2193</span><span class=\"track\"><i id=\"bar\"></i></span><button class=\"reset\" id=\"reset\" aria-label=\"Animatie opnieuw afspelen\">\u21ba</button></div>\n </div>\n</section>\n\n<section class=\"after\" id=\"hoe\">\n <canvas id=\"rings2\" aria-hidden=\"true\"></canvas>\n <p class=\"small\">Hoe?</p>\n <h2 id=\"hoeH\">Verstuur iets waar beslissers JA op zeggen</h2>\n <p>We vertalen jouw verhaal naar communicatie die raakt. We bedenken een vorm die niet te negeren is en zoeken een premium dat relevant is en niet zomaar wordt weggegooid.</p>\n</section>\n<img class=\"dock-arrow\" id=\"dockArrow\" src=\"assets/pijl.webp\" alt=\"\" aria-hidden=\"true\">\n</div>".split('src="assets/').join('src="'+BASE+'assets/');
function fonts(){if(document.getElementById('upscale-dm-fonts'))return;const st=document.createElement('style');st.id='upscale-dm-fonts';st.textContent=`@font-face{font-family:Brockmann;src:url(${BASE}fonts/brockmann-regular.woff2) format("woff2");font-weight:400;font-display:swap}@font-face{font-family:Brockmann;src:url(${BASE}fonts/brockmann-medium.woff2) format("woff2");font-weight:500;font-display:swap}@font-face{font-family:Brockmann;src:url(${BASE}fonts/brockmann-semibold.woff2) format("woff2");font-weight:600;font-display:swap}@font-face{font-family:Brockmann;src:url(${BASE}fonts/brockmann-bold.woff2) format("woff2");font-weight:700;font-display:swap}`;document.head.appendChild(st)}
class UpscaleDmHeader extends HTMLElement{
 connectedCallback(){
  if(this._on)return;this._on=true;fonts();
  const R=this.attachShadow({mode:'open'});R.innerHTML='<style>'+CSS+'</style>'+HTML;
  if(window.top!==window)R.querySelector('.wrap').style.setProperty('--vh',Math.min(window.innerHeight,screen.availHeight||900)/100+'px');
  init(R,this);
 }
}
function init(R,host){

const $=id=>R.getElementById(id);
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},range=(p,a,b)=>ease((p-a)/(b-a)),lerp=(a,b,t)=>a+(b-a)*t;
const bez=(a,b,c,d,t)=>{const n=1-t;return n*n*n*a+3*n*n*t*b+3*n*t*t*c+t*t*t*d};
const D2R=Math.PI/180;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- 4x4 matrices, column-major like CSS matrix3d ---------- */
const I=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
function mul(a,b){const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3]}return o}
const M=(...ms)=>ms.reduce((a,b)=>mul(a,b));
const T=(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1];
const S=(x,y,z)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1];
const RX=d=>{const c=Math.cos(d*D2R),s=Math.sin(d*D2R);return [1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]};
const RY=d=>{const c=Math.cos(d*D2R),s=Math.sin(d*D2R);return [c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]};
const RZ=d=>{const c=Math.cos(d*D2R),s=Math.sin(d*D2R);return [c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]};
const pt=(m,x,y,z)=>[m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]];
const dir=(m,x,y,z)=>{const v=[m[0]*x+m[4]*y+m[8]*z,m[1]*x+m[5]*y+m[9]*z,m[2]*x+m[6]*y+m[10]*z],l=Math.hypot(...v)||1;return v.map(a=>a/l)};
const css=m=>`matrix3d(${m.map(v=>+v.toFixed(5)).join(',')})`;
function quat(m){const t=m[0]+m[5]+m[10];let w,x,y,z;
 if(t>0){const s=Math.sqrt(t+1)*2;w=.25*s;x=(m[6]-m[9])/s;y=(m[8]-m[2])/s;z=(m[1]-m[4])/s}
 else if(m[0]>m[5]&&m[0]>m[10]){const s=Math.sqrt(1+m[0]-m[5]-m[10])*2;w=(m[6]-m[9])/s;x=.25*s;y=(m[4]+m[1])/s;z=(m[8]+m[2])/s}
 else if(m[5]>m[10]){const s=Math.sqrt(1+m[5]-m[0]-m[10])*2;w=(m[8]-m[2])/s;x=(m[4]+m[1])/s;y=.25*s;z=(m[9]+m[6])/s}
 else{const s=Math.sqrt(1+m[10]-m[0]-m[5])*2;w=(m[1]-m[4])/s;x=(m[8]+m[2])/s;y=(m[9]+m[6])/s;z=.25*s}return [w,x,y,z]}
function slerpToId(q,t){let [w,x,y,z]=q;if(w<0){w=-w;x=-x;y=-y;z=-z}const th=Math.acos(Math.min(1,w));if(th<1e-5)return [1,0,0,0];
 const s=Math.sin(th),a=Math.sin((1-t)*th)/s,b=Math.sin(t*th)/s;return [a*w+b,a*x,a*y,a*z]}
function qm([w,x,y,z]){return [1-2*(y*y+z*z),2*(x*y+z*w),2*(x*z-y*w),0, 2*(x*y-z*w),1-2*(x*x+z*z),2*(y*z+x*w),0, 2*(x*z+y*w),2*(y*z-x*w),1-2*(x*x+y*y),0, 0,0,0,1]}

/* ---------- The mailer: 23 x 13 x 3.6 units, built from the two dielines ---------- */
const W=380,Dp=220,H=60,FL=H*.9,TH=2.5; // TH: board thickness, 1.5 mm on the real 23 cm mailer (380 units = 230 mm)
const faces=[];
// tex is a texture name, or 'edge' for a cut edge of the board (light, with the flute visible in the middle)
function face(parent,tex,w,h,local,vertical){const e=document.createElement('div');e.className='f'+(tex==='edge'?' edge':'')+(vertical?' v':'');
 e.style.cssText=`width:${w}px;height:${h}px;margin:${-h/2}px 0 0 ${-w/2}px`+(tex==='edge'?'':`;background-image:url(${BASE}assets/${tex}.webp)`);
 e.style.transform=css(local);parent.appendChild(e);faces.push({e,g:parent.id,local});return e}
const box=$('box'),lid=$('lid'),flap=$('flap'),wi=W-2*TH,di=Dp-2*TH;
// Base: outer skin, inner skin one board thickness inside, and the cut edges on top of the walls
face(box,'bottom-out',W,Dp,M(T(0,H/2,0),RX(-90)));
face(box,'bottom-in',wi,di,M(T(0,H/2-TH,0),RX(90)));
face(box,'front-out',W,H,T(0,0,Dp/2));
face(box,'front-in',wi,H-TH,M(T(0,-TH/2,Dp/2-TH),RY(180)));
face(box,'back-out',W,H,M(T(0,0,-Dp/2),RY(180)));
face(box,'back-in',wi,H-TH,T(0,-TH/2,-Dp/2+TH));
face(box,'side-out',Dp,H,M(T(-W/2,0,0),RY(-90)));
face(box,'side-in',di,H-TH,M(T(-W/2+TH,-TH/2,0),RY(90)));
face(box,'side-out',Dp,H,M(T(W/2,0,0),RY(90)));
face(box,'side-in',di,H-TH,M(T(W/2-TH,-TH/2,0),RY(-90)));
face(box,'edge',W,TH,M(T(0,-H/2,Dp/2-TH/2),RX(90)));
face(box,'edge',W,TH,M(T(0,-H/2,-Dp/2+TH/2),RX(90)));
face(box,'edge',TH,di,M(T(-W/2+TH/2,-H/2,0),RX(90)),1);
face(box,'edge',TH,di,M(T(W/2-TH/2,-H/2,0),RX(90)),1);
// Lid: hinges on the back top edge; outer print reads from the free edge, as on the dieline
face(lid,'lid-out',W,Dp,M(T(0,-TH,Dp/2),RX(90),RZ(180)));
face(lid,'lid-in',W,Dp,M(T(0,0,Dp/2),RX(-90)));
face(lid,'edge',W,TH,T(0,-TH/2,Dp));
face(lid,'edge',Dp,TH,M(T(-W/2,-TH/2,Dp/2),RY(-90)));
face(lid,'edge',Dp,TH,M(T(W/2,-TH/2,Dp/2),RY(90)));
// Tuck flap, hinged on the lid's front edge
face(flap,'flap-out',W,FL,T(0,FL/2,TH/2));
face(flap,'flap-in',W,FL,M(T(0,FL/2,-TH/2),RY(180)));
face(flap,'edge',W,TH,M(T(0,FL,0),RX(-90)));
face(flap,'edge',FL,TH,M(T(-W/2,FL/2,0),RY(-90),RZ(90)));
face(flap,'edge',FL,TH,M(T(W/2,FL/2,0),RY(90),RZ(90)));
const shadow=$('shadow');

/* ---------- Clouds (design frame 1440 x 900, centre x, centre y, width) ---------- */
const CL=[
 ['cloud12','rear',515,470,215,-1],['cloud16','rear',690,555,270,-1],['cloud13','rear',1330,610,440,1],
 ['cloud11','front',120,640,540,-1],['cloud15','front',470,680,560,-1],['cloud14','front',400,800,240,-1],
 ['cloud17','front',880,650,500,1],['cloud18','front',1130,745,520,1]];
const clouds=CL.map(([src,layer,x,y,w,d])=>{const i=new Image();i.src=`${BASE}assets/${src}.webp`;i.alt='';$(layer).appendChild(i);return {i,x,y,w,d,front:layer==='front'}});
[...clouds].sort((a,b)=>Math.abs(b.x-720)-Math.abs(a.x-720)).forEach((c,i)=>{c.a=.07+i*.016});

/* ---------- Box path: [p, x, y, scale, pitch, yaw, roll] in the design frame ---------- */
const poses=[
 [0,   720,690,.26,-56,168,-14],
 [.13, 716,592,.46,-54,160,-15],
 [.22, 714,525,.7,-50,78,-15],
 [.30, 712,470,.98,-47,-8,-14],
 [.36, 750,458,1.2,-48,-46,-11],
 [.46, 880,480,1.52,-50,-92,-5],
 [.56, 1120,530,1.78,-52,-128,2],
 [.66, 1460,600,1.98,-54,-158,9],
 [.76, 1860,690,2.12,-56,-182,16],
 [1,  2900,900,2.4,-60,-230,28]];
function poseAt(t){t=clamp(t);let k=0;while(k<poses.length-2&&t>poses[k+1][0])k++;
 const a=poses[k],b=poses[k+1],pr=poses[Math.max(0,k-1)],nx=poses[Math.min(poses.length-1,k+2)],dt=b[0]-a[0],u=(t-a[0])/dt;
 const h00=2*u*u*u-3*u*u+1,h10=u*u*u-2*u*u+u,h01=-2*u*u*u+3*u*u,h11=u*u*u-u*u,v=[];
 for(let i=1;i<a.length;i++){const m0=(b[i]-pr[i])/(b[0]-pr[0]||1),m1=(nx[i]-a[i])/(nx[0]-a[0]||1);v.push(h00*a[i]+h10*dt*m0+h01*b[i]+h11*dt*m1)}
 return {x:v[0],y:v[1],s:v[2],pitch:v[3],yaw:v[4],roll:v[5]}}

/* ---------- Layout ---------- */
const stage=$('stage'),journey=$('journey'),view=$('view'),paper=$('paper'),copy=$('copy');
const wrap=R.querySelector('.wrap');
const docTop=el=>el.getBoundingClientRect().top+window.scrollY;
let manual=false;
function pin(){const jr=journey.getBoundingClientRect(),st=stage.style,vhh=stage.offsetHeight,max=journey.offsetHeight-vhh;
 if(!manual&&jr.top<-2&&jr.bottom>vhh+2&&Math.abs(stage.getBoundingClientRect().top)>2){manual=true;st.position='absolute';st.left='0';st.right='0'}
 if(manual)st.top=Math.min(max,Math.max(0,-jr.top))+'px'}
let vw=0,vh=0,s=1,oy=0,persp=1900,P={w:0,h:0,y:0,tall:false};
const X=x=>(x-720)*s,Y=y=>(y-450)*s+oy;
function boxMatrix(q){return M(T(X(q.x),Y(q.y),0),RZ(q.roll),RX(q.pitch),RY(q.yaw),S(q.s*s,q.s*s,q.s*s))}

function layout(){
 vw=stage.clientWidth;vh=stage.clientHeight;
 s=vw>=vh?Math.min(vw/1440,vh/900):Math.min(vw/640,vh/900);oy=vw>=vh?0:vh*.05;
 persp=Math.round(2300*Math.max(s,.55));for(const v of R.querySelectorAll('.view'))v.style.perspective=persp+'px';
 const tall=vw/vh<1;
 if(tall){const w=Math.min(vw*.88,vh*.74*.674,560);P={w,h:w/.674,y:vh*.03,tall}}
 else{const w=Math.min(980,vw*.66,vh*.66*1.644);P={w,h:w/1.644,y:vh*.065,tall}}
 paper.style.width=P.w+'px';paper.style.height=P.h+'px';paper.style.margin=`${-P.h/2}px 0 0 ${-P.w/2}px`;
 paper.classList.toggle('tall',tall);
 fitCopy();
 for(const c of clouds){c.i.style.width=c.w*s+'px'}
 drawRings();
 shapeTargets();
 last=-1;
}
function fitCopy(){copy.style.setProperty('--k',1);const front=copy.parentNode;let k=1;
 while(k>.62&&copy.scrollHeight>front.clientHeight*.86){k-=.04;copy.style.setProperty('--k',k)}}

/* ---------- Grain rings, drawn once per size from the supplied artwork's density profile ---------- */
const PROF=[1.00,1.00,.97,.96,.94,.88,.91,.88,.91,.90,.86,.86,.90,.88,.85,.83,.83,.84,.84,.84,.78,.82,.79,.79,.78,.76,.77,.73,.73,.72,.72,.74,.71,.68,.73,.69,.63,.65,.65,.64,.60,.61,.63,.60,.59,.58,.58,.57,.57,.52,.49,.52,.52,.52,.53,.49,.48,.47,.46,.43,.44,.46,.42,.37,.39,.40,.41,.40,.38,.35,.35,.34,.31,.33,.32,.30,.31,.30,.25,.27,.24,.24,.22,.25,.22,.21,.19,.20,.16,.17,.15,.14,.14,.12,.11,.10,.10,.10,.08,.07,.07,.06,.05,.02,.03,.02,.02,.01,.01,.00,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.00,.01,.01,.02,.03,.04,.05,.05,.07,.08,.09,.12,.13,.15,.16,.19,.19,.19,.21,.25,.25,.25,.29,.26,.30,.32,.32,.32,.36,.37,.40,.39,.42,.43,.45,.44,.46,.48,.51,.52,.55,.53,.57,.59,.58,.58,.62,.64,.65,.66,.67,.69,.71,.71,.73,.75,.76,.78,.78,.78,.82,.83,.85,.86,.87,.89,.91,.91,.91,.75,.66,.60,.53,.48,.43,.37,.29,.21,.05,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.01,.01,.02,.03,.03,.04,.05,.05,.07,.09,.11,.12,.15,.16,.17,.17,.19,.22,.22,.23,.27,.26,.28,.31,.32,.32,.35,.37,.37,.37,.40,.42,.43,.45,.46,.47,.48,.49,.52,.54,.54,.57,.57,.58,.60,.61,.63,.63,.67,.67,.69,.70,.72,.75,.72,.77,.77,.80,.81,.82,.83,.86,.87,.88,.90,.91,.91,.93,.84,.73,.63,.52,.42,.32,.19,.06,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.01,.01,.02,.03,.04,.05,.07,.09,.11,.13,.13,.15,.17,.18,.18,.23,.22,.26,.25,.26,.29,.31,.32,.33,.34,.33,.38,.39,.41,.41,.42,.44,.45,.47,.51,.52,.51,.55,.56,.57,.58,.61,.60,.63,.64,.66,.66,.67,.69,.72,.73,.75,.76,.78,.79,.79,.82,.84,.85,.87,.88,.88,.92,.92,.94,.94,.85,.69,.54,.38,.24,.07,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]; // density per 2 artwork pixels, measured from 'Circles background.png'
const ringCv=$('rings');const RC={x:720,y:600};
// The rings run on into the next section: a second canvas picks up where the stage ends.
function paintRings(cv,w,h,cx,cy){cv.width=Math.max(1,w);cv.height=Math.max(1,h);cv.style.width=w+'px';cv.style.height=h+'px';
 const ctx=cv.getContext('2d'),img=ctx.createImageData(cv.width,cv.height),d=img.data,k=1/(1.33*s*2);
 for(let y=0;y<h;y++){const dy=(y-cy)*(y-cy);for(let x=0;x<w;x++){const r=Math.sqrt((x-cx)*(x-cx)+dy)*k|0;if(r>=PROF.length)continue;const p=PROF[r];
  if(p>0&&Math.random()<p){const i=(y*w+x)*4;d[i]=129;d[i+1]=237;d[i+2]=181;d[i+3]=255}}}
 ctx.putImageData(img,0,0)}
function drawRings(){
 const w=Math.round(vw),h=Math.round(vh),cx=vw/2+X(RC.x),cy=vh/2+Y(RC.y);
 paintRings(ringCv,w,h,cx,cy);ringCv.style.width='';ringCv.style.height='';ringCv.style.transformOrigin=`${cx}px ${cy}px`;
 const reach=Math.ceil(cy+PROF.length*2*1.33*s-h);paintRings($('rings2'),w,Math.max(0,reach),cx,cy-h);
}
/* ---------- Shapes leave the moving box, then settle around the sheet ---------- */
// id, launch p, local x, local z (box units), final dx, dy (paper widths/heights), size (paper widths), final rotation, depth
const SH=[
 ['s-ring',.24,-W*.22,-Dp*.08,-.534,-.405,.27,0,-40],
 ['s-arrow',.27,W*.23,-Dp*.12,.513,-.421,.2465,0,40],
 ['s-heart',.30,W*.19,Dp*.15,-.59,.297,.19,-14,-40],
 ['s-star',.33,-W*.26,Dp*.12,.685,.21,.2,12,40]];
const shapes=SH.map(([id,t0,ix,iz,dx,dy,size,rot,z])=>({el:$(id),t0,ix,iz,dx,dy,size,rot,z,fx:0,fy:0,px:0}));
function shapeTargets(){for(const o of shapes){o.px=o.size*P.w;let fx=o.dx*P.w,fy=P.y+o.dy*P.h;
 const lim=vw/2-o.px*.3;fx=Math.max(-lim,Math.min(lim,fx));o.fx=fx;o.fy=fy;const nat=o.el.naturalWidth||520,nh=o.el.naturalHeight||520;
 o.el.style.width=o.px+'px';o.el.style.height=o.px*nh/nat+'px';o.el.style.margin=`${-o.px*nh/nat/2}px 0 0 ${-o.px/2}px`}}

/* ---------- Render ---------- */
const L=(()=>{const v=[-.45,-.75,.55],l=Math.hypot(...v);return v.map(a=>a/l)})();
let last=-1,ticking=false,detachState=null;
function render(){
 // The choreography ends at .8 of its timeline: the sheet lands at .72, then a short pause to read.
 pin();
 const raw=clamp(-journey.getBoundingClientRect().top/Math.max(1,journey.offsetHeight-stage.offsetHeight)),p=raw*.8;
 if(p===last){dock(p);return}last=p;
 const q=poseAt(p),B=boxMatrix(q);
 const open=range(p,.15,.34),lidA=118*open+8*range(p,.43,.7),flapA=82*open;
 const Lm=M(T(0,-H/2,-Dp/2),RX(lidA)),Fm=M(T(0,-TH/2,Dp-TH/2),RX(flapA));
 box.style.transform=css(B);lid.style.transform=css(Lm);flap.style.transform=css(Fm);
 const bo=1-range(p,.58,.68); // no fade-in: the clouds reveal the box
box.style.setProperty('--bo',bo.toFixed(3));box.style.visibility=bo<.002?'hidden':'visible';
 // Early on, cut the box off at the underside of the cloud band, so no corner ever pokes out below the clouds
 view.style.clipPath=p<.16?`inset(0 0 ${Math.max(0,vh-(vh/2+Y(735)))}px 0)`:'none';
 // Simple light on every panel, so the board turns from light to shade as it rotates.
 const G={box:B,lid:M(B,Lm),flap:M(B,Lm,Fm)};
 for(const f of faces){const n=dir(M(G[f.g],f.local),0,0,1),l=Math.max(0,n[0]*L[0]+n[1]*L[1]+n[2]*L[2]);f.e.style.setProperty('--sh',(0.42*(1-l)).toFixed(3))}
 shadow.style.cssText=`width:${W*1.25}px;height:${Dp*1.3}px;margin:${-Dp*.65}px 0 0 ${-W*.625}px;transform:${css(M(T(0,H/2+3,0),RX(90)))};opacity:${.55*(1-range(p,.5,.7))*bo}`;

 // Hero and clouds
 const hero=$('hero');hero.style.opacity=1-range(p,.16,.31);hero.style.transform=`translateY(${-92*range(p,.16,.34)*Math.max(s,.6)}px)`;
 for(const c of clouds){const w=c.w*s,h=w*(c.i.naturalHeight/c.i.naturalWidth||.5),t=range(p,c.a,c.a+.24),zoom=1+.55*t;
  const x0=vw/2+X(c.x),x1=c.d<0?-w/2-30:vw+w/2+30,y0=vh/2+Y(c.y)+(c.front?28:-8)*s*range(p,.06,.3);
  c.i.style.transform=`translate(${lerp(x0,x1+(c.d<0?-w*.3:w*.3),t)-w/2}px,${y0+70*s*t-h/2}px) scale(${zoom})`}

 // Grain rings
 const R=p<.13?lerp(0,330,range(p,.04,.13)):p<.3?lerp(330,620,range(p,.13,.3)):lerp(620,1260,range(p,.3,.5));
 const rr=R*s,cx=vw/2+X(RC.x),cy=vh/2+Y(RC.y),mask=`radial-gradient(circle at ${cx}px ${cy}px,#000 ${Math.max(0,rr-50*s)}px,transparent ${rr+20*s}px)`;
 ringCv.style.webkitMaskImage=mask;ringCv.style.maskImage=mask;ringCv.style.opacity=range(p,.04,.1);
 ringCv.style.transform=`scale(${lerp(.82,1,range(p,.06,.32))})`;

 // Shapes
 for(let i=0;i<shapes.length;i++){const o=shapes[i],dur=.245,t=clamp((p-o.t0)/dur);
  if(p<o.t0){o.el.style.opacity=0;continue}
  const qs=poseAt(o.t0),a=pt(boxMatrix(qs),o.ix,-H*.4,o.iz);
  const side=o.dx<0?-1:1,b=[a[0]+side*80*s,a[1]-200*s-i*14*s],c=[o.fx-side*130*s,o.fy-80*s];
  const x=bez(a[0],b[0],c[0],o.fx,t),y=bez(a[1],b[1],c[1],o.fy,t),z=lerp(a[2],o.z,ease(t));
  const sc=lerp(.12,1,ease(t))+.22*Math.sin(t*Math.PI),spin=lerp(qs.roll+(i%2?1:-1)*240,o.rot,ease(t));
  o.el.style.opacity=range(p,o.t0,o.t0+.02);o.el.style.transform=css(M(T(x,y,z),RZ(o.el.id==='s-arrow'?lerp(-14,0,ease(t)):spin),S(sc,sc,1)))}

 // The one sheet: rests face down, lifts, detaches, tips forward and lands in reading position
 const liftStart=.35,detach=.43,end=.72,lift=lerp(0,H+38,range(p,liftStart,detach));
 const sx=W*.8/P.w,sy=Dp*.78/P.h;
 const home=reduced.matches||p<detach?$('scene'):$('scenePaper');if(paper.parentNode!==home)home.appendChild(paper);
 if(p<detach){paper.style.transform=css(M(B,T(0,H/2-TH-1.5-lift,0),RX(-90),S(sx,sy,1)));detachState=null}
 else{
  const qd=poseAt(detach),Bd=boxMatrix(qd),k=qd.s*s;
  const pos0=pt(Bd,0,H/2-TH-1.5-(H+38),0),R0=M(RZ(qd.roll),RX(qd.pitch),RY(qd.yaw),RX(-90)),q0=quat(R0);
  const t=clamp((p-detach)/(end-detach)),e=ease(t);
  const x=bez(pos0[0],pos0[0]+30*s,0,0,t),y=bez(pos0[1],pos0[1]-170*s,P.y,P.y,t),z=lerp(pos0[2],0,e)+420*s*Math.sin(Math.PI*Math.min(1,t*1.15));
  const Rt=qm(slerpToId(q0,e)),Sx=lerp(sx*k,1,e),Sy=lerp(sy*k,1,e);
  paper.style.transform=t>=1?`translate3d(0px,${P.y}px,0px)`:css(M(T(x,y,z),Rt,S(Sx,Sy,1)));
 }
 paper.style.setProperty('--po',range(p,.1,.2).toFixed(3));
 copy.style.opacity=range(p,.6,.72);
 $('bar').style.width=`${raw*100}%`;
 $('hint').textContent=p>.74?'Scroll verder ↓':p>.6?'Lees de boodschap ↓':p>.3?'Ontdek wat erin zit ↓':'Scroll om te ontdekken ↓';
 dock(p); // after the shapes are placed, so the hand-over starts from the arrow's current spot
}
const dockEl=$('dockArrow'),sArrow=$('s-arrow'),hoeH=$('hoeH');

function dock(p){
 const sy=window.scrollY,end=docTop(journey)+journey.offsetHeight-stage.offsetHeight,on=!reduced.matches&&sy>=end-.5;
 dockEl.style.display=on?'block':'none';sArrow.style.visibility=on?'hidden':'visible';if(!on)return
 // Start exactly where the header's arrow is drawn (measured, so perspective and hover are included).
 const ar=sArrow.getBoundingClientRect(),size=ar.width,sx0=ar.left+ar.width/2,startY=ar.top+ar.height/2+sy;
 const h=hoeH.getBoundingClientRect(),hTop=h.top+sy;
 let tx=Math.min(h.right+size*.62+100,vw-size*.5-24),ty=hTop+h.height*.22;
 let ax=h.right-14,ay=hTop+h.height*.32;
 if(vw-h.right<size*1.15){ // no room beside the heading (phone): sit at the top right, above the text, pointing down at it
  tx=vw-size*.5-14;ty=hTop-size*.55-18;ax=vw*.55;ay=hTop+h.height*.25}
 let rot=(Math.atan2(ay-ty,ax-tx)*180/Math.PI+45+360)%360;if(rot<1)rot+=360; // clockwise from up-right
 // At hand-over it keeps still on screen (moves with the scroll), then eases out and lands with zero speed.
 const dist=Math.max(1,ty-startY),U=.7*dist,tr=clamp((sy-end)/U),e=ease(tr),m0=U/dist;
 const fy=m0*(tr*tr*tr-2*tr*tr+tr)+3*tr*tr-2*tr*tr*tr; // Hermite: starts at scroll speed, lands at zero speed
 const narrow=vw-h.right<size*1.15,x=Math.min(narrow?vw-size*.12:vw-size*.5,lerp(sx0,tx,ease((tr-.45)/.55))+size*(narrow?.75:.38)*Math.sin(Math.PI*clamp(tr/.75))),y=startY+dist*fy; // stays in the right lane until the sheet's text has passed
const wr=wrap.getBoundingClientRect();dockEl.style.width=size+'px';dockEl.style.transform=`translate(${x-size/2-wr.left}px,${y-size/2-(wr.top+sy)}px) rotate(${rot*e}deg)`}
function tick(){if(!ticking){ticking=true;requestAnimationFrame(()=>{render();ticking=false})}}

/* ---------- Typography: no lone sentence-starter at a line end ---------- */
for(const el of R.querySelectorAll('.copy p,.after p,.after h2')){for(const n of el.childNodes){if(n.nodeType===3)n.textContent=n.textContent.replace(/([.!?…,]\s+)(\S{1,5})\s+/g,'$1$2\u00A0')}}

/* ---------- Wiring ---------- */
let rz;window.addEventListener('scroll',tick,{passive:true});
window.addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{layout();render()},120)});
$('reset').addEventListener('click',()=>window.scrollTo({top:docTop(journey),behavior:reduced.matches?'auto':'smooth'}));
const start=()=>{layout();render()};
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{fitCopy()});
window.addEventListener('load',()=>{layout();render()});
let lz;for(const im of R.querySelectorAll('img'))im.addEventListener('load',()=>{clearTimeout(lz);lz=setTimeout(()=>{layout();render()},60)});
new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(()=>{layout();render()},120)}).observe(host);
start();

}
if(!customElements.get('upscale-dm-header'))customElements.define('upscale-dm-header',UpscaleDmHeader);
})();
