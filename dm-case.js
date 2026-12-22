/* Upscale | Creatieve Direct Mail: casepagina's als Wix custom elements.
   Eén bestand, één tag per DM: <upscale-dm-its-us-lamp>, <upscale-dm-dit-personeel>,
   <upscale-dm-present-connection>, <upscale-dm-its-us-scherp>, <upscale-dm-europarcs>. */
(()=>{
const CS=document.currentScript;
const BASE=(CS&&CS.src&&!/^blob:/.test(CS.src))?CS.src.replace(/[^/]*$/,''):'https://imrd81.github.io/upscale-dm/';
const ON_WIX=/upscale\.agency|wix|editorx/.test(location.hostname);
const caseUrl=slug=>ON_WIX?'/dm-'+slug:BASE+'dm/'+slug+'.html';
const homeUrl=ON_WIX?'/creatieve-dm#projecten':BASE+'index.html#projecten';

const CASES=[
{slug:'its-us-lamp',client:'It’s Us',title:'Een zwevende lamp',textAfter:4,
 intro:'It’s Us maakt het onmogelijke mogelijk. Dat wilden we niet vertellen, maar laten ervaren. Daarom kregen beslissers een doos met daarin alleen een lamp. Een mooie lamp, maar zonder voet doet hij niets. Op de kaart erbij stond één vraag: hoe is het toch mogelijk?',
 text:'Het antwoord stond op bridgingtheimpossible.nl/lamp. Wie zich daar aanmeldde, kreeg de voet thuisbezorgd. Pas dan zweeft de lamp echt, boven een magnetisch plateau. Zo werd de mailing een gesprek in twee stappen: eerst nieuwsgierigheid, dan een reactie. Elke ontvanger die de voet aanvroeg, liet zelf weten dat hij openstond voor contact. En de lamp staat daarna nog elke dag op het bureau, als bewijs van de belofte van It’s Us: bridging the impossible.',
 imgs:[[2000,1327,'De dichte doos van It’s Us'],[2000,1327,'De doos half open met de kaart ‘Hoe is het toch mogelijk?’'],[2000,1327,'De open doos met de lamp in schuim, van bovenaf'],[2000,1327,'De opengevouwen kaart met de lamp'],[2000,1125,'De landingspagina ‘Laat de lamp zweven’ op een laptop'],[2000,1327,'Een zwevende lamp naast de verpakking met ‘Bridging the impossible’'],[2000,1327,'De kaart met de QR-code']]},
{slug:'dit-personeel',client:'DIT Personeel',title:'Trek een blik open!',
 intro:'DIT Personeel levert snel en flexibel tijdelijke krachten. Voor een uitzendbureau draait alles om tempo, dus de mailing moest dat gevoel meteen overbrengen. We stuurden een blik met daarop de tekst ‘Snel mensen nodig?’. In het blik zat de oplossing: bel met je persoonlijke accountmanager van DIT.',
 text:'In het blik zitten geen werknemers van vlees en bloed, maar van drop. Een helm, een werkjas, een ketting, een kruis: elk snoepje staat voor een vak waarin DIT mensen levert. De verpakking presenteert het blik met een knipoog als ‘unieke innovatieve tool voor recruitment van tijdelijk personeel’. Het kaartje van de eigen accountmanager maakt de stap naar contact klein: ‘Mensen nodig? Bel mij, ik pak het graag aan.’ Zo sluit de mailing naadloos aan op de pay-off van DIT: pakt het aan.',
 imgs:[[1400,959,'Het blik ‘Snel mensen nodig?’ met de verpakking, drop en visitekaartjes'],[1536,1024,'Het open blik met drop, van bovenaf'],[1536,1024,'Het kaartje van de accountmanager'],[1536,1024,'Het blik met de bouwvakker en de drop']]},
{slug:'data-access',client:'Data Access',title:'Er is altijd een kortere route',
 intro:'Data Access maakt DataFlex: één ontwikkelomgeving waarin softwareteams zakelijke applicaties bouwen voor web, mobiel en Windows. Eén programmeertaal, één framework, één studio. Geen omwegen dus. Die boodschap moest bij IT-beslissers binnenkomen op een manier die ze niet snel vergeten.',
 text:'Op de oranje doos staat de vraag: ‘Hoeveel omwegen worden er in uw bedrijf gemaakt?’ Binnen ligt een houten doolhofspel, met een kogeltje dat de lange weg langs alle gaten moet afleggen. Leuk als spelletje, maar bij softwareontwikkeling zit niemand op onnodige omwegen te wachten. De brief geeft het antwoord: er is altijd een kortere route. Wie wil zien hoe DataFlex die route mogelijk maakt, scant de QR-code en plant een afspraak van 30 minuten.',
 imgs:[[2000,1327,'De open doos met het doolhofspel naast de brief'],[2000,1327,'De dichte doos ‘Hoeveel omwegen worden er in uw bedrijf gemaakt?’ met het doolhof en de brief'],[2000,1327,'De doos, het doolhofspel en de brief van bovenaf']]},
{slug:'present-connection',client:'Present Connection',title:'Software development is net wijn',
 intro:'Present Connection levert softwareontwikkelaars, voor een korte klus of voor langere tijd. Maar bij software development weten bedrijven vaak nog niet precies wat ze nodig hebben. Net als bij wijn ontdek je je smaak pas door te proeven. Dat werd het idee achter deze mailing.',
 text:'Beslissers ontvingen een doos met twee kristallen wijnglazen en een brief met de kop ‘Het begint met proeven!’. Lege glazen, met een goede reden. Wie zich aanmeldt op presentconnection.eu/wijn, krijgt een wijn op maat. Die wordt persoonlijk gebracht door iemand van Present Connection. Een mooi moment om ook even de behoeften op het gebied van softwareontwikkeling te bespreken.',
 imgs:[[2000,1125,'De doos, het glazendoosje en de brief naast elkaar'],[2000,1327,'De brief naast het doosje met wijnglazen'],[2000,1327,'De open doos met de brief en een glas wijn'],[2000,1327,'De dichte doos ‘Software development: het is eigenlijk net wijn’']]},
{slug:'its-us-scherp',client:'It’s Us',title:'Klanttevredenheidsonderzoek: Houdt u ons scherp?',
 intro:'It’s Us wilde weten hoe klanten de samenwerking ervaren. Een klanttevredenheidsonderzoek dus, maar dan een waar mensen graag aan meedoen. De vraag op de doos was direct: ‘Hou je ons scherp?’',
 text:'In de doos zit een professionele messenset, met het logo van It’s Us in het heft gegraveerd. De kaart erbij geeft het antwoord: ‘Dan houden wij jou scherp!’ Een paar dagen later volgt per e-mail de uitnodiging voor een kort online onderzoek van maximaal twee minuten. Het cadeau komt dus vooraf, als blijk van waardering. Dat maakt meedoen vanzelfsprekend. Zo houden klant en leverancier elkaar scherp, en krijgt It’s Us de input om de samenwerking nog beter te maken.',
 imgs:[[2000,1498,'De messenset met de doos ‘Hou je ons scherp?’ en de kaart'],[2000,1498,'De kaart ‘Dan houden wij jou scherp!’ naast de messen'],[2000,1498,'Het heft met het gegraveerde logo van It’s Us']]},
{slug:'europarcs',client:'EuroParcs',title:'Iets voor jou, iets om weg te geven',
 intro:'Tijdens de Grote Vakantie Opruiming biedt EuroParcs de laatste vakantiedeals, met kortingen tot 25 procent. Om vaste gasten nog sneller te laten boeken, kregen zij een envelop die je niet kunt negeren. Vol strepen met ‘Grote vakantie’ en ‘Opruiming’, en met een geprinte scheur waardoor al een VIP-pas zichtbaar is.',
 text:'In de envelop zitten twee passen. Een persoonlijke VIP-pas met 50 euro extra korting, bovenop de opruimingskorting. En een tweede pas om weg te geven, aan iemand die ook wel op vakantie wil. Zo beloont de mailing trouwe gasten en maakt hij hen tegelijk ambassadeur. Elke doorgegeven pas is een persoonlijke aanbeveling van iemand die EuroParcs al kent. En een tip van een vriend weegt zwaarder dan welke advertentie ook.',
 imgs:[[2000,1125,'De twee kortingspassen van EuroParcs'],[2000,1125,'Twee enveloppen met het strepenpatroon, van bovenaf'],[2000,1125,'De envelop naast de opengevouwen mailing']]},
];

const CSS=`
:host{display:block;width:100%}
*{box-sizing:border-box}
.wrap{container-type:inline-size;--bg:#E7E1DA;--ink:#2A3B47;--mint:#81EDB5;--side:clamp(24px,10vw,210px);--f:1;position:relative;isolation:isolate;overflow:hidden;background:var(--bg);color:var(--ink);font:16px/1.55 Brockmann,"Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased;text-align:left;padding:calc(230px*var(--f)) 0 calc(150px*var(--f))}
@media(max-width:900px){.wrap{--f:.8}}
@media(max-width:600px){.wrap{--f:.65;--side:26px}}
.rings{position:absolute;z-index:-1;top:0;left:50%;width:max(100%,900px);height:auto;transform:translateX(-50%);pointer-events:none;user-select:none}
.cols{padding:0 var(--side)}
.cols>div{width:min(50cqw,100%)} /* tekstkolom = helft van de paginabreedte */
.small{font-size:14px;letter-spacing:.19em;text-transform:uppercase;margin:0 0 14px}
.foot .small{font-size:11px}
.foot .back{align-self:flex-start}.foot .back .small{display:block;margin:0}
.txt p.small{font-size:14px;line-height:1.4;margin:0 0 14px} /* bedrijfsnaam */
h1{font-size:clamp(30px,3.6vw,52px);line-height:1.08;letter-spacing:-.03em;margin:0 0 calc(40px*var(--f));font-weight:700;text-wrap:balance;hyphens:auto;-webkit-hyphens:auto;overflow-wrap:break-word}
.txt p{font-size:20px;line-height:1.55;font-weight:400;margin:0;text-wrap:pretty;hyphens:manual}
.shot{position:relative;overflow:hidden;margin:0 var(--side);background:#d8d1c8}
.shot img{position:absolute;left:0;top:-6%;width:100%;height:112%;object-fit:cover;display:block;will-change:transform}
.shot+.shot{margin-top:clamp(16px,2vw,32px)}
.hero{margin-top:calc(130px*var(--f))}
.mid{margin:calc(130px*var(--f)) 0}
.foot{display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap;margin:calc(130px*var(--f)) var(--side) 0;padding-top:28px;border-top:1px solid var(--ink)}
.foot a{color:var(--ink);text-decoration:none;font-size:17px;background:linear-gradient(currentColor,currentColor) left bottom/0 2px no-repeat;transition:background-size .3s cubic-bezier(.4,0,.2,1);padding-bottom:3px}
.foot a:hover,.foot a:focus-visible{background-size:100% 2px;outline:none}
.foot .next{text-align:right}
.foot .next .small{display:block;margin:0 0 4px}
.foot .next b{font-weight:700;font-size:clamp(20px,2vw,28px);letter-spacing:-.02em}
@media(max-width:700px){.cols>div{width:100%}.txt p{font-size:18px}.foot{flex-direction:column-reverse;align-items:flex-start}.foot .next{text-align:left}}
@media(prefers-reduced-motion:reduce){.shot img{top:0;height:100%;transform:none!important}}
`;
const fontCss=['regular',400,'medium',500,'semibold',600,'bold',700].reduce((a,v,i,arr)=>i%2?a:a+`@font-face{font-family:Brockmann;src:url(${BASE}fonts/brockmann-${v}.woff2) format("woff2");font-weight:${arr[i+1]};font-display:swap}`,'');
function fonts(){if(document.getElementById('upscale-dm-fonts'))return;const st=document.createElement('style');st.id='upscale-dm-fonts';st.textContent=fontCss;document.head.appendChild(st)}
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const nb=s=>esc(s).replace(/ ([^ ]{1,3}) /g,' $1&nbsp;').replace(/ ([^ ]+)$/,'&nbsp;$1'); /* geen weeswoorden */

function render(c){
 const i=CASES.indexOf(c),next=CASES[(i+1)%CASES.length];
 const shot=(n,cls='')=>{const [w,h,alt]=c.imgs[n];return `<figure class="shot ${cls}" style="aspect-ratio:${w}/${h}"><img src="${BASE}assets/cases/${c.slug}-${n+1}.webp?v=6" alt="${esc(alt)}" width="${w}" height="${h}" ${n?'loading="lazy"':''} decoding="async"></figure>`};
 return `<div class="wrap" lang="nl">
 <img class="rings" src="${BASE}assets/cases/ringen.webp" alt="" aria-hidden="true">
 <header class="cols txt"><div><p class="small">${esc(c.client)}</p><h1>${nb(c.title)}</h1><p>${nb(c.intro)}</p></div></header>
 ${c.imgs.slice(0,c.textAfter||1).map((_,k)=>shot(k,k?'':'hero')).join('')}
 <section class="cols txt mid"><div><p>${nb(c.text)}</p></div></section>
 ${c.imgs.slice(c.textAfter||1).map((_,k)=>shot(k+(c.textAfter||1))).join('')}
 <nav class="foot" aria-label="Meer voorbeelden"><a class="back" href="${homeUrl}"><span class="small">Terug</span></a><a class="next" href="${caseUrl(next.slug)}"><span class="small">Volgende DM</span><b>${esc(next.client)}: ${esc(next.title)} →</b></a></nav>
</div>`}

function parallax(R){
 const imgs=[...R.querySelectorAll('.shot img')];let raf=0;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const run=()=>{raf=0;const vh=innerHeight;for(const im of imgs){const r=im.parentNode.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)continue;
  const p=Math.max(-1,Math.min(1,(r.top+r.height/2-vh/2)/(vh/2+r.height/2)));im.style.transform=`translate3d(0,${(p*5).toFixed(2)}%,0)`}};
 const req=()=>{if(!raf)raf=requestAnimationFrame(run)};
 addEventListener('scroll',req,{passive:true});addEventListener('resize',req);run();
}

for(const c of CASES){
 const tag='upscale-dm-'+c.slug;if(customElements.get(tag))continue;
 customElements.define(tag,class extends HTMLElement{connectedCallback(){if(this._on)return;this._on=true;fonts();
  const R=this.attachShadow({mode:'open'});R.innerHTML='<style>'+CSS+'</style>'+render(c);parallax(R)}});
}
})();
