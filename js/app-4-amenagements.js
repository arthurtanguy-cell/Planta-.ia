/* Plantania : terrasse, démolition, arbres, cultivars, professionnels (v23 et suivantes) */
/* ================= v23 : aménagement fonctionnel (terrasse, allées, piscine) ================= */
/* Prix 2026 en Belgique, HTVA, relevés en novembre 2026 (Trustup, Vakmanprijzen, Piscine.be, Tafsquare, Test-Achats) : indicatifs, modifiables. */
S.amen=S.amen||[];S.cside=S.cside||'veg';LISTS.push('amen');EDIT_K.push(['amen',1]);
const AK={terrasse:{l:'Terrasse',c:'#c0843d',w:'terrasse',t:'Terrasse (forme)',h:'Terrasse : cliquez les angles, puis « Terminer ». Matériau, fondation, évacuation de l’eau et budget se règlent dans l’onglet « Terrasse, allées, piscine ».'},
 allee:{l:'Allée',c:'#a1937a',w:'allee',t:'Allée ou cheminement (forme)',h:'Allée : cliquez le contour de l’allée (une forme allongée), puis « Terminer ».'},
 piscine:{l:'Piscine',c:'#1ea7d6',w:'piscine',t:'Piscine ou baignade naturelle (forme)',h:'Piscine : cliquez les angles du bassin, puis « Terminer ». Pour une baignade naturelle, dessinez toute la surface (zone de nage et zone plantée).'}};
const FONC=['a_terrasse','a_allee','a_piscine','fence'];
Object.entries(AK).forEach(([k,a])=>{const m='a_'+k;SHAPE_MODES[m]=3;TC[m]=a.c;HINT[m]=a.h;SHORT[m]=a.l;DRAWTXT[m]=k==='allee'?'Cliquez le contour de l’allée':k==='piscine'?'Cliquez les angles du bassin':'Cliquez les angles de la terrasse';TOOLWANT[m]=a.w;LEGK[m]=()=>S.amen.some(x=>x.kind===k)});
{let i=-1;TOOLS.forEach((t,j)=>{if(/^z_/.test(t[0]))i=j});if(i<0)i=TOOLS.findIndex(t=>t[0]==='fence');TOOLS.splice(i+1,0,['g','Aménagement fonctionnel'],...Object.entries(AK).map(([k,a])=>['a_'+k,a.t,'area']))}
rebuildToolLists();
WANTS.push(['terrasse','Une terrasse','Bois, composite, pierre, céramique…','a_terrasse'],['allee','Des allées ou des chemins','Gravier, pavés, dalles, pas japonais','a_allee'],['piscine','Une piscine ou une baignade naturelle','Coque, béton, kit ou piscine naturelle','a_piscine']);
{const o=ENVQ[0].o,i=o.findIndex(x=>x[0]==='entretien');o.splice(i<0?o.length:i,0,['terrasse','Une terrasse pour profiter du jardin'],['allee','Des allées et des chemins'],['piscine','Une piscine ou une baignade naturelle'])}
renderWants();
Object.assign(PRICE0,{plaque:['Location plaque vibrante','€/jour',40,70]});if(!PRICE.plaque)PRICE.plaque=clone(PRICE0.plaque);
try{const s=JSON.parse(localStorage.getItem('plantania:prices')||'{}');if(s.plaque)PRICE.plaque[2]=+s.plaque[0],PRICE.plaque[3]=+s.plaque[1]}catch(e){}

/* matériaux : sup = fourniture seule, pose = fourni et posé (hors fondation), en €/m² HTVA */
const AMAT={
 bois:{l:'Bois résineux (pin traité, mélèze, thermowood)',sup:[30,60],pose:[50,100],base:'plots',h:0.8,perm:1,heat:0,life:'10 à 20 ans',care:'Huiler ou saturer chaque année, nettoyer au printemps',for:'ta'},
 exo:{l:'Bois exotique certifié FSC (ipé, padouk…)',sup:[60,110],pose:[90,150],base:'plots',h:0.9,perm:1,heat:0,life:'25 ans et plus',care:'Huile facultative (sinon il grisaille), nettoyage annuel',for:'t'},
 composite:{l:'Composite (lames pleines ou alvéolaires)',sup:[35,90],pose:[60,140],base:'plots',h:0.8,perm:1,heat:1,life:'25 à 30 ans',care:'Nettoyage à l’eau savonneuse, pas d’huile',for:'t'},
 pierre:{l:'Pierre bleue belge',sup:[50,180],pose:[100,200],base:'emp',h:1.1,perm:0,heat:1,life:'50 ans et plus',care:'Nettoyage doux ; évitez les produits acides',for:'ta'},
 ceram:{l:'Céramique 2 cm (grès cérame)',sup:[40,100],pose:[70,150],base:'plots',h:1,perm:0,heat:0,life:'30 ans et plus',care:'Très faible : un coup de brosse',for:'t'},
 dalle:{l:'Dalles en béton',sup:[20,50],pose:[40,90],base:'emp',h:0.7,perm:0,heat:0,life:'30 ans et plus',care:'Brossage, démoussage de temps en temps',for:'ta'},
 paves:{l:'Pavés en béton ou klinkers',sup:[15,45],pose:[40,90],base:'emp',h:0.8,perm:0.5,heat:0,life:'30 ans et plus',care:'Regarnir les joints de sable de temps en temps',for:'ta'},
 pnat:{l:'Pavés en pierre naturelle',sup:[25,70],pose:[45,120],base:'emp',h:1,perm:0.5,heat:0,life:'50 ans et plus',care:'Regarnir les joints',for:'ta'},
 desac:{l:'Béton désactivé',sup:[20,45],pose:[50,120],base:'her',h:0.6,perm:0,heat:0,life:'30 ans et plus',care:'Nettoyage à l’eau sous pression modérée',for:'ta',nodiy:1},
 gravier:{l:'Gravier stabilisé (dalles alvéolaires)',sup:[12,30],pose:[30,60],base:'emp',h:0.3,perm:1,heat:0,life:'15 à 25 ans',care:'Ratisser, recharger un peu de gravier tous les 2 à 3 ans',for:'ta'},
 dolomie:{l:'Gravier ou dolomie damée',sup:[6,15],pose:[15,30],base:'emp',h:0.25,perm:1,heat:0,life:'10 ans (à recharger)',care:'Désherber à la main, recharger et compacter',for:'a'},
 pasjap:{l:'Pas japonais dans le gazon',sup:[0,0],pose:[0,0],base:'none',h:0,perm:1,heat:0,life:'Très longue',care:'Tondre autour, repositionner un pas qui bouge',for:'a'}};
const FBASE={emp:{l:'terrassement de 25 à 30 cm et empierrement compacté',pro:[45,90],sup:[12,25],h:0.6},plots:{l:'nivellement, géotextile et plots réglables',pro:[5,25],sup:[3,10],h:0.25},her:{l:'terrassement et hérisson drainant',pro:[35,65],sup:[10,20],h:0.5},none:{l:'aucune',pro:[0,0],sup:[0,0],h:0}};
const BASEO={new:'Rien : tout est à créer (pelouse, terre)',old:'Un ancien revêtement à démolir',slab:'Une dalle de béton saine, à réutiliser',stab:'Un empierrement stable, à réutiliser'};
const DRAINO={auto:'Choisir pour moi',pente:'Pente de 1 à 2 % vers le jardin',caniveau:'Caniveau à fente le long de la façade',drain:'Drain (tranchée drainante) en bas de pente',zone:'Vers un jardin de pluie ou une noue',none:'Rien de prévu'};
const DRAINP={caniveau:{pro:[30,60],sup:[20,40],h:0.5,l:'Caniveau à fente'},drain:{pro:[50,90],sup:[15,30],h:0.8,l:'Drain dans une tranchée de graviers'}};
const AUSE={pieton:'À pied (une personne)',duo:'À pied à deux, brouette, vélo',voiture:'Voiture (carrossable)'};
const WHO={pro:'Un professionnel',diy:'Moi-même'};
const PT={naturelle:{l:'Baignade naturelle (filtration par les plantes)',lo:T=>15000+250*T,hi:T=>25000+450*T,d:2},coque:{l:'Coque polyester',lo:A=>8400+364*A,hi:A=>16000+590*A,d:1.5},beton:{l:'Béton ou blocs, sur mesure',lo:A=>12500+545*A,hi:A=>18600+1136*A,d:1.5},kit:{l:'Kit bois ou acier semi-enterré',lo:A=>2000+170*A,hi:A=>6000+500*A,d:1.3,diy:1}};
const HEAT={none:'Pas de chauffage',pac:'Pompe à chaleur',solaire:'Chauffage solaire'};
const SAFE={volet:'Volet roulant',bache:'Bâche à barres',barriere:'Barrière autour du bassin',alarme:'Alarme',none:'Rien pour l’instant'};
const FBUD=[['s','Moins de 5 000 €',[0,5000]],['m','De 5 000 à 15 000 €',[5000,15000]],['l','De 15 000 à 40 000 €',[15000,40000]],['xl','Plus de 40 000 €',[40000,0]]];
const ADEF=k=>k==='terrasse'?{mat:'composite',base:'new',drain:'auto',who:'pro',gear:0,old10:0,bmin:0,bmax:0}:k==='allee'?{mat:'gravier',use:'pieton',base:'new',drain:'pente',who:'diy',gear:0,bmin:0,bmax:0}:{type:'coque',depth:1.5,regen:40,heat:'none',safe:'volet',link:'',bmin:0,bmax:0};
const aNum=a=>S.amen.filter(x=>x.kind===a.kind).indexOf(a)+1;
const aName=a=>`${AK[a.kind].l} ${aNum(a)}`;
const matsFor=k=>Object.entries(AMAT).filter(([,m])=>m.for.includes(k==='terrasse'?'t':'a'));
const COMP=['nord','nord-est','est','sud-est','sud','sud-ouest','ouest','nord-ouest'];
function bldList(){return[...S.shapes.filter(s=>s.kind==='obsPoly'&&s.nat!=='caduc'&&s.nat!=='haie').map(s=>s.pts),...S.obs.filter(o=>o.type==='bat').map(o=>[[o.lat,o.lng]])]}
function nearBld(a){let best=null;bldList().forEach(b=>{const d=b.length>2?Math.min(...a.pts.map(p=>distPtPoly(p,b))):Math.min(...a.pts.map(p=>llDist(p,b[0])));if(!best||d<best.d)best={d,b}});return best}
function sideOf(a,b){const c=cen(a.pts),o=b.length>2?cen(b):b[0],mp=mPer(c[0]),dn=(c[0]-o[0])*111320,de=(c[1]-o[1])*mp;const brg=((Math.atan2(de,dn)*180/Math.PI)+360)%360;return COMP[Math.round(brg/45)%8]}
function amSun(p){try{if(S.lat==null)return null;return sunHoursAt(p,sunTable(),obsAll())}catch(e){return null}}
function edges(P){return P.map((p,i)=>[p,P[(i+1)%P.length],llDist(p,P[(i+1)%P.length])])}
function houseEdgeLen(a){const E=edges(a.pts),B=bldList().filter(b=>b.length>2);if(!B.length)return Math.max(...E.map(e=>e[2]));let best=null;E.forEach(e=>{const m=[(e[0][0]+e[1][0])/2,(e[0][1]+e[1][1])/2],d=Math.min(...B.map(b=>distPtPoly(m,b)));if(!best||d<best.d)best={d,l:e[2]}});return best.l}
function nearZone(a,kinds,max){let best=null;(S.zones||[]).filter(z=>kinds.includes(z.kind)).forEach(z=>{const d=minD(geomPts('a',a),geomPts('z',z));if(d<=max&&(!best||d<best.d))best={d,z}});return best}
function touches(a,b){return minD(geomPts('a',a),geomPts('a',b))}
const amenTTC=(v,vat)=>[v[0]*(1+vat/100),v[1]*(1+vat/100)];
function overPath(a){const c=cen(a.pts);return S.paths.find(p=>p.nat!=='pasjap'&&inPolyLL(c,p.pts))}

function amenInfo(a,noSun){const o={...ADEF(a.kind),...(a.opts||{})},A=areaLL(a.pts),D=zDims(a),c=cen(a.pts),tech=[],warn=[],steps=[],gear=[],bud=[],tips=[];const C=cond();
  let proHT=[0,0],supHT=[0,0],rentHT=[0,0],hDiy=0,vatPro=21,diyOk=true,debV=0;const nb=nearBld(a),attached=!!(nb&&nb.d<=1.5),sun=noSun?null:amSun(c);
  if(a.kind==='terrasse'||a.kind==='allee'){const M=AMAT[o.mat]||AMAT.gravier,car=a.kind==='allee'&&o.use==='voiture';
    const fb=FBASE[o.base==='slab'||o.base==='stab'?'none':M.base]||FBASE.none,kb=car?1.4:1;let base=[fb.pro[0]*kb,fb.pro[1]*kb],bsup=[fb.sup[0]*kb,fb.sup[1]*kb],bh=fb.h;
    if(o.base==='old'){base=add2(base,[15,35]);bh+=0.5}if(o.base==='stab'||(o.base==='slab'&&M.base==='plots')){base=[5,25];bsup=[2,6];bh=0.2}
    if(o.mat==='pasjap'){const n=Math.max(2,Math.ceil(D.L/0.65))*(D.W>1.2?2:1),s=pr('pasjap',n),hh=HOURS.pasjap(n);supHT=s;hDiy=hh;const lab=[hh/1.8*PRICE.rate[2],hh/1.8*PRICE.rate[3]];proHT=add2(s,lab);
      tech.push(['Revêtement',M.l],['Nombre de pas',`${n} (un pas tous les 65 cm environ${D.W>1.2?', en double rangée':''})`]);bud.push(['Pas japonais',`${n} pièces`,rg(amenTTC(s,21))]);
      steps.push('Poser les pas sur la pelouse en suivant votre foulée (60 à 70 cm d’axe en axe) et marcher dessus pour vérifier.','Découper le gazon autour de chaque pas, creuser 5 cm de plus que son épaisseur.','Mettre 3 à 5 cm de sable, poser le pas un peu sous le niveau du gazon (pour tondre par-dessus), tasser au maillet.');gear.push('Bêche ou coupe-bordure, maillet en caoutchouc, niveau');if(car)warn.push('Des pas japonais ne conviennent pas au passage d’une voiture.')}
    else{const kp=car&&o.mat==='desac'?1.25:1,pose=[M.pose[0]*A*kp,M.pose[1]*A*kp],bA=[base[0]*A,base[1]*A];proHT=add2(pose,bA);supHT=add2([M.sup[0]*A,M.sup[1]*A],[bsup[0]*A,bsup[1]*A]);hDiy=A*(M.h+bh);
      tech.push(['Revêtement',M.l],['Fondation',o.base==='slab'?'Dalle existante réutilisée'+(M.base==='plots'?' (plots posés sur la dalle)':' (pose collée sur mortier drainant)'):o.base==='stab'?'Empierrement existant réutilisé, à niveler':(o.base==='old'?'Démolition de l’ancien revêtement, puis ':'')+(M.base==='none'?'aucune':FBASE[M.base].l)],['Durée de vie',M.life],['Entretien',M.care]);
      bud.push(['Revêtement fourni et posé',`${nf(A)} m² × ${nf(M.pose[0]*kp)}–${nf(M.pose[1]*kp)} €`,rg(pose)]);if(bA[1])bud.push([o.base==='old'?'Démolition et fondation':'Préparation et fondation',`${nf(A)} m²`,rg(bA)]);
      if(M.nodiy)diyOk=false}
    let dr=o.drain;if(dr==='auto'){const z=nearZone(a,['pluie','noue'],15);dr=M.perm>=1?'pente':z?'zone':attached?'caniveau':C.sol==='a'?'drain':'pente'}
    if(a.kind==='allee'&&dr==='caniveau'&&!attached)dr='drain';
    if(DRAINP[dr]){const len=dr==='caniveau'?houseEdgeLen(a):Math.max(...edges(a.pts).map(e=>e[2])),P=DRAINP[dr];proHT=add2(proHT,[P.pro[0]*len,P.pro[1]*len]);supHT=add2(supHT,[P.sup[0]*len,P.sup[1]*len]);hDiy+=P.h*len;bud.push([P.l,`${nf(len,1)} m`,rg([P.pro[0]*len,P.pro[1]*len])])}
    tech.push(['Évacuation de l’eau',(o.drain==='auto'?'Conseillé : ':'')+DRAINO[dr]+(dr==='zone'?(()=>{const z=nearZone(a,['pluie','noue'],15);return z?` (${ZK[z.z.kind].l} ${zNum(z.z)} à ${nf(z.d,1)} m)`:' (dessinez-en un sur la carte)'})():'')]);
    if(a.kind==='terrasse'){vatPro=attached&&o.old10?6:21;
      if(nb)tech.push(['Position',`${attached?'Contre':`À ${nf(nb.d,1)} m de`} la maison, côté ${sideOf(a,nb.b)}`]);
      if(sun!=null){tech.push(['Soleil d’avril à septembre',`≈ ${nf(sun,1)} h par jour`]);if(sun>7&&AMAT[o.mat]&&AMAT[o.mat].heat)warn.push('Ce matériau chauffe en plein soleil : choisissez une teinte claire ou prévoyez de l’ombre (pergola, voile, arbre caduc).');if(sun>8)tips.push('Terrasse très ensoleillée : un arbre caduc ou une pergola au sud-ouest donne de l’ombre l’été sans priver du soleil l’hiver.');if(sun<3)warn.push(`Peu de soleil (≈ ${nf(sun,1)} h par jour) : la terrasse restera fraîche et la mousse s’installe vite sur le bois et la pierre. Préférez le composite ou la céramique antidérapante.`)}
      if(attached&&o.mat!=='pasjap')warn.push('Contre la maison : la pente (1 à 2 %) doit éloigner l’eau de la façade, et la terrasse doit rester sous le seuil des portes.');
      if(attached&&!o.old10&&o.who==='pro')tips.push('Habitation de plus de 10 ans ? Une terrasse attenante, fournie et posée par une entreprise, peut bénéficier de la TVA à 6 % : cochez la case pour l’estimation.');
      const op=overPath(a);if(op)tips.push(o.base==='new'?`La terrasse recouvre un « ${PATHN[op.nat]||'chemin'} » existant : choisissez « une dalle de béton saine, à réutiliser » ou « un ancien revêtement à démolir » dans « Ce qu’il y a déjà au sol ».`:o.base==='old'?'Si l’ancien revêtement repose sur une dalle de béton saine, choisissez « une dalle de béton saine, à réutiliser » : la fondation est alors déjà faite.':'')}
    else{tech.unshift(['Longueur et largeur',`≈ ${nf(D.L,1)} m × ${nf(D.W,2)} m`],['Usage',AUSE[o.use]||AUSE.pieton]);
      const wmin=o.use==='voiture'?2.5:o.use==='duo'?1.2:0.8;if(D.W<wmin-0.05)warn.push(`Largeur d’environ ${nf(D.W,2)} m : comptez au moins ${nf(wmin,1)} m pour cet usage.`);
      if(car&&['bois','exo','composite','ceram','dolomie','pasjap'].includes(o.mat))warn.push('Ce revêtement ne supporte pas bien le passage d’une voiture : préférez pavés, gravier stabilisé ou béton désactivé.');
      const ln=amenLinks(a);if(ln.length)tech.push(['Relie',ln.join(', ')])}
    if(M.perm>=1)tips.push('Revêtement perméable : l’eau de pluie s’infiltre sur place, c’est le meilleur choix pour le sol et souvent demandé par les communes.');
    if(regionKey()==='vla'&&M.perm<1)tips.push('En Flandre, les surfaces imperméables comptent pour le règlement régional sur les eaux de pluie (hemelwaterverordening) : infiltration ou récupération peuvent être exigées.');
    if(o.mat!=='pasjap'){const B=o.base==='slab'||o.base==='stab',st=[];st.push(`Tracer ${a.kind==='terrasse'?'la terrasse':'l’allée'} au cordeau et prévoir la pente : 1 à 2 % vers le jardin, jamais vers la maison.`);
      if(o.base==='old')st.push('Démolir l’ancien revêtement et évacuer les gravats (conteneur).');
      if(B)st.push(o.base==='slab'?'Vérifier que la dalle est saine (ni fissure ni affaissement) et qu’elle a déjà une pente ; la réparer si besoin.':'Reprofiler et recompacter l’empierrement existant à la plaque vibrante.');
      else if(M.base==='plots')st.push('Décaper la pelouse ou la terre végétale sur 10 à 15 cm, niveler, compacter, poser un géotextile et une fine couche de gravier.');
      else if(M.base==='emp')st.push(`Décaisser sur ${car?'35':'25 à 30'} cm, poser un géotextile, puis ${car?'25':'15 à 20'} cm d’empierrement 0/32 compacté à la plaque vibrante par couches de 10 cm.`,'Poser les bordures sur béton maigre pour bloquer le revêtement.');
      if(o.mat==='bois'||o.mat==='exo'||o.mat==='composite')st.push('Placer les plots réglables tous les 40 à 50 cm sous les lambourdes et les régler au niveau, pente comprise.','Fixer les lambourdes, puis visser les lames en laissant le jeu de dilatation indiqué par le fabricant.','Finir les bords avec une lame de rive.');
      else if(o.mat==='ceram')st.push('Placer un plot à chaque angle de dalle, régler la hauteur au niveau.','Poser les dalles de 2 cm avec les croisillons des plots.');
      else if(o.mat==='pierre'||o.mat==='dalle')st.push('Poser les dalles sur 3 à 5 cm de sable stabilisé ou de mortier drainant, joints de 5 à 10 mm, en contrôlant la pente.','Remplir les joints (mortier ou sable polymère) et nettoyer.');
      else if(o.mat==='paves'||o.mat==='pnat')st.push('Étaler 3 à 5 cm de sable de pose réglé à la règle, poser les pavés selon l’appareillage choisi.','Compacter avec une plaque munie d’un tapis, remplir les joints de sable et balayer.');
      else if(o.mat==='gravier')st.push('Poser les dalles alvéolaires, les remplir de gravier 8/16 et ajouter 1 à 2 cm de gravier par-dessus.');
      else if(o.mat==='dolomie')st.push('Étaler la dolomie en deux couches de 5 cm, arroser et compacter chaque couche.');
      else if(o.mat==='desac')st.push('Travail de professionnel : coffrage, hérisson drainant, treillis, béton coulé, désactivant pulvérisé puis lavage à l’eau sous pression le lendemain.');
      if(dr==='caniveau')st.push('Poser le caniveau à fente le long de la façade et le raccorder à une citerne, un puits d’infiltration, une noue ou au réseau d’eaux pluviales, selon la commune.');
      if(dr==='drain')st.push('Poser un drain dans une tranchée de graviers enrobée de géotextile, en bas de pente, vers un exutoire.');
      if(dr==='zone')st.push('Orienter la pente vers le jardin de pluie ou la noue : l’eau y est infiltrée.');
      steps.push(...st);
      if(!B&&M.base==='emp')gear.push('Mini-pelle (location) ou bêche et pelle, brouette','Plaque vibrante (location)');
      if(!B&&M.base==='plots')gear.push('Bêche, râteau, dameuse');
      gear.push('Cordeau, piquets, niveau à bulle et règle de 2 m (ou niveau laser)');
      if(['bois','exo','composite'].includes(o.mat))gear.push('Scie à onglet ou circulaire, visseuse, clé de réglage des plots');
      if(['pierre','ceram','dalle','paves','pnat'].includes(o.mat))gear.push('Disqueuse diamant, maillet en caoutchouc, ventouse pour les grandes dalles')}
    if(o.who==='diy'&&!o.gear&&diyOk&&o.mat!=='pasjap'&&!(o.base==='slab'||o.base==='stab')){const nd=M.base==='emp'||M.base==='her';if(nd&&A>15)rentHT=add2(rentHT,pr('minipelle',Math.max(1,Math.ceil(A/40))));if(M.base==='emp')rentHT=add2(rentHT,pr('plaque',Math.max(1,Math.ceil(A/60))))}
    if(!diyOk&&o.who==='diy')warn.push('Le béton désactivé se coule par une entreprise (camion toupie, finition le lendemain) : l’estimation « moi-même » n’est pas possible.')}
  else{const P=PT[o.type]||PT.coque,dep=o.depth||P.d,nat=o.type==='naturelle',reg=Math.max(0,Math.min(70,o.regen??40))/100,swim=nat?A*(1-reg):A,V=swim*dep*(nat?0.8:1),deb=nat?swim*dep+A*reg*0.5:A*(dep+0.2);
    debV=deb;proHT=[P.lo(A),P.hi(A)];vatPro=21;diyOk=!!P.diy;if(P.diy){supHT=[Math.max(0,P.lo(A)-1000),Math.max(0,P.hi(A)-300)];hDiy=24+A*1.5;if(!a.opts||!a.opts.gear)rentHT=pr('minipelle',1)}else{supHT=proHT.slice();hDiy=0}
    tech.push(['Type',P.l],['Surface',nat?`${nf(A)} m² au total : ≈ ${nf(swim)} m² de nage et ${nf(A*reg)} m² de zone plantée (${Math.round(reg*100)} %)`:`${nf(A)} m² (≈ ${nf(D.L,1)} × ${nf(D.W,1)} m)`],['Profondeur',`${nf(dep,2)} m${nat?' dans la zone de nage':''}`],['Volume d’eau',`≈ ${nf(V)} m³ (remplissage ≈ ${eur(V*5)} à environ 5 €/m³)`],['Terres à évacuer',`≈ ${nf(deb)} m³`],['Chauffage',HEAT[o.heat]||HEAT.none],['Sécurité',SAFE[o.safe]||SAFE.none],['Entretien',nat?'Pas de chlore : retirer les feuilles, nettoyer le fond, tailler les plantes en automne':'Filtration et traitement de l’eau d’avril à octobre, hivernage : ≈ 700 à 2 500 € par an']);
    bud.push([P.l+(P.diy?' (kit posé)':' (forfait courant tout compris)'),`${nf(A)} m²`,rg(proHT)]);
    if(nat){if(A<50)warn.push(`Baignade naturelle de ${nf(A)} m² : en dessous de 50 m² environ, l’équilibre biologique est difficile à tenir.`);if(reg<0.3)warn.push('Zone plantée trop petite : comptez 30 à 50 % de la surface totale pour épurer l’eau.')}
    if(sun!=null){tech.push(['Soleil d’avril à septembre',`≈ ${nf(sun,1)} h par jour`]);if(!nat&&sun<5)warn.push(`Bassin peu ensoleillé (≈ ${nf(sun,1)} h par jour) : eau plus froide et chauffage plus coûteux.`);if(nat&&sun>8)tips.push('Baignade naturelle en plein soleil : agrandissez la zone plantée ou ombragez-en une partie pour éviter que l’eau chauffe et verdisse.');if(!nat&&sun>=7)tips.push('Bon ensoleillement : l’eau se réchauffe naturellement ; une bâche à bulles suffit souvent en début de saison.')}
    const trees=S.obs.filter(t=>(t.type==='caduc'||t.type==='pers')&&Math.min(...a.pts.map(p=>llDist(p,[t.lat,t.lng])))<Math.max(5,t.w));if(trees.length)warn.push(`${trees.length} arbre${trees.length>1?'s':''} tout près du bassin : feuilles et aiguilles à retirer souvent${trees.some(t=>t.type==='caduc')?', surtout en automne':''}. Gardez la place pour les racines.`);
    if(S.env&&Array.isArray(S.env.who)&&S.env.who.includes('kids')&&(o.safe==='none'||!o.safe))warn.push('Avec de jeunes enfants : prévoyez au moins une protection (barrière, volet ou bâche à barres) et une alarme.');
    if(nb)tech.push(['Distance à la maison',`${nf(nb.d,1)} m`]);
    const lk=amenLink(a);if(lk){tech.push(['Reliée à',`${aName(lk.it)}${lk.d>0.3?` (à ${nf(lk.d,1)} m)`:' (touche le bassin)'}`]);if(lk.d>2)tips.push(`${aName(lk.it)} est à ${nf(lk.d,1)} m : prolongez la plage ou ajoutez une allée pour aller à pied sec jusqu’au bassin.`)}
    else tips.push('Reliez la piscine à une terrasse ou à une allée (dessinez-la puis choisissez-la dans « Reliée à ») : on y circule pieds nus, il faut une plage antidérapante autour du bassin.');
    if(nat)steps.push('Concevoir avec un spécialiste : zone de nage, zone plantée (30 à 50 % de la surface) et circulation de l’eau.','Terrasser en paliers et séparer les deux zones (muret ou boudin sous l’eau).','Poser un géotextile puis la membrane d’étanchéité (EPDM ou équivalent).','Mettre un substrat minéral pauvre (sans terre) et planter les plantes épuratrices (iris, joncs, nénuphars…).','Installer une pompe basse consommation et un skimmer ; remplir lentement : l’équilibre s’installe en une ou deux saisons.');
    else if(o.type==='kit')steps.push('Choisir un emplacement plat, à l’abri des vents dominants, accessible pour la livraison.','Creuser à la profondeur prévue et couler une dalle de béton d’environ 15 cm.','Monter la structure, poser le liner, raccorder la filtration (électricité par un électricien).','Remblayer avec du gravier drainant, jamais de terre contre la paroi.','Remplir progressivement en contrôlant le liner.');
    else steps.push('Implanter le bassin et le local technique ; vérifier l’accès pour les engins'+(o.type==='coque'?', le camion et la grue.':'.'),'Terrassement et radier (béton ou gravier stabilisé).',o.type==='coque'?'Pose de la coque, remblai au gravier en même temps que le remplissage pour équilibrer les pressions.':'Murs en béton coulé, projeté ou en blocs, puis étanchéité et revêtement (liner, membrane armée ou carrelage).','Raccordement de la filtration ; électricité par un électricien, installation contrôlée par un organisme agréé.','Margelles et plage antidérapante, raccord avec la terrasse ou l’allée.');
    gear.push(P.diy?'Mini-pelle (location), brouette, niveau laser, bétonnière pour la dalle':'Travail de pisciniste : engins et matériel fournis par l’entreprise');
    tech.unshift(['Règles',poolRules(a,{A,deb,swim}).summary])}
  const pro=amenTTC(proHT,vatPro),diy=diyOk?add2(amenTTC(supHT,21),amenTTC(rentHT,21)):pro.slice(),lab=[Math.max(0,pro[0]-supHT[0]*(1+vatPro/100)),Math.max(0,pro[1]-supHT[1]*(1+vatPro/100))];
  if(rentHT[1])bud.push(['Location de matériel (moi-même)','',rg(rentHT)]);
  return{deb:debV,o,A,D,tech,warn,tips,steps,gear,bud,proHT,supHT,rentHT,vatPro,pro,diy,lab,diyOk,hDiy,hPro:hDiy?hDiy/1.8:0,sun,attached}}
function amenLinks(a){const out=[],near=(pts,max)=>minD(geomPts('a',a),pts)<=max;const nb=nearBld(a);if(nb&&nb.d<=1.5)out.push('la maison');
  S.amen.forEach(b=>{if(b!==a&&b.kind!=='allee'&&near(geomPts('a',b),1.5))out.push(aName(b).toLowerCase())});S.amen.filter(b=>b!==a&&b.kind==='allee'&&near(geomPts('a',b),1)).forEach(b=>out.push(aName(b).toLowerCase()));
  S.potagers.forEach((p,i)=>{if(near(geomPts('v',p),1.5))out.push('le potager'+(S.potagers.length>1?' '+(i+1):''))});S.ponds.forEach((p,i)=>{if(near(geomPts('pond',p),1.5))out.push('la mare'+(S.ponds.length>1?' '+(i+1):''))});
  S.shapes.filter(s=>s.kind==='obsPoly').forEach(s=>{if(s.name&&near(geomPts('s',s),1.5)&&!out.includes(s.name.toLowerCase()))out.push(s.name.toLowerCase())});return[...new Set(out)]}
function amenLink(a){const o=a.opts||{};if(o.link){const it=S.amen.find(x=>String(x.id)===String(o.link));if(it)return{it,d:touches(a,it)}}let best=null;S.amen.filter(x=>x!==a&&x.kind!=='piscine').forEach(x=>{const d=touches(a,x);if(d<=1.5&&(!best||d<best.d))best={it:x,d}});return best}
function poolRules(a,X){const reg=regionKey(),Dm=propDomain(),dB=Dm?Math.min(...a.pts.map(p=>inPolyLL(p,Dm)?distEdge(p,Dm):0)):null,rows=[],ck=(ok,t)=>rows.push([ok===null?'?':ok?'✓':'✗',t]),o={...ADEF('piscine'),...(a.opts||{})},nb=nearBld(a);
  const lim=m=>dB==null?' (dessinez votre parcelle pour vérifier)':` (ici ${nf(dB,1)} m)`;
  if(reg==='wal'){ck(X.A<=75,`Superficie de 75 m² au plus (ici ${nf(X.A)} m²)`);ck(dB==null?null:dB>=3,'À 3 m au moins des limites de la parcelle'+lim());ck(S.amen.filter(x=>x.kind==='piscine').length<=1,'Une seule piscine sur la propriété');ck(null,'Dans la cour ou le jardin, non visible depuis la rue');ck(null,`Pas de modification sensible du relief ailleurs sur le terrain : évacuez les ${nf(X.deb)} m³ de terres plutôt que de les étaler (au-delà de 40 m³, la modification est « sensible »)`);ck(null,'Non couverte, ou abri télescopique léger de 3,50 m de haut au plus')}
  else if(reg==='vla'){const tot=S.amen.reduce((s,x)=>s+areaLL(x.pts),0)+S.paths.filter(p=>p.nat!=='pasjap').reduce((s,p)=>s+areaLL(p.pts),0)+S.ponds.reduce((s,p)=>s+areaLL(p.pts),0);
    ck(tot<=80,`Au plus 80 m² de constructions non couvertes dans les jardins latéral et arrière, piscine, terrasses, chemins et mares compris (ici ≈ ${nf(tot)} m²)`);ck(dB==null?null:dB>=1,'À 1 m au moins de la limite de la parcelle'+lim());ck(nb?nb.d<30:null,`À moins de 30 m de la maison${nb?` (ici ${nf(nb.d,1)} m)`:''}`);ck(o.type==='kit'?null:true,'Pas plus de 1,5 m au-dessus du sol');ck(null,'Pas en zone vulnérable ni à moins de 5 m de la berge d’un cours d’eau');ck(null,'Le règlement régional sur les eaux de pluie (hemelwaterverordening) s’applique')}
  else if(reg==='bxl'){ck(X.A<=20,`Superficie de 20 m² au plus (ici ${nf(X.A)} m²)`);ck(dB==null?null:dB>=2,'À 2 m au moins des propriétés voisines'+lim());ck(o.type==='kit'?null:true,'Enterrée et non couverte');ck(null,'Non visible depuis la voie publique')}
  const ko=rows.some(r=>r[0]==='✗'),un=rows.some(r=>r[0]==='?');
  return{rows,reg,summary:!reg?'Région inconnue : placez votre terrain pour vérifier la dispense de permis.':ko?'Permis probablement nécessaire (au moins une condition de dispense non remplie)':un?'Dispense de permis possible, à confirmer (points à vérifier)':'Dispense de permis possible selon les règles régionales'}}

/* budget du projet comparé au budget souhaité */
function aBudget(a){const o=a.opts||{};if(o.bmin||o.bmax)return[+o.bmin||0,+o.bmax||0];return null}
function envBud(){const v=S.env&&S.env.f_fbud,f=FBUD.find(x=>x[0]===v);return f?f[2]:null}
function fitMsg(est,B){if(!B)return'';const[lo,hi]=B;if(hi&&est[0]>hi)return`<p class="warn">Au-dessus de votre budget (${hi?eur(hi):''}) : l’estimation commence à ${eur(est[0])}.</p>`;if(lo&&est[1]<lo)return`<p class="okk">Sous votre budget : il reste de la marge pour un matériau plus haut de gamme ou des finitions.</p>`;return`<p class="okk">Dans votre budget${hi?` (jusqu’à ${eur(hi)})`:''}.</p>`}
function altMats(a,B){if(!B||!B[1])return[];const o={...ADEF(a.kind),...(a.opts||{})},out=[];
  if(a.kind==='piscine'){Object.keys(PT).forEach(t=>{if(t===o.type)return;const I=amenInfo({...a,opts:{...o,type:t,depth:PT[t].d}},1);if(I.pro[0]<=B[1])out.push([t,PT[t].l,I.pro])});const P=PT[o.type];let lo=5,hi=120;for(let k=0;k<30;k++){const m=(lo+hi)/2;(P.lo(m)*1.21<=B[1])?lo=m:hi=m}if(lo>5&&lo<areaLL(a.pts))out.push(['size',`Même type, environ ${nf(lo)} m² au plus`,[P.lo(lo)*1.21,P.hi(lo)*1.21]]);return out.slice(0,4)}
  matsFor(a.kind).forEach(([k,m])=>{if(k===o.mat)return;const I=amenInfo({...a,opts:{...o,mat:k}},1),est=o.who==='diy'&&I.diyOk?I.diy:I.pro;if(est[0]<=B[1])out.push([k,m.l,est])});return out.sort((x,y)=>y[2][1]-x[2][1]).slice(0,3)}

/* dessin, liste et carte */
{const _fs23=finishShape;finishShape=function(){const m=S.mode;if(!m||!m.startsWith('a_'))return _fs23();if(S.drawPts.length<3){$('#maphint').textContent='Il faut au moins 3 points.';return}pushUndo();
  const k=m.slice(2),id=++itemId,o=ADEF(k),E=S.env||{};if(k==='terrasse'&&E.f_terr&&E.f_terr!=='auto'&&AMAT[E.f_terr])o.mat=E.f_terr;if(k==='piscine'&&E.f_pool&&PT[E.f_pool]){o.type=E.f_pool;o.depth=PT[E.f_pool].d}if(E.diy==='me'&&k!=='piscine')o.who='diy';
  const a={id,pts:S.drawPts.slice(),kind:k,opts:o};S.amen.push(a);initGeom(id);
  if(k==='terrasse'&&overPath(a))a.opts.base='old';
  if(k==='piscine'){const lk=amenLink(a);if(lk)a.opts.link=String(lk.it.id)}else{S.amen.filter(p=>p.kind==='piscine'&&!(p.opts||{}).link&&touches(p,a)<=1.5).forEach(p=>{p.opts.link=String(a.id)})}
  setMode('site');itemsChanged(false);drawHandles();renderFonc();toast(`${AK[k].l} ajoutée : ${nf(areaLL(a.pts))} m². Réglages dans l’onglet « Terrasse, allées, piscine ».`);if(typeof wizApply==='function')wizApply()}}
{const _di23=drawItems;drawItems=function(){_di23();(S.amen||[]).forEach(a=>{const K=AK[a.kind],o=a.opts||{},lab=`${aName(a)}${a.kind!=='piscine'&&AMAT[o.mat]?' · '+AMAT[o.mat].l.split(' (')[0]:''} · ${nf(areaLL(a.pts))} m²`;
  const fc=a.kind!=='piscine'&&(PLANK.includes(o.mat)||SLAB.includes(o.mat))?(DCOL[deckDef(a).col]||[0,K.c])[1]:K.c;const l=hook(L.polygon(a.pts,{color:a.kind==='piscine'?'#0b7fae':K.c,weight:a.kind==='allee'?1.5:2,fillColor:fc,fillOpacity:a.kind==='piscine'?.6:.5,dashArray:a.kind==='allee'?'4 4':null}).addTo(itemsLayer),'amen',a.id,lab);if(l&&l.bindTooltip)l.bindTooltip(lab,{permanent:true,direction:'center',className:'maplbl'})});updateLegend()}}
{const _ril23=renderItemsList;renderItemsList=function(){_ril23();const el=$('#itemsList');if(!el||!(S.amen||[]).length)return;let ul=el.querySelector('ul');
  if(!ul){el.innerHTML='<ul></ul><button type="button" id="delAll"></button>';ul=el.querySelector('ul');$('#delAll').textContent=curPhase()==='create'?'Effacer mon aménagement (l’existant est gardé)':'Effacer l’existant (l’aménagement est gardé)'}
  S.amen.forEach(a=>{const sel=typeof SEL19!=='undefined'&&SEL19&&SEL19.kind==='amen'&&SEL19.id===String(a.id),lab=(a.label?a.label+' · ':'')+`${aName(a)} · ${nf(areaLL(a.pts))} m²`;
    ul.insertAdjacentHTML('beforeend',`<li class="${sel?'isel':''}"><span class="sw" style="background:${AK[a.kind].c}"></span><span class="itlink" role="button" tabindex="0" title="Afficher et modifier sur la carte" data-k="amen" data-i="${a.id}" aria-expanded="${sel}">${esc(lab)}</span><button type="button" data-del="amen" data-id="${a.id}">Supprimer</button></li>${sel?`<li class="itedli" data-ek="amen" data-ei="${a.id}">${editorHtml('amen',a)}</li>`:''}`)});
  const c=$('#itemsCount');if(c)c.textContent=el.querySelectorAll('li:not(.itedli)').length}}
KTAB.amen=['fonct','Matériau, fondation et budget'];
{const _eh23=editorHtml;editorHtml=function(kind,it){let h=_eh23(kind,it);if(kind!=='amen'||!it||locked(kind,it))return h;const o={...ADEF(it.kind),...(it.opts||{})};
  const sel=it.kind==='piscine'?`<label>Type<select data-ef="ptype">${Object.entries(PT).map(([k,p])=>`<option value="${k}"${k===o.type?' selected':''}>${esc(p.l)}</option>`).join('')}</select></label>`:`<label>Matériau<select data-ef="amat">${matsFor(it.kind).map(([k,m])=>`<option value="${k}"${k===o.mat?' selected':''}>${esc(m.l)}</option>`).join('')}</select></label>`;
  return h.replace('<div class="frow">','<div class="frow">'+sel)}}
$('#itemsList').addEventListener('change',e=>{const k=e.target.dataset.ef;if(k!=='amat'&&k!=='ptype')return;e.stopImmediatePropagation();const li=e.target.closest('.itedli');if(!li)return;const it=itemOf(li.dataset.ek,li.dataset.ei);if(!it)return;pushUndo();it.opts=it.opts||{};
  if(k==='amat')it.opts.mat=e.target.value;else{it.opts.type=e.target.value;it.opts.depth=PT[e.target.value].d}itemsChanged(false);renderFonc();saveNow(true)},true);

/* végétal / fonctionnel dans « Mon aménagement » */
document.querySelector('#phaseBar .phsw').insertAdjacentHTML('afterend','<div class="phsw cside" id="csideBar" role="group" aria-label="Type d’aménagement" hidden><button type="button" data-cs="veg" aria-pressed="true">🌿 Végétal</button><button type="button" data-cs="fonc" aria-pressed="false">🧱 Fonctionnel</button></div>');
const isFonc=k=>FONC.includes(k);
{const _rmt23=renderMapTools;renderMapTools=function(){_rmt23();const box=$('#mapTools');if(!box||curPhase()!=='create')return;const side=S.cside==='fonc'?'fonc':'veg';
  box.querySelectorAll('[data-mt]').forEach(b=>{const k=b.dataset.mt;if(k==='measure'||k==='erase'||k==='site')return;if((side==='fonc')!==isFonc(k))b.remove()});
  if(side==='fonc'){const have=new Set([...box.querySelectorAll('[data-mt]')].map(b=>b.dataset.mt)),ref=box.querySelector('[data-mt=measure],[data-mt=erase]');
    const html=FONC.filter(k=>!have.has(k)).map(k=>{const t=TOOLS.find(x=>x[0]===k);return t?`<button type="button" data-mt="${k}" aria-pressed="${S.mode===k}" title="${esc(t[1])}">${swatch(k,t[2])}<span>${esc(SHORT[k])}</span></button>`:''}).join('');
    if(ref)ref.insertAdjacentHTML('beforebegin',html);else box.insertAdjacentHTML('beforeend',html)}}}
function applyCside(){const bar=$('#csideBar');if(!bar)return;const cr=curPhase()==='create';bar.hidden=!cr;bar.querySelectorAll('[data-cs]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cs===(S.cside==='fonc'?'fonc':'veg'))))}
{const _ap23=applyPhase;applyPhase=function(){_ap23();applyCside()}}
$('#csideBar').addEventListener('click',e=>{const b=e.target.closest('[data-cs]');if(!b)return;S.cside=b.dataset.cs;if(S.mode&&S.mode!=='site'&&S.mode!=='measure'&&S.mode!=='erase'&&isFonc(S.mode)!==(S.cside==='fonc'))setMode('site');applyCside();renderMapTools();saveNow(true);
  if(S.cside==='fonc')toast('Aménagement fonctionnel : terrasse, allée, piscine et clôture.')});
{const _sm23=setMode;setMode=function(m){if(m&&m!=='site'&&m!=='measure'&&m!=='erase'&&TOOLS.some(t=>t[0]===m)&&!EXIST_TOOLS.includes(m)){const s=isFonc(m)?'fonc':'veg';if(S.cside!==s){S.cside=s;try{applyCside();renderMapTools()}catch(e){}}}return _sm23(m)}}
{const _dc23=drawChecklist;drawChecklist=function(){let h=_dc23();Object.entries(AK).forEach(([k,K])=>{if(!S.amen.some(a=>a.kind===k))return;const w=WANTS.find(x=>x[0]===K.w);if(!w)return;h=h.replace(`<li class=""><span class="sw" style="background:${TC['a_'+k]}"></span>${esc(w[1])} <button type="button" data-drawtool="a_${k}">Dessiner</button>`,`<li class="ok"><span class="sw" style="background:${TC['a_'+k]}"></span>${esc(w[1])} : dessiné <button type="button" data-drawtool="a_${k}">Redessiner</button>`)});return h}}

/* questions de suivi dans « Mes envies » */
ENVF.push({w:['terrasse'],k:'f_terr',q:'Votre terrasse, plutôt en… ?',o:()=>[['auto','Je ne sais pas : conseillez-moi'],['bois','Bois'],['composite','Composite'],['pierre','Pierre bleue'],['ceram','Céramique'],['paves','Pavés'],['dalle','Dalles en béton']],apply:v=>{if(v&&v!=='auto'&&AMAT[v])S.amen.filter(a=>a.kind==='terrasse').forEach(a=>a.opts.mat=v);itemsChanged(false);renderFonc()}},
 {w:['piscine'],k:'f_pool',q:'Quel genre de piscine ?',o:()=>[['naturelle','Baignade naturelle, sans chlore'],['coque','Coque polyester'],['beton','Béton, sur mesure'],['kit','Kit bois ou acier semi-enterré'],['auto','Je ne sais pas encore']],apply:v=>{if(PT[v])S.amen.filter(a=>a.kind==='piscine').forEach(a=>{a.opts.type=v;a.opts.depth=PT[v].d});renderFonc()}},
 {w:['terrasse','allee','piscine'],k:'f_fbud',q:'Budget pour la terrasse, les allées ou la piscine ?',o:()=>FBUD.map(f=>[f[0],f[1]]).concat([['?','Je ne sais pas']]),apply:()=>renderFonc()});
renderEnvies();

/* onglet « Terrasse, allées, piscine » */
const sel_=(k,v,opts)=>`<select data-ao="${k}">${opts.map(([x,l])=>`<option value="${x}"${String(x)===String(v)?' selected':''}>${esc(l)}</option>`).join('')}</select>`;
const LAWP_SYS='Tu es un assistant en urbanisme pour la Belgique. Cherche sur le web le règlement ou le guide communal d’urbanisme de la commune indiquée (site de la commune en priorité) et les règles régionales applicables aux piscines, terrasses et allées de jardin (dispense de permis, distances aux limites, superficie, gestion des eaux de pluie, imperméabilisation). N’affirme que ce que disent les sources trouvées ; si la commune n’a pas de règle spécifique trouvée en ligne, dis-le clairement. Réponds en français, en texte brut, avec ces titres sur une ligne chacun, suivis de tirets : En bref, Piscine, Terrasse et allées, Eaux de pluie, Documents de référence, À vérifier auprès de la commune. 220 mots au maximum.';
const lawpKey=()=>'plantania:lawp:'+(regionKey()||'')+':'+(PLACE.commune||'').toLowerCase();
function lawpGet(){try{return JSON.parse(localStorage.getItem(lawpKey())||'null')}catch(e){return null}}
function amenCard(a,I){const o=I.o,K=AK[a.kind],B=aBudget(a),est=o.who==='diy'&&I.diyOk?I.diy:I.pro,alt=altMats(a,B||envBud());let f='';
  if(a.kind==='piscine'){f=`<label>Type de bassin${sel_('type',o.type,Object.entries(PT).map(([k,p])=>[k,p.l]))}</label><label>Profondeur (m)<input type="number" data-ao="depth" min="0.6" max="3" step="0.1" value="${nf(o.depth||PT[o.type].d,1).replace(',','.')}"></label>${o.type==='naturelle'?`<label>Zone plantée (%)<input type="number" data-ao="regen" min="10" max="70" step="5" value="${o.regen??40}"></label>`:''}<label>Chauffage${sel_('heat',o.heat,Object.entries(HEAT))}</label><label>Sécurité${sel_('safe',o.safe,Object.entries(SAFE))}</label><label>Reliée à${sel_('link',o.link||'',[['','Rien (ou automatique)'],...S.amen.filter(x=>x.kind!=='piscine').map(x=>[String(x.id),aName(x)])])}</label>`}
  else{f=`<label>Matériau${sel_('mat',o.mat,matsFor(a.kind).map(([k,m])=>[k,m.l]))}</label>${a.kind==='allee'?`<label>Usage${sel_('use',o.use,Object.entries(AUSE))}</label>`:''}${o.mat!=='pasjap'?`<label>Ce qu’il y a déjà au sol${sel_('base',o.base,Object.entries(BASEO))}</label><label>Évacuation de l’eau${sel_('drain',o.drain,Object.entries(DRAINO).filter(([k])=>a.kind==='terrasse'||k!=='caniveau'))}</label>`:''}<label>Qui réalise ?${sel_('who',o.who,Object.entries(WHO))}</label>${o.who==='diy'?`<label class="ck"><input type="checkbox" data-ao="gear"${o.gear?' checked':''}> J’ai déjà le matériel (pas de location)</label>`:''}${a.kind==='terrasse'&&o.who==='pro'?`<label class="ck"><input type="checkbox" data-ao="old10"${o.old10?' checked':''}> Habitation de plus de 10 ans</label>`:''}`}
  f+=`<label>Mon budget de (€)<input type="number" data-ao="bmin" min="0" step="500" value="${o.bmin||''}" placeholder="min"></label><label>à (€)<input type="number" data-ao="bmax" min="0" step="500" value="${o.bmax||''}" placeholder="max"></label>`;
  const rules=a.kind==='piscine'?poolRules(a,{A:I.A,deb:I.deb}):null;
  return `<div class="card zcard acard" data-aid="${a.id}"><h4><span class="sw" style="background:${K.c}"></span> ${esc(aName(a))}${a.label?' · '+esc(a.label):''} · ${nf(I.A)} m²</h4><div class="frow">${f}</div>
   ${I.warn.map(w=>`<p class="warn">${esc(w)}</p>`).join('')}<table class="stack"><tbody>${I.tech.map(r=>`<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table>
   ${rules&&rules.rows.length?`<h5>Permis : conditions de dispense (${rules.reg==='wal'?'Wallonie, CoDT':rules.reg==='vla'?'Flandre':'Bruxelles'})</h5><table class="stack amrules"><tbody>${rules.rows.map(r=>`<tr><td class="${r[0]==='✓'?'ok':r[0]==='✗'?'ko':'q'}">${r[0]}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table><p class="small">Conditions régionales relevées en 2026. La commune peut être plus stricte : vérifiez avant de commander.</p>`:''}
   <h5>Budget indicatif</h5><table class="stack"><thead><tr><th>Poste</th><th>Quantité</th><th>HTVA</th></tr></thead><tbody>${I.bud.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table>
   <p><b>Fait par un professionnel :</b> ${rg(I.pro)} TVAC (TVA ${I.vatPro} %)${I.diyOk&&a.kind!=='piscine'||a.kind==='piscine'&&I.diyOk?` · <b>moi-même :</b> ${rg(I.diy)} TVAC${I.hDiy?` et ≈ ${nf(Math.round(I.hDiy))} h de travail`:''}`:''}</p>
   ${fitMsg(est,B||envBud())}${alt.length?`<div class="chips"><span class="small">${(B||envBud())&&est[0]>((B||envBud())[1]||1e12)?'Pour rester dans le budget :':'Autres choix possibles dans le budget :'}</span>${alt.map(([k,l,e])=>`<button type="button" data-aalt="${k}" title="${esc(rg(e))}">${esc(l)} · ${esc(rg(e))}</button>`).join('')}</div>`:''}
   ${I.tips.filter(Boolean).map(t=>`<p class="small">💡 ${esc(t)}</p>`).join('')}
   ${a.kind!=='piscine'?deckHtml(a):''}<details><summary>Étapes de réalisation</summary><ol class="small">${I.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></details>
   ${I.gear.length?`<details><summary>Matériel nécessaire</summary><ul class="small">${I.gear.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></details>`:''}</div>`}
function renderFonc(){const box=$('#foncBox');if(!box)return;const A=S.amen||[];
  if(!A.length){box.innerHTML=`<p class="empty">Dessinez une terrasse, une allée ou une piscine sur la carte : « 2. Mon aménagement », puis « 🧱 Fonctionnel ».</p><div class="chips">${Object.entries(AK).map(([k,a])=>`<button type="button" data-adraw="${k}">${esc(a.l)}</button>`).join('')}</div>${tplHtml()}`;return}
  const L_=A.map(a=>[a,amenInfo(a)]),tot=L_.reduce((s,[a,I])=>add2(s,(I.o.who==='diy'&&I.diyOk)?I.diy:I.pro),[0,0]),EB=envBud(),c=PLACE.commune,lp=lawpGet();
  box.innerHTML=`<div class="card"><h4>Total de l’aménagement fonctionnel</h4><p class="big">${rg(tot)}</p><p class="small">TVA comprise, selon « qui réalise » pour chaque élément. Prix 2026 en Belgique, indicatifs : demandez toujours plusieurs devis.</p>${EB?fitMsg(tot,EB):''}</div>${tplHtml()}
   ${L_.map(([a,I])=>amenCard(a,I)).join('')}
   <div class="card lawai"><h4>Règles de ${c?esc(c):'votre commune'} pour la piscine, la terrasse et les allées</h4>${lp?lawHtml(lp):'<p class="small">L’IA cherche le règlement ou le guide d’urbanisme de la commune et résume les règles, avec les liens vers les sources.</p>'}<div class="chips"><button type="button" id="lawpGo" class="${lp?'':'pri'}"${c?'':' disabled'}>${lp?'Actualiser la recherche':'Chercher les règles de ma commune'}</button><button type="button" data-adraw="terrasse">+ Terrasse</button><button type="button" data-adraw="allee">+ Allée</button><button type="button" data-adraw="piscine">+ Piscine</button></div>${c?'':'<p class="small">Placez d’abord votre terrain : la commune est détectée automatiquement.</p>'}</div>`;requestAnimationFrame(drawDecks)}
$('#fonct').addEventListener('change',e=>{const tp=e.target.dataset.tp;if(tp){S.tpl[tp]=tp==='k'||tp==='w'?e.target.value:Math.max(0.5,parseFloat(String(e.target.value).replace(',','.'))||1);const op=!!e.target.closest('details[open]');renderFonc();const t=$('#foncBox .tplcard');if(t&&op)t.open=true;return}
  const dk=e.target.dataset.ad;if(dk){const card=e.target.closest('[data-aid]'),a=card&&S.amen.find(x=>String(x.id)===card.dataset.aid);if(!a)return;pushUndo();a.opts.deck={...(a.opts.deck||{})};let v=e.target.type==='checkbox'?(e.target.checked?1:0):e.target.value;if(['bl','bw','gap','H','ang'].includes(dk)){v=parseFloat(String(v).replace(',','.'));if(!isFinite(v))return}a.opts.deck[dk]=v;itemsChanged(false);renderFonc();saveNow(true);return}
  const k=e.target.dataset.ao;if(!k)return;const card=e.target.closest('[data-aid]');const a=card&&S.amen.find(x=>String(x.id)===card.dataset.aid);if(!a)return;pushUndo();a.opts=a.opts||{};let v=e.target.type==='checkbox'?(e.target.checked?1:0):e.target.value;
  if(['depth','regen','bmin','bmax'].includes(k)){v=parseFloat(String(v).replace(',','.'));if(!(v>=0))v=0}a.opts[k]=v;if(k==='type')a.opts.depth=PT[v].d;itemsChanged(false);renderFonc();saveNow(true)});
$('#fonct').addEventListener('click',async e=>{if(e.target.closest('#tplGo')){const T=S.tpl;placeTerrace(T.k,+T.A,+T.B,+T.a,+T.b,T.w);return}const d=e.target.closest('[data-adraw]');if(d){setWant(AK[d.dataset.adraw].w,true);renderWants();S.cside='fonc';try{setPhase('create')}catch(err){}showTab('carte',true);setMode('a_'+d.dataset.adraw);return}
  const al=e.target.closest('[data-aalt]');if(al){const card=al.closest('[data-aid]'),a=card&&S.amen.find(x=>String(x.id)===card.dataset.aid);if(!a)return;pushUndo();const v=al.dataset.aalt;
    if(a.kind==='piscine'){if(v==='size'){toast('Réduisez le bassin : « Éléments sur la carte » → la piscine → « Agrandir ou réduire ».');return}a.opts.type=v;a.opts.depth=PT[v].d}else a.opts.mat=v;itemsChanged(false);renderFonc();saveNow(true);return}
  if(!e.target.closest('#lawpGo'))return;const b=$('#lawpGo');if(!aiReady()){toast('La recherche par IA n’est pas activée sur ce site (serveur relais).');return}
  b.disabled=true;b.textContent='Recherche en cours… (30 à 60 secondes)';const reg=regionKey(),P=S.amen.map(a=>{const o=a.opts||{};return `${aName(a)} ${nf(areaLL(a.pts))} m²${a.kind==='piscine'?' ('+(PT[o.type]||PT.coque).l+')':AMAT[o.mat]?' ('+AMAT[o.mat].l+')':''}`}).join(' ; ');
  try{const r=await askWeb(LAWP_SYS,`Commune : ${PLACE.commune}${PLACE.cp?' ('+PLACE.cp+')':''}, région : ${reg==='vla'?'Flandre':reg==='bxl'?'Bruxelles-Capitale':'Wallonie'}, Belgique.\nProjet : ${P||'terrasse et piscine de jardin'}.\nQuelles règles s’appliquent (permis ou dispense, superficie, distance aux limites, imperméabilisation et eaux de pluie) ?`,4);
    const L={...r,date:new Date().toLocaleDateString('fr-BE'),commune:PLACE.commune};try{localStorage.setItem(lawpKey(),JSON.stringify(L))}catch(err){}renderFonc()}
  catch(err){toast('Recherche impossible : '+(err.message||err));renderFonc()}});
{const _ic23=itemsChanged;itemsChanged=function(a){_ic23(a);const s=$('#fonct');if(s&&!s.classList.contains('tabhide'))renderFonc()}}
{const _ss23=stepSecs;stepSecs=function(n){const s=_ss23(n);if(n===4&&(S.amen.length||['terrasse','allee','piscine'].some(wantOn))&&!s.includes('fonct')){const i=s.indexOf('machines');i>=0?s.splice(i,0,'fonct'):s.push('fonct')}return s}}
{const _at23=applyTabs;applyTabs=function(sel){_at23(sel);if(sel.includes('fonct'))renderFonc()}}


/* --- plan de pose de la terrasse (calepinage), à la manière d’un configurateur de terrasse --- */
const PLANK=['bois','exo','composite'],SLAB=['ceram','pierre','dalle','paves','pnat'];
const PFMT={paves:{'22x11':'22 × 11 cm (pavé béton courant)','20x10':'20 × 10 cm (klinker, pavé)','21x10.5':'21 × 10,5 cm (klinker)','30x20':'30 × 20 cm','20x20':'20 × 20 cm'},pnat:{'10x10':'10 × 10 cm (pavé mosaïque)','15x15':'15 × 15 cm','14x20':'14 × 20 cm (pavé de rue)','20x20':'20 × 20 cm (platine)'},
 dalle:{'30x30':'30 × 30 cm','40x40':'40 × 40 cm','60x40':'60 × 40 cm','60x30':'60 × 30 cm','60x60':'60 × 60 cm','80x80':'80 × 80 cm','90x45':'90 × 45 cm','100x100':'100 × 100 cm','opus':'Opus : 4 formats (60 × 60, 60 × 40, 40 × 60, 40 × 40)'}};PFMT.pierre=PFMT.dalle;PFMT.ceram=PFMT.dalle;
const PLAY={droit:'Pose droite, joints alignés',demi:'Joints décalés d’un demi (à l’anglaise)',tiers:'Joints décalés d’un tiers',diag:'Pose en diagonale (45°)',chevron90:'Chevrons à 90° (arête de poisson)',chevron45:'Chevrons à 45°',panier:'Panier tressé (par paires)',opus:'Opus (formats mélangés)'};
const PWASTE={droit:0.05,demi:0.05,tiers:0.06,diag:0.1,chevron90:0.08,chevron45:0.12,panier:0.07,opus:0.08};
const fmtLW=f=>{const m=String(f).split('x').map(Number);return[Math.max(m[0],m[1])/100,Math.min(m[0],m[1])/100]};
const layOk=(f,k)=>{if(f==='opus')return k==='opus';if(k==='opus')return false;const[L,W]=fmtLW(f);if(['chevron90','chevron45','panier'].includes(k))return Math.abs(L/W-2)<0.05;return true};
function layUnits(lay,f,j,box){const out=[],[x0,y0,x1,y1]=box;if(lay==='opus'){const M=[[0,0,0.6,0.6],[0.6,0,0.4,0.6],[0,0.6,0.6,0.4],[0.6,0.6,0.4,0.4]];for(let r=Math.floor(y0)-1;r<=y1+1;r++){const off=(((r%2)+2)%2)*0.4;for(let c=Math.floor(x0)-2;c<=x1+1;c++){const fl=((c+r)%2+2)%2;M.forEach(t=>out.push([c+off+(fl?1-t[0]-t[2]:t[0]),r+(fl?1-t[1]-t[3]:t[1]),t[2]-j,t[3]-j]))}}return out}
  const[L,W]=fmtLW(f),Lp=L+j,Wp=W+j;if(lay==='chevron90'||lay==='chevron45'){const a=Lp,b=Lp/2,N=Math.ceil(Math.max(x1-x0,y1-y0)/b)+4,cx=(x0+x1)/2,cy=(y0+y1)/2,m0=Math.round((cx+cy)/(2*b)),n0=Math.round((cx-cy)/(2*a));
    for(let m=m0-N;m<=m0+N;m++)for(let n=n0-N;n<=n0+N;n++){const ox=m*b+n*a,oy=m*b-n*a;if(ox>x1+a||ox<x0-2*a||oy>y1+a||oy<y0-2*a)continue;out.push([ox,oy,a-j,b-j],[ox,oy+b,b-j,a-j])}return out}
  if(lay==='panier'){const B=Lp;for(let i=Math.floor(x0/B)-1;i<=x1/B+1;i++)for(let k=Math.floor(y0/B)-1;k<=y1/B+1;k++){const bx=i*B,by=k*B;if((i+k)%2===0)out.push([bx,by,B-j,B/2-j],[bx,by+B/2,B-j,B/2-j]);else out.push([bx,by,B/2-j,B-j],[bx+B/2,by,B/2-j,B-j])}return out}
  for(let r=Math.floor(y0/Wp)-1;r<=y1/Wp+1;r++){const off=lay==='demi'?(((r%2)+2)%2)*Lp/2:lay==='tiers'?(((r%3)+3)%3)*Lp/3:0;for(let c=Math.floor(x0/Lp)-2;c<=x1/Lp+1;c++)out.push([c*Lp+off,r*Wp,L,W])}return out}
const DCOL={rouge:['Rouge brique','#9c4a37'],nuance:['Nuancé brun-rouge','#8a6a5b'],gris:['Gris clair','#a3a7a8'],anthra:['Anthracite','#4b4f52'],brun:['Brun','#6d4c3d'],sable:['Sable','#cbb38f'],teck:['Teck','#a0703f'],naturel:['Bois naturel','#b98b5a'],ipe:['Bois exotique foncé','#7a4b33'],bleu:['Bleu-gris (pierre bleue)','#5f6b73'],beige:['Beige','#d6c7ad']};
const DSENS={perp:'Perpendiculaire à la maison (l’eau suit les rainures)',para:'Parallèle à la maison',d45:'En diagonale (45°)',free:'Angle libre'};
const DPAT={decal:'Joints décalés (à l’anglaise)',aligne:'Joints alignés (par bandes)'};
const DSUB={beton:'Dalle de béton',gravier:'Gravier ou gravillons compactés',terre:'Terre (à préparer)'};
const SLABS={'60x60':[0.6,0.6],'40x80':[0.4,0.8],'80x80':[0.8,0.8],'45x90':[0.45,0.9],'100x100':[1,1]};
const DPLOT=[[0,2,'cales ou lambourdes posées à plat'],[2,4,'plots réglables de 20 à 40 mm'],[4,7,'plots réglables de 40 à 70 mm'],[7,12,'plots réglables de 70 à 120 mm'],[12,22,'plots réglables de 120 à 220 mm'],[22,35,'plots réglables de 220 à 350 mm']];
function deckDef(a){const o=a.opts||{},m=o.mat,sub=o.base==='slab'?'beton':o.base==='stab'?'gravier':'terre';
  const fmt0={paves:'22x11',pnat:'15x15',dalle:'60x40',pierre:'60x60',ceram:'60x60'}[m]||'60x60',D={bl:m==='bois'?4.2:3.6,bw:m==='bois'?14.5:14,gap:5,col:m==='composite'?'gris':m==='exo'?'ipe':m==='pierre'?'bleu':m==='ceram'?'gris':m==='dalle'?'beige':m==='paves'?'nuance':m==='pnat'?'gris':'naturel',sens:SLAB.includes(m)?'para':'perp',ang:30,pat:'decal',start:'house',rive:1,onglet:1,sub,H:12,fmt:fmt0,lay:m==='paves'||m==='pnat'?'demi':'droit',joint:m==='pnat'?10:m==='pierre'?8:3,bord:1,...(o.deck||{})};
  if(SLAB.includes(m)&&!(PFMT[m]||{})[D.fmt])D.fmt=fmt0;if(SLAB.includes(m)&&!layOk(D.fmt,D.lay))D.lay=D.fmt==='opus'?'opus':'droit';return D}
function frameOf(a){const c=cen(a.pts),mp=mPer(c[0]),XY=p=>[(p[1]-c[1])*mp,(p[0]-c[0])*111320],P=a.pts.map(XY);let phi=null,hb=null,best=1e9;
  S.shapes.filter(s=>s.kind==='obsPoly'&&s.nat!=='caduc'&&s.nat!=='haie').forEach(s=>{const Q=s.pts.map(XY);Q.forEach((q,i)=>{const r=Q[(i+1)%Q.length],vx=r[0]-q[0],vy=r[1]-q[1],L2=vx*vx+vy*vy,t=L2?Math.max(0,Math.min(1,-(q[0]*vx+q[1]*vy)/L2)):0,d=Math.hypot(q[0]+vx*t,q[1]+vy*t);if(d<best){best=d;phi=Math.atan2(vy,vx);hb=cen(Q)}})});
  if(a.kind==='allee'){phi=null;best=1e9}
  if(phi==null||best>12){let bl=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(l>bl){bl=l;phi=Math.atan2(q[1]-p[1],q[0]-p[0])}});hb=null}
  return{c,mp,P,phi,hb}}
function segsAt(Q,v,iu,iv){const xs=[];for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length];if((a[iv]<=v&&b[iv]>v)||(b[iv]<=v&&a[iv]>v))xs.push(a[iu]+(v-a[iv])*(b[iu]-a[iu])/(b[iv]-a[iv]))}xs.sort((x,y)=>x-y);const out=[];for(let i=0;i+1<xs.length;i+=2)out.push([xs[i],xs[i+1]]);return out}
function deckCalc(a){const o={...ADEF('terrasse'),...(a.opts||{})},d=deckDef(a),F=frameOf(a),m=o.mat,plank=PLANK.includes(m),slab=SLAB.includes(m);if(!plank&&!slab)return null;
  let th=F.phi+(d.sens==='perp'?Math.PI/2:d.sens==='d45'?Math.PI/4:d.sens==='free'?(+d.ang||0)*Math.PI/180:0);if(slab)th=F.phi;
  const ct=Math.cos(th),st=Math.sin(th),UV=([x,y])=>[x*ct+y*st,-x*st+y*ct],XY=([u,v])=>[u*ct-v*st,u*st+v*ct],Q=F.P.map(UV),us=Q.map(p=>p[0]),vs=Q.map(p=>p[1]),u0=Math.min(...us),u1=Math.max(...us),v0=Math.min(...vs),v1=Math.max(...vs);
  const H=F.hb?UV(F.hb):[u0-1,v0-1],hv=H[1]<(v0+v1)/2?'min':'max',hu=H[0]<(u0+u1)/2?'min':'max',fromH=d.start==='house',A=areaLL(a.pts),per=lenLL([...a.pts,a.pts[0]]),rows=[],items=[],joists=[],plots=[],seams=[];
  const ex=F.hb?(()=>{const hp=UV(F.hb);let mx=0;Q.forEach(p=>{const dd=Math.abs(p[1]-(hv==='min'?v0:v1));mx=Math.max(mx,dd)});return mx})():v1-v0;
  if(plank){const p=(d.bw/100)+(d.gap/1000),n=Math.max(1,Math.ceil((v1-v0)/p)),start=fromH?(hv==='min'?v0:v1-n*p):(hv==='min'?v1-n*p:v0);let Lb=0;
    for(let i=0;i<n;i++){const va=start+i*p,vm=va+p/2,sg=segsAt(Q,vm,0,1);sg.forEach(([a1,a2])=>{Lb+=a2-a1;const off=d.pat==='decal'?(i%3)*d.bl/3:0,base=fromH===(hu==='min')?a1:a2;const ends=[];for(let k=-3;k<200;k++){const uu=fromH===(hu==='min')?base+off+k*d.bl:base-off-k*d.bl;if(uu>a1+0.05&&uu<a2-0.05)ends.push(uu);if(k*d.bl>a2-a1+d.bl)break}rows.push({v:[va,va+d.bw/100],u:[a1,a2],ends})})}
    const e=(m==='composite'?0.4:0.5)*(d.sens==='d45'||d.sens==='free'?0.75:1),spl=m==='composite'?0.5:0.6;let Lj=0,np=0;
    for(let u=u0+0.05;u<=u1-0.04;u+=e){segsAt(Q,u,1,0).forEach(([b1,b2])=>{const l=b2-b1;if(l<0.1)return;Lj+=l;joists.push({u,v:[b1,b2]});const k=Math.max(2,Math.ceil(l/spl)+1);for(let j=0;j<k;j++)plots.push([u,b1+(l)*j/(k-1)]);np+=k})}
    const xj=(d.pat==='decal'?0.15:0.1)+(d.rive?per*0.5/Math.max(Lj,1):0),Ljt=Lj*(1+xj),w=d.pat==='decal'?0.07:0.05,wa=d.sens==='d45'||d.sens==='free'?0.06:0,nb=Math.ceil(Lb*(1+w+wa)/d.bl),nr=d.rive?Math.ceil(per*1.1/d.bl):0,cross=Math.ceil(Lb/e*1.05);
    items.push(['Lames',`${nb} lames de ${nf(d.bl,1)} m`,`${nf(d.bw,1)} cm de large, ${DCOL[d.col]?DCOL[d.col][0].toLowerCase():''} ; ${nf(Lb,0)} m linéaires + ${Math.round((w+wa)*100)} % de chutes`]);
    if(nr)items.push(['Lames de rive (bordure)',`${nr} lames de ${nf(d.bl,1)} m`,`${nf(per,1)} m de périmètre${d.onglet?', angles coupés en onglet (45°)':''}`]);
    items.push(['Lambourdes',`${Math.ceil(Ljt/4)} de 4 m`,`${nf(Ljt,0)} m, entraxe ${Math.round(e*100)} cm${d.pat==='decal'?' ; doublez la lambourde sous chaque about de lame':''}`]);
    const hp=d.H-(m==='composite'?2.3:2.1)-4.5,drop=Math.max(0,ex)*0.01*100,rg_=DPLOT.find(r=>hp>=r[0]&&hp<r[1]),rgLo=DPLOT.find(r=>hp-drop>=r[0]&&hp-drop<r[1]);
    items.push([hp<2?'Cales de calage':'Plots',`${np}`,hp<2?'Lambourdes posées sur cales ou bandes de caoutchouc':`${rg_?rg_[2]:hp>=35?'hauteur trop grande pour des plots : structure sur pilotis à faire étudier':'plots réglables'}${rgLo&&rg_&&rgLo!==rg_?` côté maison, ${rgLo[2].replace('plots réglables ','')} côté jardin`:''} (≈ ${nf(Math.max(0,hp),1)} cm contre la maison, ${nf(Math.max(0,hp-drop),1)} cm au bout, pour une pente de 1 %)`]);
    items.push([m==='composite'?'Clips de fixation':'Vis inox',m==='composite'?`${cross}`:`${cross*2}`,m==='composite'?'un clip à chaque croisement lame-lambourde, plus les clips de départ':'deux vis par croisement lame-lambourde, avant-trou conseillé']);
    items.push(['Vis lambourde-plot',`${np}`,'une par plot']);
    if(d.sub!=='beton'){items.push(['Géotextile',`${nf(A*1.1,0)} m²`,'contre les mauvaises herbes']);items.push(['Dalles d’appui sous plots',`${np}`,'dalle béton ou pavé de 30 × 30 cm sur sol compacté']);if(d.sub==='terre')items.push(['Gravier ou empierrement compacté',`${nf(A*0.1,1)} m³`,'10 cm sous la terrasse'])}
    return{mode:'plank',d,F,th,XY,Q,rows,joists,plots,items,A,per,u:[u0,u1],v:[v0,v1],L:Lb,e,hp,drop}}
  const lay=d.lay,rot=lay==='diag'||lay==='chevron45'?Math.PI/4:0,cr=Math.cos(th+rot),sr=Math.sin(th+rot),PF=([x,y])=>[x*cr+y*sr,-x*sr+y*cr],FP=([u,v])=>[u*cr-v*sr,u*sr+v*cr],Qp=F.P.map(PF),pu=Qp.map(p=>p[0]),pv=Qp.map(p=>p[1]);
  const jj=(+d.joint||3)/1000,onPlots=m==='ceram'||(d.sub==='beton'&&(m==='dalle'||m==='pierre')&&o.base==='slab'&&false);
  const Hq=F.hb?PF(F.hb):null,sx=Hq&&Hq[0]>(Math.min(...pu)+Math.max(...pu))/2?-1:1,sy=Hq&&Hq[1]>(Math.min(...pv)+Math.max(...pv))/2?-1:1,fH=d.start==='house';
  const ox=fH?(sx>0?Math.min(...pu):Math.max(...pu)):(sx>0?Math.max(...pu):Math.min(...pu)),oy=fH?(sy>0?Math.min(...pv):Math.max(...pv)):(sy>0?Math.max(...pv):Math.min(...pv));
  const Ql=Qp.map(([u,v])=>[(u-ox)*sx,(v-oy)*sy]),bx=[Math.min(...Ql.map(p=>p[0])),Math.min(...Ql.map(p=>p[1])),Math.max(...Ql.map(p=>p[0])),Math.max(...Ql.map(p=>p[1]))];
  const ins=p=>{let c=false;for(let i=0,k=Ql.length-1;i<Ql.length;k=i++){const a1=Ql[i],b1=Ql[k];if((a1[1]>p[1])!==(b1[1]>p[1])&&p[0]<(b1[0]-a1[0])*(p[1]-a1[1])/(b1[1]-a1[1])+a1[0])c=!c}return c};
  const U=layUnits(lay,d.fmt,jj,bx),cells=[],cnt=new Map();let full=0,cut=0;
  U.forEach(([x,y,w,h])=>{if(x>bx[2]||y>bx[3]||x+w<bx[0]||y+h<bx[1])return;const cs=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],k=cs.filter(ins).length+(ins([x+w/2,y+h/2])?1:0),vin=k===0&&Ql.some(p=>p[0]>x&&p[0]<x+w&&p[1]>y&&p[1]<y+h);if(!k&&!vin)return;k===5?full++:cut++;cells.push({c:cs,f:k===5});const key=lay==='opus'?`${Math.round(Math.max(w,h)*100+3)}×${Math.round(Math.min(w,h)*100+3)}`:'';cnt.set(key,(cnt.get(key)||0)+1)});
  const toXY=([x,y])=>FP([x*sx+ox,y*sy+oy]),w0=PWASTE[lay]||0.06;
  if(lay==='opus'){const mods=Math.ceil(A*(1+w0)/1.0);items.push(['Dalles opus',`${mods} modules de 1 m²`,`soit ${mods} dalles de 60 × 60, ${mods*2} de 60 × 40 et ${mods} de 40 × 40 ; ${cut} dalles à découper environ`])}
  else{const[L,W]=fmtLW(d.fmt),n=Math.ceil(A/((L+jj)*(W+jj))*(1+w0)),pm2=1/((L+jj)*(W+jj));items.push([m==='paves'||m==='pnat'?'Pavés':'Dalles',`${n} pièces de ${String(d.fmt).replace('x',' × ')} cm`,`≈ ${nf(pm2,1)} au m², + ${Math.round(w0*100)} % de chutes pour « ${PLAY[lay].toLowerCase()} » ; ${cut} pièces à découper environ ; ${DCOL[d.col]?DCOL[d.col][0].toLowerCase():''}`])}
  const car=a.kind==='allee'&&o.use==='voiture',nb=nearBld(a),hl=nb&&nb.d<=1.5&&a.kind==='terrasse'?houseEdgeLen(a):0,bl=Math.max(0,per-hl);
  if(onPlots){const nodes=new Set();cells.forEach(c=>c.c.forEach(q=>nodes.add(q.map(z=>z.toFixed(2)).join(','))));const hp=d.H-2,rg_=DPLOT.find(r=>hp>=r[0]&&hp<r[1]);items.push(['Plots',`${nodes.size}`,`un plot à chaque angle de dalle, ${rg_?rg_[2]:'hauteur à étudier'}`],['Têtes de plot et croisillons',`${nodes.size}`,`joint de ${Math.round(jj*1000)} mm`]);if(d.sub!=='beton')items.push(['Géotextile',`${nf(A*1.1,0)} m²`,'contre les mauvaises herbes'])}
  else{if(d.bord&&bl>0.5)items.push(['Bordures',`${Math.ceil(bl)} pièces de 1 m`,`${nf(bl,1)} m${hl?' (sans le côté maison)':''}, posées sur ${nf(bl*0.04,2)} m³ de béton maigre`]);
    if(o.base==='new'||o.base==='old')items.push(['Empierrement 0/32',`${nf(A*(car?0.25:0.18),1)} m³`,`${car?'25':'15 à 20'} cm compactés à la plaque vibrante`],['Géotextile',`${nf(A*1.1,0)} m²`,'sous l’empierrement']);else if(o.base==='stab')items.push(['Empierrement d’appoint',`${nf(A*0.03,1)} m³`,'pour reprofiler']);
    if(o.base==='slab'&&m!=='paves'&&m!=='pnat')items.push(['Mortier-colle drainant',`${nf(A*1.1,0)} m²`,'pose collée sur la dalle existante']);else items.push([m==='paves'||m==='pnat'?'Sable de pose':'Sable stabilisé ou mortier drainant',`${nf(A*0.04,1)} m³`,'lit de pose de 3 à 5 cm']);
    items.push([m==='paves'||m==='pnat'?'Sable de jointoiement':'Mortier de joint ou sable polymère',`≈ ${nf(A*(jj>0.006?5:2),0)} kg`,`joints de ${Math.round(jj*1000)} mm`])}
  return{mode:'slab',d,F,th,XY:toXY,Q:Ql,cells,lay,items,A,per,toXY}}
function drawDeck(cv,a){const R=deckCalc(a);if(!R||!cv)return;const W=cv.width=cv.clientWidth?Math.round(cv.clientWidth*1.5):900,F=R.F,toW=([x,y])=>[x,y];
  const allXY=[...F.P],B=window.__dzNoH?[]:S.shapes.filter(s=>s.kind==='obsPoly').map(s=>s.pts.map(p=>[(p[1]-F.c[1])*F.mp,(p[0]-F.c[0])*111320])).filter(Q=>Q.some(q=>Math.hypot(q[0],q[1])<25));/* cadrage : la terrasse et ses abords immédiats seulement */
  const xs=allXY.map(p=>p[0]),ys=allXY.map(p=>p[1]),mg=Math.max(1.5,0.2*Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys))),x0=Math.min(...xs)-mg,x1=Math.max(...xs)+mg,y0=Math.min(...ys)-mg,y1=Math.max(...ys)+mg,sc=Math.min(W/(x1-x0),W*0.8/(y1-y0)),Hh=cv.height=Math.round((y1-y0)*sc)+60;
  const g=cv.getContext('2d'),X=([x,y])=>[(x-x0)*sc,(y1-y)*sc],XU=uv=>X(R.XY(uv));g.fillStyle='#fff';g.fillRect(0,0,W,Hh);
  B.forEach(Q=>{g.beginPath();Q.forEach((q,i)=>{const p=X(q);i?g.lineTo(...p):g.moveTo(...p)});g.closePath();g.fillStyle='#e7e2dc';g.fill();g.strokeStyle='#8d8580';g.lineWidth=2;g.stroke()});
  const col=(DCOL[R.d.col]||DCOL.gris)[1];g.save();g.beginPath();F.P.forEach((q,i)=>{const p=X(q);i?g.lineTo(...p):g.moveTo(...p)});g.closePath();g.fillStyle=col;g.fill();g.clip();
  if(R.mode==='plank'){g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;R.rows.forEach(r=>{[r.v[0],r.v[1]].forEach(v=>{g.beginPath();g.moveTo(...XU([r.u[0],v]));g.lineTo(...XU([r.u[1],v]));g.stroke()});r.ends.forEach(u=>{g.beginPath();g.moveTo(...XU([u,r.v[0]]));g.lineTo(...XU([u,r.v[1]]));g.stroke()})});
    g.setLineDash([4,4]);g.strokeStyle='rgba(200,40,40,.55)';R.joists.forEach(j=>{g.beginPath();g.moveTo(...XU([j.u,j.v[0]]));g.lineTo(...XU([j.u,j.v[1]]));g.stroke()});g.setLineDash([]);g.fillStyle='rgba(200,40,40,.8)';R.plots.forEach(p=>{const q=XU(p);g.beginPath();g.arc(q[0],q[1],Math.max(1.5,sc*0.04),0,7);g.fill()})}
  else{g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=R.cells.length>1500?0.6:1;R.cells.forEach((c,i)=>{g.beginPath();c.c.forEach((q,k)=>{const p=X(R.toXY(q));k?g.lineTo(...p):g.moveTo(...p)});g.closePath();if(i%7===3){g.fillStyle='rgba(0,0,0,.06)';g.fill()}g.stroke()})}
  g.restore();g.beginPath();F.P.forEach((q,i)=>{const p=X(q);i?g.lineTo(...p):g.moveTo(...p)});g.closePath();g.strokeStyle='#222';g.lineWidth=2;g.stroke();
  const fs=Math.max(12,Math.round(W/60));g.font=`${fs}px sans-serif`;g.fillStyle='#222';g.textAlign='center';g.textBaseline='middle';
  F.P.forEach((p,i)=>{const q=F.P[(i+1)%F.P.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(l<0.6)return;const m=X([(p[0]+q[0])/2,(p[1]+q[1])/2]),cc=X([0,0]),dx=m[0]-cc[0],dy=m[1]-cc[1],dn=Math.hypot(dx,dy)||1,t=`${nf(l,2)} m`;const px=m[0]+dx/dn*fs*1.1,py=m[1]+dy/dn*fs*1.1;g.lineWidth=4;g.strokeStyle='rgba(255,255,255,.9)';g.strokeText(t,px,py);g.fillText(t,px,py)});
  const by=Hh-24,bar=[1,2,5].find(v=>v*sc>W*0.12)||5;g.fillRect(16,by,bar*sc,5);g.textAlign='left';g.fillText(`${bar} m`,22+bar*sc,by+3);g.beginPath();g.moveTo(W-30,by+10);g.lineTo(W-22,by-16);g.lineTo(W-14,by+10);g.closePath();g.fill();g.fillText('N',W-28,by-26);
  g.font=`${Math.round(fs*0.85)}px sans-serif`;g.fillStyle='#b71c1c';g.fillText(R.mode==='plank'?'— — lambourdes   ● plots':PLAY[R.lay]||'',W*0.35,by+3);return cv}
function deckPng(a,W){try{const cv=document.createElement('canvas');cv.style.width=(W||1200)+'px';Object.defineProperty(cv,'clientWidth',{value:(W||1200)/1.5});drawDeck(cv,a);return{data:cv.toDataURL('image/png'),w:Math.round(cv.width/2),h:Math.round(cv.height/2)}}catch(e){return null}}
function deckHtml(a){const R=deckCalc(a);if(!R)return'';const d=R.d,m=(a.opts||{}).mat,dsel=(k,v,opts)=>`<select data-ad="${k}">${opts.map(([x,l])=>`<option value="${x}"${String(x)===String(v)?' selected':''}>${esc(l)}</option>`).join('')}</select>`,cols=Object.entries(DCOL).filter(([k])=>R.mode==='plank'?!['bleu','beige','rouge','nuance'].includes(k):!['teck','naturel','ipe'].includes(k)).map(([k,v])=>[k,v[0]]);
  const f=R.mode==='plank'?`<label>Longueur des lames${dsel('bl',d.bl,[[2.2,'2,20 m'],[2.4,'2,40 m'],[3,'3,00 m'],[3.6,'3,60 m'],[4,'4,00 m'],[4.2,'4,20 m'],[4.8,'4,80 m']])}</label><label>Largeur (cm)${dsel('bw',d.bw,[[9,'9 cm'],[12,'12 cm'],[14,'14 cm'],[14.5,'14,5 cm'],[19,'19 cm']])}</label><label>Espacement (mm)<input type="number" data-ad="gap" min="2" max="10" step="1" value="${d.gap}"></label><label>Couleur${dsel('col',d.col,cols)}</label><label>Sens de pose${dsel('sens',d.sens,Object.entries(DSENS))}</label>${d.sens==='free'?`<label>Angle par rapport à la maison (°)<input type="number" data-ad="ang" min="-90" max="90" step="5" value="${d.ang}"></label>`:''}<label>Schéma de pose${dsel('pat',d.pat,Object.entries(DPAT))}</label><label>Départ des lames${dsel('start',d.start,[['house','Depuis la maison'],['far','Depuis le jardin']])}</label><label class="ck"><input type="checkbox" data-ad="rive"${d.rive?' checked':''}> Lames de rive en bordure</label>${d.rive?`<label class="ck"><input type="checkbox" data-ad="onglet"${d.onglet?' checked':''}> Coupes d’onglet aux angles</label>`:''}`
   :`<label>Format${dsel('fmt',d.fmt,Object.entries(PFMT[m]||PFMT.dalle))}</label><label>Calepinage${dsel('lay',d.lay,Object.entries(PLAY).filter(([k])=>layOk(d.fmt,k)))}</label><label>Joint (mm)<input type="number" data-ad="joint" min="2" max="20" step="1" value="${d.joint}"></label><label>Couleur${dsel('col',d.col,cols)}</label><label>Départ de la pose${dsel('start',d.start,[['house',a.kind==='allee'?'Pièces entières au début de l’allée':'Pièces entières contre la maison'],['far',a.kind==='allee'?'Pièces entières à la fin':'Pièces entières côté jardin']])}</label>${m!=='ceram'?`<label class="ck"><input type="checkbox" data-ad="bord"${d.bord?' checked':''}> Bordures</label>`:''}`;
  return `<details class="deck" open><summary><b>Plan de pose et liste de matériel</b></summary><div class="frow">${f}${R.mode==='plank'||m==='ceram'?`<label>Support${dsel('sub',d.sub,Object.entries(DSUB))}</label><label>Hauteur finie au-dessus du support (cm)<input type="number" data-ad="H" min="3" max="80" step="1" value="${d.H}"></label>`:''}</div>
   <canvas class="deckcv" data-deck="${a.id}" style="width:100%;max-width:720px;display:block;border:1px solid var(--line);border-radius:10px;background:#fff"></canvas>
   <table class="stack"><thead><tr><th>Article</th><th>Quantité</th><th>Détail</th></tr></thead><tbody>${R.items.map(r=>`<tr><td>${esc(r[0])}</td><td><b>${esc(r[1])}</b></td><td class="small">${esc(r[2])}</td></tr>`).join('')}</tbody></table>
   <p class="small">${R.mode==='plank'?`Lames posées ${d.sens==='perp'?'perpendiculairement à la façade : l’eau s’évacue dans le sens des rainures, vers le jardin':d.sens==='para'?'parallèlement à la façade':'en biais : plus de coupes et un entraxe de lambourdes réduit'}. Vérifiez l’entraxe, l’espacement et la fixation dans la notice du fabricant des lames.`:`Calepinage ${a.kind==='allee'?'aligné sur l’axe de l’allée':'aligné sur la façade la plus proche'}. Quantités avec ${Math.round((PWASTE[R.lay]||0.06)*100)} % de chutes et de casse ; les motifs en chevrons ou en diagonale demandent plus de coupes. Demandez une palette entière pour garder la même teinte partout.`} Pour un rendu réaliste, utilisez l’onglet « Rendus sur photo ».</p></details>`}
function drawDecks(){document.querySelectorAll('canvas.deckcv').forEach(cv=>{const a=S.amen.find(x=>String(x.id)===cv.dataset.deck);if(a)try{drawDeck(cv,a)}catch(e){console.warn('deck',e)}})}
/* création d’une terrasse sur mesure (rectangle, L, T, U) */
const TSHAPE={rect:'Rectangle',L:'En L',T:'En T',U:'En U'};
function tShapePts(k,A,B,a,b){if(k==='L')return[[-A/2,0],[A/2,0],[A/2,B-b],[A/2-a,B-b],[A/2-a,B],[-A/2,B]];if(k==='T'){const s=Math.min(a,A);return[[-A/2,0],[A/2,0],[A/2,b],[s/2,b],[s/2,B],[-s/2,B],[-s/2,b],[-A/2,b]]}
  if(k==='U'){const w=Math.min(a,A-0.6),arm=(A-w)/2;return[[-A/2,0],[A/2,0],[A/2,B],[A/2-arm,B],[A/2-arm,B-b],[-A/2+arm,B-b],[-A/2+arm,B],[-A/2,B]]}return[[-A/2,0],[A/2,0],[A/2,B],[-A/2,B]]}
function placeTerrace(k,A,B,a,b,where){if(S.lat==null){toast('Placez d’abord votre terrain sur la carte.');return}const c0=[S.lat,S.lon],mp=mPer(c0[0]),XY=p=>[(p[1]-c0[1])*mp,(p[0]-c0[0])*111320],LL=([x,y])=>[c0[0]+y/111320,c0[1]+x/mp];
  let O=[0,0],u=[1,0],v=[0,1],off=-B/2;const Bs=S.shapes.filter(s=>s.kind==='obsPoly'&&s.nat!=='caduc'&&s.nat!=='haie').sort((x,y)=>areaLL(y.pts)-areaLL(x.pts));
  if(where==='house'&&Bs.length){const Q=Bs[0].pts.map(XY),C=cen(Q);let best=-9;Q.forEach((p,i)=>{const q=Q[(i+1)%Q.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(l<1)return;const t=[(q[0]-p[0])/l,(q[1]-p[1])/l];let nrm=[t[1],-t[0]];const mid=[(p[0]+q[0])/2,(p[1]+q[1])/2];if((mid[0]-C[0])*nrm[0]+(mid[1]-C[1])*nrm[1]<0)nrm=[-nrm[0],-nrm[1]];const sc=-nrm[1]+Math.min(1,l/A)*0.3;if(sc>best){best=sc;O=mid;u=t;v=nrm}});off=0.02}
  else if(where==='house')toast('Aucun bâtiment dessiné : la terrasse est placée au point d’étude. Dessinez la maison dans « 1. L’existant » pour la coller à la façade.');
  const pts=tShapePts(k,A,B,a,b).map(([x,y])=>LL([O[0]+u[0]*x+v[0]*(y+off),O[1]+u[1]*x+v[1]*(y+off)]));pushUndo();const id=++itemId,o=ADEF('terrasse'),E=S.env||{};if(E.f_terr&&E.f_terr!=='auto'&&AMAT[E.f_terr])o.mat=E.f_terr;if(E.diy==='me')o.who='diy';
  S.amen.push({id,pts,kind:'terrasse',opts:o});initGeom(id);setWant('terrasse',true);itemsChanged(false);renderFonc();saveNow(true);toast(`Terrasse ${TSHAPE[k].toLowerCase()} de ${nf(areaLL(pts))} m² ajoutée sur la carte. Pour la déplacer : « Éléments sur la carte » → la terrasse → « Modifier la forme ».`)}
function tplHtml(){const T=S.tpl||(S.tpl={k:'rect',A:5,B:4,a:2,b:2,w:'house'}),n=(k,l,st)=>`<label>${l}<input type="number" data-tp="${k}" min="0.5" max="40" step="${st||0.1}" value="${T[k]}"></label>`;
  return `<details class="card tplcard"><summary><b>Créer une terrasse sur mesure</b> <small>rectangle, en L, en T ou en U, avec ses dimensions</small></summary><div class="frow"><label>Forme<select data-tp="k">${Object.entries(TSHAPE).map(([k,l])=>`<option value="${k}"${k===T.k?' selected':''}>${l}</option>`).join('')}</select></label>${n('A','Longueur le long de la maison (m)')}${n('B','Profondeur (m)')}${T.k!=='rect'?n('a',T.k==='L'?'Largeur de l’encoche (m)':T.k==='T'?'Largeur de l’avancée (m)':'Largeur de l’ouverture (m)')+n('b',T.k==='L'?'Profondeur de l’encoche (m)':T.k==='T'?'Profondeur du bandeau (m)':'Profondeur de l’ouverture (m)'):''}<label>Emplacement<select data-tp="w"><option value="house"${T.w==='house'?' selected':''}>Contre la maison, côté le plus ensoleillé</option><option value="site"${T.w==='site'?' selected':''}>Au point d’étude</option></select></label></div><div class="chips"><button type="button" class="pri" id="tplGo">Créer la terrasse (${nf(Math.abs(areaPts(tShapePts(T.k,+T.A,+T.B,+T.a,+T.b))),1)} m²)</button></div><p class="small">Vous pouvez aussi la dessiner à la main sur la carte, ou partir d’un plan importé (onglet Carte, « Importer un plan »).</p></details>`}
function areaPts(P){let s=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];s+=p[0]*q[1]-q[0]*p[1]});return s/2}

/* budget, rapport, faire soi-même, liens, plan d’ensemble */
{const _bt23=budgetTotals;budgetTotals=function(L){const F=L.filter(x=>x.fix),N=L.filter(x=>!x.fix),T=_bt23(N);F.forEach(x=>{Object.assign(x,x.fix);T.diy=add2(T.diy,x.diy);T.pro=add2(T.pro,x.pro);T.hours+=x.hDiy;T.hpro+=x.hPro});return T}}
{const _bl23=budgetLines;budgetLines=function(){const L=_bl23();(S.amen||[]).forEach(a=>{const I=amenInfo(a,1),o=I.o;L.push({k:'fonc',t:aName(a),sup:I.supHT,vat:21,qtxt:`${nf(I.A)} m², ${a.kind==='piscine'?(PT[o.type]||PT.coque).l.toLowerCase():(AMAT[o.mat]||AMAT.gravier).l.toLowerCase()}${I.diyOk?'':' (pose par un professionnel)'}`,rent:I.rentHT,hDiy:I.hDiy,hPro:I.hPro,incl:!I.diyOk&&a.kind==='piscine',fix:{diy:I.diy,pro:I.pro,lab:I.lab}})});return L}}
{const _rb23=renderBudget;renderBudget=function(){_rb23();const tb=$('#budgetBox tbody');if(!tb)return;const L=budgetLines();L.forEach((x,i)=>{if(x.incl&&tb.rows[i]&&tb.rows[i].cells[4])tb.rows[i].cells[4].textContent='Compris dans le forfait'})}}
{const _vs23=v4Sections;v4Sections=function(){const o=_vs23();(S.amen||[]).forEach(a=>{const I=amenInfo(a),R=a.kind==='piscine'?poolRules(a,{A:I.A,deb:I.deb}):null;
  o.push({title:aName(a).toUpperCase(),intro:`${nf(I.A)} m². Fait par un professionnel : ${rg(I.pro)} TVAC${I.diyOk?` · moi-même : ${rg(I.diy)} TVAC`:''}.`,tables:[{h:'Choix et caractéristiques',head:['Point','Détail'],rows:I.tech,w:[4600,10238]},...(a.kind!=='piscine'&&deckCalc(a)?[{h:'Plan de pose : liste de matériel',head:['Article','Quantité','Détail'],rows:deckCalc(a).items,w:[3600,3600,7638]}]:[]),...(R&&R.rows.length?[{h:'Conditions de dispense de permis',head:['État','Condition'],rows:R.rows,w:[1400,13438]}]:[]),{h:'Budget indicatif (HTVA)',head:['Poste','Quantité','Prix'],rows:I.bud,w:[6000,4400,4438]}],bullets:[...I.warn,...I.tips.filter(Boolean),...I.steps],bh:'Points d’attention et étapes'})});
  const lp=lawpGet();if(lp&&S.amen.length){const s=o.find(x=>/^(TERRASSE|PISCINE|ALLÉE)/.test(x.title));if(s)s.bullets=[...s.bullets,`Règles de ${lp.commune} (recherche par IA du ${lp.date}, à confirmer auprès de la commune) :`,...lp.text.split(/\n+/).map(x=>x.replace(/^[-•*]\s*/,'').replace(/\*\*/g,'').trim()).filter(Boolean).slice(0,14),...(lp.sources.length?['Sources : '+lp.sources.slice(0,4).map(([u,t])=>`${t} (${u})`).join(' ; ')]:[])]}
  const bi=o.findIndex(x=>/^BUDGET/.test(x.title));if(bi>=0){const bs=o[bi],pn=new Set((S.amen||[]).filter(a=>a.kind==='piscine'&&!(PT[(a.opts||{}).type]||{}).diy).map(aName));if(bs.tables&&bs.tables[0])bs.tables[0].rows.forEach(r=>{if(pn.has(r[0]))r[3]='Compris dans le forfait'});o.push(o.splice(bi,1)[0])}return o}}
{const _cr23=collectReport;collectReport=async function(){const R=await _cr23();try{(S.amen||[]).filter(a=>a.kind!=='piscine'&&deckCalc(a)).forEach(a=>{const sec=(R.sections||[]).find(x=>x.title===aName(a).toUpperCase());const im=deckPng(a,1200);if(sec&&im){sec.pngs=[null,im];sec.planPng=im.data}})}catch(e){console.warn('deck',e)}return R}}
{const _v4h23=v4Sheets;v4Sheets=function(sh,buy){_v4h23(sh,buy);(S.amen||[]).forEach(a=>{if(a.kind==='piscine')return;const R=deckCalc(a);if(!R)return;R.items.forEach(r=>buy.push(['Matériau',r[0],'',r[1],'',`${aName(a)} — ${r[2]}`]))})}}
DIY.terrasse={t:'Terrasse',when:'D’avril à octobre, par temps sec, hors gel',dur:a=>`≈ ${nf(Math.round(a*1.4))} h pour ${nf(a)} m²`,lvl:'Moyen',tools:'Bêche, pelle, brouette, cordeau, niveau et règle ; mini-pelle et plaque vibrante en location',s:['Voir les étapes détaillées selon le matériau dans l’onglet « Terrasse, allées, piscine ».']};
DIY.allee={t:'Allée ou chemin',when:'Toute l’année hors gel, sol ressuyé',dur:a=>`≈ ${nf(Math.round(a*1))} h pour ${nf(a)} m²`,lvl:'Facile à moyen',tools:'Bêche, brouette, cordeau, plaque vibrante en location',s:['Voir les étapes détaillées selon le matériau dans l’onglet « Terrasse, allées, piscine ».']};
DIY.piscinekit={t:'Piscine en kit',when:'Printemps, sol ressuyé',dur:a=>`≈ ${nf(Math.round(24+a*1.5))} h`,lvl:'Difficile',tools:'Mini-pelle (location), niveau laser, bétonnière ; électricien pour le raccordement',s:['Voir les étapes dans l’onglet « Terrasse, allées, piscine ».']};
{const _dl23=diyList;diyList=function(){const L=_dl23();(S.amen||[]).forEach(a=>{const o={...ADEF(a.kind),...(a.opts||{})};if(a.kind==='piscine'){if(o.type==='kit')L.push(['piscinekit',Math.round(areaLL(a.pts))])}else if(!(AMAT[o.mat]||{}).nodiy)L.push([a.kind,Math.round(areaLL(a.pts))])});return L}}
{const _int23=interactions;interactions=function(){const L=_int23();(S.amen||[]).forEach(a=>{const I=amenInfo(a,1);
  if(a.kind==='piscine'){if(!amenLink(a))L.push({lvl:'tip',t:`${aName(a)} et circulation`,d:'Aucune terrasse ni allée ne touche le bassin : prévoyez une plage antidérapante et un chemin pour y aller à pied sec.'});
    S.ponds.forEach((p,i)=>{if(minD(geomPts('a',a),geomPts('pond',p))<3)L.push({lvl:'warn',t:`${aName(a)} et mare ${i+1}`,d:'Une mare naturelle juste à côté d’une piscine chlorée : les éclaboussures et l’eau de vidange nuisent à la faune. Gardez quelques mètres et ne videz jamais la piscine dans la mare.'})});
    S.potagers.forEach((p,i)=>{if(minD(geomPts('a',a),geomPts('v',p))<2)L.push({lvl:'tip',t:`${aName(a)} et potager ${i+1}`,d:'Le potager tout près du bassin : évitez les projections de terre et d’arrosage dans l’eau.'})})}
  if(a.kind!=='piscine'&&(AMAT[I.o.mat]||{}).perm<1){const z=nearZone(a,['pluie','noue'],15);if(z)L.push({lvl:'tip',t:`${aName(a)} et ${ZK[z.z.kind].l.toLowerCase()} ${zNum(z.z)}`,d:`À ${nf(z.d,1)} m : orientez la pente vers ${z.z.kind==='noue'?'la noue':'le jardin de pluie'} pour y infiltrer l’eau de pluie de ${a.kind==='terrasse'?'la terrasse':'l’allée'}.`})}
  if(a.kind==='terrasse'&&S.bed&&massifOn()&&minD(geomPts('a',a),geomPts('bed',S.bed))<0.5)L.push({lvl:'tip',t:`${aName(a)} et massif`,d:'Le massif borde la terrasse : placez les plantes parfumées et les graminées légères devant, les plus hautes au fond.'})});return L}}
{const _pi23=planItems;planItems=function(){const it=_pi23();(S.amen||[]).forEach(a=>it.push({pts:a.pts,col:AK[a.kind].c,closed:1,fill:a.kind==='piscine'?.55:.45,lw:2,lab:AK[a.kind].l,dash:a.kind==='allee'}));return it}}
{const _pl23=planLabels;planLabels=function(){const L_=_pl23();(S.amen||[]).forEach(a=>L_.push([aName(a),cen(a.pts)]));return L_}}
KLAB.amen='Terrasse, allée, piscine';
{const _pp23=proposeLayout;proposeLayout=function(){const keep=S.paths;S.paths=[...keep,...(S.amen||[]).map(a=>({pts:a.pts,nat:'chemin'}))];try{return _pp23()}finally{S.paths=keep}}}
{const _cp23=clearProject;clearProject=function(){S.amen=[];return _cp23()}}
{const _cd23=clearDrawings;clearDrawings=function(){S.amen=[];return _cd23()}}
{const _ser23=serialize;serialize=function(){const d=_ser23();d.set.cside=S.cside;return d}}
{const _rs23=restoreSettings;restoreSettings=function(t){_rs23(t);if(t&&t.cside)S.cside=t.cside;try{applyCside()}catch(e){}}}
window.__p23={deckCalc,placeTerrace,tShapePts,AMAT,PT,amenInfo,poolRules,altMats,renderFonc,FONC,sections:()=>v4Sections(),inter:()=>interactions(),budget:()=>budgetLines(),diy:()=>diyList(),plan:()=>planItems()};
applyCside();renderFonc();


/* ================= v24 : démolition et préparation du terrain (végétal et aménagements) ================= */
/* Prix 2026 en Belgique, HTVA (Trustup, abattage-et-elagage.be, Bobex, Goodcollect, Neocompare) : indicatifs et modifiables. */
S.demo=S.demo||[];LISTS.push('demo');EDIT_K.push(['demo',it=>it.geo==='area']);
const DT={arbre:{l:'Arbre à abattre',side:'veg',geo:'pt'},arbuste:{l:'Arbuste à arracher',side:'veg',geo:'pt'},souche:{l:'Souche à rogner',side:'veg',geo:'pt'},
 haie:{l:'Haie à arracher',side:'veg',geo:'line'},massif:{l:'Massif ou plantation à arracher',side:'veg',geo:'area'},ronces:{l:'Ronces et broussailles à défricher',side:'veg',geo:'area'},pelouse:{l:'Pelouse à décaper',side:'veg',geo:'area'},
 terrasse:{l:'Terrasse ou dallage à enlever',side:'fonc',geo:'area'},allee:{l:'Allée, chemin ou parking à enlever',side:'fonc',geo:'area'},dalle:{l:'Dalle ou fondation en béton à démolir',side:'fonc',geo:'area'},
 abri:{l:'Abri de jardin ou annexe à démolir',side:'fonc',geo:'area'},mur:{l:'Mur ou muret à démolir',side:'fonc',geo:'line'},cloture:{l:'Clôture ou palissade à démonter',side:'fonc',geo:'line'}};
const DCOLR='#d32f2f';
PRICE0.rate=['Main-d’œuvre d’un jardinier','€/h HTVA',60,60];Object.assign(PRICE0,{macon:['Main-d’œuvre d’un maçon ou entrepreneur','€/h HTVA',75,75],dvert:['Évacuation des déchets verts','€/m³',60,60],brise:['Location brise-béton électrique','€/jour',50,90]});
{let sv={};try{sv=JSON.parse(localStorage.getItem('plantania:prices')||'{}')}catch(e){}if(!sv.rate){PRICE.rate=clone(PRICE0.rate)}else PRICE.rate[0]=PRICE0.rate[0];['macon','dvert','brise'].forEach(k=>{if(!PRICE[k])PRICE[k]=clone(PRICE0[k]);if(sv[k])PRICE[k][2]=+sv[k][0],PRICE[k][3]=+sv[k][1]})}
[['xv_sel','Arbre, haie ou massif existant à retirer (cliquer)','pt','Retirer','Cliquez sur un arbre, une haie ou un massif existant, ou sur la carte pour un arbre qui n’est pas dessiné'],
 ['xv_zone','Zone à défricher ou à décaper (forme)','area','Défricher','Cliquez le contour de la zone à défricher ou à décaper'],
 ['xf_sel','Élément existant à démolir (cliquer)','pt','Démolir','Cliquez sur une terrasse, une allée, un mur ou un bâtiment existant'],
 ['xf_zone','Zone à démolir (forme)','area','Zone à démolir','Cliquez le contour de la terrasse, de la dalle ou de l’abri à démolir'],
 ['xf_line','Mur ou clôture à démolir (ligne)','line','Mur à démolir','Cliquez le début du mur ou de la clôture, ses angles, puis la fin']].forEach(([k,t,g,sh,dt])=>{TC[k]=DCOLR;SHORT[k]=sh;DRAWTXT[k]=dt;HINT[k]=t+' : '+dt.toLowerCase()+'.';if(g==='area')SHAPE_MODES[k]=3;if(g==='line')SHAPE_MODES[k]=2});
{let i=-1;TOOLS.forEach((t,j)=>{if(/^a_/.test(t[0]))i=j});TOOLS.splice(i+1,0,['g','Démolition et préparation'],['xv_sel','Arbre, haie ou massif existant à retirer (cliquer)','pt'],['xv_zone','Zone à défricher ou à décaper (forme)','area'],['xf_sel','Élément existant à démolir (cliquer)','pt'],['xf_zone','Zone à démolir (forme)','area'],['xf_line','Mur ou clôture à démolir (ligne)','line'])}
FONC.push('xf_sel','xf_zone','xf_line');rebuildToolLists();
['xv_sel','xv_zone','xf_sel','xf_zone','xf_line'].forEach(k=>{LEGK[k]=()=>S.demo.some(d=>(d.side==='veg')===(k[1]==='v')&&(k.endsWith('sel')?!!d.ref||d.geo==='pt':k.endsWith('zone')?d.geo==='area'&&!d.ref:d.geo==='line'&&!d.ref))});
const dNum=d=>S.demo.indexOf(d)+1;
const dName=d=>`${(DT[d.type]||DT.massif).l} (${dNum(d)})`;
function refItem(d){if(!d.ref)return null;const L_=S[d.ref.k]||[];return L_.find(x=>String(x.id)===String(d.ref.id))||null}
function dGeom(d){const r=refItem(d);if(r){if(d.ref.k==='obs')return[[r.lat,r.lng]];return r.pts}return d.pts}
function dDef(type,r){const o={who:'pro',acc:'facile',souche:'rogner',bois:'place',h:type==='arbre'?(r&&r.h)||10:type==='haie'?(r&&r.h)||2:type==='mur'?(r&&r.h)||1.2:2,ep:20,thick:12,circ:0,amiante:0,keepShade:0};if(type==='arbuste')o.who='diy';return o}
function demoTypeFor(kind,it,side){if(kind==='obs'){return it.type==='bat'?'abri':it.type==='haie'?'haie':it.type==='arbu'?'arbuste':'arbre'}
  if(kind==='shapes'){if(it.kind==='obsLine')return it.nat==='mur'?'mur':'haie';return it.nat==='bat'?'abri':it.nat==='mur'?'mur':it.nat==='arbu'?'massif':'haie'}
  if(kind==='paths')return it.nat==='terrasse'?'terrasse':'allee';return side==='veg'?'massif':'terrasse'}
function demoFromItem(kind,id,side){const exist=S.demo.find(d=>d.ref&&d.ref.k===kind&&String(d.ref.id)===String(id));if(exist){openEditor('demo',exist.id);return}
  if(!['obs','shapes','paths'].includes(kind)){if(kind==='demo'){openEditor('demo',id);return}toast('C’est un élément de votre nouvel aménagement : supprimez-le avec la gomme si vous n’en voulez plus.');return}
  const it=(S[kind]||[]).find(x=>String(x.id)===String(id));if(!it)return;pushUndo();const type=demoTypeFor(kind,it,side),geo=kind==='obs'?'pt':(kind==='shapes'&&it.kind==='obsLine')?'line':'area',pts=kind==='obs'?[[it.lat,it.lng]]:it.pts.map(p=>p.slice());
  const d={id:++itemId,side:DT[type].side,type,geo,pts,raw:pts.map(p=>p.slice()),ref:{k:kind,id:String(id)},opts:dDef(type,it)};S.demo.push(d);demoChanged();toast(`${DT[type].l} : ajouté à la démolition. Réglages dans l’onglet « Démolition ».`);openEditor('demo',d.id)}
function demoChanged(){S.samples=null;try{sunUpdate()}catch(e){}itemsChanged(false);renderDemo();saveNow(true)}
{const _ip24=itemPopup;itemPopup=function(ll,kind,id,label){if(S.mode==='xv_sel'||S.mode==='xf_sel'){demoFromItem(kind,id,S.mode[1]==='v'?'veg':'fonc');return}return _ip24(ll,kind,id,label)}}
{const _sc24=siteClick;siteClick=function(lat,lng){if(S.mode==='xv_sel'){pushUndo();const d={id:++itemId,side:'veg',type:'arbre',geo:'pt',pts:[[lat,lng]],raw:[[lat,lng]],ref:null,opts:dDef('arbre')};S.demo.push(d);demoChanged();toast('Arbre à abattre ajouté : précisez sa hauteur dans « Démolition ».');return}
  if(S.mode==='xf_sel'){$('#maphint').textContent='Cliquez sur un élément existant (terrasse, allée, mur, bâtiment), ou utilisez « Zone à démolir » pour ce qui n’est pas dessiné.';return}return _sc24(lat,lng)}}
{const _fs24=finishShape;finishShape=function(){const m=S.mode;if(m!=='xv_zone'&&m!=='xf_zone'&&m!=='xf_line')return _fs24();const need=SHAPE_MODES[m];if(S.drawPts.length<need){$('#maphint').textContent=`Il faut au moins ${need} points.`;return}pushUndo();
  const type=m==='xv_zone'?'massif':m==='xf_zone'?'terrasse':'mur',pts=S.drawPts.slice(),d={id:++itemId,side:DT[type].side,type,geo:DT[type].geo,pts,raw:pts.map(p=>p.slice()),ref:null,opts:dDef(type)};S.demo.push(d);setMode('site');demoChanged();drawHandles();toast(`${DT[type].l} ajouté(e). Changez le type dans l’onglet « Démolition » si besoin.`);if(typeof wizApply==='function')wizApply()}}
/* l’ombre des éléments démolis ne compte plus (situation après travaux) */
{const _oa24=obsAll;obsAll=function(){const dem=new Set((S.demo||[]).filter(d=>d.ref&&!(d.opts||{}).keepShade).map(d=>d.ref.k+':'+d.ref.id));if(!dem.size)return _oa24();
  if(!S.samples){const keep=S.shapes;S.shapes=keep.filter(s=>!dem.has('shapes:'+s.id));try{_oa24()}finally{S.shapes=keep}}const all=S._all||_oa24();return all.filter(o=>!(S.obs.includes(o)&&dem.has('obs:'+o.id)))}}
/* calcul */
function demoInfo(d){const o={...dDef(d.type),...(d.opts||{})},G=dGeom(d),r=refItem(d),warn=[],tips=[],steps=[],rows=[];let mk=null,rent=[0,0],h=0,gr=0,ve=0,te=0,diyOk=true,qt='';
  const A=d.geo==='area'&&G.length>2?areaLL(G):d.geo==='pt'&&r&&d.ref.k==='obs'&&d.type==='abri'?r.w*r.w*0.8:0,Ln=d.geo==='line'?lenLL(G):d.geo==='area'&&G.length>2?lenLL([...G,G[0]]):0,reg=regionKey(),veg=DT[d.type].side==='veg';
  switch(d.type){
   case 'arbre':{const H=+o.h||10,fac=o.acc!=='difficile',T=H<10?(fac?[150,450]:[300,700]):H<=20?(fac?[400,900]:[700,1500]):(fac?[800,1500]:[1500,4500]);mk=T.slice();qt=`hauteur ≈ ${nf(H,1)} m${o.circ?`, tour du tronc ${nf(o.circ)} cm`:''}`;
     if(o.souche==='rogner')mk=add2(mk,fac?[60,300]:[300,1200]);ve=o.bois==='evac'?0.12*H*H:0;h=H<=5?3+H:0;diyOk=H<=5;
     if(!diyOk)tips.push('Arbre de plus de 5 m : confiez l’abattage à un élagueur assuré. Il démonte l’arbre morceau par morceau si la place manque.');
     steps.push('Vérifier les règles (permis, période de nidification) et prévenir les voisins.','Abattage direct si la place le permet, sinon démontage par le haut (grimpeur ou nacelle).',o.souche==='rogner'?'Rogner la souche à la rogneuse sur 20 à 30 cm de profondeur ; les copeaux font un bon paillage.':'Laisser la souche : elle se décompose en quelques années (champignons, insectes).',o.bois==='evac'?'Évacuer le bois et les branches.':'Débiter le bois en bûches et broyer les branches sur place (paillage).');
     const nb=nearBld({pts:G});const circ=+o.circ||0;
     if(reg==='vla'){if(circ&&circ<100)tips.push('Flandre : tronc de moins de 1 m de tour à 1 m du sol : pas de permis d’urbanisme pour l’abattage lui-même (vérifiez le règlement communal).');else if(nb&&nb.d<15)tips.push(`Flandre : arbre à ${nf(nb.d,1)} m de la maison : en zone d’habitat, agricole ou industrielle, un arbre à moins de 15 m d’une habitation autorisée peut être abattu sans permis (vérifiez le règlement communal).`);else warn.push('Flandre : un arbre dont le tronc fait 1 m de tour ou plus à 1 m du sol demande en principe un permis d’environnement (omgevingsvergunning), sauf exceptions. Renseignez-vous auprès de la commune.')}
     else if(reg==='bxl'){if(H>=4&&(!circ||circ>=40))warn.push('Bruxelles : il faut un permis d’urbanisme pour abattre un arbre à haute tige (au moins 4 m de haut et 40 cm de tour de tronc à 1,50 m du sol), sauf s’il est mort.');warn.push('Bruxelles : abattage et élagage des arbres à haute tige interdits du 1er avril au 15 août.')}
     else tips.push('Wallonie : en général pas de permis dans un jardin, sauf arbre remarquable (liste sur le Géoportail de la Wallonie), zone d’espaces verts au plan de secteur, allée d’au moins 10 arbres ou bien classé. La commune peut avoir son propre règlement.');
     if(reg!=='bxl')tips.push('Période : évitez d’avril à mi-août (nidification) ; détruire un nid occupé est interdit. Le meilleur moment est d’octobre à février.');break}
   case 'arbuste':h=1.5;ve=0.8;qt='1 arbuste';steps.push('Couper les branches, dégager la motte à la bêche autour du pied.','Sectionner les grosses racines et basculer la souche ; reboucher avec de la terre.');break;
   case 'souche':{const fac=o.acc!=='difficile';mk=fac?[60,300]:[300,1200];h=3;qt='1 souche';steps.push('Rogner à la rogneuse (location ou entreprise) sur 20 à 30 cm, ou dessoucher à la pelle pour une petite souche.','Reboucher avec de la terre végétale ; les copeaux peuvent servir de paillage.');break}
   case 'haie':{const H=+o.h||2;h=Ln*0.6*(H>2?1.5:1);ve=Ln*H*0.4;qt=`${nf(Ln,1)} m, hauteur ≈ ${nf(H,1)} m`;steps.push('Couper les branches et les troncs au ras du sol.','Dessoucher (pioche, pelle ou mini-pelle) et retirer les racines principales.','Évacuer ou broyer les déchets verts, reboucher et niveler.');
     if(reg==='wal')tips.push('Wallonie : arracher une haie d’essences indigènes de 10 m ou plus d’un seul tenant demande un permis d’urbanisme, sauf pour créer un seul accès de moins de 2,5 m de large.');tips.push('Période : évitez d’avril à mi-août (oiseaux nicheurs).');if(Ln>15)rent=add2(rent,pr('minipelle',1));break}
   case 'massif':h=A*0.3;ve=A*0.15;qt=`${nf(A)} m²`;steps.push('Repérer les plantes à garder ou à donner (vivaces à diviser, arbustes à transplanter en automne).','Arracher le reste avec les racines, retirer les bâches et anciens paillages plastiques.','Évacuer les déchets verts ou les composter, ameublir le sol.');break;
   case 'ronces':h=A*0.1;ve=A*0.05;qt=`${nf(A)} m²`;steps.push('Débroussailler (débroussailleuse à lame, gants et lunettes).','Arracher les souches de ronces à la pioche ou à la fourche, sinon elles repartent.','Couvrir le sol (carton et paillage, ou semis) pour éviter la repousse.');break;
   case 'pelouse':h=A*0.25;te=A*0.08*1.3;qt=`${nf(A)} m², ≈ ${nf(te,1)} m³ de terre et de gazon`;steps.push('Décaper le gazon sur 5 à 8 cm (bêche plate, ou décapeuse à gazon en location au-delà de 50 m²).','Composter les plaques de gazon retournées, ou les évacuer avec les terres.','Niveler avant le nouvel aménagement.');if(A>80)rent=add2(rent,pr('minipelle',1));break;
   case 'terrasse':case 'allee':h=A*(d.type==='terrasse'?0.5:0.4);gr=A*0.12*1.5;qt=`${nf(A)} m²`;steps.push('Vérifier les câbles et conduites enterrés avant de casser.','Retirer le revêtement (dalles, pavés : souvent récupérables ou revendables).','Évacuer les gravats, garder l’empierrement s’il est sain : il peut servir de fondation au nouvel aménagement.');if(A>20)rent=add2(rent,pr('minipelle',1));break;
   case 'dalle':{const ep=(+o.thick||12)/100;h=A*1.2*(ep/0.12)**0.5;gr=A*ep*1.5;qt=`${nf(A)} m², ${nf(ep*100)} cm d’épaisseur (≈ ${nf(A*ep,1)} m³ de béton)`;rent=add2(rent,pr('brise',Math.max(1,Math.ceil(A/15))));steps.push('Vérifier les câbles et conduites enterrés (plans des impétrants) avant de casser.','Découper le béton en plaques (disqueuse) puis casser au brise-béton ; couper le treillis à la disqueuse.','Évacuer les gravats : béton propre, sans terre ni bois, c’est moins cher en centre de tri.');break}
   case 'mur':{const H=+o.h||1.2,ep=(+o.ep||20)/100,V=Ln*H*ep;h=Math.max(2,V*3);gr=V*2;qt=`${nf(Ln,1)} m × ${nf(H,1)} m, épaisseur ${nf(ep*100)} cm (≈ ${nf(V,1)} m³)`;steps.push('Vérifier que le mur n’est pas mitoyen (accord écrit du voisin) ni porteur ou de soutènement.','Démolir par le haut, rang par rang ; ne jamais saper le pied.','Trier briques et pierres (réemploi), évacuer le reste en gravats.');if(V>1)rent=add2(rent,pr('brise',Math.ceil(V)));
     tips.push('Mur de soutènement (il retient de la terre) : faites étudier la stabilité avant de le démolir.');break}
   case 'cloture':h=Math.max(1,Ln*0.25);gr=Ln*0.05;qt=`${nf(Ln,1)} m`;steps.push('Démonter les panneaux ou le grillage, puis les poteaux.','Casser ou extraire les plots de béton des poteaux, reboucher les trous.','Métal et bois traité au recyparc, dans les bons conteneurs.');tips.push('Clôture mitoyenne : il faut l’accord du voisin pour la retirer.');break;
   case 'abri':{const a=Math.max(A,4);h=a*1;gr=a*0.5;qt=`${nf(a,1)} m² au sol`;steps.push('Vider l’abri, couper l’électricité et l’eau si elles y arrivent.','Démonter la toiture puis les parois ; trier bois, métal, verre.','Casser la dalle si elle ne sert plus (voir « dalle à démolir »).');
     if(o.amiante){diyOk=false;warn.push('Plaques en fibrociment (amiante possible, matériau interdit en Belgique depuis 1998) : ne les cassez pas, ne les percez pas et ne les nettoyez pas au jet. Démontez-les entières, ou faites appel à une entreprise agréée (désamiantage sur devis). Les particuliers peuvent déposer l’amiante-ciment au recyparc sous conditions (emballage, quantité) : renseignez-vous auprès de l’intercommunale.')}
     else tips.push('Abri ancien en plaques ondulées grises ou en ardoises artificielles : de l’amiante est possible. Cochez « Plaques en fibrociment » pour les précautions.');
     if(reg==='wal')tips.push('Wallonie : la démolition d’un abri de jardin est dispensée de permis si les déchets sont évacués conformément à la législation.');break}}
  const rk=veg?'rate':'macon',rt=[PRICE[rk][2],PRICE[rk][3]],hPro=h/1.8,labor=[hPro*rt[0]*0.85,hPro*rt[1]*1.25],ev=[gr*30+ve*PRICE.dvert[2]+te*7,gr*50+ve*PRICE.dvert[3]+te*8];
  const pro=mk?add2(mk,[ve*PRICE.dvert[2],ve*PRICE.dvert[3]]):add2(add2(labor,rent),ev);
  if(gr)rows.push(['Gravats estimés',`${nf(gr,1)} m³ foisonnés`]);if(ve)rows.push(['Déchets verts estimés',`${nf(ve,1)} m³ (${nf(PRICE.dvert[2])} €/m³ à l’évacuation)`]);if(te)rows.push(['Terres et gazon',`${nf(te,1)} m³`]);
  if(!mk)rows.push(['Main-d’œuvre (professionnel)',`≈ ${nf(hPro,1)} h à ${nf(rt[0])}${rt[1]!==rt[0]?'–'+nf(rt[1]):''} €/h HTVA (${veg?'jardinier':'maçon ou entrepreneur'})`]);
  return{o,G,A,Ln,qt,pro,rent,h,hPro,gr,ve,te,diyOk,warn,tips,steps,rows,veg}}
function demoEvac(L_){let G=0,V=0,T=0;L_.forEach(([d,I])=>{if(!(I.o.who==='diy'&&I.diyOk))return;G+=I.gr;V+=I.ve;T+=I.te});const out=[];let diy=[0,0];
  if(G>0){if(G<=1.5){const n=Math.max(1,Math.ceil(G));out.push(['Gravats (moi-même)',`≈ ${nf(G,1)} m³ : ${n} big bag${n>1?'s':''} de 1 m³ et un enlèvement`]);diy=add2(diy,[n*10+50,n*20+150])}else{const n=Math.ceil(G/8);out.push(['Gravats (moi-même)',`≈ ${nf(G,1)} m³ : ${n} conteneur${n>1?'s':''} de 8 m³ pour une semaine`]);diy=add2(diy,[n*200,n*400])}}
  if(T>0){out.push(['Terres et gazon (moi-même)',`≈ ${nf(T,1)} m³ : à garder pour niveler, ou conteneur à terres`]);if(T>1.5)diy=add2(diy,[200,400])}
  if(V>0)out.push(['Déchets verts (moi-même)',`≈ ${nf(V,1)} m³ : broyage sur place (paillage), compost ou recyparc`]);
  const P=L_.filter(([d,I])=>!(I.o.who==='diy'&&I.diyOk)),pg=P.reduce((s,[d,I])=>s+I.gr,0),pv=P.reduce((s,[d,I])=>s+I.ve,0);if(pg||pv)out.push(['Évacuation par l’entreprise',`${pg?`≈ ${nf(pg,1)} m³ de gravats (30 à 50 €/m³)`:''}${pg&&pv?', ':''}${pv?`≈ ${nf(pv,1)} m³ de déchets verts (${nf(PRICE.dvert[2])} €/m³)`:''} : compris dans les prix ci-dessous`]);
  return{rows:out,pro:[0,0],diy,G,V,T}}
/* carte et liste */
{const _di24=drawItems;drawItems=function(){_di24();(S.demo||[]).forEach(d=>{const G=dGeom(d),lab=`✕ ${dName(d)}`;if(!G||!G.length)return;let l;
  if(d.geo==='pt'||G.length===1)l=L.marker(G[0],{icon:L.divIcon({className:'',html:'<span class="demox">✕</span>',iconSize:[22,22],iconAnchor:[11,11]})}).addTo(itemsLayer);
  else if(d.geo==='line')l=L.polyline(G,{color:DCOLR,weight:5,dashArray:'6 6'}).addTo(itemsLayer);else l=L.polygon(G,{color:DCOLR,weight:2,dashArray:'6 5',fillColor:DCOLR,fillOpacity:.15}).addTo(itemsLayer);
  l=hook(l,'demo',d.id,lab);if(l&&l.bindTooltip)l.bindTooltip(lab,{permanent:d.geo!=='pt',direction:'center',className:'maplbl'})});updateLegend()}}
{const _ril24=renderItemsList;renderItemsList=function(){_ril24();const el=$('#itemsList');if(!el||!(S.demo||[]).length)return;let ul=el.querySelector('ul');
  if(!ul){el.innerHTML='<ul></ul><button type="button" id="delAll"></button>';ul=el.querySelector('ul');$('#delAll').textContent=curPhase()==='create'?'Effacer mon aménagement (l’existant est gardé)':'Effacer l’existant (l’aménagement est gardé)'}
  S.demo.forEach(d=>{const sel=typeof SEL19!=='undefined'&&SEL19&&SEL19.kind==='demo'&&SEL19.id===String(d.id);ul.insertAdjacentHTML('beforeend',`<li class="${sel?'isel':''}"><span class="sw" style="background:${DCOLR}"></span><span class="itlink" role="button" tabindex="0" title="Afficher et modifier sur la carte" data-k="demo" data-i="${d.id}" aria-expanded="${sel}">✕ ${esc(dName(d))}</span><button type="button" data-del="demo" data-id="${d.id}">Supprimer</button></li>${sel?`<li class="itedli" data-ek="demo" data-ei="${d.id}">${editorHtml('demo',d)}</li>`:''}`)});
  const c=$('#itemsCount');if(c)c.textContent=el.querySelectorAll('li:not(.itedli)').length}}
KTAB.demo=['demo','Détails de la démolition'];
{const _eh24=editorHtml;editorHtml=function(kind,it){let h=_eh24(kind,it);if(kind!=='demo'||!it)return h;const opts=Object.entries(DT).filter(([k,t])=>t.geo===it.geo||(it.geo==='pt'&&it.ref&&k==='abri')).map(([k,t])=>`<option value="${k}"${k===it.type?' selected':''}>${esc(t.l)}</option>`).join('');
  h=h.replace('<div class="frow">',`<div class="frow"><label>Ce qu’il faut faire<select data-ef="dtype">${opts}</select></label>`);if(it.geo==='pt'||it.ref)h=h.replace(/<button type="button" data-ed="shape">[^<]*<\/button>/,'');return h}}
$('#itemsList').addEventListener('change',e=>{if(e.target.dataset.ef!=='dtype')return;e.stopImmediatePropagation();const li=e.target.closest('.itedli');const d=li&&S.demo.find(x=>String(x.id)===li.dataset.ei);if(!d)return;pushUndo();d.type=e.target.value;d.side=DT[d.type].side;d.opts={...dDef(d.type,refItem(d)),who:(d.opts||{}).who||'pro'};demoChanged()},true);
{const _dl24=delItem;delItem=function(kind,id){const r=_dl24(kind,id);if(kind==='demo'){S.samples=null;try{sunUpdate()}catch(e){}renderDemo()}return r}}
/* onglet « Démolition » */
const dsel_=(k,v,opts)=>`<select data-do="${k}">${opts.map(([x,l])=>`<option value="${x}"${String(x)===String(v)?' selected':''}>${esc(l)}</option>`).join('')}</select>`;
function demoCard(d,I){const o=I.o,n=(k,l,min,max,st)=>`<label>${l}<input type="number" data-do="${k}" min="${min}" max="${max}" step="${st}" value="${o[k]||''}"></label>`,ck=(k,l)=>`<label class="ck"><input type="checkbox" data-do="${k}"${o[k]?' checked':''}> ${l}</label>`;let f=`<label>Ce qu’il faut faire${dsel_('type',d.type,Object.entries(DT).filter(([k,t])=>t.geo===d.geo||(d.geo==='pt'&&d.ref&&k==='abri')).map(([k,t])=>[k,t.l]))}</label>`;
  if(d.type==='arbre')f+=n('h','Hauteur (m)',1,45,0.5)+n('circ','Tour du tronc (cm, facultatif)',10,800,5)+`<label>Accès${dsel_('acc',o.acc,[['facile','Facile : il peut tomber d’un bloc'],['difficile','Difficile : à démonter (maison, câbles, voisin)']])}</label><label>Souche${dsel_('souche',o.souche,[['rogner','La rogner'],['laisser','La laisser']])}</label><label>Bois et branches${dsel_('bois',o.bois,[['place','Gardés sur place (bûches, broyat)'],['evac','Évacués par l’entreprise']])}</label>`;
  if(d.type==='souche')f+=`<label>Accès${dsel_('acc',o.acc,[['facile','Facile'],['difficile','Difficile']])}</label>`;
  if(d.type==='haie')f+=n('h','Hauteur (m)',0.3,10,0.1);if(d.type==='dalle')f+=n('thick','Épaisseur du béton (cm)',5,60,1);if(d.type==='mur')f+=n('h','Hauteur (m)',0.2,5,0.1)+n('ep','Épaisseur (cm)',5,80,1);if(d.type==='abri')f+=ck('amiante','Plaques en fibrociment (amiante possible)');
  f+=`<label>Qui réalise ?${dsel_('who',o.who,[['pro','Un professionnel'],['diy','Moi-même']])}</label>`;if(d.ref&&['arbre','abri','mur','haie'].includes(d.type))f+=ck('keepShade','Garder son ombre dans les calculs');
  const r=refItem(d),src=d.ref?`Élément existant : ${d.ref.k==='obs'?(r&&r.name)||OBT[(r||{}).type||'caduc'].l:d.ref.k==='shapes'?(r&&r.name)||'forme existante':PATHN[(r||{}).nat]||'chemin existant'}`:'Zone dessinée';
  return `<div class="card zcard dcard" data-did="${d.id}"><h4><span class="sw" style="background:${DCOLR}"></span> ✕ ${esc(dName(d))}</h4><p class="small">${esc(src)} · ${esc(I.qt)}${d.ref&&!o.keepShade&&['arbre','abri','mur','haie'].includes(d.type)?' · son ombre n’est plus comptée (situation après travaux)':''}</p><div class="frow">${f}</div>
   ${I.warn.map(w=>`<p class="warn">${esc(w)}</p>`).join('')}${I.rows.length?`<table class="stack"><tbody>${I.rows.map(r=>`<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table>`:''}
   <p><b>Fait par un professionnel :</b> ${rg(amenTTC(I.pro,21))} TVAC, évacuation comprise${I.diyOk&&I.h?` · <b>moi-même :</b> ≈ ${nf(Math.round(I.h))} h${I.rent[1]?` + location ${rg(amenTTC(I.rent,21))}`:''}`:''}</p>
   ${I.tips.map(t=>`<p class="small">💡 ${esc(t)}</p>`).join('')}<details><summary>Comment faire</summary><ol class="small">${I.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></details></div>`}
function demoTotals(){const L_=(S.demo||[]).map(d=>[d,demoInfo(d)]),E=demoEvac(L_);let pro=[0,0],diy=[0,0],h=0;L_.forEach(([d,I])=>{pro=add2(pro,I.pro);if(I.o.who==='diy'&&I.diyOk){diy=add2(diy,I.rent);h+=I.h}else diy=add2(diy,I.pro)});return{L_,E,pro:add2(pro,E.pro),diy:add2(diy,E.diy),h}}
function renderDemo(){const box=$('#demoBox');if(!box)return;if(!(S.demo||[]).length){box.innerHTML=`<p class="empty">Rien à démolir pour l’instant. Dans « 2. Mon aménagement », utilisez « Retirer » (🌿 Végétal) pour un arbre, une haie ou un massif existant, ou « Démolir » (🧱 Fonctionnel) pour une terrasse, une allée, un mur ou un abri. Cliquez sur l’élément existant, ou dessinez la zone.</p><div class="chips"><button type="button" data-dtool="xv_sel">🌿 Retirer un élément végétal</button><button type="button" data-dtool="xv_zone">🌿 Zone à défricher</button><button type="button" data-dtool="xf_sel">🧱 Démolir un élément existant</button><button type="button" data-dtool="xf_zone">🧱 Zone à démolir</button><button type="button" data-dtool="xf_line">🧱 Mur ou clôture</button></div>`;return}
  const T=demoTotals(),veg=T.L_.filter(([d])=>d.side==='veg'),fon=T.L_.filter(([d])=>d.side!=='veg');
  box.innerHTML=`<div class="card"><h4>Démolition et préparation du terrain</h4><p class="big">${rg(amenTTC(T.pro,21))}</p><p class="small">Si tout est fait par des professionnels, évacuation comprise, TVA 21 % (travaux de jardin). Selon vos choix « qui réalise » : ${rg(amenTTC(T.diy,21))}${T.h?` et ≈ ${nf(Math.round(T.h))} h de travail`:''}.</p>
   ${T.E.rows.length?`<h5>Évacuation des déchets</h5><table class="stack"><tbody>${T.E.rows.map(r=>`<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table>`:''}
   <ul class="small"><li>Faites la démolition avant tout le reste : elle libère la place et donne le vrai niveau du terrain.</li><li>Avant de creuser ou de casser une dalle, consultez les plans des câbles et conduites enterrés (CICC en Wallonie et à Bruxelles, KLIP en Flandre).</li><li>Abattage, arrachage de haies : d’octobre à février, hors nidification.</li></ul>
   <div class="chips"><button type="button" data-dtool="xv_sel">+ 🌿 Retirer</button><button type="button" data-dtool="xv_zone">+ 🌿 Zone à défricher</button><button type="button" data-dtool="xf_sel">+ 🧱 Démolir</button><button type="button" data-dtool="xf_zone">+ 🧱 Zone à démolir</button><button type="button" data-dtool="xf_line">+ 🧱 Mur ou clôture</button></div></div>
   ${veg.length?`<h3 class="dh">🌿 Végétal</h3>${veg.map(([d,I])=>demoCard(d,I)).join('')}`:''}${fon.length?`<h3 class="dh">🧱 Aménagements</h3>${fon.map(([d,I])=>demoCard(d,I)).join('')}`:''}`}
$('#demo').addEventListener('change',e=>{const k=e.target.dataset.do;if(!k)return;const c=e.target.closest('[data-did]'),d=c&&S.demo.find(x=>String(x.id)===c.dataset.did);if(!d)return;pushUndo();d.opts=d.opts||{};
  if(k==='type'){d.type=e.target.value;d.side=DT[d.type].side;d.opts={...dDef(d.type,refItem(d)),who:d.opts.who||'pro'}}else{let v=e.target.type==='checkbox'?(e.target.checked?1:0):e.target.value;if(['h','circ','thick','ep'].includes(k)){v=parseFloat(String(v).replace(',','.'));if(!(v>=0))v=0}d.opts[k]=v}demoChanged()});
$('#demo').addEventListener('click',e=>{const b=e.target.closest('[data-dtool]');if(!b)return;const m=b.dataset.dtool;S.cside=m[1]==='v'?'veg':'fonc';try{setPhase('create')}catch(err){}showTab('carte',true);setMode(m)});
{const _ic24=itemsChanged;itemsChanged=function(a){_ic24(a);const s=$('#demo');if(s&&!s.classList.contains('tabhide'))renderDemo()}}
{const _ss24=stepSecs;stepSecs=function(n){const s=_ss24(n);if(n===4&&S.demo.length&&!s.includes('demo'))s.unshift('demo');return s}}
{const _at24=applyTabs;applyTabs=function(sel){_at24(sel);if(sel.includes('demo'))renderDemo()}}
/* budget, rapport, liens, plan */
{const _bl24=budgetLines;budgetLines=function(){const L=_bl24();if(!(S.demo||[]).length)return L;const T=demoTotals(),sup=T.E.diy,hD=T.h;
  const pro=amenTTC(T.pro,21),diy=amenTTC(T.diy,21);L.unshift({k:'demo',t:'Démolition et préparation',sup:[0,0],vat:21,qtxt:`${S.demo.length} élément(s)${T.E.G?`, ≈ ${nf(T.E.G,1)} m³ de gravats`:''}${T.E.V?`, ≈ ${nf(T.E.V,1)} m³ de déchets verts`:''}`,rent:[0,0],hDiy:hD,hPro:hD/1.8,fix:{diy,pro,lab:pro}});return L}}
{const _vs24=v4Sections;v4Sections=function(){const o=_vs24();if((S.demo||[]).length){const T=demoTotals();
  const sec={title:'DÉMOLITION ET PRÉPARATION DU TERRAIN',intro:`${S.demo.length} élément(s) à retirer ou à démolir. Fait par des professionnels : ${rg(amenTTC(T.pro,21))} TVAC, évacuation comprise.`,tables:[{h:'Éléments',head:['Élément','Quantité','Qui','Prix pro TVAC'],rows:T.L_.map(([d,I])=>[dName(d),I.qt,I.o.who==='diy'&&I.diyOk?'Moi-même':'Professionnel',rg(amenTTC(I.pro,21))]),w:[4200,5000,2200,3438]},...(T.E.rows.length?[{h:'Évacuation des déchets',head:['Déchets','Solution'],rows:T.E.rows,w:[3000,11838]}]:[])],
   bullets:[...T.L_.flatMap(([d,I])=>I.warn.map(w=>`${dName(d)} : ${w}`)),...[...new Set(T.L_.flatMap(([d,I])=>I.tips))],'Avant de creuser ou de casser une dalle : plans des câbles et conduites (CICC en Wallonie et à Bruxelles, KLIP en Flandre).'],bh:'Règles et précautions'};
  const i=o.findIndex(x=>x.title==='VOTRE PROJET');o.splice(i>=0?i+1:0,0,sec)}const bi=o.findIndex(x=>/^BUDGET/.test(x.title));if(bi>=0&&bi!==o.length-1)o.push(o.splice(bi,1)[0]);return o}}
{const _int24=interactions;interactions=function(){const L=_int24();const dem=new Set((S.demo||[]).filter(d=>d.ref).map(d=>d.ref.k+':'+d.ref.id)),polys=[...(S.amen||[]).map(a=>[aName(a),a.pts]),...S.ponds.map((p,i)=>[`Mare ${i+1}`,p.pts]),...S.potagers.map((p,i)=>[`Potager ${i+1}`,p.pts]),...(S.zones||[]).map(z=>[`${ZK[z.kind].l} ${zNum(z)}`,z.pts]),...(S.bed&&massifOn()?[['Massif',S.bed.ll]]:[])];
  polys.forEach(([n,P])=>{if(!P||P.length<3)return;S.obs.filter(t=>['caduc','pers','arbu','bat'].includes(t.type)&&!dem.has('obs:'+t.id)&&inPolyLL([t.lat,t.lng],P)).forEach(t=>L.push({lvl:'warn',t:`${n} sur ${t.type==='bat'?'un bâtiment':'un arbre'} existant`,d:`${n} recouvre « ${t.name||OBT[t.type].l} ». Marquez-le à ${t.type==='bat'?'démolir':'abattre'} (outil « ${t.type==='bat'?'Démolir':'Retirer'} ») ou déplacez votre aménagement.`}));
    S.paths.filter(p=>p.nat!=='pasjap'&&!dem.has('paths:'+p.id)&&inPolyLL(cen(p.pts),P)).forEach(p=>L.push({lvl:'tip',t:`${n} sur ${PATHN[p.nat]||'un chemin'} existant`,d:'Marquez l’ancien revêtement « à enlever » (outil « Démolir ») pour compter la démolition et l’évacuation dans le budget.'}))});return L}}
{const _pi24=planItems;planItems=function(){const it=_pi24();(S.demo||[]).forEach(d=>{const G=dGeom(d);if(!G||!G.length)return;if(G.length===1)it.push({pts:G,col:DCOLR,r:0.6,lab:'À démolir ou abattre'});else it.push({pts:G,col:DCOLR,closed:d.geo==='area'?1:0,fill:d.geo==='area'?.12:0,lw:2,dash:1,lab:'À démolir ou abattre'})});return it}}
{const _pl24=planLabels;planLabels=function(){const L_=_pl24();(S.demo||[]).forEach(d=>{const G=dGeom(d);if(G&&G.length)L_.push([`✕ ${(DT[d.type]||DT.massif).l}`,G.length>2?cen(G):G[Math.floor(G.length/2)]])});return L_}}
DIY.demo={t:'Démolition et préparation',when:'Octobre à février pour la végétation ; toute l’année hors gel pour le reste',dur:h=>`≈ ${nf(Math.round(h))} h`,lvl:'Variable',tools:'Gants, lunettes, pioche, pelle, brouette, disqueuse ; brise-béton et mini-pelle en location',s:['Voir le détail de chaque élément dans l’onglet « Démolition ».']};
{const _dl24b=diyList;diyList=function(){const L=_dl24b();if((S.demo||[]).some(d=>(d.opts||{}).who==='diy')){const T=demoTotals();if(T.h)L.unshift(['demo',T.h])}return L}}
{const _cp24=clearProject;clearProject=function(){S.demo=[];return _cp24()}}
{const _cd24=clearDrawings;clearDrawings=function(){S.demo=[];return _cd24()}}
{const _ul24=updateLegend;updateLegend=function(){_ul24();const el=$('#maplegend');if(el&&/\(cliquer\)/.test(el.innerHTML))el.innerHTML=el.innerHTML.replace(/ \(cliquer\)/g,'')}}
window.__p24={DT,demoInfo,demoTotals,renderDemo,demoFromItem,obsAll:()=>obsAll()};
renderDemo();

/* ================= v25 : retours terrain ================= */
/* --- 1. édition dès le placement, copier-coller fiable --- */
function edOpenQuiet(kind,id){SEL19={kind,id:String(id)};const pn=$('#itemsPanel');if(pn)pn.open=true;renderItemsList();const box=$('#itemsList'),ed=box&&box.querySelector('.itedli');if(ed&&box.scrollHeight>box.clientHeight+4)box.scrollTop=Math.max(0,ed.offsetTop-box.offsetTop-40)}
{const _ao25=addObstacle;addObstacle=function(lat,lng){const r=_ao25(lat,lng);if(S.mode==='obs'&&!restoring){const o=S.obs[S.obs.length-1];if(o)edOpenQuiet('obs',o.id)}return r}}
let LASTP25=null;
{const _du25=dupItem;dupItem=function(kind,src,at){if(!src)return;const key=kind+':'+src.id;
  let auto=false;if(kind==='obs'){const w=Math.max(2,src.w||2),same=LASTP25&&LASTP25.k===key;if(!at){auto=true;at=shiftLL([same?LASTP25.p:[src.lat,src.lng]],w,0)[0];LASTP25={k:key,p:at,m:null}}else if(same&&LASTP25.m&&LASTP25.m[0]===at[0]&&LASTP25.m[1]===at[1]){const m=at;at=shiftLL([LASTP25.p],w,0)[0];LASTP25={k:key,p:at,m}}else LASTP25={k:key,p:at,m:at}}else LASTP25=null;
  const n0=S.shapes.length,r=_du25(kind,src,at);
  if(kind==='shapes'&&S.shapes.length>n0){const c=S.shapes[S.shapes.length-1];if(src.w)c.w=src.w;c.name=(src.name||'Forme').replace(/( \(copie\))+$/,'')+' (copie)';renderItemsList()}
  if(kind==='obs'){const o=S.obs[S.obs.length-1];if(o&&o.name)o.name=o.name.replace(/( \(copie\))+$/,'')+' (copie)';if(auto)toast('Copie ajoutée à côté de l’original. Placez la souris sur la carte avant Ctrl+V pour choisir l’endroit.')}
  return r}}
{const _fs25=finishShape;finishShape=function(){const before=itemId,r=_fs25.apply(this,arguments);if(itemId>before&&!restoring){try{const [k]=findItem(itemId);if(k)edOpenQuiet(k,itemId)}catch(e){}}return r}}

/* --- 2. existant : haie (avec largeur), clôture ou palissade, massif de vivaces --- */
SHNAT.viv='Massif de vivaces existant';SHNAT.cloture='Clôture ajourée (grillage, treillis)';SHNAT.palissade='Palissade pleine (bois, panneaux)';
const EX25=[['obsHedge','Haie existante (ligne, avec sa largeur)','line',2,'#2e7d32','Haie existante','Cliquez le long de la haie existante, puis « Terminer ». Réglez ensuite sa hauteur et sa largeur.'],
 ['obsFence','Clôture ou palissade existante (ligne)','line',2,'#78909c','Clôture existante','Cliquez le long de la clôture ou de la palissade existante, puis « Terminer ».'],
 ['obsViv','Massif de vivaces existant (forme)','area',3,'#ab47bc','Massif de vivaces','Cliquez le contour du massif de vivaces existant, puis « Terminer ».']];
{let i=TOOLS.findIndex(t=>t[0]==='obsShrub');if(i<0)i=TOOLS.findIndex(t=>t[0]==='obsLine');EX25.forEach(([k,l,g,n,c,sh,tx])=>{TOOLS.splice(++i,0,[k,l,g]);SHAPE_MODES[k]=n;TC[k]=c;SHORT[k]=sh;HINT[k]=tx;DRAWTXT[k]=tx.replace(/, puis.*$/,'');const j=EXIST_TOOLS.indexOf('path');EXIST_TOOLS.splice(j<0?EXIST_TOOLS.length:j,0,k)})}
SHORT.obsLine='Mur';
{const hd=s=>s.kind==='obsLine'&&(s.nat==='haie'||s.nat==='caduc');LEGK.obsHedge=()=>S.shapes.some(hd);LEGK.obsFence=()=>S.shapes.some(s=>s.nat==='cloture'||s.nat==='palissade');LEGK.obsViv=()=>S.shapes.some(s=>s.nat==='viv');
  LEGK.obsLine=()=>S.shapes.some(s=>s.kind==='obsLine'&&s.nat==='mur');LEGK.obsPoly=()=>S.shapes.some(s=>s.kind==='obsPoly'&&!['arbu','viv'].includes(s.nat))}
{const _fx25=finishShape;finishShape=function(){const m=S.mode;if(!['obsHedge','obsFence','obsViv'].includes(m))return _fx25.apply(this,arguments);const need=SHAPE_MODES[m];if(S.drawPts.length<need){$('#maphint').textContent=`Il faut au moins ${need} points.`;return}pushUndo();
  const id=++itemId,pts=S.drawPts.slice(),cnt=f=>S.shapes.filter(f).length+1;let it;
  if(m==='obsHedge')it={id,kind:'obsLine',pts,name:'Haie existante '+cnt(x=>x.kind==='obsLine'&&(x.nat==='haie'||x.nat==='caduc')),h:1.8,w:1,nat:'haie'};
  else if(m==='obsFence')it={id,kind:'obsLine',pts,name:'Clôture '+cnt(x=>x.nat==='cloture'||x.nat==='palissade'),h:1.5,nat:'cloture'};
  else it={id,kind:'obsPoly',pts,name:'Massif de vivaces '+cnt(x=>x.nat==='viv'),h:0.6,nat:'viv'};
  S.shapes.push(it);initGeom(id);setMode('site');S.samples=null;itemsChanged(true);renderObs();sunUpdate();saveNow(true);edOpenQuiet('shapes',id);
  toast(m==='obsHedge'?`Haie existante ajoutée (${nf(lenLL(pts),1)} m) : réglez sa hauteur et sa largeur ci-dessous.`:m==='obsFence'?`Clôture existante ajoutée (${nf(lenLL(pts),1)} m) : choisissez « clôture ajourée » ou « palissade pleine ».`:`Massif de vivaces existant ajouté (${nf(areaLL(pts))} m²).`)}}
{const _eh25=editorHtml;editorHtml=function(kind,it){let h=_eh25(kind,it);if(!it||locked(kind,it))return h;
  if(kind==='shapes'&&it.kind==='obsLine'&&(it.nat==='haie'||it.nat==='caduc'))h=h.replace(/(<label>Hauteur \(m\)<input[^>]*>)<\/label>/,`$1</label><label>Largeur (m)<input type="number" data-ef="w" value="${it.w||1}" min="0.2" max="8" step="0.1"></label>`);
  const s=soilInfo25(it.soil),site=soilNow();if(s)h=h.replace('<div class="chips">',`<p class="small soil25">Sol à cet endroit : <b>${esc(s.cls)}</b>${s.dr?`, drainage ${esc(BDR[s.dr]||s.dr)}`:''} <span class="muted">(${esc(s.src)})</span>${site&&site.cls!==s.cls?` · <b class="warnc">différent du point d’étude (${esc(site.cls)})</b> : les plantes de cet élément en tiennent compte`:''}</p><div class="chips">`);
  return h}}
$('#itemsList').addEventListener('change',e=>{if(e.target.dataset.ef!=='w')return;const T=edTarget(e);if(!T||!T.it||T.kind!=='shapes')return;const x=parseFloat(String(e.target.value).replace(',','.'));if(!(x>0))return;T.it.w=Math.min(8,x);S.samples=null;itemsChanged(true);renderObs();sunUpdate();saveNow(true)});
function bufLine(P,w){const o=P[0],mp=mPer(o[0]),X=P.map(p=>[(p[1]-o[1])*mp,(p[0]-o[0])*111320]),h=w/2,n=X.length,N=X.map((_,i)=>{const a=X[Math.max(0,i-1)],b=X[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return[-dy/l,dx/l]});
  return X.map((p,i)=>[p[0]+N[i][0]*h,p[1]+N[i][1]*h]).concat(X.map((p,i)=>[p[0]-N[i][0]*h,p[1]-N[i][1]*h]).reverse()).map(([x,y])=>[o[0]+y/111320,o[1]+x/mp])}
const hbLayer25=L.layerGroup?L.layerGroup().addTo(map):null;
{const _di25=drawItems;drawItems=function(){_di25();if(!hbLayer25||!L.polygon)return;hbLayer25.clearLayers();S.shapes.filter(s=>s.kind==='obsLine'&&(s.nat==='haie'||s.nat==='caduc')&&(s.w||0)>0.3&&s.pts.length>1).forEach(s=>{try{L.polygon(bufLine(s.pts,s.w),{color:'#2e7d32',weight:1,fillColor:s.nat==='caduc'?'#9ccc65':'#43a047',fillOpacity:.35,interactive:false}).addTo(hbLayer25)}catch(e){}})}}
{const _hk25=hook;hook=function(l,kind,id,label){const r=_hk25(l,kind,id,label);try{if(kind==='shapes'&&l.setStyle){const s=S.shapes.find(x=>x.id==id);const st=s&&!locked(kind,s)&&{viv:{color:'#8e24aa',fillColor:'#ce93d8',fillOpacity:.35},cloture:{color:'#607d8b',dashArray:'2 6',weight:3},palissade:{color:'#6d4c41',weight:4,dashArray:null}}[s.nat];if(st)l.setStyle(st)}}catch(e){}return r}}
{const _dtf25=demoTypeFor;demoTypeFor=function(kind,it,side){if(kind==='shapes'&&it){if(it.nat==='cloture'||it.nat==='palissade')return'cloture';if(it.nat==='viv')return'massif'}return _dtf25(kind,it,side)}}
rebuildToolLists();

/* --- 3. dessin : alignement automatique et mesures en temps réel --- */
let ALT25=false;document.addEventListener('keydown',e=>{if(e.key==='Alt')ALT25=true});document.addEventListener('keyup',e=>{if(e.key==='Alt')ALT25=false});window.addEventListener('blur',()=>{ALT25=false});
const angLL=(a,b)=>Math.atan2((b[0]-a[0])*111320,(b[1]-a[1])*mPer(a[0]));
function longAx(P,closed){let bl=0,th=null;P.forEach((p,i)=>{if(!closed&&i===P.length-1)return;const q=P[(i+1)%P.length],l=llDist(p,q);if(l>bl){bl=l;th=angLL(p,q)}});return th}
function axes25(){const A=[0],P=S.drawPts,n=P.length;if(n>=2)A.push(angLL(P[n-2],P[n-1]));
  const hs=S.shapes.filter(s=>s.kind==='obsPoly'&&s.nat==='bat').sort((x,y)=>areaLL(y.pts)-areaLL(x.pts))[0];if(hs){const t=longAx(hs.pts,true);if(t!=null)A.push(t)}
  try{const D=propDomain();if(D){const t=longAx(D,true);if(t!=null)A.push(t)}}catch(e){}return A}
function align25(lat,lng){const n=S.drawPts.length,out={p:[lat,lng],guides:[],tag:''};if(!S.snap||ALT25||S.curve||!n)return out;
  const sp=snapPt(lat,lng);if(sp[0]!==lat||sp[1]!==lng){out.tag=' · sur un point';return out}
  const a=S.drawPts[n-1],mp=mPer(a[0]),toX=p=>[(p[1]-a[1])*mp,(p[0]-a[0])*111320],toL=([x,y])=>[a[0]+y/111320,a[1]+x/mp],X=toX([lat,lng]),r=Math.hypot(X[0],X[1]);if(r<0.3)return out;
  const th=Math.atan2(X[1],X[0]),AX=axes25();let best=null;
  AX.forEach((t0,ai)=>{for(let k=0;k<(ai===1&&n>=2?8:4);k++){const t=t0+k*Math.PI/(ai===1&&n>=2?4:2);let d=Math.atan2(Math.sin(th-t),Math.cos(th-t));d=Math.abs(d);if(d<0.07&&(!best||d<best.d))best={d,t,right:ai===1&&k%2===0&&k%4===2}}});
  let P=X,dir=null;if(best){dir=[Math.cos(best.t),Math.sin(best.t)];const s=X[0]*dir[0]+X[1]*dir[1];P=[dir[0]*s,dir[1]*s];out.tag=best.right?' · ⟂ angle droit':' · aligné'}
  /* alignement sur un point déjà posé (fermer un rectangle bien d’équerre) */
  const tolM=Math.max(0.25,(map.getZoom?0.6*Math.pow(2,19-map.getZoom()):0.4));let hit=null;
  S.drawPts.slice(0,-1).forEach(q=>{const Q=toX(q);AX.forEach(t0=>{[t0,t0+Math.PI/2].forEach(t=>{const e=[Math.cos(t),Math.sin(t)];
    if(dir){const det=dir[0]*(-e[1])-dir[1]*(-e[0]);if(Math.abs(det)<0.2)return;const s=((Q[0])*(-e[1])-(Q[1])*(-e[0]))/det,I=[dir[0]*s,dir[1]*s];const dd=Math.hypot(I[0]-P[0],I[1]-P[1]);if(dd<tolM&&s>0&&(!hit||dd<hit.dd))hit={dd,I,q}}
    else{const nrm=[-e[1],e[0]],off=(P[0]-Q[0])*nrm[0]+(P[1]-Q[1])*nrm[1];if(Math.abs(off)<tolM*0.6&&(!hit||Math.abs(off)<hit.dd))hit={dd:Math.abs(off),I:[P[0]-off*nrm[0],P[1]-off*nrm[1]],q}}})})});
  if(hit){P=hit.I;out.guides.push([hit.q,toL(P)]);out.tag+=' · aligné sur un point'}
  if(dir)out.guides.push([a,toL([P[0]+dir[0]*2,P[1]+dir[1]*2])]);
  out.p=toL(P);return out}
{const _ad25=addDrawPt;addDrawPt=function(lat,lng){const n=S.drawPts.length;if(n&&S.mode in SHAPE_MODES){let close=false;if(n>=3&&SHAPE_MODES[S.mode]===3){const f=S.drawPts[0],Pp=map.latLngToContainerPoint&&map.latLngToContainerPoint([lat,lng]);if(Pp){const Q=map.latLngToContainerPoint(f);close=Math.hypot(Pp.x-Q.x,Pp.y-Q.y)<16}else close=llDist([lat,lng],f)<1.2}
    if(!close){const r=align25(lat,lng);lat=r.p[0];lng=r.p[1]}}return _ad25(lat,lng)}}
if(map.on)map.on('mousemove',e=>{if(e.originalEvent)ALT25=!!e.originalEvent.altKey;if(!(S.mode in SHAPE_MODES)||!S.drawPts.length||!e.latlng)return;
  const r=align25(e.latlng.lat,e.latlng.lng),b=r.p,n=S.drawPts.length,a=S.drawPts[n-1],col=TC[S.mode]||'#e3a018',cl=SHAPE_MODES[S.mode]===3;rubber.clearLayers();
  L.polyline([a,b],{color:col,weight:2,dashArray:'4 6',interactive:false}).addTo(rubber);if(cl&&n>=2)L.polyline([b,S.drawPts[0]],{color:col,weight:1,opacity:.5,dashArray:'2 6',interactive:false}).addTo(rubber);
  r.guides.forEach(g=>L.polyline(g,{color:'#1e88e5',weight:1,opacity:.8,dashArray:'3 4',interactive:false}).addTo(rubber));
  const pts=S.drawPts.concat([b]);let t=`${nf(llDist(a,b),2)} m`;if(!cl&&n>1)t+=` · total ${nf(lenLL(pts),1)} m`;if(cl&&n>=2)t+=` · ${nf(areaLL(pts),1)} m²`;t+=r.tag;
  const mk=L.circleMarker(b,{radius:3,color:col,weight:1,fillOpacity:1,interactive:false}).addTo(rubber);if(mk.bindTooltip)mk.bindTooltip(t,{permanent:true,direction:'right',offset:[12,0],className:'maplbl live25'})});
{const _dt25=drawTemp;drawTemp=function(){_dt25();const P=S.drawPts,n=P.length;if(n<2||S.mode==='measure')return;const cl=SHAPE_MODES[S.mode]===3;
  for(let i=0;i<n-1+(cl&&n>2?1:0);i++){const p=P[i],q=P[(i+1)%n],d=llDist(p,q);if(d<0.5)continue;const mk=L.circleMarker([(p[0]+q[0])/2,(p[1]+q[1])/2],{radius:1,opacity:0,fillOpacity:0,interactive:false}).addTo(tempLayer);if(mk.bindTooltip)mk.bindTooltip(nf(d,d<10?2:1)+' m',{permanent:true,direction:'center',className:'seglbl'})}}}

/* --- 4. sol sous chaque élément (cartes des sols régionales) --- */
const SOIL25=new Map();
function soilAtLL(p){const k=p[0].toFixed(4)+','+p[1].toFixed(4);if(SOIL25.has(k))return SOIL25.get(k);const pr=(async()=>{try{const r=await Promise.any([soilWallonie(p[0],p[1]),soilFlandre(p[0],p[1])]);if(r&&r.t)return{reg:r}}catch(e){}if(!inBox(BE,p[0],p[1])){try{return{api:await fetchSoil(p[0],p[1])}}catch(e){}}return null})();SOIL25.set(k,pr);return pr}
const ESOIL_K=[['hedges','Haie'],['lawns','Pelouse'],['potagers','Potager'],['orchards','Verger'],['ponds','Pièce d’eau'],['taluses','Talus'],['zones','Zone'],['fruits','Fruitier']];
function elemList25(){const o=[];if(S.bed&&S.bed.ll)o.push(['bed',S.bed,cen(S.bed.ll),'Massif']);ESOIL_K.forEach(([k,l])=>(S[k]||[]).forEach((it,i)=>{const c=k==='fruits'?(it.lat!=null?[it.lat,it.lng]:null):it.pts&&it.pts.length?cen(it.pts):null;if(c)o.push([k,it,c,`${l} ${i+1}`+(it.label?' · '+it.label:'')])}));return o}
function soilInfo25(s){if(!s||s.none)return null;let b=null;if(s.reg)b=regToSoil(s.reg);else if(s.api)b={...s.api};if(!b)return null;const cls=b.belg||texClass(b.sand,b.silt,b.clay);return{cls,cat:b.catB||TEXCAT[cls]||'l',dr:b.dr||null,src:s.reg?(s.reg.src==='cnsw'?'carte des sols de Wallonie':'carte des sols de Flandre'):'SoilGrids'}}
function withSoil25(it,fn){const s=it&&it.soil;if(!s||s.none||S.soilMan||!(s.reg||s.api))return fn();const r0=S.soilReg,a0=S.soilApi;S.soilReg=s.reg||null;S.soilApi=s.api||null;try{return fn()}finally{S.soilReg=r0;S.soilApi=a0}}
{const _co25=compose;compose=function(...x){return withSoil25(S.bed,()=>_co25(...x))}}
{const _hi25=hedgeInfo;hedgeInfo=function(h){return withSoil25(h,()=>_hi25(h))}}
{const _fi25=fruitInfo;fruitInfo=function(f){return withSoil25(f,()=>_fi25(f))}}
{const _pi25=pondInfo;pondInfo=function(p){return withSoil25(p,()=>_pi25(p))}}
let SOILT25=null,SOILRUN25=false;
function schedSoil25(){clearTimeout(SOILT25);SOILT25=setTimeout(runSoil25,700)}
async function runSoil25(){if(S.lat==null||SOILRUN25)return;SOILRUN25=true;let bedCh=false,ch=false;try{for(const [k,it,c] of elemList25()){if(it.soil&&it.soil.ll&&llDist(it.soil.ll,c)<8)continue;const r=await soilAtLL(c);it.soil={ll:c,...(r||{}),none:!r};ch=true;if(k==='bed')bedCh=true}}finally{SOILRUN25=false}
  if(!ch)return;try{if(bedCh&&S.bed&&!S.bed.soil.none)renderCompo()}catch(e){}renderElSoil25();if(SEL19)renderItemsList()}
{const _ic25=itemsChanged;itemsChanged=function(a){_ic25(a);schedSoil25()}}
{const s=$('#sol .in');if(s)s.insertAdjacentHTML('beforeend','<div class="card" id="elSoil" hidden></div>')}
function renderElSoil25(){const box=$('#elSoil');if(!box)return;const site=soilNow(),rows=elemList25().map(([k,it,c,l])=>[l,soilInfo25(it.soil),it.soil]).filter(r=>r[2]);if(!rows.length){box.hidden=true;return}box.hidden=false;
  box.innerHTML=`<h4>Sol sous chaque élément dessiné</h4><p class="small">Un même terrain peut avoir plusieurs sols. La carte des sols est interrogée au centre de chaque élément ; ses plantes sont choisies pour ce sol-là.</p><table class="stack"><thead><tr><th>Élément</th><th>Sol</th><th>Drainage</th></tr></thead><tbody>${rows.map(([l,s])=>`<tr><td>${esc(l)}</td><td>${s?esc(s.cls)+(site&&site.cls!==s.cls?' <b class="warnc">≠ point d’étude</b>':''):'<span class="muted">pas de donnée (zone bâtie ?)</span>'}</td><td>${s&&s.dr?esc(BDR[s.dr]||s.dr):'–'}</td></tr>`).join('')}</tbody></table>`}
{const _rc25=renderCompo;renderCompo=function(){_rc25();const s=S.bed&&soilInfo25(S.bed.soil),site=soilNow(),d=$('#stydesc');if(s&&d&&site&&s.cls!==site.cls)d.insertAdjacentHTML('beforeend',` <span class="small soil25">Sol sous le massif : <b>${esc(s.cls)}</b> (différent du point d’étude) : la palette en tient compte.</span>`)}}
{const _cr25=collectReport;collectReport=async function(){const R=await _cr25();try{const site=soilNow(),L_=elemList25().map(([k,it,c,l])=>[l,soilInfo25(it.soil)]).filter(r=>r[1]);if(L_.length&&L_.some(r=>!site||r[1].cls!==site.cls))R.extras.push(['Sols sous les éléments',L_.map(([l,s])=>`${l} : ${s.cls}`).join(' ; ')+'.'])}catch(e){}return R}}

/* --- 5. propositions : selon les envies et sans chevaucher l’existant --- */
function terrProp25(){const T=S.tpl||{A:5,B:4},A=+T.A||5,B=+T.B||4,Bs=S.shapes.filter(s=>s.kind==='obsPoly'&&s.nat==='bat').sort((x,y)=>areaLL(y.pts)-areaLL(x.pts));if(!Bs.length)return null;
  const c0=cen(Bs[0].pts),mp=mPer(c0[0]),XY=p=>[(p[1]-c0[1])*mp,(p[0]-c0[0])*111320],LL=([x,y])=>[c0[0]+y/111320,c0[1]+x/mp],Q=Bs[0].pts.map(XY);let best=-9,O=null,u,v,side='';
  Q.forEach((p,i)=>{const q=Q[(i+1)%Q.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(l<1)return;const t=[(q[0]-p[0])/l,(q[1]-p[1])/l];let nr=[t[1],-t[0]];const mid=[(p[0]+q[0])/2,(p[1]+q[1])/2];if(mid[0]*nr[0]+mid[1]*nr[1]<0)nr=[-nr[0],-nr[1]];const sc=-nr[1]+Math.min(1,l/A)*0.3;if(sc>best){best=sc;O=mid;u=t;v=nr;side=Math.abs(nr[1])>Math.abs(nr[0])?(nr[1]<0?'sud':'nord'):(nr[0]>0?'est':'ouest')}});
  if(!O)return null;const pts=[[-A/2,0.05],[A/2,0.05],[A/2,B],[-A/2,B]].map(([x,y])=>LL([O[0]+u[0]*x+v[0]*y,O[1]+u[1]*x+v[1]*y]));
  return{k:'a_terrasse',w:'terrasse',lab:'Terrasse',pts,why:`${nf(A,1)} × ${nf(B,1)} m contre la façade ${side}, la plus ensoleillée`}}
{const _pl25=proposeLayout;proposeLayout=function(){const R=_pl25();if(!R||!R.props)return R;const n0=R.props.length;
  if(S.want.size)R.props=R.props.filter(p=>S.want.has(p.w));R.hidden=n0-R.props.length;
  if(wantOn('terrasse')&&!(S.amen||[]).some(a=>a.kind==='terrasse')){const t=terrProp25();if(t)R.props.unshift(t)}return R}}
{const _rp25=renderProps;renderProps=function(){_rp25();const box=$('#propBox');if(!box||box.hidden||!PROP19)return;const n=box.querySelector('.note');if(n)n.insertAdjacentHTML('beforeend',S.want.size?` Seuls les aménagements choisis dans « Mes envies » sont proposés${PROP19.hidden?` (${PROP19.hidden} autre(s) écartée(s))`:''}.`:' Choisissez vos envies pour ne recevoir que les propositions qui vous intéressent.')}}

/* --- 6. plan de pose agrandi --- */
{const _dh25=deckHtml;deckHtml=function(a){const h=_dh25(a);if(!h)return h;return h.replace(/(<canvas class="deckcv"[^>]*><\/canvas>)/,`<div class="deckwrap">$1<button type="button" class="deckzoom" data-dz="${a.id}">🔍 Agrandir le plan</button></div>`)}}
const DZ={a:null,z:1};
function dzDraw(){const a=DZ.a,V=$('#dzV'),cv=$('#dzC');if(!a||!V||!cv)return;window.__dzNoH=true;try{const dw=v=>{try{Object.defineProperty(cv,'clientWidth',{value:v,configurable:true})}catch(e){}drawDeck(cv,a)};
  if(!DZ.asp){dw(400);DZ.asp=cv.height/cv.width||0.7}const base=Math.max(300,Math.min(V.clientWidth-24,(V.clientHeight-24)/DZ.asp)),css=base*DZ.z,px=Math.min(css*(window.devicePixelRatio||1),7000);
  dw(px/1.5);cv.style.width=css+'px';cv.style.height=(cv.height/cv.width*css)+'px';$('#dzP').textContent=Math.round(DZ.z*100)+' %'}finally{window.__dzNoH=false}}
function dzZoom(f,cx,cy){const V=$('#dzV');if(!V)return;const z0=DZ.z,z=Math.max(0.5,Math.min(8,f==='fit'?1:z0*f));if(z===z0&&f!=='fit')return;const px=(V.scrollLeft+(cx??V.clientWidth/2))/z0,py=(V.scrollTop+(cy??V.clientHeight/2))/z0;DZ.z=z;dzDraw();V.scrollLeft=px*z-(cx??V.clientWidth/2);V.scrollTop=py*z-(cy??V.clientHeight/2)}
function openDeckZoom(a){let d=$('#deckDlg');if(!d){document.body.insertAdjacentHTML('beforeend',`<dialog id="deckDlg" class="deckdlg" aria-label="Plan de pose agrandi"><div class="dzbar"><b id="dzT"></b><span class="dzb"><button type="button" data-z="out" aria-label="Zoom arrière">−</button><span id="dzP">100 %</span><button type="button" data-z="in" aria-label="Zoom avant">+</button><button type="button" data-z="fit">Ajuster</button><button type="button" data-z="png">Télécharger l’image</button><button type="button" class="pri" data-z="x">Fermer</button></span></div><div class="dzview" id="dzV"><canvas id="dzC"></canvas></div><p class="small">Glissez pour vous déplacer, Ctrl + molette ou les boutons pour zoomer. Chaque pièce est dessinée à l’échelle.</p></dialog>`);d=$('#deckDlg');
    d.addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(!b)return;const z=b.dataset.z;if(z==='x')d.close();else if(z==='in')dzZoom(1.5);else if(z==='out')dzZoom(1/1.5);else if(z==='fit')dzZoom('fit');else if(z==='png'){window.__dzNoH=true;let im;try{im=deckPng(DZ.a,2400)}finally{window.__dzNoH=false}if(im){const l=document.createElement('a');l.href=im.data;l.download='plan-de-pose-'+DZ.a.id+'.png';l.click()}}});
    const V=$('#dzV');let drag=null;V.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,l:V.scrollLeft,t:V.scrollTop};V.setPointerCapture&&V.setPointerCapture(e.pointerId);V.classList.add('drag')});
    V.addEventListener('pointermove',e=>{if(!drag)return;V.scrollLeft=drag.l-(e.clientX-drag.x);V.scrollTop=drag.t-(e.clientY-drag.y)});['pointerup','pointercancel'].forEach(t=>V.addEventListener(t,()=>{drag=null;V.classList.remove('drag')}));
    V.addEventListener('wheel',e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();const r=V.getBoundingClientRect();dzZoom(e.deltaY<0?1.25:0.8,e.clientX-r.left,e.clientY-r.top)},{passive:false})}
  DZ.a=a;DZ.z=1;DZ.asp=0;$('#dzT').textContent=`${aName(a)} · plan de pose`;if(d.showModal)d.showModal();else d.setAttribute('open','');requestAnimationFrame(dzDraw)}
$('#fonct').addEventListener('click',e=>{const b=e.target.closest('[data-dz]');if(!b)return;const a=S.amen.find(x=>String(x.id)===b.dataset.dz);if(a)openDeckZoom(a)});

/* --- 7. budget de la terrasse et de l’allée : fournitures + heures de pose au taux horaire --- */
const LABH25={bois:[0.9,1.3],exo:[1.1,1.6],composite:[0.9,1.3],pierre:[1.6,2.4],ceram:[1.2,1.8],dalle:[0.9,1.4],paves:[1.1,1.7],pnat:[1.6,2.6],desac:[0.6,0.9],gravier:[0.4,0.7],dolomie:[0.25,0.45]};
const STRU25={plank:['Structure : plots, lambourdes, clips et vis',[18,40]],plots:['Plots réglables et croisillons',[8,16]],lit:['Lit de pose (sable ou mortier drainant) et joints',[6,15]],desac:['Béton, treillis et produit désactivant',[25,45]]};
{const _ai25=amenInfo;amenInfo=function(a,noSun){const I=_ai25(a,noSun);try{if(!(a.kind==='terrasse'||a.kind==='allee'))return I;const o=I.o,M=AMAT[o.mat];if(!M||o.mat==='pasjap')return I;
  const A=I.A,car=a.kind==='allee'&&o.use==='voiture',kp=car&&o.mat==='desac'?1.25:1,plank=['bois','exo','composite'].includes(o.mat),reuse=o.base==='slab'||o.base==='stab';
  const fb=FBASE[reuse?'none':M.base]||FBASE.none,kb=car?1.4:1;let base=[fb.pro[0]*kb,fb.pro[1]*kb],bsup=[fb.sup[0]*kb,fb.sup[1]*kb];if(o.base==='old')base=add2(base,[15,35]);if(o.base==='stab'||(o.base==='slab'&&M.base==='plots')){base=[5,25];bsup=[2,6]}
  const drPro=[Math.max(0,I.proHT[0]-M.pose[0]*A*kp-base[0]*A),Math.max(0,I.proHT[1]-M.pose[1]*A*kp-base[1]*A)],drSup=[Math.max(0,I.supHT[0]-M.sup[0]*A-bsup[0]*A),Math.max(0,I.supHT[1]-M.sup[1]*A-bsup[1]*A)];
  let R=null;try{R=deckCalc(a)}catch(e){}const wf=plank?(R&&R.d&&R.d.sens==='diag'?1.12:1.08):R&&R.mode==='slab'?1+(PWASTE[R.d.lay]||0.05):1.05;
  const st=plank?STRU25.plank:o.mat==='ceram'&&!reuse?STRU25.plots:['pierre','dalle','paves','pnat','ceram'].includes(o.mat)?STRU25.lit:o.mat==='desac'?STRU25.desac:null;
  const mat=[M.sup[0]*A*wf,M.sup[1]*A*wf],stru=st?[st[1][0]*A,st[1][1]*A]:[0,0],mg=[1.1,1.2],matP=[mat[0]*mg[0],mat[1]*mg[1]],struP=[stru[0]*mg[0],stru[1]*mg[1]];
  const rate=[PRICE.macon[2],PRICE.macon[3]],h=LABH25[o.mat]||[1,1.5],kh=car?1.15:1,hrs=[h[0]*A*kh,h[1]*A*kh],labP=[hrs[0]*rate[0],hrs[1]*rate[1]],baseP=[base[0]*A,base[1]*A];
  let bl=0;if(!plank&&M.base==='emp'&&!reuse){const per=lenLL([...a.pts,a.pts[0]]);bl=Math.max(0,per-(I.attached?houseEdgeLen(a):0))}const bord=[28*bl,48*bl],bordS=[8*bl,18*bl];
  const proHT=[matP,struP,labP,baseP,bord,drPro].reduce(add2,[0,0]),supHT=[mat,stru,[bsup[0]*A,bsup[1]*A],bordS,drSup].reduce(add2,[0,0]);
  const r1=x=>nf(Math.round(x));const bud=[[`Fourniture : ${M.l.toLowerCase()}`,`${nf(A,1)} m² + ${Math.round((wf-1)*100)} % de coupe`,rg(matP)]];
  if(st)bud.push([st[0],`${nf(A,1)} m²`,rg(struP)]);
  bud.push([`Main-d’œuvre de pose (${nf(rate[0])} €/h HTVA)`,`${r1(hrs[0])} à ${r1(hrs[1])} h`,rg(labP)]);
  if(baseP[1])bud.push([o.base==='old'?'Démolition, terrassement et fondation':reuse?'Préparation du support existant':M.base==='plots'?'Préparation du sol : décapage, nivellement, géotextile':'Terrassement et fondation',`${nf(A,1)} m²`,rg(baseP)]);
  if(bl)bud.push(['Bordures fournies et posées',`${nf(bl,1)} m`,rg(bord)]);
  I.bud.filter(r=>Object.values(DRAINP).some(P=>P.l===r[0])||/^Location/.test(r[0])).forEach(r=>bud.push(r));
  const pro=amenTTC(proHT,I.vatPro),diy=I.diyOk?add2(amenTTC(supHT,21),amenTTC(I.rentHT,21)):pro.slice(),lab=[Math.max(0,pro[0]-supHT[0]*(1+I.vatPro/100)),Math.max(0,pro[1]-supHT[1]*(1+I.vatPro/100))];
  const tips=I.tips.slice();tips.push(`Repère : ≈ ${nf(pro[0]/A)} à ${nf(pro[1]/A)} € TVAC par m², fourniture, pose${baseP[1]?' et fondation':''} comprises. Les prix varient selon l’accès au chantier, les découpes et la gamme choisie : comparez au moins trois devis.`);
  return{...I,proHT,supHT,pro,diy,lab,bud,tips,hPro:(hrs[0]+hrs[1])/2}}catch(e){console.warn('budget terrasse',e);return I}}}

/* --- 8. trouver un entrepreneur, un pisciniste, un élagueur --- */
const gmaps25=q=>`https://www.google.com/maps/search/${encodeURIComponent(q+(PLACE.commune?' près de '+PLACE.commune:''))}`;
function proLinks25(L_){return L_.length?`<div class="chips prol"><span class="small">Trouver près de chez vous :</span>${L_.map(([q,l])=>`<a class="chipa" href="${esc(gmaps25(q))}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join('')}</div>`:''}
function proFor25(a){const o=a.opts||{};return a.kind==='piscine'?(o.type==='naturelle'?[['baignade naturelle étang de baignade','Spécialistes de baignade naturelle'],['pisciniste','Piscinistes']]:[['pisciniste','Piscinistes'],['construction piscine','Constructeurs de piscines']]):a.kind==='terrasse'?[[['bois','exo','composite'].includes(o.mat)?'entrepreneur terrasse bois composite':'entrepreneur terrasse dallage','Entrepreneurs de terrasses'],['paysagiste','Paysagistes']]:[['entreprise pavage allée','Entreprises de pavage'],['paysagiste','Paysagistes']]}
{const _ac25=amenCard;amenCard=function(a,I){let h=_ac25(a,I);const lk=proLinks25(proFor25(a)),i=h.indexOf('<details><summary>Étapes');h=i>0?h.slice(0,i)+lk+h.slice(i):h.replace(/<\/div>$/,lk+'</div>');
  if(AUD==='pub'){h=h.replace(/<table class="stack"><tbody>([\s\S]*?)<\/tbody><\/table>/,'<details class="techd"><summary>Détails techniques</summary><table class="stack"><tbody>$1</tbody></table></details>').replace('<details class="deck" open>','<details class="deck">').replace(/<h5>Budget indicatif<\/h5>(<table class="stack">[\s\S]*?<\/table>)/,'<details class="techd"><summary>Détail du budget</summary>$1</details>')}
  return h}}
{const _rd25=renderDemo;renderDemo=function(){_rd25();const box=$('#demoBox');if(!box||!(S.demo||[]).length)return;const ty=new Set(S.demo.map(d=>d.type)),L_=[];if(ty.has('arbre')||ty.has('souche'))L_.push(['élagueur abattage arbre','Élagueurs']);if(['massif','haie','ronces','arbuste','pelouse'].some(t=>ty.has(t)))L_.push(['jardinier entretien jardin','Jardiniers']);if(['terrasse','allee','dalle','abri','mur','cloture'].some(t=>ty.has(t)))L_.push(['entreprise démolition terrassement','Démolition et terrassement']);L_.push(['location conteneur déchets','Conteneurs']);box.insertAdjacentHTML('beforeend',`<div class="card">${proLinks25(L_)}</div>`)}}
{const _rp25b=renderPros;renderPros=function(){_rp25b();const box=$('#prosBox');if(!box)return;const L_=[];(S.amen||[]).forEach(a=>proFor25(a).slice(0,1).forEach(x=>L_.push(x)));if((S.demo||[]).some(d=>d.type==='arbre'||d.type==='souche'))L_.push(['élagueur abattage arbre','Élagueurs']);if((S.demo||[]).some(d=>['terrasse','allee','dalle','abri','mur'].includes(d.type)))L_.push(['entreprise démolition terrassement','Démolition et terrassement']);if((S.fences||[]).length)L_.push(['poseur de clôtures','Poseurs de clôtures']);
  const U=[...new Map(L_.map(x=>[x[0],x])).values()];if(U.length)box.insertAdjacentHTML('afterbegin',`<div class="card xcard"><h4>Spécialistes pour votre projet</h4>${proLinks25(U)}<p class="small">Recherche ouverte dans Google Maps autour de votre commune. Aucune entreprise n’est mise en avant contre rémunération.</p></div>`)}}

/* --- 9. résultats : tout ce qui est dessiné, végétal et fonctionnel --- */
const ORD25=['coherence','entretien','demo','massif','jardinieres','potager','verger','amenagements','cloture','pelouse','zones','fonct','arrosage','diy','machines'];
{const _ss25=stepSecs;stepSecs=function(n){const s=_ss25(n);if(n!==4)return s;const add=(k,c)=>{if(c&&!s.includes(k)&&document.getElementById(k))s.push(k)};
  add('massif',!!S.bed);add('potager',S.potagers.length>0);add('verger',S.orchards.length>0);add('amenagements',S.hedges.length+S.fruits.length+S.ponds.length+S.taluses.length+S.vines.length>0);add('pelouse',S.lawns.length>0);add('zones',(S.zones||[]).length>0);add('cloture',(S.fences||[]).length>0);add('fonct',(S.amen||[]).length>0);add('demo',(S.demo||[]).length>0);
  const ix=k=>{const i=ORD25.indexOf(k);return i<0?ORD25.length:i};return s.map((k,i)=>[k,i]).sort((x,y)=>ix(x[0])-ix(y[0])||x[1]-y[1]).map(x=>x[0])}}

/* --- 10. professionnels : « Mon terrain » et « Je dessine » réunis --- */
STEPS_PRO[1]=['Mon terrain et mon projet','Placez le terrain, dessinez l’existant (1), puis votre aménagement (2), végétal et fonctionnel : tout se fait sur la même carte.'];
{const _wg25=wizGo;wizGo=function(n){if(n===3&&AUD!=='pub'){S.phase='create';n=1}return _wg25(n)}}
if(STEPMORE0[1]&&!STEPMORE0[1].some(x=>x[0]==='patri'))STEPMORE0[1].push(['patri','Patrimoine paysager local']);
try{applySteps();if(WZ.on)wizApply()}catch(e){}

/* --- 11. patrimoine paysager local (version professionnelle) --- */
const PATRI={
 lit:{n:'Littoral et polders',mat:['Briques rouges ou jaunes locales, klinkers et pavés de rue (kasseien)','Ganivelles et clôtures en châtaignier dans les dunes','Dalles et bordures en pierre bleue pour les seuils'],arb:['Saule blanc têtard (Salix alba)','Frêne (Fraxinus excelsior)','Aulne glutineux (Alnus glutinosa)','Peuplier en rangées brise-vent'],haie:['Argousier (Hippophae rhamnoides)','Troène commun (Ligustrum vulgare)','Sureau noir (Sambucus nigra)','Églantier (Rosa canina)','Aubépine (Crataegus monogyna)'],viv:['Oyat (Ammophila arenaria) dans les dunes','Iris des marais (Iris pseudacorus)','Salicaire (Lythrum salicaria)','Roseau (Phragmites australis) au bord des fossés'],trad:['Rangées d’arbres brise-vent autour des fermes des polders','Saules têtards le long des fossés et des wateringues','Jardins abrités du vent par des haies basses taillées']},
 flb:{n:'Flandre sablonneuse et sablo-limoneuse',mat:['Brique rouge, klinkers et pavés de rue (kasseien)','Tuiles en terre cuite','Haies taillées et clôtures en bois plutôt que murs'],arb:['Chêne pédonculé (Quercus robur)','Charme (Carpinus betulus)','Aulne glutineux (Alnus glutinosa)','Bouleau verruqueux (Betula pendula)','Saule têtard'],haie:['Charme taillé (haagbeuk)','Aubépine (Crataegus monogyna)','Noisetier (Corylus avellana)','Houx (Ilex aquifolium)','Prunellier (Prunus spinosa)'],viv:['Reine-des-prés (Filipendula ulmaria)','Iris des marais (Iris pseudacorus)','Fougère mâle (Dryopteris filix-mas)','Digitale pourpre (Digitalis purpurea) en lisière'],trad:['Drèves (dreven) menant aux fermes et châteaux','Saules têtards et talus boisés (houtkanten) en bordure des champs','Jardin de ferme (boerentuin) : potager, fleurs à couper, bordures taillées']},
 cam:{n:'Campine',mat:['Brique de Campine, bois et gravier','Grès ferrugineux local par endroits','Clôtures en bois et haies plutôt que murs'],arb:['Pin sylvestre (Pinus sylvestris), planté en masse au XIXe siècle','Chêne pédonculé (Quercus robur)','Bouleau verruqueux (Betula pendula)','Sorbier des oiseleurs (Sorbus aucuparia)'],haie:['Bourdaine (Frangula alnus)','Genêt à balais (Cytisus scoparius)','Sureau noir (Sambucus nigra)','Piment royal (Myrica gale) en sol humide'],viv:['Callune (Calluna vulgaris)','Molinie (Molinia caerulea)','Canche flexueuse (Deschampsia flexuosa)','Fougère aigle (Pteridium aquilinum)'],trad:['Landes à bruyère et bosquets de pins sur sable','Fermes campinoises allongées, entourées de chênes','Sols sableux acides : préférez les plantes de lande et de sous-bois']},
 bxl:{n:'Bruxelles',mat:['Pierre bleue pour seuils, bordures et marches','Pavés de porphyre (Quenast, Lessines) et pavés de grès','Brique, et grès lédien (pierre de Gobertange) sur les bâtiments anciens'],arb:['Hêtre (Fagus sylvatica), forêt de Soignes','Chêne pédonculé (Quercus robur)','Tilleul (Tilia) en alignement','Charme (Carpinus betulus)'],haie:['Charme taillé','Aubépine (Crataegus monogyna)','Houx (Ilex aquifolium)','Noisetier (Corylus avellana)'],viv:['Jacinthe des bois (Hyacinthoides non-scripta)','Anémone sylvie (Anemone nemorosa)','Fougère mâle (Dryopteris filix-mas)','Lierre (Hedera helix)'],trad:['Jardins en intérieur d’îlot, à préserver et à végétaliser','Parcs paysagers du XIXe siècle et alignements de tilleuls','Potagers familiaux et jardins de façade']},
 hes:{n:'Région limoneuse (Hesbaye, Brabant, Hainaut)',mat:['Brique rouge, et silex ou tuffeau en Hesbaye','Pierre de Gobertange en Brabant, pierre bleue (petit granit) en Hainaut','Pavés de porphyre de Quenast et de Lessines'],arb:['Pommiers, poiriers et cerisiers en vergers hautes-tiges','Frêne (Fraxinus excelsior)','Érable champêtre (Acer campestre)','Saule têtard','Noyer (Juglans regia) autour des fermes'],haie:['Aubépine (Crataegus monogyna)','Prunellier (Prunus spinosa)','Viorne obier (Viburnum opulus)','Cornouiller sanguin (Cornus sanguinea)','Noisetier (Corylus avellana)'],viv:['Coquelicot et bleuet en bord de champ (annuelles)','Mauve musquée (Malva moschata)','Knautie des champs (Knautia arvensis)','Fougère mâle à l’ombre'],trad:['Fermes en carré avec verger et mare','Chemins creux bordés de haies vives','Alignements de saules têtards et de peupliers le long des ruisseaux']},
 her:{n:'Pays de Herve et Est',mat:['Brique, colombages, moellons de calcaire et de grès','Pierre bleue pour les encadrements','Haies vives plutôt que clôtures'],arb:['Pommiers, poiriers, pruniers et cerisiers hautes-tiges','Hêtre (Fagus sylvatica)','Chêne pédonculé (Quercus robur)','Frêne (Fraxinus excelsior)'],haie:['Aubépine taillée (Crataegus monogyna)','Charme (Carpinus betulus)','Hêtre taillé','Noisetier (Corylus avellana)','Houx (Ilex aquifolium)'],viv:['Cardamine des prés (Cardamine pratensis)','Fougère mâle (Dryopteris filix-mas)','Géranium des bois (Geranium sylvaticum)','Reine-des-prés (Filipendula ulmaria)'],trad:['Bocage : prairies entourées de haies taillées','Prés-vergers hautes-tiges, base du sirop de Liège','Haies basses taillées chaque année à hauteur de clôture']},
 con:{n:'Condroz, Famenne et Entre-Sambre-et-Meuse',mat:['Moellons de calcaire et de grès, pierre bleue (petit granit)','Murets en pierre sèche','Ardoise ou tuiles sur les dépendances'],arb:['Chêne sessile et pédonculé (Quercus)','Charme (Carpinus betulus)','Hêtre (Fagus sylvatica)','Érable champêtre (Acer campestre)','Merisier (Prunus avium)'],haie:['Cornouiller mâle (Cornus mas)','Viorne lantane (Viburnum lantana)','Troène commun (Ligustrum vulgare)','Prunellier (Prunus spinosa)','Églantier (Rosa canina)'],viv:['Origan (Origanum vulgare)','Sauge des prés (Salvia pratensis)','Scabieuse colombaire (Scabiosa columbaria)','Clématite des haies (Clematis vitalba)'],trad:['Fermes et châteaux-fermes en pierre','Murets de pierre sèche et pelouses calcaires pâturées','Sol calcaire sur les tiges et les vallées : vérifiez le pH']},
 ard:{n:'Ardenne',mat:['Schiste, grès et quartzite en moellons','Ardoise en toiture et en dallage','Bois (mélèze, chêne) pour clôtures et bardages'],arb:['Hêtre (Fagus sylvatica)','Chêne sessile (Quercus petraea)','Bouleau pubescent (Betula pubescens)','Sorbier des oiseleurs (Sorbus aucuparia)'],haie:['Hêtre taillé en haie coupe-vent','Noisetier (Corylus avellana)','Sureau à grappes (Sambucus racemosa)','Genêt à balais (Cytisus scoparius)'],viv:['Digitale pourpre (Digitalis purpurea)','Myrtille (Vaccinium myrtillus)','Callune (Calluna vulgaris)','Fougère aigle et fougère femelle (Athyrium filix-femina)'],trad:['Haies de hêtres taillés autour des fermes contre le vent','Prairies de fauche et vergers rustiques','Sols acides et climat rude : plantes rustiques, plantation au printemps']},
 lor:{n:'Lorraine belge (Gaume)',mat:['Calcaire jaune et grès de Luxembourg','Tuiles canal sur les maisons anciennes','Usoirs : espace pavé ou enherbé devant les maisons'],arb:['Hêtre (Fagus sylvatica)','Chêne sessile (Quercus petraea)','Alisier blanc (Sorbus aria)','Mirabelliers et quetschiers en vergers'],haie:['Cornouiller mâle (Cornus mas)','Viorne lantane (Viburnum lantana)','Troène commun (Ligustrum vulgare)','Prunellier (Prunus spinosa)'],viv:['Sauge des prés (Salvia pratensis)','Origan (Origanum vulgare)','Primevère officinale (Primula veris)','Hellébore fétide (Helleborus foetidus)'],trad:['Villages-rues lorrains et usoirs devant les maisons','Vergers de mirabelles et de quetsches','Climat le plus doux de Wallonie, sols souvent calcaires']}};
function patriRegion(){const la=S.lat,lo=S.lon;if(la==null)return null;if(inBox(BXL,la,lo))return'bxl';if(!inBox(BE,la,lo))return null;if((la>51.05&&lo<3.3)||(la>51.2&&lo<3.95))return'lit';if(la>=50.95&&lo>=4.7)return'cam';if(lo>=5.7&&la>=50.55)return'her';if(lo>=5.65&&la<50.55)return'ard';if(lo>=4.85&&la>=50.6&&la<50.95)return'hes';if(la>=50.75)return'flb';if(la>=50.45)return'hes';if(la<49.75)return'lor';if(lo>=5.55||la<50.05)return'ard';return'con'}
const PATRI_SYS='Tu es historien des jardins et paysagiste en Belgique. Cherche sur le web le patrimoine paysager de la commune indiquée : inventaire du patrimoine (Agence wallonne du Patrimoine, Inventaris Onroerend Erfgoed, urban.brussels), arbres et haies remarquables, parcs et jardins historiques, matériaux traditionnels du bâti et des abords (pierres, briques, pavés, clôtures), plantes indigènes ou très utilisées localement. N’affirme que ce que disent les sources trouvées et signale ce qui reste incertain. Réponds en français, en texte brut, avec ces titres sur une ligne chacun, suivis de tirets : En bref, Paysage et histoire, Matériaux traditionnels, Plantes locales et indigènes, Éléments remarquables, Sources. 260 mots au maximum.';
const patriKey=()=>'plantania:patri:'+(PLACE.commune||'').toLowerCase();
function patriGet(){try{return JSON.parse(localStorage.getItem(patriKey())||'null')}catch(e){return null}}
function renderPatri(){const box=$('#patriBox');if(!box)return;const k=patriRegion(),P=k&&PATRI[k],c=PLACE.commune,ai=patriGet();
  const col=(t,L_)=>`<div><h5>${t}</h5><ul class="small">${L_.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;
  box.innerHTML=(P?`<div class="card"><h4>${esc(P.n)}${c?` · ${esc(c)}`:''}</h4><p class="small">Région naturelle estimée d’après la position du terrain. Ces repères aident à composer un aménagement qui s’inscrit dans le paysage local : à confirmer sur place et auprès de la commune.</p><div class="patg">${col('Matériaux traditionnels',P.mat)}${col('Arbres du paysage',P.arb)}${col('Haies et arbustes',P.haie)}${col('Vivaces, graminées et fougères',P.viv)}${col('Traditions paysagères',P.trad)}</div></div>`:`<div class="card"><p class="small">${S.lat==null?'Placez d’abord le terrain sur la carte.':'Repères régionaux disponibles pour la Belgique uniquement. La recherche par IA ci-dessous fonctionne partout.'}</p></div>`)
   +`<div class="card lawai"><h4>Histoire paysagère de ${c?esc(c):'la commune'}</h4>${ai?lawHtml(ai):'<p class="small">L’IA cherche l’inventaire du patrimoine, les arbres et jardins remarquables, les matériaux et les plantes typiques de la commune, avec les liens vers les sources.</p>'}<div class="chips"><button type="button" id="patriGo" class="${ai?'':'pri'}"${c?'':' disabled'}>${ai?'Actualiser la recherche':'Rechercher l’histoire paysagère de la commune'}</button></div></div>`}
$('#patri').addEventListener('click',async e=>{if(!e.target.closest('#patriGo'))return;const b=$('#patriGo');if(!aiReady()){toast('La recherche par IA n’est pas activée sur ce site (serveur relais).');return}b.disabled=true;b.textContent='Recherche en cours… (30 à 60 secondes)';
  try{const k=patriRegion(),r=await askWeb(PATRI_SYS,`Commune : ${PLACE.commune}${PLACE.cp?' ('+PLACE.cp+')':''}, ${PLACE.region||'Belgique'}.${k?' Région naturelle : '+PATRI[k].n+'.':''}\nQuel est le patrimoine paysager de cette commune, et quels matériaux et plantes y sont traditionnels ou indigènes ?`,4);
    try{localStorage.setItem(patriKey(),JSON.stringify({...r,date:new Date().toLocaleDateString('fr-BE'),commune:PLACE.commune}))}catch(err){}}catch(err){toast('Recherche impossible : '+(err.message||err))}renderPatri()});
{const _at25=applyTabs;applyTabs=function(sel){_at25(sel);if(sel.includes('patri'))renderPatri()}}
{const _rpl25=renderPros;renderPros=function(){_rpl25();if(!$('#patri').classList.contains('tabhide'))renderPatri()}}
{const _vs25=v4Sections;v4Sections=function(){const o=_vs25();try{const k=AUD==='pro'&&patriRegion();if(k){const P=PATRI[k],ai=patriGet(),i=o.findIndex(s=>s.title==='BUDGET ESTIMATIF');
  const sec={title:'PATRIMOINE PAYSAGER LOCAL',intro:`${P.n}${PLACE.commune?' · '+PLACE.commune:''}. Repères pour inscrire l’aménagement dans le paysage local (à confirmer sur place).`,tables:[{head:['Thème','Éléments typiques'],rows:[['Matériaux traditionnels',P.mat.join(' ; ')],['Arbres du paysage',P.arb.join(' ; ')],['Haies et arbustes',P.haie.join(' ; ')],['Vivaces, graminées, fougères',P.viv.join(' ; ')],['Traditions paysagères',P.trad.join(' ; ')]],w:[3200,11638]}],
   bullets:ai&&ai.text?ai.text.split(/\n+/).map(s=>s.replace(/^[-•]\s*/,'').trim()).filter(Boolean).slice(0,14):[],bh:ai?`Recherche sur la commune (IA, ${ai.date||''})`:''};
  i>=0?o.splice(i,0,sec):o.push(sec)}}catch(e){}return o}}
{const _t25=toast;toast=function(m,o){const r=_t25(m,o);const box=$('#toasts');if(box)while(box.children.length>2)box.firstElementChild.remove();return r}}
/* --- particulier : moins de détails techniques affichés d’emblée --- */
const PUBFOLD25=['Contrôles agronomiques et paysagers'];
{const _fp25=foldPass;foldPass=function(){_fp25();if(AUD!=='pub')return;document.querySelectorAll('section.band .card > h4').forEach(h=>{const c=h.parentElement;if(c.dataset.pubf)return;const t=[...h.childNodes].filter(n=>!(n.classList&&n.classList.contains('foldb'))).map(n=>n.textContent).join('').trim();if(!PUBFOLD25.includes(t))return;c.dataset.pubf='1';const b=h.querySelector('.foldb'),k=foldKey(h);if(b&&!FOLD.has(k)&&!c.classList.contains('folded'))setFold(b,true,c,k,1)})}}
/* --- optimisation : ombres pré-calculées pendant un recalcul de l’ensoleillement --- */
let OBSC25=null;
function obsPre25(){/* horizon : hauteur d’obstruction maximale par demi-degré d’azimut (toutes saisons / feuillage persistant seulement) */
  const A=new Float32Array(720).fill(-90),E=new Float32Array(720).fill(-90);obsAll().forEach(o=>{const r=relObs(o),d=Math.max(r.dist,0.5),hw=d<=o.w/2?180:Math.atan(o.w/2/d)/R,ang=Math.atan(o.h/d)/R,cad=o.type==='caduc';
    if(hw>=180){for(let i=0;i<720;i++){if(ang>A[i])A[i]=ang;if(!cad&&ang>E[i])E[i]=ang}return}const a0=Math.ceil((r.brg-hw)*2),a1=Math.floor((r.brg+hw)*2);for(let k=a0;k<=a1;k++){const i=((k%720)+720)%720;if(ang>A[i])A[i]=ang;if(!cad&&ang>E[i])E[i]=ang}});return{A,E}}
blocked=function(sp,month){const H=OBSC25||obsPre25(),i=((Math.round(sp.az*2)%720)+720)%720;return sp.alt<((month>=11||month<=3)?H.E:H.A)[i]};
{const _su25=sunUpdate;sunUpdate=function(){S.samples=null;OBSC25=obsPre25();try{return _su25()}finally{OBSC25=null}}}
{const _rd25=readout;readout=function(){const k=!OBSC25;if(k)OBSC25=obsPre25();try{return _rd25()}finally{if(k)OBSC25=null}}}
window.__p25={amenInfo:a=>amenInfo(a),stepSecs:n=>stepSecs(n),patriRegion,align25,edOpenQuiet,curPhase:()=>curPhase(),wzOrder:()=>wzOrder()};

const CVRAW={
/* arbres et grands arbustes */
'Acer campestre':"Elsrijk;10;vert;Couronne ovale et régulière, peu sensible à l’oïdium;r",
'Betula pendula':"Youngii;4;vert;Port pleureur en dôme, pour les petits jardins;c|Fastigiata;15;vert;Port colonnaire étroit;c",
'Carpinus betulus':"Fastigiata;12;vert;Port en flamme, compact, pour les petits espaces;c|Frans Fontaine;10;vert;Colonnaire très étroit, garde sa forme sans taille;c",
'Sorbus aucuparia':"Sheerwater Seedling;8;blanc;Couronne étroite, fruits orange;c|Fastigiata;7;blanc;Port colonnaire, grosses grappes de fruits rouges;c",
'Acer palmatum':"Bloodgood;5;rouge;Feuillage pourpre tout l’été, rouge vif en automne|Osakazuki;5;vert;Vert l’été, écarlate en automne : l’un des plus beaux|Sango-kaku;5;vert;Jeunes rameaux rouge corail, superbes en hiver|Garnet;1.5;rouge;Dissectum : feuillage finement découpé, port en dôme;c",
'Cercis siliquastrum':"Bodnant;6;rose;Fleurs rose pourpre plus soutenues|Alba;6;blanc;Fleurs blanches",
'Cornus mas':"Golden Glory;5;jaune;Port plus dressé, floraison abondante|Jolico;4;jaune;Gros fruits comestibles (cornouilles)",
'Viburnum opulus':"Roseum;3;blanc;Boule de neige : grosses boules blanches, sans fruits;s|Compactum;1.5;blanc;Compact, fleurs et fruits rouges;c|Xanthocarpum;3;blanc;Fruits jaune doré en automne",
'Hydrangea paniculata':"Limelight;1.8;blanc;Panicules vert citron puis blanches et rosées|Vanille Fraise;1.8;blanc rose;Fleurs blanches virant au rose fraise|Bobo;0.8;blanc;Nain, couvert de fleurs, idéal en petit massif ou en pot;c|Little Lime;1;blanc;Version compacte de Limelight;c",
'Corylus avellana':"Contorta;2.5;jaune;Rameaux tortueux, décoratifs en hiver|Red Majestic;3;jaune;Feuillage pourpre et rameaux tortueux",
'Ilex aquifolium':"J.C. van Tol;5;blanc;Feuilles presque sans piquants, fructifie seul (autofertile)|Argentea Marginata;6;blanc;Feuillage bordé de crème, femelle à baies rouges|Alaska;5;blanc;Port étroit, baies abondantes;c",
'Euonymus europaeus':"Red Cascade;3;vert;Fruits rose vif très abondants, feuillage rouge en automne",
'Salvia rosmarinus':"Miss Jessopp's Upright;1.5;bleu;Port dressé, bon pour une petite haie|Arp;1.2;bleu;L’un des plus résistants au froid;r|Prostratus;0.3;bleu;Rampant, retombe des murets;c|Majorca Pink;1;rose;Fleurs roses",
'Taxus baccata':"Fastigiata;5;vert;If d’Irlande, colonnaire|Repandens;0.6;vert;Étalé, couvre-sol pour l’ombre;c|Summergold;1;vert;Feuillage doré, étalé;c",
'Buxus sempervirens':"Suffruticosa;0.5;vert;Buis nain pour les bordures (sensible à la pyrale et au dépérissement : préférez un houx crénelé);c|Rotundifolia;2;vert;Feuilles rondes, plus vigoureux",
'Ilex crenata':"Dark Green;1;blanc;Le meilleur remplaçant du buis pour les bordures;r|Glorie Gem;0.8;blanc;Très compact, petites feuilles;c|Fastigiata;1.5;blanc;Colonnaire étroit, pour rythmer un massif",
'Rosa (hybride anglais)':"Olivia Rose Austin;1.2;rose;Rose tendre, très résistant aux maladies;r|Desdemona;1.2;blanc;Blanc pêche, parfumé, résistant;r|The Poet's Wife;1.2;jaune;Jaune vif, parfum citronné;r|Munstead Wood;1;rouge;Cramoisi profond, très parfumé|Princess Anne;1.2;rose;Rose fuchsia, très florifère;r",
'Rhododendron (azalée japonaise)':"Madame van Hecke;0.8;rose;Rose et blanc, très florifère|Johanna;0.8;rouge;Rouge carmin, feuillage bronze en hiver|Palestrina;1;blanc;Blanc pur|Blue Danube;0.8;violet;Violet bleuté",
'Hamamelis × intermedia':"Arnold Promise;3;jaune;Jaune vif, parfumé, floraison en février|Jelena;3;orange;Orange cuivré, bel automne|Diane;3;rouge;Rouge rubis, feuillage flamboyant|Pallida;3;jaune;Jaune soufre, très parfumé",
'Pieris japonica':"Mountain Fire;1.5;blanc;Jeunes pousses rouge vif|Debutante;0.8;blanc;Compact, épis dressés;c|Little Heath;0.6;blanc;Feuillage panaché, nain;c",
'Syringa vulgaris':"Madame Lemoine;4;blanc;Fleurs doubles blanches, parfumées|Sensation;3.5;violet;Pourpre bordé de blanc|Charles Joly;3.5;violet;Pourpre foncé double|Katherine Havemeyer;4;rose;Lilas rosé double",
'Philadelphus coronarius':"Aureus;2;blanc;Feuillage jaune doré au printemps, fleurs parfumées",
'Weigela florida':"Bristol Ruby;2;rouge;Rouge rubis|Foliis Purpureis;1.2;rose;Feuillage pourpre, compact;c|Nana Variegata;1;rose;Feuillage panaché de crème;c|Alexandra;1.2;rose;Feuillage pourpre foncé (Wine and Roses);c",
'Deutzia gracilis':"Nikko;0.5;blanc;Nain et étalé, couvre-sol fleuri;c",
'Spiraea japonica':"Anthony Waterer;0.9;rose;Rose carmin|Goldflame;0.8;rose;Jeune feuillage cuivre et or|Little Princess;0.6;rose;Petit et dense;c|Shirobana;0.8;blanc rose;Fleurs blanches et roses sur le même pied",
'Dasiphora fruticosa':"Abbotswood;0.8;blanc;Blanc pur, très florifère|Goldfinger;1;jaune;Grandes fleurs jaune d’or|Red Ace;0.6;orange;Rouge orangé (pâlit en plein soleil);c|Pink Beauty;0.8;rose;Rose, longue floraison",
'Abelia × grandiflora':"Edward Goucher;1.5;rose;Rose lilas|Kaleidoscope;0.8;blanc;Feuillage jaune et orange, compact;c|Francis Mason;1.2;blanc rose;Feuillage panaché de jaune",
'Caryopteris × clandonensis':"Heavenly Blue;1;bleu;Bleu intense|Grand Bleu;0.9;bleu;Bleu foncé, feuillage vert sombre|Worcester Gold;0.9;bleu;Feuillage doré",
'Cotinus coggygria':"Royal Purple;3;rose;Feuillage pourpre foncé|Young Lady;2;rose;Fleurit dès le jeune âge, compact;c|Golden Spirit;3;rose;Feuillage jaune d’or, orange en automne",
'Hydrangea macrophylla':"Endless Summer;1.2;bleu rose;Refleurit sur le bois de l’année : fleurit même après un hiver rude;r|Mariesii Perfecta;1.5;bleu;Fleurs plates (lacecap), bleues en sol acide|Madame Emile Mouillère;1.5;blanc;Boules blanches, supporte bien le soleil",
'Hydrangea quercifolia':"Snow Queen;1.8;blanc;Grandes panicules, feuillage rouge en automne|Pee Wee;1;blanc;Compact;c|Snowflake;1.8;blanc;Fleurs doubles",
'Fuchsia magellanica':"Riccartonii;1.5;rouge violet;Le plus rustique, en haie libre;r|Alba;1.2;blanc;Blanc rosé|Versicolor;1;rouge;Feuillage gris rosé panaché;c",
'Choisya ternata':"Sundance;1.2;blanc;Feuillage jaune d’or, à mi-ombre (brûle au soleil);c",
'Nandina domestica':"Fire Power;0.6;blanc;Nain, feuillage rouge vif en hiver;c|Obsessed;1;blanc;Jeunes pousses rouges toute l’année",
'Sambucus nigra':"Black Lace;2.5;rose;Feuillage pourpre découpé, fleurs roses|Aurea;3;blanc;Feuillage doré",
'Ribes sanguineum':"King Edward VII;1.5;rouge;Rouge cramoisi, compact;c|Pulborough Scarlet;2.5;rouge;Rouge vif, vigoureux|White Icicle;2;blanc;Fleurs blanches",
'Daphne mezereum':"Alba;1;blanc;Fleurs blanches, fruits jaunes (toxiques)",
'Magnolia × soulangeana':"Lennei;6;rose;Pourpre rosé à l’extérieur, blanc à l’intérieur|Alba Superba;6;blanc;Blanc pur, parfumé|Rustica Rubra;6;rose;Rose rouge",
'Cornus kousa':"China Girl;5;blanc;Fleurit jeune, très florifère|Satomi;4;rose;Bractées roses;c|Milky Way;5;blanc;Floraison très abondante",
'Quercus robur':"Fastigiata;15;vert;Chêne colonnaire : 3 m de large seulement;c",
'Tilia cordata':"Greenspire;15;blanc;Couronne pyramidale régulière|Rancho;10;blanc;Compact, petites feuilles;c",
'Prunus avium':"Plena;10;blanc;Fleurs doubles, sans fruits;s",
'Parrotia persica':"Vanessa;6;rouge;Port dressé, plus étroit;c|Persian Spire;5;rouge;Colonnaire, feuillage pourpré au printemps;c",
'Pinus sylvestris':"Watereri;3;vert;Pin nain bleuté, croissance lente;c|Fastigiata;8;vert;Colonnaire étroit;c",
'Myrtus communis':"Tarentina;1;blanc;Compact à petites feuilles;c",
'Arbutus unedo':"Atlantic;2.5;blanc;Compact, fructifie jeune;c|Rubra;3;rose;Fleurs roses",
'Elaeagnus × ebbingei':"Limelight;3;blanc;Feuilles panachées de jaune au centre|Gilt Edge;2.5;blanc;Feuilles bordées de jaune d’or",
'Santolina chamaecyparissus':"Lemon Queen;0.5;jaune;Fleurs jaune citron pâle|Small-Ness;0.3;jaune;Très compact;c",
'Helichrysum italicum':"Korma;0.5;jaune;Feuillage argenté, très parfumé (odeur de curry)",
'Salvia officinalis':"Purpurascens;0.5;violet;Feuillage pourpre|Icterina;0.4;violet;Feuillage panaché de jaune;c|Berggarten;0.5;violet;Grandes feuilles rondes, fleurit peu, très rustique;r",
'Lavandula angustifolia':"Hidcote;0.4;violet;Violet foncé, compact;c|Munstead;0.4;violet;Bleu lavande, précoce;c|Rosea;0.4;rose;Rose tendre|Arctic Snow;0.4;blanc;Blanc pur",
/* vivaces */
'Geranium macrorrhizum':"Ingwersen's Variety;0.3;rose;Rose pâle, très couvrant|Bevan's Variety;0.3;rose;Magenta|Spessart;0.3;blanc;Blanc rosé",
'Echinacea purpurea':"Magnus;1;rose;Pétales horizontaux rose soutenu|White Swan;0.7;blanc;Blanc crème|Rubinstern;0.8;rose;Rouge rubis|PowWow Wild Berry;0.5;rose;Compact, fleurit dès la première année;c",
'Nepeta × faassenii':"Walker's Low;0.6;bleu;Le plus utilisé, longue floraison|Six Hills Giant;0.9;bleu;Grand et vigoureux|Kit Kat;0.3;bleu;Nain, pour les bordures;c|Snowflake;0.4;blanc;Fleurs blanches;c",
'Salvia nemorosa':"Caradonna;0.6;violet;Tiges noires, épis violets dressés|Ostfriesland;0.45;violet;Violet profond;c|Schneehügel;0.4;blanc;Blanc;c|Rosakönigin;0.5;rose;Rose",
'Achillea millefolium':"Terracotta;0.8;orange;Orange puis jaune paille|Cerise Queen;0.6;rouge;Rouge cerise|Lilac Beauty;0.6;violet;Lilas|Paprika;0.6;rouge;Rouge à cœur jaune",
'Hosta sieboldiana':"Elegans;0.7;blanc;Grandes feuilles bleutées gaufrées, résiste mieux aux limaces;r|Frances Williams;0.7;blanc;Feuilles bleues bordées de jaune",
'Astilbe × arendsii':"Fanal;0.6;rouge;Rouge foncé, feuillage bronze|Brautschleier;0.7;blanc;Blanc pur|Amethyst;0.8;violet;Lilas pourpré|Erica;0.8;rose;Rose",
'Anemone × hybrida':"Honorine Jobert;1.2;blanc;Blanc pur, classique|Königin Charlotte;0.9;rose;Rose, semi-double|Whirlwind;1.2;blanc;Blanc semi-double",
'Brunnera macrophylla':"Jack Frost;0.4;bleu;Feuilles argentées veinées de vert, éclaire l’ombre|Looking Glass;0.35;bleu;Feuilles entièrement argentées|Hadspen Cream;0.4;bleu;Feuilles bordées de crème",
'Pulmonaria officinalis':"Sissinghurst White;0.3;blanc;Fleurs blanches, feuilles tachetées|Blue Mist;0.3;bleu;Bleu pâle",
'Epimedium × versicolor':"Sulphureum;0.3;jaune;Jaune soufre, couvre-sol d’ombre sèche;r",
'Persicaria amplexicaulis':"Firetail;1.2;rouge;Rouge vif de juillet aux gelées|Alba;1;blanc;Blanc|Pink Elephant;0.5;rose;Compact;c|Orangofield;1;orange;Saumon orangé",
'Iris sibirica':"Caesar's Brother;0.9;violet;Violet foncé|Butter and Sugar;0.7;jaune blanc;Jaune et blanc|Silver Edge;0.7;bleu;Bleu bordé d’argent|Snow Queen;0.8;blanc;Blanc",
'Lythrum salicaria':"Robert;0.8;rose;Compact, rose vif;c|Blush;1;rose;Rose pâle|Zigeunerblut;1.2;rouge;Rouge pourpre",
'Alchemilla mollis':"Thriller;0.4;jaune;Plus florifère, feuillage plus net",
'Digitalis purpurea':"Alba;1.5;blanc;Blanc pur|Dalmatian Purple;0.9;rose;Fleurit dès la première année, compact;c|Pam's Choice;1.2;blanc;Blanc à gorge pourpre",
'Phlox paniculata':"David;1;blanc;Blanc parfumé, résiste à l’oïdium;r|Bright Eyes;0.8;rose;Rose pâle à œil carmin;c|Blue Paradise;1;bleu;Bleu violet|Starfire;0.8;rouge;Rouge cerise|Jeana;1.2;rose;Lilas rosé, résiste à l’oïdium, adoré des papillons;r",
'Delphinium elatum (hybrides)':"Galahad;1.8;blanc;Blanc pur (Pacific Giants)|King Arthur;1.8;violet;Violet royal à œil blanc|Black Knight;1.8;violet;Violet très foncé|Summer Skies;1.7;bleu;Bleu ciel|Magic Fountains Sky Blue;0.9;bleu;Compact, n’a pas besoin de tuteur;c",
'Campanula lactiflora':"Loddon Anna;1.2;rose;Rose lilas|Prichard's Variety;0.8;violet;Violet bleu, plus court;c|Pouffe;0.3;bleu;Nain en coussin;c",
'Veronicastrum virginicum':"Fascination;1.6;violet;Rose lilas|Album;1.5;blanc;Blanc|Lavendelturm;1.8;violet;Lavande|Erica;1.4;rose;Rose",
'Eutrochium maculatum':"Atropurpureum;2;rose;Tiges pourpres, ombelles rose foncé|Riesenschirm;2;rose;Très grandes ombelles",
'Sanguisorba officinalis':"Tanna;0.5;rouge;Compact;c|Red Thunder;1;rouge;Rouge foncé, tiges solides",
'Euphorbia characias':"Black Pearl;1;vert;Fleurs à œil noir|Silver Swan;0.8;vert;Feuillage panaché de blanc;c|Tasmanian Tiger;0.8;vert;Feuillage gris bordé de crème;c",
'Salvia yangii (Perovskia)':"Blue Spire;1.2;bleu;Le classique, bleu lavande|Little Spire;0.6;bleu;Compact, ne s’affaisse pas;c|Lacey Blue;0.5;bleu;Très compact;c",
'Ajuga reptans':"Atropurpurea;0.15;bleu;Feuillage pourpre|Burgundy Glow;0.15;bleu;Feuillage rose, crème et vert|Catlin's Giant;0.2;bleu;Grandes feuilles bronze, épis hauts",
'Clinopodium nepeta':"Blue Cloud;0.4;bleu;Nuage bleu pâle|White Cloud;0.4;blanc;Blanc|Triumphator;0.4;blanc;Très florifère",
'Oenothera lindheimeri':"Whirling Butterflies;0.8;blanc;Blanc, très léger|Siskiyou Pink;0.6;rose;Rose vif;c|Rosyjane;0.6;blanc rose;Blanc bordé de rose;c",
'Knautia macedonica':"Mars Midget;0.4;rouge;Compact, rouge rubis;c|Melton Pastels;0.7;rose;Mélange de rose, rouge et lilas",
'Centaurea montana':"Alba;0.5;blanc;Blanc|Amethyst in Snow;0.5;blanc;Blanc à cœur violet",
'Papaver orientale':"Patty's Plum;0.8;violet;Prune fumé|Beauty of Livermere;1;rouge;Rouge écarlate|Perry's White;0.8;blanc;Blanc à cœur noir|Princess Victoria Louise;0.8;rose;Rose saumon",
'Paeonia lactiflora':"Sarah Bernhardt;0.9;rose;Rose double, parfumée|Duchesse de Nemours;0.8;blanc;Blanc crème double, parfumée|Karl Rosenfield;0.8;rouge;Rouge cramoisi double|Bowl of Beauty;0.8;rose;Rose à cœur crème",
'Hemerocallis (hybrides)':"Stella de Oro;0.4;jaune;Nain, refleurit tout l’été;c|Pardon Me;0.5;rouge;Rouge, remontant;c|Frans Hals;0.7;orange;Orange et jaune|Chicago Apache;0.7;rouge;Rouge écarlate|Joan Senior;0.6;blanc;Blanc crème",
'Iris germanica (hybrides)':"Jane Phillips;0.9;bleu;Bleu clair parfumé|Immortality;0.8;blanc;Blanc, refleurit en automne|Superstition;0.9;violet;Violet presque noir",
'Coreopsis verticillata':"Moonbeam;0.5;jaune;Jaune pâle, très longue floraison|Zagreb;0.4;jaune;Jaune d’or, compact;c|Grandiflora;0.7;jaune;Grandes fleurs",
'Helenium (hybrides)':"Moerheim Beauty;1;rouge;Rouge cuivré|Sahin's Early Flowerer;1;orange;Orange et rouge, fleurit de juin à octobre|Waltraut;0.9;orange;Orange brun|Rubinzwerg;0.8;rouge;Rouge rubis, compact;c",
'Monarda didyma':"Jacob Cline;1.2;rouge;Rouge vif, résiste à l’oïdium;r|Croftway Pink;1;rose;Rose|Blaustrumpf;1;violet;Violet bleuté",
'Astrantia major':"Roma;0.6;rose;Rose, fleurit longtemps, ne se ressème pas;s|Ruby Wedding;0.6;rouge;Rouge rubis|Shaggy;0.7;blanc;Blanc à longues bractées|Claret;0.5;rouge;Bordeaux foncé",
'Geranium sanguineum':"Max Frei;0.2;rose;Magenta, compact;c|Album;0.3;blanc;Blanc|Striatum;0.15;rose;Rose pâle veiné;c",
'Geranium pratense':"Mrs Kendall Clark;0.7;bleu;Bleu gris veiné de blanc|Black Beauty;0.5;violet;Feuillage pourpre foncé",
'Geranium phaeum':"Samobor;0.6;violet;Feuilles marquées d’une tache brune|Album;0.6;blanc;Blanc",
'Centranthus ruber':"Albus;0.7;blanc;Blanc|Coccineus;0.7;rouge;Rouge soutenu",
'Verbascum chaixii':"Album;1;blanc;Blanc à cœur pourpre",
'Stachys byzantina':"Silver Carpet;0.15;rose;Ne fleurit pas : tapis argenté net;c|Big Ears;0.3;rose;Très grandes feuilles argentées",
'Linum perenne':"Album;0.5;blanc;Blanc|Saphir;0.3;bleu;Compact, bleu intense;c",
'Eryngium planum':"Blaukappe;0.6;bleu;Bleu intense;c|Blue Hobbit;0.3;bleu;Nain;c",
'Echinops ritro':"Veitch's Blue;0.9;bleu;Bleu acier, refleurit si on coupe|Platinum Blue;0.9;bleu;Bleu argenté",
'Liatris spicata':"Kobold;0.4;violet;Compact;c|Floristan Weiss;0.8;blanc;Blanc",
'Bistorta officinalis':"Superba;0.7;rose;Plus florifère",
'Thalictrum delavayi':"Hewitt's Double;1.2;violet;Fleurs doubles lilas|Album;1.4;blanc;Blanc",
'Actaea simplex':"Brunette;1.4;blanc;Feuillage pourpre presque noir|White Pearl;1.2;blanc;Blanc, feuillage vert",
'Aquilegia vulgaris':"Nora Barlow;0.7;rose;Fleurs doubles rose et vert|William Guiness;0.7;violet;Pourpre noir et blanc",
'Bergenia cordifolia':"Purpurea;0.4;rose;Feuilles pourpres en hiver|Bressingham White;0.35;blanc;Blanc",
'Tiarella cordifolia':"Brandywine;0.25;blanc;Feuilles marquées de rouge, couvre-sol rapide",
'Lamium maculatum':"White Nancy;0.2;blanc;Blanc, feuillage argenté|Beacon Silver;0.2;rose;Rose, feuillage argenté|Pink Pewter;0.2;rose;Rose pâle",
'Polygonatum × hybridum':"Striatum;0.6;blanc;Feuilles rayées de crème",
'Galanthus nivalis':"Flore Pleno;0.15;blanc;Fleurs doubles",
'Crocus tommasinianus':"Ruby Giant;0.1;violet;Pourpre rubis|Barr's Purple;0.1;violet;Violet lilas",
'Tulipa (hybrides de Darwin)':"Apeldoorn;0.6;rouge;Rouge écarlate, revient plusieurs années|Pink Impression;0.6;rose;Rose|Golden Apeldoorn;0.6;jaune;Jaune d’or|Ivory Floradale;0.6;blanc;Ivoire|Daydream;0.5;orange;Jaune virant à l’orange",
'Camassia leichtlinii':"Caerulea;0.9;bleu;Bleu|Alba;0.9;blanc;Blanc crème",
'Muscari armeniacum':"Valerie Finnis;0.15;bleu;Bleu pâle|Blue Spike;0.15;bleu;Fleurs doubles",
'Leucanthemum × superbum':"Becky;1;blanc;Grandes fleurs, tiges solides|Silberprinzesschen;0.4;blanc;Compact;c|Wirral Supreme;0.8;blanc;Fleurs doubles",
'Thymus serpyllum':"Snowdrift;0.1;blanc;Blanc|Coccineus;0.1;rouge;Rouge pourpre",
'Armeria maritima':"Splendens;0.2;rose;Rose vif|Alba;0.2;blanc;Blanc|Düsseldorfer Stolz;0.2;rouge;Rouge carmin",
'Euphorbia epithymoides':"Bonfire;0.4;jaune;Feuillage pourpre, rouge en automne",
'Ligularia dentata':"Desdemona;1;orange;Revers des feuilles pourpre|Othello;1;orange;Feuillage pourpre|Britt Marie Crawford;0.8;orange;Feuillage presque noir",
'Erica carnea':"Springwood White;0.2;blanc;Blanc|Myretoun Ruby;0.2;rouge;Rouge rubis|December Red;0.2;rose;Rose foncé, très précoce",
'Calluna vulgaris':"Dark Beauty;0.3;rouge;Rouge cerise|Kinlochruel;0.3;blanc;Blanc double|Firefly;0.4;violet;Feuillage orange en hiver",
'Kniphofia uvaria (hybrides)':"Royal Standard;1;rouge jaune;Rouge et jaune|Percy's Pride;1;jaune;Jaune vert|Little Maid;0.6;blanc;Crème, compact;c|Alcazar;1;orange;Orange",
'Anthemis tinctoria':"E.C. Buxton;0.6;jaune;Jaune citron pâle|Sauce Hollandaise;0.6;blanc;Crème",
'Eryngium bourgatii':"Picos Blue;0.5;bleu;Bleu intense",
'Vinca minor':"Gertrude Jekyll;0.15;blanc;Blanc|Atropurpurea;0.15;violet;Pourpre|Illumination;0.15;bleu;Feuillage doré",
'Hedera helix':"Goldchild;0.2;vert;Feuilles bordées de jaune|Glacier;0.2;vert;Feuilles gris argent",
'Melissa officinalis':"Aurea;0.6;blanc;Feuillage panaché de jaune",
'Origanum vulgare':"Herrenhausen;0.5;rose;Rose foncé, très mellifère|Aureum;0.3;rose;Feuillage doré;c",
'Allium schoenoprasum':"Forescate;0.4;rose;Fleurs rose vif",
'Thymus vulgaris':"Compactus;0.2;rose;Compact;c|Silver Posie;0.25;rose;Feuillage panaché d’argent",
/* graminées */
'Stipa tenuissima':"Pony Tails;0.5;blond;Plus dense",
'Pennisetum alopecuroides':"Hameln;0.6;blond;Compact, fleurit tôt;c|Little Bunny;0.3;blond;Nain;c|Moudry;0.7;rouge;Épis noir pourpre|Cassian;0.7;blond;Épis crème, feuillage orange en automne",
'Molinia caerulea':"Moorhexe;0.7;blond;Port très dressé|Edith Dudszus;0.9;blond;Épis foncés|Heidebraut;1;blond;Feuillage doré en automne",
'Hakonechloa macra':"Aureola;0.35;vert;Feuillage rayé de jaune|All Gold;0.35;vert;Feuillage jaune d’or|Nicolas;0.3;vert;Rouge orangé en automne",
'Luzula sylvatica':"Marginata;0.4;blond;Feuilles bordées de crème|Aurea;0.3;blond;Feuillage doré en hiver",
'Festuca glauca':"Elijah Blue;0.3;blond;Bleu argenté, tient bien|Intense Blue;0.25;blond;Bleu soutenu|Golden Toupee;0.2;blond;Feuillage jaune",
'Miscanthus sinensis':"Gracillimus;1.6;blond;Feuillage très fin, élégant|Morning Light;1.4;blond;Feuillage liseré de blanc|Kleine Fontäne;1.3;blond rose;Fleurit dès juillet|Ferner Osten;1.4;rouge;Épis rouge cuivré|Adagio;1.2;blond;Compact;c|Zebrinus;1.8;blond;Feuilles barrées de jaune",
'Sporobolus heterolepis':"Tara;0.6;blond;Compact et dressé",
'Deschampsia cespitosa':"Goldtau;0.6;blond;Épis dorés;c|Bronzeschleier;0.9;blond;Voile bronze",
'Panicum virgatum':"Heavy Metal;1.2;blond;Feuillage bleu acier, très dressé|Shenandoah;1;rouge;Feuillage rouge dès l’été|Northwind;1.5;blond;Colonnaire, feuillage bleu-vert|Rehbraun;1.2;blond;Teintes brun-rouge en automne",
'Pennisetum orientale':"Karley Rose;0.8;rose;Épis rose fumé, longue floraison|Tall Tails;1.2;blond;Épis longs, crème",
'Chasmanthium latifolium':"River Mist;0.8;blond;Feuillage panaché de blanc",
'Liriope muscari':"Big Blue;0.35;violet;Violet, couvre-sol|Monroe White;0.35;blanc;Blanc|Variegata;0.3;violet;Feuilles bordées de jaune",
'Helictotrichon sempervirens':"Saphirsprudel;0.6;blond;Bleu intense, résiste à la rouille;r",
'Stipa gigantea':"Gold Fontaene;2;blond;Épis dorés plus abondants",
/* fougères */
'Dryopteris filix-mas':"Linearis Polydactyla;0.8;;Frondes finement découpées et ramifiées|Barnesii;1;;Port dressé et étroit;c|Crispa Cristata;0.6;;Frondes ondulées et crêtées;c",
'Athyrium filix-femina':"Lady in Red;0.8;;Tiges rouge vif|Frizelliae;0.3;;Frondes en chapelets de perles, nain;c|Victoriae;0.8;;Frondes croisées en treillis",
'Polystichum setiferum':"Plumosum Densum;0.5;;Frondes très divisées, plumeuses;c|Herrenhausen;0.6;;Frondes étalées en rosette",
'Asplenium scolopendrium':"Crispum;0.4;;Frondes ondulées|Cristatum;0.3;;Extrémités crêtées;c",
'Osmunda regalis':"Purpurascens;1.2;;Jeunes frondes pourpres",
'Dryopteris erythrosora':"Brilliance;0.5;;Jeunes frondes orange cuivré plus vif",
/* annuelles */
'Cosmos bipinnatus':"Purity;1;blanc;Blanc pur|Sonata;0.6;rose;Compact, mélange rose et blanc;c|Double Click;1;rose;Fleurs doubles",
'Tropaeolum majus':"Alaska;0.3;orange;Feuillage marbré de crème|Empress of India;0.3;rouge;Rouge foncé, feuillage bleuté",
'Calendula officinalis':"Indian Prince;0.6;orange;Orange foncé à revers rouge|Snow Princess;0.5;blanc;Crème",
'Nigella damascena':"Miss Jekyll;0.5;bleu;Bleu ciel|Persian Jewels;0.4;bleu blanc;Mélange bleu, rose et blanc",
'Zinnia elegans':"Queen Lime;0.8;jaune;Vert citron|Benary's Giant Scarlet;1;rouge;Rouge, grandes fleurs pour la coupe",
'Nicotiana sylvestris':"Only the Lonely;1.5;blanc;Blanc, parfumé le soir",
'Verbena bonariensis':"Lollipop;0.6;violet;Compact;c",
'Papaver rhoeas':"Shirley;0.6;rose rouge blanc;Mélange de coloris tendres|Angels' Choir;0.6;rose blanc;Doubles, pastel",
'Lobelia erinus':"Crystal Palace;0.15;bleu;Bleu foncé, feuillage bronze",
'Salvia farinacea':"Victoria;0.5;bleu;Bleu violet",
'Pelargonium peltatum':"Ville de Paris;0.3;rose;Cascade très florifère"
};

/* ================= v26 : cultivars ================= */
const CVDB={};Object.entries(CVRAW).forEach(([l,s])=>{CVDB[l]=s.split('|').map(x=>{const [n,h,c,note,fl]=x.split(';');return{n,h:parseFloat(h),c:(c||'').split(' ').filter(Boolean),note:note||'',r:/r/.test(fl||''),s:/s/.test(fl||''),cp:/c/.test(fl||'')}})});
S.cvSel=S.cvSel||{};
const cvBaseN=p=>p.n.replace(/\s*\(.*\)$/,'');
const cvBaseL=p=>p.l.replace(/\s*\((hybrides?|hybrides de [^)]*|hybride [^)]*|groupe [^)]*|Perovskia|azalée japonaise|Million Bells)\)$/,'');
const cvList=p=>p&&!/\s'[^']+'/.test(p.l)&&!/\s'[^']+'/.test(p.n)?CVDB[p.l]||null:null;
function cvAuto(p,x,r){const L=cvList(p);if(!L)return null;if(r&&['nat','eco'].includes(r.key))return null;const A=r&&r.A||15,cs=r&&r.cset,inSet=k=>cs&&(cs.has?cs.has(k):Array.isArray(cs)&&cs.includes(k)),hMax=Math.max(0.5,Math.sqrt(A)/2);let best=null,bs=-1e9;
  L.forEach((c,i)=>{let s=-i*0.3;const cc=c.c.filter(k=>k!=='vert'&&k!=='blond');if(x&&x.col&&cc.length){s+=cc.includes(x.col)?4:-2}else if(cs&&cc.length){s+=cc.some(inSet)?2:-1.5}
    if(A<8&&c.h<p.h*0.85)s+=1.5;if(A>=30&&c.cp)s-=0.8;if(p.t!=='arbre'&&c.h>hMax*1.3&&c.h>p.h*0.9)s-=1.5;if(c.r)s+=1;if(c.s)s+=0.3;if(s>bs){bs=s;best=c}});return best}
function cvApply(p,c){if(!c)return p;const q={...p,n:`${cvBaseN(p)} '${c.n}'`,h:c.h||p.h,cv:c.n,cvNote:c.note,cvL:`${cvBaseL(p)} '${c.n}'`,base:p};if(c.c.length)q.c=c.c;return q}
function cvChoice(p,x,r){const L=cvList(p);if(!L)return null;const u=S.cvSel[p.l];if(u==='_')return null;if(u){const c=L.find(c=>c.n===u);if(c)return c}return cvAuto(p,x,r)}
{const _co26=compose;compose=function(...a){const r=_co26(...a);try{r.rows=r.rows.map(x=>{const c=cvChoice(x.p,x,r);return c?{...x,p:cvApply(x.p,c)}:x})}catch(e){console.warn('cultivars',e)}return r}}
{const _rc26=renderCompo;renderCompo=function(){_rc26();const r=S.lastCompo,tb=$('#compo tbody');if(!r||!tb)return;const trs=tb.querySelectorAll('tr');
  r.rows.forEach((x,i)=>{const base=x.p.base||x.p,L=cvList(base),tr=trs[i];if(!L||!tr)return;const cell=tr.querySelector('.pcell > div:last-child');if(!cell)return;const li=cell.querySelector('i.src');if(li&&x.p.cvL)li.textContent=x.p.cvL;const u=S.cvSel[base.l]||'',auto=cvAuto(base,x,r);
    cell.insertAdjacentHTML('beforeend',`<div class="cvrow"><label class="small">Cultivar <select class="cvsel" data-cvl="${esc(base.l)}"><option value=""${u?'':' selected'}>Conseillé${auto?` : ${esc(auto.n)}`:' : espèce type'}</option>${L.map(c=>`<option value="${esc(c.n)}"${u===c.n?' selected':''}>${esc(c.n)} · ${nf(c.h,c.h<1?2:1)} m${c.r?' · résistant':''}</option>`).join('')}<option value="_"${u==='_'?' selected':''}>Espèce type (sans cultivar)</option></select></label>${x.p.cvNote?`<span class="small cvnote">${esc(x.p.cvNote)}</span>`:''}</div>`)})}}
$('#compo').addEventListener('change',e=>{const s=e.target.closest('.cvsel');if(!s)return;pushUndo();if(s.value)S.cvSel[s.dataset.cvl]=s.value;else delete S.cvSel[s.dataset.cvl];renderCompo();try{if(typeof renderV4==='function')renderV4()}catch(err){}saveNow(true)});
{const _op26=openPlant;openPlant=async function(l){const r=await _op26(l);try{const p=PL.find(x=>x.l===l),L=cvList(p),tx=$('#plantBody .pdtx');if(L&&tx)tx.insertAdjacentHTML('beforeend',`<h4 class="cvh">Cultivars conseillés</h4><table class="kv cvt">${L.map(c=>`<tr><th>${esc(cvBaseN(p))} '${esc(c.n)}'</th><td>${nf(c.h,c.h<1?2:1)} m${c.c.length?' · '+c.c.map(k=>COL[k]?COL[k][0].toLowerCase():k).join(', '):''}${c.r?' · <b>résistant</b>':''}<br><span class="small">${esc(c.note)}</span></td></tr>`).join('')}</table><p class="small">Dans un massif, le cultivar le mieux adapté (place, couleurs, résistance) est choisi automatiquement ; vous pouvez le changer dans la liste des plantes. Pour une haie indigène ou un jardin naturel, l’espèce type est préférée.</p>`)}catch(e){}return r}}
{const _cr26=collectReport;collectReport=async function(){const R=await _cr26();try{(R.palettes||[]).forEach(pal=>pal.items.forEach(it=>{if(it.p&&it.p.cvL)it.p={...it.p,l:it.p.cvL}}));if(R.legend&&S.lastLayout)R.legend.forEach((g,i)=>{const x=S.lastLayout.rows[i];if(x&&x.p&&x.p.cv)g.n=x.p.n})}catch(e){}return R}}
{const _ser26=serialize;serialize=function(){const d=_ser26();d.set.cvSel=S.cvSel;return d}}
{const _rs26=restoreSettings;restoreSettings=function(t){_rs26(t);S.cvSel=t&&t.cvSel&&typeof t.cvSel==='object'?{...t.cvSel}:{}}}
window.__p26={cvList:l=>cvList(PL.find(x=>x.l===l)),n:()=>Object.keys(CVDB).length,nc:()=>Object.values(CVDB).reduce((s,L)=>s+L.length,0),missing:()=>Object.keys(CVDB).filter(l=>!PL.some(p=>p.l===l))};

/* ================= v26 : présentation du site à l’ouverture ================= */
const WEL={
 pub:{lead:'Concevez un jardin vraiment adapté à votre terrain. Plantania calcule au mètre près le climat, le sol, le soleil et les ombres de votre parcelle à partir des données publiques, puis vous propose les plantes et les aménagements qui s’y plairont, avec les quantités, l’entretien et le budget.',
  steps:[['Mes envies','Décrivez votre projet par écrit, à la voix ou avec une photo, ou répondez à quelques questions : ambiance, temps d’entretien, enfants, budget.'],['Mon terrain','Cherchez votre adresse, dessinez ce qui existe (maison, arbres, haies, clôtures), puis votre projet. L’ombre portée est calculée heure par heure.'],['Mes résultats','Les plantes qui conviennent à votre sol et à votre exposition, le plan de plantation, les quantités et le calendrier d’entretien mois par mois.'],['Mon projet en main','Rapport PDF ou Word, liste d’achats, budget « je fais moi-même » ou « par un professionnel », primes et professionnels près de chez vous.']],
  can:[['🌸','Massifs fleuris','Vivaces, graminées, fougères, arbustes et cultivars, en fleurs toute l’année'],['🌳','Haies et arbres','Haies indigènes (avec primes), fruitiers, distances légales'],['🥕','Potager et verger','Plan des planches, rotations, variétés'],['🌾','Pelouse ou prairie','Le bon mélange selon l’usage et l’ombre'],['💧','Mare et jardin de pluie','Profils, volumes, plantes aquatiques'],['🌲','Micro-forêt et fraîcheur','Essences locales, îlot d’ombre'],['🧱','Terrasse, allée, piscine','Matériaux, plan de pose, budget, règles de permis'],['🪓','Démolition et préparation','Abattage, défrichage, évacuation des déchets'],['⛰️','Talus et pentes','Plantes qui tiennent la terre'],['🪴','Balcons et jardinières','Plantes en pot selon l’exposition'],['🚿','Arrosage','Goutte-à-goutte dimensionné'],['📷','Identifier par photo','Plantes, maladies et sol']],
  know:['Gratuit et sans compte : votre projet reste enregistré dans ce navigateur.','Les prix, quantités et règles sont des estimations : faites-les confirmer avant de commander ou de construire.']},
 pro:{lead:'Un outil de pré-étude pour paysagistes, jardiniers et entrepreneurs : diagnostic du site, conception végétale et fonctionnelle, métrés, budget et rapport client, dans une seule session et sur la même carte.',
  steps:[['Mon projet','Les envies et contraintes du client : ambiance, entretien, usages, budget. Description libre analysée, idées par photos.'],['Mon terrain et mon projet','Parcelle cadastrale, import d’un plan (géomètre, architecte), relevé de l’existant (bâtiments, arbres, haies avec leur largeur, clôtures, massifs), puis conception : végétal, fonctionnel et démolition.'],['Résultats','Palettes avec cultivars, plans de plantation, plans de pose des terrasses, contrôles agronomiques, distances légales, cohérence entre les aménagements.'],['Je passe à l’action','Rapport client PDF ou Word avec page de garde, budget détaillé avec vos taux horaires, liste d’achats Excel, primes, règles communales.']],
  can:[['🛰️','Diagnostic de site','Climat sur 30 ans, cartes des sols régionales sous chaque élément, ensoleillement et ombres'],['🗺️','Relevé et plans','Cadastre, plan importé, alignement et cotes en direct'],['🌿','Conception végétale','Massifs, haies, verger, potager, mare, micro-forêt, talus'],['🧱','Aménagement fonctionnel','Terrasses (calepinages), allées, piscines, clôtures'],['🪓','Démolition','Abattage, démolition, évacuation, règles d’abattage'],['🏛️','Patrimoine local','Matériaux, plantes indigènes et traditions de la région'],['⚖️','Règles et permis','Distances légales, dispenses de permis, règles communales par IA'],['💶','Budget et métrés','Taux et prix modifiables, fournitures, heures, location'],['📄','Exports','PDF, Word, Excel, calendrier d’entretien (.ics)']],
  know:['Tous les onglets restent accessibles en mode libre (Menu).','Les estimations sont indicatives : à valider par une visite et vos propres prix.']}};
function welHtml(a){const W=WEL[a];return `<div class="welhead"><img src="data:image/png;base64,${ICON}" alt="" class="wellogo"><div><h2>Bienvenue sur Plantania</h2><div class="welsw" role="group" aria-label="Je suis"><button type="button" data-wa="pub" aria-pressed="${a==='pub'}">Je suis un particulier</button><button type="button" data-wa="pro" aria-pressed="${a==='pro'}">Je suis un professionnel</button></div></div><button type="button" class="welx" data-wx="1" aria-label="Fermer">×</button></div>
  <p class="wellead">${esc(W.lead)}</p>
  <h3>Comment ça marche</h3><ol class="welsteps">${W.steps.map(([t,d],i)=>`<li><b><span>${i+1}</span>${esc(t)}</b><p>${esc(d)}</p></li>`).join('')}</ol>
  <h3>Ce que vous pouvez réaliser</h3><div class="welcan">${W.can.map(([i,t,d])=>`<div><span class="wi" aria-hidden="true">${i}</span><b>${esc(t)}</b><small>${esc(d)}</small></div>`).join('')}</div>
  <ul class="welknow">${W.know.map(k=>`<li>${esc(k)}</li>`).join('')}</ul>
  <div class="welfoot"><label class="chk"><input type="checkbox" id="welNo"${localStorage.getItem('plantania:welcome')==='done'?' checked':''}> Ne plus afficher à l’ouverture</label><span class="chips"><button type="button" data-wt="1">Visite guidée de l’écran</button><button type="button" class="pri" data-wgo="${a}">Commencer${a==='pro'?' (version professionnelle)':''}</button></span></div>`}
let WELA=AUD==='pro'?'pro':'pub';
function welOpen(){let d=$('#welcome');if(!d){document.body.insertAdjacentHTML('beforeend','<dialog id="welcome" class="weldlg" aria-label="Présentation de Plantania"><div id="welBody"></div></dialog>');d=$('#welcome');
    d.addEventListener('click',e=>{const sw=e.target.closest('[data-wa]');if(sw){WELA=sw.dataset.wa;$('#welBody').innerHTML=welHtml(WELA);return}
      if(e.target.closest('[data-wx]')){welClose(false);return}if(e.target.closest('[data-wt]')){welClose(false);setTimeout(()=>tutoGo(0),300);return}
      const g=e.target.closest('[data-wgo]');if(g){const a=g.dataset.wgo;if(a!==AUD)setAud(a);welClose(true)}});
    d.addEventListener('change',e=>{if(e.target.id==='welNo')try{e.target.checked?localStorage.setItem('plantania:welcome','done'):localStorage.removeItem('plantania:welcome')}catch(err){}});
    d.addEventListener('cancel',()=>welClose(false))}
  WELA=AUD==='pro'?'pro':'pub';$('#welBody').innerHTML=welHtml(WELA);if(LANG!=='fr')try{setLang(LANG)}catch(e){}if(d.showModal&&!d.open)d.showModal();else d.setAttribute('open','')}
function welClose(go){const d=$('#welcome');if(d){if(d.close&&d.open)d.close();d.removeAttribute('open')}let t=null;try{t=localStorage.getItem('plantania:tuto')}catch(e){}if(go&&!t)setTimeout(()=>tutoGo(0),600)}
{const ml=$('#menuList');if(ml)ml.insertAdjacentHTML('afterbegin','<button type="button" id="mWelcome">Présentation du site</button>');const b=$('#mWelcome');if(b)b.addEventListener('click',()=>{$('#menuList').hidden=true;$('#menuBtn').setAttribute('aria-expanded','false');welOpen()})}
window.__p26w={welOpen,welClose};

/* ================= v27 : planter des arbres ================= */
[P("Érable plane","Acer platanoides","arbre",-35,"sm","df","sla",[5,8],20,[4],0,"jaune","vert automne","arrondi","ang fr",{note:"Très robuste ; ombre dense, peu de plantes poussent dessous."}),
 P("Érable sycomore","Acer pseudoplatanus","arbre",-30,"sm","f","sla",[5,8],25,[4,5],0,"","vert","arrondi","nat",{note:"Grand arbre pour grands terrains ; se ressème facilement."}),
 P("Érable rouge","Acer rubrum","arbre",-35,"sm","fh","la",[4.5,7],15,[3],0,"rouge","automne","arrondi","ang",{note:"Couleurs d’automne spectaculaires ; préfère un sol non calcaire."}),
 P("Érable à écorce de papier","Acer griseum","arbre",-29,"sm","f","la",[5.5,7.5],8,[],0,"","automne","arrondi","ang jap",{note:"Écorce cannelle qui s’exfolie, belle toute l’année."}),
 P("Copalme d’Amérique","Liquidambar styraciflua","arbre",-25,"s","fh","la",[5,7],15,[],0,"","automne","erige","ang",{note:"Automne du jaune au pourpre ; éviter les sols calcaires."}),
 P("Févier d’Amérique","Gleditsia triacanthos","arbre",-30,"s","df","sla",[6,8],12,[6],0,"","vert automne","etale","ang med",{note:"Feuillage léger : ombre filtrée, la pelouse pousse dessous. Choisir un cultivar sans épines."}),
 P("Arbre aux quarante écus","Ginkgo biloba","arbre",-30,"s","f","sla",[5,8],15,[],0,"","automne","erige","ang jap fr",{note:"Jaune d’or en automne. Choisir un sujet mâle : les fruits des femelles sentent mauvais."}),
 P("Tulipier de Virginie","Liriodendron tulipifera","arbre",-30,"s","f","la",[5.5,7],25,[6],0,"jaune","automne","erige","ang",{note:"Fleurs en forme de tulipe ; grand arbre, prévoir beaucoup de place."}),
 P("Hêtre commun","Fagus sylvatica","arbre",-30,"smo","f","sla",[5,8],25,[],0,"","vert automne","arrondi","nat eco",{note:"Craint les sols détrempés et tassés ; garde ses feuilles sèches en hiver."}),
 P("Chêne des marais","Quercus palustris","arbre",-30,"s","fh","la",[4.5,7],20,[],0,"","automne","erige","ang",{note:"Pousse plus vite que les chênes indigènes ; rouge en automne."}),
 P("Chêne sessile","Quercus petraea","arbre",-30,"s","df","sla",[4.5,7.5],25,[],0,"","vert","arrondi","nat eco",{note:"Mieux adapté aux sols secs que le chêne pédonculé ; très riche pour la biodiversité."}),
 P("Noyer commun","Juglans regia","arbre",-25,"s","f","la",[6,8],20,[],0,"","vert","arrondi","fr",{note:"Noix en automne. Ses feuilles freinent les autres plantes : rien de fragile à ses pieds."}),
 P("Châtaignier","Castanea sativa","arbre",-25,"s","f","sa",[4.5,6.5],25,[6,7],0,"blanc","vert automne","arrondi","nat",{note:"Sol acide sans calcaire indispensable. Châtaignes en octobre."}),
 P("Saule blanc","Salix alba","arbre",-35,"s","fh","sla",[5.5,8],20,[4],0,"","gris","erige","nat eco",{note:"Racines qui cherchent l’eau : loin des maisons et des canalisations. Peut être conduit en têtard."}),
 P("Cerisier à grappes","Prunus padus","arbre",-35,"sm","fh","la",[5,8],12,[4,5],0,"blanc","vert","erige","nat eco",{note:"Grappes blanches parfumées, fruits pour les oiseaux."}),
 P("Alisier blanc","Sorbus aria","arbre",-30,"s","df","sla",[6,8.5],12,[5],0,"blanc","gris","arrondi","nat eco",{note:"Revers des feuilles argenté ; très bien sur sol calcaire et sec."}),
 P("Savonnier","Koelreuteria paniculata","arbre",-25,"s","d","sla",[6,8],8,[7,8],0,"jaune","automne","etale","med ang",{note:"Fleurs jaunes en été puis fruits en lanternes ; supporte la sécheresse."}),
 P("Arbre à soie","Albizia julibrissin","arbre",-15,"s","df","sl",[6,8],6,[7,8],0,"rose","vert","etale","med",{note:"Rustique jusqu’à −15 °C : place abritée et ensoleillée."}),
 P("Poirier d’ornement","Pyrus calleryana","arbre",-29,"s","df","sla",[5.5,8],12,[4],0,"blanc","automne","erige","ang fr",{note:"Très résistant en ville, beau en automne."}),
 P("Arbre aux mouchoirs","Davidia involucrata","arbre",-23,"sm","f","la",[5.5,7],12,[5],0,"blanc","vert","arrondi","ang",{note:"Grandes bractées blanches en mai ; fleurit après 8 à 10 ans."}),
 P("Catalpa","Catalpa bignonioides","arbre",-25,"s","f","la",[6,8],12,[6,7],0,"blanc","vert","etale","ang",{note:"Grandes feuilles et fleurs blanches en été ; débourre tard."}),
 P("Séquoia de Chine","Metasequoia glyptostroboides","arbre",-30,"s","fh","la",[5,7.5],30,[],0,"","automne","erige","ang jap",{note:"Conifère qui perd ses aiguilles, roux en automne ; pour grands terrains frais."}),
 P("Zelkova du Japon","Zelkova serrata","arbre",-30,"s","f","sla",[6,8],15,[],0,"","automne","etale","ang fr jap",{note:"Résiste à la maladie de l’orme ; supporte la ville."}),
 P("Styrax du Japon","Styrax japonicus","arbre",-23,"sm","f","la",[5,6.5],7,[6],0,"blanc","vert automne","etale","jap",{note:"Clochettes blanches en juin ; sol sans calcaire."}),
 P("Arbre aux sept fils","Heptacodium miconioides","arbre",-25,"s","f","sla",[5.5,8],5,[8,9],0,"blanc","vert","erige","ang",{note:"Fleurit tard, parfumé, adoré des abeilles."}),
 P("Cytise","Laburnum × watereri","arbre",-25,"s","f","sla",[6,8],6,[5],0,"jaune","vert","erige","ang",{note:"Toutes les parties sont très toxiques : à éviter avec de jeunes enfants."}),
 P("Prunier myrobolan","Prunus cerasifera","arbre",-30,"s","df","sla",[6,8],7,[3,4],0,"blanc","vert","arrondi","nat ang",{note:"Floraison très précoce, utile aux pollinisateurs."}),
 P("Bouleau de l’Himalaya","Betula utilis","arbre",-30,"sm","f","sla",[5,7.5],12,[],0,"","vert automne","erige","ang jap",{note:"Écorce blanc pur, superbe en hiver ; ombre légère."})
].forEach(p=>{if(!PL.some(x=>x.l===p.l))PL.push(p)});
Object.entries({'Fagus sylvatica':"Dawyck;15;;Hêtre colonnaire, 3 m de large;c|Purpurea;25;;Hêtre pourpre|Purpurea Pendula;4;;Pourpre pleureur, pour petit jardin;c",
 'Acer platanoides':"Columnare;12;jaune;Colonnaire;c|Crimson King;15;jaune;Feuillage pourpre foncé|Globosum;5;jaune;Tête en boule;c",
 'Acer rubrum':"October Glory;12;rouge;Rouge vif en automne|Red Sunset;12;rouge;Écarlate dès septembre",
 'Liquidambar styraciflua':"Worplesdon;12;;Automne pourpre et orange|Slender Silhouette;12;;Colonnaire très étroit;c",
 'Ginkgo biloba':"Fastigiata;12;;Colonnaire, sujet mâle;c|Mariken;1.5;;Nain en boule;c",
 'Gleditsia triacanthos':"Sunburst;10;;Feuillage jaune doré, sans épines|Skyline;12;;Pyramidal, sans épines",
 'Pyrus calleryana':"Chanticleer;12;blanc;Pyramidal étroit, très florifère;c",
 'Prunus padus':"Watereri;10;blanc;Très longues grappes parfumées",
 'Catalpa bignonioides':"Nana;4;;Boule sans fleurs;c|Aurea;8;blanc;Feuillage jaune",
 'Quercus palustris':"Green Pillar;15;;Colonnaire;c",
 'Prunus cerasifera':"Nigra;7;rose;Feuillage pourpre, fleurs roses",
 'Laburnum × watereri':"Vossii;6;jaune;Très longues grappes",
 'Betula utilis':"Doorenbos;12;;Écorce blanc pur",
 'Tilia cordata':"Greenspire;15;blanc;Couronne pyramidale régulière|Rancho;10;blanc;Compact, petites feuilles;c"}).forEach(([l,s])=>{CVDB[l]=s.split('|').map(x=>{const [n,h,c,note,fl]=x.split(';');return{n,h:parseFloat(h),c:(c||'').split(' ').filter(Boolean),note:note||'',r:/r/.test(fl||''),s:/s/.test(fl||''),cp:/c/.test(fl||'')}})});
/* largeur adulte de la couronne (m) */
const TREEW={'Acer campestre':8,'Amelanchier lamarckii':5,'Betula pendula':7,'Carpinus betulus':10,'Sorbus aucuparia':5,"Malus 'Evereste'":4,'Alnus glutinosa':8,'Acer palmatum':5,'Cercis siliquastrum':6,"Prunus serrulata 'Kanzan'":7,"Prunus × subhirtella 'Autumnalis'":6,'Magnolia × soulangeana':6,'Cornus kousa':5,'Quercus robur':20,'Tilia cordata':12,'Prunus avium':10,'Sorbus torminalis':9,'Malus sylvestris':6,'Parrotia persica':7,'Pinus sylvestris':8,'Olea europaea':4,"Cupressus sempervirens 'Totem'":1.5,
 'Acer platanoides':15,'Acer pseudoplatanus':18,'Acer rubrum':9,'Acer griseum':6,'Liquidambar styraciflua':9,'Gleditsia triacanthos':9,'Ginkgo biloba':9,'Liriodendron tulipifera':12,'Fagus sylvatica':18,'Quercus palustris':12,'Quercus petraea':18,'Juglans regia':15,'Castanea sativa':15,'Salix alba':14,'Prunus padus':8,'Sorbus aria':8,'Koelreuteria paniculata':7,'Albizia julibrissin':7,'Pyrus calleryana':6,'Davidia involucrata':9,'Catalpa bignonioides':10,'Metasequoia glyptostroboides':8,'Zelkova serrata':12,'Styrax japonicus':6,'Heptacodium miconioides':4,'Laburnum × watereri':4,'Prunus cerasifera':6,'Betula utilis':6};
const RAC27=new Set(['Salix alba','Quercus robur','Quercus petraea','Quercus palustris','Acer pseudoplatanus']);
const TROLE={auto:'Conseillez-moi',ombre:'De l’ombre en été',fleurs:'Des fleurs',automne:'Des couleurs d’automne',biodiv:'La biodiversité (essence indigène)',petit:'Un petit arbre pour un petit jardin',persist:'Un feuillage persistant',fruits:'Des fruits à cueillir'};
const TSIZE={baliveau:{l:'Baliveau (1,25 à 1,50 m, jeune plant)',pl:[15,45],sup:[8,15],h:0.6,m:[0,0]},tige8:{l:'Tige 8/10 (tronc de 8 à 10 cm de tour)',pl:[60,150],sup:[35,70],h:1.5,m:[0,0]},tige12:{l:'Tige 12/14',pl:[120,320],sup:[45,90],h:2.5,m:[0,0]},gros:{l:'Gros sujet 20/25 (effet immédiat)',pl:[450,1400],sup:[90,180],h:5,m:[150,300]}};
S.trees=S.trees||[];LISTS.push('trees');EDIT_K.push(['trees',0]);ESOIL_K.push(['trees','Arbre']);
{const i=TOOLS.findIndex(t=>t[0]==='fruit');TOOLS.splice(i<0?TOOLS.length:i,0,['tree','Arbre à planter (point)','pt'])}
TC.tree='#1b5e20';SHORT.tree='Arbre';HINT.tree='Arbre : cliquez où le planter. L’essence est choisie selon le sol, la place et vos envies ; vous pouvez la changer dans « Éléments sur la carte » ou l’onglet « Arbres ».';DRAWTXT.tree='Cliquez où planter l’arbre';TOOLWANT.tree='arbre';
LEGK.tree=()=>S.trees.length>0;
WANTS.push(['arbre','Planter un ou plusieurs arbres','Ombre, fleurs, automne, biodiversité : l’essence adaptée à la place','tree']);
{const o=ENVQ[0].o,i=o.findIndex(x=>x[0]==='fruit');o.splice(i<0?o.length:i,0,['arbre','Planter un ou plusieurs arbres'])}
ENVKW.want.arbre=['arbre','arbres','ombrage','ombre','tilleul','chêne','érable','bouleau','hêtre','boom','bomen','tree'];
ENVF.push({w:['arbre'],k:'f_tree',q:'Vos arbres, surtout pour… ?',o:()=>Object.entries(TROLE),apply:()=>{itemsChanged(false);renderTrees()}});
rebuildToolLists();
const tName=t=>t.name||`Arbre ${S.trees.indexOf(t)+1}`;
const tRole=t=>t.role&&t.role!=='auto'?t.role:(S.env&&S.env.f_tree)||'auto';
function tEnv(t){const p=t.pts[0],bld=S.shapes.filter(s=>s.kind==='obsPoly'&&(!s.nat||s.nat==='bat')).map(s=>s.pts),dB=bld.length?Math.min(...bld.map(B=>distPtPoly(p,B))):99;
  const D=propDomain();let dP=null;if(D){dP=1e9;D.forEach((q,i)=>{dP=Math.min(dP,distPtPoly(p,[q,D[(i+1)%D.length]]))})}
  let dT=99,tn='';S.obs.forEach(o=>{const d=llDist(p,[o.lat,o.lng])-(o.w||3)/2;if(d<dT){dT=d;tn=o.name||'arbre existant'}});
  S.trees.forEach(o=>{if(o===t)return;const C=o._ch||null,w=C?C.W:5,d=llDist(p,o.pts[0])-w/2;if(d<dT){dT=d;tn=tName(o)}});
  (S.hedges||[]).forEach(h=>h.pts.forEach((q,i)=>{if(i<h.pts.length-1){const d=distPtPoly(p,[q,h.pts[i+1]])-1;if(d<dT){dT=d;tn='la haie'}}}));
  return{dB,dP,dT,tn,clay:(()=>{const s=soilInfo25(t.soil)||soilNow();return s&&/argil/i.test(s.cls||'')})()}}
function tOpts(p){const W0=TREEW[p.l]||Math.max(2,p.h*0.6),o=[{p,cv:null,h:p.h,W:W0}];const L=cvList(p)||[];L.forEach(c=>o.push({p,cv:c,h:c.h||p.h,W:c.cp?Math.min(W0,Math.max(1.5,(c.h||p.h)*0.3)):W0*(c.h||p.h)/p.h}));return o}
function tScore(o,t,E,c){const p=o.p,role=tRole(t);let s=scorePlant(p,c).score,why=[];const st=' '+p.st+' ';
  if(role==='ombre'){if(o.h>=8&&!p.pers)s+=25;if(o.h<5)s-=20}else if(role==='fleurs'){if(p.c&&p.c.length)s+=25}else if(role==='automne'){if((p.fo||[]).includes('automne'))s+=25}else if(role==='biodiv'){if(/ (nat|eco) /.test(st))s+=25;else s-=15}else if(role==='petit'){if(o.h<=7)s+=25;if(o.h>10)s-=30}else if(role==='persist'){if(p.pers)s+=30;else s-=10}else if(role==='fruits'){if(/Malus|Prunus avium|Juglans|Castanea|Amelanchier|Cornus mas/.test(p.l))s+=25}
  const Wmax=Math.min(2*Math.max(0.5,E.dB-1),2*Math.max(0.5,E.dT)+1,E.dP!=null?2*E.dP+1.5:99);if(o.W>Wmax){s-=10+40*Math.min(1.5,(o.W-Wmax)/Wmax);why.push('couronne trop large pour la place')}
  if(E.dP!=null&&E.dP<2&&o.h>4){s-=50;why.push('trop près de la limite pour un grand arbre')}
  const need=Math.max(o.W/2+1,o.h*(RAC27.has(p.l)&&E.clay?1:0.5));if(E.dB<need){s-=25;why.push('trop près de la maison')}
  if(o.cv&&o.cv.cp&&o.W<=Wmax&&Wmax<W0of(p))s+=4;if(o.W<=Wmax&&role!=='petit')s+=10*Math.min(1,o.W/Wmax);if(o.cv&&o.cv.r)s+=3;return{s,why}}
const W0of=p=>TREEW[p.l]||Math.max(2,p.h*0.6);
function tChoose(t){const c=withSoil25(t,()=>cond()),E=tEnv(t),cands=PL.filter(p=>p.t==='arbre');let all=[];cands.forEach(p=>tOpts(p).forEach(o=>{const r=tScore(o,t,E,c);all.push({...o,...r})}));all.sort((a,b)=>b.s-a.s);
  let ch=null;if(t.sp){const ps=all.filter(o=>o.p.l===t.sp);ch=t.cv==='_'?ps.find(o=>!o.cv):t.cv?ps.find(o=>o.cv&&o.cv.n===t.cv):ps[0];if(!ch)ch=ps[0]}if(!ch)ch=all[0];
  const R={...ch,E,all,c,name:ch.cv?`${cvBaseN(ch.p)} '${ch.cv.n}'`:ch.p.n,lat:ch.cv?`${cvBaseL(ch.p)} '${ch.cv.n}'`:ch.p.l};t._ch=R;return R}
function tInfo(t){const C=tChoose(t),E=C.E,p=C.p,sz=TSIZE[t.size]||TSIZE.tige8,rate=PRICE.rate[2],warn=[],ok=[];
  const need=Math.max(C.W/2+1,C.h*(RAC27.has(p.l)&&E.clay?1:0.5));
  if(E.dP!=null){if(E.dP<0.5)warn.push(`À ${nf(E.dP,1)} m de la limite : trop près, même pour un arbre taillé bas (0,5 m minimum).`);else if(E.dP<2&&C.h>3)warn.push(`À ${nf(E.dP,1)} m de la limite : un arbre à haute tige doit être planté à 2 m au moins (Code rural). Ici, il faudra le maintenir bas ou le déplacer.`);else if(E.dP<2)ok.push(`À ${nf(E.dP,1)} m de la limite : permis pour un petit arbre maintenu bas (0,5 m minimum ; 2 m pour un arbre à haute tige).`);else ok.push(`À ${nf(E.dP,1)} m de la limite : distance légale respectée (2 m minimum pour un arbre à haute tige).`)}
  if(E.dB<90){if(E.dB<need)warn.push(`À ${nf(E.dB,1)} m de la maison : prévoyez au moins ${nf(need,1)} m${RAC27.has(p.l)&&E.clay?' (racines puissantes sur sol argileux : risque pour les fondations)':''}.`);else ok.push(`À ${nf(E.dB,1)} m de la maison : suffisant.`)}
  if(E.dT<C.W/2)warn.push(`Sa couronne adulte (${nf(C.W,1)} m) touchera ${E.tn} : écartez-le ou choisissez un cultivar étroit.`);
  const lat=S.lat||50.5,ew=90-lat-23.44,es=90-lat+23.44,shW=C.h/Math.tan(ew*Math.PI/180),shS=C.h/Math.tan(es*Math.PI/180);
  const plant=[sz.pl[0],sz.pl[1]],sup=sz.sup,mach=sz.m,diy=[plant[0]*1.06+sup[0]*1.21+mach[0]*1.21,plant[1]*1.06+sup[1]*1.21+mach[1]*1.21],pro=[plant[0]*1.15*1.06+sup[0]*1.21+(sz.h*rate+mach[0])*1.21,plant[1]*1.15*1.06+sup[1]*1.21+(sz.h*PRICE.rate[3]+mach[1])*1.21];
  const z=scorePlant(p,C.c);return{C,E,sz,warn,ok,shW,shS,diy,pro,z,need}}
function treesChanged(){S.samples=null;itemsChanged(false);renderTrees();saveNow(true)}
{const _sc27=siteClick;siteClick=function(lat,lng){if(S.mode==='tree'){pushUndo();const t={id:++itemId,pts:[[lat,lng]],sp:'',cv:'',role:'auto',size:'tige8'};S.trees.push(t);treesChanged();try{edOpenQuiet('trees',t.id)}catch(e){}const C=t._ch||tChoose(t);toast(`${tName(t)} : ${C.name} conseillé (${nf(C.h,0)} m de haut, ${nf(C.W,0)} m de large à l’âge adulte).`);return}return _sc27(lat,lng)}}
{const _fs27=finishShape;finishShape=function(){if(S.mode==='tree'){const p=S.drawPts[0];S.drawPts=[];if(p){pushUndo();S.trees.push({id:++itemId,pts:[p],sp:'',cv:'',role:'auto',size:'tige8'});treesChanged()}return}return _fs27.apply(this,arguments)}}
{const _di27=drawItems;drawItems=function(){_di27();S.trees.forEach(t=>{const C=t._ch||tChoose(t),lab=`🌳 ${tName(t)} · ${C.name}`;try{L.circle(t.pts[0],{radius:C.W/2,color:TC.tree,weight:1.5,dashArray:'5 5',fillColor:'#43a047',fillOpacity:.12,interactive:false}).addTo(itemsLayer)}catch(e){}
  let l=L.marker(t.pts[0],{draggable:true,icon:L.divIcon({className:'',html:'<span class="treei">🌳</span>',iconSize:[26,26],iconAnchor:[13,13]})}).addTo(itemsLayer);if(l.on)l.on('dragend',e=>{const q=e.target.getLatLng();pushUndo();t.pts=[[q.lat,q.lng]];t.soil=null;treesChanged()});l=hook(l,'trees',t.id,lab);if(l&&l.bindTooltip)l.bindTooltip(lab,{direction:'top',className:'maplbl'})});updateLegend()}}
{const _ril27=renderItemsList;renderItemsList=function(){_ril27();const el=$('#itemsList');if(!el||!S.trees.length)return;let ul=el.querySelector('ul');if(!ul){el.insertAdjacentHTML('afterbegin','<ul></ul>');ul=el.querySelector('ul')}
  S.trees.forEach(t=>{const sel=SEL19&&SEL19.kind==='trees'&&SEL19.id===String(t.id),C=t._ch||tChoose(t);ul.insertAdjacentHTML('beforeend',`<li class="${sel?'isel':''}"><span class="sw" style="background:${TC.tree}"></span><span class="itlink" role="button" tabindex="0" data-k="trees" data-i="${t.id}" aria-expanded="${sel}">🌳 ${esc(tName(t))} · ${esc(C.name)}</span><button type="button" data-del="trees" data-id="${t.id}">Supprimer</button></li>${sel?`<li class="itedli" data-ek="trees" data-ei="${t.id}">${editorHtml('trees',t)}</li>`:''}`)})}}
function tSelects(t){const C=t._ch||tChoose(t),sp=[...new Map(C.all.map(o=>[o.p.l,o])).values()].slice(0,40),L_=cvList(C.p)||[];
  return `<div class="frow"><label>Essence<select data-tf="sp"><option value="">Conseillée : ${esc(t.sp?'—':C.name)}</option>${sp.map(o=>`<option value="${esc(o.p.l)}"${t.sp===o.p.l?' selected':''}>${esc(o.p.n)} · ${nf(o.h,0)} m${o.why.length?' ⚠':''}</option>`).join('')}</select></label>
  ${L_.length?`<label>Cultivar<select data-tf="cv"><option value="">Conseillé${C.cv?` : ${esc(C.cv.n)}`:''}</option>${L_.map(c=>`<option value="${esc(c.n)}"${t.cv===c.n?' selected':''}>${esc(c.n)} · ${nf(c.h,c.h<1?2:1)} m</option>`).join('')}<option value="_"${t.cv==='_'?' selected':''}>Espèce type</option></select></label>`:''}
  <label>Surtout pour<select data-tf="role">${Object.entries(TROLE).map(([k,l])=>`<option value="${k}"${(t.role||'auto')===k?' selected':''}>${esc(l)}</option>`).join('')}</select></label>
  <label>Taille à l’achat<select data-tf="size">${Object.entries(TSIZE).map(([k,s])=>`<option value="${k}"${(t.size||'tige8')===k?' selected':''}>${esc(s.l)}</option>`).join('')}</select></label>
  <label>Nom<input type="text" data-tf="name" value="${esc(t.name||'')}" placeholder="${esc(tName(t))}"></label></div>`}
{const _eh27=editorHtml;editorHtml=function(kind,it){if(kind!=='trees'||!it)return _eh27(kind,it);const I=tInfo(it);return `<div class="ited">${tSelects(it)}<p class="small"><b>${esc(I.C.name)}</b> : ${nf(I.C.h,0)} m de haut, ${nf(I.C.W,0)} m de large à l’âge adulte.${I.warn.length?` <span class="warnc">⚠ ${esc(I.warn[0])}</span>`:''} <a href="#arbres" data-gotab="arbres">Fiche complète</a></p></div>`}}
function tFieldChange(e){const f=e.target.dataset.tf;if(!f)return;const box=e.target.closest('[data-ei],[data-tid]');const id=box&&(box.dataset.ei||box.dataset.tid);const t=S.trees.find(x=>String(x.id)===String(id));if(!t)return;pushUndo();const v=e.target.value;
  if(f==='sp'){t.sp=v;t.cv=''}else if(f==='cv')t.cv=v;else if(f==='role'){t.role=v;if(v!=='auto'){t.sp='';t.cv=''}}else if(f==='size')t.size=v;else if(f==='name')t.name=v.trim();treesChanged();renderItemsList()}
$('#itemsList').addEventListener('change',tFieldChange);
document.addEventListener('click',e=>{const a=e.target.closest('[data-gotab]');if(!a)return;e.preventDefault();const k=a.dataset.gotab,b=document.querySelector(`#tabs [data-tab="${k}"]`);if(b&&b.getAttribute('aria-pressed')!=='true')b.click();setTimeout(()=>{const s=document.getElementById(k);if(s)s.scrollIntoView({behavior:'smooth',block:'start'})},80)});
function tCard(t,i){const I=tInfo(t),C=I.C,p=C.p,sz=I.sz,R=x=>`${nf(Math.round(x[0]/5)*5)} à ${nf(Math.round(x[1]/5)*5)} €`;
  return `<div class="card xcard tcard" data-tid="${t.id}"><h4>🌳 ${esc(tName(t))} : ${esc(C.name)} <span class="lat">${esc(C.lat)}</span></h4>${tSelects(t)}
  <div class="tgrid"><div><h5>À l’âge adulte</h5><ul class="small"><li>${nf(C.h,0)} m de haut, couronne de ${nf(C.W,0)} m${C.cv&&C.cv.note?` · ${esc(C.cv.note)}`:''}</li><li>${p.pers?'Feuillage persistant':'Feuillage caduc'}${p.c&&p.c.length?`, fleurs ${p.c.map(k=>COL[k]?COL[k][0].toLowerCase():k).join(', ')} (${p.f.map(m=>MOL[m-1]).join(', ')})`:''}</li><li>Adapté au site : <b>${I.z.score} %</b>${I.z.why.length?' · '+I.z.why.map(esc).join(' · '):''}</li>${p.note?`<li>${esc(p.note)}</li>`:''}<li>Ombre portée à midi : ≈ ${nf(I.shS,0)} m en juin, ≈ ${nf(I.shW,0)} m en décembre (vers le nord)</li></ul></div>
  <div><h5>Place et distances</h5><ul class="small">${I.ok.map(x=>`<li>✓ ${esc(x)}</li>`).join('')}${I.warn.map(x=>`<li class="warnc">⚠ ${esc(x)}</li>`).join('')}${!I.ok.length&&!I.warn.length?'<li>Dessinez la maison et la parcelle pour vérifier les distances.</li>':''}</ul></div>
  <div><h5>Budget indicatif (TVAC)</h5><table class="stack"><tbody><tr><td>${esc(sz.l)}</td><td></td></tr><tr><td>Je plante moi-même</td><td><b>${R(I.diy)}</b></td></tr><tr><td>Planté par un jardinier (${nf(sz.h,1)} h × ${nf(PRICE.rate[2])} €/h HTVA${sz.m[1]?', petite pelle':''})</td><td><b>${R(I.pro)}</b></td></tr></tbody></table><p class="small">Arbre, tuteur${t.size==='baliveau'?'':' tripode'}, colliers, compost, paillage${sz.m[1]?', engin de levage':''}.</p></div></div>
  <details><summary>Plantation et entretien</summary><ul class="small"><li><b>Quand :</b> de novembre à mars hors gel (racines nues : novembre à mars ; en motte ou en conteneur : d’octobre à avril).</li><li><b>Trou :</b> 2 à 3 fois le volume des racines, fond et parois griffés ; collet au niveau du sol, jamais enterré.</li><li><b>Tuteur :</b> ${t.size==='baliveau'?'un piquet incliné côté vent dominant':'un tripode de 3 piquets'}, retiré après 2 à 3 ans.</li><li><b>Arrosage :</b> 30 à 50 L à la plantation, puis 30 à 50 L par semaine sans pluie pendant les deux premiers étés.</li><li><b>Paillage :</b> un cercle de 1 m de diamètre sans herbe, renouvelé chaque printemps.</li><li><b>Taille :</b> taille de formation les premières années (supprimer les branches basses et concurrentes) ; ensuite le minimum, jamais d’étêtage.</li>${/ (nat|eco) /.test(' '+p.st+' ')?'':'<li><b>Biodiversité :</b> une essence indigène accueille davantage d’insectes et d’oiseaux.</li>'}</ul></details>${typeof proLinks25==='function'?proLinks25([['pépinière arbres','Pépinières'],['jardinier plantation arbre','Jardiniers'],['élagueur','Élagueurs']]):''}</div>`}
function renderTrees(){const box=$('#treeBox');if(!box)return;if(!S.trees.length){box.innerHTML='<div class="card"><p>Aucun arbre placé. Choisissez l’outil <b>« Arbre »</b> sur la carte (dans « 2. Mon aménagement », 🌿 Végétal) et cliquez où le planter : l’essence est choisie selon le sol, le climat, la place disponible et vos envies.</p></div>';return}
  const T=S.trees.map(t=>tInfo(t)),sum=k=>T.reduce((s,I)=>[s[0]+I[k][0],s[1]+I[k][1]],[0,0]),r=x=>`${nf(Math.round(x[0]/10)*10)} à ${nf(Math.round(x[1]/10)*10)} €`;
  box.innerHTML=`<div class="card"><p>${S.trees.length} arbre${S.trees.length>1?'s':''} à planter : ${r(sum('diy'))} si vous plantez vous-même, ${r(sum('pro'))} par un jardinier (TVAC).</p></div>`+S.trees.map(tCard).join('')}
$('#arbres').addEventListener('change',tFieldChange);
{const _at27=applyTabs;applyTabs=function(sel){_at27(sel);if(sel.includes('arbres'))renderTrees()}}
{const _ic27=itemsChanged;itemsChanged=function(a){_ic27(a);if(!$('#arbres').classList.contains('tabhide'))renderTrees()}}
{const _ss27=stepSecs;stepSecs=function(n){const s=_ss27(n);if(n===4&&(S.trees.length||wantOn('arbre'))&&!s.includes('arbres')){const i=s.indexOf('massif');i>=0?s.splice(i,0,'arbres'):s.splice(Math.max(0,s.indexOf('fonct')),0,'arbres')}return s}}
ORD25.splice(ORD25.indexOf('massif'),0,'arbres');
{const _bl27=budgetLines;budgetLines=function(){const L_=_bl27();if(!S.trees.length)return L_;const T=S.trees.map(t=>tInfo(t)),sm=k=>T.reduce((s,I)=>[s[0]+I[k][0],s[1]+I[k][1]],[0,0]),h=T.reduce((s,I)=>s+I.sz.h,0),pro=sm('pro'),diy=sm('diy');
  L_.push({k:'trees',t:'Arbres à planter',sup:[0,0],vat:6,qtxt:`${S.trees.length} arbre(s) : ${[...new Set(T.map(I=>I.C.name))].join(', ')}`,rent:[0,0],hDiy:h*1.3,hPro:h,fix:{diy,pro,lab:[Math.max(0,pro[0]-diy[0]),Math.max(0,pro[1]-diy[1])]}});return L_}}
{const _vs27=v4Sections;v4Sections=function(){const o=_vs27();try{if(S.trees.length){const T=S.trees.map(t=>[t,tInfo(t)]),i=o.findIndex(s=>s.title==='BUDGET ESTIMATIF');
  const sec={title:'ARBRES À PLANTER',intro:`${S.trees.length} arbre${S.trees.length>1?'s':''} placé${S.trees.length>1?'s':''} sur le plan. Essences choisies selon le sol, le climat, la place disponible et vos envies.`,
   tables:[{head:['N°','Arbre','Adulte','À l’achat','Distances et remarques','Budget TVAC'],rows:T.map(([t,I],k)=>[String(k+1),`${I.C.name} (${I.C.lat})`,`${nf(I.C.h,0)} m × ${nf(I.C.W,0)} m`,I.sz.l,[...I.warn.map(x=>'⚠ '+x),...I.ok].join(' ')||'–',`${nf(Math.round(I.diy[0]))} à ${nf(Math.round(I.pro[1]))} €`]),w:[600,3300,1500,2400,4600,2438]}],
   bullets:['Plantation de novembre à mars, hors gel ; collet au niveau du sol.','Trou de 2 à 3 fois le volume des racines ; tuteur retiré après 2 à 3 ans.','Arrosage : 30 à 50 L par semaine sans pluie pendant les deux premiers étés ; paillage sur 1 m de diamètre.','Taille de formation les premières années, puis le minimum ; jamais d’étêtage.'],bh:'Plantation et entretien'};
  i>=0?o.splice(i,0,sec):o.push(sec)}}catch(e){console.warn(e)}return o}}
{const _pi27=planItems;planItems=function(){const it=_pi27();S.trees.forEach(t=>{const C=t._ch||tChoose(t);it.push({pts:t.pts,col:TC.tree,r:Math.max(0.8,C.W/2),lab:'Arbre à planter'})});return it}}
{const _pl27=planLabels;planLabels=function(){const L_=_pl27();S.trees.forEach(t=>{const C=t._ch||tChoose(t);L_.push([`${tName(t)} : ${C.name}`,t.pts[0]])});return L_}}
{const _cp27=clearProject;clearProject=function(){_cp27();S.trees=[]}}
{const _pl27b=proposeLayout;proposeLayout=function(){const R=_pl27b();try{if(R&&R.props&&wantOn('arbre')&&!S.trees.length){const D=propDomain();if(D){const mp=mPer(D[0][0]),lats=D.map(p=>p[0]),lngs=D.map(p=>p[1]),bld=S.shapes.filter(s=>s.kind==='obsPoly').map(s=>s.pts),out=[];
   for(let la=Math.min(...lats);la<=Math.max(...lats);la+=1.5/111320)for(let lo=Math.min(...lngs);lo<=Math.max(...lngs);lo+=1.5/mp){const p=[la,lo];if(!inPolyLL(p,D))continue;let c=1e9;D.forEach((q,i)=>{c=Math.min(c,distPtPoly(p,[q,D[(i+1)%D.length]]))});if(c<2.5)continue;bld.forEach(B=>{c=Math.min(c,distPtPoly(p,B)-1.5)});S.obs.forEach(o=>{c=Math.min(c,llDist(p,[o.lat,o.lng])-(o.w||3)/2-1)});R.props.forEach(q=>{if(q.pts.length>2)c=Math.min(c,distPtPoly(p,q.pts)-1)});if(c>=3)out.push([c,p])}
   out.sort((a,b)=>b[0]-a[0]);const pick=[];out.forEach(([c,p])=>{if(pick.length<2&&pick.every(q=>llDist(q[1],p)>Math.max(8,c)))pick.push([c,p])});
   pick.forEach(([c,p])=>R.props.push({k:'tree',w:'arbre',lab:'Arbre',pts:[p],why:`${nf(Math.min(c,12)*2,0)} m d’espace libre : place pour une couronne de cette largeur`}))}}}catch(e){console.warn(e)}return R}}
window.__p27={tChoose:i=>{const C=tChoose(S.trees[i]);return{name:C.name,h:C.h,W:C.W,s:Math.round(C.s),why:C.why,top:C.all.slice(0,5).map(o=>(o.cv?o.cv.n:o.p.n)+':'+Math.round(o.s))}},tInfo:i=>{const I=tInfo(S.trees[i]);return{warn:I.warn,ok:I.ok,diy:I.diy.map(Math.round),pro:I.pro.map(Math.round)}},n:()=>PL.filter(p=>p.t==='arbre').length};

/* ================= v28 : professionnels (identité, clients, plan à l’échelle), arbres, contraintes du site ================= */
/* --- 1. identité du professionnel et clients --- */
const PROK='plantania:proid',CLIK='plantania:clients';let PROID={};try{PROID=JSON.parse(localStorage.getItem(PROK)||'{}')||{}}catch(e){}
let CLIENTS=[];try{CLIENTS=JSON.parse(localStorage.getItem(CLIK)||'[]')||[]}catch(e){}
const proOn=()=>AUD==='pro'&&!!(PROID.name||PROID.logo);
function proSave(){try{localStorage.setItem(PROK,JSON.stringify(PROID))}catch(e){toast('Image trop lourde pour la mémoire du navigateur : choisissez un logo plus petit.')}}
function proLines(){return[PROID.name,PROID.addr,PROID.city,[PROID.tel,PROID.mail].filter(Boolean).join(' · '),[PROID.web,PROID.vat?'TVA '+PROID.vat:''].filter(Boolean).join(' · ')].filter(Boolean)}
function docLogo(){if(proOn()&&PROID.logo){const b=PROID.logo.split(',')[1];return[b,PROID.lr||0.5]}return[LOGO,1]}
CLI.phone=CLI.phone||'';CLI.email=CLI.email||'';
{const ex=$('#export .in'),cov=$('#cliName')&&$('#cliName').closest('.card');if(ex&&cov){
  cov.insertAdjacentHTML('beforebegin',`<div class="card xcard proonly" id="proCard"><h4>Votre entreprise (rapports et plans)</h4><p class="small">Ces coordonnées et votre logo remplacent ceux de Plantania sur la page de garde, les pieds de page, le Word et le cartouche des plans. Elles restent dans ce navigateur, pour tous vos projets.</p>
   <div class="frow"><label>Nom de l’entreprise<input data-pf="name"></label><label>Adresse<input data-pf="addr"></label><label>Code postal et commune<input data-pf="city"></label><label>Téléphone<input data-pf="tel" type="tel"></label><label>E-mail<input data-pf="mail" type="email"></label><label>Site web<input data-pf="web"></label><label>N° de TVA<input data-pf="vat"></label></div>
   <div class="prologo"><img id="proLogoImg" alt="Votre logo" hidden><label class="chipa">Choisir mon logo<input type="file" id="proLogoIn" accept="image/*" hidden></label><button type="button" id="proLogoDel" hidden>Retirer le logo</button></div></div>`);
  const fr=cov.querySelector('.frow');if(fr){fr.insertAdjacentHTML('beforeend','<label class="proonly">Téléphone<input id="cliPhone" type="tel" autocomplete="tel" style="width:11em"></label><label class="proonly">E-mail<input id="cliMail" type="email" autocomplete="email" style="width:14em"></label>');
   cov.querySelector('h4').insertAdjacentHTML('afterend','<div class="chips proonly cliBar"><label class="small">Client <select id="cliPick"></select></label><button type="button" id="cliSave">Enregistrer dans mes clients</button><button type="button" id="cliDel" hidden>Retirer de mes clients</button></div>')}}}
function proFill(){document.querySelectorAll('[data-pf]').forEach(i=>{i.value=PROID[i.dataset.pf]||''});const im=$('#proLogoImg');if(im){im.hidden=!PROID.logo;if(PROID.logo)im.src=PROID.logo}const d=$('#proLogoDel');if(d)d.hidden=!PROID.logo;
  const p=$('#cliPhone'),m=$('#cliMail');if(p)p.value=CLI.phone||'';if(m)m.value=CLI.email||'';const sel=$('#cliPick');if(sel){sel.innerHTML='<option value="">— nouveau client —</option>'+CLIENTS.map((c,i)=>`<option value="${i}"${c.name===CLI.name&&c.addr===CLI.addr?' selected':''}>${esc(c.name)}${c.city?' · '+esc(c.city):''}</option>`).join('');$('#cliDel').hidden=!sel.value}}
$('#export').addEventListener('input',e=>{const k=e.target.dataset.pf;if(k){PROID[k]=e.target.value.slice(0,120);proSave();return}
  if(e.target.id==='cliPhone'||e.target.id==='cliMail'){CLI[e.target.id==='cliPhone'?'phone':'email']=e.target.value.slice(0,80);try{localStorage.setItem('plantania:client',JSON.stringify(CLI))}catch(err){}saveNow(false)}});
$('#export').addEventListener('change',e=>{if(e.target.id==='proLogoIn'){const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,600/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);PROID.logo=cv.toDataURL('image/png');PROID.lr=cv.height/cv.width;proSave();proFill();toast('Logo enregistré : il figurera sur vos rapports et vos plans.')};im.src=r.result};r.readAsDataURL(f);e.target.value='';return}
  if(e.target.id==='cliPick'){const c=CLIENTS[+e.target.value];if(e.target.value!==''&&c){Object.assign(CLI,{name:c.name||'',addr:c.addr||'',city:c.city||'',phone:c.phone||'',email:c.email||''});[['cliName','name'],['cliAddr','addr'],['cliCity','city']].forEach(([id,k])=>{const el=$('#'+id);if(el)el.value=CLI[k]});try{localStorage.setItem('plantania:client',JSON.stringify(CLI))}catch(err){}saveNow(true)}proFill()}});
$('#export').addEventListener('click',e=>{if(e.target.id==='proLogoDel'){delete PROID.logo;delete PROID.lr;proSave();proFill()}
  else if(e.target.id==='cliSave'){if(!CLI.name){toast('Indiquez d’abord le nom du client.');return}const c={name:CLI.name,addr:CLI.addr,city:CLI.city,phone:CLI.phone,email:CLI.email},i=CLIENTS.findIndex(x=>x.name===c.name&&x.addr===c.addr);if(i>=0)CLIENTS[i]=c;else CLIENTS.push(c);CLIENTS.sort((a,b)=>a.name.localeCompare(b.name,'fr'));try{localStorage.setItem(CLIK,JSON.stringify(CLIENTS))}catch(err){}proFill();toast(`${c.name} est enregistré dans vos clients.`)}
  else if(e.target.id==='cliDel'){const i=+$('#cliPick').value;if(CLIENTS[i]){CLIENTS.splice(i,1);try{localStorage.setItem(CLIK,JSON.stringify(CLIENTS))}catch(err){}proFill()}}});
proFill();
/* client propre à chaque projet */
{const _ser28=serialize;serialize=function(){const d=_ser28();d.set.cli={...CLI};return d}}
{const _rs28=restoreSettings;restoreSettings=function(t){_rs28(t);if(t&&t.cli&&typeof t.cli==='object'){Object.assign(CLI,{name:'',addr:'',city:'',title:'',phone:'',email:''},t.cli);[['cliName','name'],['cliAddr','addr'],['cliCity','city'],['cliTitle','title']].forEach(([id,k])=>{const el=$('#'+id);if(el)el.value=CLI[k]||''});try{proFill()}catch(e){}}}}
{const _sv28=saveNow;saveNow=function(f){_sv28(f);try{if(PRJ.id){const ix=pIdx();if(ix[PRJ.id]&&ix[PRJ.id].cli!==(CLI.name||'')){ix[PRJ.id].cli=CLI.name||'';pSetIdx(ix)}}}catch(e){}}}
let PCLI28='';
{const _rp28=renderProjDlg;renderProjDlg=function(){_rp28();try{const ix=pIdx(),cl=[...new Set(Object.values(ix).map(v=>v.cli||'').filter(Boolean))].sort((a,b)=>a.localeCompare(b,'fr')),ul=$('#projList');if(!ul)return;
  ul.querySelectorAll('li').forEach(li=>{const b=li.querySelector('[data-po],[data-open],button');const id=Object.keys(ix).find(k=>li.innerHTML.includes(k));const c=id&&ix[id].cli;if(c){const sm=li.querySelector('small');if(sm)sm.insertAdjacentHTML('afterbegin',`<span class="pcli">👤 ${esc(c)}</span> · `)}if(PCLI28&&(!id||(ix[id].cli||'')!==PCLI28))li.hidden=true});
  let f=$('#projCli');if(cl.length){if(!f){ul.insertAdjacentHTML('beforebegin','<label class="small projcli">Client <select id="projCli"></select></label>');f=$('#projCli');f.addEventListener('change',()=>{PCLI28=f.value;renderProjDlg()})}f.innerHTML=`<option value="">Tous les clients (${Object.keys(ix).length} projets)</option>`+cl.map(c=>`<option${c===PCLI28?' selected':''}>${esc(c)}</option>`).join('')}}catch(e){console.warn(e)}}}
/* rapport PDF : logo, coordonnées */
{const _rh28=reportHtml;reportHtml=function(R){let h=_rh28(R);try{if(proOn()){const P=proLines();if(PROID.logo)h=h.split('data:image/png;base64,'+LOGO).join(PROID.logo);if(PROID.name)h=h.split(' · Plantania</span>').join(' · '+RE(PROID.name)+'</span>');
   h=h.replace('<div class="cv-cli">',`<div class="cv-pro"><span>Réalisé par</span>${P.map((l,i)=>i?RE(l):`<b>${RE(l)}</b>`).join('<br>')}</div><div class="cv-cli">`).replace('</style>','.cv-pro{font-size:10pt;line-height:1.45;margin:14px 0 10px;color:#3c4a40}.cv-pro span{display:block;text-transform:uppercase;letter-spacing:.08em;font-size:8pt;color:#6b7a70}.cv-l .clogo{max-height:30mm;max-width:60mm;object-fit:contain}footer img{max-height:9mm;width:auto}</style>')}
  if(R.cli&&(R.cli.phone||R.cli.email))h=h.replace(/(<div class="cv-cli">[\s\S]*?)(<\/div>)/,(m,a,b)=>`${a}<br>${[R.cli.phone,R.cli.email].filter(Boolean).map(RE).join('<br>')}${b}`)}catch(e){console.warn(e)}return h}}
window.__plantania&&(window.__plantania.reportHtml=R=>reportHtml(R));

/* --- 2. plan à l’échelle (PDF) et export DXF (Lambert 2008) --- */
function l08(lat,lon){/* EPSG:3812, conique conforme de Lambert à 2 parallèles, GRS80 */const a=6378137,f=1/298.257222101,e=Math.sqrt(2*f-f*f),r=Math.PI/180,
  m=p=>Math.cos(p)/Math.sqrt(1-e*e*Math.sin(p)**2),t=p=>Math.tan(Math.PI/4-p/2)/Math.pow((1-e*Math.sin(p))/(1+e*Math.sin(p)),e/2),p1=(49+50/60)*r,p2=(51+10/60)*r,pF=(50+47/60+52.134/3600)*r,lF=(4+21/60+33.177/3600)*r,
  n=(Math.log(m(p1))-Math.log(m(p2)))/(Math.log(t(p1))-Math.log(t(p2))),F=m(p1)/(n*Math.pow(t(p1),n)),rF=a*F*Math.pow(t(pF),n),rr=a*F*Math.pow(t(lat*r),n),th=n*(lon*r-lF);
  return[649328+rr*Math.sin(th),665262+rF-rr*Math.cos(th)]}
function planGeom(){const o=S.lat!=null?[S.lat,S.lon]:[50.5,4.5],mp=mPer(o[0]),X=p=>[(p[1]-o[1])*mp,(p[0]-o[0])*111320];
  const items=planItems().map(i=>({...i,m:i.pts.map(X)})),labels=planLabels().map(([t,p])=>[t,X(p)]);let plants=[],cells=[];
  try{const Lg=S.lastLayout;if(Lg&&Lg.pts&&massifOn())plants=Lg.pts.map(q=>{const ll=Lg.geo.toLL(q.x,q.y);return{m:X(ll),r:q.rad||0.25,n:Lg.rows.findIndex(r=>r.p===q.p)+1,col:speciesColor(q.p)}});cells=(Lg.cells||[]).filter(c=>typeof c.sp==='number'&&Lg.rows[c.sp]).map(c=>({m:X(Lg.geo.toLL(c.x,c.y)),s:Lg.cs,col:speciesColor(Lg.rows[c.sp].p)}))}catch(e){}
  const all=[...items.flatMap(i=>i.m.flatMap(p=>i.r?[[p[0]-i.r,p[1]-i.r],[p[0]+i.r,p[1]+i.r]]:[p])),...plants.map(p=>p.m)];if(!all.length)return null;
  const xs=all.map(p=>p[0]),ys=all.map(p=>p[1]);return{o,items,labels,plants,cells,x0:Math.min(...xs)-1,x1:Math.max(...xs)+1,y0:Math.min(...ys)-1,y1:Math.max(...ys)+1}}
const PAPER={A4:[297,210],A3:[420,297],A2:[594,420]},SCALES=[20,25,50,75,100,125,150,200,250,300,400,500,750,1000,1500,2000];
function scalePlanSvg(paper,den){const G=planGeom();if(!G)return null;const [PW,PH]=PAPER[paper]||PAPER.A3,mg=10,cartH=34,aw=PW-2*mg,ah=PH-2*mg-cartH-4,bw=G.x1-G.x0,bh=G.y1-G.y0;
  if(!den)den=SCALES.find(s=>bw*1000/s<=aw&&bh*1000/s<=ah)||Math.ceil(Math.max(bw*1000/aw,bh*1000/ah)/100)*100;const k=1000/den,ox=mg+(aw-bw*k)/2,oy=mg+(ah-bh*k)/2,MX=p=>(ox+(p[0]-G.x0)*k).toFixed(2),MY=p=>(oy+(G.y1-p[1])*k).toFixed(2);
  const fits=bw*k<=aw+0.5&&bh*k<=ah+0.5;let s='';
  G.items.forEach(i=>{const lw=Math.max(0.18,(i.lw||2)*0.12);if(i.r){i.m.forEach(p=>{s+=`<circle cx="${MX(p)}" cy="${MY(p)}" r="${Math.max(0.6,i.r*k).toFixed(2)}" fill="${i.col}" fill-opacity=".25" stroke="${i.col}" stroke-width="${lw}"/>`});return}
    const d=i.m.map((p,j)=>(j?'L':'M')+MX(p)+' '+MY(p)).join('')+(i.closed?'Z':'');s+=`<path d="${d}" fill="${i.closed&&i.fill?i.col:'none'}" fill-opacity="${i.fill||0}" stroke="${i.col}" stroke-width="${i.closed?lw:Math.max(lw,(i.lw||2)*0.25)}" stroke-linejoin="round" stroke-linecap="round"${i.dash?' stroke-dasharray="2 1.4"':''}/>`});
  G.cells.forEach(c=>{const w=c.s*k;s+=`<rect x="${(+MX(c.m)-w/2).toFixed(2)}" y="${(+MY(c.m)-w/2).toFixed(2)}" width="${w.toFixed(2)}" height="${w.toFixed(2)}" fill="${c.col}" fill-opacity=".55"/>`});
  G.plants.forEach(p=>{s+=`<circle cx="${MX(p.m)}" cy="${MY(p.m)}" r="${Math.max(0.5,p.r*k).toFixed(2)}" fill="${p.col}" fill-opacity=".55" stroke="#fff" stroke-width=".15"/>`;if(p.r*k>=1.6)s+=`<text x="${MX(p.m)}" y="${(+MY(p.m)+0.9).toFixed(2)}" font-size="2.2" text-anchor="middle" fill="#111">${p.n}</text>`});
  G.labels.forEach(([t,p])=>{s+=`<text x="${MX(p)}" y="${MY(p)}" font-size="2.6" text-anchor="middle" fill="#1d241f" stroke="#fff" stroke-width=".7" paint-order="stroke">${RE(String(t).slice(0,48))}</text>`});
  /* échelle graphique et nord */
  const nice=[1,2,5,10,20,25,50,100,200,500].find(v=>v*k>=25)||10,bx=mg,by=PH-mg-cartH+6;let sb='';for(let i=0;i<4;i++)sb+=`<rect x="${(bx+i*nice*k/4).toFixed(2)}" y="${by}" width="${(nice*k/4).toFixed(2)}" height="2" fill="${i%2?'#fff':'#1d241f'}" stroke="#1d241f" stroke-width=".2"/>`;
  sb+=`<text x="${bx}" y="${by+6}" font-size="2.6">0</text><text x="${(bx+nice*k).toFixed(2)}" y="${by+6}" font-size="2.6" text-anchor="middle">${nice} m</text><text x="${bx}" y="${by+11}" font-size="3" font-weight="700">Échelle 1:${den}</text><text x="${bx}" y="${by+15.5}" font-size="2.3" fill="#555">Imprimer en taille réelle (100 %) sur ${paper} paysage</text>`;
  const nx=PW-mg-8,ny=mg+10,north=`<g transform="translate(${nx} ${ny})"><path d="M0 -8 L4 6 L0 3 L-4 6Z" fill="#1d241f"/><text y="-10" font-size="4" text-anchor="middle" font-weight="700">N</text></g>`;
  const cw=150,cx=PW-mg-cw,cy=PH-mg-cartH,logo=proOn()&&PROID.logo?PROID.logo:'data:image/png;base64,'+LOGO,lr=proOn()&&PROID.logo?PROID.lr||0.5:1,lh=cartH-6,lw2=Math.min(40,lh/lr);
  const pl=proOn()?proLines():['Plantania'],cl=[CLI.name,CLI.addr,CLI.city||PLACE.commune].filter(Boolean);
  const cart=`<g><rect x="${cx}" y="${cy}" width="${cw}" height="${cartH}" fill="#fff" stroke="#1d241f" stroke-width=".35"/><image href="${logo}" x="${cx+3}" y="${cy+3}" width="${lw2}" height="${lw2*lr}" preserveAspectRatio="xMidYMid meet"/>
   <text x="${cx+lw2+7}" y="${cy+7}" font-size="4.2" font-weight="700">${RE(CLI.title||'Projet de jardin')}</text><text x="${cx+lw2+7}" y="${cy+12}" font-size="2.8">${RE(cl.join(' · '))}</text>
   <text x="${cx+lw2+7}" y="${cy+17}" font-size="2.6" fill="#444">Plan d’aménagement · échelle 1:${den} · ${paper}</text><text x="${cx+lw2+7}" y="${cy+21.5}" font-size="2.6" fill="#444">${new Date().toLocaleDateString('fr-BE')} · Lambert 2008 : ${l08(G.o[0],G.o[1]).map(v=>Math.round(v)).join(' / ')}</text>
   ${pl.slice(0,3).map((l,i)=>`<text x="${cx+lw2+7}" y="${cy+26+i*3.3}" font-size="2.4" fill="#444">${RE(l)}</text>`).join('')}</g>`;
  const leg=G.plants.length?(()=>{const Lg=S.lastLayout,rows=Lg.rows.map((r,i)=>`${i+1}. ${r.p.n}`);return `<g>${rows.slice(0,18).map((t,i)=>`<text x="${mg+70+Math.floor(i/6)*58}" y="${PH-mg-cartH+6+(i%6)*4.4}" font-size="2.5">${RE(t.slice(0,34))}</text>`).join('')}</g>`})():'';
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${PW}mm" height="${PH}mm" viewBox="0 0 ${PW} ${PH}" font-family="Arial,Helvetica,sans-serif"><rect width="${PW}" height="${PH}" fill="#fff"/><rect x="${mg/2}" y="${mg/2}" width="${PW-mg}" height="${PH-mg}" fill="none" stroke="#1d241f" stroke-width=".5"/>${s}${sb}${north}${leg}${cart}<text x="${PW-mg}" y="${PH-mg/2-1}" font-size="2" text-anchor="end" fill="#888">Plan indicatif à vérifier sur place · limites cadastrales non contractuelles</text></svg>`;
  return{svg,den,paper,PW,PH,fits}}
async function exportScalePlan(){const paper=$('#spPaper').value,sc=+$('#spScale').value||0,P=scalePlanSvg(paper,sc);if(!P){toast('Dessinez d’abord quelque chose sur la carte.');return}
  if(!P.fits)toast(`Le plan ne tient pas en entier à l’échelle 1:${P.den} sur ${paper} : choisissez une échelle plus petite ou un format plus grand.`);
  const html=`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Plan 1:${P.den}</title><style>@page{size:${P.paper} landscape;margin:0}html,body{margin:0;padding:0}svg{display:block}</style></head><body>${P.svg}</body></html>`;
  const fr=document.createElement('iframe');fr.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(fr);fr.srcdoc=html;await new Promise(ok=>fr.onload=ok);await new Promise(ok=>setTimeout(ok,300));
  toast(`Plan à l’échelle 1:${P.den} : dans la fenêtre d’impression, choisissez « Enregistrer au format PDF », le format ${P.paper} paysage et l’échelle 100 % (taille réelle).`);try{fr.contentWindow.focus();fr.contentWindow.print()}catch(e){}setTimeout(()=>fr.remove(),60000);return P}
function dxfText(s){return String(s).replace(/[’‘]/g,"'").replace(/[“”«»]/g,'"').replace(/œ/g,'oe').replace(/Œ/g,'OE').replace(/€/g,'EUR').replace(/[–—]/g,'-').replace(/[^\x20-\xff]/g,'')}
function buildDxf(){const L72=[],E=[],LAY={PARCELLE:1,BATI:8,EXISTANT:9,MASSIF:30,PLANTES:3,HAIES:94,ARBRES:96,PELOUSE:82,POTAGER:40,VERGER:52,EAU:5,ZONES:84,CLOTURES:250,FONCTIONNEL:33,DEMOLITION:10,TEXTE:7};
  const P=ll=>l08(ll[0],ll[1]),g=(c,v)=>E.push(c,v),f=n=>n.toFixed(3);
  const poly=(lay,pts,closed)=>{if(!pts||pts.length<2)return;g(0,'POLYLINE');g(8,lay);g(66,1);g(70,closed?1:0);g(10,'0.0');g(20,'0.0');g(30,'0.0');pts.forEach(p=>{const [x,y]=P(p);g(0,'VERTEX');g(8,lay);g(10,f(x));g(20,f(y));g(30,'0.0')});g(0,'SEQEND');g(8,lay)};
  const circ=(lay,p,r)=>{const [x,y]=P(p);g(0,'CIRCLE');g(8,lay);g(10,f(x));g(20,f(y));g(30,'0.0');g(40,f(r))};
  const text=(lay,p,t,h)=>{if(!p||!t)return;const [x,y]=P(p);g(0,'TEXT');g(8,lay);g(10,f(x));g(20,f(y));g(30,'0.0');g(40,f(h||0.3));g(1,dxfText(t).slice(0,120))};
  (S.plots||[]).forEach(p=>poly('PARCELLE',p.pts,1));S.shapes.forEach(s=>{const lay=s.kind==='obsPoly'&&(!s.nat||s.nat==='bat')?'BATI':s.nat==='haie'||s.nat==='caduc'?'HAIES':s.nat==='cloture'||s.nat==='palissade'?'CLOTURES':'EXISTANT';poly(lay,s.pts,s.kind==='obsPoly');text('TEXTE',cen(s.pts),s.name,0.4)});
  (S.paths||[]).forEach(p=>poly('EXISTANT',p.pts,1));S.obs.forEach(o=>{circ('EXISTANT',[o.lat,o.lng],Math.max(0.3,(o.w||3)/2));text('TEXTE',[o.lat,o.lng],o.name||'Arbre existant',0.3)});
  if(S.bed&&S.bed.ll)poly('MASSIF',S.bed.ll,1);S.lawns.forEach(p=>poly('PELOUSE',p.pts,1));S.potagers.forEach(p=>poly('POTAGER',p.pts,1));S.orchards.forEach(p=>poly('VERGER',p.pts,1));S.ponds.forEach(p=>poly('EAU',p.pts,1));S.taluses.forEach(p=>poly('ZONES',p.pts,1));(S.zones||[]).forEach(z=>poly('ZONES',z.pts,z.pts.length>2));
  S.hedges.forEach(h=>poly('HAIES',h.pts,0));S.vines.forEach(h=>poly('HAIES',h.pts,0));S.fences.forEach(h=>poly('CLOTURES',h.pts,0));(S.amen||[]).forEach(a=>{poly('FONCTIONNEL',a.pts,1);text('TEXTE',cen(a.pts),aName(a),0.4)});
  (S.demo||[]).forEach(d=>{const G=dGeom(d);if(!G)return;if(G.length===1)circ('DEMOLITION',G[0],0.5);else poly('DEMOLITION',G,d.geo==='area')});
  (S.trees||[]).forEach(t=>{const C=t._ch||tChoose(t);circ('ARBRES',t.pts[0],0.15);circ('ARBRES',t.pts[0],C.W/2);text('TEXTE',t.pts[0],C.name,0.35)});S.fruits.forEach(fr=>{circ('ARBRES',[fr.lat,fr.lng],0.15);text('TEXTE',[fr.lat,fr.lng],FRUITS[fr.sp].n,0.3)});
  try{const Lg=S.lastLayout;if(Lg&&Lg.pts&&massifOn())Lg.pts.forEach(q=>{const ll=Lg.geo.toLL(q.x,q.y);circ('PLANTES',ll,q.rad||0.25);text('PLANTES',ll,String(Lg.rows.findIndex(r=>r.p===q.p)+1),Math.max(0.12,(q.rad||0.25)*0.6))})}catch(e){}
  const out=[];const o=(c,v)=>out.push(String(c),String(v));o(0,'SECTION');o(2,'HEADER');o(9,'$ACADVER');o(1,'AC1009');o(9,'$DWGCODEPAGE');o(3,'ANSI_1252');o(9,'$INSUNITS');o(70,6);o(0,'ENDSEC');
  o(0,'SECTION');o(2,'TABLES');o(0,'TABLE');o(2,'LAYER');o(70,Object.keys(LAY).length);Object.entries(LAY).forEach(([n,c])=>{o(0,'LAYER');o(2,n);o(70,0);o(62,c);o(6,'CONTINUOUS')});o(0,'ENDTAB');o(0,'ENDSEC');
  o(0,'SECTION');o(2,'ENTITIES');for(let i=0;i<E.length;i+=2)o(E[i],E[i+1]);o(0,'ENDSEC');o(0,'EOF');
  const txt=out.join('\r\n')+'\r\n',u=new Uint8Array(txt.length);for(let i=0;i<txt.length;i++){const c=txt.charCodeAt(i);u[i]=c<256?c:63}return u}
function exportDxf(){if(S.lat==null){toast('Placez d’abord le terrain.');return}const u=buildDxf();download(new Blob([u],{type:'application/dxf'}),(CLI.title||PRJ.name||'plan').replace(/[^\wÀ-ÿ -]+/g,'').trim().replace(/\s+/g,'-')+'-lambert2008.dxf');toast('Plan DXF téléchargé : coordonnées Lambert 2008 (EPSG:3812), en mètres, un calque par type d’élément.')}
{const ch=$('#exPdf')&&$('#exPdf').closest('.chips');if(ch)ch.insertAdjacentHTML('afterend',`<div class="card xcard proonly" id="spCard"><h4>Plan à l’échelle</h4><p class="small">Plan coté pour le chantier ou un devis : échelle exacte, échelle graphique, nord, cartouche avec vos coordonnées. Le DXF s’ouvre dans AutoCAD, QGIS, LibreCAD ou Vectorworks (coordonnées Lambert 2008, un calque par élément).</p>
  <div class="frow"><label>Format<select id="spPaper"><option>A4</option><option selected>A3</option><option>A2</option></select></label><label>Échelle<select id="spScale"><option value="0">Automatique (la plus grande qui tient)</option>${[50,100,200,250,500,1000].map(s=>`<option value="${s}">1:${s}</option>`).join('')}</select></label></div>
  <div class="chips"><button type="button" class="pri" id="spPdf">Plan à l’échelle (PDF)</button><button type="button" id="spDxf">Plan DXF (AutoCAD)</button></div></div>`)}
$('#export').addEventListener('click',e=>{if(e.target.id==='spPdf')exportScalePlan();else if(e.target.id==='spDxf')exportDxf()});

/* --- 3. arbres : liste d’achats, ombre future, un seul outil avec les fruitiers --- */
{const _v4s28=v4Sheets;v4Sheets=function(sh,buy){_v4s28(sh,buy);if(!S.trees.length)return;const rows=S.trees.map((t,i)=>{const I=tInfo(t);buy.push(['Plante',I.C.name,I.C.lat,1,'pièce',`${tName(t)} — ${I.sz.l}`]);return[i+1,I.C.name,I.C.lat,`${nf(I.C.h,0)} m`,`${nf(I.C.W,0)} m`,I.sz.l,[...I.warn,...I.ok].join(' ')]});
  const n=S.trees.filter(t=>t.size!=='baliveau').length,nb=S.trees.length-n;if(n)buy.push(['Produit','Tuteur tripode (3 piquets, traverses, colliers)','',n,'kit','Arbres à planter']);if(nb)buy.push(['Produit','Piquet de tuteurage et collier','',nb,'pièce','Arbres à planter (baliveaux)']);
  buy.push(['Produit','Compost de plantation','',S.trees.length*30,'L','Arbres à planter — 30 L par arbre']);buy.push(['Produit','Paillage (écorces ou broyat)','',S.trees.length*60,'L','Arbres à planter — cercle de 1 m']);
  sh.push({name:'Arbres',head:['N°','Arbre','Nom latin','Hauteur adulte','Largeur adulte','Taille à l’achat','Distances et remarques'],rows})}}
S.futShade=S.futShade||'none';
const FUTL={none:'Non comptée',now:'À la plantation',y10:'Dans 10 ans',adult:'À maturité'};
const T0H={baliveau:1.5,tige8:3,tige12:4,gros:6};
function treeAtAge(t){const C=t._ch||tChoose(t),h0=Math.min(C.h,T0H[t.size]||3);if(S.futShade==='now')return{h:h0,w:Math.max(0.6,C.W*h0/C.h)};if(S.futShade==='y10'){const h=Math.min(C.h,h0+0.55*(C.h-h0));return{h,w:Math.max(0.8,C.W*h/C.h)}}return{h:C.h,w:C.W}}
{const _oa28=obsAll;obsAll=function(){const r=_oa28();if(S.futShade==='none'||(!S.trees.length&&!S.fruits.length))return r;const add=[];
  S.trees.forEach(t=>{const A=treeAtAge(t),C=t._ch||tChoose(t);add.push({lat:t.pts[0][0],lng:t.pts[0][1],h:A.h,w:A.w,type:C.p.pers?'pers':'caduc',fut:1})});
  S.fruits.forEach(f=>{try{const fo=fruitForme(f),h=fo.h||4,w=fo.sp||4,k=S.futShade==='now'?0.4:S.futShade==='y10'?0.8:1;add.push({lat:f.lat,lng:f.lng,h:h*k,w:w*k,type:'caduc',fut:1})}catch(e){}});return r.concat(add)}}
function futSel(id){return `<label class="small futsel">Ombre des arbres que vous plantez <select data-fut="1" id="${id}">${Object.entries(FUTL).map(([k,l])=>`<option value="${k}"${S.futShade===k?' selected':''}>${l}</option>`).join('')}</select></label>`}
{const so=$('#soleil .in');if(so)so.insertAdjacentHTML('beforeend',`<div class="card" id="futCard">${futSel('futSun')}<p class="small">Par défaut, l’ensoleillement est calculé avec ce qui existe aujourd’hui. Choisissez « dans 10 ans » ou « à maturité » pour voir l’ombre future des arbres et fruitiers que vous plantez : les plantes du massif s’y adaptent.</p></div>`)}
document.addEventListener('change',e=>{if(!e.target.dataset||!e.target.dataset.fut)return;S.futShade=e.target.value;document.querySelectorAll('[data-fut]').forEach(s=>{s.value=S.futShade});S.samples=null;sunUpdate();try{renderTrees()}catch(err){}saveNow(true)});
{const _rt28=renderTrees;renderTrees=function(){_rt28();const b=$('#treeBox');if(b&&S.trees.length)b.insertAdjacentHTML('afterbegin',`<div class="card">${futSel('futTree')}</div>`)}}
{const _ser28b=serialize;serialize=function(){const d=_ser28b();d.set.futShade=S.futShade;return d}}
{const _rs28b=restoreSettings;restoreSettings=function(t){_rs28b(t);S.futShade=t&&FUTL[t.futShade]?t.futShade:'none'}}
/* un seul outil « Arbre » pour l’ornement et les fruitiers */
{const tt=TOOLS.find(t=>t[0]==='tree');if(tt)tt[1]='Arbre ou fruitier (point)'}SHORT.tree='Arbre ou fruitier';delete TOOLWANT.tree;HINT.tree='Arbre : cliquez où le planter. Choisissez ensuite « arbre d’ornement » ou « fruitier » dans sa fiche ; l’essence est conseillée selon le sol, la place et vos envies.';
{const _rmt28=renderMapTools;renderMapTools=function(){_rmt28();const b=document.querySelector('#mapTools [data-mt="fruit"]');if(b)b.remove()}}
{const _sc28=siteClick;siteClick=function(lat,lng){if(S.mode==='tree'&&wantOn('fruit')&&!wantOn('arbre')){addFruit(lat,lng);try{const f=S.fruits[S.fruits.length-1];edOpenQuiet('fruits',f.id)}catch(e){}toast('Fruitier ajouté : choisissez son espèce et sa forme dans sa fiche.');return}return _sc28(lat,lng)}}
const kindSel=k=>`<label>Genre<select data-tk="1"><option value="orn"${k==='orn'?' selected':''}>Arbre d’ornement ou d’ombrage</option><option value="fruit"${k==='fruit'?' selected':''}>Arbre fruitier</option></select></label>`;
{const _eh28=editorHtml;editorHtml=function(kind,it){let h=_eh28(kind,it);if(!it)return h;if(kind==='trees')h=h.replace('<div class="frow">','<div class="frow">'+kindSel('orn'));else if(kind==='fruits')h=h.replace(/^(<div class="ited">)/,`$1<div class="frow">${kindSel('fruit')}</div>`);return h}}
$('#itemsList').addEventListener('change',e=>{if(!e.target.dataset.tk)return;const li=e.target.closest('[data-ei]');if(!li)return;const kind=li.dataset.ek,id=li.dataset.ei,v=e.target.value;
  if(kind==='trees'&&v==='fruit'){const t=S.trees.find(x=>String(x.id)===String(id));if(!t)return;pushUndo();S.trees=S.trees.filter(x=>x!==t);addFruit(t.pts[0][0],t.pts[0][1]);const f=S.fruits[S.fruits.length-1];treesChanged();edOpenQuiet('fruits',f.id);toast('Changé en fruitier : choisissez son espèce.')}
  else if(kind==='fruits'&&v==='orn'){const f=S.fruits.find(x=>String(x.id)===String(id));if(!f)return;pushUndo();S.fruits=S.fruits.filter(x=>x!==f);const t={id:++itemId,pts:[[f.lat,f.lng]],sp:'',cv:'',role:'auto',size:'tige8'};S.trees.push(t);treesChanged();edOpenQuiet('trees',t.id);toast('Changé en arbre d’ornement : l’essence est conseillée selon la place.')}});

/* --- 4. contraintes du site : zone inondable, Natura 2000, arbres remarquables --- */
const CONS={key:null,st:'',flood:null,n2k:[],n2kNear:[],ahrem:[],err:[]};const consLayer=L.layerGroup?L.layerGroup().addTo(map):null;
async function arcq(base,lat,lng,dist,fields,geom){const u=`${base}/query?geometry=${lng},${lat}&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects${dist?`&distance=${dist}&units=esriSRUnit_Meter`:''}&outFields=${fields}&returnGeometry=${geom?'true':'false'}&outSR=4326&f=json`;
  const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json();if(j.error)throw new Error(j.error.message||'erreur');return j.features||[]}finally{clearTimeout(t)}}
const ALEA={1:'faible',2:'moyen',3:'élevé'},ALEAT={1:'débordement de cours d’eau',2:'ruissellement',3:'débordement et ruissellement'};
async function loadCons(force){if(S.lat==null)return;const c=S.plots&&S.plots.length?cen(S.plots[0].pts):[S.lat,S.lon],key=c[0].toFixed(4)+','+c[1].toFixed(4);if(!force&&CONS.key===key&&!CONS.err.length)return;Object.assign(CONS,{key,st:'load',flood:null,n2k:[],n2kNear:[],ahrem:[],err:[],c});renderCons();
  const W='https://geoservices.wallonie.be/arcgis/rest/services',EEA='https://bio.discomap.eea.europa.eu/arcgis/rest/services/ProtectedSites/Natura2000Query_WM/MapServer/1';
  await Promise.all([
   arcq(W+'/EAU/ALEA_INOND/MapServer/2',c[0],c[1],25,'CLASSEMENT,VALEUR').then(F=>{const v=F.map(f=>+f.attributes.CLASSEMENT).filter(Boolean).sort((a,b)=>(b%100)-(a%100))[0];CONS.flood=v?{lvl:Math.floor(v%100/10),type:Math.floor(v/100)}:false}).catch(e=>{CONS.err.push('inondation')}),
   arcq(EEA,c[0],c[1],0,'SITECODE,SITENAME,SITETYPE').then(F=>{CONS.n2k=F.map(f=>f.attributes)}).catch(e=>{CONS.err.push('Natura 2000')}),
   arcq(EEA,c[0],c[1],500,'SITECODE,SITENAME,SITETYPE').then(F=>{CONS.n2kNear=F.map(f=>f.attributes)}).catch(()=>{}),
   ...[0,1].map(l=>arcq(W+'/FAUNE_FLORE/AHREM/MapServer/'+l,c[0],c[1],150,'SPFR,SP,CIRC,H,TYPE,ADRESSE',true).then(F=>F.forEach(f=>{const g=f.geometry||{},pts=g.x!=null?[[g.y,g.x]]:g.paths?g.paths[0].map(([x,y])=>[y,x]):g.points?g.points.map(([x,y])=>[y,x]):[];if(!pts.length)return;const d=Math.min(...pts.map(p=>llDist(p,c)));CONS.ahrem.push({...f.attributes,pts,d,line:l===1})})).catch(e=>{if(l===0)CONS.err.push('arbres remarquables')}))]);
  CONS.ahrem.sort((a,b)=>a.d-b.d);CONS.st='ok';renderCons();drawCons();try{renderV4()}catch(e){}}
function drawCons(){if(!consLayer)return;consLayer.clearLayers();CONS.ahrem.forEach(a=>{const lab=`Arbre ${a.line?'(alignement ou haie) ':''}remarquable : ${a.SPFR||a.SP||'essence non précisée'}${a.CIRC?` · ${a.CIRC} cm de tour`:''}`;try{if(a.pts.length===1)L.circleMarker(a.pts[0],{radius:7,color:'#6a1b9a',weight:2,fillColor:'#ce93d8',fillOpacity:.8}).addTo(consLayer).bindTooltip(lab);else L.polyline(a.pts,{color:'#6a1b9a',weight:4,dashArray:'2 6'}).addTo(consLayer).bindTooltip(lab)}catch(e){}})}
function consAdvice(){const o=[],reg=regionKey()||(inBox(BXL,S.lat,S.lon)?'bxl':S.lat>50.76?'vla':'wal');
  if(CONS.flood){const lv=ALEA[CONS.flood.lvl]||'',ty=ALEAT[CONS.flood.type]||'';o.push(['ko',`Zone d’aléa d’inondation ${lv} (${ty})`,`Ne remblayez pas et ne surélevez pas le terrain sans permis : cela reporte l’eau chez les voisins. Choisissez des plantes qui supportent d’avoir les pieds dans l’eau quelques jours, surélevez l’abri de jardin et stockez le matériel en hauteur.${CONS.flood.type!==1?' Ruissellement : une haie ou une noue perpendiculaire à la pente freine l’eau.':''} Un jardin de pluie ne doit pas aggraver l’inondation : placez-le hors des zones où l’eau stagne déjà.`])}
  else if(CONS.flood===false&&reg==='wal')o.push(['ok','Pas de zone d’aléa d’inondation cartographiée sur le terrain','Selon la carte de l’aléa d’inondation de Wallonie (SPW). Cela ne garantit pas l’absence de toute inondation.']);
  if(reg==='vla')o.push(['mid','Zone inondable : à vérifier sur la carte flamande','La carte des zones sensibles aux inondations (watertoets) n’est pas interrogée automatiquement : vérifiez-la pour l’adresse.','https://www.vlaanderen.be/natuur-en-milieu/waterbeheer/kaart-van-overstromingsgevoelige-gebieden']);
  if(reg==='bxl')o.push(['mid','Zone inondable : à vérifier sur la carte bruxelloise','La carte de l’aléa d’inondation de Bruxelles Environnement n’est pas interrogée automatiquement : vérifiez-la pour l’adresse.','https://environnement.brussels/citoyen/documentation-et-outils/cartes/cartes-relatives-aux-inondations-pour-la-region-bruxelloise']);
  const auth=reg==='vla'?'l’Agentschap voor Natuur en Bos (ANB)':reg==='bxl'?'Bruxelles Environnement':'le Département de la Nature et des Forêts (DNF)';
  if(CONS.n2k.length){const s=CONS.n2k[0];o.push(['ko',`Dans le site Natura 2000 « ${s.SITENAME} » (${s.SITECODE})`,`Certains travaux demandent une autorisation ou une notification auprès de ${auth} : abattre des arbres ou des haies, modifier le relief, drainer, planter des résineux, transformer une prairie. Préférez des essences indigènes et aucune plante invasive.`])}
  else if(CONS.n2kNear.length){const s=CONS.n2kNear[0];o.push(['mid',`Site Natura 2000 à moins de 500 m : « ${s.SITENAME} »`,'Pas de contrainte directe sur votre terrain, mais évitez les plantes invasives (elles s’échappent vers le site) et privilégiez les espèces indigènes.'])}
  else if(CONS.st==='ok'&&!CONS.err.includes('Natura 2000'))o.push(['ok','Pas de site Natura 2000 à moins de 500 m','Source : Agence européenne pour l’environnement.']);
  const near=CONS.ahrem.filter(a=>a.d<=30),far=CONS.ahrem.filter(a=>a.d>30);
  if(near.length)o.push(['ko',`${near.length} arbre${near.length>1?'s':''} ou haie${near.length>1?'s':''} remarquable${near.length>1?'s':''} sur le terrain ou tout près`,`${near.slice(0,4).map(a=>`${a.SPFR||a.SP||'Essence non précisée'}${a.CIRC?` (${a.CIRC} cm de tour)`:''} à ${nf(a.d,0)} m`).join(' ; ')}. Abattre, élaguer fortement ou toucher aux racines d’un arbre ou d’une haie remarquable demande un permis d’urbanisme. Pendant les travaux, ne creusez pas et ne roulez pas sous la couronne.`,'https://www.wallonie.be/fr/demarches/savoir-si-un-arbre-ou-une-haie-est-remarquable-ou-classee-en-wallonie']);
  else if(far.length)o.push(['mid',`Arbre ou haie remarquable à ${nf(far[0].d,0)} m`,`${far[0].SPFR||far[0].SP||'Essence non précisée'} : visible sur la carte (violet). Sans contrainte directe pour votre terrain.`]);
  else if(CONS.st==='ok'&&reg==='wal'&&!CONS.err.includes('arbres remarquables'))o.push(['ok','Aucun arbre ou haie remarquable à moins de 150 m','Liste officielle des arbres et haies remarquables de Wallonie (SPW).']);
  if(reg==='vla')o.push(['mid','Arbres protégés : inventaire flamand','Les arbres et plantations protégés figurent dans l’inventaire du patrimoine immobilier flamand.','https://inventaris.onroerenderfgoed.be/']);
  if(reg==='bxl')o.push(['mid','Arbres remarquables : inventaire bruxellois','Les arbres remarquables et classés de Bruxelles figurent dans l’inventaire du patrimoine.','https://monument.heritage.brussels/']);
  try{const dem=(S.demo||[]).filter(d=>d.type==='arbre'||d.type==='souche');dem.forEach(d=>{const G=dGeom(d);if(!G||!G.length)return;const a=CONS.ahrem.find(a=>Math.min(...a.pts.map(p=>llDist(p,G[0])))<4);if(a)o.unshift(['ko','Un arbre à abattre semble être un arbre remarquable',`${a.SPFR||a.SP||'Arbre'} : ne l’abattez pas sans permis d’urbanisme.`])})}catch(e){}
  return o}
function renderCons(){let box=$('#consCard');if(!box){const sy=$('#carte .in');if(!sy)return;sy.insertAdjacentHTML('beforeend','<div class="card" id="consCard" style="margin-top:16px"></div>');box=$('#consCard')}
  if(S.lat==null){box.innerHTML='';return}if(CONS.st==='load'){box.innerHTML='<h4>Contraintes et protections du site</h4><p class="small">Recherche des zones inondables, des sites Natura 2000 et des arbres remarquables…</p>';return}
  const A=consAdvice(),ic={ok:'✓',mid:'•',ko:'⚠'};box.innerHTML=`<h4>Contraintes et protections du site</h4><ul class="cons">${A.map(([k,t,d,u])=>`<li class="c-${k}"><b>${ic[k]} ${esc(t)}</b><span class="small">${esc(d)}${u?` <a href="${esc(u)}" target="_blank" rel="noopener">Consulter ↗</a>`:''}</span></li>`).join('')}</ul>${CONS.err.length?`<p class="small muted">Données momentanément indisponibles : ${CONS.err.join(', ')}. <button type="button" id="consRetry">Réessayer</button></p>`:''}<p class="small muted">Sources : SPW (aléa d’inondation, arbres et haies remarquables), Agence européenne pour l’environnement (Natura 2000). Informations indicatives : seule l’administration fait foi.</p>`}
document.addEventListener('click',e=>{if(e.target.id==='consRetry')loadCons(true)});
{const _ss28=setSite;setSite=function(...a){const r=_ss28(...a);setTimeout(()=>loadCons(),400);return r}}
{const _ic28=itemsChanged;itemsChanged=function(a){_ic28(a);if(S.plots&&S.plots.length&&CONS.key){const c=cen(S.plots[0].pts);if(c[0].toFixed(4)+','+c[1].toFixed(4)!==CONS.key)setTimeout(()=>loadCons(),300)}}}
{const _vs28=v4Sections;v4Sections=function(){const o=_vs28();try{if(CONS.st==='ok'){const A=consAdvice();if(A.length){const i=o.findIndex(s=>/SOL|CLIMAT|SITE/.test(s.title));const sec={title:'CONTRAINTES ET PROTECTIONS DU SITE',intro:'Zones inondables, sites Natura 2000 et arbres remarquables autour du terrain (sources officielles, à titre indicatif).',tables:[{head:['Constat','Ce que cela implique'],rows:A.map(([k,t,d])=>[({ok:'✓ ',mid:'• ',ko:'⚠ '}[k])+t,d]),w:[5200,9638]}]};o.splice(i>=0?i+1:1,0,sec)}}}catch(e){}return o}}
setTimeout(()=>loadCons(),2500);
window.__p28={load:()=>loadCons(true),l08,scalePlanSvg:(p,s)=>{const r=scalePlanSvg(p,s);return r&&{den:r.den,fits:r.fits,len:r.svg.length}},planSvg:(p,s)=>{const r=scalePlanSvg(p,s);return r&&r.svg},buildDxf:()=>{const u=buildDxf();return String.fromCharCode.apply(null,u.slice(0,Math.min(u.length,60000)))},consAdvice:()=>consAdvice(),CONS,proLines:()=>proLines(),setPro:o=>{Object.assign(PROID,o);proSave();proFill()}};

/* ================= v29 : 6 espaces, projet express, tarifs des professionnels, jardin dans le temps, eau de pluie ================= */
/* --- 1. onglets regroupés en 6 espaces --- */
const TGRP=[['projet','🎯 Mon projet',['envies','projet'],['envies']],['terrain','🗺️ Mon terrain',['carte','synthese','climat','sol','soleil','patri'],['carte']],
 ['veg','🌿 Végétal',['massif','plantes','coherence','arbres','amenagements','pelouse','zones','potager','verger','jardinieres','rendu'],['massif']],
 ['amen','🧱 Aménagements',['fonct','cloture','demo','eau','arrosage','diy','machines'],['fonct']],['soin','🩺 Entretien et santé',['entretien','temps','ident','sante'],['entretien']],
 ['bud','💶 Budget et rapport',['budget','primes','pros','export'],['budget','export']]];
TABS.forEach(t=>{if(!TGRP.some(g=>g[2].includes(t)))TGRP[1][2].push(t)});
let TG=(()=>{try{return localStorage.getItem('plantania:tg')||''}catch(e){return''}})();
const grpOf=t=>(TGRP.find(g=>g[2].includes(t))||TGRP[1])[0];
{const nav=$('#tabs'),h=nav&&nav.querySelector('.tabhint');if(nav){const row=document.createElement('div');row.className='tabrow';while(nav.firstChild)row.appendChild(nav.firstChild);nav.appendChild(row);nav.classList.add('tabs29')}if(nav)nav.insertAdjacentHTML('afterbegin',`<div class="tgrp" id="tGroups" role="group" aria-label="Espaces">${TGRP.map(g=>`<button type="button" data-tg="${g[0]}" aria-pressed="false">${g[1]}</button>`).join('')}</div>`);if(h)h.textContent='Dans cet espace :'}
function grpVis(){const g=TGRP.find(x=>x[0]===TG),cur=curTabs();document.querySelectorAll('#tGroups [data-tg]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tg===TG)));
  document.querySelectorAll('#tabs [data-tab]').forEach(b=>{const id=b.dataset.tab;b.hidden=!!g&&!g[2].includes(id)&&!cur.includes(id);b.classList.toggle('tother',!!g&&!g[2].includes(id))})}
{const _at29=applyTabs;applyTabs=function(sel){_at29(sel);if(sel.length&&!(TGRP.find(x=>x[0]===TG)||[0,0,[]])[2].some(t=>sel.includes(t)))TG=grpOf(sel[sel.length-1]);try{localStorage.setItem('plantania:tg',TG)}catch(e){}grpVis()}}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tg]');if(!b)return;e.stopPropagation();TG=b.dataset.tg;const g=TGRP.find(x=>x[0]===TG);const sel=g[3].filter(t=>TABS.includes(t));applyTabs(oneTab?[sel[0]]:sel);const s=$('#'+sel[0]);if(s)s.scrollIntoView({behavior:'smooth',block:'start'})},true);
if(!TG)TG=grpOf(curTabs()[0]||'carte');grpVis();

/* --- 2. projet express (particuliers) : assistant en 4 étapes --- */
const EXW=[['massif','🌸','Des fleurs','Un massif fleuri toute l’année'],['arbre','🌳','Un arbre','Pour l’ombre, les fleurs ou l’automne'],['pelouse','⚽','Une pelouse','Pour jouer et se détendre'],['potager','🥕','Un potager','Légumes et aromatiques au soleil'],
 ['haie','🌿','Une haie','Intimité, abri pour les oiseaux'],['terrasse','🪑','Une terrasse','Contre la façade la plus ensoleillée'],['mare','💧','Une mare','Un point d’eau pour la faune'],['fruit','🍎','Des fruitiers','Pommes, poires, petits fruits']];
const EXA={auto:'✨',ang:'🌼',nat:'🍃',jap:'🎋',gra:'🔲',med:'☀️',eco:'🐝',viv:'🥬',ros:'🌹',nw:'🌾'};
const EXC=[['low','🪴','Le moins possible','Quelques heures par an'],['mid','🌿','Un peu chaque mois','Une demi-journée par mois'],['high','🧑‍🌾','J’adore jardiner','Un peu chaque semaine']];
const EXT=[['Où se trouve votre jardin ?','Tapez l’adresse et choisissez-la dans la liste.'],['Que voulez-vous faire sur ce terrain ?','Partir de zéro, modifier ce qui existe ou tout changer.'],['Que voulez-vous y faire ?','Choisissez une ou plusieurs envies.'],['Quel style vous ressemble ?','L’ambiance et le temps que vous voulez y consacrer.'],['Votre projet se prépare','Le site place chaque élément selon le soleil, le sol et la place.']];
const EX={step:1,pm:'create',addr:null,keep:false,want:new Set(),amb:'auto',care:'low',sugg:[],busy:false,done:null};
const hasDrawn=()=>!!(S.trees.length||S.shapes.length||S.plots.length||S.obs.length||S.bed||S.hedges.length||S.lawns.length||S.ponds.length||S.fruits.length||S.potagers.length||(S.amen||[]).length);
function exShell(){document.body.insertAdjacentHTML('beforeend',`<dialog id="expDlg" class="exdlg" aria-labelledby="exTitle"><div class="exhero"><div><span class="exkick">⚡ Projet express</span><h2 id="exTitle"></h2><p id="exSub"></p></div><button type="button" class="exx" data-ex="x" aria-label="Fermer">×</button></div>
  <ol class="exdots" aria-hidden="true">${[1,2,3,4,5].map(i=>`<li data-d="${i}"><span>${i}</span></li>`).join('')}</ol><div class="exbody" id="exBody"></div>
  <div class="exfoot"><button type="button" class="exback" data-ex="back">← Retour</button><button type="button" class="pri exnext" data-ex="next">Continuer →</button></div></dialog>`);
  const d=$('#expDlg');d.addEventListener('click',exClick);d.addEventListener('input',exInput);d.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='exQ'){e.preventDefault();if(EX.sugg[0])exPick(0)}});d.addEventListener('cancel',e=>{if(EX.busy)e.preventDefault()})}
function exOpenStep(){const d=$('#expDlg'),n=EX.step;$('#exTitle').textContent=EXT[n-1][0];$('#exSub').textContent=EXT[n-1][1];d.querySelectorAll('.exdots li').forEach(li=>{const i=+li.dataset.d;li.className=i<n?'done':i===n?'cur':''});
  const B=$('#exBody');
  if(n===1)B.innerHTML=`${S.lat!=null&&!EX.addr?`<button type="button" class="excard exkeep${EX.keep?' on':''}" data-ex="keep"><span class="exi">📍</span><span><b>Garder le terrain déjà placé</b><small>${S.parcel?'Parcelle '+esc(S.parcel.id||'')+' · ':''}${nf(S.lat,5)}, ${nf(S.lon,5)}</small></span></button><p class="exor">ou cherchez une autre adresse</p>`:''}
    <div class="exsearch"><span aria-hidden="true">🔎</span><input type="text" id="exQ" placeholder="Rue, numéro, commune" autocomplete="off" aria-label="Adresse du jardin" aria-controls="exSugg" value="${EX.addr?'':esc(EX.q||'')}"></div>
    ${EX.addr?`<div class="excard exsel on"><span class="exi">📍</span><span><b>${esc(EX.addr.l1)}</b><small>${esc(EX.addr.l2)}</small></span><button type="button" class="exlink" data-ex="chg">Changer</button></div>`:`<ul class="exsugg" id="exSugg" role="listbox">${EX.sugg.map((x,i)=>`<li><button type="button" data-sg="${i}"><b>${esc(x.l1)}</b><small>${esc(x.l2)}</small></button></li>`).join('')}</ul><p class="exhint" id="exMsg">${EX.msg||''}</p>`}
    <button type="button" class="exlink exgeo" data-ex="geo">📡 Utiliser ma position actuelle</button>`;
  if(n===2)B.innerHTML=`<div class="exgrid expm">${Object.entries(PM).map(([k,[i,t,d]])=>`<button type="button" class="excard${EX.pm===k?' on':''}" data-xpm="${k}" aria-pressed="${EX.pm===k}"><span class="exi">${i}</span><span><b>${t}</b><small>${d}</small></span><span class="exck" aria-hidden="true">✓</span></button>`).join('')}</div><p class="exhint">${EX.pm==='create'?'Le site repère quand même la maison et les arbres pour calculer les ombres.':'Le site repère la maison, les arbres, les haies et les clôtures : vous choisirez ensuite ce que vous gardez.'}</p>`;
  if(n===3)B.innerHTML=`<div class="exgrid">${EXW.map(([k,i,t,s])=>`<button type="button" class="excard${EX.want.has(k)?' on':''}" data-w="${k}" aria-pressed="${EX.want.has(k)}"><span class="exi">${i}</span><span><b>${t}</b><small>${s}</small></span><span class="exck" aria-hidden="true">✓</span></button>`).join('')}</div>`;
  if(n===4){const amb=ENVQ.find(q=>q.k==='amb').o;B.innerHTML=`<h3 class="exh">L’ambiance</h3><div class="exgrid exsmall">${amb.map(([k,l])=>`<button type="button" class="excard${EX.amb===k?' on':''}" data-a="${k}" aria-pressed="${EX.amb===k}"><span class="exi">${EXA[k]||'🌱'}</span><span><b>${esc(l)}</b></span></button>`).join('')}</div>
    <h3 class="exh">Le temps d’entretien</h3><div class="exseg">${EXC.map(([k,i,t,s])=>`<button type="button" class="excard${EX.care===k?' on':''}" data-c="${k}" aria-pressed="${EX.care===k}"><span class="exi">${i}</span><span><b>${t}</b><small>${s}</small></span></button>`).join('')}</div>`}
  if(n===5)B.innerHTML=`<ul class="exprog">${[['site','Terrain placé'],['parcel','Limites de la parcelle'],['bat','Existant : maison, arbres, haies…'],['props','Aménagements placés']].map(([k,t])=>`<li data-p="${k}" class="wait"><span class="exst" aria-hidden="true"></span><span><b>${t}</b><small></small></span></li>`).join('')}</ul><div id="exDone"></div>`;
  const back=d.querySelector('.exback'),next=d.querySelector('.exnext');back.hidden=n===1||n===5;next.hidden=n===5;next.textContent=n===4?'Créer mon projet ✨':'Continuer →';
  next.disabled=n===1?!(EX.addr||EX.keep):n===3?!EX.want.size:false;
  if(n===1&&!EX.addr)setTimeout(()=>{const q=$('#exQ');if(q)q.focus()},60)}
let exT=0,exTok=0;
function exInput(e){if(e.target.id!=='exQ')return;EX.q=e.target.value;EX.keep=false;const k=$('#expDlg .exkeep');if(k)k.classList.remove('on');$('#expDlg .exnext').disabled=true;clearTimeout(exT);const q=EX.q.trim();if(q.length<3){EX.sugg=[];exSugg();return}exT=setTimeout(()=>exGeocode(q),350)}
function exSugg(msg){const u=$('#exSugg');if(u)u.innerHTML=EX.sugg.map((x,i)=>`<li><button type="button" data-sg="${i}"><b>${esc(x.l1)}</b><small>${esc(x.l2)}</small></button></li>`).join('');const m=$('#exMsg');if(m)m.textContent=msg||''}
async function exGeocode(q){const tk=++exTok;exSugg('Recherche…');let R_=[];
  try{const r=await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=6&lang=fr&lat=50.6&lon=4.6`);if(r.ok)R_=((await r.json()).features||[]).map(f=>{const p=f.properties||{},st=[p.street||p.name,p.housenumber].filter(Boolean).join(' ');return{lat:f.geometry.coordinates[1],lon:f.geometry.coordinates[0],l1:st||p.name||p.city||'',l2:[[p.postcode,p.city||p.town||p.village||p.county].filter(Boolean).join(' '),p.country].filter(Boolean).join(', ')}}).filter(x=>x.l1)}catch(e){}
  if(!R_.length){try{const r=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&accept-language=fr&addressdetails=1&q=${encodeURIComponent(q)}`);if(r.ok)R_=(await r.json()).map(x=>{const a=x.address||{},st=[a.road||a.pedestrian||x.name,a.house_number].filter(Boolean).join(' ');return{lat:+x.lat,lon:+x.lon,l1:st||x.display_name.split(',')[0],l2:[[a.postcode,a.city||a.town||a.village||a.municipality].filter(Boolean).join(' '),a.country].filter(Boolean).join(', ')}})}catch(e){}}
  if(tk!==exTok)return;const seen=new Set();EX.sugg=R_.filter(x=>{const k=x.l1+'|'+x.l2;if(seen.has(k))return false;seen.add(k);return true}).slice(0,6);exSugg(EX.sugg.length?'':'Aucune adresse trouvée : vérifiez l’orthographe, ou ajoutez la commune.')}
function exPick(i){const x=EX.sugg[i];if(!x)return;EX.addr=x;EX.keep=false;exOpenStep()}
function exClick(e){const t=e.target.closest('button');if(!t)return;const a=t.dataset.ex;
  if(a==='x'){if(!EX.busy)$('#expDlg').close();return}
  if(t.dataset.sg!=null){exPick(+t.dataset.sg);return}
  if(a==='keep'){EX.keep=!EX.keep;EX.addr=null;exOpenStep();return}
  if(a==='chg'){EX.addr=null;exOpenStep();return}
  if(a==='geo'){const m=$('#exMsg');if(!navigator.geolocation){if(m)m.textContent='Position indisponible dans ce navigateur.';return}if(m)m.textContent='Localisation…';
    navigator.geolocation.getCurrentPosition(p=>{EX.addr={lat:p.coords.latitude,lon:p.coords.longitude,l1:'Ma position actuelle',l2:`précision ± ${Math.round(p.coords.accuracy)} m`};EX.keep=false;exOpenStep()},err=>{const m2=$('#exMsg');if(m2)m2.textContent='Position refusée ou indisponible.'},{enableHighAccuracy:true,timeout:15000});return}
  if(t.dataset.xpm){EX.pm=t.dataset.xpm;exOpenStep();return}
  if(t.dataset.w){const k=t.dataset.w;EX.want.has(k)?EX.want.delete(k):EX.want.add(k);t.classList.toggle('on');t.setAttribute('aria-pressed',String(EX.want.has(k)));$('#expDlg .exnext').disabled=!EX.want.size;return}
  if(t.dataset.a){EX.amb=t.dataset.a;$('#expDlg').querySelectorAll('[data-a]').forEach(b=>{b.classList.toggle('on',b===t);b.setAttribute('aria-pressed',String(b===t))});return}
  if(t.dataset.c){EX.care=t.dataset.c;$('#expDlg').querySelectorAll('[data-c]').forEach(b=>{b.classList.toggle('on',b===t);b.setAttribute('aria-pressed',String(b===t))});return}
  if(a==='back'){EX.step=Math.max(1,EX.step-1);exOpenStep();return}
  if(a==='next'){if(EX.step<4){EX.step++;exOpenStep()}else expRun();return}
  if(a==='map'||a==='res'){$('#expDlg').close();if(a==='map'){if(WZ.on)wizGo(1);else showTab('carte',true)}else{if(WZ.on)wizGo(4);else showTab(S.want.has('massif')?'massif':'projet',true)}try{const D=propDomain();if(D&&map.fitBounds)map.fitBounds(D,{padding:[30,30]})}catch(err){}}}
function expOpen(){if(!$('#expDlg'))exShell();if(!EX.busy){EX.step=1;EX.addr=null;EX.keep=S.lat!=null;EX.sugg=[];EX.q='';EX.msg='';EX.want=new Set([...S.want].filter(k=>EXW.some(w=>w[0]===k)));EX.amb=S.env&&S.env.amb||'auto';EX.care=S.env&&S.env.care||'low';EX.pm=S.pmode||(hasDrawn()&&exList().length?'modify':'create')}
  exOpenStep();const d=$('#expDlg');if(d.showModal&&!d.open)d.showModal();else d.setAttribute('open','')}
const wait29=(f,ms)=>new Promise(ok=>{const t0=Date.now(),it=setInterval(()=>{if(f()||Date.now()-t0>ms){clearInterval(it);ok(f())}},200)});
async function osmBuildings(lat,lon){const q=`[out:json][timeout:20];way["building"](around:90,${lat.toFixed(6)},${lon.toFixed(6)});out geom 60;`;
  for(const u of['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter']){const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);
    try{const r=await fetch(u,{method:'POST',body:'data='+encodeURIComponent(q),headers:{'content-type':'application/x-www-form-urlencoded'},signal:c.signal});if(!r.ok)continue;const j=await r.json();return(j.elements||[]).filter(w=>w.geometry&&w.geometry.length>3).map(w=>({pts:w.geometry.slice(0,-1).map(g=>[g.lat,g.lon]),tags:w.tags||{}}))}catch(e){}finally{clearTimeout(t)}}
  throw new Error('Service des bâtiments indisponible')}
async function expRun(){EX.step=5;exOpenStep();EX.busy=true;const st=(k,s,txt)=>{const li=$(`#exBody [data-p=${k}]`);if(!li)return;li.className=s;li.querySelector('small').textContent=txt||''};
  const W=[...EX.want],notes=[];let n=0;
  try{st('site','run','');
    if(!EX.keep&&EX.addr){if(hasDrawn()&&EX.pm!=='modify'){newProject();notes.push('Votre projet précédent est gardé dans « Mes projets ».')}setSite(EX.addr.lat,EX.addr.lon,true)}
    if(S.lat==null)throw new Error('Terrain non placé');st('site','ok',EX.addr?`${EX.addr.l1}${EX.addr.l2?', '+EX.addr.l2:''}`:'Terrain déjà placé');
    EXW.forEach(([k])=>{if(!W.includes(k)&&S.want.has(k))try{setWant(k,false)}catch(e){}});
    envApply({want:W,amb:EX.amb,care:EX.care},'express');
    st('parcel','run','Recherche dans le cadastre…');await wait29(()=>S.parcel||S.parcelErr,12000);
    if(S.plots.length){st('parcel','ok',`Limite déjà dessinée (${nf(areaLL(S.plots[0].pts),0)} m²)`)}
    else if(S.parcel){const id=++itemId;S.plots.push({id,pts:S.parcel.ring.map(([x,y])=>[y,x]).slice(0,-1),name:'Parcelle'});initGeom(id);st('parcel','ok',`Parcelle ${S.parcel.id||''} · ${nf(areaLL(S.plots[0].pts),0)} m²`)}
    else{const mp=mPer(S.lat),h=12.5,P=[[-h,-h],[h,-h],[h,h],[-h,h]].map(([x,y])=>[S.lat+y/111320,S.lon+x/mp]),id=++itemId;S.plots.push({id,pts:P,name:'Terrain approximatif'});initGeom(id);st('parcel','warn','Parcelle introuvable : terrain approximatif de 25 × 25 m, à ajuster sur la carte');notes.push('Ajustez la limite du terrain sur la carte (outil « Modifier la forme »).')}
    st('bat','run','Cartes publiques et relief…');S.pmode=EX.pm;renderPm();
    try{let L_=await detRun((k,s_,t)=>{if(s_==='run')st('bat','run',t)});if(aiReady()&&['wal','vla','bxl'].includes(regionKey())){st('bat','run','L’IA vérifie la photo aérienne…');DET.list=L_;try{await detAI()}catch(e){}L_=DET.list.filter(c=>c.cat!=='shrub');try{detLayer.clearLayers()}catch(e){}}const acc=L_.filter(c=>c.on);detAccept(acc);const nb=acc.filter(c=>c.cat==='bat').length,nt=acc.filter(c=>c.cat==='tree').length,no=acc.length-nb-nt;
      if(acc.length)st('bat','ok',[nb?`${nb} bâtiment${nb>1?'s':''}`:'',nt?`${nt} arbre${nt>1?'s':''}`:'',no?`${no} autre${no>1?'s':''} (haies, clôtures, allées…)`:''].filter(Boolean).join(', ')+(acc.length>1?' ajoutés':' ajouté')+' à l’existant');
      else{st('bat','warn','Rien trouvé : dessinez la maison pour des ombres exactes');notes.push('Dessinez la maison dans « 1. L’existant » : les ombres et la terrasse en dépendent.')}
      const left=L_.length-acc.length;if(left)notes.push(`${left} élément${left>1?'s':''} incertain${left>1?'s':''} non ajouté${left>1?'s':''} : relancez « 🔎 Détecter l’existant » sur la carte pour les vérifier.`)}
    catch(e){st('bat','warn','Services indisponibles : dessinez la maison sur la carte');notes.push('Dessinez la maison dans « 1. L’existant ».')}
    if(EX.pm==='redo'){const n=redoAll(false);if(n)notes.push(`${n} élément${n>1?'s':''} existant${n>1?'s':''} à retirer (bâtiments et arbres gardés) : ajustez dans « Que devient l’existant ? » sous la carte.`)}
    if(EX.pm==='modify')notes.push('Choisissez ce que vous gardez, transformez ou retirez dans « Que devient l’existant ? », sous la carte.');
    st('props','run','Calcul du soleil et de la place libre…');await new Promise(ok=>setTimeout(ok,60));S.samples=null;
    S.phase='create';applyPhase();runProps();await new Promise(ok=>setTimeout(ok,200));const add=$('#propBox [data-pa=add]');const P=(typeof PROP19!=='undefined'&&PROP19&&PROP19.props)||[];
    const labs={};P.forEach(p=>{labs[p.lab]=(labs[p.lab]||0)+1});n=P.length;if(add&&n)add.click();
    itemsChanged(true);sunUpdate();saveNow(true);
    const miss=W.filter(k=>!P.some(p=>p.w===k||(k==='arbre'&&p.k==='tree')));
    if(n)st('props','ok',`${n} élément${n>1?'s':''} placé${n>1?'s':''}`);else st('props','warn','Pas de place libre trouvée : dessinez vos aménagements sur la carte');
    if(miss.length&&n)notes.push(`Pas trouvé de place pour : ${miss.map(k=>(EXW.find(w=>w[0]===k)||[0,0,k])[2].toLowerCase()).join(', ')}. Vous pouvez les dessiner vous-même.`);
    $('#exDone').innerHTML=`<div class="exresult"><h3>${n?'🎉 Votre premier projet est prêt':'Votre terrain est prêt'}</h3>${n?`<div class="exchips">${Object.entries(labs).map(([l,c])=>`<span>${c>1?c+' × ':''}${esc(l)}</span>`).join('')}</div>`:''}
      ${notes.length?`<ul class="exnotes">${notes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}<p class="small">Tout reste modifiable : cliquez un élément sur la carte pour le déplacer, le redimensionner ou le supprimer.</p>
      <div class="exfoot2"><button type="button" data-ex="map">🗺️ Voir sur la carte</button><button type="button" class="pri" data-ex="res">Voir mes plantes et résultats →</button></div></div>`;
    $('#exTitle').textContent=n?'C’est prêt !':'Presque prêt';$('#exSub').textContent='Voici ce qui a été préparé pour vous.';
  }catch(e){console.warn(e);$('#exDone').innerHTML=`<div class="exresult"><h3>Un problème est survenu</h3><p>${esc(e.message||String(e))}</p><div class="exfoot2"><button type="button" data-ex="back">← Revenir</button></div></div>`;const b=$('#expDlg .exback');if(b)b.hidden=false}
  finally{EX.busy=false}}
{const ml=$('#menuList');if(ml)ml.insertAdjacentHTML('afterbegin','<button type="button" id="mExpress">⚡ Projet express</button>');const b=$('#mExpress');if(b)b.addEventListener('click',()=>{$('#menuList').hidden=true;$('#menuBtn').setAttribute('aria-expanded','false');expOpen()})}
{const ev=$('#envies .in .shead');if(ev)ev.insertAdjacentHTML('afterend','<div class="card expcard"><span class="exi">⚡</span><div><b>Pressé ?</b><span class="small"> Trois questions et un premier projet complet est dessiné pour vous, selon le soleil et la place.</span></div><button type="button" class="pri" id="expOpenB">Projet express</button></div>');document.addEventListener('click',e=>{if(e.target.id==='expOpenB')expOpen()})}
{const _wh29=welHtml;welHtml=function(a){let h=_wh29(a);if(a==='pub')h=h.replace('<button type="button" data-wt="1">','<button type="button" data-wexp="1">⚡ Projet express (2 minutes)</button><button type="button" data-wt="1">');return h}}
document.addEventListener('click',e=>{if(e.target.closest('[data-wexp]')){try{welClose(false)}catch(err){}setTimeout(expOpen,150)}});

/* --- 3. tarifs du professionnel et prix pour le client --- */
PROID.t=PROID.t||{};
{const pc=$('#proCard');if(pc)pc.insertAdjacentHTML('beforeend',`<h5 class="proth">Mes tarifs</h5><div class="frow"><label>Taux horaire jardinier (€ HTVA)<input type="number" min="0" step="1" data-pt="rate"></label><label>Taux horaire maçon ou entrepreneur (€ HTVA)<input type="number" min="0" step="1" data-pt="macon"></label><label>Marge sur fournitures (%)<input type="number" min="0" max="200" step="1" data-pt="marge"></label><label>Déplacement et installation de chantier (€ HTVA)<input type="number" min="0" step="10" data-pt="depl"></label><label>Validité de l’offre (jours)<input type="number" min="1" step="1" data-pt="valid"></label><label>Acompte à la commande (%)<input type="number" min="0" max="100" step="5" data-pt="acompte"></label></div>
  <label class="ck"><input type="checkbox" data-pt="use"> Utiliser mes tarifs pour tous les budgets</label><label class="ck"><input type="checkbox" data-pt="client"> Rapport destiné à mon client : n’afficher que mon prix (sans « je fais moi-même »), en HTVA et TVAC, avec mes conditions</label>
  <p class="small">Les taux remplacent ceux de l’onglet Budget. Le prix client utilise le milieu de chaque fourchette, arrondi.</p>`)}
function proTFill(){document.querySelectorAll('[data-pt]').forEach(i=>{const v=PROID.t[i.dataset.pt];if(i.type==='checkbox')i.checked=!!v;else i.value=v??''})}
const proT=()=>AUD==='pro'&&PROID.t&&PROID.t.use;const proClient=()=>AUD==='pro'&&PROID.t&&PROID.t.client;
function proTApply(){if(!proT())return;const t=PROID.t;if(+t.rate>0)PRICE.rate[2]=PRICE.rate[3]=+t.rate;if(+t.macon>0)PRICE.macon[2]=PRICE.macon[3]=+t.macon;try{localStorage.setItem('plantania:prices',JSON.stringify(PRICE))}catch(e){}}
$('#export').addEventListener('change',e=>{const k=e.target.dataset.pt;if(!k)return;PROID.t[k]=e.target.type==='checkbox'?e.target.checked:(e.target.value===''?'':+e.target.value);proSave();proTApply();try{renderBudget()}catch(err){}try{renderFonc()}catch(err){}try{renderDemo()}catch(err){}try{renderTrees()}catch(err){}});
proTFill();proTApply();
{const _bl29=budgetLines;budgetLines=function(){const L_=_bl29();if(proT()&&+PROID.t.depl>0&&L_.length){const d=+PROID.t.depl*1.21;L_.push({k:'depl',t:'Déplacement et installation de chantier',sup:[0,0],vat:21,qtxt:'forfait',rent:[0,0],hDiy:0,hPro:0,fix:{diy:[0,0],pro:[d,d],lab:[d,d]}})}return L_}}
{const _bt29=budgetTotals;budgetTotals=function(L_){const T=_bt29(L_);const m=proT()?(+PROID.t.marge||0)/100:0;if(m>0)L_.forEach(x=>{if(x.fix||!x.sup)return;const dlt=[TTC(x.sup[0]*m,21),TTC(x.sup[1]*m,21)];x.pro=add2(x.pro,dlt);T.pro=add2(T.pro,dlt)});return T}}
{const _vs29=v4Sections;v4Sections=function(){const o=_vs29();try{if(!proClient())return o;const i=o.findIndex(s=>s.title==='BUDGET ESTIMATIF');if(i<0)return o;const L_=budgetLines(),T=budgetTotals(L_),mid=a=>Math.round((a[0]+a[1])/2/5)*5,t=PROID.t;
   const rows=L_.map(x=>{const ttc=mid(x.pro),ht=Math.round(ttc/1.21);return[x.t,x.qtxt,nf(ht)+' €',nf(ttc-ht)+' €',nf(ttc)+' €']}),ttc=mid(T.pro),ht=Math.round(ttc/1.21);rows.push(['Total','',nf(ht)+' €',nf(ttc-ht)+' €',nf(ttc)+' €']);
   const cond=[`Prix établi par ${PROID.name||'votre professionnel'} sur base de ${nf(PRICE.rate[2])} €/h HTVA (jardinier)${PRICE.macon?` et ${nf(PRICE.macon[2])} €/h HTVA (maçon ou entrepreneur)`:''}.`,t.valid?`Offre valable ${t.valid} jours à partir du ${new Date().toLocaleDateString('fr-BE')}.`:'',t.acompte?`Acompte de ${t.acompte} % à la commande, soit ${nf(Math.round(ttc*t.acompte/100))} € TVAC.`:'','TVA 21 % sur la main-d’œuvre et les fournitures posées ; un taux réduit (6 %) peut s’appliquer pour certains travaux à une habitation de plus de 10 ans.','Quantités établies sur plan : les prix définitifs seront confirmés après visite du chantier.'].filter(Boolean);
   o[i]={title:'PROPOSITION DE PRIX',intro:`Montant total : ${nf(ht)} € HTVA, soit ${nf(ttc)} € TVAC.`,tables:[{head:['Poste','Quantités','Prix HTVA','TVA','Prix TVAC'],rows,w:[3600,4600,2200,1800,2638]}],bullets:cond,bh:'Conditions'}}catch(e){console.warn(e)}return o}}
{const _rh29=reportHtml;reportHtml=function(R){let h=_rh29(R);if(proClient())h=h.replace(/Je fais moi-même : [^<]*?· /g,'');return h}}

/* --- 4. le jardin dans le temps --- */
const FAST29=/^(Betula|Salix|Alnus|Populus|Metasequoia|Acer (pseudoplatanus|platanoides|rubrum|campestre)|Prunus (avium|padus|cerasifera)|Catalpa|Paulownia|Liriodendron|Sorbus aucuparia)/,SLOW29=/^(Quercus|Fagus|Taxus|Ginkgo|Acer (griseum|palmatum)|Parrotia|Cornus|Magnolia|Davidia|Styrax|Ilex|Cercis|Olea|Pinus)/;
const tauOf=l=>FAST29.test(l)?7:SLOW29.test(l)?18:11,rateOf=l=>FAST29.test(l)?0.8:SLOW29.test(l)?0.35:0.5;
const YRS=[0,1,2,3,5,10,15,20];let YR29=5;
function grow(H,h0,t,tau,rate){return Math.min(H,h0+(H-h0)*(1-Math.exp(-t/tau)),rate?h0+rate*t:1e9)}
function timeRows(y){const R=[];
  S.trees.forEach(t=>{const C=t._ch||tChoose(t),h0=Math.min(C.h,T0H[t.size]||3),h=grow(C.h,h0,y,tauOf(C.p.l),rateOf(C.p.l)),w=C.W*h/C.h;R.push({k:'tree',pts:t.pts[0],n:`${tName(t)} : ${C.name}`,h,w,txt:`${nf(h,1)} m de haut, couronne ${nf(w,1)} m`,pct:h/C.h})});
  S.fruits.forEach((f,i)=>{const fo=fruitForme(f),h=grow(fo.h,Math.min(fo.h,1.8),y,6),w=fo.sp*h/fo.h;R.push({k:'fruit',pts:[f.lat,f.lng],n:`${FRUITS[f.sp].n} ${i+1}`,h,w,txt:y<3?`${nf(h,1)} m, premières fleurs`:y<5?`${nf(h,1)} m, premières récoltes`:`${nf(h,1)} m, en pleine production`,pct:h/fo.h})});
  S.hedges.forEach((hd,i)=>{const H=hd.h||2,h=Math.min(H,0.6+0.45*y);R.push({k:'hedge',n:`Haie ${i+1}`,h,txt:h>=H?`${nf(H,1)} m : hauteur voulue atteinte, taille d’entretien`:`${nf(h,1)} m (objectif ${nf(H,1)} m)`,pct:h/H})});
  if(S.bed){const c=Math.round(100*(1-Math.exp(-y/1.4)));R.push({k:'bed',n:'Massif',txt:y===0?'Plantes espacées, sol paillé':c>=95?'Sol entièrement couvert, divisez les vivaces trop grandes tous les 3 à 5 ans':`${c} % du sol couvert`,pct:c/100})}
  S.lawns.forEach((l,i)=>R.push({k:'lawn',n:`Pelouse ${i+1}`,txt:y===0?'Semis ou placage':y<1?'Première tonte à 8–10 cm':'Gazon dense et praticable',pct:Math.min(1,y)}));
  (S.zones||[]).filter(z=>z.type==='foret'||z.kind==='z_foret'||/for/.test(z.type||'')).forEach((z,i)=>R.push({k:'forest',n:`Micro-forêt ${i+1}`,txt:y<2?'Jeunes plants, désherbage et arrosage':y<4?'La canopée se ferme, plus d’entretien':`Forêt autonome, ≈ ${nf(Math.min(12,1.5+1.1*y),0)} m de haut`,pct:Math.min(1,y/4)}));
  S.ponds.forEach((p,i)=>R.push({k:'pond',n:`Mare ${i+1}`,txt:y<1?'Eau claire, plantes en place':y<3?'Plantes installées, premières libellules et grenouilles':'Écosystème équilibré, curage léger tous les 5 ans',pct:Math.min(1,y/3)}));
  return R}
function timeSvg(y){const G=planGeom();if(!G)return'';const W=G.x1-G.x0,H=G.y1-G.y0,pad=1,X=p=>(p[0]-G.x0).toFixed(2),Y=p=>(G.y1-p[1]).toFixed(2),mp=mPer(G.o[0]),toM=p=>[(p[1]-G.o[1])*mp,(p[0]-G.o[0])*111320];
  let s='';G.items.forEach(i=>{if(i.r)return;const d=i.m.map((p,j)=>(j?'L':'M')+X(p)+' '+Y(p)).join('')+(i.closed?'Z':'');s+=`<path d="${d}" fill="${i.closed&&i.fill?i.col:'none'}" fill-opacity="${i.fill||0}" stroke="${i.col}" stroke-width="${i.closed?0.12:0.25}"/>`});
  const R=timeRows(y);R.filter(r=>r.pts).forEach(r=>{const m=toM(r.pts);s+=`<circle cx="${X(m)}" cy="${Y(m)}" r="${Math.max(0.3,r.w/2).toFixed(2)}" fill="${r.k==='fruit'?'#e57373':'#43a047'}" fill-opacity=".35" stroke="${r.k==='fruit'?'#c62828':'#1b5e20'}" stroke-width=".12"/><circle cx="${X(m)}" cy="${Y(m)}" r=".15" fill="#3e2723"/>`});
  if(S.bed&&S.bed.ll){const c=R.find(r=>r.k==='bed');s+=`<path d="${S.bed.ll.map((p,j)=>(j?'L':'M')+X(toM(p))+' '+Y(toM(p))).join('')}Z" fill="#9c6ade" fill-opacity="${(0.1+0.6*(c?c.pct:0)).toFixed(2)}" stroke="#7b1fa2" stroke-width=".15"/>`}
  S.hedges.forEach(hd=>{const r=R.find(x=>x.k==='hedge');s+=`<path d="${hd.pts.map((p,j)=>(j?'L':'M')+X(toM(p))+' '+Y(toM(p))).join('')}" fill="none" stroke="#2e7d32" stroke-opacity=".75" stroke-width="${Math.max(0.3,Math.min(1.5,0.4+0.15*y)).toFixed(2)}" stroke-linecap="round"/>`});
  return `<svg class="tsvg" viewBox="${-pad} ${-pad} ${(W+2*pad).toFixed(2)} ${(H+2*pad).toFixed(2)}" role="img" aria-label="Plan du jardin dans ${y} ans">${s}</svg>`}
const timeLayer=L.layerGroup?L.layerGroup().addTo(map):null;
function timeMap(y,on){if(!timeLayer)return;timeLayer.clearLayers();if(!on)return;timeRows(y).filter(r=>r.pts&&r.w).forEach(r=>{try{L.circle(r.pts,{radius:r.w/2,color:'#6d4c41',weight:1.5,dashArray:'3 4',fillColor:'#8bc34a',fillOpacity:.2,interactive:false}).addTo(timeLayer)}catch(e){}})}
function renderTime(){const box=$('#timeBox');if(!box)return;if(!(S.trees.length||S.fruits.length||S.hedges.length||S.bed||S.lawns.length||S.ponds.length||(S.zones||[]).length)){box.innerHTML='<div class="card"><p>Dessinez d’abord des arbres, une haie, un massif ou une mare : vous verrez ici comment ils grandissent.</p></div>';timeMap(0,false);return}
  const y=YR29,R=timeRows(y);box.innerHTML=`<div class="card"><div class="tslider"><label for="yrSl"><b>${y===0?'À la plantation':`Dans ${y} an${y>1?'s':''}`}</b></label><input type="range" id="yrSl" min="0" max="${YRS.length-1}" step="1" value="${YRS.indexOf(y)}"><span class="small">${YRS.map(v=>v===0?'0':v).join(' · ')} ans</span></div>
   <div class="tgrid2"><div>${timeSvg(y)}<p class="small muted">Vue de dessus : couronnes des arbres, couverture du massif et épaisseur des haies à cette date.</p></div><table class="stack"><tbody>${R.map(r=>`<tr><td><b>${esc(r.n)}</b></td><td>${esc(r.txt)}</td></tr>`).join('')}</tbody></table></div>
   <div class="chips"><label class="ck"><input type="checkbox" id="yrMap"${timeLayer&&timeLayer.getLayers&&timeLayer.getLayers().length?' checked':''}> Afficher ces couronnes sur la carte</label><button type="button" id="yrSun">Calculer l’ensoleillement à cette date</button></div>
   <p class="small">Croissance moyenne pour un sol et un climat favorables : un arbre pousse plus vite les premières années puis ralentit. Les essences à croissance rapide (bouleau, saule, érables) atteignent la moitié de leur taille en 5 à 7 ans ; les chênes et hêtres en 15 à 20 ans.</p></div>`}
$('#temps').addEventListener('input',e=>{if(e.target.id==='yrSl'){YR29=YRS[+e.target.value];const m=$('#yrMap');const on=m&&m.checked;renderTime();timeMap(YR29,on);const m2=$('#yrMap');if(m2)m2.checked=on}});
$('#temps').addEventListener('change',e=>{if(e.target.id==='yrMap')timeMap(YR29,e.target.checked)});
$('#temps').addEventListener('click',e=>{if(e.target.id==='yrSun'){S.futShade='year';S.futYear=YR29;document.querySelectorAll('[data-fut]').forEach(s=>{if(![...s.options].some(o=>o.value==='year'))s.insertAdjacentHTML('beforeend','<option value="year">Année choisie (« Le jardin dans le temps »)</option>');s.value='year'});S.samples=null;sunUpdate();saveNow(true);showTab('soleil',true);toast(`Ensoleillement calculé avec la taille des arbres dans ${YR29} an(s).`)}});
FUTL.year='Année choisie (« Le jardin dans le temps »)';
{const _ta29=treeAtAge;treeAtAge=function(t){if(S.futShade!=='year')return _ta29(t);const C=t._ch||tChoose(t),h0=Math.min(C.h,T0H[t.size]||3),h=grow(C.h,h0,S.futYear||5,tauOf(C.p.l),rateOf(C.p.l));return{h,w:Math.max(0.6,C.W*h/C.h)}}}
{const _ser29=serialize;serialize=function(){const d=_ser29();d.set.futYear=S.futYear;d.set.water=S.water;return d}}
{const _rs29=restoreSettings;restoreSettings=function(t){_rs29(t);if(t&&t.futShade==='year'){S.futShade='year';S.futYear=+t.futYear||5}if(t&&t.water&&typeof t.water==='object')S.water={...W0,...t.water}}}
{const _at29b=applyTabs;applyTabs=function(sel){_at29b(sel);if(sel.includes('temps'))renderTime();else timeMap(0,false);if(sel.includes('eau'))renderWater()}}
{const _ic29=itemsChanged;itemsChanged=function(a){_ic29(a);if(!$('#temps').classList.contains('tabhide'))renderTime();if(!$('#eau').classList.contains('tabhide'))renderWater()}}
{const _vs29b=v4Sections;v4Sections=function(){const o=_vs29b();try{const R0=timeRows(0);if(R0.length){const ys=[1,5,10,20],rows=R0.map((r,i)=>[r.n,...ys.map(y=>timeRows(y)[i].txt)]);const i=o.findIndex(s=>s.title==='BUDGET ESTIMATIF'||s.title==='PROPOSITION DE PRIX');const sec={title:'LE JARDIN DANS LE TEMPS',intro:'Comment le jardin évolue après la plantation (croissance moyenne, sol et climat favorables).',tables:[{head:['Élément','Dans 1 an','Dans 5 ans','Dans 10 ans','Dans 20 ans'],rows,w:[3000,2950,2950,2950,2988]}]};i>=0?o.splice(i,0,sec):o.push(sec)}}catch(e){console.warn(e)}return o}}

/* --- 5. eau de pluie et besoins d’arrosage --- */
const W0={roof:null,rtype:'tuile',pct:100,lawn:false,pers:0,wc:true,lav:true,tank:false,ttype:'auto'};S.water={...W0,...(S.water||{})};
const RTYP={tuile:['Tuiles ou ardoises',0.9],metal:['Métal (zinc, bac acier)',0.95],plat:['Toit plat (roofing, EPDM)',0.85],grav:['Toit plat lesté de gravier',0.6],vert:['Toiture verte',0.3]};
const TTYP={tonneau:['Tonneaux ou cuve aérienne (300 L à 1 m³)',V=>{const n=Math.max(1,Math.ceil(V/0.3));return[n*60+50,n*150+150]},[0,0],1],pe:['Cuve enterrée en polyéthylène',V=>[400+150*V,700+260*V],[800,2000],0],beton:['Citerne enterrée en béton',V=>[500+120*V,900+210*V],[900,2400],0]};
const ttypeOf=W=>S.water.ttype==='auto'||!S.water.ttype?(W.rec<=1?'tonneau':W.rec<=6?'pe':'beton'):S.water.ttype;
const ETB=[7,13,31,55,85,98,104,85,52,27,10,6],PB=[70,58,62,52,62,72,74,80,66,70,72,80],MOS=['J','F','M','A','M','J','J','A','S','O','N','D'];
function roofArea(){const B=S.shapes.filter(s=>s.kind==='obsPoly'&&(!s.nat||s.nat==='bat'));return Math.round(B.reduce((a,s)=>a+areaLL(s.pts),0))}
function waterCalc(){const w=S.water,cl=S.clim,P=cl&&cl.p&&cl.p.every(v=>v!=null)?cl.p:PB,E=cl&&cl.et0&&cl.et0.every(v=>v!=null)?cl.et0:ETB,roof=(w.roof!=null&&w.roof!==''?+w.roof:roofArea())*(w.pct/100),cf=RTYP[w.rtype][1];
  const els=[];const A=(n,a,kc)=>{if(a>0)els.push([n,a,kc])};if(S.bed&&S.bed.ll)A('Massif',areaLL(S.bed.ll),0.5);S.potagers.forEach((p,i)=>A(`Potager ${i+1}`,areaLL(p.pts),1));S.lawns.forEach((p,i)=>{if(w.lawn)A(`Pelouse ${i+1}`,areaLL(p.pts),0.7)});
S.ponds.forEach((p,i)=>A(`Mare ${i+1} (évaporation)`,areaLL(p.pts),1.05));
  const young=S.trees.length+S.fruits.length+S.hedges.reduce((a,h)=>a+Math.ceil(lenLL(h.pts)*2),0);
  const sup=P.map(p=>roof*cf*p*0.9/1000),gar=P.map((p,m)=>els.reduce((a,[n,ar,kc])=>a+ar*Math.max(0,kc*E[m]-0.75*p)/1000,0)+(m>=4&&m<=8?young*0.04*4.3:0)),dom=P.map((p,m)=>w.pers*((w.wc?25:0)+(w.lav?15:0))*[31,28,31,30,31,30,31,31,30,31,30,31][m]/1000),need=gar.map((g,m)=>g+dom[m]);
  const sim=V=>{let st=V/2,used=0,tot=0;for(let k=0;k<36;k++){const m=k%12;st=Math.min(V,st+sup[m]);const u=Math.min(st,need[m]);st-=u;if(k>=12){used+=u;tot+=need[m]}}return tot?used/tot:1};
  const vols=[0.3,0.6,1,2,3,5,7.5,10,15,20],cov=vols.map(v=>[v,sim(v)]),best=cov[cov.length-1][1],rec=(cov.find(([v,c])=>c>=Math.min(0.95,best-0.03))||cov[cov.length-1])[0];
  return{roof,cf,P,E,sup,gar,dom,need,els,young,cov,rec,recC:cov.find(c=>c[0]===rec)[1],sumS:sup.reduce((a,b)=>a+b,0),sumG:gar.reduce((a,b)=>a+b,0),sumD:dom.reduce((a,b)=>a+b,0),src:cl&&cl.p?'climat 1995–2024 du site (Open-Meteo)':'moyennes belges'}}
function waterChart(W){const mx=Math.max(...W.sup,...W.need,0.01),bw=10,h=90,X=i=>8+i*26;return `<svg class="wchart" viewBox="0 0 320 120" role="img" aria-label="Eau récoltée et besoins par mois">${W.sup.map((v,i)=>`<rect x="${X(i)}" y="${(h-v/mx*h+10).toFixed(1)}" width="${bw}" height="${(v/mx*h).toFixed(1)}" fill="#4f8fc0"/><rect x="${X(i)+bw+1}" y="${(h-W.need[i]/mx*h+10).toFixed(1)}" width="${bw}" height="${(W.need[i]/mx*h).toFixed(1)}" fill="#e3a018"/><text x="${X(i)+bw}" y="114" font-size="8" text-anchor="middle" fill="currentColor">${MOS[i]}</text>`).join('')}</svg><p class="small"><span class="lg" style="background:#4f8fc0"></span> eau récoltée <span class="lg" style="background:#e3a018"></span> besoins (m³ par mois)</p>`}
function renderWater(){const box=$('#waterBox');if(!box)return;const w=S.water,W=waterCalc(),ra=roofArea(),tk=ttypeOf(W),T=TTYP[tk],tc=T[1](Math.max(0.3,W.rec)),reg=regionKey()||'';
  box.innerHTML=`<div class="card"><div class="frow"><label>Toiture raccordée (m² au sol)<input type="number" min="0" step="1" data-w="roof" value="${w.roof!=null&&w.roof!==''?w.roof:''}" placeholder="${ra?ra+' (bâtiments dessinés)':'à indiquer'}"></label><label>Part raccordée (%)<input type="number" min="0" max="100" step="5" data-w="pct" value="${w.pct}"></label><label>Type de toit<select data-w="rtype">${Object.entries(RTYP).map(([k,v])=>`<option value="${k}"${w.rtype===k?' selected':''}>${v[0]}</option>`).join('')}</select></label><label>Personnes dans la maison (toilettes, lessive)<input type="number" min="0" max="12" step="1" data-w="pers" value="${w.pers}"></label></div>
   <div class="chips"><label class="ck"><input type="checkbox" data-w="lawn"${w.lawn?' checked':''}> Arroser la pelouse l’été</label><label class="ck"><input type="checkbox" data-w="wc"${w.wc?' checked':''}> Toilettes à l’eau de pluie</label><label class="ck"><input type="checkbox" data-w="lav"${w.lav?' checked':''}> Lessive à l’eau de pluie</label></div></div>
   <div class="grid2 btot"><div class="card"><h4>Eau récoltée</h4><p class="big">${nf(W.sumS,1)} m³ par an</p><p class="small">${nf(W.roof,0)} m² de toit × ${nf(W.P.reduce((a,b)=>a+b,0),0)} mm de pluie × ${nf(W.cf,2)} (${esc(RTYP[w.rtype][0].toLowerCase())}) × 0,9 (filtre)</p></div>
   <div class="card"><h4>Besoins</h4><p class="big">${nf(W.sumG+W.sumD,1)} m³ par an</p><p class="small">Jardin : ${nf(W.sumG,1)} m³ (surtout de mai à août)${W.sumD?` · maison : ${nf(W.sumD,1)} m³`:''}</p></div></div>
   <div class="card"><h4>Citerne conseillée : ${W.rec<1?nf(W.rec*1000,0)+' L':nf(W.rec,1)+' m³'}</h4><p>Elle couvre environ <b>${Math.round(W.recC*100)} %</b> des besoins. ${W.recC<0.7?'Le toit ne récolte pas assez pour tout couvrir : réduisez l’arrosage (paillage, plantes sobres) ou raccordez une plus grande surface.':'Au-delà, une plus grande citerne n’apporte presque rien.'}</p>${waterChart(W)}
   <table class="stack small"><thead><tr><th>Volume</th>${W.cov.map(c=>`<th>${c[0]<1?nf(c[0]*1000,0)+' L':nf(c[0],1)+' m³'}</th>`).join('')}</tr></thead><tbody><tr><td>Besoins couverts</td>${W.cov.map(c=>`<td${c[0]===W.rec?' class="hl"':''}>${Math.round(c[1]*100)} %</td>`).join('')}</tr></tbody></table>
   <p class="small muted">Calcul mois par mois sur ${esc(W.src)}. Besoins du jardin : évapotranspiration moins 75 % de la pluie, selon les surfaces dessinées${W.young?` ; ${W.young} jeune(s) arbre(s) ou plant(s) de haie arrosés 40 L par semaine les deux premiers étés`:''}.</p></div>
   <div class="card"><h4>Réalisation</h4><div class="frow"><label>Type de stockage<select data-w="ttype"><option value="auto"${w.ttype==='auto'?' selected':''}>Conseillé : ${esc(T[0].toLowerCase())}</option>${Object.entries(TTYP).map(([k,v])=>`<option value="${k}"${w.ttype===k?' selected':''}>${v[0]}</option>`).join('')}</select></label><label class="ck"><input type="checkbox" data-w="tank"${w.tank?' checked':''}> L’ajouter au budget</label></div>
   <ul class="small"><li>Prix indicatifs pour ${W.rec<1?nf(W.rec*1000,0)+' L':nf(W.rec,1)+' m³'} : ${esc(T[0].toLowerCase())}, fourniture ${nf(Math.round(tc[0]/10)*10)} à ${nf(Math.round(tc[1]/10)*10)} €${T[2][1]?`, terrassement et pose ${nf(T[2][0])} à ${nf(T[2][1])} €, pompe 200 à 600 €, filtre 100 à 300 €`:', robinet et collecteur de gouttière compris'}.</li>
   <li>Trop-plein : dirigez-le vers un jardin de pluie, une noue ou un puits d’infiltration plutôt qu’à l’égout.</li><li>Une citerne est souvent imposée pour les constructions neuves ou les grosses rénovations${reg==='bxl'?' (Bruxelles : en général 33 L par m² de toiture)':reg==='vla'?' (Flandre : règlement sur les eaux pluviales)':''} : vérifiez auprès de votre commune, qui accorde parfois une prime.</li><li>L’eau de pluie n’est pas potable : réseau séparé et clairement identifié, sans raccordement à l’eau de ville.</li></ul></div>`}
$('#eau').addEventListener('change',e=>{const k=e.target.dataset.w;if(!k)return;const v=e.target.type==='checkbox'?e.target.checked:e.target.type==='number'?(e.target.value===''?null:Math.max(0,+e.target.value)):e.target.value;S.water[k]=k==='pct'?Math.min(100,v??100):k==='pers'?(v||0):v;renderWater();try{renderBudget()}catch(err){}saveNow(true)});
{const _bl29b=budgetLines;budgetLines=function(){const L_=_bl29b();if(S.water&&S.water.tank){const W=waterCalc(),tk=ttypeOf(W),T=TTYP[tk],V=Math.max(0.3,W.rec),c=T[1](V),sup=T[3]?c:[c[0]+300,c[1]+900],pose=T[2];
  L_.push({k:'eau',t:'Récupération de l’eau de pluie',sup,vat:21,qtxt:`${T[0]} : ${V<1?nf(V*1000,0)+' L':nf(V,1)+' m³'}${T[3]?'':', pompe et filtre'}`,rent:[0,0],hDiy:T[3]?2:24,hPro:T[3]?1:12,fix:pose[1]?{diy:[TTC(sup[0],21)+TTC(pose[0]*0.6,21),TTC(sup[1],21)+TTC(pose[1]*0.6,21)],pro:[TTC(sup[0],21)+TTC(pose[0],21),TTC(sup[1],21)+TTC(pose[1],21)],lab:[TTC(pose[0],21),TTC(pose[1],21)]}:undefined})}return L_}}
WANTS.push(['eau','Récupérer l’eau de pluie','Citerne dimensionnée selon le toit et l’arrosage',null]);{const o=ENVQ[0].o;o.push(['eau','Récupérer l’eau de pluie'])}ENVKW.want.eau=['citerne','eau de pluie','récupérer l’eau','récupération','regenwater','tank'];
{const _ss29=stepSecs;stepSecs=function(n){const s=_ss29(n);if(n===4){if((wantOn('eau')||(S.water&&S.water.tank))&&!s.includes('eau'))s.splice(Math.max(0,s.indexOf('arrosage')>=0?s.indexOf('arrosage'):s.length),0,'eau');if((S.trees.length+S.fruits.length+S.hedges.length>0||S.bed)&&!s.includes('temps'))s.push('temps')}return s}}
{const _vs29c=v4Sections;v4Sections=function(){const o=_vs29c();try{if(wantOn('eau')||S.water.tank){const W=waterCalc(),i=o.findIndex(s=>s.title==='BUDGET ESTIMATIF'||s.title==='PROPOSITION DE PRIX');const sec={title:'EAU DE PLUIE ET ARROSAGE',intro:`Toit raccordé : ${nf(W.roof,0)} m². Eau récoltée : ${nf(W.sumS,1)} m³ par an. Besoins : ${nf(W.sumG+W.sumD,1)} m³ par an. Citerne conseillée : ${W.rec<1?nf(W.rec*1000,0)+' L':nf(W.rec,1)+' m³'}, qui couvre environ ${Math.round(W.recC*100)} % des besoins.`,tables:[{head:['Mois',...MOS],rows:[['Récolté (m³)',...W.sup.map(v=>nf(v,1))],['Besoins (m³)',...W.need.map(v=>nf(v,1))]],w:[2238,...MOS.map(()=>1050)]}],bullets:['Trop-plein vers un jardin de pluie, une noue ou un puits d’infiltration.','Eau non potable : réseau séparé, sans raccordement à l’eau de ville.','Citerne souvent imposée pour les constructions neuves ; primes communales possibles.'],bh:'À savoir'};i>=0?o.splice(i,0,sec):o.push(sec)}}catch(e){console.warn(e)}return o}}
/* proposition de pelouse : le plus grand rectangle libre */
function lawnProp(R){const D=propDomain();if(!D)return null;const o=D[0],mp=mPer(o[0]),X=p=>[(p[1]-o[1])*mp,(p[0]-o[0])*111320],LL=([x,y])=>[o[0]+y/111320,o[1]+x/mp],Dm=D.map(X),xs=Dm.map(p=>p[0]),ys=Dm.map(p=>p[1]),x0=Math.min(...xs),y0=Math.min(...ys),nx=Math.min(140,Math.ceil(Math.max(...xs)-x0)),ny=Math.min(140,Math.ceil(Math.max(...ys)-y0));
  const occ=[...S.shapes.filter(s=>s.kind==='obsPoly').map(s=>s.pts),...R.props.filter(p=>p.pts.length>2).map(p=>p.pts),...(S.bed&&S.bed.ll?[S.bed.ll]:[]),...S.lawns.map(l=>l.pts),...S.potagers.map(l=>l.pts),...S.ponds.map(l=>l.pts),...(S.amen||[]).map(a=>a.pts),...(S.paths||[]).map(a=>a.pts)];
  const pts=[...S.obs.map(o=>[[o.lat,o.lng],(o.w||3)/2]),...S.trees.map(t=>[t.pts[0],((t._ch&&t._ch.W)||6)/2]),...R.props.filter(p=>p.k==='tree').map(p=>[p.pts[0],3])];
  const free=[];for(let j=0;j<ny;j++){free.push([]);for(let i=0;i<nx;i++){const c=LL([x0+i+0.5,y0+j+0.5]);let f=inPolyLL(c,D)&&!occ.some(P=>inPolyLL(c,P)||distPtPoly(c,P)<0.7)&&!pts.some(([q,r])=>llDist(c,q)<r+0.3);free[j].push(f?1:0)}}
  let best={a:0};const h=new Array(nx).fill(0);for(let j=0;j<ny;j++){for(let i=0;i<nx;i++)h[i]=free[j][i]?h[i]+1:0;const st=[];for(let i=0;i<=nx;i++){const cur=i<nx?h[i]:0;let start=i;while(st.length&&st[st.length-1][1]>=cur){const [si,sh]=st.pop();const a=sh*(i-si);if(a>best.a&&sh>=3&&i-si>=3)best={a,i0:si,i1:i,j1:j+1,j0:j+1-sh};start=si}st.push([start,cur])}}
  if(best.a<20)return null;const q=[[best.i0,best.j0],[best.i1,best.j0],[best.i1,best.j1],[best.i0,best.j1]].map(([i,j])=>LL([x0+i,y0+j]));return{k:'lawn',w:'pelouse',lab:'Pelouse',pts:q,why:`${nf(best.a,0)} m² d’un seul tenant, la plus grande surface libre`}}
{const _pl29=proposeLayout;proposeLayout=function(){const R=_pl29();try{if(R&&R.props&&wantOn('pelouse')&&!S.lawns.length&&!R.props.some(p=>p.k==='lawn')){const p=lawnProp(R);if(p)R.props.push(p)}}catch(e){console.warn(e)}return R}}
window.__p29={grpVis,TG:()=>TG,expOpen,expRun,waterCalc:()=>{const W=waterCalc();return{roof:W.roof,sumS:W.sumS,sumG:W.sumG,rec:W.rec,recC:W.recC,cov:W.cov}},timeRows:y=>timeRows(y).map(r=>r.n+': '+r.txt),proTApply};

/* ================= v30 : protection des projets (alerte, grande mémoire, sauvegarde, restauration), mentions légales et confidentialité, accord pour les photos ================= */
/* --- 1. grande mémoire du navigateur (IndexedDB) quand la mémoire habituelle est pleine --- */
const LS30=(()=>{try{return window.localStorage}catch(e){return null}})();
const BIGK=k=>/^plantania:(p|plan):/.test(k);
const IDBC=new Map(),STO={idb:null,ok:false,warn:{},persist:null};
const idbReq=(mode,f)=>new Promise((ok,ko)=>{if(!STO.idb)return ko(new Error('IndexedDB indisponible'));try{const t=STO.idb.transaction('kv',mode),r=f(t.objectStore('kv'));t.oncomplete=()=>ok(r&&r.result);t.onerror=t.onabort=()=>ko(t.error||new Error('IndexedDB'))}catch(e){ko(e)}});
if(LS30){const P=Storage.prototype,_set=P.setItem,_get=P.getItem,_rm=P.removeItem;
  P.setItem=function(k,v){if(this!==LS30||!BIGK(k))return _set.call(this,k,v);
    try{_set.call(this,k,v);if(IDBC.has(k)){IDBC.delete(k);idbReq('readwrite',s=>s.delete(k)).catch(()=>{})}}
    catch(e){if(!STO.ok)throw e;try{_rm.call(this,k)}catch(_){}IDBC.set(k,String(v));idbReq('readwrite',s=>s.put(String(v),k)).catch(()=>stoAlert('fail'));stoAlert('over')}};
  P.getItem=function(k){const v=_get.call(this,k);return v==null&&this===LS30&&IDBC.has(k)?IDBC.get(k):v};
  P.removeItem=function(k){_rm.call(this,k);if(this===LS30&&IDBC.has(k)){IDBC.delete(k);idbReq('readwrite',s=>s.delete(k)).catch(()=>{})}}}
(async()=>{try{if(!window.indexedDB)return;STO.idb=await new Promise((ok,ko)=>{const r=indexedDB.open('plantania',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)});
  const ks=await idbReq('readonly',s=>s.getAllKeys()),vs=await idbReq('readonly',s=>s.getAll());(ks||[]).forEach((k,i)=>IDBC.set(k,vs[i]));STO.ok=true;
  let id=null;try{id=LS30&&LS30.getItem('plantania:current')}catch(e){}
  if(id&&((PRJ.id!==id&&IDBC.has('plantania:p:'+id))||(PRJ.id===id&&!PLANIMG&&IDBC.has('plantania:plan:'+id))))projBoot();
}catch(e){console.warn('IndexedDB',e);STO.ok=false}})();
function stoSize(){let a=0,b=0;try{for(let i=0;i<LS30.length;i++){const k=LS30.key(i);a+=k.length+(Storage.prototype.getItem.call(LS30,k)||'').length}}catch(e){}IDBC.forEach(v=>{b+=String(v).length});return{ls:a,idb:b}}
const mo=n=>nf(n/1e6,n<1e5?2:1)+' Mo';

/* --- 2. alertes visibles --- */
{const bn=$('#banner');(bn||$('header')).insertAdjacentHTML('afterend','<div class="stobar" id="stoBar" role="alert" hidden><span id="stoTxt"></span><span class="chips"><button type="button" class="pri" data-sto="bk">💾 Télécharger une sauvegarde</button><button type="button" data-sto="pj">Mes projets</button><button type="button" class="tx" data-sto="x" aria-label="Masquer">×</button></span></div>')}
const STOMSG={fail:'⚠️ Votre projet n’a pas pu être enregistré : la mémoire du navigateur est pleine. Téléchargez une sauvegarde maintenant, puis supprimez d’anciens projets ou des plans importés.',
  near:'La mémoire du navigateur est presque pleine. Téléchargez une sauvegarde et supprimez les projets dont vous n’avez plus besoin.',
  nostore:'⚠️ Ce navigateur n’enregistre pas vos projets (navigation privée ou stockage bloqué). Téléchargez votre projet avant de fermer la page.',
  remind:''};
function stoAlert(k,txt){if(k==='over'){if(!STO.warn.over){STO.warn.over=1;toast('La mémoire habituelle du navigateur est pleine : ce projet est maintenant gardé dans sa grande mémoire. Pensez à télécharger une sauvegarde.')}return}
  const b=$('#stoBar');if(!b)return;if(STO.warn[k]==='x')return;STO.warn[k]=1;b.dataset.k=k;b.classList.toggle('info',k==='remind'||k==='near');$('#stoTxt').textContent=txt||STOMSG[k];b.hidden=false;
  if(k==='fail'){const s=$('#saveState');if(s)s.classList.add('bad');if(!STO.warn.failT){STO.warn.failT=1;toast(STOMSG.fail)}}}
$('#stoBar').addEventListener('click',e=>{const t=e.target.closest('[data-sto]');if(!t)return;const b=$('#stoBar'),k=b.dataset.k;
  if(t.dataset.sto==='bk'){backupAll();if(k!=='fail')b.hidden=true}
  if(t.dataset.sto==='pj'){try{renderProjDlg();$('#projDlg').showModal()}catch(err){}}
  if(t.dataset.sto==='x'){b.hidden=true;STO.warn[k]='x';if(k==='remind')try{localStorage.setItem('plantania:bkSnooze',String(Date.now()+3*864e5))}catch(err){}}});
{const _sn30=saveNow;let lastChk=0;saveNow=function(f){_sn30(f);const s=$('#saveState');if(!s)return;
  if(/impossible/i.test(s.textContent))stoAlert('fail');else if(/Enregistr/.test(s.textContent)){s.classList.remove('bad');if(STO.warn.fail===1){STO.warn.fail=0;const b=$('#stoBar');if(b&&b.dataset.k==='fail')b.hidden=true}
    if(STO.persist==null&&navigator.storage&&navigator.storage.persist){STO.persist='?';navigator.storage.persisted().then(p=>p||navigator.storage.persist()).then(p=>{STO.persist=!!p}).catch(()=>{STO.persist=false})}
    if(Date.now()-lastChk>30000){lastChk=Date.now();if(stoSize().ls>4.2e6)stoAlert('near')}}}}
try{LS30.setItem('plantania:test','1');LS30.removeItem('plantania:test')}catch(e){setTimeout(()=>stoAlert('nostore'),1200)}

/* --- 3. sauvegarde et restauration de tous les projets --- */
const BKSKIP=/^plantania:(ai|test|tuto|welcome|tg|wiz|tabs|site|current|lastBackup|bkSnooze|consent:photos)$/;
function backupData(){const items={};try{for(let i=0;i<LS30.length;i++){const k=LS30.key(i);if(k&&k.startsWith('plantania:')&&!BKSKIP.test(k))items[k]=LS30.getItem(k)}}catch(e){}IDBC.forEach((v,k)=>{if(!(k in items))items[k]=v});
  return{app:'Plantania',kind:'sauvegarde',v:1,date:new Date().toISOString(),items}}
function backupAll(){try{saveNow(true)}catch(e){}const d=backupData(),n=Object.keys(d.items).filter(k=>k.startsWith('plantania:p:')).length;
  download(new Blob([JSON.stringify(d)],{type:'application/json'}),`plantania-sauvegarde-${new Date().toISOString().slice(0,10)}.json`);
  try{localStorage.setItem('plantania:lastBackup',String(Date.now()))}catch(e){}const b=$('#stoBar');if(b&&b.dataset.k==='remind')b.hidden=true;
  toast(`Sauvegarde téléchargée : ${n} projet${n>1?'s':''}, vos réglages, votre identité professionnelle et vos clients. Gardez ce fichier en lieu sûr (clé USB, cloud…).`);try{renderProjDlg()}catch(e){}}
function restoreBackup(file){const fr=new FileReader();fr.onload=()=>{let d;try{d=JSON.parse(fr.result)}catch(e){toast('Ce fichier n’est pas une sauvegarde Plantania');return}
  if(d&&d.v===1&&d.draw){importProject(file);return}
  if(!d||d.kind!=='sauvegarde'||!d.items){toast('Ce fichier n’est pas une sauvegarde Plantania');return}
  const it=d.items,cur=pIdx();let bix={};try{bix=JSON.parse(it['plantania:projects']||'{}')}catch(e){}let n=0,same=0,reopen=false;
  try{saveNow(true)}catch(e){}
  Object.entries(bix).forEach(([id,m])=>{const pk='plantania:p:'+id;if(!it[pk])return;if(cur[id]&&(cur[id].updated||0)>=(m.updated||0)){same++;return}
    try{localStorage.setItem(pk,it[pk]);if(it['plantania:plan:'+id])localStorage.setItem('plantania:plan:'+id,it['plantania:plan:'+id]);cur[id]={...m};n++;if(id===PRJ.id)reopen=true}catch(e){}});
  pSetIdx(cur);
  Object.entries(it).forEach(([k,v])=>{if(BIGK(k)||k==='plantania:projects'||BKSKIP.test(k))return;try{
    if(k==='plantania:clients'){const a=JSON.parse(localStorage.getItem(k)||'[]'),b=JSON.parse(v||'[]'),key=c=>c.id||c.name;b.forEach(c=>{if(!a.some(x=>key(x)===key(c)))a.push(c)});localStorage.setItem(k,JSON.stringify(a));CLIENTS.length=0;a.forEach(c=>CLIENTS.push(c))}
    else if(localStorage.getItem(k)==null)localStorage.setItem(k,v)}catch(e){}});
  if(reopen){try{restoreState(JSON.parse(localStorage.getItem('plantania:p:'+PRJ.id)));lastSaved=JSON.stringify({...serialize(),saved:0})}catch(e){}}
  else if(n&&(!PRJ.id||S.lat==null||!(S.trees.length||S.shapes.length||S.plots.length||S.obs.length||S.bed||S.hedges.length||S.lawns.length))){const ids=Object.keys(bix).filter(i=>cur[i]&&it['plantania:p:'+i]).sort((a,b)=>cur[b].updated-cur[a].updated);if(ids[0])openProject(ids[0])}
  try{renderProjDlg()}catch(e){}toast(n?`${n} projet${n>1?'s':''} restauré${n>1?'s':''}${same?` ; ${same} déjà à jour dans ce navigateur`:''}.`:same?'Tous les projets de cette sauvegarde sont déjà à jour dans ce navigateur.':'Aucun projet dans cette sauvegarde.')};fr.readAsText(file)}
document.body.insertAdjacentHTML('beforeend','<input type="file" id="bkFile" accept=".json,application/json" hidden>');
$('#bkFile').addEventListener('change',e=>{const f=e.target.files[0];if(f)restoreBackup(f);e.target.value=''});
/* rappel */
setTimeout(()=>{try{const ix=pIdx(),ids=Object.keys(ix);if(!ids.length)return;const lb=+localStorage.getItem('plantania:lastBackup')||0,sn=+localStorage.getItem('plantania:bkSnooze')||0,now=Date.now();if(sn>now)return;
  const newest=Math.max(...ids.map(i=>ix[i].updated||0)),oldest=Math.min(...ids.map(i=>ix[i].updated||now));if(newest<=lb)return;const ref=lb||oldest;if(now-ref<7*864e5)return;
  const j=Math.floor((now-lb)/864e5);stoAlert('remind',lb?`💾 Dernière sauvegarde de vos projets il y a ${j} jours. Vos projets ne sont gardés que dans ce navigateur : téléchargez une sauvegarde de temps en temps.`:'💾 Vos projets ne sont gardés que dans ce navigateur : un nettoyage ou un changement d’appareil peut les effacer. Téléchargez une sauvegarde de temps en temps.')}catch(e){}},8000);
/* dans « Mes projets » */
{const pl=$('#projList');if(pl)pl.insertAdjacentHTML('afterend','<div class="stoinfo" id="stoInfo"></div><div class="chips"><button type="button" id="pBackup">💾 Sauvegarder tous mes projets</button><button type="button" id="pRestore">📂 Restaurer une sauvegarde</button></div>')}
$('#projDlg').addEventListener('click',e=>{if(e.target.id==='pBackup')backupAll();if(e.target.id==='pRestore')$('#bkFile').click()});
{const _rpd30=renderProjDlg;renderProjDlg=function(){_rpd30();const el=$('#stoInfo');if(!el)return;const z=stoSize(),lb=(()=>{try{return +localStorage.getItem('plantania:lastBackup')||0}catch(e){return 0}})(),pct=Math.min(100,Math.round(z.ls/5e6*100));
  el.innerHTML=`<div class="stogauge" title="Mémoire habituelle du navigateur"><span style="width:${pct}%" class="${pct>84?'hi':''}"></span></div><p class="small">Mémoire utilisée : <b>${mo(z.ls)}</b> sur environ 5 Mo${z.idb?` · grande mémoire : ${mo(z.idb)}`:''} · dernière sauvegarde : <b>${lb?new Date(lb).toLocaleDateString('fr-BE'):'jamais'}</b>${STO.persist===true?' · protégés contre l’effacement automatique':''}.</p>
   <p class="small muted">Vos projets restent dans ce navigateur, sur cet appareil. Ils peuvent disparaître si vous effacez les données de navigation, en navigation privée, ou sur iPhone et Mac (Safari) après plusieurs semaines sans visite : gardez une sauvegarde.</p>`}}
{const ml=$('#menuList');if(ml){const r=$('#resetAll');r.insertAdjacentHTML('beforebegin','<button type="button" id="mBackup">💾 Sauvegarder tous mes projets</button><button type="button" id="mRestore">📂 Restaurer une sauvegarde</button><button type="button" id="mLegal">⚖️ Mentions légales</button><button type="button" id="mPriv">🔒 Confidentialité</button><button type="button" id="mCgu">📜 Conditions d’utilisation</button>')}}
document.addEventListener('click',e=>{const id=e.target.id,map30={mBackup:()=>backupAll(),mRestore:()=>$('#bkFile').click(),mLegal:()=>legOpen('mentions'),mPriv:()=>legOpen('confidentialite')};if(!map30[id])return;$('#menuList').hidden=true;$('#menuBtn').setAttribute('aria-expanded','false');map30[id]()});

/* --- 4. accord avant l’envoi d’une photo --- */
let PHSESSION=false;
const photoOK=()=>{if(PHSESSION)return true;try{return !!localStorage.getItem('plantania:consent:photos')}catch(e){return false}};
function isPhotoReq(url,init){if(/my-api\.plantnet\.org/.test(url))return true;const b=init&&init.body;if(!b)return false;
  if(typeof b==='string')return b.length>1500&&/data:image\/|"type"\s*:\s*"image"|"media_type"\s*:\s*"image|"image_url"|"input_image"/.test(b);
  if(typeof FormData!=='undefined'&&b instanceof FormData){for(const [,v] of b.entries())if(v instanceof Blob&&/^image\//.test(v.type||'image/'))return true}return false}
function askPhotoConsent(){return new Promise(ok=>{let d=$('#phDlg');if(!d){document.body.insertAdjacentHTML('beforeend',`<dialog class="dlg phdlg" id="phDlg" aria-labelledby="phT"><h3 id="phT">Envoyer votre photo ?</h3>
   <p>Pour reconnaître une plante, une maladie ou un sol, proposer des idées ou réaliser un rendu, la photo est envoyée à un service extérieur :</p>
   <ul class="small"><li><b>Pl@ntNet</b> (France) : reconnaissance des plantes et des maladies ;</li><li><b>Claude</b> (Anthropic, États-Unis), par notre relais : idées, diagnostic, assistant ;</li><li><b>OpenAI</b> (États-Unis), par notre relais : rendus réalistes sur photo.</li></ul>
   <p class="small">Plantania ne garde pas vos photos. Évitez d’y montrer des personnes, des visages ou des plaques d’immatriculation. Détails dans <a href="#confidentialite">Confidentialité</a>.</p>
   <label class="ck"><input type="checkbox" id="phRem" checked> Ne plus me le demander sur cet appareil</label>
   <div class="chips"><button type="button" data-ph="0">Annuler</button><button type="button" class="pri" data-ph="1">Accepter et envoyer</button></div></dialog>`);d=$('#phDlg')}
  const fin=v=>{d.removeEventListener('click',h);d.removeEventListener('cancel',c);if(d.open)d.close();if(v){if($('#phRem').checked){try{localStorage.setItem('plantania:consent:photos',new Date().toISOString())}catch(e){}}PHSESSION=true}ok(v)};
  const h=e=>{const b=e.target.closest('[data-ph]');if(b)fin(b.dataset.ph==='1');if(e.target.closest('a[href="#confidentialite"]'))fin(false)},c=e=>{e.preventDefault();fin(false)};
  d.addEventListener('click',h);d.addEventListener('cancel',c);if(d.showModal)d.showModal();else d.setAttribute('open','')})}
{const _f30=window.fetch;window.fetch=async function(input,init){let url='';try{url=typeof input==='string'?input:(input&&input.url)||String(input)}catch(e){}
  if(!photoOK()&&isPhotoReq(url,init)){const ok=await askPhotoConsent();if(!ok)throw new Error('Envoi de la photo annulé : votre accord est nécessaire.')}return _f30.call(window,input,init)}}

/* --- 5. mentions légales et politique de confidentialité --- */
const ED=typeof EDITEUR==='object'&&EDITEUR?EDITEUR:{};
const edv=(k,lab)=>ED[k]?esc(ED[k]):`<span class="edtodo">${lab||'à compléter'}</span>`;
const edMissing=()=>['nom','adresse','email'].filter(k=>!ED[k]);
const LEGDATE='25 novembre 2026';
function legHtml(which){const miss=edMissing().length?`<p class="legwarn">Informations à compléter par l’éditeur du site (bloc <code>EDITEUR</code> dans <code>js/app-2-modules.js</code>).</p>`:'';
  const mail=ED.email?`<a href="mailto:${esc(ED.email)}">${esc(ED.email)}</a>`:edv('email');
  if(which==='mentions')return `${miss}<h4>Éditeur du site</h4><table class="legt"><tbody>
   <tr><th>Nom ou dénomination</th><td>${edv('nom')}</td></tr><tr><th>Statut</th><td>${edv('statut','personne physique, entreprise individuelle ou société (forme juridique)')}</td></tr>
   <tr><th>Adresse</th><td>${edv('adresse')}</td></tr><tr><th>E-mail</th><td>${mail}</td></tr>${ED.telephone?`<tr><th>Téléphone</th><td>${esc(ED.telephone)}</td></tr>`:''}
   ${ED.bce||!/personne physique/i.test(ED.statut||'')?`<tr><th>Numéro d’entreprise (BCE)</th><td>${edv('bce','à compléter si vous êtes inscrit à la Banque-Carrefour des Entreprises')}</td></tr>`:''}${ED.tva?`<tr><th>Numéro de TVA</th><td>${esc(ED.tva)}</td></tr>`:''}
   <tr><th>Responsable de la publication</th><td>${ED.responsable?esc(ED.responsable):ED.nom?esc(ED.nom):edv('responsable')}</td></tr></tbody></table>
   <h4>Hébergement</h4><p>Site hébergé par GitHub Pages : GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis. Le relais vers les services d’intelligence artificielle fonctionne sur Cloudflare Workers (Cloudflare, Inc., États-Unis).</p>
   <h4>Nature des informations</h4><p>Plantania fournit des estimations et des conseils indicatifs (climat, sol, ensoleillement, choix des plantes, quantités, budgets, règles régionales). Ils ne remplacent ni l’avis d’un professionnel, ni un relevé de géomètre, ni les règles et autorisations de votre commune et de votre région. Le plan cadastral n’a pas valeur de bornage. Les données publiques utilisées peuvent être incomplètes ou dépassées : vérifiez-les avant de commencer des travaux.</p>
   <h4>Propriété intellectuelle</h4><p>Les textes, le logo et le code du site appartiennent à l’éditeur, sauf mention contraire. Les données et photos de tiers restent la propriété de leurs auteurs et sont utilisées selon leurs licences (voir « Sources de données » en bas de la page ; photos : auteur et licence indiqués sous chaque photo).</p>
   <h4>Droit applicable</h4><p>Ces mentions sont régies par le droit belge.</p><p class="small muted">Mise à jour : ${LEGDATE}.</p>`;
  const R=[['Recherche d’adresse','le texte de l’adresse','Nominatim (OpenStreetMap), Photon (Komoot, Allemagne), Open-Meteo (Suisse)'],
   ['Climat','les coordonnées du terrain','Open-Meteo (Suisse)'],
   ['Sol, cadastre, contraintes du site','les coordonnées du terrain','Service public de Wallonie, Digitaal Vlaanderen, SPF Finances, Agence européenne pour l’environnement, ISRIC (Pays-Bas)'],
   ['Bâtiments (projet express)','les coordonnées du terrain','Overpass API (OpenStreetMap)'],
   ['Fonds de carte','la zone affichée','Esri (États-Unis), CARTO, OpenStreetMap, Institut géographique national, services régionaux'],
   ['Photos des plantes','le nom de la plante','iNaturalist (États-Unis), Wikipédia / Wikimedia, wsrv.nl'],
   ['Reconnaissance des plantes et maladies','<b>vos photos</b>','Pl@ntNet (France)'],
   ['Assistant, idées par photos, recherches, rendus','vos questions, la description du projet, la commune ou la position, <b>les photos que vous choisissez d’envoyer</b>','Claude (Anthropic, États-Unis) et OpenAI (États-Unis), par notre relais Cloudflare'],
   ['Carte des professionnels','le type de recherche et la commune','Google Maps (États-Unis), seulement si vous l’affichez'],
   ['Polices et bibliothèques','aucune donnée de projet','Google Fonts (États-Unis), unpkg et jsDelivr'],
   ['Avis sur le site','votre message et, si vous la donnez, votre adresse e-mail',FEEDBACK&&FEEDBACK.endpoint?'le service de formulaire de l’éditeur':'votre messagerie (aucun envoi automatique)']];
  const ph=photoOK();
  return `${miss}<h4>En bref</h4><ul><li>Pas de compte, pas de publicité, pas de mesure d’audience, pas de cookie.</li><li>Vos projets, vos réglages et, pour les professionnels, vos coordonnées et votre carnet de clients sont enregistrés <b>uniquement dans votre navigateur</b>, sur votre appareil. L’éditeur n’y a pas accès.</li><li>Certaines fonctions envoient des informations à des services extérieurs, seulement quand vous les utilisez (tableau ci-dessous). Les photos ne partent qu’avec votre accord.</li></ul>
   <h4>Responsable du traitement</h4><p>${edv('nom')}, ${edv('adresse')} — ${mail}</p>
   <h4>Ce qui est envoyé, et à qui</h4><table class="legt"><thead><tr><th>Fonction</th><th>Information envoyée</th><th>Service</th></tr></thead><tbody>${R.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>
   <p class="small">Comme pour tout site, ces services reçoivent aussi votre adresse IP. Ils traitent les données selon leur propre politique de confidentialité. Certains sont situés aux États-Unis : ces transferts s’appuient sur les garanties prévues par le RGPD (cadre de protection des données UE–États-Unis ou clauses contractuelles types, selon le service).</p>
   <h4>Le relais</h4><p>Le relais transmet vos demandes aux services d’intelligence artificielle sans en garder le contenu. Il retient votre adresse IP en mémoire pendant au plus 24 heures, uniquement pour limiter le nombre de demandes. Cloudflare peut tenir des journaux techniques selon sa propre politique.</p>
   <h4>Photos</h4><p>Une photo n’est envoyée que lorsque vous lancez une reconnaissance, une idée ou un rendu, et après votre accord (demandé la première fois). Plantania ne la conserve pas. Évitez d’y montrer des personnes ou des informations privées.</p>
   <h4>Bases légales</h4><p>Votre demande (fournir la fonction que vous utilisez, article 6.1.b du RGPD), votre consentement pour l’envoi de photos (article 6.1.a), et l’intérêt légitime de protéger le relais contre les abus (article 6.1.f).</p>
   <h4>Durée de conservation</h4><p>Les données restent dans votre navigateur jusqu’à ce que vous les supprimiez (« Mes projets », « Remettre à zéro », bouton ci-dessous, ou effacement des données du site dans votre navigateur).</p>
   <h4>Professionnels</h4><p>Si vous enregistrez des clients, vous êtes responsable du traitement de leurs données : informez-les et ne gardez que le nécessaire. Ces données ne quittent pas votre navigateur, sauf dans les rapports et fichiers que vous exportez.</p>
   <h4>Vos droits</h4><p>Vous pouvez demander l’accès, la rectification, l’effacement, la limitation, l’opposition et la portabilité de vos données (la sauvegarde téléchargeable contient toutes les données gardées par le site), et retirer à tout moment votre accord pour les photos : écrivez à ${mail}. Vous pouvez aussi introduire une plainte auprès de l’Autorité de protection des données, rue de la Presse 35, 1000 Bruxelles, +32 2 274 48 00, <a href="https://www.autoriteprotectiondonnees.be" target="_blank" rel="noopener">autoriteprotectiondonnees.be</a>.</p>
   <h4>Cookies et stockage</h4><p>Le site n’utilise pas de cookies. Il utilise le stockage du navigateur (localStorage et IndexedDB) uniquement pour garder vos projets et vos préférences, ce qui est nécessaire à son fonctionnement. La carte Google Maps des professionnels, si vous l’affichez, peut déposer des cookies de Google.</p>
   <div class="chips legact"><button type="button" data-lg="ph"${ph?'':' disabled'}>${ph?'Retirer mon accord pour les photos':'Aucun accord donné pour les photos'}</button><button type="button" data-lg="bk">💾 Télécharger toutes mes données</button><button type="button" class="danger" data-lg="del">Supprimer toutes mes données de ce navigateur</button></div>
   <p class="small muted">Mise à jour : ${LEGDATE}.</p>`}
function legOpen(which){let d=$('#legDlg');if(!d){document.body.insertAdjacentHTML('beforeend','<dialog class="dlg legdlg" id="legDlg" aria-labelledby="legT"><div class="leghead"><h3 id="legT"></h3><button type="button" class="welx" data-lg="x" aria-label="Fermer">×</button></div><div class="chips legtabs"><button type="button" data-lgt="mentions">Mentions légales</button><button type="button" data-lgt="confidentialite">Confidentialité</button><button type="button" data-lgt="conditions">Conditions d’utilisation</button></div><div id="legBody" class="legbody"></div></dialog>');d=$('#legDlg');
    d.addEventListener('click',e=>{const t=e.target.closest('[data-lg],[data-lgt]');if(!t)return;if(t.dataset.lgt){legOpen(t.dataset.lgt);return}const k=t.dataset.lg;
      if(k==='x')d.close();if(k==='bk')backupAll();
      if(k==='ph'){try{localStorage.removeItem('plantania:consent:photos')}catch(err){}PHSESSION=false;legOpen('confidentialite');toast('Accord retiré : il vous sera redemandé avant le prochain envoi de photo.')}
      if(k==='del'){if(t.dataset.c!=='1'){t.dataset.c='1';t.textContent='Confirmer : tout supprimer (projets, réglages, clients)';return}
        try{Object.keys(LS30).filter(x=>x.startsWith('plantania:')).forEach(x=>Storage.prototype.removeItem.call(LS30,x))}catch(err){}IDBC.clear();try{if(STO.idb)STO.idb.close();indexedDB.deleteDatabase('plantania')}catch(err){}window.__pboot=false;location.hash='';location.reload()}});
    d.addEventListener('close',()=>{if(/^#(mentions-legales|confidentialite)$/.test(location.hash))history.replaceState(null,'',location.pathname+location.search)})}
  $('#legT').textContent=which==='mentions'?'Mentions légales':which==='conditions'?'Conditions d’utilisation':'Confidentialité';d.querySelectorAll('[data-lgt]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lgt===which)));$('#legBody').innerHTML=legHtml(which);$('#legBody').scrollTop=0;if(!d.open){if(d.showModal)d.showModal();else d.setAttribute('open','')}}
const legHash=()=>{const h=location.hash;if(h==='#mentions-legales')legOpen('mentions');else if(h==='#confidentialite')legOpen('confidentialite')};
addEventListener('hashchange',legHash);setTimeout(legHash,300);
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#mentions-legales"],a[href="#confidentialite"]');if(!a)return;e.preventDefault();legOpen(a.getAttribute('href')==='#mentions-legales'?'mentions':'confidentialite')});
{const f=document.querySelector('footer.foot .in');if(f)f.insertAdjacentHTML('beforeend',`<p class="leglinks"><a href="#mentions-legales">Mentions légales</a> · <a href="#confidentialite">Confidentialité</a> · <a href="#conditions-utilisation">Conditions d’utilisation</a> · <a href="#" id="fBackup">Sauvegarder mes projets</a>${ED.nom?` · © ${new Date().getFullYear()} ${esc(ED.nom)}`:''}</p>`);document.addEventListener('click',e=>{if(e.target.id==='fBackup'){e.preventDefault();backupAll()}})}
window.__p30={backupData,backupAll,restoreBackup,stoSize,stoAlert,isPhotoReq,photoOK,legOpen,STO,IDBC};

/* ================= v31 : créer / modifier / tout changer, devenir de l’existant, détection automatique de l’existant ================= */
/* identifiants stables des obstacles ponctuels (les retraits y font référence) */
{const _sd31=snapDrawings;snapDrawings=function(){const d=_sd31();(d.obs||[]).forEach((o,i)=>{if(S.obs[i])o.oid=S.obs[i].id});return d}}
{const _rd31=restoreDrawings;restoreDrawings=function(d){_rd31(d);(d&&d.obs||[]).forEach((o,i)=>{if(S.obs[i]&&o.oid!=null)S.obs[i].id=o.oid});obsId=Math.max(obsId,0,...S.obs.map(o=>+o.id||0))}}

function distPtLine(q,P){if(P.length<2)return P.length?llDist(q,P[0]):1e9;const mp=mPer(q[0]),T=p=>[(p[1]-q[1])*mp,(p[0]-q[0])*111320];let d=1e9;for(let i=0;i<P.length-1;i++){const a=T(P[i]),b=T(P[i+1]),vx=b[0]-a[0],vy=b[1]-a[1],L2=vx*vx+vy*vy,t=L2?Math.max(0,Math.min(1,-(a[0]*vx+a[1]*vy)/L2)):0;d=Math.min(d,Math.hypot(a[0]+vx*t,a[1]+vy*t))}return d}
/* --- 1. type de projet --- */
S.pmode=S.pmode||'';
const PM={create:['🌱','Créer sur un terrain libre','Je garde ce qui existe et j’ajoute de nouveaux aménagements.'],modify:['✏️','Modifier mon jardin','Pour chaque élément existant : garder, transformer (taille, forme, revêtement) ou retirer.'],redo:['🔄','Tout changer','Tout l’existant est retiré, sauf les bâtiments et les arbres que vous gardez, puis on recrée.']};
const isBld=(k,it)=>(k==='obs'&&it.type==='bat')||(k==='shapes'&&it.nat==='bat');
const isTreeO=(k,it)=>k==='obs'&&(it.type==='caduc'||it.type==='pers');
function exList(){const L_=[];S.obs.forEach((o,i)=>L_.push({k:'obs',it:o,id:String(o.id),n:obsName(o,i),ic:o.type==='bat'?'🏠':o.type==='haie'?'🌿':o.type==='arbu'?'🌳':'🌳',m:`${nf(o.h,1)} m de haut`}));
  S.shapes.forEach(s=>{const line=s.kind==='obsLine';L_.push({k:'shapes',it:s,id:String(s.id),n:s.name||SHNAT[s.nat]||'Élément',ic:s.nat==='bat'?'🏠':s.nat==='mur'?'🧱':s.nat==='cloture'||s.nat==='palissade'?'🚧':s.nat==='viv'?'🌸':'🌿',m:line?`${nf(lenLL(s.pts),1)} m`:`${nf(areaLL(s.pts))} m²`})});
  (S.paths||[]).filter(p=>p.nat!=='pasjap').forEach(p=>L_.push({k:'paths',it:p,id:String(p.id),n:p.label||PATHN[p.nat]||'Chemin',ic:p.nat==='terrasse'?'🪵':p.nat==='parking'?'🚗':'🛤️',m:`${nf(areaLL(p.pts))} m²`}));return L_}
const demoOf=(k,id)=>(S.demo||[]).find(d=>d.ref&&d.ref.k===k&&String(d.ref.id)===String(id));
function fateOf(k,it){return it.tf?'mod':demoOf(k,it.id)?'del':'keep'}
function tfTarget(k,it){if(k==='paths')return it.nat==='terrasse'?{tool:'a_terrasse',kk:'amen',lab:'une nouvelle terrasse (taille, forme, revêtement)'}:{tool:'a_allee',kk:'amen',lab:'une nouvelle allée'};
  if(k==='shapes'){if(it.kind==='obsPoly'&&(it.nat==='viv'||it.nat==='arbu'))return{tool:'bed',kk:'bed',lab:'un nouveau massif (forme, plantes)'};if(it.kind==='obsLine'&&(it.nat==='haie'||it.nat==='caduc'))return{tool:'hedge',kk:'hedges',lab:'une nouvelle haie',demo:1};if(it.kind==='obsLine'&&(it.nat==='cloture'||it.nat==='palissade'))return{tool:'fence',kk:'fences',lab:'une nouvelle clôture',demo:1}}
  return null}
function demoSilent(k,id){if(demoOf(k,id))return;const it=(S[k]||[]).find(x=>String(x.id)===String(id));if(!it)return;const type=demoTypeFor(k,it),geo=k==='obs'?'pt':(k==='shapes'&&it.kind==='obsLine')?'line':'area',pts=k==='obs'?[[it.lat,it.lng]]:it.pts.map(p=>p.slice());
  S.demo.push({id:++itemId,side:DT[type].side,type,geo,pts,raw:pts.map(p=>p.slice()),ref:{k,id:String(id)},opts:dDef(type,it)})}
function undoTf(it){if(!it.tf)return;const t=it.tf;delete it.tf;try{if(t.k==='bed'){if(S.bed)delItem('bed',0)}else{const L_=S[t.k]||[],i=L_.findIndex(x=>String(x.id)===String(t.id));if(i>=0)L_.splice(i,1)}}catch(e){}}
function exFate(k,id,f){const it=(S[k]||[]).find(x=>String(x.id)===String(id));if(!it)return;pushUndo();const pu=pushUndo;pushUndo=()=>{};
  try{const d=demoOf(k,id);
    if(f==='keep'){undoTf(it);if(d)S.demo.splice(S.demo.indexOf(d),1)}
    else if(f==='del'){undoTf(it);demoSilent(k,id)}
    else if(f==='mod'){const T=tfTarget(k,it);if(!T)return;if(T.kk==='bed'&&S.bed&&!(it.tf&&it.tf.k==='bed')){toast('Votre projet a déjà un massif : supprimez-le d’abord, ou transformez ce massif plus tard.');return}
      if(d)S.demo.splice(S.demo.indexOf(d),1);undoTf(it);if(curPhase()!=='create'){S.phase='create';applyPhase()}
      const W_=TOOLWANT[T.tool];if(W_)setWant(W_,true);setMode(T.tool);S.drawPts=it.pts.map(p=>p.slice());const before=new Set((S[T.kk]||[]).map(x=>String(x.id)));finishShape();
      let nid=null;if(T.kk==='bed'){if(S.bed)nid=0}else{const n=(S[T.kk]||[]).find(x=>!before.has(String(x.id)));if(n){nid=n.id;if(T.kk==='amen'&&k==='paths'&&n.opts)n.opts.base='old'}}
      if(nid==null){toast('Transformation impossible pour cet élément.');return}it.tf={k:T.kk,id:String(nid)};if(T.demo)demoSilent(k,id);
      setTimeout(()=>{try{openEditor(T.kk,nid)}catch(e){}toast(`Transformé en ${T.lab} : modifiez sa forme sur la carte et ses réglages ci-dessous.`)},50)}
  }finally{pushUndo=pu}
  S.samples=null;try{renderDemo()}catch(e){}itemsChanged(false);try{renderFonc()}catch(e){}sunUpdate();saveNow(true);renderFate()}
function redoAll(trees){pushUndo();const pu=pushUndo;pushUndo=()=>{};let n=0;try{exList().forEach(x=>{if(isBld(x.k,x.it))return;if(isTreeO(x.k,x.it)&&!trees)return;if(fateOf(x.k,x.it)!=='keep')return;demoSilent(x.k,x.id);n++})}finally{pushUndo=pu}
  S.samples=null;try{renderDemo()}catch(e){}itemsChanged(false);sunUpdate();saveNow(true);renderFate();return n}
function setPmode(m){const was=S.pmode;S.pmode=m;renderPm();renderFate();saveNow(true);const ex=exList();
  if(m==='redo'&&was!=='redo'){const n=redoAll(false);toast(n?`${n} élément(s) existant(s) à retirer (bâtiments et arbres gardés). Réglez-les dans « Que devient l’existant ? ».`:'Rien à retirer pour l’instant : dessinez ou détectez l’existant.')}
  if((m==='modify'||m==='redo')&&!ex.filter(x=>!isBld(x.k,x.it)).length&&S.lat!=null)setTimeout(()=>detOpen(true),200)}
function pmHtml(){return `<div class="pmhead"><b>Votre projet</b><span class="small">Que voulez-vous faire sur ce terrain ?</span></div><div class="pmopts" role="radiogroup" aria-label="Type de projet">${Object.entries(PM).map(([k,[i,t,d]])=>`<button type="button" role="radio" data-pm="${k}" aria-checked="${S.pmode===k}" class="${S.pmode===k?'on':''}"><span class="pmi">${i}</span><span><b>${t}</b><small>${d}</small></span></button>`).join('')}</div>`}
function renderPm(){const c=$('#pmCard');if(c)c.innerHTML=pmHtml()}
{const pb=$('#phaseBar');if(pb){pb.insertAdjacentHTML('beforebegin','<div class="pmcard" id="pmCard"></div>');{const ip=$('#itemsPanel');(ip||pb).insertAdjacentHTML(ip?'beforebegin':'afterend','<div class="detcard" id="detCard" hidden></div><div class="fatecard" id="fateCard" hidden></div>')}
  pb.insertAdjacentHTML('beforeend','<button type="button" class="detbtn" id="detBtn" title="Bâtiments, arbres, haies, clôtures et massifs repérés sur les cartes officielles, OpenStreetMap et le relief mesuré par avion">🔎 Détecter l’existant</button>')}}
renderPm();
document.addEventListener('click',e=>{const b=e.target.closest('[data-pm]');if(b&&b.closest('#pmCard'))setPmode(b.dataset.pm);if(e.target.closest('#detBtn'))detOpen(false)});
function renderFate(){const c=$('#fateCard');if(!c)return;const L_=exList();if(!(S.pmode==='modify'||S.pmode==='redo')){c.hidden=true;return}c.hidden=false;
  if(!L_.length){c.innerHTML=`<h4>Que devient l’existant ?</h4><p class="small">Aucun élément existant n’est encore dessiné. <button type="button" class="exlink" data-det="1">🔎 Détecter l’existant automatiquement</button> ou dessinez-le dans « 1. L’existant ».</p>`;return}
  const cnt={keep:0,mod:0,del:0};L_.forEach(x=>cnt[fateOf(x.k,x.it)]++);const trees=L_.filter(x=>isTreeO(x.k,x.it)),treesKept=trees.filter(x=>fateOf(x.k,x.it)!=='del').length;
  c.innerHTML=`<div class="fhead"><h4>Que devient l’existant ?</h4><span class="small">${cnt.keep} gardé${cnt.keep>1?'s':''} · ${cnt.mod} transformé${cnt.mod>1?'s':''} · ${cnt.del} retiré${cnt.del>1?'s':''}</span></div>
   <ul class="fatelist">${L_.map(x=>{const f=fateOf(x.k,x.it),T=tfTarget(x.k,x.it),b=isBld(x.k,x.it);return `<li class="f-${f}"><button type="button" class="fname" data-fz="${x.k}" data-fi="${x.id}"><span class="fi">${x.ic}</span><span><b>${esc(x.n)}</b><small>${esc(x.m)}${f==='mod'?' · transformé':f==='del'?(b?' · à démolir':' · à retirer'):''}</small></span></button>
     <span class="fseg" role="group" aria-label="Devenir de ${esc(x.n)}"><button type="button" data-ff="keep" data-fk="${x.k}" data-fi="${x.id}" aria-pressed="${f==='keep'}">Garder</button>${T?`<button type="button" data-ff="mod" data-fk="${x.k}" data-fi="${x.id}" aria-pressed="${f==='mod'}" title="Le remplacer par ${esc(T.lab)}">Transformer</button>`:''}<button type="button" data-ff="del" data-fk="${x.k}" data-fi="${x.id}" aria-pressed="${f==='del'}">${b?'Démolir':isTreeO(x.k,x.it)?'Abattre':'Retirer'}</button></span></li>`}).join('')}</ul>
   <div class="chips">${S.pmode==='redo'&&treesKept?`<button type="button" data-redotrees="1">Retirer aussi les ${treesKept} arbre${treesKept>1?'s':''}</button>`:''}<button type="button" class="exlink" data-det="1">🔎 Détecter d’autres éléments</button></div>
   <p class="small muted">« Transformer » remplace l’élément par un nouvel aménagement à la même place, que vous pouvez agrandir, redessiner ou changer de revêtement ; la terrasse actuelle sert de base si vous gardez sa fondation. Les retraits et démolitions sont chiffrés dans l’onglet « Démolition ».</p>`}
document.addEventListener('click',e=>{const t=e.target.closest('[data-ff],[data-fz],[data-redotrees],[data-det]');if(!t||!t.closest('#fateCard'))return;
  if(t.dataset.det){detOpen(false);return}
  if(t.dataset.redotrees){const n=redoAll(true);toast(`${n} élément(s) ajouté(s) aux retraits.`);return}
  if(t.dataset.ff){exFate(t.dataset.fk,t.dataset.fi,t.dataset.ff);return}
  if(t.dataset.fz){const it=(S[t.dataset.fz]||[]).find(x=>String(x.id)===t.dataset.fi);if(!it)return;const c=t.dataset.fz==='obs'?[it.lat,it.lng]:cen(it.pts);try{map.setView(c,Math.max(map.getZoom(),20))}catch(err){}}});
{const _ic31=itemsChanged;itemsChanged=function(a){_ic31(a);renderFate()}}
{const _ap31=applyPhase;applyPhase=function(){_ap31();renderFate();const d=$('#detBtn');if(d)d.hidden=curPhase()!=='exist'&&S.pmode!=='modify'&&S.pmode!=='redo'}}
{const _ser31=serialize;serialize=function(){const d=_ser31();d.set.pmode=S.pmode;return d}}
{const _rs31=restoreSettings;restoreSettings=function(t){_rs31(t);S.pmode=t&&t.pmode||'';renderPm();renderFate()}}

/* --- 2. détection automatique de l’existant --- */
const PICC='https://geoservices.wallonie.be/arcgis/rest/services/TOPOGRAPHIE/PICC_VDIFF/MapServer';
const MNS='https://geoservices.wallonie.be/arcgis/rest/services/RELIEF/WALLONIE_MNS_2021_2022/MapServer',MNT='https://geoservices.wallonie.be/arcgis/rest/services/RELIEF/WALLONIE_MNT_2021_2022/MapServer';
const DCAT={bat:['🏠','Bâtiment'],tree:['🌳','Arbre'],hedge:['🌿','Haie'],shrub:['🌳','Massif arbustif'],fence:['🚧','Clôture ou mur'],path:['🛤️','Allée ou accès']};
const DOPT={bat:[['Maison','Maison'],['Annexe','Annexe'],['Garage','Garage'],['Abri de jardin','Abri de jardin'],['Bâtiment voisin','Bâtiment voisin']],tree:[['caduc','Arbre caduc'],['pers','Arbre persistant (conifère…)'],['arbu','Grand arbuste']],
  hedge:[['haie','Haie persistante'],['caduc','Haie caduque']],shrub:[['arbu','Massif arbustif'],['viv','Massif de vivaces']],fence:[['cloture','Clôture ajourée'],['palissade','Palissade pleine'],['mur','Mur ou muret']],path:[['chemin','Chemin ou allée'],['parking','Accès ou parking'],['terrasse','Terrasse']]};
let DET={list:[],busy:false,src:[],log:[]};const detLayer=L.layerGroup().addTo(map);
const tmo=(ms)=>{const c=new AbortController();return[c,setTimeout(()=>c.abort(),ms)]};
async function getJ(u,ms,opt){const [c,t]=tmo(ms||15000);try{const r=await fetch(u,{...(opt||{}),signal:c.signal});if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json();if(j&&j.error)throw new Error(j.error.message||'erreur');return j}finally{clearTimeout(t)}}
const bbStr=bb=>`${bb[1]},${bb[0]},${bb[3]},${bb[2]}`;
async function piccQ(id,bb,f){const j=await getJ(`${PICC}/${id}/query?geometry=${bbStr(bb)}&geometryType=esriGeometryEnvelope&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=${f||'NATUR_DESC'}&returnGeometry=true&outSR=4326&f=json`);return j.features||[]}
async function grbQ(bb){const j=await getJ(`https://geo.api.vlaanderen.be/GRB/wfs?service=WFS&version=2.0.0&request=GetFeature&typeNames=GRB:GBG&outputFormat=application/json&srsName=EPSG:4326&bbox=${bb[0]},${bb[1]},${bb[2]},${bb[3]},urn:ogc:def:crs:EPSG::4326`);
  const fix=c=>c[0]>40?[c[0],c[1]]:[c[1],c[0]];return(j.features||[]).filter(f=>f.geometry).map(f=>{const g=f.geometry,ring=g.type==='Polygon'?g.coordinates[0]:g.type==='MultiPolygon'?g.coordinates[0][0]:null;return ring?{pts:ring.slice(0,-1).map(fix),lbl:(f.properties||{}).LBLTYPE||''}:null}).filter(Boolean)}
async function osmQ(bb){const b=`${bb[0]},${bb[1]},${bb[2]},${bb[3]}`,q=`[out:json][timeout:25];(way["building"](${b});node["natural"="tree"](${b});way["natural"="tree_row"](${b});way["barrier"~"^(hedge|fence|wall)$"](${b});way["highway"~"^(footway|path|service|track)$"](${b}););out geom 400;`;
  for(const u of['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter']){try{const j=await getJ(u,25000,{method:'POST',body:'data='+encodeURIComponent(q),headers:{'content-type':'application/x-www-form-urlencoded'}});return j.elements||[]}catch(e){}}throw new Error('OpenStreetMap indisponible')}
async function pix(base,lat,lon){const d=0.0005,j=await getJ(`${base}/identify?geometry=${lon.toFixed(7)},${lat.toFixed(7)}&geometryType=esriGeometryPoint&sr=4326&layers=all&tolerance=0&mapExtent=${(lon-d).toFixed(6)},${(lat-d).toFixed(6)},${(lon+d).toFixed(6)},${(lat+d).toFixed(6)}&imageDisplay=100,100,96&returnGeometry=false&f=json`,12000);
  const r=(j.results||[])[0];if(!r)return NaN;const a=r.attributes||{},k=Object.keys(a).find(x=>/pixel value/i.test(x));const v=k?parseFloat(String(a[k]).replace(',','.')):NaN;return isFinite(v)?v:NaN}
async function pool(fs,n,onp){const out=new Array(fs.length);let i=0,done=0;await Promise.all(Array.from({length:Math.min(n,fs.length)},async()=>{while(i<fs.length){const k=i++;try{out[k]=await fs[k]()}catch(e){out[k]=NaN}done++;if(onp)onp(done,fs.length)}}));return out}
function hull(P){const p=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(p.length<3)return p;const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];for(const q of p){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q)}for(const q of p.slice().reverse()){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],q)<=0)up.pop();up.push(q)}return lo.slice(0,-1).concat(up.slice(0,-1))}
function plane(pts){const n=pts.length;if(n<3)return()=>pts.length?pts.reduce((a,p)=>a+p[2],0)/n:0;let S_=[[0,0,0],[0,0,0],[0,0,0]],b=[0,0,0];pts.forEach(([x,y,z])=>{const v=[1,x,y];for(let i=0;i<3;i++){b[i]+=v[i]*z;for(let j=0;j<3;j++)S_[i][j]+=v[i]*v[j]}});
  const M=S_.map((r,i)=>[...r,b[i]]);for(let i=0;i<3;i++){let mx=i;for(let r=i+1;r<3;r++)if(Math.abs(M[r][i])>Math.abs(M[mx][i]))mx=r;[M[i],M[mx]]=[M[mx],M[i]];if(Math.abs(M[i][i])<1e-9){const m=pts.reduce((a,p)=>a+p[2],0)/n;return()=>m}for(let r=0;r<3;r++)if(r!==i){const f=M[r][i]/M[i][i];for(let c=i;c<4;c++)M[r][c]-=f*M[i][c]}}const c=M.map((r,i)=>r[3]/r[i]);return(x,y)=>c[0]+c[1]*x+c[2]*y}
/* relief : plusieurs points par demande si le service l’accepte */
let BATCH31=null;
async function idMulti(base,lls){const lo=lls.map(p=>p[1]),la=lls.map(p=>p[0]),d=0.0005,body=new URLSearchParams({geometryType:'esriGeometryMultipoint',geometry:JSON.stringify({points:lls.map(p=>[+p[1].toFixed(7),+p[0].toFixed(7)]),spatialReference:{wkid:4326}}),sr:'4326',layers:'all',tolerance:'0',
    mapExtent:[Math.min(...lo)-d,Math.min(...la)-d,Math.max(...lo)+d,Math.max(...la)+d].map(v=>v.toFixed(6)).join(','),imageDisplay:'100,100,96',returnGeometry:'true',f:'json'});
  const j=await getJ(`${base}/identify`,20000,{method:'POST',body}),R_=j.results||[];if(R_.length!==lls.length||!R_.every(r=>r.geometry&&r.geometry.x!=null))throw new Error('nobatch');
  return lls.map(p=>{let best=null,bd=1e9;R_.forEach(r=>{const dd=Math.abs(r.geometry.x-p[1])+Math.abs(r.geometry.y-p[0]);if(dd<bd){bd=dd;best=r}});if(!best||bd>2e-6)return NaN;const a=best.attributes||{},k=Object.keys(a).find(x=>/pixel value/i.test(x));const v=k?parseFloat(String(a[k]).replace(',','.')):NaN;return isFinite(v)?v:NaN})}
async function pixMany(base,lls,tick){if(!lls.length)return[];const out=new Array(lls.length).fill(NaN);
  if(BATCH31!==false){const C=25,ch=[];for(let i=0;i<lls.length;i+=C)ch.push(i);let k=0;
    if(BATCH31===null){try{const v=await idMulti(base,lls.slice(0,Math.min(C,lls.length)));v.forEach((x,i)=>out[i]=x);BATCH31=true;k=1;if(tick)tick(Math.min(C,lls.length))}catch(e){BATCH31=false}}
    if(BATCH31){await pool(ch.slice(k).map(i=>async()=>{const part=lls.slice(i,i+C);let v;try{v=await idMulti(base,part)}catch(e){v=await Promise.all(part.map(p=>pix(base,p[0],p[1]).catch(()=>NaN)))}v.forEach((x,j)=>out[i+j]=x);if(tick)tick(part.length)}),4);return out}}
  const v=await pool(lls.map(p=>()=>pix(base,p[0],p[1]).finally(()=>tick&&tick(1))),8);return v}
/* photos aériennes infrarouges (fausses couleurs : rouge = proche infrarouge, vert = rouge) */
const IRS={su:['ORTHO_2025_ETE_IR','ORTHO_2023_ETE_IR','ORTHO_2022_ETE_IR'],sp:['ORTHO_2026_PRINTEMPS_IR','ORTHO_2025_PRINTEMPS_IR','ORTHO_2022_PRINTEMPS_IR']};
async function irImg(svc,bb){const dLat=bb[2]-bb[0],dLon=bb[3]-bb[1],H=Math.min(900,Math.ceil(dLat*111320/0.25)),W=Math.max(1,Math.min(1400,Math.round(H*dLon/dLat)));
  const u=`https://geoservices.wallonie.be/arcgis/rest/services/IMAGERIE/${svc}/MapServer/export?bbox=${bb[1].toFixed(7)},${bb[0].toFixed(7)},${bb[3].toFixed(7)},${bb[2].toFixed(7)}&bboxSR=4326&imageSR=4326&size=${W},${H}&format=png24&transparent=false&f=image`;
  const img=await new Promise((ok,ko)=>{const im=new Image();im.crossOrigin='anonymous';const t=setTimeout(()=>ko(new Error('délai dépassé')),25000);im.onload=()=>{clearTimeout(t);ok(im)};im.onerror=()=>{clearTimeout(t);ko(new Error('image indisponible'))};im.src=u});
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,W,H);let d;try{d=x.getImageData(0,0,W,H).data}catch(e){const er=new Error('lecture des pixels refusée par le serveur');er.cors=1;throw er}
  let n=0,sm=0;for(let i=0;i<d.length;i+=4*41){sm+=d[i]+d[i+1]+d[i+2];n++}const mean=sm/n/3;if(mean>250||mean<3)throw new Error('image vide');return{W,H,bb,d,y:(svc.match(/\d{4}/)||[''])[0]}}
async function irPair(bb){let su=null,sp=null,last=null;for(const s of IRS.su){try{su=await irImg(s,bb);break}catch(e){last=e;if(e.cors)throw e}}if(!su)throw last||new Error('indisponible');for(const s of IRS.sp){try{sp=await irImg(s,bb);break}catch(e){}}return{su,sp}}
function ndviAt(I,ll,r){if(!I)return NaN;const fx=(ll[1]-I.bb[1])/(I.bb[3]-I.bb[1])*I.W,fy=(I.bb[2]-ll[0])/(I.bb[2]-I.bb[0])*I.H,mx=(I.bb[3]-I.bb[1])*mPer(ll[0])/I.W,my=(I.bb[2]-I.bb[0])*111320/I.H,rx=Math.max(0.5,r/mx),ry=Math.max(0.5,r/my);let a=0,n=0;
  for(let y=Math.floor(fy-ry);y<=Math.ceil(fy+ry);y++)for(let x=Math.floor(fx-rx);x<=Math.ceil(fx+rx);x++){if(x<0||y<0||x>=I.W||y>=I.H)continue;if(((x+0.5-fx)/rx)**2+((y+0.5-fy)/ry)**2>1.2)continue;const k=(y*I.W+x)*4,R_=I.d[k],G=I.d[k+1];a+=(R_-G)/(R_+G+1);n++}return n?a/n:NaN}
function leafOf(NV,ll,r){if(!NV||!NV.sp)return null;const s=ndviAt(NV.su,ll,r),p=ndviAt(NV.sp,ll,r);if(!isFinite(s)||!isFinite(p)||s<0.12)return null;if(p>0.2&&p>=0.6*s)return'pers';if(p<0.12||p<0.4*s)return'caduc';return null}
async function detRun(prog){const D=propDomain();if(!D)throw new Error('Placez d’abord le terrain : la limite de la parcelle est nécessaire.');
  const o=cen(D),mp=mPer(o[0]),X=p=>[(p[1]-o[1])*mp,(p[0]-o[0])*111320],LL=([x,y])=>[o[0]+y/111320,o[1]+x/mp],DX=D.map(X),inD=p=>inPolyLL(p,D),dD=p=>inD(p)?0:distPtPoly(p,D);
  const xs=DX.map(p=>p[0]),ys=DX.map(p=>p[1]),pad=15,bb=[o[0]+(Math.min(...ys)-pad)/111320,o[1]+(Math.min(...xs)-pad)/mp,o[0]+(Math.max(...ys)+pad)/111320,o[1]+(Math.max(...xs)+pad)/mp];
  const reg=regionKey(),C=[],src=new Set(),log=[];const P=(k,s,t)=>prog&&prog(k,s,t);
  /* sources vectorielles */
  P('vec','run','Cartes officielles et OpenStreetMap…');
  const jobs=[];if(reg!=='vla'&&reg!=='bxl')jobs.push(Promise.all([piccQ(11,bb,'NATUR_DESC'),piccQ(14,bb),piccQ(15,bb),piccQ(5,bb)]).then(r=>({k:'picc',r})).catch(e=>({k:'picc',e})));
  if(reg!=='wal'&&reg!=='bxl')jobs.push(grbQ(bb).then(r=>({k:'grb',r})).catch(e=>({k:'grb',e})));if(reg==='bxl')jobs.push(urbisQ47(bb).then(r=>({k:'grb',r,ub:1})).catch(e=>({k:'grb',e,ub:1})));jobs.push(osmQ(bb).then(r=>({k:'osm',r})).catch(e=>({k:'osm',e})));
  const R=await Promise.all(jobs),get=k=>R.find(x=>x.k===k);
  const bld=[];const addB=(pts,lbl,s)=>{if(pts.length<3)return;const c=cen(pts);if(bld.some(b=>inPolyLL(c,b.pts)||inPolyLL(cen(b.pts),pts)))return;bld.push({pts,lbl,src:s})};
  const pc=get('picc');if(pc&&pc.r){src.add('PICC (Service public de Wallonie)');const [B,T,H,F]=pc.r;
    B.forEach(f=>{const rg=f.geometry&&f.geometry.rings&&f.geometry.rings[0];if(rg)addB(rg.slice(0,-1).map(([x,y])=>[y,x]),(f.attributes||{}).NATUR_DESC||'','PICC')});
    T.forEach(f=>{const g=f.geometry;if(g&&g.x!=null)C.push({cat:'tree',pt:[g.y,g.x],src:'PICC',conf:'sûr'})});
    H.forEach(f=>{const n=(f.attributes||{}).NATUR_DESC||'',p=f.geometry&&f.geometry.paths&&f.geometry.paths[0];if(!p)return;const pts=p.map(([x,y])=>[y,x]);if(/haie/i.test(n))C.push({cat:'hedge',pts,src:'PICC',conf:'sûr'});else if(/rang/i.test(n))C.push({cat:'row',pts,src:'PICC',conf:'sûr'})});
    F.forEach(f=>{const n=(f.attributes||{}).NATUR_DESC||'',p=f.geometry&&f.geometry.paths&&f.geometry.paths[0];if(!p)return;const nat=/cl[oô]ture/i.test(n)?'cloture':/palissade/i.test(n)?'palissade':/muret/i.test(n)?'mur':null;if(nat)C.push({cat:'fence',pts:p.map(([x,y])=>[y,x]),nat,src:'PICC',conf:'sûr'})})}
  else if(pc&&pc.e)log.push('PICC indisponible');
  const gr=get('grb');if(gr&&gr.r){src.add(gr.ub?'UrbIS (Région de Bruxelles-Capitale)':'GRB (Digitaal Vlaanderen)');gr.r.forEach(b=>addB(b.pts,/bij/i.test(b.lbl)?'Annexe':'Habitation',gr.ub?'UrbIS':'GRB'))}else if(gr&&gr.e)log.push(gr.ub?'UrbIS indisponible':'GRB indisponible');
  const os=get('osm');if(os&&os.r){src.add('OpenStreetMap');os.r.forEach(e=>{const t=e.tags||{};const pts=e.geometry?e.geometry.map(g=>[g.lat,g.lon]):null;
      if(e.type==='way'&&t.building&&pts&&pts.length>3)addB(pts.slice(0,-1),t.building==='garage'||t.building==='garages'?'Garage':t.building==='shed'||t.building==='hut'?'Abri':t.building==='greenhouse'?'Serre':t.building==='carport'?'Carport':'',`OSM`);
      else if(e.type==='node'&&t.natural==='tree')C.push({cat:'tree',pt:[e.lat,e.lon],src:'OSM',conf:'probable',pers:t.leaf_type==='needleleaved'||t.leaf_cycle==='evergreen'});
      else if(pts&&t.natural==='tree_row')C.push({cat:'row',pts,src:'OSM',conf:'probable'});
      else if(pts&&t.barrier==='hedge')C.push({cat:'hedge',pts,src:'OSM',conf:'probable'});
      else if(pts&&(t.barrier==='fence'||t.barrier==='wall'))C.push({cat:'fence',pts,nat:t.barrier==='wall'?'mur':/wood|board|panel/.test(t.fence_type||'')?'palissade':'cloture',src:'OSM',conf:'probable'});
      else if(pts&&t.highway)C.push({cat:'path',pts,w:t.highway==='service'||t.highway==='track'?3:1.2,src:'OSM',conf:'probable'})})}
  else if(os&&os.e)log.push('OpenStreetMap indisponible');
  P('vec',src.size?'ok':'warn',src.size?[...src].join(', '):'Aucune carte disponible');
  /* relief mesuré par avion (Wallonie) : maille large, puis maille fine autour de ce qui dépasse du sol */
  let grid=null,ground=null;const bPolys=[...bld.map(b=>b.pts),...S.shapes.filter(s=>s.kind==='obsPoly'&&s.nat==='bat').map(s=>s.pts)];
  if(reg==='wal'||REL47){P('lidar','run','Relief mesuré par avion : premier point…');
    const z0=(await pixMany(MNS,[o,[o[0]+0.00001,o[1]+0.00001]]).catch(()=>[NaN]))[0];
    if(isFinite(z0)){const BIG=BATCH31===true;src.add(REL47?'Relief LiDAR DHMV II (Digitaal Vlaanderen)':'Relief LiDAR 2021-2022 (Service public de Wallonie)');
      const x0=Math.min(...xs)-4,x1=Math.max(...xs)+4,y0=Math.min(...ys)-4,y1=Math.max(...ys)+4;
      const area=(x1-x0)*(y1-y0),s=Math.max(1,Math.round(Math.sqrt(area/(BIG?700:400))*4)/4),okPt=ll=>dD(ll)<=4&&!bPolys.some(b=>inPolyLL(ll,b)||distPtPoly(ll,b)<0.6);
      const coarse=[];for(let J=0;y0+s/2+J*s<y1;J++)for(let I=0;x0+s/2+I*s<x1;I++){const x=x0+s/2+I*s,y=y0+s/2+J*s,ll=LL([x,y]);if(okPt(ll))coarse.push({I,J,x,y,ll})}
      const gs=Math.max(3,2*s),gp=[];for(let y=y0;y<=y1+0.01;y+=gs)for(let x=x0;x<=x1+0.01;x+=gs)gp.push([x,y]);
      let done=0,tot=coarse.length+gp.length;const tick=n=>{done+=n||1;P('lidar','run',`Relief mesuré par avion : ${Math.min(done,tot)} / ${tot} points…`)};
      const gz=await pixMany(MNT,gp.map(LL),tick),gpts=gp.map((p,k)=>[p[0],p[1],gz[k]]).filter(p=>isFinite(p[2]));
      ground=gpts.length>=3?(x,y)=>{const nn=gpts.map(p=>[Math.hypot(p[0]-x,p[1]-y),p[2]]).sort((a,b)=>a[0]-b[0]).slice(0,6);if(nn[0][0]<0.05)return nn[0][1];let a=0,w=0;nn.forEach(([d,z])=>{const q=1/(d*d);a+=q*z;w+=q});return a/w}:plane(gpts);
      const cz=await pixMany(MNS,coarse.map(p=>p.ll),tick);coarse.forEach((p,k)=>{p.h=isFinite(cz[k])&&gpts.length?cz[k]-ground(p.x,p.y):NaN});
      /* maille fine : m subdivisions, la plus fine qui tient dans le budget */
      const obj=coarse.filter(p=>p.h>0.6),cset=new Set(coarse.map(p=>p.I+','+p.J));let m=1,fill=[];
      for(const mm of[Math.max(2,Math.round(s/0.5)),Math.max(2,Math.round(s/0.75)),Math.max(2,Math.round(s/1)),2]){const g=s/mm,keys=new Map();
        obj.forEach(p=>{for(let a=-mm;a<=mm;a++)for(let b=-mm;b<=mm;b++){const i=p.I*mm+a,j=p.J*mm+b;if(i%mm===0&&j%mm===0&&cset.has((i/mm)+','+(j/mm)))continue;const k=i+','+j;if(keys.has(k))continue;const x=x0+s/2+i*g,y=y0+s/2+j*g,ll=LL([x,y]);if(okPt(ll))keys.set(k,{i,j,x,y,ll})}});
        if(keys.size<=(BIG?1600:500)||mm===2){m=mm;fill=[...keys.values()];break}}
      tot+=fill.length;const fz=await pixMany(MNS,fill.map(p=>p.ll),tick);fill.forEach((p,k)=>{p.h=isFinite(fz[k])&&gpts.length?fz[k]-ground(p.x,p.y):NaN});
      const pts=[...coarse.map(p=>({i:p.I*m,j:p.J*m,x:p.x,y:p.y,ll:p.ll,h:p.h})),...fill];
      grid={s:s/m,pts,idx:new Map(pts.map(p=>[p.i+','+p.j,p]))};grid.msg=`${pts.filter(p=>isFinite(p.h)).length} points mesurés (maille ${nf(s,2)} m, affinée à ${nf(s/m,2)} m autour des arbres, haies et massifs)`;P('lidar','ok',grid.msg)}
    else P('lidar','warn','Relief indisponible : hauteurs estimées')}
  else P('lidar','skip','Relief détaillé : seulement en Wallonie pour l’instant');
  /* photos aériennes infrarouges : végétal ou non, feuillage en été et au printemps */
  let NV=null;if(reg==='wal'||REL47){P('ir','run','Photos aériennes infrarouges…');try{NV=await irPair(bb);P('ir','ok',`Été ${NV.su.y}${NV.sp?` et printemps ${NV.sp.y} : feuillage caduc ou persistant`:' (printemps indisponible)'}`);src.add(`Orthophotos infrarouges ${NV.su.y}${NV.sp?' et '+NV.sp.y:''} (${REL47?'Digitaal Vlaanderen':'Service public de Wallonie'})`)}catch(e){P('ir','warn','Photos infrarouges indisponibles : '+(e.message||e))}}
  else P('ir','skip','Photos infrarouges : seulement en Wallonie pour l’instant');
  const hNear=(ll,r)=>{if(!grid)return NaN;const [x,y]=X(ll);let m=NaN;grid.pts.forEach(p=>{if(isFinite(p.h)&&Math.hypot(p.x-x,p.y-y)<=r&&!(p.h<=m))m=p.h});return m};
  /* arbres du relief : maxima locaux */
  const used=new Set();const lt=[];
  if(grid){const nb=p=>{const r=[];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const q=grid.idx.get((p.i+a)+','+(p.j+b));if(q)r.push(q)}return r};
    grid.pts.filter(p=>p.h>4.5&&nb(p).every(q=>!(q.h>p.h))).sort((a,b)=>b.h-a.h).forEach(p=>{if(lt.some(t=>Math.hypot(t.x-p.x,t.y-p.y)<3.2))return;lt.push({x:p.x,y:p.y,h:p.h,cells:[]})});
    grid.pts.filter(p=>p.h>Math.max(2.5,0)).forEach(p=>{let best=null,bd=1e9;lt.forEach(t=>{const d=Math.hypot(t.x-p.x,t.y-p.y);if(d<bd&&d<8&&p.h>t.h*0.35){bd=d;best=t}});if(best){best.cells.push(p);used.add(p)}});
    lt.forEach(t=>{const r=Math.max(grid.s/2,Math.sqrt(t.cells.length*grid.s*grid.s/Math.PI));t.w=Math.min(18,Math.max(2,2*r));t.ll=LL([t.x,t.y])})}
  /* arbres des cartes + fusion */
  const trees=[];C.filter(c=>c.cat==='row').forEach(c=>{const Lr=lenLL(c.pts),n=Math.max(1,Math.round(Lr/6));for(let k=0;k<=n;k++){const f=n?k/n:0.5;let acc=0,tgt=f*Lr;for(let q=0;q<c.pts.length-1;q++){const sg=llDist(c.pts[q],c.pts[q+1]);if(acc+sg>=tgt||q===c.pts.length-2){const u=sg?(tgt-acc)/sg:0;trees.push({pt:[c.pts[q][0]+(c.pts[q+1][0]-c.pts[q][0])*u,c.pts[q][1]+(c.pts[q+1][1]-c.pts[q][1])*u],src:c.src,conf:c.conf});break}acc+=sg}}});
  C.filter(c=>c.cat==='tree').sort((a,b)=>(a.src==='PICC'?0:1)-(b.src==='PICC'?0:1)).forEach(c=>{if(!trees.some(t=>llDist(t.pt,c.pt)<3))trees.push(c)});
  trees.forEach(t=>{const [x,y]=X(t.pt);const m=lt.find(l=>!l.used&&Math.hypot(l.x-x,l.y-y)<3.5);if(m){m.used=1;t.h=m.h;t.w=m.w}else{const h=hNear(t.pt,2.5);t.h=isFinite(h)&&h>2?h:null}});
  lt.filter(l=>!l.used).forEach(l=>trees.push({pt:l.ll,h:l.h,w:l.w,src:'LiDAR',conf:'probable'}));
  const out=[];let nT=0,nV=0;
  let nX=0;const tc=[];trees.forEach(t=>{const d=dD(t.pt);if(d>6)return;if(S.obs.some(o=>o.type!=='bat'&&llDist([o.lat,o.lng],t.pt)<3))return;const nb=d>0.5;const h=t.h||(nb?10:8),w=t.w||Math.max(3,Math.min(12,h*0.6));if(nb&&h<6)return;
    const nd=NV?ndviAt(NV.su,t.pt,Math.min(2.5,w*0.3)):NaN;if(t.src==='LiDAR'&&isFinite(nd)&&nd<0.08){nX++;return}
    tc.push({t,nb,h,w,leaf:t.pers?'pers':leafOf(NV,t.pt,Math.min(2.5,w*0.3)),veg:isFinite(nd)&&nd>0.15})});
  const spOk=!(tc.length>=3&&tc.every(x=>x.leaf==='pers'));if(!spOk)log.push('photo de printemps feuillue : feuillage non déterminé');
  tc.forEach(({t,nb,h,w,leaf,veg})=>{const lf=spOk?leaf:null;out.push({cat:'tree',pt:t.pt,h,w,type:lf==='pers'?'pers':'caduc',leaf:lf,name:nb?`Arbre voisin ${++nV}`:`Arbre ${++nT}`,src:t.src,conf:t.src==='LiDAR'&&veg?'sûr':t.conf,on:true})});
  /* bâtiments */
  const inB=bld.map(b=>{const c=cen(b.pts),fr=b.pts.filter(inD).length/b.pts.length;return{...b,c,a:areaLL(b.pts),inside:inD(c)||fr>=0.5,d:Math.min(...b.pts.map(dD))}}).filter(b=>b.inside||b.d<6).filter(b=>!S.shapes.some(s=>s.kind==='obsPoly'&&s.nat==='bat'&&(inPolyLL(b.c,s.pts)||inPolyLL(cen(s.pts),b.pts))));
  const mainB=inB.filter(b=>b.inside&&!/annexe|garage|abri|serre|carport/i.test(b.lbl)).sort((a,b)=>b.a-a.a)[0];
  if(grid||ground){P('lidar','run','Hauteur des bâtiments…');await pool(inB.map(b=>async()=>{const c=X(b.c),zz=await Promise.all([b.c,...b.pts.slice(0,4).map(p=>[b.c[0]+(p[0]-b.c[0])*0.55,b.c[1]+(p[1]-b.c[1])*0.55])].map(p=>pix(MNS,p[0],p[1]).catch(()=>NaN)));const z=Math.max(...zz.filter(isFinite));if(isFinite(z)&&ground){const h=z-ground(c[0],c[1]);if(h>1.8&&h<40)b.h=h}}),6);if(grid)P('lidar','ok',grid.msg+' ; hauteur des toits')}
  let nA=0;inB.forEach(b=>{let name;if(!b.inside)name='Bâtiment voisin';else if(b===mainB)name='Maison';else if(/garage|carport/i.test(b.lbl))name='Garage';else if(/serre/i.test(b.lbl))name='Serre';else if(b.a<15||/abri/i.test(b.lbl))name='Abri de jardin';else name='Annexe'+(++nA>1?' '+nA:'');
    const h=b.h||(name==='Maison'?7:name==='Bâtiment voisin'?7:name==='Abri de jardin'?2.4:3);out.push({cat:'bat',pts:b.pts,h,name,src:b.src,conf:b.src==='OSM'?'probable':'sûr',on:true})});
  /* haies, clôtures et chemins des cartes */
  const near=(pts,r)=>pts.some(p=>dD(p)<=r);let nH=0,nF=0,nP=0;
  const clip=pts=>{const q=pts.filter(p=>dD(p)<=1.5);return q.length>=2?q:null};
  C.filter(c=>c.cat==='hedge').forEach(c=>{const pts=clip(c.pts);if(!pts||lenLL(pts)<2)return;if(S.shapes.some(s=>s.kind==='obsLine'&&pts.every(p=>distPtLine(p,s.pts)<1.5)))return;let h=NaN;if(grid){const hs=grid.pts.filter(p=>isFinite(p.h)&&p.h>0.4&&distPtLine(LL([p.x,p.y]),pts)<grid.s*0.8);hs.forEach(p=>used.add(p));if(hs.length)h=hs.map(p=>p.h).sort((a,b)=>a-b)[Math.floor(hs.length/2)]}
    const lv=NV?pts.map(p=>leafOf(NV,p,0.6)).filter(Boolean):[],lf=lv.length?(lv.filter(x=>x==='pers').length>=lv.length/2?'pers':'caduc'):null;out.push({cat:'hedge',pts,h:isFinite(h)?Math.min(6,h):1.8,w:1,nat:lf==='caduc'?'caduc':'haie',leaf:lf,name:`Haie ${++nH}`,src:c.src,conf:c.conf,on:true})});
  C.filter(c=>c.cat==='fence').forEach(c=>{const pts=clip(c.pts);if(!pts||lenLL(pts)<2)return;if(S.shapes.some(s=>s.kind==='obsLine'&&pts.every(p=>distPtLine(p,s.pts)<1)))return;out.push({cat:'fence',pts,nat:c.nat,h:c.nat==='mur'?1:c.nat==='palissade'?1.8:1.5,name:c.nat==='mur'?`Muret ${++nF}`:c.nat==='palissade'?`Palissade ${++nF}`:`Clôture ${++nF}`,src:c.src,conf:c.conf,on:true})});
  C.filter(c=>c.cat==='path').forEach(c=>{const pts=c.pts.filter(p=>inD(p));if(pts.length<2||lenLL(pts)<3)return;const P2=pts.map(X),w=c.w/2,L2=[],R2=[];P2.forEach((p,k)=>{const a=P2[Math.max(0,k-1)],b=P2[Math.min(P2.length-1,k+1)],dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1;L2.push([p[0]-dy/n*w,p[1]+dx/n*w]);R2.push([p[0]+dy/n*w,p[1]-dx/n*w])});
    out.push({cat:'path',pts:[...L2,...R2.reverse()].map(LL),nat:c.w>2?'parking':'chemin',name:c.w>2?`Accès ${++nP}`:`Allée ${++nP}`,src:c.src,conf:c.conf,on:true})});
  /* massifs et haies du relief (1 à 4,5 m, hors arbres) */
  if(grid){const mid=grid.pts.filter(p=>!used.has(p)&&p.h>1&&p.h<=4.5&&inD(LL([p.x,p.y]))),seen=new Set();let nS=0;
    mid.forEach(p0=>{if(seen.has(p0))return;const comp=[],st=[p0];seen.add(p0);while(st.length){const p=st.pop();comp.push(p);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const q=grid.idx.get((p.i+a)+','+(p.j+b));if(q&&!seen.has(q)&&mid.includes(q)){seen.add(q);st.push(q)}}}
      const A=comp.length*grid.s*grid.s;if(A<3)return;const mx=comp.reduce((a,p)=>a+p.x,0)/comp.length,my=comp.reduce((a,p)=>a+p.y,0)/comp.length;let sxx=0,syy=0,sxy=0;comp.forEach(p=>{sxx+=(p.x-mx)**2;syy+=(p.y-my)**2;sxy+=(p.x-mx)*(p.y-my)});
      const th=0.5*Math.atan2(2*sxy,sxx-syy),u=[Math.cos(th),Math.sin(th)],v=[-u[1],u[0]],pu=comp.map(p=>(p.x-mx)*u[0]+(p.y-my)*u[1]),pv=comp.map(p=>(p.x-mx)*v[0]+(p.y-my)*v[1]),Lx=Math.max(...pu)-Math.min(...pu)+grid.s,Wx=Math.max(...pv)-Math.min(...pv)+grid.s;
      const ndv=NV?comp.map(p=>ndviAt(NV.su,p.ll||LL([p.x,p.y]),grid.s/2)).filter(isFinite):[],nmean=ndv.length?ndv.reduce((a,b)=>a+b,0)/ndv.length:NaN;if(isFinite(nmean)&&nmean<0.1){nX++;return}const vegOk=isFinite(nmean)&&nmean>0.18;
      const lvs=NV?comp.map(p=>leafOf(NV,p.ll||LL([p.x,p.y]),grid.s/2)).filter(Boolean):[],clf=lvs.length?(lvs.filter(x=>x==='pers').length>=lvs.length/2?'pers':'caduc'):null;
      const hm=comp.map(p=>p.h).sort((a,b)=>a-b)[Math.floor(comp.length/2)],nearB=bPolys.some(b=>comp.some(p=>distPtPoly(LL([p.x,p.y]),b)<3)),edge=comp.some(p=>dD(LL([p.x,p.y]))<0.01)||comp.some(p=>distPtLine(LL([p.x,p.y]),[...D,D[0]])<2.5);
      if(Lx>=5&&Lx/Wx>=2.5){const a=Math.min(...pu)+grid.s/2,b=Math.max(...pu)-grid.s/2;out.push({cat:'hedge',pts:[[mx+u[0]*a,my+u[1]*a],[mx+u[0]*b,my+u[1]*b]].map(LL),h:hm,w:Wx>grid.s*1.6?Math.min(3,Wx):Math.min(1.5,Wx),nat:clf==='caduc'?'caduc':'haie',leaf:clf,name:`Haie ${++nH}`,src:'LiDAR',conf:vegOk?(edge?'sûr':'probable'):edge?'probable':'à vérifier',on:edge||vegOk})}
      else{const sq=[];const hs=grid.s/2;comp.forEach(p=>sq.push([p.x-hs,p.y-hs],[p.x+hs,p.y-hs],[p.x+hs,p.y+hs],[p.x-hs,p.y+hs]));out.push({cat:'shrub',pts:hull(sq).map(LL),h:hm,nat:'arbu',leaf:clf,name:`Massif arbustif ${++nS}`,src:'LiDAR',conf:vegOk?'probable':'à vérifier',on:vegOk||(!NV&&!nearB&&A>=4)})}})}
  if(nX)log.push(`${nX} objet${nX>1?'s':''} non végéta${nX>1?'ux':'l'} écarté${nX>1?'s':''} (voiture, abri, poteau…)`);
  out.forEach((c,i)=>c.n=i+1);DET.NV=NV;DET.grid=grid;DET.src=[...src];DET.log=log;return out}
function detDraw(){detLayer.clearLayers();DET.list.forEach(c=>{const col=c.on?'#ef6c00':'#9e9e9e',o={color:col,weight:c.on?2.5:1.5,dashArray:'6 5',fillColor:col,fillOpacity:c.on?0.18:0.05};let ly;
  if(c.cat==='tree')ly=L.circle(c.pt,{...o,radius:c.w/2});else if(c.cat==='hedge'||c.cat==='fence')ly=L.polyline(c.pts,{...o,weight:c.cat==='hedge'?Math.max(4,c.w*4):3});else ly=L.polygon(c.pts,o);
  ly.on('click',()=>{c.on=!c.on;detDraw();detList()});ly.addTo(detLayer);const p=c.pt||cen(c.pts);L.marker(p,{interactive:false,icon:L.divIcon({className:'detnum',html:`<span class="${c.on?'':'off'}">${c.n}</span>`,iconSize:[20,20],iconAnchor:[10,10]})}).addTo(detLayer)})}
const LEAFT={pers:'feuillage persistant',caduc:'feuillage caduc'};
function detMeta(c){return (c.leaf?LEAFT[c.leaf]+' (photos), ':'')+_detMeta(c)}
function _detMeta(c){return c.cat==='tree'?`${nf(c.h,0)} m de haut, couronne ${nf(c.w,0)} m`:c.cat==='hedge'?`${nf(lenLL(c.pts),0)} m, ${nf(c.h,1)} m de haut`:c.cat==='fence'?`${nf(lenLL(c.pts),0)} m`:c.cat==='bat'?`${nf(areaLL(c.pts))} m², ${nf(c.h,0)} m de haut`:`${nf(areaLL(c.pts))} m²${c.h?`, ${nf(c.h,1)} m de haut`:''}`}
function detList(){const box=$('#detList');if(!box)return;const L_=DET.list,on=L_.filter(c=>c.on).length;
  box.innerHTML=L_.length?`<ul class="detl">${L_.map((c,i)=>{const opt=DOPT[c.cat],cur=c.cat==='bat'?c.name.replace(/ \d+$/,''):c.cat==='tree'?c.type:c.cat==='shrub'?c.nat:c.nat;return `<li class="${c.on?'':'off'}"><label class="detck"><input type="checkbox" data-dc="${i}"${c.on?' checked':''}><span class="detn">${c.n}</span></label><span class="deti">${DCAT[c.cat][0]}</span>
     <span class="detb"><b>${esc(c.name)}</b><small>${esc(detMeta(c))} · ${esc(c.src)}</small></span><select data-dt="${i}" aria-label="Type de ${esc(c.name)}">${opt.map(([k,l])=>`<option value="${k}"${cur===k?' selected':''}>${l}</option>`).join('')}</select><span class="conf c-${c.conf.replace(/[^a-z]/g,'')}">${c.conf}</span><button type="button" class="detz" data-dz="${i}" title="Voir sur la carte">◎</button></li>`}).join('')}</ul>`:'<p class="small">Rien de nouveau trouvé autour de ce terrain : dessinez l’existant à la main.</p>';
  const a=$('#detAdd');if(a){a.disabled=!on;a.textContent=`Ajouter ${on} élément${on>1?'s':''} à l’existant`}}
function detOpen(auto){const c=$('#detCard');if(!c)return;if(S.lat==null){toast('Placez d’abord votre terrain.');return}c.hidden=false;
  c.innerHTML=`<div class="dethead"><h4>🔎 Détection de l’existant</h4><button type="button" class="welx" data-dx="close" aria-label="Fermer">×</button></div><p class="small">Bâtiments, arbres, haies nettes et allées, seulement s’ils sont nettement visibles sur le relief mesuré par avion et la photo aérienne (aucun massif). <b>Rien n’est ajouté sans votre accord</b> : cochez ce qui est juste, corrigez le type, puis ajoutez.</p>
   <ul class="exprog detprog"><li data-p="vec" class="wait"><span class="exst"></span><span><b>Cartes</b><small></small></span></li><li data-p="lidar" class="wait"><span class="exst"></span><span><b>Hauteurs (arbres, haies, toits)</b><small></small></span></li><li data-p="ir" class="wait"><span class="exst"></span><span><b>Photos infrarouges (végétal, feuillage)</b><small></small></span></li></ul><div id="detList"></div>
   <div class="detfoot"><span class="chips"><button type="button" data-dx="all">Tout cocher</button><button type="button" data-dx="none">Tout décocher</button></span><span class="chips"><button type="button" data-dx="close">Fermer</button><button type="button" class="pri" id="detAdd" data-dx="add" disabled>Ajouter à l’existant</button></span></div><p class="small muted" id="detSrc"></p>`;
  c.scrollIntoView({behavior:'smooth',block:'nearest'});detGo()}
async function detGo(){if(DET.busy)return;DET.busy=true;const st=(k,s,t)=>{const li=$(`#detCard [data-p=${k}]`);if(!li)return;li.className=s==='skip'?'warn':s;li.querySelector('small').textContent=t||''};
  try{DET.list=await detRun(st);detDraw();detList();const s=$('#detSrc');if(s)s.textContent=`Sources : ${DET.src.join(' ; ')||'aucune'}${DET.log.length?' · '+DET.log.join(', '):''}. Relief de 2021-2022, photos de 2022 à 2026 : un élément récent peut manquer.`;
    try{const all=DET.list.flatMap(c=>c.pt?[c.pt]:c.pts);if(all.length)map.fitBounds(all,{padding:[30,30],maxZoom:20})}catch(e){}}
  catch(e){const l=$('#detList');if(l)l.innerHTML=`<p class="small">${esc(e.message||String(e))}</p>`}finally{DET.busy=false}}
function mkObs(lat,lng,type,h,w,name){$('#obsType').value=OBT[type]?type:'caduc';addObstacle(lat,lng);const o=S.obs[S.obs.length-1];o.type=OBT[type]?type:'caduc';o.h=h;o.w=w;o.name=name;styleObs(o);return o}
function detAccept(L_){if(!L_.length)return 0;pushUndo();const pu=pushUndo;pushUndo=()=>{};let n=0;
  try{L_.forEach(c=>{const id=++itemId,r1=v=>Math.round(v*10)/10;
    if(c.cat==='bat'){S.shapes.push({id,kind:'obsPoly',pts:c.pts,name:c.name,h:r1(c.h),nat:'bat'});initGeom(id)}
    else if(c.cat==='tree'){mkObs(c.pt[0],c.pt[1],c.type==='arbu'?'arbu':c.type,r1(c.h),r1(c.w),c.name)}
    else if(c.cat==='hedge'){S.shapes.push({id,kind:'obsLine',pts:c.pts,name:c.name,h:r1(c.h),w:r1(c.w||1),nat:c.nat||'haie'});initGeom(id)}
    else if(c.cat==='fence'){S.shapes.push({id,kind:'obsLine',pts:c.pts,name:c.name,h:r1(c.h),nat:c.nat});initGeom(id)}
    else if(c.cat==='shrub'){S.shapes.push({id,kind:'obsPoly',pts:c.pts,name:c.nat==='viv'?c.name.replace('Massif arbustif','Massif de vivaces'):c.name,h:c.nat==='viv'?0.6:r1(c.h),nat:c.nat});initGeom(id)}
    else if(c.cat==='path'){S.paths.push({id,pts:c.pts,nat:c.nat,label:c.name});initGeom(id)}n++})}
  finally{pushUndo=pu}S.samples=null;itemsChanged(true);renderObs();sunUpdate();saveNow(true);return n}
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.dc!=null){const c=DET.list[+t.dataset.dc];if(c){c.on=t.checked;detDraw();detList()}}
  if(t.dataset.dt!=null){const c=DET.list[+t.dataset.dt];if(!c)return;const v=t.value;if(c.cat==='bat')c.name=v;else if(c.cat==='tree')c.type=v;else{c.nat=v;if(c.cat==='shrub')c.name=(v==='viv'?'Massif de vivaces ':'Massif arbustif ')+c.n;if(c.cat==='path')c.name=(v==='terrasse'?'Terrasse ':v==='parking'?'Accès ':'Allée ')+c.n}c.on=true;detDraw();detList()}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-dx],[data-dz]');if(!t||!t.closest('#detCard'))return;
  if(t.dataset.dz!=null){const c=DET.list[+t.dataset.dz];if(c)try{map.setView(c.pt||cen(c.pts),Math.max(map.getZoom(),20))}catch(err){}return}
  const a=t.dataset.dx;if(a==='all'||a==='none'){DET.list.forEach(c=>c.on=a==='all');detDraw();detList()}
  if(a==='close'){$('#detCard').hidden=true;detLayer.clearLayers()}
  if(a==='add'){const L_=DET.list.filter(c=>c.on);if(curPhase()!=='exist'){S.phase='exist';applyPhase()}const n=detAccept(L_);detLayer.clearLayers();$('#detCard').hidden=true;DET.list=[];
    toast(`${n} élément${n>1?'s':''} ajouté${n>1?'s':''} à l’existant. Vérifiez-les dans « Éléments sur la carte »${S.pmode==='modify'||S.pmode==='redo'?', puis choisissez ce que vous en faites dans « Que devient l’existant ? »':''}.`);if(S.pmode==='modify'||S.pmode==='redo'){if(S.pmode==='redo')redoAll(false);renderFate()}}});
window.__p31={exList,fateOf:(k,id)=>{const it=(S[k]||[]).find(x=>String(x.id)===String(id));return it?fateOf(k,it):null},exFate,redoAll,setPmode,detRun,detAccept,detOpen,DET,hull,plane};

/* ================= v33 : IA du site, vérification de l’existant par l’IA, taille des fruitiers, plan d’entretien, carte plein écran ================= */
/* --- 1. IA du site : état et test --- */
function aiStatus(){const site=typeof RELAIS_CLAUDE_DU_SITE==='string'&&!!RELAIS_CLAUDE_DU_SITE,mode=AST.mode==='proxy'?(AST.proxy===RELAIS_CLAUDE_DU_SITE&&site?'site':'relais'):AST.mode==='key'?'cle':'off';return{site,mode,on:aiReady()}}
function aiHtml(){const st=aiStatus(),uses=['Reconnaissance des plantes, des maladies et des sols sur photo','Vérification et complément de l’existant détecté sur la photo aérienne (terrasses, allées, arbres, haies)','Taille des fruitiers sur photo','Diagnostic d’entretien sur photo','Idées de projet, rendus, assistant, règles communales'];
  return `<p class="aist ${st.on?'on':'off'}">${st.on?'✅ L’IA est active sur ce site':'⚪ L’IA n’est pas active'}${st.mode==='site'?' (clé du site, gardée dans le relais sécurisé)':st.mode==='cle'?' (votre clé personnelle, gardée seulement dans ce navigateur)':st.mode==='relais'?' (relais personnalisé)':''}.</p>
   <p class="small">Elle sert à :</p><ul class="small">${uses.map(u=>`<li>${u}</li>`).join('')}</ul>
   <div class="aibox"><h5>Pour l’éditeur du site</h5><p class="small">La clé IA du site ne doit <b>jamais</b> être écrite dans les fichiers publiés sur GitHub : n’importe qui pourrait la lire et l’utiliser à vos frais. Elle se place dans le relais Cloudflare (secret <code>ANTHROPIC_API_KEY</code>) ; l’adresse du relais, elle, se met dans <code>RELAIS_CLAUDE_DU_SITE</code> (fichier <code>js/app-2-modules.js</code>). Tous les visiteurs profitent alors de l’IA sans rien régler, avec les limites de dépense du relais.</p>
   <p class="small">${st.site?'Relais du site configuré.':'Relais du site non configuré : seuls les visiteurs qui saisissent leur propre clé dans ⚙ ont l’IA.'}</p></div>
   <div class="chips"><button type="button" class="pri" id="aiTst"${st.on?'':' disabled'}>Tester l’IA</button><button type="button" id="aiCfg">⚙ Réglages de l’IA</button></div><p class="small" id="aiTstR" role="status"></p>`}
function aiOpen(){let d=$('#aiDlg');if(!d){document.body.insertAdjacentHTML('beforeend','<dialog class="dlg aidlg" id="aiDlg" aria-labelledby="aiDlgT"><div class="leghead"><h3 id="aiDlgT">🤖 IA du site</h3><button type="button" class="welx" data-ai="x" aria-label="Fermer">×</button></div><div id="aiDlgBody"></div></dialog>');d=$('#aiDlg');
    d.addEventListener('click',async e=>{const t=e.target;if(t.closest('[data-ai=x]'))d.close();if(t.id==='aiCfg'){d.close();try{const op=$('#aiOpen');if(op&&$('#aiPanel').hidden)op.click();setTimeout(()=>{const g=$('#aiSetBtn');if(g)g.click()},120)}catch(err){toast('Ouvrez l’assistant, puis ⚙.')}}
      if(t.id==='aiTst'){const r=$('#aiTstR');r.textContent='Test en cours…';const t0=Date.now();try{const j=await askClaude('Réponds uniquement en JSON.','Réponds {"ok":true}',30);r.textContent=j&&j.ok?`✅ L’IA répond (${nf((Date.now()-t0)/1000,1)} s).`:'Réponse inattendue.'}catch(err){r.textContent='❌ '+(err.message||err)}}})}
  $('#aiDlgBody').innerHTML=aiHtml();if(d.showModal&&!d.open)d.showModal();else d.setAttribute('open','')}
{const r=$('#resetAll');if(r)r.insertAdjacentHTML('beforebegin','<button type="button" id="mAi">🤖 IA du site</button>');document.addEventListener('click',e=>{if(e.target.id==='mAi'){$('#menuList').hidden=true;$('#menuBtn').setAttribute('aria-expanded','false');aiOpen()}})}

/* --- 2. vérification et complément de l’existant par l’IA (photo aérienne) --- */
const RGBS=['ORTHO_LAST','ORTHO_2025_ETE','ORTHO_2024','ORTHO_2023_ETE'];
async function rgbCanvas(bb){let last=null;for(const svc of RGBS){try{const I=await irImg(svc,bb);const c=document.createElement('canvas');c.width=I.W;c.height=I.H;c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(I.d),I.W,I.H),0,0);return{c,I,svc}}catch(e){last=e;if(e.cors)throw e}}throw last||new Error('photo indisponible')}
function llToPx(I,ll){return[(ll[1]-I.bb[1])/(I.bb[3]-I.bb[1])*I.W,(I.bb[2]-ll[0])/(I.bb[2]-I.bb[0])*I.H]}
function pxToLL(I,[x,y]){return[I.bb[2]-y/I.H*(I.bb[2]-I.bb[0]),I.bb[1]+x/I.W*(I.bb[3]-I.bb[1])]}
const AICAT={terrace:['path','terrasse'],path:['path','chemin'],driveway:['path','parking'],bed:['shrub','viv'],shrub:['shrub','arbu'],tree:['tree','caduc'],conifer:['tree','pers'],building:['bat','Abri de jardin'],shed:['bat','Abri de jardin'],hedge:['hedge','haie'],fence:['fence','cloture'],wall:['fence','mur']};
async function detAI(){const btn=$('#detAI'),msg=$('#detAImsg'),say=t=>{if(msg)msg.textContent=t};if(!aiReady()){aiOpen();return}if(btn)btn.disabled=true;
  try{const D=propDomain();if(!D)throw new Error('limite du terrain manquante');const o=cen(D),mp=mPer(o[0]),pad=6,lat=D.map(p=>p[0]),lon=D.map(p=>p[1]),bb=[Math.min(...lat)-pad/111320,Math.min(...lon)-pad/mp,Math.max(...lat)+pad/111320,Math.max(...lon)+pad/mp];
    say('Photo aérienne…');const {c,I,svc}=await rgbCanvas(bb),g=c.getContext('2d'),lw=Math.max(2,c.width/300),fs=Math.max(12,Math.round(c.width/45));
    const path=(pts,close)=>{g.beginPath();pts.forEach((p,k)=>{const [x,y]=llToPx(I,p);k?g.lineTo(x,y):g.moveTo(x,y)});if(close)g.closePath()};
    g.lineWidth=lw;g.strokeStyle='#ffeb3b';g.setLineDash([]);path(D,true);g.stroke();g.strokeStyle='#ff6d00';g.setLineDash([lw*3,lw*2]);
    DET.list.forEach(cd=>{if(cd.pt){const [x,y]=llToPx(I,cd.pt),r=cd.w/2/((I.bb[2]-I.bb[0])*111320/I.H);g.beginPath();g.arc(x,y,r,0,7);g.stroke()}else{path(cd.pts,cd.cat!=='hedge'&&cd.cat!=='fence');g.stroke()}
      const [x,y]=llToPx(I,cd.pt||cen(cd.pts));g.setLineDash([]);g.fillStyle='#ff6d00';g.beginPath();g.arc(x,y,fs*0.75,0,7);g.fill();g.fillStyle='#fff';g.font=`bold ${fs}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(String(cd.n),x,y);g.setLineDash([lw*3,lw*2])});
    const url=c.toDataURL('image/jpeg',0.85),mpx=(I.bb[2]-I.bb[0])*111320/I.H;
    const lst=DET.list.map(cd=>`${cd.n}. ${cd.name} (${DCAT[cd.cat][1]}, ${detMeta(cd)})`).join('\n');
    say('Analyse par l’IA…');
    const sys='Tu es un photo-interprète paysagiste en Belgique. Tu analyses une photo aérienne verticale (nord en haut). Réponds uniquement en JSON valide, sans texte autour.';
    const txt=`Photo aérienne de ${I.W} × ${I.H} pixels, ${nf(mpx,2)} m par pixel, prise ${I.y||'récemment'} (${svc}). Le contour jaune est la limite de la parcelle. Les repères orange numérotés sont les éléments existants déjà repérés automatiquement :\n${lst||'(aucun)'}\n\n1. Pour chaque repère, dis s’il est juste (ok), son vrai type et un nom court en français. Mets ok:false si l’élément n’est pas nettement visible sur la photo (doute, ombre, caché par un arbre).\n2. Ajoute ce qui manque À L’INTÉRIEUR du contour jaune : ${window.DST54==='built'?'UNIQUEMENT LE CONSTRUIT : bâtiments, abris, terrasses (avec matériau si visible), allées, accès carrossables, murs et clôtures. Aucune végétation à cette étape (ni arbre, ni haie). Ne confonds pas l’ombre d’un arbre avec une terrasse':window.DST54==='veg'?'UNIQUEMENT LE VÉGÉTAL : arbres et haies. Le construit (bâtiments, terrasses, allées) est déjà connu : ne le propose pas et ne confonds pas un toit, une terrasse ou son ombre avec un arbre':'terrasses (avec matériau si visible), allées, accès carrossables, arbres, abris, haies, clôtures, murs'} : UNIQUEMENT ce qui est nettement visible sur la photo, sans rien supposer. Une haie seulement si c’est clairement une haie (bande continue d’arbustes, régulière, bien distincte). Ne propose jamais de massif de plantes. Ignore la pelouse et le potager. Donne des polygones serrés en pixels (au moins 4 points) ou, pour un arbre, un centre et un rayon en pixels.\nJSON attendu : {"verif":[{"n":1,"ok":true,"type":"tree|conifer|building|shed|hedge|fence|wall|shrub|bed|terrace|path|driveway|other","nom":"","note":""}],"ajouts":[{"type":"terrace|path|driveway|tree|conifer|shed|hedge|fence|wall","nom":"","materiau":"","poly":[[x,y],[x,y],[x,y],[x,y]],"centre":[x,y],"rayon":0}],"remarque":""}`;
    const j=await askClaude(sys,[imgBlock(url),{type:'text',text:txt}],2500);let nv=0,nf_=0,na=0;
    (j.verif||[]).forEach(v=>{const cd=DET.list.find(x=>x.n===+v.n);if(!cd)return;nv++;if(v.ok===false){cd.on=false;cd.conf='à vérifier';nf_++}else if(cd.conf==='à vérifier'){cd.conf='probable';cd.on=true}
      if(v.type==='conifer'&&cd.cat==='tree')cd.type='pers';if(v.type==='other'){cd.on=false}if(v.nom&&v.ok!==false)cd.name=String(v.nom).slice(0,40);cd.ai=v.note?String(v.note).slice(0,120):'vérifié par l’IA'});
    let n=DET.list.length;(j.ajouts||[]).forEach(a=>{const m=AICAT[a.type];if(!m)return;const cat=m[0];let cd=null;
      if(cat==='tree'){const ce=a.centre||(a.poly&&a.poly.length?[a.poly.reduce((s,p)=>s+p[0],0)/a.poly.length,a.poly.reduce((s,p)=>s+p[1],0)/a.poly.length]:null);if(!ce)return;const pt=pxToLL(I,ce);if(!inPolyLL(pt,D))return;const w=Math.max(2,Math.min(16,(+a.rayon||8)*mpx*2));cd={cat,pt,w,h:Math.max(3,w*1.2),type:m[1]}}
      else{if(!a.poly||a.poly.length<(cat==='hedge'||cat==='fence'?2:3))return;const pts=a.poly.map(p=>pxToLL(I,p));if(!pts.some(p=>inPolyLL(p,D)))return;
        if(cat==='hedge')cd={cat,pts:a.poly.length>2?longAxis(pts):pts,h:1.8,w:1,nat:'haie'};else if(cat==='fence')cd={cat,pts:a.poly.length>2?longAxis(pts):pts,h:m[1]==='mur'?1:1.5,nat:m[1]};
        else if(cat==='bat')cd={cat,pts,h:2.5};else if(cat==='shrub')cd={cat,pts,h:m[1]==='viv'?0.6:1.5,nat:m[1]};else cd={cat,pts,nat:m[1]}}
      const dup=DET.list.some(x=>x.cat===cd.cat&&(cd.pt&&x.pt?llDist(x.pt,cd.pt)<2.5:!cd.pt&&!x.pt&&inPolyLL(cen(cd.pts),x.pts.length>2?x.pts:[...x.pts,x.pts[0]])));if(dup)return;
      const nm=(a.nom&&String(a.nom).slice(0,40))||({path:m[1]==='terrasse'?'Terrasse':m[1]==='parking'?'Accès':'Allée',shrub:m[1]==='viv'?'Massif de vivaces':'Massif arbustif',tree:'Arbre',bat:'Abri de jardin',hedge:'Haie',fence:m[1]==='mur'?'Mur':'Clôture'}[cat]);
      DET.list.push({...cd,name:a.materiau&&cat==='path'?`${nm} (${String(a.materiau).slice(0,20)})`:nm,src:'IA',conf:'à vérifier',on:true,n:++n,ai:'ajouté par l’IA'});na++});
    detDraw();detList();say(`IA : ${nv} élément(s) vérifié(s)${nf_?`, ${nf_} écarté(s)`:''}${na?`, ${na} ajouté(s)`:''}.${j.remarque?' '+String(j.remarque).slice(0,200):''} Contrôlez avant d’ajouter.`)}
  catch(e){say('IA : '+(e.message||e))}finally{if(btn)btn.disabled=false}}
function longAxis(P){let best=[P[0],P[1]],bd=0;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=llDist(P[i],P[j]);if(d>bd){bd=d;best=[P[i],P[j]]}}return best}
{const _dg33=detGo;detGo=async function(){await _dg33();const f=$('#detCard .detfoot');if(f&&!$('#detAI'))f.insertAdjacentHTML('afterend',`<div class="detai"><button type="button" id="detAI"${aiReady()?'':' title="Activez l’IA dans le Menu › IA du site"'}>✨ Vérifier et compléter avec l’IA</button><span class="small" id="detAImsg">L’IA regarde la photo aérienne : elle retire ce qu’elle ne voit pas nettement et ajoute terrasses, allées, arbres et haies visibles (jamais de massif).</span></div>`)}}
document.addEventListener('click',e=>{if(e.target.id==='detAI')detAI()});
{const _dm33=detMeta;detMeta=function(c){return _dm33(c)+(c.ai?' · '+c.ai:'')}}

/* --- 3. taille des fruitiers (règles + photo et IA) --- */
const PRG={pepin:{l:'fruits à pépins',m:[12,1,2,7,8],t:'Taille d’hiver hors gel (décembre à février), puis taille en vert en été (pincer les pousses de l’année à 3–4 feuilles).',
   form:['Garder 3 à 5 branches charpentières bien réparties, en gobelet ou autour d’un axe.','Raccourcir les prolongements d’un tiers, au-dessus d’un œil tourné vers l’extérieur.','Supprimer les pousses qui concurrencent la flèche ou poussent vers l’intérieur.'],
   prod:['Supprimer le bois mort, malade, les branches qui se croisent et les gourmands verticaux.','Garder les lambourdes et les bourses (petits rameaux courts porteurs de boutons à fruits).','Sur les formes palissées : rabattre les rameaux à bois à 3 yeux en hiver et pincer en été.','Éclaircir les fruits en juin s’il y en a trop (1 à 2 par bouquet).'],
   old:['Restaurer sur 3 ans : jamais plus d’un tiers du volume par an.','Commencer par le bois mort et les grosses branches mal placées, en coupant à ras du bourrelet.','Aérer le centre pour faire entrer la lumière.']},
 noyau:{l:'fruits à noyau',m:[7,8,9],t:'Taille légère après la récolte, en été (juillet à septembre) : le bois cicatrise vite et les maladies (plomb, chancre, gomme) entrent moins.',
   form:['Former 3 à 4 charpentières les premières années, tailler peu.','Éviter les grosses coupes : le bois de cerisier et de prunier cicatrise mal.'],
   prod:['Supprimer le bois mort, les branches qui se croisent et les rejets du pied.','Raccourcir les branches trop longues sur une ramification bien placée.','Ne jamais tailler en hiver par temps humide.'],old:['Rajeunir progressivement, une ou deux grosses branches par été au maximum.','Protéger les grosses plaies avec un mastic si l’arbre est fragile.']},
 pecher:{l:'pêcher, nectarinier',m:[3,4],t:'Taille au début du printemps, à la floraison (mars–avril) : le pêcher ne fructifie que sur le bois de l’année précédente.',
   form:['Former un gobelet de 3 charpentières.'],prod:['Garder des rameaux d’un an bien répartis, raccourcis à 4–6 boutons à fleurs.','Supprimer les rameaux qui ont déjà porté des fruits (ils ne refleuriront pas).','Remplacer chaque année environ la moitié du bois fruitier.'],old:['Rabattre sur des pousses jeunes pour relancer la production.']},
 figuier:{l:'figuier',m:[3,4,6],t:'Taille en fin d’hiver (mars), quand les gelées sont passées ; pincement en juin.',form:['Laisser 3 à 5 tiges ou un tronc court.'],prod:['Supprimer le bois gelé, mort et les branches trop serrées au centre.','Pincer en juin l’extrémité des pousses à 5–6 feuilles pour favoriser les figues d’automne.'],old:['Recéper les vieilles tiges au ras du sol : de nouvelles repousseront.']},
 noyer:{l:'noyer, noisetier',m:[8,9],t:'Taille rare, en fin d’été (le noyer « pleure » en hiver).',form:['Former un tronc et une couronne équilibrée.'],prod:['Supprimer seulement le bois mort et les branches gênantes.','Noisetier : supprimer chaque hiver 1 à 2 vieilles tiges au ras du sol.'],old:['Noisetier : recéper les tiges de plus de 8 ans.']},
 vigne:{l:'vigne',m:[12,1,2,6,7],t:'Taille d’hiver hors gel (décembre à février), puis ébourgeonnage et rognage en été.',form:['Former un cordon ou un Guyot sur 2–3 ans.'],prod:['Cordon : tailler chaque rameau à 2 yeux (« coursons »).','Guyot : garder une baguette de 6–10 yeux et un courson à 2 yeux.','En juin : supprimer les pousses sans grappe, rogner au-dessus de 2–3 feuilles après la dernière grappe.'],old:['Rabattre sur un gourmand bien placé pour reconstituer un bras.']},
 baie:{l:'petits fruits',m:[11,12,1,2,7],t:'Taille en hiver (novembre à février) ; framboisiers non remontants après la récolte.',form:['Garder 6 à 8 tiges vigoureuses.'],prod:['Groseillier, cassissier : supprimer chaque hiver les tiges de plus de 3–4 ans au ras du sol.','Framboisier remontant : couper toutes les tiges au ras en fin d’hiver.','Framboisier non remontant : couper les tiges qui ont fructifié, juste après la récolte.','Myrtillier : tailler peu, supprimer le bois mort et quelques vieilles tiges.'],old:['Rajeunir en recépant un tiers des tiges chaque année.']},
 kiwi:{l:'kiwi',m:[1,2,7],t:'Taille d’hiver (janvier–février) puis pincements en été.',form:['Former une charpente horizontale sur un support solide.'],prod:['Raccourcir les rameaux ayant fructifié à 2–3 yeux au-delà du dernier fruit.','En été, pincer les pousses à 6–8 feuilles après le dernier fruit.'],old:['Supprimer les vieux bras épuisés.']}};
const PRF=[['Pommier','pepin'],['Poirier','pepin'],['Cognassier','pepin'],['Néflier','pepin'],['Prunier','noyau'],['Cerisier','noyau'],['Abricotier','noyau'],['Pêcher ou nectarinier','pecher'],['Figuier','figuier'],['Noyer','noyer'],['Noisetier','noyer'],['Vigne','vigne'],['Groseillier','baie'],['Cassissier','baie'],['Framboisier','baie'],['Myrtillier','baie'],['Kiwi','kiwi']];
const PRFO=[['ht','Haute tige'],['dt','Demi-tige'],['bt','Basse tige (gobelet)'],['fus','Fuseau ou axe'],['pal','Palissé / espalier'],['cor','Cordon'],['buis','Buisson (petits fruits)'],['lian','Liane palissée (vigne, kiwi)']];
const PRET=[['jeune','Jeune (formation)'],['adulte','Adulte en production'],['vieux','Âgé ou négligé'],['malade','Malade ou abîmé']];
S.prune=S.prune||[];let PR33={sel:'new',photos:[],busy:false,res:null};
function prDef(){if(PR33.sel!=='new'){const f=S.fruits[+PR33.sel];if(f){const nm=FRUITS[f.sp].n,k=(PRF.find(x=>x[0].startsWith(nm))||PRF[0])[0];return{sp:k,forme:f.forme||'dt',age:f.age||3,h:fruitForme(f).h,etat:'jeune'}}}return{sp:'Pommier',forme:'dt',age:8,h:4,etat:'adulte'}}
function prHtml(){const d=PR33.d||(PR33.d=prDef());return `<h4>✂️ Taille de mes fruitiers</h4><p class="small">Choisissez l’arbre, indiquez sa forme et son âge, ajoutez une ou deux photos : le site propose comment et quand le tailler.</p>
  <div class="frow"><label>Arbre<select id="prSel"><option value="new"${PR33.sel==='new'?' selected':''}>Un fruitier de mon jardin (non dessiné)</option>${S.fruits.map((f,i)=>`<option value="${i}"${String(i)===PR33.sel?' selected':''}>${esc(FRUITS[f.sp].n)} ${i+1} (dessiné)</option>`).join('')}</select></label>
  <label>Essence<select data-pr="sp">${PRF.map(([n])=>`<option${d.sp===n?' selected':''}>${n}</option>`).join('')}</select></label><label>Forme<select data-pr="forme">${PRFO.map(([k,l])=>`<option value="${k}"${d.forme===k?' selected':''}>${l}</option>`).join('')}</select></label>
  <label>Âge (ans)<input type="number" min="0" max="150" step="1" data-pr="age" value="${d.age}"></label><label>Hauteur (m)<input type="number" min="0.3" max="25" step="0.5" data-pr="h" value="${d.h}"></label><label>État<select data-pr="etat">${PRET.map(([k,l])=>`<option value="${k}"${d.etat===k?' selected':''}>${l}</option>`).join('')}</select></label></div>
  <div class="chips"><button type="button" id="prCam">📷 Photo</button><button type="button" id="prLib">🖼️ Ma photothèque</button><span class="prthumbs">${PR33.photos.map((u,i)=>`<span class="prth"><img src="${u}" alt="Photo ${i+1}"><button type="button" data-prx="${i}" aria-label="Retirer">×</button></span>`).join('')}</span>
  <button type="button" class="pri" id="prGo"${PR33.busy?' disabled':''}>${PR33.busy?'Analyse…':PR33.photos.length&&aiReady()?'✨ Proposer une taille (photo + IA)':'Proposer une taille'}</button></div>
  <input type="file" id="prFileCam" accept="image/*" capture="environment" hidden><input type="file" id="prFileLib" accept="image/*" multiple hidden>
  ${PR33.photos.length&&!aiReady()?'<p class="small">Sans IA active, la proposition se base sur l’essence, la forme et l’âge (Menu › IA du site).</p>':''}<div id="prOut">${PR33.res?prOut(PR33.res):''}</div>
  ${S.prune.length?`<h5>Tailles enregistrées</h5><ul class="prsaved">${S.prune.map((p,i)=>`<li><b>${esc(p.label)}</b> <span class="small">${p.months.map(m=>MOL[m-1]).join(', ')}</span> <button type="button" class="tx" data-prdel="${i}" aria-label="Supprimer">×</button></li>`).join('')}</ul>`:''}`}
function prRules(d){const g=PRG[(PRF.find(x=>x[0]===d.sp)||PRF[0])[1]],ph=d.etat==='jeune'||+d.age<=4?'form':d.etat==='vieux'||+d.age>=40?'old':'prod',steps=[...(ph==='prod'?[]:g[ph]),...g.prod].slice(0,7);if(d.etat==='malade')steps.unshift('Couper d’abord le bois malade 10 à 20 cm sous la partie atteinte et désinfecter l’outil entre chaque coupe.');
  const fl=PRFO.find(x=>x[0]===d.forme);if(['pal','cor'].includes(d.forme))steps.push('Forme palissée : attacher les nouvelles pousses horizontalement, sans serrer.');if(+d.h>4)steps.push('Au-delà de 4 m, travailler sur une échelle stable à trois pieds, ou faire appel à un élagueur.');
  return{diag:`${d.sp} ${fl?fl[1].toLowerCase():''}, ${d.age} ans : ${ph==='form'?'taille de formation':ph==='old'?'taille de restauration':'taille d’entretien et de fructification'}.`,periode:g.t,months:g.m,steps,garder:[],eviter:['Ne pas tailler par temps de gel ou de pluie.','Ne pas laisser de chicots : couper juste au-dessus d’un œil ou au ras du bourrelet.','Outils propres et bien affûtés (sécateur, ébrancheur, scie d’élagage).'],suivant:ph==='old'?'Poursuivre la restauration l’an prochain (un tiers par an).':'Renouveler chaque année à la même période.',src:'règles'}}
function prOut(r){return `<div class="prres"><p><b>${esc(r.diag)}</b></p><p>🗓️ ${esc(r.periode)}</p><ol>${r.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${r.garder&&r.garder.length?`<p><b>À garder :</b> ${esc(r.garder.join(' ; '))}</p>`:''}${r.eviter&&r.eviter.length?`<p class="small"><b>À éviter :</b> ${esc(r.eviter.join(' ; '))}</p>`:''}${r.suivant?`<p class="small">➡️ ${esc(r.suivant)}</p>`:''}
  <p class="small muted">${r.src==='IA'?'Proposition de l’IA à partir de vos photos : vérifiez sur place avant de couper.':'Proposition générale selon l’essence, la forme et l’âge.'}</p><div class="chips"><button type="button" class="pri" id="prSave">📅 Ajouter à mon plan d’entretien</button></div></div>`}
async function prRun(){const d=PR33.d;let r=prRules(d);
  if(PR33.photos.length&&aiReady()){PR33.busy=true;renderPrune();try{const sys='Tu es arboriculteur fruitier en Belgique. Réponds uniquement en JSON valide, en français simple, sans texte autour.';
      const txt=`Fruitier : ${d.sp}, forme ${(PRFO.find(x=>x[0]===d.forme)||[0,''])[1]}, ${d.age} ans, environ ${d.h} m de haut, état déclaré : ${(PRET.find(x=>x[0]===d.etat)||[0,''])[1]}. Climat belge${PLACE.commune?' ('+PLACE.commune+')':''}. Regarde les photos et propose la taille de cette année : ce que tu vois (vigueur, bois mort, gourmands, branches mal placées, maladies), la période, les coupes dans l’ordre, ce qu’il faut garder, les erreurs à éviter, ce qu’il faudra faire l’an prochain. JSON : {"diag":"","periode":"","mois":[1,2],"etapes":["",""],"garder":[""],"eviter":[""],"suivant":""}`;
      const j=await askClaude(sys,[...PR33.photos.map(imgBlock),{type:'text',text:txt}],1500);
      if(j&&Array.isArray(j.etapes)&&j.etapes.length)r={diag:String(j.diag||r.diag),periode:String(j.periode||r.periode),months:(j.mois||[]).map(Number).filter(m=>m>=1&&m<=12),steps:j.etapes.map(String).slice(0,10),garder:(j.garder||[]).map(String).slice(0,5),eviter:(j.eviter||[]).map(String).slice(0,5),suivant:String(j.suivant||''),src:'IA'};if(!r.months.length)r.months=prRules(d).months}
    catch(e){toast('IA indisponible : proposition selon les règles générales ('+(e.message||e)+').')}finally{PR33.busy=false}}
  PR33.res=r;renderPrune();const o=$('#prOut');if(o)o.scrollIntoView({behavior:'smooth',block:'nearest'})}
function renderPrune(){const c=$('#pruneCard');if(c)c.innerHTML=prHtml()}
{const vb=$('#verger .in');if(vb)vb.insertAdjacentHTML('beforeend','<div class="card prcard" id="pruneCard"></div>');renderPrune()}
$('#verger').addEventListener('change',async e=>{const t=e.target;if(t.id==='prSel'){PR33.sel=t.value;PR33.d=null;PR33.res=null;renderPrune();return}if(t.dataset.pr){PR33.d[t.dataset.pr]=t.type==='number'?+t.value:t.value;PR33.res=null;return}
  if(t.id==='prFileCam'||t.id==='prFileLib'){for(const f of [...t.files].slice(0,2-PR33.photos.length)){try{PR33.photos.push((await shrink(f,1280)).url)}catch(err){}}t.value='';renderPrune()}});
$('#verger').addEventListener('click',e=>{const t=e.target;if(t.id==='prCam')$('#prFileCam').click();if(t.id==='prLib')$('#prFileLib').click();if(t.dataset.prx!=null){PR33.photos.splice(+t.dataset.prx,1);renderPrune()}if(t.id==='prGo')prRun();
  if(t.id==='prSave'&&PR33.res){const d=PR33.d,lab=`${d.sp}${PR33.sel!=='new'?' '+(+PR33.sel+1):''} (${(PRFO.find(x=>x[0]===d.forme)||[0,''])[1].toLowerCase()})`;S.prune=S.prune.filter(p=>p.label!==lab);S.prune.push({label:lab,months:PR33.res.months,task:'Taille : '+PR33.res.periode.split(/[.;:]/)[0],steps:PR33.res.steps.slice(0,6)});saveNow(true);renderPrune();try{renderMaint()}catch(err){}toast('Taille ajoutée au plan d’entretien et aux rappels d’agenda.')}
  if(t.dataset.prdel!=null){S.prune.splice(+t.dataset.prdel,1);saveNow(true);renderPrune();try{renderMaint()}catch(err){}}});

/* --- 4. plan d’entretien complet (projet, existant gardé, photos) --- */
S.mtx=S.mtx||[];let MT33={sel:'',photos:[],busy:false,res:null,open:{}};
const matKind=a=>{const m=String((a.opts&&(a.opts.mat||a.opts.rev))||'').toLowerCase();return/compo/.test(m)?'compo':/bois|pin|ch[eê]ne|robinier|ip[eé]|exo|m[eé]l[eè]ze|douglas|lame/.test(m)?'bois':/gravier|dolomie|stab|concass/.test(m)?'gravier':'mineral'};
function maintPlan(){const P=[],add=(el,ic,t,months,how,hrs,grp,cov)=>P.push({el,ic,t,months,how,hrs:hrs||0,grp:grp||'projet',cov});const A=pts=>areaLL(pts);
  if(S.bed&&S.bed.ll){const a=A(S.bed.ll);add('Massif','🌸','Rabattre vivaces et graminées',[2,3],'Couper les tiges sèches à 10 cm du sol avant la reprise ; laisser les graminées jusqu’en mars pour les oiseaux.',a*0.04,'projet',1);add('Massif','🌸','Désherber et pailler',[4,5,6,9],'Arracher les herbes jeunes, compléter le paillis (5 à 7 cm).',a*0.12,'projet',1);add('Massif','🌸','Arroser les deux premiers étés',[6,7,8],'Arrosage profond une fois par semaine par temps sec, au pied.',a*0.03);add('Massif','🌸','Diviser les vivaces trop grandes (tous les 3 à 5 ans)',[3,10],'Diviser à la bêche les touffes qui se dégarnissent au centre.',a*0.02)}
  S.hedges.forEach((h,i)=>{const L_=lenLL(h.pts),t=h.type||'champetre',nm=`Haie ${i+1}`;if(t==='taillee'){add(nm,'🌿','Taille',[6,9],'Deux tailles par an au taille-haie ; éviter du 1er avril au 31 juillet si des oiseaux nichent.',L_*0.12)}else if(t==='fleurie')add(nm,'🌿','Taille légère après la floraison',[6,7],'Supprimer les rameaux défleuris et les plus vieux bois.',L_*0.08);else add(nm,'🌿','Taille d’entretien (tous les 1 à 2 ans)',[11,2],'Hors période de nidification ; recéper quelques vieilles tiges pour rajeunir.',L_*0.06);add(nm,'🌿','Pailler et désherber le pied (3 premières années)',[4,10],'Paillis de feuilles ou de broyat.',L_*0.03)});
  S.lawns.forEach((l,i)=>{const a=A(l.pts),nm=S.lawns.length>1?`Pelouse ${i+1}`:'Pelouse';add(nm,'🟩','Tonte',[3,4,5,6,7,8,9,10,11],'Toutes les 1 à 2 semaines en saison, à 6–8 cm ; laisser l’herbe coupée sur place (« mulching »).',a*0.012*22);add(nm,'🟩','Scarifier et regarnir',[4,9],'Retirer la mousse, semer dans les zones dégarnies.',a*0.01);add(nm,'🟩','Engrais organique',[4,9],'Engrais lent à base de matières organiques.',a*0.002)});
  S.fruits.forEach((f,i)=>{const nm=`${FRUITS[f.sp].n} ${i+1}`,pr=S.prune.find(p=>p.label.startsWith(nm.split(' ')[0])&&p.label.includes(' '+(i+1)+' '));if(!pr){const g=PRG[(PRF.find(x=>x[0].startsWith(FRUITS[f.sp].n))||PRF[0])[1]];add(nm,'🍎','Taille',g.m,g.t,1.5)}add(nm,'🍎','Surveiller pucerons et maladies',[5,6],'Favoriser les coccinelles ; retirer les fruits momifiés.',0.3)});
  S.prune.forEach(p=>add(p.label,'✂️',p.task||'Taille',p.months,(p.steps||[]).join(' '),1.5,'taille'));
  (S.trees||[]).forEach((t,i)=>{const nm=typeof tName==='function'?tName(t):`Arbre ${i+1}`;add(nm,'🌳','Arroser les deux premiers étés',[5,6,7,8],'40 litres par semaine par temps sec, au pied.',2);add(nm,'🌳','Vérifier tuteur et lien',[3,10],'Desserrer le lien pour qu’il n’étrangle pas le tronc ; retirer le tuteur après 2–3 ans.',0.2);add(nm,'🌳','Taille de formation',[12,1,2],'Supprimer les branches en concurrence avec la flèche et le bois mort.',0.5)});
  S.ponds.forEach((p,i)=>{const nm=S.ponds.length>1?`Mare ${i+1}`:'Mare';add(nm,'💧','Retirer les feuilles mortes',[10,11],'Filet ou épuisette avant qu’elles ne coulent.',1);add(nm,'💧','Éclaircir les plantes de berge (un tiers)',[9,10],'Laisser les débris 24 h au bord pour que la faune regagne l’eau.',1);add(nm,'💧','Compléter avec de l’eau de pluie',[7,8],'Jamais d’eau de ville riche en calcaire et nitrates si possible.',0.5)});
  S.potagers.forEach((p,i)=>{const nm=S.potagers.length>1?`Potager ${i+1}`:'Potager',a=A(p.pts);add(nm,'🥕','Préparer les planches et apporter du compost',[3],'Aérer à la grelinette sans retourner.',a*0.05);add(nm,'🥕','Semis, plantations, désherbage',[4,5,6],'Après les Saints de glace pour les légumes frileux.',a*0.25);add(nm,'🥕','Récoltes et arrosage',[6,7,8,9],'Arroser le soir, au pied.',a*0.2);add(nm,'🥕','Semer un engrais vert',[9,10],'Phacélie, moutarde ou seigle pour couvrir le sol en hiver.',a*0.02)});
  (S.vines||[]).forEach((v,i)=>{const nm=`Vigne ${i+1}`;add(nm,'🍇','Taille d’hiver',[1,2],'Cordon : 2 yeux par courson.',1);add(nm,'🍇','Ébourgeonner et rogner',[5,6,7],'Supprimer les pousses sans grappe.',1)});
  (S.zones||[]).forEach(z=>{const a=A(z.pts);if(z.kind==='foret')add('Micro-forêt','🌲','Désherber, pailler, arroser (3 premières années)',[4,5,6,7,8],'Ensuite la forêt devient autonome.',a*0.05);else if(z.kind==='pluie'||z.kind==='noue')add(z.kind==='pluie'?'Jardin de pluie':'Noue','🌧️','Nettoyer l’arrivée et le trop-plein, rabattre les plantes',[3,10],'Retirer feuilles et sédiments qui bouchent l’arrivée d’eau.',1);else add('Îlot de fraîcheur','🌳','Arroser les jeunes arbres',[6,7,8],'Deux premiers étés.',1)});
  (S.boxes||[]).forEach((b,i)=>add(`Jardinière ${i+1}`,'🪴','Arroser, nourrir, renouveler le terreau',[3,4,5,6,7,8,9],'Arrosage 2 à 3 fois par semaine en été ; terreau renouvelé au printemps.',2));
  (S.amen||[]).forEach((a,i)=>{const k=a.kind,mk=matKind(a),nm=(AK[k]?AK[k].l:k)+' '+(i+1);if(k==='terrasse'){if(mk==='bois')add(nm,'🪵','Nettoyer et saturer le bois',[4,9],'Brosse et savon noir, puis saturateur tous les 1 à 2 ans.',A(a.pts)*0.08);else if(mk==='compo')add(nm,'🪵','Nettoyer',[4,10],'Eau savonneuse et brosse douce.',A(a.pts)*0.02);else add(nm,'🧱','Nettoyer mousses et regarnir les joints',[4,10],'Brosse dure ou nettoyeur à pression douce ; sable polymère dans les joints.',A(a.pts)*0.04)}
    else if(k==='allee'){if(mk==='gravier')add(nm,'🛤️','Désherber, ratisser, recharger',[4,6,9],'Désherbage manuel ou thermique, recharge de gravier tous les 3–4 ans.',A(a.pts)*0.05);else add(nm,'🛤️','Nettoyer et désherber les joints',[4,9],'',A(a.pts)*0.03)}
    else if(k==='piscine'){add(nm,'🏊','Mise en route',[4,5],'Nettoyage, remise en eau, réglage de la filtration.',6);add(nm,'🏊','Entretien hebdomadaire',[6,7,8,9],'Analyse de l’eau, skimmers, fond.',12);add(nm,'🏊','Hivernage',[10],'Baisser le niveau, bâche, flotteurs.',4)}});
  (S.fences||[]).forEach((f,i)=>add(`Clôture ${i+1}`,'🚧','Contrôler poteaux et fixations ; lasure du bois tous les 2–3 ans',[3,5],'',lenLL(f.pts)*0.02));
  /* existant gardé */
  const keep=(k,it)=>typeof fateOf!=='function'||fateOf(k,it)==='keep';
  S.obs.forEach((o,i)=>{if(!keep('obs',o)||o.type==='bat')return;const nm=o.name||obsName(o,i);if(o.type==='caduc'||o.type==='pers'||o.type==='arbu')add(nm,'🌳','Inspection : bois mort, branches cassées',[11,2],o.h>6?'Au-delà de 6 m ou près de la maison, faire appel à un élagueur.':'Supprimer le bois mort au sécateur ou à la scie.',0.5,'existant')});
  S.shapes.forEach(s=>{if(!keep('shapes',s))return;const nm=s.name||SHNAT[s.nat]||'Élément';if(s.kind==='obsLine'&&(s.nat==='haie'||s.nat==='caduc'))add(nm,'🌿','Taille',s.nat==='haie'?[6,9]:[11,2],'Hors période de nidification (1er avril – 31 juillet).',lenLL(s.pts)*0.1,'existant');
    else if(s.kind==='obsPoly'&&s.nat==='viv')add(nm,'🌸','Rabattre, désherber, pailler',[3,5,9],'',A(s.pts)*0.15,'existant');else if(s.kind==='obsPoly'&&s.nat==='arbu')add(nm,'🌳','Taille des arbustes',[3,7,11],'Arbustes à floraison de printemps : après la floraison ; d’été : en fin d’hiver.',A(s.pts)*0.06,'existant');
    else if(s.kind==='obsLine'&&(s.nat==='palissade'||s.nat==='cloture'))add(nm,'🚧','Contrôle et entretien',[4],'',lenLL(s.pts)*0.02,'existant')});
  (S.paths||[]).forEach(p=>{if(!keep('paths',p)||p.nat==='pasjap')return;add(p.label||PATHN[p.nat]||'Chemin','🛤️',p.nat==='terrasse'?'Nettoyer la terrasse':'Désherber et nettoyer',[4,9],'',A(p.pts)*0.03,'existant')});
  S.mtx.forEach(x=>add(x.el,'📷',x.t,x.months,x.how,x.hrs||0.5,'photo'));
  return P}
function maintHtml(){const P=maintPlan(),now=new Date().getMonth()+1,els=[...new Set(P.map(x=>x.el))],tot=P.reduce((a,x)=>a+x.hrs,0),cur=P.filter(x=>x.months.includes(now)),nxt=P.filter(x=>x.months.includes(now%12+1)&&!x.months.includes(now));
  if(!P.length)return '<div class="card"><p>Dessinez votre projet ou détectez l’existant : le plan d’entretien de chaque élément apparaîtra ici.</p></div>';
  const grp={projet:'Mon projet',existant:'Existant gardé',taille:'Tailles des fruitiers',photo:'Diagnostics photo'};
  return `<div class="mtsum"><div class="card"><span class="small">Temps d’entretien estimé</span><b class="big">≈ ${nf(Math.max(1,Math.round(tot)))} h par an</b><span class="small">${els.length} élément${els.length>1?'s':''}</span></div>
   <div class="card mtnow"><span class="small">En ${MOL[now-1]}</span>${cur.length?`<ul>${cur.slice(0,6).map(x=>`<li>${x.ic} <b>${esc(x.el)}</b> : ${esc(x.t)}</li>`).join('')}${cur.length>6?`<li class="small">… et ${cur.length-6} autre(s)</li>`:''}</ul>`:'<p class="small">Rien d’urgent ce mois-ci.</p>'}${nxt.length?`<p class="small">Le mois prochain : ${nxt.slice(0,3).map(x=>esc(x.t.toLowerCase())+' ('+esc(x.el)+')').join(', ')}${nxt.length>3?'…':''}</p>`:''}</div></div>
   <div class="mtgridw"><table class="mtgrid"><thead><tr><th>Élément</th>${MI.map((m,i)=>`<th class="${i+1===now?'now':''}" title="${MOL[i]}">${m}</th>`).join('')}</tr></thead><tbody>${els.map(el=>{const T=P.filter(x=>x.el===el);return `<tr><th><span>${T[0].ic}</span> ${esc(el)}${T[0].grp==='existant'?' <span class="tagx">existant</span>':''}</th>${MI.map((m,i)=>{const t=T.filter(x=>x.months.includes(i+1));return `<td class="${i+1===now?'now':''}${t.length?' on':''}" title="${esc(t.map(x=>x.t).join(' · '))}">${t.length?'●':''}</td>`}).join('')}</tr>`}).join('')}</tbody></table></div>
   ${Object.entries(grp).map(([g,lab])=>{const E=els.filter(el=>P.find(x=>x.el===el).grp===g);if(!E.length)return'';return `<h4>${lab}</h4><div class="mtcards">${E.map(el=>{const T=P.filter(x=>x.el===el);return `<details class="mtc"${MT33.open[el]?' open':''} data-mto="${esc(el)}"><summary><span>${T[0].ic}</span> <b>${esc(el)}</b> <span class="small">${T.length} travau${T.length>1?'x':''} · ≈ ${nf(Math.max(0.5,Math.round(T.reduce((a,x)=>a+x.hrs,0)*2)/2),1)} h/an</span></summary><ul>${T.map(x=>`<li><b>${esc(x.t)}</b> <span class="mo">${x.months.map(m=>MOL[m-1]).join(', ')}</span>${x.how?`<br><span class="small">${esc(x.how)}</span>`:''}</li>`).join('')}</ul></details>`}).join('')}</div>`}).join('')}
   <p class="small muted">Temps indicatifs pour un jardinier amateur. Les rappels d’agenda (onglet Rapport) reprennent ce plan.</p>`}
function mtxHtml(){const els=[...new Set(maintPlan().filter(x=>x.grp!=='photo').map(x=>x.el))];return `<h4>📷 Diagnostic d’entretien par photo</h4><p class="small">Photographiez un massif, une haie, une pelouse, une terrasse, un arbre… : l’IA décrit son état et ajoute les travaux à faire au plan.</p>
  <div class="frow"><label>Élément<select id="mtxEl"><option value="">Autre (préciser)</option>${els.map(e=>`<option${MT33.sel===e?' selected':''}>${esc(e)}</option>`).join('')}</select></label><label>Précision<input type="text" id="mtxTxt" placeholder="Ex. : la pelouse jaunit, la haie se dégarnit en bas"></label></div>
  <div class="chips"><button type="button" id="mtxCam">📷 Photo</button><button type="button" id="mtxLib">🖼️ Ma photothèque</button><span class="prthumbs">${MT33.photos.map((u,i)=>`<span class="prth"><img src="${u}" alt="Photo ${i+1}"><button type="button" data-mtxx="${i}" aria-label="Retirer">×</button></span>`).join('')}</span><button type="button" class="pri" id="mtxGo"${MT33.busy||!MT33.photos.length?' disabled':''}>${MT33.busy?'Analyse…':'✨ Diagnostiquer'}</button></div>
  <input type="file" id="mtxFileCam" accept="image/*" capture="environment" hidden><input type="file" id="mtxFileLib" accept="image/*" multiple hidden>${aiReady()?'':'<p class="small">Le diagnostic par photo demande l’IA (Menu › IA du site).</p>'}
  <div id="mtxOut">${MT33.res?`<div class="prres"><p><b>${esc(MT33.res.etat||'')}</b>${MT33.res.urgence?` <span class="tagx">${esc(MT33.res.urgence)}</span>`:''}</p><ul>${(MT33.res.actions||[]).map(a=>`<li><b>${esc(a.t)}</b> <span class="mo">${(a.mois||[]).map(m=>MOL[m-1]).filter(Boolean).join(', ')}</span>${a.comment?`<br><span class="small">${esc(a.comment)}</span>`:''}</li>`).join('')}</ul>${MT33.res.conseils?`<p class="small">${esc(MT33.res.conseils)}</p>`:''}<div class="chips"><button type="button" class="pri" id="mtxSave">📅 Ajouter ces travaux au plan</button></div></div>`:''}</div>
  ${S.mtx.length?`<p class="small">${S.mtx.length} travau${S.mtx.length>1?'x':''} issu${S.mtx.length>1?'s':''} de photos dans le plan. <button type="button" class="exlink" id="mtxClear">Les retirer</button></p>`:''}`}
async function mtxRun(){if(!aiReady()){aiOpen();return}MT33.busy=true;renderMaint();const el=$('#mtxEl')?$('#mtxEl').value:'',tx=$('#mtxTxt')?$('#mtxTxt').value.trim():'';MT33.sel=el;
  try{const sys='Tu es jardinier paysagiste en Belgique. Réponds uniquement en JSON valide, en français simple.';const txt=`Élément du jardin : ${el||'non précisé'}${tx?'. Remarque du propriétaire : '+tx:''}. Climat belge${PLACE.commune?' ('+PLACE.commune+')':''}, mois actuel : ${MOL[new Date().getMonth()]}. Décris l’état visible (vigueur, maladies, ravageurs, mauvaises herbes, usure), puis liste les travaux d’entretien à faire avec les mois conseillés. JSON : {"element":"","etat":"","urgence":"à faire maintenant|dans les semaines à venir|rien d’urgent","actions":[{"t":"","mois":[3,4],"comment":""}],"conseils":""}`;
    const j=await askClaude(sys,[...MT33.photos.map(imgBlock),{type:'text',text:txt}],1400);if(!j||!Array.isArray(j.actions))throw new Error('réponse incomplète');j.actions=j.actions.slice(0,8).map(a=>({t:String(a.t||'').slice(0,90),mois:(a.mois||[]).map(Number).filter(m=>m>=1&&m<=12),comment:String(a.comment||'').slice(0,240)})).filter(a=>a.t);j.el=el||String(j.element||'Élément photographié').slice(0,40);MT33.res=j}
  catch(e){toast('Diagnostic impossible : '+(e.message||e))}finally{MT33.busy=false;renderMaint()}}
function renderMaint(){const b=$('#maintBox');if(b)b.innerHTML=maintHtml();const x=$('#mtxBox');if(x)x.innerHTML=mtxHtml()}
{const sh=$('#entretien .shead');if(sh){sh.querySelector('h2').textContent='Entretien de mon jardin';const s=sh.querySelector('.src');if(s)s.textContent='Plan d’entretien de chaque élément (projet et existant), tailles, diagnostics par photo et reconnaissance des plantes';
  sh.insertAdjacentHTML('afterend','<div id="maintBox"></div><div class="card" id="mtxBox"></div><h3 class="mth">🌿 Reconnaître mes plantes sur photo</h3>')}}
$('#entretien').addEventListener('toggle',e=>{const d=e.target.closest&&e.target.closest('[data-mto]');if(d)MT33.open[d.dataset.mto]=d.open},true);
$('#entretien').addEventListener('change',async e=>{const t=e.target;if(t.id==='mtxFileCam'||t.id==='mtxFileLib'){for(const f of [...t.files].slice(0,3-MT33.photos.length)){try{MT33.photos.push((await shrink(f,1280)).url)}catch(err){}}t.value='';MT33.res=null;renderMaint()}if(t.id==='mtxEl')MT33.sel=t.value});
$('#entretien').addEventListener('click',e=>{const t=e.target;if(t.id==='mtxCam')$('#mtxFileCam').click();if(t.id==='mtxLib')$('#mtxFileLib').click();if(t.dataset.mtxx!=null){MT33.photos.splice(+t.dataset.mtxx,1);renderMaint()}if(t.id==='mtxGo')mtxRun();
  if(t.id==='mtxSave'&&MT33.res){MT33.res.actions.filter(a=>a.mois.length).forEach(a=>S.mtx.push({el:MT33.res.el,t:a.t,months:a.mois,how:a.comment}));MT33.res=null;MT33.photos=[];saveNow(true);renderMaint();toast('Travaux ajoutés au plan d’entretien.')}
  if(t.id==='mtxClear'){S.mtx=[];saveNow(true);renderMaint()}});
{const _ic33=itemsChanged;itemsChanged=function(a){_ic33(a);if(!$('#entretien').classList.contains('tabhide'))renderMaint()}}
{const _at33=applyTabs;applyTabs=function(sel){_at33(sel);if(sel.includes('entretien'))renderMaint();if(sel.includes('verger'))renderPrune()}}
{const _ct33=careTasksByMonth;careTasksByMonth=function(){const M=_ct33();try{maintPlan().filter(x=>x.grp!=='projet'||!/^(Haie|Pelouse|Mare|Potager|Massif)/.test(x.el)).forEach(x=>x.months.forEach(m=>{if(m<1||m>12)return;const k=x.t,s=M[m-1].get(k)||new Set();s.add(x.el);M[m-1].set(k,s)}))}catch(e){}return M}}
{const _ser33=serialize;serialize=function(){const d=_ser33();d.set.prune=S.prune;d.set.mtx=S.mtx;return d}}
{const _rs33=restoreSettings;restoreSettings=function(t){_rs33(t);S.prune=Array.isArray(t&&t.prune)?t.prune:[];S.mtx=Array.isArray(t&&t.mtx)?t.mtx:[];try{renderPrune();renderMaint()}catch(e){}}}
{const _vs33=v4Sections;v4Sections=function(){const o=_vs33();try{const P=maintPlan();if(P.length){const els=[...new Set(P.map(x=>x.el))],rows=els.map(el=>{const T=P.filter(x=>x.el===el);return[el,T.map(x=>x.t).join(' ; '),[...new Set(T.flatMap(x=>x.months))].sort((a,b)=>a-b).map(m=>MI[m-1]).join(' ')]}),tot=Math.round(P.reduce((a,x)=>a+x.hrs,0));
    const sec={title:'PLAN D’ENTRETIEN',intro:`Environ ${nf(Math.max(1,tot))} heures d’entretien par an pour ${els.length} élément(s), projet et existant gardé.`,tables:[{head:['Élément','Travaux','Mois'],rows,w:[3000,7838,3000]}]};const i=o.findIndex(s=>s.title==='BUDGET ESTIMATIF'||s.title==='PROPOSITION DE PRIX');i>=0?o.splice(i,0,sec):o.push(sec)}}catch(e){console.warn(e)}return o}}

/* --- 5. carte en grand avec panneaux flottants --- */
let IMM=(()=>{try{const v=localStorage.getItem('plantania:imm');return v==null?true:v==='1'}catch(e){return true}})();const IMMQ=matchMedia('(min-width: 900px)');
const IMMP=[];function immMove(el,dest){if(!el||!dest)return;if(!el.__ph){const ph=document.createComment('imm');el.parentNode.insertBefore(ph,el);el.__ph=ph;IMMP.push(el)}dest.appendChild(el)}
function immBuild(){const w=$('#mapwrap');if(!w||$('#immTop'))return;w.insertAdjacentHTML('beforeend',`<div class="imm-dock" id="immDock"><div class="imm-dh"><b>Mon terrain</b><span class="imm-dbtn"><button type="button" id="immClassic" title="Revenir à la mise en page classique">Vue classique</button><button type="button" id="immFold" aria-expanded="true" title="Replier le panneau">⟩</button></span></div><div class="imm-dfix" id="immTop"></div><div class="imm-dbody" id="immBody"></div></div>
  <button type="button" class="imm-open" id="immOpen" hidden title="Afficher le panneau">⟨ Panneau</button>`);
  ['#immDock','#immOpen'].forEach(s=>{const e=w.querySelector(s);try{if(L.DomEvent&&e){L.DomEvent.disableClickPropagation(e);L.DomEvent.disableScrollPropagation(e)}}catch(err){}['mousedown','dblclick','wheel','touchstart','pointerdown'].forEach(ev=>e&&e.addEventListener(ev,x=>x.stopPropagation(),{passive:true}))})}
const immSec=(id,title,open)=>{let d=$('#imms-'+id);if(!d){$('#immBody').insertAdjacentHTML('beforeend',`<details class="imm-sec" id="imms-${id}"${open?' open':''}><summary>${title}</summary><div></div></details>`);d=$('#imms-'+id)}return d.querySelector('div')};
function immApply(){const on=IMM&&IMMQ.matches,c=$('#carte');if(!c)return;if(on){immBuild();c.classList.add('immersive');const top=$('#immTop');
    immMove($('#phaseBar'),top);
    immMove($('#pmCard'),immSec('pm','Votre projet',!S.pmode));immMove($('#propBox'),immSec('prop','Propositions',true));immMove($('#detCard'),immSec('det','Détection de l’existant',true));immMove($('#fateCard'),immSec('fate','Que devient l’existant ?',true));
    immMove($('#itemsPanel'),immSec('items','Éléments sur la carte',true));immMove($('#consCard'),immSec('cons','Contraintes du site',false));immMove($('#maplegend'),immSec('leg','Légende',false));
    immMove($('#mapSearch'),top);immMove($('.mapbar'),immSec('opt','Options de dessin et plan importé',true));immMove($('#planPanel'),immSec('opt','Options de dessin et plan importé',true));immMove($('.maphead'),top);immMove($('#parcelinfo'),immSec('site','Coordonnées du site',false));
    $('#immDock').hidden=false;immSync()}
  else{c.classList.remove('immersive');IMMP.slice().reverse().forEach(el=>{if(el.__ph&&el.__ph.parentNode){el.__ph.parentNode.insertBefore(el,el.__ph)}});const d=$('#immDock');if(d)d.hidden=true}
  setTimeout(()=>{try{map.invalidateSize()}catch(e){}},80)}
function immSync(){if(!$('#immBody'))return;const cc=$('#consCard');if(cc&&$('#carte').classList.contains('immersive')&&!cc.closest('#immDock'))immMove(cc,immSec('cons','Contraintes du site',false));[['prop','#propBox'],['det','#detCard'],['fate','#fateCard'],['cons','#consCard'],['pm','#pmCard']].forEach(([k,s])=>{const sec=$('#imms-'+k),el=$(s),v=!el||el.hidden||!el.innerHTML.trim();if(sec&&sec.hidden!==v)sec.hidden=v});
  const it=$('#itemsCount'),sm=$('#imms-items summary'),tx0=it?`Éléments sur la carte (${it.textContent})`:'',tx=(typeof LANG!=='undefined'&&LANG!=='fr'&&tx0&&typeof trMemo==='function')?(trMemo(tx0,LANG)||tx0):tx0;if(sm&&it&&sm.textContent!==tx)sm.textContent=tx}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.id==='immFold'){const d=$('#immDock');d.classList.add('folded');$('#carte').classList.add('immfold');$('#immOpen').hidden=false;setTimeout(()=>{try{map.invalidateSize()}catch(err){}},60)}
  if(t.id==='immOpen'){$('#immDock').classList.remove('folded');$('#carte').classList.remove('immfold');t.hidden=true;setTimeout(()=>{try{map.invalidateSize()}catch(err){}},60)}
  if(t.id==='immLay'){const b=$('#immLayBox');b.hidden=!b.hidden;t.setAttribute('aria-expanded',String(!b.hidden))}
  if(t.id==='immClassic'||t.id==='immBack'){IMM=t.id==='immBack';try{localStorage.setItem('plantania:imm',IMM?'1':'0')}catch(err){}immApply();immBackBtn()}});
function immBackBtn(){const mb=document.querySelector('.mapbar');if(!mb)return;let b=$('#immBack');if(!b){mb.insertAdjacentHTML('afterbegin','<button type="button" id="immBack" class="pri">⛶ Carte en grand</button>');b=$('#immBack')}b.hidden=IMM||!IMMQ.matches}
IMMQ.addEventListener?IMMQ.addEventListener('change',()=>{immApply();immBackBtn()}):0;
let immRaf=0;
setTimeout(()=>{immApply();immBackBtn();const ib=$('#immBody');if(ib)new MutationObserver(()=>{if(immRaf)return;immRaf=requestAnimationFrame(()=>{immRaf=0;immSync()})}).observe(ib,{subtree:true,attributes:true,attributeFilter:['hidden'],childList:true})},0);

/* ================= v34 : affichage progressif (questions, étapes, résultats) ================= */
/* --- 1. projet commencé ? --- */
function projStarted(){return S.lat!=null&&!!(S.bed||S.hedges.length||S.lawns.length||S.ponds.length||S.fruits.length||(S.trees||[]).length||S.potagers.length||S.orchards.length||(S.vines||[]).length||(S.zones||[]).length||(S.amen||[]).length||(S.boxes||[]).length||(S.fences||[]).length||(S.demo||[]).length||S.lawnManual>0)}
/* --- 2. « Mes envies » : chaque question apparaît après la réponse à la précédente --- */
S.env._skip=Array.isArray(S.env._skip)?S.env._skip:[];
const envAns=k=>{const v=S.env[k];return(Array.isArray(v)?v.length>0:!!v)||(S.env._skip||[]).includes(k)};
{const _ev34=envVisible;envVisible=function(){const all=_ev34();if(!S.want.size)return[all[0]];const out=[];let open=true;
  all.forEach((Q,i)=>{if(i===0||Q.fu){out.push(Q);return}if(!open)return;out.push(Q);if(!envAns(Q.k))open=false});return out}}
{const _re34=renderEnvies;renderEnvies=function(){_re34();const box=$('#enviesBox');if(!box)return;const V=envVisible(),last=V[V.length-1];
  box.querySelectorAll('.envq').forEach((c,i)=>{const Q=V[i];if(!Q)return;c.dataset.q=Q.k;if(i===V.length-1&&i>0&&!Q.fu&&!envAns(Q.k)){c.classList.add('envcur');c.insertAdjacentHTML('beforeend',`<button type="button" class="envskip" data-envskip="${Q.k}">Passer cette question →</button>`)}});
  const sum=box.querySelector('.envsum');if(sum){const done=S.want.size&&V.filter(Q=>!Q.fu&&Q.k!=='want').every(Q=>envAns(Q.k))&&ENVQ.slice(1).every(Q=>!ENVCOND[Q.k]||ENVCOND[Q.k]()?envAns(Q.k):true);sum.hidden=!S.want.size;sum.classList.toggle('envpartial',!done)}
  const w=box.querySelector('.envwait');if(w)w.textContent='Choisissez une ou plusieurs envies : les questions suivantes apparaîtront selon votre choix.'}}
$('#envies').addEventListener('click',e=>{const b=e.target.closest('[data-envskip]');if(!b)return;const k=b.dataset.envskip;if(!Array.isArray(S.env._skip))S.env._skip=[];if(!S.env._skip.includes(k))S.env._skip.push(k);renderEnvies();saveNow(true);setTimeout(()=>{const n=document.querySelector('#enviesBox .envcur');if(n)n.scrollIntoView({behavior:'smooth',block:'center'})},50)});
/* après une réponse, faire défiler doucement vers la question suivante */
$('#envies').addEventListener('click',e=>{const b=e.target.closest('[data-eq]');if(!b)return;const k=b.dataset.eq;setTimeout(()=>{const Q=ENVQ.find(q=>q.k===k);if(!Q||Q.m)return;const n=document.querySelector('#enviesBox .envcur');if(n&&n.dataset.q!==k){const r=n.getBoundingClientRect();if(r.top>innerHeight*0.75)n.scrollIntoView({behavior:'smooth',block:'center'})}},80)});
/* nouveau projet : aucune envie cochée d’avance */
{const _np34=newProject;newProject=function(){_np34();S.want.clear();S.env._skip=[];try{renderWants();renderEnvies()}catch(e){}}}
try{if(!PRJ.id&&!hasDrawn()&&S.lat==null&&!localStorage.getItem('plantania:current')){S.want.clear();renderEnvies()}}catch(e){}
/* --- 3. étapes : n’afficher que ce qui a du sens à ce moment --- */
{const _ss34=stepSecs;stepSecs=function(n){const s=_ss34(n);if(!WZ.on)return s;if(n===1&&S.lat==null)return s.filter(x=>x!=='synthese');if((n===4||n===5)&&!projStarted())return[];return s}}
function wzEmptyHtml(n){const steps=[[S.want.size>0,'Mes envies','Choisissez ce que vous voulez faire dans votre jardin.',2],[S.lat!=null,'Mon terrain','Placez votre terrain sur la carte (adresse ou clic).',1],[projStarted(),'Mon aménagement','Dessinez au moins un élément, ou acceptez les propositions.',1]];
  return `<div class="in"><div class="card wzempty"><h3>${n===4?'Vos résultats apparaîtront ici':'Votre projet en main apparaîtra ici'}</h3><p>${n===4?'Les plantes, les quantités, le plan et l’entretien s’affichent dès que votre projet est commencé.':'Le rapport, le budget, les primes et les professionnels s’affichent dès que votre projet est commencé.'}</p>
   <ol class="wzck">${steps.map(([ok,t,d,go])=>`<li class="${ok?'ok':''}"><span class="wzi" aria-hidden="true">${ok?'✓':''}</span><span><b>${t}</b><small>${ok?'Fait':d}</small></span>${ok?'':`<button type="button" data-wzgo="${go}">Y aller</button>`}</li>`).join('')}</ol>
   <div class="chips"><button type="button" class="pri" data-wzexp="1">⚡ Projet express : tout préparer en 2 minutes</button></div></div></div>`}
function wzEmpty(){let el=$('#wzEmpty');const n=WZ.step,show=WZ.on&&(n===4||n===5)&&!projStarted();if(!el){$('#stepIntro').insertAdjacentHTML('afterend','<section class="band" id="wzEmpty" hidden></section>');el=$('#wzEmpty')}el.hidden=!show;if(show)el.innerHTML=wzEmptyHtml(n)}
{const _wa34=wizApply;wizApply=function(){_wa34();wzEmpty()}}
document.addEventListener('click',e=>{const g=e.target.closest('[data-wzgo]');if(g){wizGo(+g.dataset.wzgo);return}if(e.target.closest('[data-wzexp]'))expOpen()});
{const _ss34b=setSite;setSite=function(...a){const was=S.lat;_ss34b(...a);if(WZ.on&&WZ.step===1&&was==null&&S.lat!=null){applyTabs(stepSecs(1));wizApply()}renderPm()}}
{const _ic34=itemsChanged;itemsChanged=function(a){_ic34(a);if(WZ.on&&(WZ.step===4||WZ.step===5))wzEmpty()}}
/* --- 4. sur la carte : le choix du type de projet n’apparaît qu’une fois le terrain placé --- */
{const _rp34=renderPm;renderPm=function(){_rp34();const c=$('#pmCard');if(c)c.hidden=S.lat==null}}
{const _ap34=applyPhase;applyPhase=function(){_ap34();const d=$('#detBtn');if(d&&S.lat==null)d.hidden=true;const p=$('#propGo');if(p&&S.lat==null)p.hidden=true}}
renderPm();
window.__p34={projStarted,envVisible:()=>envVisible().map(q=>q.k),wzEmpty};

/* ================= v35 : nouveau style (naturel et chaleureux, en-tête clair) et passe d’ergonomie ================= */
const ICO={massif:'M12 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM12 9.5V4M12 14.5V20M9.5 12H4M14.5 12H20M8.5 8.5L6 6M15.5 15.5L18 18M15.5 8.5L18 6M8.5 15.5L6 18',
 potager:'M5 19l3-8a5 5 0 0 1 8-2l-8 10zM14 7l3-4M16 9l4-2',arbre:'M12 21v-7M12 14c-4 0-6-3-6-6a6 6 0 0 1 12 0c0 3-2 6-6 6z',haie:'M3 20h18M5 20v-6a3 3 0 0 1 6 0v6M13 20v-7a3 3 0 0 1 6 0v7',
 mare:'M3 15c2 2 4 2 6 0s4-2 6 0 4 2 6 0M3 19c2 2 4 2 6 0s4-2 6 0 4 2 6 0M12 11V4l4 3',pelouse:'M3 20h18M6 20l-1-6M9 20v-8M12 20l1-7M15 20v-9M18 20l1-6',
 terrasse:'M3 10h18M3 14h18M3 18h18M5 10v10M19 10v10M8 6h8',fruit:'M12 7c-3-2-8-1-8 5 0 4 3 8 5 8 1 0 2-1 3-1s2 1 3 1c2 0 5-4 5-8 0-6-5-7-8-5zM12 7c0-2 1-4 3-4',
 verger:'M7 21v-5M17 21v-5M7 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zM17 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8z',jardinieres:'M4 12h16l-2 8H6zM8 12V9M12 12V7M16 12V9M10 7a2 2 0 1 1 4 0',
 cloture:'M4 21V7l2-3 2 3v14M16 21V7l2-3 2 3v14M4 11h16M4 17h16',talus:'M3 20L21 8M3 20h18M8 16v-3M13 13v-4M18 10V6',entretien:'M14 4l6 6-9 9H5v-6zM12 6l6 6',
 allee:'M9 3L5 21M15 3l4 18M10 8h4M9 13h6M8 18h8',piscine:'M3 18c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0M7 14V5a2 2 0 0 1 4 0M13 14V5a2 2 0 0 1 4 0M7 9h6',
 foret:'M7 21v-4M7 17l-4 0 4-6-3 0 3-5 3 5-3 0 4 6zM17 21v-6M17 15a4 4 0 1 1 0-8 4 4 0 0 1 0 8z',pluie:'M7 13a4 4 0 1 1 1-7.9A5 5 0 0 1 18 7a3 3 0 0 1 0 6zM8 16l-1 3M12 16l-1 3M16 16l-1 3',
 noue:'M3 8c4 0 5 8 9 8s5-8 9-8M3 20h18',fraicheur:'M12 3v18M5 7l14 10M19 7L5 17',eau:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z',
 create:'M12 21v-9M12 12c-4 0-6-3-6-7 4 0 6 3 6 7zM12 12c0-4 2-7 6-7 0 4-2 7-6 7z',modify:'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',redo:'M4 12a8 8 0 0 1 14-5.3M20 4v5h-5M20 12a8 8 0 0 1-14 5.3M4 20v-5h5',
 low:'M5 19C5 10 11 5 20 4c0 9-5 15-15 15zM5 19l7-7',mid:'M5 19C5 10 11 5 20 4c0 9-5 15-15 15zM5 19l7-7M9 9l3 3',high:'M3 20h18M7 20V9l5-5 5 5v11M10 20v-5h4v5',
 chat:'M4 5h16v11H9l-5 4z',bolt:'M13 2L4 14h7l-1 8 9-12h-7z'};
const ico=(k,sz,col)=>`<svg class="ic" width="${sz||22}" height="${sz||22}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[k]||ICO.massif}" fill="none" stroke="${col||'currentColor'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SCN={auto:['#EEF0E6','#B9C9A4',[[60,70,16,'#E3A73A'],[120,64,22,'#6E9A5A'],[180,72,14,'#C9A7E0']]],ang:['#F7E9D4','#9DBB6E',[[40,78,14,'#E58AA8'],[78,70,10,'#F2C14E'],[120,80,16,'#B57FD6'],[170,74,12,'#E58AA8'],[208,82,14,'#F2C14E']]],
 nat:['#E4EEDC','#6E9A5A',[[46,52,30,'#3F7A4A'],[110,60,24,'#5C9455'],[188,48,34,'#2F6640'],[150,88,10,'#A7C98A']]],jap:['#EEF0EA','#A9B7A0',[[60,70,22,'#C0533A'],[150,90,12,'#8E9488'],[184,92,8,'#8E9488'],[210,60,18,'#4F7A52']]],
 med:['#F9E7C8','#D9B77E',[[46,82,12,'#8B7BC8'],[82,78,10,'#8B7BC8'],[130,62,26,'#8A9A6B'],[196,80,12,'#8B7BC8']]],gra:['#EDEDE8','#BFC4B6',[[50,78,12,'#2F3A33'],[100,78,12,'#2F3A33'],[150,78,12,'#2F3A33'],[200,78,12,'#2F3A33']]],
 eco:['#E2EDF2','#8DB36B',[[40,60,26,'#4F8A4E'],[110,84,8,'#F2C14E'],[140,80,8,'#FFFFFF'],[200,62,24,'#6FA35A']]],viv:['#F3EEDC','#A8BF7A',[[50,84,12,'#D9534F'],[90,80,14,'#E89B3C'],[140,82,12,'#6E9A5A'],[190,80,14,'#D9534F']]],
 ros:['#F8E6E6','#A9C08A',[[50,70,18,'#D9627E'],[100,64,22,'#E89AB0'],[160,70,18,'#C9405E'],[205,80,12,'#F4C6D2']]],nw:['#F1EEE4','#C9C19A',[[40,74,16,'#C9B27A'],[90,70,20,'#B8A36A'],[140,76,14,'#8B6FB8'],[190,70,20,'#C9B27A']]],
 medic:['#EEF2E2','#A7BF85',[[50,80,12,'#9B7FC9'],[100,76,14,'#F2D35B'],[150,80,12,'#7FA36A'],[200,76,14,'#9B7FC9']]]};
const scene=k=>{const [sky,gr,P]=SCN[k]||SCN.auto;return `<svg class="scn" viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="240" height="120" fill="${sky}"/><path d="M0 82C60 62 130 98 240 72V120H0Z" fill="${gr}"/>${P.map(([x,y,r,c])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('')}</svg>`};
const CAREDESC={low:'Quelques heures par an',mid:'Une demi-journée par mois',high:'Un peu chaque semaine'};
/* --- en-tête, menu, boutons flottants --- */
{const sub=document.querySelector('.hdr .sub');if(sub)sub.hidden=true;const ls=document.querySelector('.langsel span');if(ls)ls.classList.add('vh-sr');
  const ml=$('#menuList'),r=$('#resetAll');if(ml&&r)r.insertAdjacentHTML('beforebegin','<button type="button" id="mFb">Donner mon avis</button><button type="button" id="mProb">Signaler un problème</button>');
  document.addEventListener('click',e=>{if(e.target.id==='mFb'||e.target.id==='mProb'){$('#menuList').hidden=true;$('#menuBtn').setAttribute('aria-expanded','false');const f=$('#fbOpen');if(f)f.click()}});
  const ai=$('#aiOpen');if(ai){const t=ai.textContent.trim();ai.innerHTML=`${ico('chat',20)}<span class="ailab">${esc(t)}</span>`;ai.setAttribute('aria-label',t)}
  const mb=$('#menuBtn');if(mb)mb.textContent='Menu'}
/* --- onglets et dialogues : pictogrammes au lieu d’émojis --- */
document.querySelectorAll('#tGroups [data-tg]').forEach(b=>{b.textContent=b.textContent.replace(/^[^\p{L}]+/u,'')});
{const _eo35=exOpenStep;exOpenStep=function(){_eo35();document.querySelectorAll('#expDlg [data-w] .exi').forEach(s=>{const k=s.closest('[data-w]').dataset.w;s.innerHTML=ico(k==='fruit'?'fruit':k,26)});
  document.querySelectorAll('#expDlg [data-xpm] .exi').forEach(s=>{s.innerHTML=ico(s.closest('[data-xpm]').dataset.xpm,26)});document.querySelectorAll('#expDlg [data-c] .exi').forEach(s=>{s.innerHTML=ico(s.closest('[data-c]').dataset.c,24)});
  document.querySelectorAll('#expDlg [data-a] .exi').forEach(s=>{const k=s.closest('[data-a]').dataset.a;s.outerHTML=scene(k)});const k=document.querySelector('#expDlg .exkeep .exi');if(k)k.innerHTML=ico('create',24)}}
{const _rp35=renderPm;renderPm=function(){_rp35();document.querySelectorAll('#pmCard [data-pm] .pmi').forEach(s=>{s.innerHTML=ico(s.closest('[data-pm]').dataset.pm,22)})}}
renderPm();
/* --- « Mes envies » : cartes illustrées, une colonne, résumé sur le côté --- */
{const _re35=renderEnvies;renderEnvies=function(){_re35();const box=$('#enviesBox');if(!box)return;
  box.querySelectorAll('.envq').forEach((c,i)=>{const k=c.dataset.q||(i===0?'want':'');if(k)c.classList.add('q-'+k);const h=c.querySelector('h4');if(h&&!c.querySelector('.qk'))h.insertAdjacentHTML('beforebegin',`<p class="qk">Question ${i+1}</p>`)});
  box.querySelectorAll('[data-eq=want]').forEach(b=>{const k=b.dataset.ev,W=WANTS.find(w=>w[0]===k),lab=b.textContent;b.classList.add('wantc');b.innerHTML=`<span class="wic">${ico(k,24)}</span><span class="wtx"><b>${esc(lab)}</b>${W&&W[2]?`<small>${esc(W[2])}</small>`:''}</span>`});
  box.querySelectorAll('[data-eq=amb]').forEach(b=>{const lab=b.textContent;b.classList.add('ambc');b.innerHTML=`${scene(b.dataset.ev)}<span class="atx">${esc(lab)}</span>`});
  box.querySelectorAll('[data-eq=care]').forEach(b=>{const lab=b.textContent,k=b.dataset.ev;b.classList.add('carec');b.innerHTML=`<span class="cic">${ico(k,22)}</span><b>${esc(lab)}</b><small>${esc(CAREDESC[k]||'')}</small>`});
  const sum=box.querySelector('.envsum');if(sum){const go=sum.querySelector('[data-envnext]');if(go)go.classList.add('cta');if(!sum.querySelector('.sumexp'))sum.querySelector('.chips').insertAdjacentHTML('beforeend',`<button type="button" class="sumexp" data-wexp="1">${ico('bolt',18)} Projet express en 2 minutes</button>`)}}}
/* --- étapes : bouton suivant en accent, sommaire de la page --- */
{const n=$('#stNext');if(n)n.classList.add('cta')}
{const _wa35=wizApply;wizApply=function(){_wa35();if(!WZ.on)return;const si=$('#stepIntro .in');if(!si)return;const secs=curTabs().filter(id=>$('#'+id)&&!$('#'+id).hidden);
  if(secs.length>2)si.insertAdjacentHTML('beforeend',`<nav class="toc" aria-label="Sur cette page"><span>Sur cette page :</span>${secs.map(id=>{const h=document.querySelector('#'+id+' .shead h2');return h?`<a href="#${id}" data-toc="${id}">${esc(h.textContent.trim())}</a>`:''}).join('')}</nav>`)}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-toc]');if(!a)return;e.preventDefault();const s=$('#'+a.dataset.toc);if(s)s.scrollIntoView({behavior:'smooth',block:'start'})});
/* --- résumé visuel des résultats (haut du massif) --- */
function bloomOf(p){const f=p&&p.f;if(!f||f.length<2||!f[0])return[];const a=+f[0],b=+f[1],out=[];if(a<=b){for(let m=a;m<=b;m++)out.push(m)}else{for(let m=a;m<=12;m++)out.push(m);for(let m=1;m<=b;m++)out.push(m)}return out}
function resumeHtml(){const r=S.lastCompo;if(!S.bed||!r||!r.rows)return'';const rows=r.rows.filter(x=>!x.off&&x.p),A=Math.round(r.A),c=cond(),tot=rows.reduce((a,x)=>a+(x.qty||0),0);
  const months=new Set();rows.forEach(x=>bloomOf(x.p).forEach(m=>months.add(m)));const ms=[...months].sort((a,b)=>a-b);let budget='';try{const T=budgetTotals(budgetLines());const v=T.diy||T.pro;if(v)budget=`${nf(Math.round(v[0]/10)*10)} – ${nf(Math.round(v[1]/10)*10)} €`}catch(e){}
  let hrs='';try{hrs=`≈ ${nf(Math.max(1,Math.round(maintPlan().filter(x=>x.el==='Massif').reduce((a,x)=>a+x.hrs,0))))} h / an`}catch(e){}
  const chips=[EXL[c.expo],SL[c.sol]?'Sol '+SL[c.sol].replace(/ \(.*/,'').toLowerCase():'',WL[c.eau]?'Humidité : '+WL[c.eau].toLowerCase():''].filter(Boolean);
  let plan='';try{const bx=$('#plan'),sv=bx&&bx.querySelector('svg');if(sv&&sv.innerHTML.includes('bedclip')&&bx.clientWidth){plan=`<svg class="rs-psvg" viewBox="0 0 ${bx.clientWidth} ${bx.clientHeight}" role="img" aria-label="Plan de plantation du massif">${sv.innerHTML.replace(/bedclip/g,'bedclip35')}</svg>`}else if(typeof timeSvg==='function')plan=timeSvg(3)}catch(e){}
  const colOf=x=>{const k=x.col||(x.p.c&&x.p.c[0]);return COL[k]?COL[k][1]:'#86a85f'};const num=(x,j)=>{const L=S.lastLayout,f=L&&L.rows&&L.rows.find(y=>y.p===x.p||(y.p&&y.p.n===x.p.n));return f&&f.i!=null?f.i+1:j+1};
  return `<div class="rs-head"><p class="qk">Mes résultats</p><h3>Votre massif ${r.st?`« ${esc(r.st.l.toLowerCase())} »`:''} de ${nf(A)} m²</h3><ul class="rs-chips">${chips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
   <div class="rs-row"><figure class="rs-plan">${plan||'<p class="small">Le plan apparaît dès que le terrain et le massif sont dessinés.</p>'}<figcaption>${rows.slice(0,12).map((x,j)=>`<span><i style="background:${colOf(x)}"></i><b>${num(x,j)}</b> ${esc(x.p.n)}</span>`).join('')}</figcaption></figure>
   <div class="rs-tiles"><div class="rs-t"><span>Plantes</span><b>${nf(tot)}</b><small>${rows.length} espèce${rows.length>1?'s':''}</small></div><div class="rs-t"><span>Budget estimé</span><b>${budget||'—'}</b><small>si vous plantez vous-même</small></div>
   <div class="rs-t rs-l"><span>Entretien</span><b>${hrs||'—'}</b><small>surtout au printemps</small></div><div class="rs-t rs-d"><span>Floraison</span><b>${ms.length?`${MOL[ms[0]-1]} → ${MOL[ms[ms.length-1]-1]}`:'feuillage'}</b><small>${ms.length} mois fleuris</small></div></div></div>
   <h4 class="rs-h">Les plantes de votre massif <small>floraison mois par mois</small></h4><div class="rs-plants">${rows.map((x,j)=>{const b=bloomOf(x.p),cc=colOf(x);return `<article><div class="rs-pt"><span class="rs-dot" style="background:${cc}"></span><div><b><span class="rs-n">${num(x,j)}</span>${esc(x.p.n)}</b><i>${esc(x.p.l||'')}</i><small>${x.p.h?nf(x.p.h,1)+' m · ':''}× ${nf(x.qty||0)}</small></div></div>
     <div class="rs-m" role="img" aria-label="${b.length?'Floraison : '+b.map(m=>MOL[m-1]).join(', '):'Sans floraison marquante'}">${MI.map((m,i)=>`<span title="${MOL[i]}" style="${b.includes(i+1)?`background:${/#f3f2ea|#ffffff/i.test(cc)?'#C9C3AE':cc}`:''}"></span>`).join('')}</div></article>`}).join('')}</div>`}
function renderResume(){let el=$('#resumeCard');const sec=$('#massif .in .shead');if(!sec)return;if(!el){sec.insertAdjacentHTML('afterend','<div class="card rescard" id="resumeCard"></div>');el=$('#resumeCard')}const h=resumeHtml();el.hidden=!h;el.innerHTML=h}
{const _rc35=renderCompo;renderCompo=function(){const o=_rc35.apply(this,arguments);try{renderResume()}catch(e){console.warn(e)}return o}}
window.__p35={ico,scene,renderResume};

/* ================= v36 : Pros et achats — une seule carte avec recherche libre ================= */
const GSUG=[['paysagiste','Paysagistes'],['entrepreneur de jardins','Entrepreneurs de jardins'],['pépinière','Pépinières'],['jardinerie','Jardineries'],['magasin de bricolage','Bricolage'],['matériaux de construction','Matériaux'],['location de matériel de jardin','Location de matériel'],['élagueur','Élagueurs']];
function gmSugg(){const L_=[];try{(S.amen||[]).forEach(a=>proFor25(a).slice(0,1).forEach(x=>L_.push(x)))}catch(e){}
  if((S.demo||[]).some(d=>['terrasse','allee','dalle','abri','mur'].includes(d.type)))L_.push(['entreprise démolition terrassement','Démolition']);
  if((S.fences||[]).length)L_.push(['poseur de clôtures','Clôtures']);if((S.ponds||[]).length)L_.push(['création mare naturelle','Mares']);
  return [...new Map([...GSUG,...L_].map(x=>[x[0],x])).values()]}
renderGmaps=function(){const c=$('#prosMapCard');if(!c)return;const keep=$('#gmQ')?$('#gmQ').value:GM.q;
  c.innerHTML=`<form class="gmsearch" id="gmForm" role="search"><label for="gmQ" class="vh-sr">Que cherchez-vous ?</label>
   <input id="gmQ" type="search" value="${esc(keep||'')}" placeholder="Un magasin, une pépinière, un entrepreneur, un nom d’entreprise…" autocomplete="off">
   <button type="submit" class="pri cta">Rechercher</button></form>
   <p class="gmwhere small">Autour de <b>${esc(PLACE.commune||(S.lat!=null?'votre terrain':'la Belgique'))}</b></p>
   <div class="chips gmsug" id="gmCats"><span class="small">Idées :</span>${gmSugg().map(([q,l])=>`<button type="button" data-gq="${esc(q)}" aria-pressed="${GM.q===q}">${esc(l)}</button>`).join('')}</div>
   ${S.lat==null&&!PLACE.commune?'<p class="empty">Placez d’abord votre terrain sur la carte pour chercher autour de chez vous.</p>':''}
   <iframe id="gmFrame" class="gmframe gmbig" title="Google Maps : ${esc(GM.q)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen src="${esc(gmSrc(GM.q))}"></iframe>
   <p class="small"><a id="gmOpen" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(GM.q+' près de '+gmWhere())}" target="_blank" rel="noopener">Ouvrir dans Google Maps</a> pour les avis, les horaires, l’itinéraire et le téléphone.</p>
   <p class="note">Résultats de Google Maps, sans classement ni recommandation de Plantania : comparez les avis et demandez plusieurs devis.</p>`;
  const f=$('#gmFrame');if(f)f.dataset.where=gmWhere()};
{const go=q=>{q=(q||'').trim();if(!q)return;GM.q=q;renderGmaps();const i=$('#gmQ');if(i)i.value=q};
  $('#prosMapCard').addEventListener('submit',e=>{if(e.target.id!=='gmForm')return;e.preventDefault();go($('#gmQ').value)});
  $('#prosMapCard').addEventListener('click',e=>{const b=e.target.closest('[data-gq]');if(b){e.stopImmediatePropagation();const i=$('#gmQ');if(i)i.value=b.dataset.gq;go(b.dataset.gq)}},true)}
/* la liste de liens disparaît : on garde seulement la demande de devis, dans sa propre carte */
{const _rp36=renderPros;renderPros=function(){_rp36();const box=$('#prosBox');if(!box)return;
  [...box.children].forEach(el=>{if(el.matches('.grid2')||el.matches('.xcard')&&/Spécialistes/.test(el.textContent)||el.tagName==='P'&&/^Lieu du projet/.test(el.textContent))el.remove()});
  if(!box.querySelector('.devcard')){const w=document.createElement('div');w.className='card devcard';while(box.firstChild)w.appendChild(box.firstChild);box.appendChild(w)}
  const f=$('#gmFrame');if(!f||f.dataset.where!==gmWhere())renderGmaps()}}
{const sh=$('#pros .shead');if(sh){const h=sh.querySelector('h2'),s=sh.querySelector('.src');if(h)h.textContent='Trouver un professionnel ou un magasin';if(s)s.textContent='Cherchez ce que vous voulez autour de votre terrain'}}
renderGmaps();

/* --- relais IA : message clair quand le navigateur bloque la réponse (« Failed to fetch ») --- */
{const _f36=window.fetch;window.fetch=function(u,o){const url=typeof u==='string'?u:(u&&u.url)||'';const relay=AST&&AST.proxy&&url.indexOf(AST.proxy.replace(/\/+$/,''))===0;
  const p=_f36.apply(this,arguments);if(!relay)return p;
  return p.catch(e=>{if(e&&e.name==='AbortError')throw e;const here=location.protocol==='file:'?'la page est ouverte depuis un fichier : le relais n’accepte que le site en ligne':`le relais n’accepte pas encore l’adresse ${location.origin}`;
    throw new Error(`relais IA injoignable : ${here}. Dans Cloudflare, ALLOWED_ORIGIN doit valoir ${location.protocol==='file:'?'https://arthurtanguy-cell.github.io':location.origin}, puis redéployez. Pour vérifier, ouvrez ${AST.proxy} dans le navigateur`)})}}

/* --- carte : cliquer un élément dessiné pour savoir ce que c'est (même massif, plantes, éléments non cliquables) --- */
const LINEK36=new Set(['hedges','vines','fences']);
function geom36(kind,id){if(kind==='bed')return S.bed&&S.bed.ll?{poly:S.bed.ll}:null;const it=(S[kind]||[]).find(x=>String(x.id)===String(id));if(!it)return null;
  if(it.lat!=null)return{pt:[it.lat,it.lng],r:Math.max(1.2,(it.w||2)/2)};const P=it.pts||it.ll;if(!P||!P.length)return null;
  if(P.length===1)return{pt:P[0],r:Math.max(1.5,(it.w||it.width||3)/2)};
  const line=LINEK36.has(kind)||it.kind==='obsLine'||it.geo==='line'||P.length<3;return line?{line:P,w:(it.w||it.width||it.larg||1)/2}:{poly:P}}
function hits36(lat,lng){let z=19;try{z=map.getZoom()}catch(e){}const mpp=40075016.7*Math.cos(lat*Math.PI/180)/Math.pow(2,(z||19)+8),tol=Math.max(0.4,10*mpp);
  const mp=mPer(lat),X=p=>[(p[1]-lng)*mp,(p[0]-lat)*111320],out=[];
  document.querySelectorAll('#itemsList .itlink').forEach(s=>{const k=s.dataset.k,i=s.dataset.i,g=geom36(k,i);if(!g)return;let d=Infinity;
    if(g.pt){const q=X(g.pt);d=Math.hypot(q[0],q[1])-g.r}
    else if(g.poly){const Q=g.poly.map(X);let ins=false;for(let a=0,b=Q.length-1;a<Q.length;b=a++){const [xa,ya]=Q[a],[xb,yb]=Q[b];if((ya>0)!==(yb>0)&&0<(xb-xa)*(0-ya)/(yb-ya)+xa)ins=!ins}d=ins?0:Math.min(...Q.map((q,j)=>segD(q,Q[(j+1)%Q.length])))}
    else if(g.line){const Q=g.line.map(X);d=Math.min(...Q.slice(1).map((q,j)=>segD(Q[j],q)))-g.w}
    if(d<=tol)out.push({k,i,lab:s.textContent.replace(/^🔒 /,'').trim(),d,small:g.pt?0:g.poly?1:0.5})});
  return out.sort((a,b)=>(a.d>0)-(b.d>0)||a.small-b.small||a.d-b.d)}
function segD(a,b){const dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy;let t=L2?-(a[0]*dx+a[1]*dy)/L2:0;t=Math.max(0,Math.min(1,t));return Math.hypot(a[0]+t*dx,a[1]+t*dy)}
{const _sc36=siteClick;siteClick=function(lat,lng){if(S.mode!=='site')return _sc36(lat,lng);const H=hits36(lat,lng);if(!H.length)return _sc36(lat,lng);
  const ll={lat,lng};if(H.length===1){itemPopup(ll,H[0].k,H[0].i,H[0].lab);return}
  if(!L.popup)return;const d=document.createElement('div');d.className='hitpop';
  d.innerHTML=`<b>Ici, il y a :</b><ul>${H.slice(0,6).map((h,j)=>`<li><button type="button" class="linkb" data-h="${j}">${esc(h.lab)}</button></li>`).join('')}</ul>${curPhase()!=='create'?'<button type="button" class="popdel" data-mv="1">Déplacer le point d’étude ici</button>':''}`;
  d.addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(b){const h=H[+b.dataset.h];map.closePopup();setTimeout(()=>itemPopup(ll,h.k,h.i,h.lab),60);return}if(e.target.closest('[data-mv]')){map.closePopup();try{SITELOCK=false}catch(err){}_sc36(lat,lng)}});
  L.popup().setLatLng(ll).setContent(d).openOn(map)}}
/* --- clic sur un élément : petite fiche sur la carte (ce que c'est, taille, existant ou nouveau) --- */
const KN36={bed:'Massif',hedges:'Haie',lawns:'Pelouse',ponds:'Pièce d’eau',vines:'Vigne',taluses:'Talus',potagers:'Potager',orchards:'Verger',fruits:'Arbre fruitier',trees:'Arbre',fences:'Clôture',paths:'Allée ou chemin',zones:'Zone',amen:'Aménagement',demo:'À retirer ou démolir',boxes:'Jardinière',shapes:'Élément existant',obs:'Élément existant'};
function item36(kind,id){return kind==='bed'?S.bed:(S[kind]||[]).find(x=>String(x.id)===String(id))}
function edShow36(){try{const o=$('#immOpen');if(o&&!o.hidden)o.click();const d=$('#imms-items');if(d)d.open=true;const p=$('#itemsPanel');if(p)p.open=true}catch(e){}}
{const _ip36=itemPopup;itemPopup=function(ll,kind,id,label){const it=item36(kind,id);if(S.mode==='xv_sel'||S.mode==='xf_sel'||!L.popup||!ll||!it)return _ip36(ll,kind,id,label);
  const lk=document.querySelector(`#itemsList .itlink[data-k="${kind}"][data-i="${id}"]`),name=((lk&&lk.textContent)||label||KN36[kind]||'Élément').replace(/^🔒 /,'').trim();
  let ex=false,lock=false;try{ex=isExistItem(kind,it);lock=locked(kind,it)}catch(e){}
  const typ=kind==='obs'&&OBT[it.type]?OBT[it.type].l:kind==='shapes'?(it.kind==='obsLine'?'Mur, clôture ou haie existante':'Bâtiment ou zone existante'):(KN36[kind]||'Élément');
  const P=kind==='bed'?it.ll:it.pts,m=[];try{if(P&&P.length>2&&(kind==='bed'||!LINEK36.has(kind))&&it.kind!=='obsLine')m.push(`surface ${nf(areaLL(P))} m²`);else if(P&&P.length>1)m.push(`longueur ${nf(lenLL(P),1)} m`)}catch(e){}
  if(it.h)m.push(`hauteur ${nf(it.h,1)} m`);if(it.w&&(kind==='obs'||kind==='hedges'))m.push(`largeur ${nf(it.w,1)} m`);
  const tab=typeof KTAB!=='undefined'&&KTAB[kind]?KTAB[kind][1]:'';
  const d=document.createElement('div');d.className='hitcard';
  d.innerHTML=`<p class="hc-k">${esc(typ)} · ${ex?'existant':'nouvel aménagement'}</p><b class="hc-n">${esc(name)}</b>${m.length?`<p class="small">${esc(m.join(' · '))}</p>`:''}
   ${lock?'<p class="small muted">Élément existant verrouillé pendant la création : il compte pour l’ombre et les distances.</p>':''}
   <div class="hc-b"><button type="button" class="pri" data-hc="ed">${lock?'Voir les réglages':'Détails et réglages'}</button>${tab&&!lock?`<button type="button" data-hc="tab">${esc(tab)}</button>`:''}${lock?'<button type="button" data-hc="ex">Modifier l’existant</button>':'<button type="button" class="popdel" data-hc="del">Supprimer</button>'}</div>`;
  d.addEventListener('click',e=>{const b=e.target.closest('[data-hc]');if(!b)return;const a=b.dataset.hc;map.closePopup&&map.closePopup();
    if(a==='ed'){edShow36();_ip36(ll,kind,id,label)}else if(a==='del')delItem(kind,id);else if(a==='ex'){setPhase('exist');setTimeout(()=>itemPopup(ll,kind,id,label),200)}
    else if(a==='tab'){const T=KTAB[kind][0];try{applyTabs([...new Set([...curTabs(),T])]);showTab(T,true)}catch(err){}}});
  L.popup().setLatLng(ll).setContent(d).openOn(map)}}
window.__p36={hits36};

/* ================= v37 : accueil animé au défilement et apparitions douces ================= */
const RM37=matchMedia('(prefers-reduced-motion: reduce)');
function hero37Html(){const np=(typeof PL!=='undefined'&&PL.length)?PL.length:0;
  const S4=[['Votre terrain, vu du ciel.','Placez-le sur la carte : parcelle, maison et arbres sont repérés pour vous.'],['Le soleil, heure par heure.','L’ombre de la maison et des arbres est calculée pour chaque coin du jardin.'],['Un climat et un sol bien réels.','Pluie, gel, vent et nature du sol viennent des données officielles.'],['Des plantes qui vont s’y plaire.','Un massif composé pour vous, avec son entretien mois par mois.']];
  const F=[['pluie','30 ans','de relevés météo','Pluie, températures, gel, vent : les normales de votre commune.'],['fraicheur','12 mois','de soleil et d’ombre','La course du soleil et l’ombre portée des bâtiments et des arbres.'],['massif',np?np+' plantes':'Des centaines','choisies selon votre site','Vivaces, graminées, fougères, arbustes et arbres adaptés.'],['entretien','Mois par mois','un entretien clair','Taille, arrosage, paillage : ce qu’il faut faire, et quand.']];
  return `<div class="h36-track"><div class="h36-stick">
   <svg class="h36-scene" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><linearGradient id="h36sky" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="700"><stop id="h36s1" offset="0" stop-color="#F3C99A"/><stop id="h36s2" offset="1" stop-color="#F8EBD3"/></linearGradient>
     <radialGradient id="h36sun"><stop offset="0" stop-color="#FFF4D6"/><stop offset=".55" stop-color="#F6C661"/><stop offset="1" stop-color="#E3A73A" stop-opacity="0"/></radialGradient></defs>
    <rect x="-2000" y="-1500" width="5200" height="2200" fill="url(#h36sky)"/>
    <g id="h36sunG"><circle r="120" fill="url(#h36sun)" opacity=".55"/><circle r="44" fill="#F7C64F"/></g>
    <path d="M0 470 C180 400 330 430 480 400 C640 370 760 420 900 390 C1040 362 1130 392 1200 380 V700 H0Z" fill="#B9C9A3" class="h36-l1"/>
    <path d="M0 520 C200 480 380 505 560 482 C760 458 930 500 1200 470 V700 H0Z" fill="#9DB687" class="h36-l2"/>
    <g class="h36-l3"><path d="M0 560 C260 540 520 556 760 546 C930 540 1080 552 1200 548 V700 H0Z" fill="#7FA06A"/>
     <path id="h36plot" d="M300 600 L860 590 L930 668 L230 680 Z" fill="none" stroke="#FFFDF8" stroke-width="3" stroke-dasharray="14 10" pathLength="1000"/>
     <g id="h36house"><rect x="360" y="470" width="170" height="120" fill="#E9DCC2"/><path d="M345 476 L445 405 L545 476Z" fill="#8C5A3C"/><rect x="420" y="530" width="34" height="60" fill="#6E4A33"/><rect x="380" y="500" width="28" height="24" fill="#AFC8D6"/><rect x="480" y="500" width="28" height="24" fill="#AFC8D6"/></g>
     <path id="h36hsh" fill="#1F3D2B" opacity=".18"/>
     <ellipse id="h36tsh" cx="720" cy="588" rx="60" ry="12" fill="#1F3D2B" opacity=".22"/>
     <g id="h36tree"><rect x="712" y="470" width="16" height="118" rx="4" fill="#6E4A33"/><circle cx="720" cy="450" r="62" fill="#3E7A4A"/><circle cx="680" cy="470" r="40" fill="#4F8C57"/><circle cx="762" cy="468" r="42" fill="#336B40"/></g></g>
    <g id="h36bed">${Array.from({length:22},(_,i)=>{const x=250+i*30+(i%3)*6,h=26+((i*37)%30),c=['#C96F8A','#8E7CC3','#F2B84B','#E9EEF0','#6FA36A'][i%5];return `<g transform="translate(${x} 640)"><g class="h36-pl" style="--d:${(i%7)*40}ms"><path d="M0 0 C-2 -${h/2} 2 -${h} 0 -${h}" stroke="#4E7F45" stroke-width="3" fill="none"/>${i%4===3?`<path d="M0 0 L-8 -${h+10} M0 0 L0 -${h+16} M0 0 L8 -${h+10}" stroke="#B8B26A" stroke-width="2.5"/>`:`<circle cy="-${h}" r="${7+(i%3)*2}" fill="${c}"/>`}</g></g>`}).join('')}</g>
    <path d="M0 640 C300 628 640 650 1200 630 V700 H0Z" fill="#5E8752"/>
   </svg>
   <div class="h36-txt">${S4.map(([t,d],i)=>`<div class="h36-s" data-i="${i}"><h2>${esc(t)}</h2><p>${esc(d)}</p></div>`).join('')}</div>
   <div class="h36-top"><p class="h36-k">Plantania</p><h1 class="h36-h">Le jardin qui vous ressemble,<br>sur votre vrai terrain.</h1><p class="h36-cue"><span>Faites défiler</span><i aria-hidden="true"></i></p></div>
   <button type="button" class="h36-skip" data-h36="go">Passer l’introduction ↓</button>
  </div></div>
  <div class="h36-feats"><div class="in"><h2 class="h36-ft">Tout ce qu’il faut pour bien planter.</h2><div class="h36-grid">${F.map(([k,n,u,d])=>`<article class="h36-f"><span class="h36-fi">${typeof ico==='function'?ico(k,30):''}</span><b>${esc(n)}</b><span class="h36-fu">${esc(u)}</span><p>${esc(d)}</p></article>`).join('')}</div>
   <div class="h36-cta"><h2>Prêt à commencer ?</h2><p>Quatre étapes, quelques minutes, un projet complet.</p><div class="chips"><button type="button" class="pri cta" data-h36="go">Commencer mon projet</button><button type="button" data-wexp="1">${typeof ico==='function'?ico('bolt',18):''} Projet express en 2 minutes</button></div></div></div></div>`}
function hero37(){let h=$('#hero36');const fl=[...document.querySelectorAll('#steps li')].find(l=>!l.hidden&&getComputedStyle(l).display!=='none'),first=fl?+fl.querySelector('button').dataset.step:1;const show=WZ.on&&AUD!=='pro'&&WZ.step===first&&!projStarted()&&!SS37.skip;
  if(!show){if(h)h.hidden=true;document.body.classList.remove('heroon38');return}
  if(!h){const si=$('#stepIntro');si.insertAdjacentHTML('beforebegin','<section id="hero36" class="hero36" aria-label="Présentation"></section>');h=$('#hero36');h.innerHTML=hero37Html();if(LANG!=='fr')try{setLang(LANG)}catch(e){}
    h.addEventListener('click',e=>{if(e.target.closest('[data-h36="go"]')){const t=$('#stepIntro');window.scrollTo({top:t.getBoundingClientRect().top+scrollY-stk37()-8,behavior:RM37.matches?'auto':'smooth'})}})}
  h.hidden=false;h37Scroll()}
const SS37={skip:false};
function stk37(){const s=$('#steps');return s&&!s.hidden?s.getBoundingClientRect().height:0}
const mix37=(a,b,t)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
function h37Scroll(){const h=$('#hero36');if(!h||h.hidden)return;const tr=h.querySelector('.h36-track'),st=h.querySelector('.h36-stick');const top=stk37();st.style.top=top+'px';st.style.height=`calc(100vh - ${top}px)`;
  const r=tr.getBoundingClientRect(),span=Math.max(1,r.height-(innerHeight-top));let p=RM37.matches?0.5:Math.min(1,Math.max(0,(top-r.top)/span));
  h.style.setProperty('--p',p.toFixed(3));const sv=h.querySelector('.h36-scene');if(sv){const port=innerWidth/innerHeight<0.8,vb=port?`${Math.round((0.5-0.5*Math.cos(Math.PI*p))*740)} 300 460 400`:'0 0 1200 700',pa=port?'xMidYMax meet':'xMidYMax slice';if(sv.getAttribute('viewBox')!==vb){sv.setAttribute('viewBox',vb);sv.setAttribute('preserveAspectRatio',pa)}}
  /* soleil : se lève à gauche, culmine, se couche à droite */
  const a=Math.PI*(0.08+0.84*p),sx=600-520*Math.cos(a),sy=560-330*Math.sin(a),el=Math.max(0.12,Math.sin(a));
  const g=$('#h36sunG');if(g)g.setAttribute('transform',`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`);
  const s1=$('#h36s1'),s2=$('#h36s2');const noon=Math.sin(Math.PI*p);if(s1){s1.setAttribute('stop-color',mix37('#F2B98A','#9FCBE6',noon));s2.setAttribute('stop-color',mix37('#F8E6CC','#EAF4F2',noon))}
  /* ombres : opposées au soleil, plus longues quand il est bas */
  const dir=sx<600?1:-1,L_=Math.min(260,46/el);const ts=$('#h36tsh');if(ts){ts.setAttribute('cx',(720+dir*L_/2).toFixed(1));ts.setAttribute('rx',(30+L_/2).toFixed(1))}
  const hs=$('#h36hsh');if(hs){const x0=dir>0?530:360,y=590,dx=dir*Math.min(220,60/el);hs.setAttribute('d',`M${x0} ${y} L${x0+dx} ${y+6} L${x0+dx+(dir>0?-6:6)} ${y+22} L${x0} ${y+12}Z`)}
  const pl=$('#h36plot');if(pl)pl.style.strokeDashoffset=String(Math.round(1000*(1-Math.min(1,p*4))));
  const q4=Math.max(0,(p-0.1)/0.9)*4;h.querySelectorAll('.h36-s').forEach((e,i)=>{const c=q4-i;let o=RM37.matches?1:Math.max(0,Math.min(1,c<0.5?(c-0.05)/0.3:(1-c)/0.25));if(i===3&&c>=0.5)o=1;if(i===0&&p<0.1)o=0;e.style.opacity=o.toFixed(2);e.style.transform=`translateY(${((1-o)*(c<0.5?24:-24)).toFixed(1)}px)`;e.setAttribute('aria-hidden',o<0.5)});
  const tp=h.querySelector('.h36-top');if(tp){const o=RM37.matches?1:Math.max(0,1-p*12);tp.style.opacity=o.toFixed(2);tp.style.transform=`translateY(${(-p*120).toFixed(1)}px)`;tp.style.visibility=o<0.02?'hidden':''}
  h.classList.toggle('h36-grow',p>0.72);
  if(!RM37.matches){const l1=h.querySelector('.h36-l1'),l2=h.querySelector('.h36-l2');if(l1)l1.style.transform=`translateY(${(p*30).toFixed(1)}px)`;if(l2)l2.style.transform=`translateY(${(p*16).toFixed(1)}px)`}}
{let q=0;addEventListener('scroll',()=>{if(!q){q=requestAnimationFrame(()=>{q=0;h37Scroll();hdr37()})}},{passive:true});addEventListener('resize',()=>h37Scroll())}
{const _wa37=wizApply;wizApply=function(){_wa37.apply(this,arguments);try{hero37()}catch(e){}}}
{const _ic37=itemsChanged;itemsChanged=function(){const r=_ic37.apply(this,arguments);try{if($('#hero36')&&!$('#hero36').hidden&&projStarted())hero37()}catch(e){}return r}}
/* en-tête : effet verre au défilement */
function hdr37(){document.body.classList.toggle('scrolled37',scrollY>8)}
/* apparitions douces : seulement pour ce qui arrive par le bas en défilant (pas de clignotement quand une partie se redessine) */
const RVSEL37='.band .shead,.band .card,.band .xcard,.rescard,.rs-plants article,.rs-t,.h36-f,.h36-ft,.h36-cta,.toc,.stepnav';
const IO37='IntersectionObserver' in window?new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.style.transitionDelay=Math.min(240,(k++)*60)+'ms';t.classList.add('rv-in');IO37.unobserve(t);setTimeout(()=>{t.style.transitionDelay='';if(t.querySelector('.rs-t b')||t.matches('.rs-t'))count37(t)},700)})},{rootMargin:'0px 0px -8% 0px',threshold:0.08}):null;
function scan37(){if(!IO37||RM37.matches)return;document.querySelectorAll(RVSEL37).forEach(el=>{if(el.dataset.rv)return;el.dataset.rv='1';if(el.closest('.rv:not(.rv-in)'))return;const r=el.getBoundingClientRect();if(!r.height||r.top<innerHeight*0.92)return;el.classList.add('rv');IO37.observe(el)})}
{let q=0;const mo=new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;scan37()})});mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});setTimeout(scan37,300)}
/* chiffres qui défilent dans le résumé des résultats */
function count37(root){if(RM37.matches)return;(root.matches('.rs-t')?[root.querySelector('b')]:[...root.querySelectorAll('.rs-t b')]).forEach(b=>{if(!b||b.dataset.ct)return;b.dataset.ct='1';const txt=b.textContent,nums=txt.match(/\d[\d\s ]*/g);if(!nums)return;
  const vals=nums.map(n=>+n.replace(/\D/g,'')),t0=performance.now(),fmt=v=>Math.round(v).toLocaleString('fr-BE');
  const step=t=>{const k=Math.min(1,(t-t0)/900),e=1-Math.pow(1-k,3);let i=0;b.textContent=txt.replace(/\d[\d\s ]*/g,m=>{const v=vals[i++];return (k<1?fmt(v*e):m.trimEnd())+(/\s$/.test(m)?' ':'')});if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)})}
try{renderEnvies()}catch(e){}
window.__p37={hero37,h37Scroll,scan37};

/* ================= v38 : envies à choix multiples, aide par étape, point d’étude verrouillé, outils triés ================= */
/* --- 1. Mes envies : plusieurs choix avant de descendre, question suivante, validation en bas --- */
{const _re38=renderEnvies;renderEnvies=function(){_re38();const box=$('#enviesBox');if(!box)return;if(!Array.isArray(S.env._skip))S.env._skip=[];
  const qs=[...box.querySelectorAll('.envq')],qw=box.querySelector('.envq.q-want')||qs[0];
  if(qw&&S.want.size&&qs.length>1&&!qw.querySelector('.envnq'))qw.insertAdjacentHTML('beforeend',`<div class="envnq"><button type="button" class="pri cta" data-envnq="1">C’est tout : question suivante ↓</button><span class="small">Vous pouvez cocher plusieurs envies avant de continuer.</span></div>`);
  const sum=box.querySelector('.envsum');let end=box.querySelector('.envend');if(end)end.remove();
  if(sum&&!sum.hidden){box.insertAdjacentHTML('beforeend',`<div class="card envend"><div><b>Tout est bon ?</b><span class="small">Vérifiez « Votre projet en bref », puis validez : vous pourrez revenir modifier vos réponses.</span></div><button type="button" class="pri cta" data-envnext="1">Valider mes envies et continuer →</button></div>`)}}}
$('#envies').addEventListener('click',e=>{if(!e.target.closest('[data-envnq]'))return;const qs=[...document.querySelectorAll('#enviesBox .envq')],i=qs.findIndex(q=>q.classList.contains('q-want'));const n=qs.find(q=>q.classList.contains('envcur'))||qs[i+1];if(n)n.scrollIntoView({behavior:'smooth',block:'center'})});
/* --- 2. Point d’étude : verrouillé sur l’adresse, un clic dessus pour le déplacer --- */
let SITEMOVE38=false;
function siteBind38(){if(!siteMarker||siteMarker.__c38||!siteMarker.on)return;siteMarker.__c38=1;siteMarker.on('click',e=>{try{L.DomEvent.stopPropagation(e)}catch(err){}if(!L.popup)return;const d=document.createElement('div');d.className='hitcard';
  d.innerHTML=`<p class="hc-k">Point d’étude</p><b class="hc-n">${esc(PLACE.commune||'Votre adresse')}</b><p class="small">${SITELOCK?'Verrouillé sur l’adresse : il ne bouge pas quand vous dessinez.':'Déverrouillé : faites-le glisser ou cliquez sur la carte.'}</p><div class="hc-b"><button type="button" class="pri" data-sm="1">${SITELOCK?'Déplacer le point d’étude':'Le verrouiller ici'}</button></div>`;
  d.addEventListener('click',ev=>{if(!ev.target.closest('[data-sm]'))return;map.closePopup&&map.closePopup();if(SITELOCK){SITELOCK=false;SITEMOVE38=true;applySite();try{setMode('site')}catch(err){}$('#maphint').textContent='Faites glisser le point d’étude, ou cliquez sur la carte à l’endroit voulu : il se verrouillera ensuite.'}else{SITELOCK=true;SITEMOVE38=false;applySite()}});
  L.popup().setLatLng(e.latlng||siteMarker.getLatLng()).setContent(d).openOn(map)})}
{const _ss38=setSite;setSite=function(...a){const r=_ss38.apply(this,a);siteBind38();if(window.__pboot&&!(typeof restoring!=='undefined'&&restoring)){SITELOCK=true;SITEMOVE38=false;try{applySite()}catch(e){}}return r}}
{const _sc38=siteClick;siteClick=function(lat,lng){if(S.mode==='site'&&SITELOCK&&SITEVIS&&!(typeof hits36==='function'&&hits36(lat,lng).length)){$('#maphint').textContent='Le point d’étude est verrouillé sur votre adresse. Cliquez dessus pour le déplacer, ou choisissez un outil pour dessiner.';return}return _sc38(lat,lng)}}
{const _np38=newProject;newProject=function(){_np38();SITELOCK=false;try{applySite()}catch(e){}}}
siteBind38();
/* --- 3. « Ajouter sur la carte » trié : existant, mon aménagement (végétal, fonctionnel), démolition, outils --- */
const TG38={exist:['plot','obs','obsPoly','obsLine','obsShrub','obsHedge','obsFence','obsViv','path'],veg:['bed','hedge','tree','fruit','orchard','potager','vine','lawn','pond','talus','z_foret','z_pluie','z_noue','z_fraicheur'],fonc:['a_terrasse','a_allee','a_piscine','fence'],demo:['xv_sel','xv_zone','xf_sel','xf_zone','xf_line'],tools:['site','measure','erase']};
function tlist38(){const ul=$('#tlist');if(!ul||typeof TOOLS==='undefined')return;const T=new Map(TOOLS.filter(t=>t[0]!=='g').map(t=>[t[0],t]));const pub=WZ.on&&AUD!=='pro',wants=S.want.size>0;
  const okW=v=>{const k=TOOLWANT[v];return !pub||!wants||!k||S.want.has(k)};const demoOn=S.pmode==='modify'||S.pmode==='redo'||(!pub&&!S.pmode);
  const li=v=>{const t=T.get(v);if(!t)return'';return `<li role="presentation"><button type="button" role="option" data-v="${t[0]}"${$('#tool').value===t[0]?' aria-selected="true"':''}>${swatch(t[0],t[2])}<span>${esc(t[1])}</span></button></li>`};
  const grp=(lab,arr,note)=>{const h=arr.map(li).join('');return h?`<li class="grp" role="presentation">${lab}${note?`<small>${note}</small>`:''}</li>${h}`:''};
  const vg=TG38.veg.filter(okW),fc=TG38.fonc.filter(okW);const extra=[...T.keys()].filter(k=>!Object.values(TG38).flat().includes(k));
  ul.innerHTML=grp('1. L’existant',TG38.exist,'obstacles qui font de l’ombre')+grp('2. Mon aménagement végétal',vg.concat(extra),pub&&wants?'selon vos envies':'')+grp('2. Mon aménagement fonctionnel',fc,'')+(demoOn?grp('3. Démolition et préparation',TG38.demo,S.pmode==='redo'?'tout changer':S.pmode==='modify'?'modifier mon jardin':''):'')+grp('Outils',TG38.tools,'')+(pub&&wants?'<li class="grp tnote" role="presentation"><small>Seuls les outils de vos envies sont affichés. Ajoutez une envie à l’étape « Mes envies » pour en voir d’autres.</small></li>':'')}
$('#tbtn').addEventListener('click',()=>{try{tlist38()}catch(e){console.warn(e)}},true);
{const _rb38=rebuildToolLists;rebuildToolLists=function(){_rb38();try{tlist38()}catch(e){}}}
{const _wa38=wizApply;wizApply=function(){_wa38.apply(this,arguments);try{tlist38()}catch(e){}}}
{const _sp38=setPmode;setPmode=function(m){_sp38(m);try{tlist38()}catch(e){}}}
try{tlist38()}catch(e){}
/* --- 4. Aide de l’étape : visite des outils visibles à l’écran (particulier et pro) --- */
const HELP38=[
 ['#steps','Les étapes','Suivez les étapes dans l’ordre. Vous pouvez revenir à une étape à tout moment en cliquant dessus.'],
 ['.expcard','Projet express','Pressé ? Donnez votre adresse et trois réponses : un premier projet complet est dessiné pour vous.'],
 ['#envTxt','Décrire avec vos mots','Écrivez ou dictez ce que vous aimeriez : les questions se cochent toutes seules.'],
 ['#enviesBox .q-want','Vos envies','Cochez une ou plusieurs envies, puis « C’est tout : question suivante ». Les questions utiles apparaissent ensuite.'],
 ['#enviesBox .envskip','Passer une question','Pas d’avis ? « Passer cette question » garde le choix par défaut.'],
 ['#enviesBox .envsum','Votre projet en bref','Le résumé de vos réponses. Validez ici ou avec le bouton en bas de la page.'],
 ['.aiideas','Idées par photos','Ajoutez des photos de votre jardin : l’IA propose trois projets adaptés.'],
 ['#phaseBar','L’existant, puis mon aménagement','Dessinez d’abord ce qui existe (maison, arbres, murs, terrasse), puis passez à « Mon aménagement ». L’existant est ensuite protégé.'],
 ['#pmCard','Votre projet','Créer sur un terrain libre, modifier votre jardin ou tout changer : les outils de démolition n’apparaissent que pour « Modifier » et « Tout changer ».'],
 ['#mapSearch','Aller à une adresse','Tapez une adresse : la carte s’y place et le point d’étude s’y verrouille.'],
 ['.leaflet-marker-icon .pin2,.leaflet-marker-icon .pin','Le point d’étude','Il reste verrouillé sur votre adresse. Cliquez dessus puis « Déplacer le point d’étude » pour le changer de place.'],
 ['#tsel','Ajouter sur la carte','Les outils sont rangés : 1. l’existant, 2. votre aménagement (végétal et fonctionnel), 3. la démolition, puis les outils de mesure et la gomme.'],
 ['#mapTools','Outils rapides','Les mêmes outils en un clic. Pour une forme : cliquez chaque angle, puis « Terminer » (ou double-clic).'],
 ['#detCard,[data-det]','Détecter l’existant','Le site repère bâtiments, arbres, haies et clôtures depuis les cartes officielles. Cochez ce qui est juste avant de l’ajouter.'],
 ['#propBox','Propositions','Laissez le site placer les aménagements au meilleur endroit (soleil, place libre, murs), puis ajustez.'],
 ['#fateCard','Que devient l’existant ?','Pour chaque élément : garder, transformer ou retirer.'],
 ['#itemsPanel','Éléments sur la carte','La liste de tout ce qui est dessiné. Astuce : cliquez un élément sur la carte pour voir ce que c’est.'],
 ['#editPts','Modifier les points','Déplacez les angles d’une forme déjà dessinée. « Tracer en courbes » arrondit les formes.'],
 ['#layers,#immLay','Couches','Changez le fond (satellite, photo aérienne, plan) et affichez cadastre, sols ou relief.'],
 ['#mapLock','Verrouiller la carte','Empêche la carte de bouger par erreur pendant que vous dessinez.'],
 ['#planImp','Importer un plan','Ajoutez le plan de votre géomètre ou architecte et calez-le sur la carte.'],
 ['#resumeCard','Vos résultats en bref','Plan de plantation, nombre de plantes, budget, entretien et floraison.'],
 ['#compOpts','Réglages du massif','Style, couleurs, floraison : le massif se recompose aussitôt.'],
 ['#maintBox','Entretien','Ce qu’il faut faire, et quand, pour chaque élément de votre jardin.'],
 ['#exPdf','Votre rapport','Téléchargez le rapport en PDF ou Word, la liste d’achats et les rappels d’entretien.'],
 ['#gmQ','Trouver un professionnel','Cherchez un magasin, une pépinière ou un entrepreneur autour de chez vous.'],
 ['#stNext','Étape suivante','Passez à l’étape suivante quand vous êtes prêt.'],
 ['#aiOpen','Besoin d’aide ?','Décrivez votre projet à l’assistant. Le bouton « Aide de cette étape » relance cette visite.']];
let HELPON38=false;
function help38(){const vis=el=>{if(!el)return false;const r=el.getBoundingClientRect();return (r.width||r.height)&&getComputedStyle(el).visibility!=='hidden'&&!el.closest('[hidden]')&&!el.closest('.tabhide')};
  const L_=HELP38.map(([sel,t,d])=>{const el=[...document.querySelectorAll(sel)].find(vis);return el?{el,sel,t,d}:null}).filter(Boolean);
  L_.sort((a,b)=>a.el.compareDocumentPosition(b.el)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
  const uniq=[];L_.forEach(x=>{if(!uniq.some(y=>y.el===x.el))uniq.push(x)});if(!uniq.length){toast('Rien à expliquer ici pour l’instant.');return}
  uniq.forEach((x,i)=>{if(!x.el.id)x.el.dataset.help38=String(i)});
  HELPON38=true;document.body.classList.add('help38on');TUTO.splice(0,TUTO.length,...uniq.map(x=>[x.el.id?'#'+x.el.id:`[data-help38="${x.el.dataset.help38}"]`,null,x.t,x.d]));tutoI=-1;tutoGo(0)}
{const _ts38=setTuto;setTuto=function(){if(HELPON38)return;_ts38()}}
{const _te38=tutoEnd;tutoEnd=function(fin){const was=HELPON38;HELPON38=false;document.body.classList.remove('help38on');document.querySelectorAll('[data-help38]').forEach(e=>delete e.dataset.help38);return _te38(was?false:fin)}}
function helpBtn38(){const si=$('#stepIntro .in');if(si&&!si.querySelector('.help38'))si.insertAdjacentHTML('afterbegin','<button type="button" class="help38" data-help38go="1"><span aria-hidden="true">?</span> Aide de cette étape</button>');
  const dh=$('#immDock .imm-dbtn');if(dh&&!dh.querySelector('.help38'))dh.insertAdjacentHTML('afterbegin','<button type="button" class="help38 sm" data-help38go="1" title="Aide : les outils de la carte"><span aria-hidden="true">?</span> Aide</button>');
  const mn=$('#helpBtn');if(mn&&!$('#help38m'))mn.insertAdjacentHTML('beforebegin','<button type="button" id="help38m" data-help38go="1">Aide de cette page (outils)</button>')}
document.addEventListener('click',e=>{if(e.target.closest('[data-help38go]')){e.preventDefault();try{const m=$('#menuList');if(m&&!m.hidden&&e.target.closest('#help38m'))$('#menuBtn').click()}catch(err){}if(tutoI>=0)tutoEnd();setTimeout(help38,50)}});
{const _wa38b=wizApply;wizApply=function(){_wa38b.apply(this,arguments);try{helpBtn38()}catch(e){}}}
setTimeout(helpBtn38,0);
/* --- 5. Accueil : bois, mare, oiseaux, insectes, nuage de pluie et promeneurs --- */
{const _hh38=hero37Html;hero37Html=function(){let h=_hh38();
  const woods=`<g class="h36-woods">${[[60,0,1],[110,1,.9],[150,0,1.15],[200,1,1],[250,0,.85],[300,1,1.05],[575,0,.9],[612,1,1.1],[655,0,1],[985,1,1],[1030,0,1.2],[1080,1,.95],[1125,0,1.1],[1170,1,1]].map(([x,k,s])=>k?`<g transform="translate(${x} 505) scale(${s})"><rect x="-3" y="-30" width="6" height="30" fill="#5B4632"/><circle cy="-48" r="30" fill="${x%3?'#4C7A4E':'#5E8E57'}"/><circle cx="-14" cy="-36" r="18" fill="#557F4F"/></g>`:`<g transform="translate(${x} 505) scale(${s})"><rect x="-3" y="-22" width="6" height="22" fill="#5B4632"/><path d="M0 -105 L26 -22 H-26Z" fill="${x%2?'#3F6B45':'#36603E'}"/><path d="M0 -80 L20 -40 H-20Z" fill="#46744B"/></g>`).join('')}</g>`;
  h=h.replace('class="h36-l1"/>','class="h36-l1"/>'+woods);
  const pond=`<g class="h36-pond"><ellipse cx="1010" cy="652" rx="128" ry="28" fill="#5F93AE"/><ellipse cx="1010" cy="648" rx="112" ry="20" fill="#78ADC7"/><ellipse cx="985" cy="644" rx="40" ry="5" fill="#A9D1E3" opacity=".7"/>
   <g class="h36-rip" opacity="0">${[[960,650],[1030,646],[1075,655],[1000,658]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="10" ry="2.5" fill="none" stroke="#D7ECF5" stroke-width="1.5" style="animation-delay:${i*.35}s"/>`).join('')}</g>
   <circle cx="1050" cy="650" r="7" fill="#5E9B5A"/><circle cx="1048" cy="647" r="2.5" fill="#F3B3C8"/><circle cx="968" cy="656" r="6" fill="#5E9B5A"/>
   ${[[888,640],[896,644],[1124,646],[1132,640],[1140,648]].map(([x,y],i)=>`<path d="M${x} ${y+8} Q${x+(i%2?4:-4)} ${y-22} ${x+(i%2?2:-2)} ${y-34}" stroke="#4E7F45" stroke-width="3" fill="none"/><rect x="${x+(i%2?-1:-5)}" y="${y-36}" width="5" height="12" rx="2.5" fill="#7A5236"/>`).join('')}
   <g id="h36fly" class="h36-fly"><path d="M0 0 h18" stroke="#2E6F8E" stroke-width="2.5"/><path class="h36-fw" d="M8 0 l-6 -8 M8 0 l6 -8" stroke="#BFE3F2" stroke-width="3"/></g></g>`;
  const people=`<g class="h36-people"><g id="h36bench"><rect x="772" y="596" width="74" height="6" rx="2" fill="#8C5A3C"/><rect x="776" y="602" width="5" height="16" fill="#6E4A33"/><rect x="837" y="602" width="5" height="16" fill="#6E4A33"/><rect x="772" y="580" width="74" height="5" rx="2" fill="#8C5A3C"/>
    <circle cx="800" cy="562" r="9" fill="#E2B48F"/><path d="M800 560 q-9 -10 -2 -12 q10 -2 10 8" fill="#5A3A2A"/><path d="M790 594 q0 -24 10 -24 q12 0 12 24Z" fill="#C96F4A"/><path d="M806 596 h22 v18" stroke="#3E4B5A" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="806" y="574" width="14" height="10" rx="1" fill="#FFFDF8" transform="rotate(-18 813 579)"/></g>
   <g id="h36kid" class="h36-kid"><circle cx="0" cy="-34" r="7" fill="#D9A27C"/><path d="M-6 -27 h12 l2 16 h-16Z" fill="#E3A73A"/><path class="h36-leg" d="M-3 -11 l-5 12 M3 -11 l5 12" stroke="#3E4B5A" stroke-width="4" stroke-linecap="round"/><path d="M-6 -24 l-9 8 M6 -24 l10 -6" stroke="#D9A27C" stroke-width="3.5" stroke-linecap="round"/></g>
   <g id="h36gard" class="h36-gard"><circle cx="212" cy="628" r="8" fill="#C99572"/><path d="M204 622 q8 -10 16 0" fill="#7A9A52"/><path d="M203 660 q-2 -26 9 -26 q12 0 12 18 l10 8Z" fill="#4F7FA6"/><path d="M222 640 l18 6" stroke="#C99572" stroke-width="4" stroke-linecap="round"/><g transform="translate(238 640)"><rect x="0" y="0" width="18" height="13" rx="3" fill="#9AA7AE"/><path d="M17 3 l14 -7" stroke="#9AA7AE" stroke-width="3"/><g class="h36-drops" opacity="0"><path d="M33 -2 l3 8 M37 -4 l4 8 M30 0 l2 9" stroke="#8CC4DF" stroke-width="2" stroke-linecap="round"/></g></g></g></g>`;
  const sky=`<g id="h36cloud"><g class="h36-rain" opacity="0">${Array.from({length:16},(_,i)=>`<path d="M${-90+i*12} 40 l-8 ${150+((i*29)%60)}" stroke="#8FB2CC" stroke-width="2" stroke-dasharray="10 16" style="animation-delay:${(i%5)*.12}s"/>`).join('')}</g>
    <circle cx="-40" cy="20" r="34" fill="#C7D3DC"/><circle cx="0" cy="0" r="46" fill="#D7E0E7"/><circle cx="48" cy="16" r="36" fill="#C7D3DC"/><circle cx="84" cy="30" r="24" fill="#BCC9D3"/><rect x="-70" y="22" width="170" height="30" rx="15" fill="#BCC9D3"/></g>
   <g id="h36birds">${[[0,0],[34,-14],[64,6]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path class="h36-bird" style="animation-delay:${i*.15}s" d="M0 0 Q8 -9 16 0 Q24 -9 32 0" stroke="#2C3A30" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`).join('')}</g>
   ${[0,1,2].map(i=>`<g id="h36bf${i}" class="h36-bf" opacity="0"><path class="h36-wl" d="M0 0 C-10 -12 -14 2 0 2Z" fill="${['#E3A73A','#B98AD8','#F0F0F0'][i]}"/><path class="h36-wr" d="M0 0 C10 -12 14 2 0 2Z" fill="${['#E89A3C','#A77BCF','#E2E6EA'][i]}"/><path d="M0 -3 v7" stroke="#2C3A30" stroke-width="1.6"/></g>`).join('')}
   ${[0,1,2,3].map(i=>`<g id="h36bee${i}" class="h36-bee" opacity="0"><ellipse rx="4.5" ry="3.2" fill="#E9B52E"/><path d="M-1 -3 v6 M2 -3 v6" stroke="#2C3A30" stroke-width="1.3"/><ellipse class="h36-bw" cx="0" cy="-4" rx="3" ry="2" fill="#EAF4F8" opacity=".9"/></g>`).join('')}`;
  h=h.replace('<path d="M0 640 C300 628 640 650 1200 630 V700 H0Z" fill="#5E8752"/>','<path d="M0 640 C300 628 640 650 1200 630 V700 H0Z" fill="#5E8752"/>'+pond+people+sky);
  h=h.replace('Le jardin qui vous ressemble,<br>sur votre vrai terrain.','Le jardin qui vous ressemble,<br>sur votre terrain.');
  return h}}
{const _hs38=h37Scroll;h37Scroll=function(){_hs38();const h=$('#hero36');if(!h||h.hidden)return;const p=RM37.matches?0.86:+getComputedStyle(h).getPropertyValue('--p')||0;
  const set=(id,tf,op)=>{const e=document.getElementById(id);if(!e)return;if(tf!=null)e.setAttribute('transform',tf);if(op!=null)e.setAttribute('opacity',op)};
  const cl=x=>Math.max(0,Math.min(1,x));
  /* oiseaux : traversent le ciel au fil du défilement */
  set('h36birds',`translate(${(-120+p*1500).toFixed(1)} ${(262+Math.sin(p*9)*22).toFixed(1)})`);{const r=h.querySelector('.h36-track').getBoundingClientRect();document.body.classList.toggle('heroon38',r.top<innerHeight*0.5&&r.bottom>innerHeight*0.6)}
  /* nuage de pluie : passe pendant « climat et sol » */
  const c=cl((p-0.42)/0.4),cx=-320+c*1880;set('h36cloud',`translate(${cx.toFixed(1)} 236)`);const raining=c>0.12&&c<0.86;const rn=h.querySelector('.h36-rain');if(rn)rn.setAttribute('opacity',raining?'1':'0');const rp=h.querySelector('.h36-rip');if(rp)rp.setAttribute('opacity',raining&&cx>760?'1':'0');
  /* promeneurs : l’enfant court vers la mare, le jardinier arrose quand les plantes poussent */
  set('h36kid',`translate(${(870+cl((p-0.1)/0.8)*70).toFixed(1)} ${(640-Math.abs(Math.sin(p*60))*5).toFixed(1)})`);
  const dr=h.querySelector('.h36-drops');if(dr)dr.setAttribute('opacity',p>0.72?'1':'0');set('h36gard',null,p>0.66?'1':'0.001');
  /* libellule sur la mare */
  set('h36fly',`translate(${(960+Math.sin(p*14)*70).toFixed(1)} ${(612+Math.cos(p*11)*12).toFixed(1)})`);
  /* papillons et abeilles au-dessus des fleurs */
  const on=cl((p-0.72)/0.08);[0,1,2].forEach(i=>set('h36bf'+i,`translate(${(300+i*190+Math.sin(p*20+i*2)*60).toFixed(1)} ${(585-i*8+Math.sin(p*31+i)*16).toFixed(1)})`,on.toFixed(2)));
  [0,1,2,3].forEach(i=>set('h36bee'+i,`translate(${(270+i*150+Math.cos(p*26+i*1.7)*40).toFixed(1)} ${(608+Math.sin(p*38+i)*12).toFixed(1)})`,on.toFixed(2)));
  const sk1=$('#h36s1');if(sk1&&raining){sk1.setAttribute('stop-color',mix37(sk1.getAttribute('stop-color'),'#AFBBC4',0.45))}}}
{const h=$('#hero36');if(h){h.remove();try{hero37()}catch(e){}}}
window.__p38={tlist38,help38};

/* ================= v39 : accueil enrichi (balcons, terrasse en bois, potager, serre, noue, prairie fleurie) ================= */
{const _hh39=hero37Html;hero37Html=function(){let h=_hh39();
  const flw=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="3.2" fill="${c}"/>`;
  /* aile à étage avec balcon fleuri, à gauche de la maison */
  const wing=`<g id="h36wing"><rect x="282" y="438" width="82" height="152" fill="#DCCDB1"/><rect x="278" y="430" width="90" height="10" fill="#8C5A3C"/>
    <rect x="296" y="452" width="22" height="26" fill="#AFC8D6"/><rect x="330" y="452" width="22" height="26" fill="#AFC8D6"/>
    <rect x="296" y="520" width="56" height="40" fill="#AFC8D6"/><path d="M324 520 v40" stroke="#DCCDB1" stroke-width="3"/>
    <rect x="286" y="502" width="74" height="5" fill="#9AA7AE"/>${Array.from({length:8},(_,i)=>`<path d="M${290+i*9.5} 486 v16" stroke="#6F7C84" stroke-width="2"/>`).join('')}<path d="M286 486 h74" stroke="#6F7C84" stroke-width="3"/>
    <g class="h36-balc"><rect x="288" y="476" width="30" height="10" rx="2" fill="#B5643C"/><rect x="326" y="476" width="30" height="10" rx="2" fill="#B5643C"/>
     <path d="M290 486 q-2 10 2 18 M300 486 q1 12 -2 20 M312 486 q3 9 1 16 M330 486 q-3 11 1 19 M344 486 q2 9 -1 15 M354 486 q3 12 1 18" stroke="#4E7F45" stroke-width="2.2" fill="none"/>
     ${[[292,474,'#D9536F'],[300,471,'#F08AA0'],[309,474,'#D9536F'],[316,472,'#F3F0EA'],[330,473,'#E3A73A'],[338,470,'#D9536F'],[346,474,'#F08AA0'],[353,471,'#B98AD8'],[292,503,'#D9536F'],[300,505,'#F08AA0'],[331,504,'#B98AD8'],[352,502,'#D9536F']].map(([x,y,c])=>flw(x,y,c)).join('')}
     <circle cx="296" cy="468" r="6" fill="#5E9B5A"/><circle cx="350" cy="467" r="6" fill="#4F8C57"/></g>
    <g class="h36-wbox"><rect x="378" y="524" width="32" height="7" rx="2" fill="#B5643C"/><rect x="478" y="524" width="32" height="7" rx="2" fill="#B5643C"/>${[[382,'#D9536F'],[390,'#F3F0EA'],[398,'#D9536F'],[406,'#E3A73A'],[482,'#B98AD8'],[490,'#D9536F'],[498,'#F3F0EA'],[506,'#B98AD8']].map(([x,c])=>`<circle cx="${x}" cy="521" r="3.6" fill="${c}"/>`).join('')}</g></g>`;
  /* terrasse en bois devant la maison, table, chaises, parasol, une personne avec une tasse */
  const deck=`<g id="h36deck"><path d="M338 590 L556 590 L574 614 L322 614Z" fill="#B78452"/>${Array.from({length:7},(_,i)=>`<path d="M${336-i*2.3} ${593+i*3.4} H${559+i*2.3}" stroke="#94673E" stroke-width="1.2"/>`).join('')}<path d="M322 614 H574 v4 H322Z" fill="#8C5A3C"/>
    <g transform="translate(-44 0)"><path d="M498 548 v52" stroke="#6E4A33" stroke-width="2.5"/><path d="M462 556 Q498 530 534 556Z" fill="#E3A73A"/><path d="M480 556 Q498 534 498 556 M516 556 Q498 534 498 556" fill="#F3E2B8"/>
    <rect x="484" y="586" width="30" height="4" rx="1" fill="#6E4A33"/><path d="M490 590 v10 M508 590 v10" stroke="#6E4A33" stroke-width="2.5"/>
    <path d="M466 584 h12 v16 M466 584 v-14" stroke="#3E4B5A" stroke-width="2.5" fill="none"/>
    <g id="h36tea"><circle cx="530" cy="566" r="7.5" fill="#C99572"/><path d="M523 563 q7 -9 14 0" fill="#2F2A26"/><path d="M522 594 q0 -22 8 -22 q10 0 10 22Z" fill="#6FA36A"/><path d="M524 594 h-14 v10" stroke="#3E4B5A" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M528 580 l-14 4" stroke="#C99572" stroke-width="3.5" stroke-linecap="round"/><rect x="509" y="580" width="6" height="6" rx="1" fill="#FFFDF8"/></g></g></g>`;
  /* serre et potager en carrés surélevés, à gauche */
  const serre=`<g id="h36serre" class="h36-late" style="--d:0ms"><path d="M84 600 V556 L136 530 L188 556 V600Z" fill="#E7F3F6" opacity=".72"/><path d="M84 600 V556 L136 530 L188 556 V600Z M110 600 V543 M136 600 V530 M162 600 V543 M84 578 H188" stroke="#FFFDF8" stroke-width="2.4" fill="none"/>
    ${[[96,592],[118,590],[146,592],[172,590]].map(([x,y],i)=>`<path d="M${x} ${y} v-${16+i%2*8}" stroke="#4E7F45" stroke-width="2.5"/><circle cx="${x}" cy="${y-18-i%2*8}" r="7" fill="#5E9B5A" opacity=".85"/>${i%2?`<circle cx="${x+4}" cy="${y-10}" r="3" fill="#D9473A"/>`:''}`).join('')}</g>`;
  const potager=`<g id="h36pota" class="h36-late" style="--d:120ms">${[[30,648],[118,652],[206,656]].map(([x,y],k)=>`<g><rect x="${x}" y="${y}" width="78" height="16" rx="2" fill="#9A6A40"/><rect x="${x}" y="${y}" width="78" height="4" fill="#B78452"/>
     ${k===0?[8,24,40,56,70].map(dx=>`<circle cx="${x+dx}" cy="${y-5}" r="7" fill="${dx%16?'#8FC46A':'#6FAE55'}"/><circle cx="${x+dx}" cy="${y-6}" r="3" fill="#B9E08F"/>`).join(''):k===1?[10,26,42,58,72].map(dx=>`<path d="M${x+dx} ${y} l-4 -14 M${x+dx} ${y} l0 -17 M${x+dx} ${y} l4 -14" stroke="#4E9A45" stroke-width="2.2"/>`).join(''):[14,38,62].map(dx=>`<path d="M${x+dx} ${y} v-38" stroke="#8C6A45" stroke-width="2"/><circle cx="${x+dx-5}" cy="${y-16}" r="6" fill="#5E9B5A"/><circle cx="${x+dx+5}" cy="${y-26}" r="6" fill="#4F8C57"/><circle cx="${x+dx-3}" cy="${y-9}" r="3.6" fill="#D9473A"/><circle cx="${x+dx+6}" cy="${y-20}" r="3.6" fill="#E85A42"/>`).join('')}</g>`).join('')}</g>`;
  /* prairie fleurie sur la pente de droite */
  let mead='';for(let i=0;i<120;i++){const x=860+((i*53)%340),y=566+((i*37)%58),c=['#D9473A','#5B7FD1','#FFFFFF','#F2C84B','#C96F8A'][i%5];mead+=i%3?`<circle cx="${x}" cy="${y}" r="${2.2+(i%4)*0.5}" fill="${c}"/>`:`<path d="M${x} ${y+6} l-2 -10 M${x+3} ${y+6} l2 -12" stroke="#6E9A55" stroke-width="1.6"/>`}
  const meadow=`<g id="h36mead" class="h36-meadow">${mead}</g>`;
  /* noue plantée qui conduit l’eau du toit vers la mare */
  const noue=`<g id="h36noue"><path d="M574 606 C640 616 700 640 780 652 C830 659 862 656 884 652" stroke="#6E9A6A" stroke-width="20" fill="none" stroke-linecap="round" opacity=".9"/>
    <path d="M574 606 C640 616 700 640 780 652 C830 659 862 656 884 652" stroke="#93B88A" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path class="h36-flow" d="M574 606 C640 616 700 640 780 652 C830 659 862 656 884 652" stroke="#8CC4DF" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="12 14" opacity="0"/>
    ${[[600,606],[640,620],[690,636],[740,646],[800,656],[850,656]].map(([x,y],i)=>`<path d="M${x} ${y-2} l-3 -12 M${x+3} ${y-2} l3 -14 M${x+6} ${y-2} l1 -9" stroke="${i%2?'#7FA35F':'#5E8F4E'}" stroke-width="2"/>`).join('')}
    <path d="M530 470 v118 q0 8 10 12 l34 6" stroke="#8D979C" stroke-width="4" fill="none"/></g>`;
  h=h.replace('<g id="h36house">',serre+meadow+wing+'<g id="h36house">');
  h=h.replace('<path id="h36hsh"',deck+'<path id="h36hsh"');
  h=h.replace('<g class="h36-pond">',noue+potager+'<g class="h36-pond">');
  return h}}
{const _hs39=h37Scroll;h37Scroll=function(){_hs39();const h=$('#hero36');if(!h||h.hidden)return;const p=RM37.matches?0.86:+getComputedStyle(h).getPropertyValue('--p')||0;
  const c=Math.max(0,Math.min(1,(p-0.42)/0.4));h.classList.toggle('h36-wet',c>0.22&&p<0.97);h.classList.toggle('h36-mid',p>0.48);h.classList.toggle('h36-late2',p>0.62)}}
{const h=$('#hero36');if(h){h.remove();try{hero37()}catch(e){}}}

/* --- accueil : un peu de chaque aménagement proposé par le site --- */
{const _hh39b=hero37Html;hero37Html=function(){let h=_hh39b();
  /* haie champêtre en limite, au fond de la prairie */
  let hedge='';for(let i=0;i<17;i++){const x=862+i*20,r=13+(i*7)%6;hedge+=`<circle cx="${x}" cy="${558-(i%3)*2}" r="${r}" fill="${['#3F6B45','#4C7A4E','#567F48'][i%3]}"/>`;if(i%4===1)hedge+=`<circle cx="${x+4}" cy="${552}" r="2.4" fill="#C0392B"/><circle cx="${x-3}" cy="${556}" r="2.4" fill="#C0392B"/>`;if(i%5===3)hedge+=`<circle cx="${x}" cy="${548}" r="2.6" fill="#FFFFFF"/>`}
  hedge=`<g id="h36hedge" class="h36-e1">${hedge}</g>`;
  /* verger : deux fruitiers */
  const ft=(x,y,c,fc)=>`<g class="h36-e3f" transform="translate(${x} ${y})"><rect x="-3" y="-30" width="6" height="30" fill="#6E4A33"/><circle cy="-44" r="22" fill="${c}"/><circle cx="-12" cy="-36" r="13" fill="${c}"/><circle cx="12" cy="-38" r="14" fill="${c}"/><g class="h36-fruits">${[[-10,-46],[6,-52],[12,-34],[-4,-34],[-14,-30],[2,-42]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3.4" fill="${fc}"/>`).join('')}</g></g>`;
  const verger=ft(40,600,'#5E9B5A','#D9473A')+ft(214,598,'#6AA35E','#E9B52E');
  /* palissade en bois et récupérateur d’eau de pluie contre l’aile */
  const pal=`<g id="h36pal" class="h36-e1">${Array.from({length:6},(_,i)=>`<rect x="${236+i*7}" y="${566+(i%2)*2}" width="6" height="${34-(i%2)*2}" rx="1" fill="${i%2?'#A9784A':'#B78452'}"/>`).join('')}<path d="M236 576 h42 M236 592 h42" stroke="#8C5A3C" stroke-width="2"/></g>`;
  const tonneau=`<g id="h36tonneau"><path d="M284 438 v138" stroke="#8D979C" stroke-width="4"/><path d="M268 578 q-2 12 0 24 h28 q2 -12 0 -24Z" fill="#5E7F8F"/><path d="M267 586 h30 M267 596 h30" stroke="#4A6674" stroke-width="2"/><rect id="h36lvl" x="270" y="602" width="24" height="0" fill="#8CC4DF" opacity=".85"/><circle cx="290" cy="598" r="2" fill="#C9D3DB"/></g>`;
  /* vigne grimpante sur l’aile */
  const vigne=`<g id="h36vigne">${[[286,586],[290,572],[285,558],[291,544],[287,530]].map(([x,y],i)=>`<path d="M${x} ${y+14} q${i%2?6:-6} -7 0 -14" stroke="#5B7A3A" stroke-width="2" fill="none"/><path d="M${x} ${y} l7 -4 l-1 8Z M${x} ${y} l-7 -3 l2 8Z" fill="#6FA040"/>${i%2?`<g class="h36-grape">${[[0,0],[3,0],[6,0],[1.5,3],[4.5,3],[3,6]].map(([a,b])=>`<circle cx="${x+4+a}" cy="${y+4+b}" r="1.8" fill="#6B3E7A"/>`).join('')}</g>`:''}`).join('')}</g>`;
  /* piscine entre la maison et le grand arbre, avec un nageur */
  const piscine=`<g id="h36pool"><path d="M584 566 L700 562 L714 592 L572 596Z" fill="#D9D2C3"/><path d="M592 569 L696 566 L706 588 L582 591Z" fill="#4FA3C7"/><path d="M600 574 L690 571" stroke="#A9DDF0" stroke-width="2" opacity=".8"/><path class="h36-wave" d="M596 582 q8 -3 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" stroke="#BFE7F5" stroke-width="1.6" fill="none"/><g id="h36swim"><circle r="5" fill="#C99572"/><path d="M-9 4 q9 -5 18 0" stroke="#FFFFFF" stroke-width="2" fill="none"/></g><path d="M700 562 v-10 M706 563 v-10 M700 556 h6" stroke="#B8C2C8" stroke-width="2"/></g>`;
  /* allée en pas japonais de la terrasse vers la serre */
  const allee=`<g id="h36allee" class="h36-e1">${[[306,618,11],[280,616,10],[255,613,10],[230,610,9],[206,607,9],[184,604,8]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*0.42}" fill="#CFC6B5"/><ellipse cx="${x}" cy="${y-1}" rx="${r*0.7}" ry="${r*0.25}" fill="#E2DACB"/>`).join('')}</g>`;
  /* pelouse tondue au premier plan */
  const pelouse=`<g id="h36lawn" opacity=".28">${Array.from({length:9},(_,i)=>`<path d="M${-60+i*150} 700 L${30+i*150} 662 L${100+i*150} 662 L${10+i*150} 700Z" fill="${i%2?'#6E9A5E':'#58854E'}"/>`).join('')}</g>`;
  /* jardin de pluie le long de la noue, arrosage automatique dans la pelouse */
  const pluie=`<g id="h36rain2" class="h36-e3f">${[[700,646,'#7E6BC4'],[716,650,'#5B7FD1'],[732,652,'#7E6BC4'],[748,654,'#F2C84B'],[764,656,'#7E6BC4']].map(([x,y,c],i)=>`<path d="M${x} ${y} q-2 -14 1 -24" stroke="#4E7F45" stroke-width="2" fill="none"/><path d="M${x+4} ${y} l2 -16" stroke="#6E9A55" stroke-width="2"/><path d="M${x+1} ${y-24} l-5 -3 l5 -6 l5 6Z" fill="${c}"/>`).join('')}</g>`;
  const arro=`<g id="h36spr" class="h36-e4"><rect x="616" y="676" width="6" height="7" rx="1" fill="#55606A"/>${[-3,-2,-1,1,2,3].map((k,i)=>`<path class="h36-jet" style="animation-delay:${i*.1}s" d="M619 676 q${k*10} -22 ${k*20} -2" stroke="#BFE3F2" stroke-width="1.6" fill="none" stroke-dasharray="3 5"/>`).join('')}</g>`;
  h=h.replace('<g id="h36wing">',hedge+verger+pal+allee+piscine+'<g id="h36wing">');
  h=h.replace('<g class="h36-balc">',vigne+'<g class="h36-balc">');
  h=h.replace('<g id="h36house">',tonneau+'<g id="h36house">');
  h=h.replace('<g id="h36noue">',pelouse+'<g id="h36noue">');
  h=h.replace('<g id="h36pota"',pluie+arro+'<g id="h36pota"');
  return h}}
{const _hs39b=h37Scroll;h37Scroll=function(){_hs39b();const h=$('#hero36');if(!h||h.hidden)return;const p=RM37.matches?0.86:+getComputedStyle(h).getPropertyValue('--p')||0;
  h.classList.toggle('h36-s1',p>0.12);h.classList.toggle('h36-s4',p>0.82);
  const c=Math.max(0,Math.min(1,(p-0.42)/0.4)),lv=$('#h36lvl');if(lv){const f=Math.min(1,c*1.4);lv.setAttribute('y',(602-20*f).toFixed(1));lv.setAttribute('height',(20*f).toFixed(1))}
  const sw=$('#h36swim');if(sw)sw.setAttribute('transform',`translate(${(604+((p*3)%1)*90).toFixed(1)} ${(578+Math.sin(p*40)*1.5).toFixed(1)})`)}}
{const h=$('#hero36');if(h){h.remove();try{hero37()}catch(e){}}}

/* ================= v40 : piscine courbe, aménagements fonctionnels choisis, dessin plus simple, liste en colonnes,
   propositions plus logiques, résultats fidèles aux envies, potager en permaculture ================= */
/* --- 1. piscine naturelle en courbes --- */
const FONC40={a_terrasse:'terrasse',a_allee:'allee',a_piscine:'piscine',fence:'cloture'};
const FLAB40={terrasse:'la terrasse',allee:'les allées',piscine:'la piscine',cloture:'la clôture'};
let CURVEPREV40=null;
function poolNat40(){const E=S.env||{};return E.f_pool==='naturelle'||(S.amen||[]).some(a=>a.kind==='piscine'&&(a.opts||{}).type==='naturelle')}
/* --- 2. un aménagement fonctionnel ne se dessine que s’il a été choisi --- */
function foncOk40(m){const w=FONC40[m];return !w||S.want.has(w)}
function foncBlock40(m){const w=FONC40[m],W=WANTS.find(x=>x[0]===w),lab=W?W[1]:w;const h=$('#maphint');
  if(h)h.innerHTML=`<span class="fblock40"><b>${esc(lab)} n’est pas dans vos envies.</b> Choisissez-la d’abord pour pouvoir la dessiner. Pour un élément qui existe déjà, utilisez « 1. L’existant ». <button type="button" class="pri" data-fadd40="${esc(m)}">Ajouter « ${esc(lab)} » à mes envies</button></span>`;
  toast(`${lab} : à choisir d’abord dans « Mes envies ».`);try{$('#mapwrap').scrollIntoView({block:'nearest'})}catch(e){}}
{const _sm40=setMode;setMode=function(m){if(FONC40[m]&&!foncOk40(m)){foncBlock40(m);try{const t=$('#tool');if(t)t.value=S.mode||'site'}catch(e){}return}
  const r=_sm40(m);
  if(m==='a_piscine'&&poolNat40()){if(CURVEPREV40===null)CURVEPREV40=!!S.curve;S.curve=true;const c=$('#curveMode');if(c)c.checked=true;try{updateDrawUI()}catch(e){}toast('Baignade naturelle : tracé en courbes activé. Décochez « Courbes » pour un angle droit.')}
  else if(m!=='a_piscine'&&CURVEPREV40!==null){S.curve=CURVEPREV40;CURVEPREV40=null;const c=$('#curveMode');if(c)c.checked=S.curve}
  return r}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fadd40]');if(b){const m=b.dataset.fadd40;setWant(FONC40[m],true);try{renderWants()}catch(err){}try{renderEnvies()}catch(err){}try{tlist38()}catch(err){}try{renderMapTools()}catch(err){}$('#maphint').textContent='';setMode(m);return}
  const d=e.target.closest('[data-adraw]');if(d&&AK[d.dataset.adraw]&&!S.want.has(AK[d.dataset.adraw].w)){e.preventDefault();e.stopImmediatePropagation();const m='a_'+d.dataset.adraw;
    if(!d.parentElement.querySelector('.fblock40'))d.insertAdjacentHTML('afterend',`<span class="fblock40 small">À choisir d’abord : <button type="button" class="pri" data-fadd40="${m}">Ajouter à mes envies et dessiner</button></span>`)}},true);
{const _rmt40=renderMapTools;renderMapTools=function(){_rmt40();document.querySelectorAll('#mapTools [data-mt]').forEach(b=>{if(FONC40[b.dataset.mt]&&!foncOk40(b.dataset.mt))b.remove()})}}
/* arrondir ou redresser une piscine déjà dessinée */
{const _rf40=renderFonc;renderFonc=function(){_rf40();document.querySelectorAll('#foncBox [data-aid]').forEach(card=>{const a=(S.amen||[]).find(x=>String(x.id)===card.dataset.aid);if(!a||a.kind!=='piscine'||card.querySelector('[data-round40]'))return;
  const h=card.querySelector('h4');const btn=`<button type="button" class="round40" data-round40="${a.id}">${a.raw40?'Revenir aux angles droits':'Arrondir la forme du bassin'}</button>`;if(h)h.insertAdjacentHTML('afterend',btn);else card.insertAdjacentHTML('afterbegin',btn)})}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-round40]');if(!b)return;const a=(S.amen||[]).find(x=>String(x.id)===b.dataset.round40);if(!a)return;pushUndo();
  if(a.raw40){a.pts=a.raw40;delete a.raw40}else{a.raw40=a.pts.map(p=>p.slice());a.pts=mixPath(a.pts,a.pts.map(()=>1),true).pts}
  itemsChanged(false);renderFonc();saveNow(true);toast(a.raw40?'Bassin arrondi.':'Angles droits rétablis.')});

/* --- 3. dessin plus simple : barre compacte, rectangle et ovale en deux clics, mesure en direct --- */
S.dm40m={};const dm40=()=>(S.dm40m||{})[S.mode]||'pts';let MOUSE40=null;
const isArea40=m=>SHAPE_MODES[m]===3,canShape40=m=>(m in SHAPE_MODES)&&m!=='measure';
function ax40(){try{const A=axes25();if(A&&A.length&&isFinite(A[0]))return A[0]}catch(e){}return 0}
function rectPts40(a,b){const mp=mPer(a[0]),X=p=>[(p[1]-a[1])*mp,(p[0]-a[0])*111320],Lb=([x,y])=>[a[0]+y/111320,a[1]+x/mp],t=ax40(),c=Math.cos(t),s=Math.sin(t),B=X(b);
  const u=B[0]*c+B[1]*s,v=-B[0]*s+B[1]*c;return [[0,0],[u,0],[u,v],[0,v]].map(([x,y])=>Lb([x*c-y*s,x*s+y*c]))}
function ovalPts40(a,b,n){const mp=mPer(a[0]),X=p=>[(p[1]-a[1])*mp,(p[0]-a[0])*111320],Lb=([x,y])=>[a[0]+y/111320,a[1]+x/mp],t=ax40(),c=Math.cos(t),s=Math.sin(t),B=X(b);
  let ru=Math.abs(B[0]*c+B[1]*s),rv=Math.abs(-B[0]*s+B[1]*c);if(ru<0.3)ru=rv;if(rv<0.3)rv=ru;n=n||36;
  return Array.from({length:n},(_,k)=>{const w=k/n*2*Math.PI,x=Math.cos(w)*ru,y=Math.sin(w)*rv;return Lb([x*c-y*s,x*s+y*c])})}
function meas40(P,closed){if(!P||P.length<2)return '';try{if(closed&&P.length>=3){const A=areaLL(P),per=lenLL(P.concat([P[0]]));return `${nf(A,A<10?1:0)} m² · périmètre ${nf(per,1)} m`}return `${nf(lenLL(P),1)} m`}catch(e){return ''}}
function step40(m,n){const area=isArea40(m),dm=area?dm40():'pts';
  if(S.free)return n?'Maintenez le clic et tracez ; relâchez pour finir le trait.':'Maintenez le clic sur la carte et tracez la forme.';
  if(dm==='rect')return n?'Cliquez le coin opposé : le rectangle se ferme tout seul.':'Cliquez un premier coin du rectangle.';
  if(dm==='oval')return n?'Cliquez le bord : l’ovale se ferme tout seul.':'Cliquez le centre de l’ovale.';
  if(!area)return n===0?'Cliquez le point de départ.':n===1?'Cliquez le point suivant.':'Cliquez les points suivants, puis « Terminer ».';
  return n===0?'Cliquez le premier angle.':n<3?`Cliquez l’angle suivant (${3-n} encore au minimum).`:'Cliquez le rond blanc du départ ou « Terminer » pour fermer.'}
{const _ud40=updateDrawUI;updateDrawUI=function(){_ud40();const bar=$('#drawBar'),m=S.mode;if(!bar||bar.hidden||!canShape40(m))return;const n=S.drawPts.length,area=isArea40(m),need=SHAPE_MODES[m],ok=n>=need;
  const dm=area?dm40():'pts',seg=(k,lab,tip)=>`<button type="button" data-dm40="${k}" aria-pressed="${!S.free&&dm===k}" title="${tip}">${lab}</button>`;
  bar.classList.add('db40');
  bar.innerHTML=`<div class="db40-top"><span class="db40-sw" style="background:${TC[m]||'#e3a018'}"></span><b>${esc(SHORT[m]||'Forme')}</b><span class="db40-step">${esc(step40(m,n))}</span><span class="db40-m" id="db40m">${esc(meas40(S.drawPts,area))}</span></div>
   <div class="db40-row"><span class="db40-seg" role="group" aria-label="Façon de dessiner">${seg('pts','Points','Cliquez chaque angle')}${area?seg('rect','Rectangle','Deux clics : deux coins opposés')+seg('oval','Ovale','Deux clics : le centre puis le bord'):''}<button type="button" id="freeBtn" aria-pressed="${!!S.free}" title="Tracer en maintenant le clic">Main levée</button><button type="button" id="dimOpen" aria-pressed="${!!S._dimOpen}" title="Saisir les mesures">Mesures</button></span>
    ${dm==='pts'&&!S.free?`<label class="db40-cv"><input type="checkbox" data-db40="curve"${S.curve?' checked':''}> Courbes</label>`:''}
    <span class="db40-act"><button type="button" data-db="undo"${n?'':' disabled'} title="Retour arrière">Retirer un point</button><button type="button" data-db="cancel" title="Échap">Annuler</button>${dm==='pts'||S.free?`<button type="button" class="pri" data-db="finish"${ok?'':' disabled'} title="Entrée">Terminer</button>`:''}</span></div>
   ${S._dimOpen?dimsForm():''}`}}
$('#drawBar').addEventListener('click',e=>{const b=e.target.closest('[data-dm40]');if(!b)return;e.stopPropagation();S.dm40m[S.mode]=b.dataset.dm40;if(S.free){S.free=false;syncFree()}S.drawPts=[];S.drawFlags=[];drawTemp();updateDrawUI()},true);
$('#drawBar').addEventListener('change',e=>{if(e.target.dataset.db40==='curve'){S.curve=e.target.checked;const c=$('#curveMode');if(c)c.checked=S.curve;drawTemp()}});
{const _ad40=addDrawPt;addDrawPt=function(lat,lng){const m=S.mode;if(!isArea40(m)||dm40()==='pts'||S.free)return _ad40(lat,lng);
  const n=S.drawPts.length;if(n===0){S.drawPts=[[lat,lng]];S.drawFlags=[0];drawTemp();return}
  const a=S.drawPts[0],b=[lat,lng];if(llDist(a,b)<0.4)return;const P=dm40()==='rect'?rectPts40(a,b):ovalPts40(a,b);
  if(dm40()==='rect'&&areaLL(P)<0.3){toast('Rectangle trop étroit : cliquez le coin opposé en diagonale.');return}
  rubber.clearLayers();S.drawPts=P;S.drawFlags=P.map(()=>0);const cv=S.curve;S.curve=false;try{finishShape()}finally{S.curve=cv}}}
if(map.on)map.on('mousemove',e=>{if(!e.latlng)return;MOUSE40=[e.latlng.lat,e.latlng.lng];const m=S.mode;if(!canShape40(m)||!S.drawPts.length)return;const area=isArea40(m);
  if(area&&!S.free&&dm40()!=='pts'&&S.drawPts.length===1){rubber.clearLayers();const P=dm40()==='rect'?rectPts40(S.drawPts[0],MOUSE40):ovalPts40(S.drawPts[0],MOUSE40);L.polygon(P,{color:TC[m]||'#e3a018',weight:2,dashArray:'6 6',fillOpacity:.15,interactive:false}).addTo(rubber);const el=$('#db40m');if(el)el.textContent=meas40(P,true);return}
  const el=$('#db40m');if(el)el.textContent=meas40(S.drawPts.concat([MOUSE40]),area)});
/* rectangle et ovale aussi pour l’existant et les aménagements : la barre indique toujours l’étape suivante */

/* --- 4. « Éléments sur la carte » : colonne Existant, colonne Aménagement (végétal, fonctionnel) --- */
function cat40(k,it){if(k==='demo')return'demo';try{if(isExistItem(k,it))return'ex'}catch(e){}if(k==='amen'||k==='fences'||(k==='paths'&&it&&it.nat==='pasjap'))return'fonc';return'veg'}
{const _ril40=renderItemsList;renderItemsList=function(){_ril40();const el=$('#itemsList');if(!el)return;const ul=el.querySelector(':scope > ul');if(!ul)return;
  const G={ex:[],demo:[],veg:[],fonc:[]};let cur=null;
  [...ul.children].forEach(li=>{if(li.classList.contains('itedli')){if(cur)cur.push(li);return}const l=li.querySelector('.itlink');if(!l){const d=li.querySelector('[data-del]'),k=d?d.dataset.del:'';cur=G[k?cat40(k,itemOf(k,d.dataset.id)):'veg'];cur.push(li);return}const it=itemOf(l.dataset.k,l.dataset.i);cur=G[cat40(l.dataset.k,it)];cur.push(li)});
  const box=(id,t,arr,empty)=>`<div class="ilc40" data-col="${id}"><h5>${t}<span>${arr.filter(li=>!li.classList.contains('itedli')).length}</span></h5><ul data-ul40="${id}"></ul>${arr.length?'':`<p class="small ile40">${empty}</p>`}</div>`;
  const wrap=document.createElement('div');wrap.className='ilcols40';
  wrap.innerHTML=`<section class="ilg40"><h4>Existant</h4>${box('ex','Ce qui est déjà là',G.ex,'Rien pour l’instant : dessinez ou détectez la maison, les arbres, les murs…')}${G.demo.length?box('demo','À retirer ou démolir',G.demo,''):''}</section>
   <section class="ilg40"><h4>Mon aménagement</h4>${box('veg','Végétal',G.veg,'Massif, haie, arbres, potager, mare…')}${box('fonc','Fonctionnel',G.fonc,'Terrasse, allée, piscine, clôture (si choisies dans vos envies).')}</section>`;
  Object.entries(G).forEach(([k,arr])=>{const u=wrap.querySelector(`[data-ul40="${k}"]`);if(u)arr.forEach(li=>u.appendChild(li))});
  ul.replaceWith(wrap)}}

/* --- 5. propositions : seulement les envies choisies, dans la limite cadastrale, à distance de l’existant --- */
{const _pl40=proposeLayout;proposeLayout=function(){const W=S.want,sel=W.size>0,keep={pot:S.potagers,pon:S.ponds,zon:S.zones,bed:S.bed};
  if(sel){if(!W.has('potager')&&!S.potagers.length)S.potagers=[{id:-1,pts:[]}];if(!W.has('mare')&&!S.ponds.length)S.ponds=[{id:-1,pts:[]}];if(!W.has('foret')&&!(S.zones||[]).some(z=>z.kind==='foret'))S.zones=[...(S.zones||[]),{id:-1,kind:'foret',pts:[]}];if(!W.has('massif')&&!S.bed)S.bed={ll:[],_ph40:1}}
  let R;try{R=_pl40()}finally{S.potagers=keep.pot;S.ponds=keep.pon;S.zones=keep.zon;S.bed=keep.bed}
  try{if(R&&R.props)check40(R)}catch(e){console.warn(e)}return R}}
function check40(R){const D=propDomain();if(!D)return;const gone=x=>{try{return fateOf(x.k,x.it)==='del'}catch(e){return false}};
  const polys=[],lines=[],pts=[];
  (S.shapes||[]).forEach(s=>{if(gone({k:'shapes',it:s}))return;if(s.kind==='obsPoly')polys.push({P:s.pts,why:s.nat==='arbu'?'un massif existant':'un bâtiment'});else if(s.kind==='obsLine')lines.push({P:s.pts,b:(s.w||0.4)/2+0.3,why:'un mur ou une haie existante'})});
  [[S.bed&&S.bed.ll?[S.bed.ll]:[],'le massif'],[(S.ponds||[]).map(x=>x.pts),'la mare'],[(S.potagers||[]).map(x=>x.pts),'le potager'],[(S.orchards||[]).map(x=>x.pts),'le verger'],[(S.zones||[]).map(x=>x.pts),'une zone'],[(S.taluses||[]).map(x=>x.pts),'un talus'],[(S.amen||[]).map(x=>x.pts),'une terrasse, une allée ou une piscine']].forEach(([arr,why])=>arr.forEach(P=>{if(P&&P.length>2)polys.push({P,why})}));
  (S.paths||[]).forEach(x=>{if(x.pts&&x.pts.length>2)polys.push({P:x.pts,why:x.nat==='terrasse'?'une terrasse existante':'une allée existante',terr:x.nat==='terrasse',strict:1})});(S.hedges||[]).forEach(h=>lines.push({P:h.pts,b:(h.w||1)/2+0.5,why:'une haie'}));(S.fences||[]).forEach(f=>lines.push({P:f.pts,b:0.3,why:'une clôture'}));
  (S.obs||[]).forEach(o=>{if(gone({k:'obs',it:o}))return;pts.push({p:[o.lat,o.lng],r:o.type==='bat'?(o.w||8)/2:(o.w||4)/2,trunk:0.6,tree:o.type!=='bat',why:o.type==='bat'?'un bâtiment':'la couronne d’un arbre'})});
  (S.trees||[]).forEach(t=>t.pts&&t.pts[0]&&pts.push({p:t.pts[0],r:2,trunk:0.8,tree:true,why:'un arbre planté'}));
  const sens=k=>['potager','pond','a_terrasse','a_piscine','terrasse','piscine'].includes(k);
  const lean=k=>['bed','a_terrasse','terrasse'].includes(k);const badAt=(q,k,acc)=>{if(!inPolyLL(q,D)||distEdge(q,D)<0.2)return'la limite du terrain';for(const o of polys){if(o.terr&&/terrasse/.test(k))continue;const inn=inPolyLL(q,o.P);if(o.strict?inn:lean(k)?(inn&&distEdge(q,o.P)>0.15):(inn||distPtPoly(q,o.P)<0.3))return o.why}for(const l of lines){const bb=lean(k)?Math.min(l.b,0.2):l.b;for(let i=0;i<l.P.length-1;i++)if(distPtPoly(q,[l.P[i],l.P[i+1],l.P[i]])<bb)return l.why}
    for(const o of pts){const r=o.tree?(sens(k)?o.r:o.trunk):o.r;if(llDist(q,o.p)<r)return o.why}for(const a of acc)if(a.pts.length>2&&(inPolyLL(q,a.pts)||distPtPoly(q,a.pts)<0.5))return'une autre proposition';return null};
  const sample=P=>{const lat=P.map(p=>p[0]),lng=P.map(p=>p[1]),mp=mPer(lat[0]),out=[];const st=Math.max(0.4,Math.sqrt(areaLL(P))/14);for(let a=Math.min(...lat);a<=Math.max(...lat);a+=st/111320)for(let b=Math.min(...lng);b<=Math.max(...lng);b+=st/mp){const q=[a,b];if(inPolyLL(q,P))out.push(q)}P.forEach(p=>out.push(p));return out};
  const shrink=(P,f)=>{const c=cen(P);return P.map(p=>[c[0]+(p[0]-c[0])*f,c[1]+(p[1]-c[1])*f])};
  const acc=[],drop=[];
  R.props.forEach(pr=>{if(!pr.pts||!pr.pts.length)return;
    if(pr.pts.length===1){const w=badAt(pr.pts[0],pr.k,acc)||(polys.some(o=>distPtPoly(pr.pts[0],o.P)<2)?'un bâtiment trop proche':null);if(w)drop.push({lab:pr.lab,why:w});else acc.push(pr);return}
    let P=pr.pts,why=null,ok=false;const A0=areaLL(P);
    const mp=mPer(P[0][0]);let ax=[1,0],bl=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length],dx=(q[1]-p[1])*mp,dy=(q[0]-p[0])*111320,l=Math.hypot(dx,dy);if(l>bl){bl=l;ax=[dx/l,dy/l]}});
    const mv=(Q,s)=>Q.map(p=>[p[0]+ax[1]*s/111320,p[1]+ax[0]*s/mp]);const tries=[[1,0]];for(let s=0.5;s<=6;s+=0.5)tries.push([1,s],[1,-s]);[0.9,0.8,0.7,0.6].forEach(f=>{tries.push([f,0]);for(let s=1;s<=4;s+=1)tries.push([f,s],[f,-s])});
    for(const [f,s] of tries){const Q=mv(f===1?P:shrink(P,f),s);let w=null;for(const q of sample(Q)){w=badAt(q,pr.k,acc);if(w)break}if(!w){if(f<1||s){pr.pts=Q;pr.why=(pr.why||'')+(f<1?` (réduit à ${nf(areaLL(Q))} m² pour rester à distance de l’existant)`:` (décalé de ${nf(Math.abs(s),1)} m pour éviter l’existant)`)}ok=true;break}why=why||w}
    if(ok&&areaLL(pr.pts)>=Math.min(A0*0.45,A0-1))acc.push(pr);else drop.push({lab:pr.lab,why:why||'la place disponible'})});
  R.props=acc;R.drop40=drop}
{const _rp40=renderProps;renderProps=function(){_rp40();const box=$('#propBox');if(!box||box.hidden||!PROP19)return;
  const d=PROP19.drop40||[],D=propDomain();box.insertAdjacentHTML('beforeend',`<p class="small prop40">✔ Vérifié : chaque proposition reste ${D?'dans la limite du terrain':'sur le terrain'} et à distance des bâtiments, des couronnes d’arbres, des haies, des murs et de ce qui est déjà dessiné.${d.length?` Non proposé faute de place : ${d.map(x=>`${esc(x.lab)} (gêné par ${esc(x.why)})`).join(', ')}.`:''}</p>`)}}

/* --- 6. « Mes résultats » fidèles aux envies : récapitulatif, statut de chaque envie, contrôles --- */
const WST40={massif:[()=>S.bed&&S.bed.ll?`${nf(areaLL(S.bed.ll))} m² dessinés`:'','bed','massif'],potager:[()=>S.potagers.length?`${nf(S.potagers.reduce((a,p)=>a+areaLL(p.pts),0))} m² · ${(VMODE[S.veg.mode]||'').toLowerCase()}`:'','potager','potager'],
 verger:[()=>S.orchards.length?`${S.orchards.length} verger(s)`:'','orchard','verger'],fruit:[()=>S.fruits.length+S.vines.length?`${S.fruits.length} fruitier(s)${S.vines.length?', vigne':''}`:'','fruit','amenagements'],
 haie:[()=>S.hedges.length?`${nf(S.hedges.reduce((a,h)=>a+lenLL(h.pts),0))} m de haie`:'','hedge','amenagements'],mare:[()=>S.ponds.length?`${nf(S.ponds.reduce((a,p)=>a+areaLL(p.pts),0))} m²`:'','pond','amenagements'],
 pelouse:[()=>S.lawns.length||S.lawnManual?`${nf(S.lawns.reduce((a,p)=>a+areaLL(p.pts),0)||S.lawnManual)} m²`:'','lawn','pelouse'],talus:[()=>S.taluses.length?`${S.taluses.length} talus`:'','talus','amenagements'],
 cloture:[()=>(S.fences||[]).length?`${nf(S.fences.reduce((a,f)=>a+lenLL(f.pts),0))} m`:'','fence','cloture'],jardinieres:[()=>(S.boxes||[]).length?`${S.boxes.length} emplacement(s)`:'',null,'jardinieres'],
 arbre:[()=>S.trees.length?`${S.trees.length} arbre(s)`:'','tree','arbres'],foret:[()=>(S.zones||[]).some(z=>z.kind==='foret')?'dessinée':'','z_foret','zones'],pluie:[()=>(S.zones||[]).some(z=>z.kind==='pluie')?'dessiné':'','z_pluie','zones'],
 noue:[()=>(S.zones||[]).some(z=>z.kind==='noue')?'dessinée':'','z_noue','zones'],fraicheur:[()=>(S.zones||[]).some(z=>z.kind==='fraicheur')?'dessiné':'','z_fraicheur','zones'],
 terrasse:[()=>(S.amen||[]).some(a=>a.kind==='terrasse')?'dessinée':'','a_terrasse','fonct'],allee:[()=>(S.amen||[]).some(a=>a.kind==='allee')?'dessinée':'','a_allee','fonct'],piscine:[()=>(S.amen||[]).some(a=>a.kind==='piscine')?'dessinée':'','a_piscine','fonct'],
 entretien:[()=>'plan d’entretien prêt',null,'entretien'],arrosage:[()=>'conseils et matériel',null,'arrosage'],diy:[()=>'étapes et matériel',null,'diy'],eau:[()=>'citerne calculée',null,'eau']};
function recap40Html(){const E=S.env||{},W=[...S.want];if(!W.length)return'';let T=null,H=0;try{const L=budgetLines();if(L.length)T=budgetTotals(L)}catch(e){}try{H=maintPlan().reduce((a,x)=>a+x.hrs,0)}catch(e){}
  const rows=W.map(k=>{const w=WANTS.find(x=>x[0]===k),d=WST40[k];if(!w||!d)return'';const st=d[0]();
    return `<li class="${st?'ok':'todo'}"><span class="r40i" aria-hidden="true">${st?'✓':'○'}</span><span class="r40t"><b>${esc(w[1])}</b><small>${st?esc(st):'pas encore placé sur le terrain'}</small></span><span class="r40b">${st?(d[2]&&document.getElementById(d[2])?`<button type="button" data-r40go="${d[2]}">Voir</button>`:''):`${d[1]?`<button type="button" class="pri" data-r40prop="${k}">Proposer un emplacement</button><button type="button" data-r40draw="${d[1]}">Dessiner</button>`:(d[2]?`<button type="button" data-r40go="${d[2]}">Voir</button>`:'')}`}</span></li>`}).join('');
  const chk=[];const sty=STY[S.style]?STY[S.style].l||STY[S.style].n||S.style:'';
  if(E.amb&&E.amb!=='auto'){const ok=S.style===envStyle();chk.push([ok,`Ambiance « ${envLab('amb',E.amb)} »`,ok?'appliquée au massif':`le massif utilise actuellement un autre style${sty?` (${sty})`:''}`,ok?'':'<button type="button" data-r40sty="1">Revenir à mon ambiance</button>'])}
  if(E.care){const lim={low:15,mid:40,high:1e9}[E.care]||1e9,over=H>lim;chk.push([!over,`Entretien : ${envLab('care',E.care).toLowerCase()}`,`≈ ${nf(Math.max(1,Math.round(H)))} h par an${over?` : plus que prévu (repère : ${lim} h). Paillez épais, plantez plus serré, préférez une prairie fleurie à la pelouse.`:''}`,''])}
  if((E.who||[]).includes('kids')||(E.who||[]).includes('pets'))chk.push([true,(E.who.includes('kids')?'Jeunes enfants':'Animaux'),'plantes toxiques écartées des compositions'+(S.ponds.length&&E.who.includes('kids')?' ; la mare doit être sécurisée (grille ou clôture)':''),'']);
  if((E.who||[]).includes('bio'))chk.push([true,'Oiseaux, abeilles et papillons','plantes mellifères et à baies privilégiées','']);
  if((E.who||[]).includes('senior')){const ok=!wantOn('potager')||S.veg.mode==='bac';chk.push([ok,'Se baisser difficilement',ok?'allées larges et plantes faciles d’accès':'un potager en bacs surélevés serait plus confortable',ok?'':'<button type="button" data-r40bac="1">Passer le potager en bacs</button>'])}
  if(E.water){chk.push([true,`Arrosage : ${envLab('water',E.water).toLowerCase()}`,E.water==='none'?'plantes économes en eau ; arrosage seulement le premier été':E.water==='auto'?'arrosage automatique détaillé dans les résultats':'arrosage au pied, le matin','']);}
  if(E.budget&&E.budget!=='?'&&T){const lim={s:500,m:3000,l:1e9}[E.budget],v=E.diy==='pro'?T.pro:T.diy,over=v[0]>lim;let adv='';
    if(over){const pct=Math.max(5,Math.round(lim/Math.max(1,v[0])*100)),n=Math.min(5,Math.ceil(v[0]/lim));adv=` Votre budget couvre environ ${pct} % de l’estimation basse : réalisez le projet en ${n} saisons (par exemple le massif d’abord, le reste ensuite) ou réduisez les surfaces. Les jeunes plants, les divisions et les boutures de vivaces font aussi baisser la facture.`}
    chk.push([!over,`Budget : ${envLab('budget',E.budget).toLowerCase()}`,`estimation ${E.diy==='pro'?'par un professionnel':'en le faisant vous-même'} : ${rg(v)}${over?' : au-dessus de votre budget.'+adv:''}`,''])}
  const nTodo=W.filter(k=>WST40[k]&&!WST40[k][0]()).length;
  return `<div class="card recap40" id="recap40"><div class="r40h"><h3>Vos envies, et ce que nous en avons fait</h3><p class="small">${nTodo?`${nTodo} envie${nTodo>1?'s':''} pas encore placée${nTodo>1?'s':''} sur votre terrain : le site peut leur trouver un emplacement.`:'Toutes vos envies sont placées sur le terrain.'} <button type="button" class="linkb" data-r40env="1">Modifier mes envies</button></p></div>
   <ul class="r40w">${rows}</ul>${chk.length?`<h4>Vos choix pris en compte</h4><ul class="r40c">${chk.map(([ok,t,d,b])=>`<li class="${ok?'ok':'warn'}"><span class="r40i" aria-hidden="true">${ok?'✓':'!'}</span><span class="r40t"><b>${esc(t)}</b><small>${esc(d)}</small></span>${b?`<span class="r40b">${b}</span>`:''}</li>`).join('')}</ul>`:''}</div>`}
function recap40(){let el=$('#recap40w');const show=WZ.on&&WZ.step===4&&projStarted()&&S.want.size>0;
  if(!el){const si=$('#stepIntro');if(!si)return;si.insertAdjacentHTML('afterend','<div class="in recap40w" id="recap40w"></div>');el=$('#recap40w')}
  el.hidden=!show;if(show)el.innerHTML=recap40Html()}
{const _wa40=wizApply;wizApply=function(){_wa40.apply(this,arguments);try{recap40()}catch(e){console.warn(e)}}}
{const _rc40=renderCompo;renderCompo=function(){const r=_rc40.apply(this,arguments);try{if(WZ.on&&WZ.step===4)recap40()}catch(e){}return r}}
document.addEventListener('click',e=>{const t=e.target.closest('[data-r40prop],[data-r40draw],[data-r40go],[data-r40sty],[data-r40bac],[data-r40env]');if(!t||!t.closest('#recap40'))return;
  if(t.dataset.r40env){wizGo(2);return}
  if(t.dataset.r40go){const s=document.getElementById(t.dataset.r40go);if(s)s.scrollIntoView({behavior:'smooth',block:'start'});return}
  if(t.dataset.r40sty){applyStyle(envStyle());renderCompo();toast('Le massif reprend l’ambiance choisie dans vos envies.');return}
  if(t.dataset.r40bac){S.veg.mode='bac';S.env.f_veg='bac';try{renderVeg()}catch(err){}recap40();toast('Potager en bacs surélevés.');return}
  if(t.dataset.r40draw){wizGo(1);setTimeout(()=>{try{setPhase('create')}catch(err){}setMode(t.dataset.r40draw);try{$('#mapwrap').scrollIntoView({block:'center',behavior:'smooth'})}catch(err){}},120);return}
  if(t.dataset.r40prop){wizGo(1);setTimeout(()=>{try{setPhase('create')}catch(err){}try{runProps()}catch(err){console.warn(err)}try{$('#propBox').scrollIntoView({block:'center',behavior:'smooth'})}catch(err){}},150)}});

/* --- 7. potager en permaculture : jardin mandala, buttes, spirale aromatique, principes --- */
VMODE.perma='En permaculture (mandala, buttes, spirale aromatique)';
S.veg.pm=Object.assign({mandala:1,butte:1,spirale:1},S.veg.pm||{});
function pmLayout40(A){const pm=S.veg.pm||{},o={beds:[],note:[],sup:[],cult:0};let left=A;
  const Dsp=A>=40?3:2.4;if(pm.spirale){o.sp={D:Dsp,A:Math.PI*(Dsp/2)**2,H:Dsp>=3?1:0.8}}
  if(pm.mandala&&A>=16){const D=Math.min(14,Math.max(5,Math.sqrt(A*(pm.butte?0.62:0.95)/0.785))),R=D/2,rc=pm.spirale?Dsp/2:0.9,ring=[];let r=rc+0.5;
    while(R-r>=0.7){const w=Math.min(1.2,R-r);ring.push([r,r+w]);r+=w+0.5}
    const petals=D>=8?8:6;o.md={D,petals,rings:ring.length,rc,center:pm.spirale?'spirale':'mare'};ring.forEach(([a,b],ri)=>{const Ar=Math.PI*(b*b-a*a)*0.86;for(let k=0;k<petals;k++)o.beds.push({name:`Mandala, ${ring.length>1?(ri?'anneau extérieur':'anneau intérieur'):'anneau'}, pétale ${k+1}`,a:Ar/petals})});left-=Math.PI*R*R}
  else if(pm.spirale)left-=o.sp.A+1;
  if(pm.butte){if(left>=6){const Lb=Math.max(3,Math.min(10,Math.round(Math.sqrt(Math.max(9,left))))),n=Math.max(1,Math.floor(left*0.85/((1.2+0.6)*Lb)));o.bt={n,L:Lb,H:0.8};for(let i=0;i<n;i++)o.beds.push({name:`Butte ${i+1} (${Lb} m)`,a:1.6*Lb})}else o.note.push(`Pas assez de place pour une butte (il faut ≈ ${nf(Math.max(1,6-left))} m² de plus) : agrandissez le potager ou retirez le mandala.`)}
  if(pm.mandala&&A<16)o.note.push('Le jardin mandala demande au moins 16 m² : des planches permanentes sont proposées à la place.');
  if(!o.beds.length){const Lp=Math.max(2,Math.round(Math.sqrt(Math.max(4,left)))),n=Math.max(2,Math.floor(Math.max(4,left)*0.75/(1.2*Lp)));for(let i=0;i<n;i++)o.beds.push({name:`Planche permanente ${i+1}`,a:1.2*Lp})}
  o.beds.forEach((b,i)=>b.g=VGO[i%4]);o.cult=o.beds.reduce((s,b)=>s+b.a,0);return o}
{const _vp40=vegPlan;vegPlan=function(){if(S.veg.mode!=='perma')return _vp40();const v=S.veg;v.mode='pleine';let base;try{base=_vp40()}finally{v.mode='perma'}
  const A=vegArea(),Lo=pmLayout40(A),out={A,crops:base.crops,beds:Lo.beds,parts:[],perma:Lo,cult:Lo.cult};
  out.unit=[Lo.md?`jardin mandala de ${nf(Lo.md.D,1)} m (${Lo.md.rings} anneau${Lo.md.rings>1?'x':''} de ${Lo.md.petals} pétales en trou de serrure)`:'',Lo.bt?`${Lo.bt.n} butte${Lo.bt.n>1?'s':''} de culture de ${Lo.bt.L} m`:'',Lo.sp?`spirale aromatique de ${nf(Lo.sp.D,1)} m`:''].filter(Boolean).join(', ')||'planches permanentes paillées';
  const gArea={};out.beds.forEach(b=>gArea[b.g]=(gArea[b.g]||0)+b.a);
  for(const g of VGO){const cs=out.crops.filter(x=>x.g===g);if(!cs.length||!gArea[g])continue;const a=gArea[g]/cs.length;cs.forEach(x=>{const dens=1e4/(x.er*x.el)*1.15,q=Math.max(1,Math.round(a*dens));out.parts.push({x,g,a,q,row:a/(x.er/100),seed:x.sd.length>0&&!x.pl.length})})}
  return out}}
{const _vs40=vegSupplies;vegSupplies=function(P){const o=_vs40(P);if(S.veg.mode!=='perma'||!P.perma)return o;const Lo=P.perma;
  if(Lo.bt){const V=Lo.bt.n*Lo.bt.L*(1.2+0.4)/2*Lo.bt.H;o.push(['Buttes : bois mort et bûches',`${nf(V*0.35,1)} m³`,'au cœur de la butte (feuillus non traités ; pas de résineux ni de noyer)'],['Buttes : branchages',`${nf(V*0.15,1)} m³`,'deuxième couche, pour l’aération'],['Buttes : feuilles, tontes, paille',`${nf(V*0.15,1)} m³`,'matière verte et brune'],['Buttes : fumier composté ou compost',`${nf(V*0.15,1)} m³`,'nourrit la vie du sol'],['Buttes : terre végétale',`${nf(V*0.2,1)} m³`,'en surface, 15 à 20 cm, ou la terre décaissée'])}
  if(Lo.md){const Ab=Lo.beds.filter(b=>/Mandala/.test(b.name)).reduce((s,b)=>s+b.a,0),Ap=Math.PI*(Lo.md.D/2)**2-Ab;o.push(['Mandala : carton brun sans encre',`${nf(Ab*1.1)} m²`,'posé au sol sous les planches : il étouffe l’herbe sans bêcher'],['Mandala : compost',`${nf(Ab*0.08,1)} m³`,'8 cm sur le carton'],['Mandala : BRF ou copeaux pour les allées',`${nf(Ap*0.08,1)} m³`,'allées de 50 cm, 8 cm d’épaisseur'])}
  if(Lo.sp)o.push(['Spirale : pierres sèches',`${nf(Lo.sp.D*Lo.sp.D*0.22,1)} t`,`muret en colimaçon de ${nf(Lo.sp.H,1)} m de haut au centre`],['Spirale : gravier et sable',`${nf(Lo.sp.A*0.08,1)} m³`,'en haut, pour les aromatiques du sud'],['Spirale : terre et compost',`${nf(Lo.sp.A*0.25,1)} m³`,'mélange plus riche vers le bas']);
  o.push(['Paillage permanent (paille, BRF, feuilles)',`${nf(P.cult*0.1,1)} m³`,'10 cm, renouvelé 2 fois par an : le sol n’est jamais nu'],['Engrais verts (phacélie, moutarde, trèfle)',`${Math.max(1,Math.ceil(P.cult/40))} sachet(s)`,'semés dès qu’une planche se libère']);return o}}
function pmSvg40(Lo){const W=540,H=250;let g='';const cx=Lo.bt?150:W/2,cy=H/2;
  if(Lo.md){const R=105,rc=Lo.sp?34:22;g+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#E9DFC9"/>`;const n=Lo.md.petals;for(let k=0;k<n;k++){const a0=k/n*2*Math.PI+0.12,a1=(k+1)/n*2*Math.PI-0.12,ri=rc+10,ro=R-4,P=(r,a)=>`${(cx+r*Math.cos(a)).toFixed(1)} ${(cy+r*Math.sin(a)).toFixed(1)}`;
    g+=`<path d="M${P(ri,a0)} L${P(ro,a0)} A${ro} ${ro} 0 0 1 ${P(ro,a1)} L${P(ri,a1)} A${ri} ${ri} 0 0 0 ${P(ri,a0)}Z" fill="${['#8DBA6B','#6FA35B','#B9C86A','#A3C47E'][k%4]}"/>`;const am=(a0+a1)/2;g+=`<path d="M${P(ri+4,am)} L${P(ro-26,am)}" stroke="#E9DFC9" stroke-width="9" stroke-linecap="round"/>`}
    g+=Lo.sp?'':`<circle cx="${cx}" cy="${cy}" r="${rc}" fill="#7FB3CF"/><text x="${cx}" y="${cy+4}" text-anchor="middle" font-size="10" fill="#1F3D2B">mare</text>`;g+=`<text x="${cx}" y="${cy+R+16}" text-anchor="middle" font-size="12" fill="#1F3D2B">Jardin mandala (${nf(Lo.md.D,1)} m)</text>`}
  if(Lo.sp){const sx=Lo.md?cx:(Lo.bt?110:W/2),sy=cy,r0=Lo.md?30:48;let d='';for(let t=0;t<=4.2*Math.PI;t+=0.15){const r=r0*(1-t/(4.6*Math.PI));d+=`${t?'L':'M'}${(sx+r*Math.cos(t)).toFixed(1)} ${(sy+r*Math.sin(t)).toFixed(1)}`}
    g+=`<circle cx="${sx}" cy="${sy}" r="${r0+3}" fill="#D9C8A5"/><path d="${d}" stroke="#8C7B63" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="${sx+r0+6}" cy="${sy+8}" r="7" fill="#7FB3CF"/>${Lo.md?'':`<text x="${sx}" y="${sy+r0+18}" text-anchor="middle" font-size="12" fill="#1F3D2B">Spirale aromatique</text>`}`}
  if(Lo.bt){const n=Math.min(Lo.bt.n,6),x0=Lo.md||Lo.sp?300:60,w=W-x0-20,h=Math.min(26,(H-60)/n-10);for(let i=0;i<n;i++){const y=30+i*(h+12);g+=`<rect x="${x0}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="#8A6A45"/><rect x="${x0+4}" y="${y+3}" width="${w-8}" height="${h-8}" rx="${(h-8)/2}" fill="#7FAA5E"/>`}g+=`<text x="${x0+w/2}" y="${H-10}" text-anchor="middle" font-size="12" fill="#1F3D2B">${Lo.bt.n} butte${Lo.bt.n>1?'s':''} de ${Lo.bt.L} m${Lo.bt.n>6?' (6 dessinées)':''}</text>`}
  return `<svg class="pm40svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Plan schématique du potager en permaculture">${g}</svg>`}
const PMPRIN40=[['Observer et interagir','une saison d’observation (soleil, vent, eau) avant les grands travaux'],['Capter et stocker l’énergie','eau de pluie, chaleur des murs et des pierres, biomasse'],['Obtenir une production','le jardin doit nourrir dès la première année'],['S’autoréguler','auxiliaires plutôt que traitements, on corrige ce qui ne marche pas'],['Valoriser le renouvelable','feuilles, tontes, BRF, fumier, plantes engrais'],['Ne rien gaspiller','tout ce qui sort du jardin y revient en compost'],['Du général au détail','penser zones et flux avant de choisir les légumes'],['Associer plutôt que séparer','guildes et cultures associées'],['Petit et lent','commencer petit, agrandir ce qui réussit'],['La diversité','plusieurs variétés, des fleurs, des vivaces'],['Valoriser les bordures','lisières, mares et haies fourmillent de vie'],['S’adapter au changement','semences reproductibles, variétés rustiques']];
const PMGUILD40=[['Les trois sœurs','maïs (tuteur), haricot à rames (azote), courge (couvre le sol)'],['Tomate','basilic, œillet d’Inde, capucine, persil'],['Carotte','poireau, oignon, ciboulette (ils se protègent des mouches)'],['Chou','céleri, aneth, capucine (piège à pucerons), sauge'],['Fraisier','ail, épinard, bourrache'],['Pied d’un fruitier','consoude, ciboulette, trèfle, capucine, jonquilles']];
const PMVIV40='Rhubarbe, artichaut, asperge, oseille, ciboulette, livèche, poireau perpétuel, chou de Daubenton, topinambour, fraisiers, framboisiers, cassissiers, groseilliers, consoude (engrais vert vivace)';
const PMSPI40=[['En haut, sec et chaud','thym, romarin, sauge, origan, lavande, sarriette'],['Au milieu','ciboulette, persil, coriandre, estragon, basilic (en été)'],['En bas, frais et humide','menthe, mélisse, oseille, cresson, angélique, au bord d’une petite mare']];
{const _rv40=renderVeg;renderVeg=function(){_rv40();const el=$('#vegBox');if(!el||S.veg.mode!=='perma')return;const P=vegPlan(),Lo=P.perma||{},pm=S.veg.pm;let hd=0;try{const hs=S.shapes.filter(s=>s.kind==='obsPoly'&&s.nat==='bat');if(hs.length&&S.potagers.length)hd=llDist(cen(S.potagers[0].pts),cen(hs.sort((a,b)=>areaLL(b.pts)-areaLL(a.pts))[0].pts))}catch(e){}
  const card=`<div class="card pm40"><h4>Potager en permaculture</h4><p class="small">On imite la forêt : sol toujours couvert, jamais retourné, cultures associées, vivaces comestibles et eau gardée sur place. Choisissez les structures à intégrer :</p>
   <div class="chips pm40c">${[['mandala','Jardin mandala','planches rondes en « trou de serrure » autour d’un centre (mare ou spirale)'],['butte','Buttes de culture','buttes sur bois mort (hügelkultur) : réserve d’eau et de nutriments pendant 5 à 10 ans'],['spirale','Spirale aromatique','muret de pierres en colimaçon : du sec en haut à l’humide en bas']].map(([k,l,d])=>`<label class="pm40o"><input type="checkbox" data-vpm="${k}"${pm[k]?' checked':''}><span><b>${l}</b><small>${d}</small></span></label>`).join('')}</div>
   ${pmSvg40(Lo)}${(Lo.note||[]).map(n=>`<p class="small koo">${esc(n)}</p>`).join('')}<p class="small">Organisation : <b>${esc(P.unit)}</b> · ${nf(P.cult,1)} m² cultivés sur ${nf(P.A,1)} m².${hd?` Le potager est à ${nf(hd)} m de la maison${hd>25?' : en permaculture, on le rapproche de la cuisine (zone 1) pour y passer souvent.':' : bien placé en zone 1, près de la cuisine.'}`:''}</p>
   <details class="pm40d"><summary>Les 3 éthiques et les 12 principes</summary><p><b>Prendre soin de la Terre, prendre soin des humains, partager équitablement les surplus.</b></p><ol>${PMPRIN40.map(([t,d])=>`<li><b>${t}</b> : ${d}</li>`).join('')}</ol></details>
   <div class="grid2"><div><h5>Guildes conseillées</h5><ul>${PMGUILD40.map(([t,d])=>`<li><b>${t}</b> : ${d}</li>`).join('')}</ul></div><div>${Lo.sp?`<h5>Spirale aromatique</h5><ul>${PMSPI40.map(([t,d])=>`<li><b>${t}</b> : ${d}</li>`).join('')}</ul>`:''}<h5>Vivaces comestibles à ajouter</h5><p class="small">${PMVIV40}.</p></div></div>
   <h5>Pratiques</h5><ul class="small"><li><b>Zonage</b> : potager et aromatiques près de la maison (zone 1), verger et poulailler plus loin (zones 2 et 3), haie sauvage en limite (zone 4).</li><li><b>Sol jamais nu</b> : paillage de 10 cm, engrais verts l’hiver ; on ne bêche pas, on aère à la grelinette si besoin.</li><li><b>Lasagnes</b> : carton, matières vertes et brunes en couches, compost en surface : on peut planter tout de suite.</li><li><b>Eau</b> : récupérez l’eau du toit (citerne), une petite mare attire grenouilles et oiseaux qui mangent les limaces.</li><li><b>Auxiliaires</b> : fleurs mellifères, hôtel à insectes, haie fruitière et tas de bois pour les hérissons.</li><li><b>Compost</b> au cœur du potager, et semences reproductibles gardées d’une année sur l’autre.</li></ul></div>`;
  const first=el.querySelector('.card');if(first)first.insertAdjacentHTML('afterend',card);else el.insertAdjacentHTML('afterbegin',card);
  const lists=el.querySelectorAll(':scope > ul');const tips=lists[lists.length-1];if(tips)tips.innerHTML=['Démarrez par une seule structure la première année, puis agrandissez ce qui réussit.','Plantez serré et mélangé : pas de rangs d’un seul légume, des fleurs partout.','Arrosez peu mais profondément : le paillage et les buttes gardent l’humidité.'].map(t=>`<li>${esc(t)}</li>`).join('')}}
$('#vegBox').addEventListener('change',e=>{const k=e.target.dataset.vpm;if(!k)return;S.veg.pm={...S.veg.pm,[k]:e.target.checked?1:0};S.veg.touched=1;renderVeg();try{saveNow(true)}catch(err){}});
{const _ser40=serialize;serialize=function(){const d=_ser40();try{d.set.vpm=S.veg.pm}catch(e){}return d}}
{const _rs40=restoreSettings;restoreSettings=function(t){_rs40(t);if(t&&t.vpm)S.veg.pm=Object.assign({mandala:1,butte:1,spirale:1},t.vpm)}}

window.__p40={check40,recap40,pmLayout40,cat40};
/* ================= v41 : adresse d’abord, envies en deux parties, murs de soutènement, végétal lié au fonctionnel,
   principes du paysage, étapes animées, atelier de dessin avec calques ================= */
/* --- 1. l’adresse d’abord : le plan ne s’affiche qu’une fois le terrain situé --- */
const GATEOFF41=(()=>{try{return localStorage.getItem('plantania:gate41')==='off'}catch(e){return false}})();
S.siteOk=false;
function gate41(){const on=!GATEOFF41&&!S.siteOk;document.body.classList.toggle('gate41',on);const g=$('#addrGate');if(g)g.hidden=!on;
  if(!on){try{setTimeout(()=>map.invalidateSize&&map.invalidateSize(),60)}catch(e){}}}
function gateOpen41(how){S.siteOk=true;gate41();try{saveNow(true)}catch(e){}if(how==='click'){const h=$('#maphint');if(h)h.textContent='Cliquez sur la carte à l’endroit de votre jardin : le point d’étude s’y placera.';try{SITELOCK=false;applySite()}catch(e){}}
  try{$('#carte').scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}}
{const c=$('#carte .in');if(c){const sh=c.querySelector('.shead');const html=`<div class="card gate41c" id="addrGate" hidden><p class="qk">Pour commencer</p><h3>Où se trouve votre jardin ?</h3>
  <p class="small">Tapez l’adresse : la carte s’ouvre dessus, avec la parcelle cadastrale, le relief, le sol et le climat de l’endroit.</p>
  <form class="gate41f" id="gateForm" autocomplete="off"><label for="gateQ" class="vh-sr">Adresse du jardin</label><input id="gateQ" type="search" placeholder="Rue, numéro, commune" autocomplete="off"><button type="submit" class="pri cta">Voir mon terrain</button></form>
  <div class="gate41o"><button type="button" id="gateGeo">${typeof ico==='function'?ico('create',18):''} Utiliser ma position</button><button type="button" class="linkb" id="gateClick">Pas d’adresse précise ? Placer le point moi-même sur la carte</button></div><p class="small gate41m" id="gateMsg" aria-live="polite"></p></div>`;
  if(sh)sh.insertAdjacentHTML('afterend',html);else c.insertAdjacentHTML('afterbegin',html)}}
try{addrSuggest($('#gateQ'),r=>{setSite(r.lat,r.lon,true);gateOpen41('addr')})}catch(e){console.warn(e)}
$('#gateForm').addEventListener('submit',async e=>{e.preventDefault();const q=$('#gateQ').value.trim();if(q.length<3){$('#gateMsg').textContent='Tapez au moins une rue et une commune.';return}$('#gateMsg').textContent='Recherche de l’adresse…';
  try{const r=await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=1&lang=fr&lat=50.6&lon=4.6`);const j=await r.json();const f=(j.features||[])[0];if(!f)throw 0;const [lo,la]=f.geometry.coordinates;setSite(la,lo,true);gateOpen41('addr')}
  catch(err){try{const r=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=fr&q=${encodeURIComponent(q)}`);const j=await r.json();if(!j[0])throw 0;setSite(+j[0].lat,+j[0].lon,true);gateOpen41('addr')}catch(e2){$('#gateMsg').textContent='Adresse introuvable : vérifiez l’orthographe, ou placez le point vous-même sur la carte.'}}});
$('#gateGeo').addEventListener('click',()=>{if(!navigator.geolocation){$('#gateMsg').textContent='Votre navigateur ne donne pas la position.';return}$('#gateMsg').textContent='Localisation en cours…';
  navigator.geolocation.getCurrentPosition(p=>{setSite(p.coords.latitude,p.coords.longitude,true);gateOpen41('geo')},()=>{$('#gateMsg').textContent='Position refusée ou introuvable : tapez l’adresse.'},{enableHighAccuracy:true,timeout:15000})});
$('#gateClick').addEventListener('click',()=>gateOpen41('click'));
{const _ss41=setSite;setSite=function(lat,lon,fly,keep){const r=_ss41.apply(this,arguments);if(fly===true&&window.__pboot&&!S.siteOk){S.siteOk=true;gate41()}return r}}
{const _rst41=restoreState;restoreState=function(d){_rst41(d);try{const D=d&&d.draw||{};const any=Object.values(D).some(v=>Array.isArray(v)?v.length:v&&typeof v==='object'&&Object.keys(v).length);S.siteOk=!!(d&&d.set&&d.set.siteOk)||!!(d&&d.site&&any)}catch(e){}gate41()}}
{const _ser41=serialize;serialize=function(){const d=_ser41();try{d.set.siteOk=!!S.siteOk}catch(e){}return d}}
{const _np41=newProject;newProject=function(){_np41();S.siteOk=false;gate41()}}
setTimeout(gate41,0);
/* --- 2. Mes envies : aménagement végétal / aménagement fonctionnel --- */
const FONCW41=new Set(['terrasse','allee','piscine','cloture','soutenement']),SERVW41=new Set(['entretien','arrosage','diy','eau']);
{const _re41=renderEnvies;renderEnvies=function(){_re41();const q=$('#enviesBox .q-want .envo');if(!q||q.dataset.g41)return;q.dataset.g41='1';const bs=[...q.querySelectorAll('[data-eq=want]')];if(!bs.length)return;
  const G={veg:[],fonc:[],serv:[]};bs.forEach(b=>{const k=b.dataset.ev;(FONCW41.has(k)?G.fonc:SERVW41.has(k)?G.serv:G.veg).push(b)});
  const mk=(id,t,d,arr)=>{if(!arr.length)return null;const s=document.createElement('div');s.className='wg41';s.innerHTML=`<h5>${t}<small>${d}</small></h5><div class="envo wgo41"></div>`;arr.forEach(b=>s.querySelector('.wgo41').appendChild(b));return s};
  const parts=[mk('veg','Aménagement végétal','massifs, haies, arbres, potager, mare, prairie…',G.veg),mk('fonc','Aménagement fonctionnel','terrasse, allées, piscine, clôture, murs de soutènement…',G.fonc),mk('serv','Services et conseils','entretien, arrosage, eau de pluie, faire soi-même',G.serv)].filter(Boolean);
  q.replaceWith(...parts)}}
try{renderEnvies()}catch(e){}

/* --- 3. murs de soutènement jusqu’à 2 m : types, poussée des terres, stabilité, règles de l’art --- */
LISTS.push('walls41');EDIT_K.push(['walls41',0]);S.walls41=S.walls41||[];
WANTS.push(['soutenement','Un mur de soutènement','Retenir une butte, un talus ou une terrasse en hauteur (jusqu’à 2 m)','a_mur']);
{const o=ENVQ[0].o,i=o.findIndex(x=>x[0]==='piscine');o.splice(i<0?o.length:i+1,0,['soutenement','Un mur de soutènement (jusqu’à 2 m)'])}
ENVF.push({w:['soutenement'],k:'f_soutH',q:'Quelle hauteur de terre faut-il retenir ?',o:()=>[['50','Jusqu’à 0,5 m'],['100','De 0,5 à 1 m'],['150','De 1 à 1,5 m'],['200','De 1,5 à 2 m']]},
 {w:['soutenement'],k:'f_soutA',q:'Comment accède-t-on à l’endroit du mur ?',o:()=>[['main','À pied seulement (passage étroit, escalier)'],['mini','Une mini-pelle passe (passage d’au moins 1 m)'],['camion','Un camion peut s’approcher (grue, toupie à béton)']]});
SHAPE_MODES.a_mur=2;TC.a_mur='#8c6a4a';SHORT.a_mur='Mur de soutènement';HINT.a_mur='Mur de soutènement : cliquez le début du mur, puis chaque changement de direction, puis « Terminer ». Ensuite, indiquez de quel côté se trouve la terre à retenir.';DRAWTXT.a_mur='Cliquez le tracé du mur';TOOLWANT.a_mur='soutenement';
{const i=TOOLS.findIndex(t=>t[0]==='a_piscine');TOOLS.splice(i<0?TOOLS.length:i+1,0,['a_mur','Mur de soutènement (ligne)','line'])}
FONC40.a_mur='soutenement';TG38.fonc.push('a_mur');try{LINEK36.add('walls41')}catch(e){}try{KN36.walls41='Mur de soutènement'}catch(e){}
try{rebuildToolLists()}catch(e){}
/* sols : angle de frottement φ (°), poids volumique γ (kN/m³) */
const SOIL41={s:{l:'sableux',phi:32,g:18,mu:0.55},l:{l:'limoneux',phi:28,g:19,mu:0.5},a:{l:'argileux',phi:22,g:19,mu:0.4},r:{l:'remblai graveleux',phi:35,g:19,mu:0.6}};
const SURCH41={none:[0,'Rien au-dessus (pelouse, massif)'],pieton:[2.5,'Passage à pied, jardin'],terr:[5,'Terrasse, mobilier, petit abri'],car:[10,'Allée carrossable, voiture, parking']};
const ACC41={main:'À pied seulement',mini:'Mini-pelle (passage ≥ 1 m)',camion:'Camion (grue, toupie)'};
/* types : H max (m), accès mini, place derrière (× H), poids du mur (kN/m³), aspect, perméable, prix €/m² de face [particulier, pro] */
const WT41={
 Lpre:{l:'Éléments en L en béton préfabriqué',H:2,acc:'camion',back:0.6,look:'contemporain',perm:0,cost:[300,550],grav:0,
  d:'Éléments en L posés côte à côte : rapide, très solide, aspect net. Il faut un camion-grue ou une mini-pelle de levage (éléments de 300 kg à 1,5 t) et de la place derrière pour le talon.',
  f:'Semelle de propreté en béton maigre (10 à 15 cm) sur 20 cm de gravier compacté, parfaitement de niveau ; talon du L côté terre.',ch:'Aucun chaperon nécessaire ; couvertine possible pour la finition.'},
 Lcoule:{l:'Mur en L en béton armé coulé sur place',H:2,acc:'mini',back:0.6,look:'contemporain',perm:0,cost:[400,700],grav:0,
  d:'Voile en béton armé sur une semelle avec talon : pour les formes courbes ou sur mesure. Coffrage, ferraillage et béton (toupie ou bétonnière). Au-delà de 1 m, les armatures sont calculées par un bureau d’études.',
  f:'Semelle hors gel : fond de fouille à 60–80 cm, béton de propreté, semelle ferraillée de 25 cm ; voile de 20 cm minimum.',ch:'Chaperon débordant de 3 à 5 cm avec goutte d’eau (larmier), ou couvertine en pierre.'},
 poids:{l:'Mur-poids en blocs béton remplis ou maçonnés',H:1.5,acc:'mini',back:0.3,look:'mineral',perm:0,cost:[250,450],grav:22,
  d:'Le poids du mur retient la terre : blocs à bancher remplis de béton (ferraillés au-delà de 1 m) ou maçonnerie épaisse, puis parement (enduit, pierre).',
  f:'Semelle hors gel en béton (60–80 cm de profondeur), plus large que le mur de 15 cm de chaque côté.',ch:'Chaperon en béton ou en pierre, débordant, avec larmier, pour que l’eau ne coule pas sur le parement.'},
 gabion:{l:'Gabions (paniers de pierres)',H:2,acc:'main',back:0.4,look:'naturel',perm:1,cost:[200,380],grav:16.5,
  d:'Paniers en acier galvanisé remplis de pierres : drainants, souples (tolèrent de petits tassements), montables sans grosse machine. Au-delà de 1 m, les rangs sont décalés vers la terre (fruit).',
  f:'Assise de 20 cm de grave compactée, de niveau, légèrement inclinée vers la terre (6°) ; premier rang enterré de 10 à 20 cm.',ch:'Dernier rang rempli de pierres plus fines ou couvert d’une lisse en bois ou en acier.'},
 pierre:{l:'Mur en pierre sèche',H:1.5,acc:'main',back:0.5,look:'naturel',perm:1,cost:[350,700],grav:20,
  d:'Pierres posées sans mortier, avec un fruit (inclinaison) de 10 à 20 % : drainant, très durable, refuge pour la faune. Long à monter ; au-delà de 1,5 m, confiez-le à un murailler.',
  f:'Fouille jusqu’au sol ferme (20 à 40 cm), grosses pierres de fondation posées en boutisse, légèrement inclinées vers la terre.',ch:'Couronnement de grosses pierres posées de chant ou de dalles, bien calées, pour tenir le haut du mur.'},
 blocs:{l:'Blocs auto-bloquants (à emboîtement)',H:2,acc:'main',back:0.7,look:'mineral',perm:1,cost:[180,350],grav:21,
  d:'Blocs en béton qui s’emboîtent avec un recul à chaque rang. Sans armature jusqu’à environ 1 m ; au-delà, nappes de géogrilles dans le remblai (longueur ≈ 0,7 × hauteur).',
  f:'Tranchée de 60 cm de large, 15 à 20 cm de grave compactée, lit de pose de 3 cm parfaitement réglé ; premier rang enterré.',ch:'Couvertines (chaperons) collées avec une colle souple extérieure.'},
 vegetal:{l:'Bacs béton végétalisables en gradins',H:2,acc:'mini',back:0.6,look:'vegetal',perm:1,cost:[220,400],grav:18,
  d:'Éléments creux posés en gradins et remplis de terre : le mur devient un massif vertical (plantes retombantes, aromatiques).',
  f:'Comme les blocs : grave compactée, premier rang de niveau et enterré.',ch:'Le dernier gradin est planté : pas de chaperon.'},
 rondins:{l:'Rondins ou traverses en bois',H:1,acc:'main',back:0.2,look:'naturel',perm:1,cost:[120,250],grav:0,
  d:'Rondins jointifs ou madriers entre poteaux : simple et chaleureux pour les petites hauteurs. Bois de classe 4 (chêne, robinier, pin traité) ; jamais de traverses SNCF à la créosote.',
  f:'Poteaux enterrés d’au moins la même longueur que la hauteur hors sol, sur un lit de gravier pour l’écoulement de l’eau.',ch:'Lisse de recouvrement en bois, en pente pour évacuer l’eau.'},
 caisson:{l:'Mur caisson en bois (cribwall)',H:2,acc:'main',back:0.7,look:'vegetal',perm:1,cost:[180,350],grav:17,
  d:'Casiers en bois croisés, remplis de pierres et de terre, plantés au fil des rangs : génie végétal costaud, intègre bien la pente.',
  f:'Base de grave compactée, premier lit de longrines enterré, inclinaison vers la terre de 10° environ.',ch:'Rang supérieur planté (arbustes, couvre-sols).'},
 fascine:{l:'Fascines de saule vivant (génie végétal)',H:0.8,acc:'main',back:0.3,look:'vegetal',perm:1,cost:[60,150],grav:0,
  d:'Fagots de saule tressés derrière des pieux : ils prennent racine et tiennent la pente. Pour des marches de 30 à 60 cm, surtout sur sol frais. Pose en hiver, quand le saule dort.',
  f:'Pieux de 1 à 1,5 m enfoncés aux deux tiers tous les 60 à 80 cm.',ch:'Pas de chaperon : la végétation couvre la fascine.'},
 palplanche:{l:'Palplanches (acier, composite ou bois)',H:1.5,acc:'mini',back:0,look:'contemporain',perm:0,cost:[200,450],grav:0,
  d:'Planches enfoncées dans le sol, sans creuser : idéal en limite de propriété ou en berge de mare. Elles doivent être enfoncées de 1,5 à 2 fois la hauteur hors sol ; en acier, il faut une machine (vibrofonceuse).',
  f:'Pas de fondation : la fiche (partie enfoncée) tient le mur.',ch:'Profil de couronnement (lisse) vissé sur le haut.'},
 enroch:{l:'Enrochement (gros blocs de pierre)',H:2,acc:'camion',back:0.5,look:'naturel',perm:1,cost:[180,380],grav:17,
  d:'Gros blocs posés à la pelle avec une pince : très stable, naturel, planté dans les joints. Il faut un camion et une pelle de 5 t minimum.',
  f:'Premier rang de gros blocs encastré de 30 à 50 cm, sur géotextile ; fruit d’au moins 1 pour 3.',ch:'Blocs plats en partie haute, joints garnis de terre et plantés.'},
 talus:{l:'Talus planté (sans mur)',H:2,acc:'main',back:2,look:'vegetal',perm:1,cost:[60,150],grav:0,
  d:'Si la place le permet, une simple pente de 1 pour 2 (50 %) plantée de couvre-sols et d’arbustes, avec une toile anti-érosion, remplace le mur pour bien moins cher.',
  f:'Terre compactée par couches, pente régulière, toile en coco ou jute biodégradable.',ch:'Pas de chaperon : la pente est plantée.'}};
const W41DEF=()=>{const E=S.env||{};return{H:E.f_soutH?(+E.f_soutH)/100:1,type:'auto',acc:E.f_soutA||'mini',q:'pieton',wet:0,space:'ok',look:'auto',side:'L',sol:'auto'}};
function soil41(o){const k=o.sol&&o.sol!=='auto'?o.sol:(()=>{try{return cond().sol}catch(e){return'l'}})();return SOIL41[k]||SOIL41.l}
function push41(o){const s=soil41(o),H=Math.min(2,Math.max(0.2,+o.H||1)),Ka=Math.pow(Math.tan((45-s.phi/2)*Math.PI/180),2),q=SURCH41[o.q||'pieton'][0];
  const Ps=0.5*s.g*H*H*Ka,Pq=q*Ka*H,P=Ps+Pq,M=Ps*H/3+Pq*H/2,Pw=o.wet?0.5*10*H*H:0;return{H,Ka,Ps,Pq,P,M,Pw,s,q}}
/* mur-poids : largeur de base minimale pour glissement ≥ 1,5 et renversement ≥ 2 (section trapézoïdale, sommet ≥ 0,4 m) */
function grav41(t,o,pp){const T=WT41[t];if(!T.grav)return null;const H=pp.H,P=pp.P+pp.Pw,M=pp.M+pp.Pw*H/3,mu=pp.s.mu;let best=null;
  for(let B=0.4;B<=1.6*H+0.6;B+=0.05){const b=Math.max(0.4,Math.min(B,t==='gabion'?B-(H>1?0.5:0):B*0.45));const A=(B+b)/2*H,W=T.grav*A;const xc=(b*b+b*B+B*B)/(3*(B+b))+0;const Mr=W*(B-xc);
    const Fg=mu*W/P,Fr=Mr/Math.max(0.01,M);if(Fg>=1.5&&Fr>=2){best={B,b,W,Fg,Fr,A};break}}
  return best}
function rank41(o){const pp=push41(o),H=pp.H,acc=['main','mini','camion'].indexOf(o.acc||'mini');const out=[];
  Object.entries(WT41).forEach(([k,T])=>{const why=[],warn=[];let sc=50;if(H>T.H+1e-9)return;const need=['main','mini','camion'].indexOf(T.acc);if(need>acc){if(k==='palplanche'&&H<=1){warn.push('en composite ou en bois, posées à la masse')}else return}
    if(o.space==='peu'&&T.back>0.5)return;if(o.space==='peu'&&k==='talus')return;if(k==='talus'&&o.space!=='large')return;
    if(o.wet&&T.perm){sc+=12;why.push('drainant : l’eau passe à travers')}if(o.wet&&!T.perm)warn.push('drainage très soigné obligatoire (sol humide)');
    if(o.look&&o.look!=='auto'){if(T.look===o.look){sc+=15;why.push('correspond à l’aspect souhaité')}else sc-=5}
    if(H<=0.6&&['rondins','fascine','pierre','blocs','gabion'].includes(k)){sc+=10;why.push('simple pour une petite hauteur')}
    if(H>1.2&&['Lpre','Lcoule','gabion','enroch','blocs','caisson'].includes(k)){sc+=10;why.push('adapté aux grandes hauteurs')}
    if(H>1.2&&['rondins','fascine'].includes(k))return;
    if(o.q==='car'&&['rondins','fascine','vegetal','talus','caisson'].includes(k))return;if(o.q==='car'&&['Lpre','Lcoule'].includes(k)){sc+=10;why.push('supporte la charge d’un véhicule')}
    if(acc===0&&['gabion','pierre','blocs','caisson','rondins','fascine'].includes(k)){sc+=8;why.push('faisable sans engin')}
    sc-=T.cost[0]/40;if(H>0.85*T.H){sc-=15;warn.push('à la limite de sa hauteur possible')}if(o.space==='peu'&&['palplanche','poids','gabion'].includes(k)){sc+=10;why.push('peu de place nécessaire derrière')}
    out.push({k,T,sc,why,warn})});
  out.sort((a,b)=>b.sc-a.sc);return{pp,list:out}}
function dims41(t,o,pp){const H=pp.H,T=WT41[t],g=grav41(t,o,pp);let B=null,b=null,fd=0.3,note=[];
  if(t==='Lpre'||t==='Lcoule'){B=Math.max(0.5,Math.round((0.55*H+0.1)*20)/20);b=0.2;fd=t==='Lcoule'?0.7:0.35;note.push(`semelle de ${nf(B,2)} m de large, voile de 20 cm`)}
  else if(g){B=Math.round(g.B*20)/20;b=Math.round(g.b*20)/20;fd=t==='poids'?0.7:t==='pierre'||t==='enroch'?0.35:0.25;note.push(`base de ${nf(B,2)} m, sommet de ${nf(b,2)} m`,`stabilité : glissement × ${nf(g.Fg,1)}, renversement × ${nf(g.Fr,1)}`)}
  else if(t==='palplanche'){const D=Math.max(1.5*H,0.8);note.push(`fiche (partie enfoncée) d’au moins ${nf(D,1)} m : palplanches de ${nf(H+D,1)} m`);B=0.05;b=0.05;fd=D}
  else if(t==='rondins'){note.push(`poteaux enterrés d’au moins ${nf(Math.max(0.6,H),1)} m`);B=0.15;b=0.15;fd=Math.max(0.6,H)}
  else if(t==='fascine'){const n=Math.ceil(H/0.5);note.push(`${n} rang${n>1?'s':''} de fascines de 50 cm maximum, en gradins`);B=0.3;b=0.3;fd=0.6}
  else if(t==='talus'){B=2*H;b=0;note.push(`pente de 1 pour 2 : ${nf(2*H,1)} m d’emprise horizontale`)}
  if(t==='blocs'&&H>1)note.push(`géogrilles tous les 2 à 3 rangs, longueur ${nf(Math.max(0.7*H,1),1)} m dans le remblai`);
  if(t==='gabion'&&H>1)note.push('rangs décalés de 20 à 50 cm vers la terre');return{B,b,fd,note}}
function qty41(t,o,pp,L){const H=pp.H,D=dims41(t,o,pp),A=L*H,q=[];const gr=L*0.3*H,geo=L*(H+0.6)*1.1;
  if(t==='Lpre'){q.push(['Éléments en L',`${Math.ceil(L/1)} (1 m de large, ${nf(H,2)} m de haut)`],['Béton maigre',`${nf(L*D.B*0.12,1)} m³`])}
  if(t==='Lcoule'){const v=L*(0.2*H+D.B*0.25);q.push(['Béton (C25/30)',`${nf(v,1)} m³`],['Acier (ordre de grandeur)',`${Math.round(v*80)} kg`],['Coffrage',`${nf(2*A,0)} m²`])}
  if(t==='poids'){q.push(['Blocs à bancher (20 cm)',`${Math.ceil(A*10*Math.max(1,(D.B+D.b)/2/0.2))}`],['Béton de remplissage et semelle',`${nf(L*((D.B+D.b)/2*H*0.6+(D.B+0.3)*0.3),1)} m³`])}
  if(t==='gabion'){const v=L*(D.B+D.b)/2*H;q.push(['Gabions (paniers 1 × 1 × 0,5 m ou équivalent)',`${Math.ceil(v/0.5)}`],['Pierres de remplissage (calibre 80/150)',`${nf(v*1.65,1)} t`])}
  if(t==='pierre'){const v=L*(D.B+D.b)/2*H;q.push(['Pierres (dont garnissage)',`${nf(v*1.9,1)} t`])}
  if(t==='blocs'||t==='vegetal'){q.push([t==='blocs'?'Blocs':'Bacs végétalisables',`${Math.ceil(A*(t==='blocs'?10:5))}`]);if(t==='blocs'&&H>1)q.push(['Géogrilles',`${nf(L*Math.max(0.7*H,1)*Math.floor(H/0.45),0)} m²`])}
  if(t==='rondins'){q.push(['Rondins jointifs Ø 12–15 cm',`${Math.ceil(L/0.14)} de ${nf(H+Math.max(0.6,H),1)} m`])}
  if(t==='caisson'){q.push(['Longrines et traverses en bois',`${nf(L*H*6,0)} m`],['Remplissage pierres et terre',`${nf(L*0.7*H*H*0.9,1)} m³`])}
  if(t==='fascine'){const n=Math.ceil(H/0.5);q.push(['Pieux (1,2 à 1,5 m)',`${(Math.ceil(L/0.7)+1)*n}`],['Fagots de saule vivant',`${nf(L*n,0)} m`])}
  if(t==='palplanche'){q.push(['Palplanches (50 cm de large)',`${Math.ceil(L/0.5)} de ${nf(H+Math.max(1.5*H,0.8),1)} m`])}
  if(t==='enroch'){const v=L*(D.B+D.b)/2*H;q.push(['Blocs de pierre (300 à 1 500 kg)',`${nf(v*1.7,1)} t`])}
  if(t==='talus'){q.push(['Toile anti-érosion (coco ou jute)',`${nf(L*Math.hypot(H,2*H)*1.1,0)} m²`],['Plantes couvre-sol et arbustes',`${Math.ceil(L*Math.hypot(H,2*H)*4)}`])}
  if(!['talus','fascine','palplanche'].includes(t))q.push(['Gravier drainant 20/40 derrière le mur',`${nf(gr,1)} m³`],['Géotextile',`${nf(geo,0)} m²`],['Drain agricole Ø 100 perforé',`${Math.ceil(L+2)} m`]);
  const c=WT41[t].cost,cost=[Math.round(c[0]*A/10)*10,Math.round(c[1]*A/10)*10];return{q,cost,A}}
function svg41(t,o,pp){const W=420,Hp=260,sc=Math.min(80,150/pp.H),gx=150,gy=200,H=pp.H*sc,D=dims41(t,o,pp),B=(D.B||0.3)*sc,b=(D.b||0.3)*sc,fd=Math.min(1.2,D.fd||0.3)*sc;let wall='';
  const back=gx;/* face du mur côté bas à gauche, terre à droite */
  if(t==='Lpre'||t==='Lcoule')wall=`<path d="M${gx} ${gy-H} h${0.2*sc} v${H+fd-0.25*sc} h${B-0.2*sc} v${0.25*sc} h${-B-0.15*sc} v${-0.25*sc} h${0.15*sc} Z" fill="#B9BCBF" stroke="#6F7C84"/>`;
  else if(t==='talus')wall=`<path d="M${gx} ${gy} L${gx+2*H} ${gy-H}" stroke="#6FA35B" stroke-width="5"/>`;
  else if(t==='palplanche'||t==='rondins')wall=`<rect x="${gx}" y="${gy-H}" width="${Math.max(5,0.08*sc)}" height="${H+fd}" fill="${t==='rondins'?'#8C5A3C':'#6F7C84'}"/>`;
  else if(t==='fascine'){const n=Math.ceil(pp.H/0.5);for(let i=0;i<n;i++){const y=gy-(i+1)*H/n,x=gx+i*0.35*sc;wall+=`<rect x="${x}" y="${y}" width="${0.3*sc}" height="${H/n}" rx="6" fill="#9A7B4F"/><path d="M${x+4} ${y-6} v${H/n+0.6*sc}" stroke="#6E4A33" stroke-width="3"/>`}}
  else if(t==='gabion'){const n=Math.ceil(pp.H/0.5);for(let i=0;i<n;i++){const w=B-(B-b)*i/Math.max(1,n-1),y=gy-(i+1)*H/n;wall+=`<rect x="${gx+(B-w)}" y="${y}" width="${w}" height="${H/n}" fill="#C9C2B4" stroke="#6F7C84"/>`}}
  else wall=`<path d="M${gx} ${gy} L${gx+(B-b)} ${gy-H} h${b} L${gx+B} ${gy+fd*0.4} h${-B} Z" fill="${t==='pierre'||t==='enroch'?'#C9B79A':'#C2C4C6'}" stroke="#7d6a52"/>`;
  const dx41=(t==='Lpre'||t==='Lcoule')?gx+0.2*sc+2:gx+Math.max(B,b)+2;const dr=['talus','fascine','palplanche'].includes(t)?'':`<path d="M${dx41} ${gy-H+6} h${0.3*sc} V${gy-2} h${-0.3*sc}Z" fill="url(#gr41)"/><circle cx="${dx41+0.16*sc}" cy="${gy-8}" r="6" fill="#fff" stroke="#3F6B8A" stroke-width="2"/>`;
  const Pmax=pp.P,arrow=`<g stroke="#B3402A" fill="#B3402A"><path d="M${W-40} ${gy-H} L${W-40} ${gy} L${W-40-Math.min(70,20+Pmax*3)} ${gy}Z" fill="rgba(179,64,42,.15)"/>${[0.33,0.66,0.95].map(f=>`<path d="M${W-40} ${gy-H+f*H} h${-Math.min(70,20+Pmax*3)*f+6}" stroke-width="2"/><path d="M${W-40-Math.min(70,20+Pmax*3)*f+6} ${gy-H+f*H-4} l-6 4 l6 4Z" stroke="none"/>`).join('')}</g><text x="${W-40}" y="${gy-H-8}" text-anchor="end" font-size="12" fill="#B3402A">poussée ≈ ${nf(pp.P+pp.Pw,1)} kN par mètre</text>`;
  return `<svg class="s41svg" viewBox="0 0 ${W} ${Hp}" role="img" aria-label="Coupe du mur de soutènement"><defs><pattern id="gr41" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2" fill="#B8B2A3"/><circle cx="7" cy="7" r="1.6" fill="#A39C8C"/></pattern></defs>
   <rect x="0" y="${gy}" width="${W}" height="${Hp-gy}" fill="#B6905F"/><path d="M${gx} ${gy-H} H${W}" stroke="#6FA35B" stroke-width="5"/><rect x="${gx}" y="${gy-H}" width="${W-gx}" height="${H}" fill="#C9A274"/><path d="M0 ${gy} H${gx}" stroke="#6FA35B" stroke-width="5"/>
   ${dr}${wall}${arrow}<g font-size="12" fill="#1F2A22"><path d="M${gx-18} ${gy} V${gy-H}" stroke="#1F2A22"/><path d="M${gx-24} ${gy} h12 M${gx-24} ${gy-H} h12" stroke="#1F2A22"/><text x="${gx-28}" y="${gy-H/2+4}" text-anchor="end">${nf(pp.H,2)} m</text>
   ${D.B&&!['talus','palplanche','rondins','fascine'].includes(t)?`<text x="${gx+B/2}" y="${gy+fd+16>Hp-4?Hp-6:gy+fd+16}" text-anchor="middle">base ${nf(D.B,2)} m</text>`:''}<text x="${W-46}" y="${gy-H+H/2}" text-anchor="end" font-size="11" fill="#5A3A2A">terre retenue</text></g></svg>`}
const RULES41=[['Drainer, toujours','L’eau est l’ennemie n° 1 d’un mur : 30 cm de gravier 20/40 sur toute la hauteur derrière le mur, séparé de la terre par un géotextile, et un drain perforé Ø 100 au pied, en pente de 1 % vers un exutoire (noue, citerne, puits perdu). Un mur plein reçoit en plus des barbacanes (trous d’évacuation) tous les 2 à 3 m.'],
 ['Une assise solide','On ne pose jamais un mur sur de la terre végétale : fouille jusqu’au sol ferme, grave compactée par couches, fondation hors gel (60 à 80 cm) pour les murs rigides en béton ou maçonnés.'],
 ['Un fruit vers la terre','Les murs-poids (pierre sèche, gabions, blocs, enrochement) s’inclinent légèrement vers la terre : 10 à 20 % pour la pierre sèche, 6° pour les gabions.'],
 ['Remblayer par couches','Le remblai derrière le mur est compacté par couches de 20 à 30 cm, à la plaque vibrante légère près du mur (jamais au rouleau lourd contre le mur).'],
 ['Protéger le haut','Un chaperon débordant avec larmier (ou un couronnement de pierres) empêche l’eau de s’infiltrer dans le mur et de salir le parement.'],
 ['Penser aux charges','Une terrasse, un abri ou une voiture près du haut du mur ajoutent de la poussée : gardez au moins la hauteur du mur de distance, ou dimensionnez en conséquence.'],
 ['Sécurité et règles','Au-delà de 1 m de dénivelé, prévoyez une protection contre les chutes (garde-corps, haie). Faites valider par un bureau d’études tout mur de plus de 1,2 m, ou tout mur qui porte une charge (voiture, construction). Un mur de soutènement ou une modification du relief peut demander un permis : renseignez-vous à la commune. En limite de propriété, l’eau du drain doit rester chez vous.']];
function wallName41(w,i){return `Mur de soutènement ${i+1}`}
function card41(w,i){const o=w.opts,R=rank41(o),pp=R.pp,best=R.list[0],t=o.type!=='auto'&&WT41[o.type]?o.type:(best?best.k:'gabion'),T=WT41[t],L=lenLL(w.pts),Dm=dims41(t,o,pp),Q=qty41(t,o,pp,L),diy=['gabion','pierre','blocs','rondins','fascine','caisson','talus','vegetal'].includes(t);
  const sel=(f,opts,cur)=>`<select data-w41="${w.id}" data-f="${f}">${opts.map(([v,l])=>`<option value="${v}"${String(cur)===String(v)?' selected':''}>${esc(l)}</option>`).join('')}</select>`;
  return `<div class="card s41" data-wid="${w.id}"><h4>${esc(wallName41(w,i))} · ${nf(L,1)} m de long</h4>
   <div class="s41g"><label>Hauteur de terre à retenir ${sel('H',[0.3,0.5,0.75,1,1.25,1.5,1.75,2].map(h=>[h,nf(h,2)+' m']),o.H)}</label>
    <label>Accès au chantier ${sel('acc',Object.entries(ACC41),o.acc)}</label>
    <label>Au-dessus du mur ${sel('q',Object.entries(SURCH41).map(([k,v])=>[k,v[1]]),o.q)}</label>
    <label>Sol ${sel('sol',[['auto',`Auto (${soil41({sol:'auto'}).l})`],...Object.entries(SOIL41).map(([k,v])=>[k,v.l[0].toUpperCase()+v.l.slice(1)])],o.sol||'auto')}</label>
    <label>Place derrière le mur ${sel('space',[['ok','Normale (on peut creuser)'],['peu','Très peu (limite, bâtiment)'],['large','Beaucoup (un talus est possible)']],o.space)}</label>
    <label>Aspect souhaité ${sel('look',[['auto','Peu importe'],['naturel','Naturel (pierre, bois)'],['mineral','Minéral'],['contemporain','Contemporain (béton, acier)'],['vegetal','Végétalisé']],o.look)}</label>
    <label class="chk"><input type="checkbox" data-w41="${w.id}" data-f="wet"${o.wet?' checked':''}> Sol souvent humide ou source</label>
    <label>Côté de la terre ${sel('side',[['L','À gauche du tracé'],['R','À droite du tracé']],o.side||'L')}</label></div>
   <p class="s41p"><b>Poussée des terres</b> (méthode de Rankine) : sol ${pp.s.l}, φ = ${pp.s.phi}°, γ = ${pp.s.g} kN/m³, coefficient de poussée Ka = ${nf(pp.Ka,2)} ; poussée de la terre ${nf(pp.Ps,1)} kN/m${pp.q?` + charge ${nf(pp.Pq,1)} kN/m`:''} = <b>${nf(pp.P,1)} kN par mètre de mur</b>, appliquée vers le tiers inférieur.${o.wet?` Si l’eau ne s’évacue pas, elle ajoute ${nf(pp.Pw,1)} kN/m : le drainage est vital.`:''}</p>
   <h5>Nos propositions pour ${nf(pp.H,2)} m de haut, accès « ${esc(ACC41[o.acc]||'')} »</h5>
   <ol class="s41r">${R.list.slice(0,4).map((x,j)=>`<li class="${x.k===t?'on':''}"><button type="button" data-w41="${w.id}" data-pick41="${x.k}" aria-pressed="${x.k===t}"><b>${esc(x.T.l)}</b><small>${esc([...x.why,...x.warn].join(' · ')||x.T.d.split(/[:.] /)[0])}</small><span>${x.T.cost[0]}–${x.T.cost[1]} €/m²</span></button></li>`).join('')}</ol>${R.list.length?'':'<p class="koo">Aucune solution ne convient avec ces contraintes : élargissez l’accès ou faites appel à un bureau d’études.</p>'}
   <div class="s41d"><div>${svg41(t,o,pp)}</div><div><h5>${esc(T.l)}</h5><p class="small">${esc(T.d)}</p><ul class="small"><li><b>Dimensions</b> : ${esc(Dm.note.join(' ; ')||'selon le fabricant')}</li><li><b>Assise</b> : ${esc(T.f)}</li><li><b>Haut du mur</b> : ${esc(T.ch)}</li>${['talus','fascine','palplanche'].includes(t)?'':'<li><b>Drainage</b> : gravier 20/40 sur 30 cm, géotextile, drain Ø 100 au pied vers un exutoire.</li>'}</ul></div></div>
   <h5>Quantités pour ${nf(L,1)} m (${nf(Q.A,1)} m² de face)</h5><ul class="small s41q">${Q.q.map(([a,b])=>`<li>${esc(a)} : <b>${esc(b)}</b></li>`).join('')}</ul>
   <p class="small">Budget indicatif posé par un professionnel : <b>${Q.cost[0].toLocaleString('fr-BE')} – ${Q.cost[1].toLocaleString('fr-BE')} €</b>${diy?` ; en le faisant vous-même, comptez environ 40 à 50 % de ce montant (fournitures et location)`:''}. Ordre de grandeur 2026, à confirmer par devis.</p>
   ${pp.H>1.2||o.q==='car'?'<p class="koo">Hauteur ou charge importante : faites valider le dimensionnement par un bureau d’études avant les travaux.</p>':''}${pp.H>1?'<p class="small">Plus de 1 m de dénivelé : prévoyez un garde-corps ou une haie en haut du mur.</p>':''}</div>`}
function sout41Html(){const W=S.walls41||[];if(!W.length&&!S.want.has('soutenement'))return'';
  return `<div class="card s41w" id="sout41"><h4>Murs de soutènement</h4><p class="small">Jusqu’à 2 m de hauteur. Dessinez le mur sur la carte (outil « Mur de soutènement »), indiquez la hauteur et l’accès : le site calcule la poussée des terres et propose le type de mur adapté, avec les règles de réalisation.</p>
   ${W.length?W.map(card41).join(''):`<button type="button" class="pri" data-w41draw="1">Dessiner un mur sur la carte</button>`}
   <details class="s41rules"><summary>Les règles de l’art d’un mur de soutènement</summary><ul>${RULES41.map(([t,d])=>`<li><b>${t}</b> : ${d}</li>`).join('')}</ul></details></div>`}
{const _rf41=renderFonc;renderFonc=function(){_rf41();const b=$('#foncBox');if(!b)return;const o=b.querySelector('#sout41');if(o)o.remove();const h=sout41Html();if(h)b.insertAdjacentHTML('beforeend',h)}}
$('#foncBox').addEventListener('change',e=>{const el=e.target.closest('[data-w41]');if(!el||el.dataset.pick41)return;const w=(S.walls41||[]).find(x=>String(x.id)===el.dataset.w41);if(!w)return;const f=el.dataset.f;
  w.opts[f]=el.type==='checkbox'?(el.checked?1:0):(f==='H'?+el.value:el.value);if(f!=='type')w.opts.type=w.opts.type||'auto';itemsChanged(false);renderFonc();saveNow(true)});
$('#foncBox').addEventListener('click',e=>{const p=e.target.closest('[data-pick41]');if(p){const w=(S.walls41||[]).find(x=>String(x.id)===p.dataset.w41);if(w){w.opts.type=p.dataset.pick41;renderFonc();saveNow(true)}return}
  if(e.target.closest('[data-w41draw]')){try{wizGo&&WZ.on&&wizGo(1)}catch(err){}setTimeout(()=>{try{setPhase('create')}catch(err){}setMode('a_mur')},120)}});
{const _fs41=finishShape;finishShape=function(){if(S.mode!=='a_mur')return _fs41();if(S.drawPts.length<2){$('#maphint').textContent='Il faut au moins 2 points.';return}pushUndo();
  const id=++itemId,w={id,pts:S.drawPts.slice(),opts:W41DEF()};S.walls41.push(w);S.drawPts=[];S.drawFlags=[];try{rubber.clearLayers()}catch(e){}setMode('site');itemsChanged(false);renderFonc();
  toast(`Mur de soutènement ajouté : ${nf(lenLL(w.pts),1)} m. Hauteur, accès et type de mur dans l’onglet « Terrasse, allées, piscine ».`);try{wizApply()}catch(e){}}}
{const _di41=drawItems;drawItems=function(){_di41();(S.walls41||[]).forEach((w,i)=>{try{const l=hook(L.polyline(w.pts,{color:'#6E4A33',weight:6,opacity:.95}),'walls41',w.id);l.addTo(itemsLayer);
  const mp=mPer(w.pts[0][0]),sd=(w.opts.side||'L')==='L'?1:-1;for(let j=0;j<w.pts.length-1;j++){const a=w.pts[j],b=w.pts[j+1],dx=(b[1]-a[1])*mp,dy=(b[0]-a[0])*111320,Lg=Math.hypot(dx,dy)||1,nx=-dy/Lg*sd,ny=dx/Lg*sd;const n=Math.max(1,Math.floor(Lg/1.2));
   for(let k=0;k<=n;k++){const f=k/n,p=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];L.polyline([p,[p[0]+ny*0.6/111320,p[1]+nx*0.6/mp]],{color:'#6E4A33',weight:2,interactive:false}).addTo(itemsLayer)}}}catch(e){}})}}
{const _ril41=renderItemsList;renderItemsList=function(){_ril41();const u=document.querySelector('#itemsList [data-ul40="fonc"]');if(!u)return;(S.walls41||[]).forEach((w,i)=>{u.insertAdjacentHTML('beforeend',`<li><span class="sw line" style="background:#6E4A33"></span><span class="itlink" data-k="walls41" data-i="${w.id}" role="button" tabindex="0">${esc(wallName41(w,i))} · ${nf(lenLL(w.pts),1)} m · ${nf(w.opts.H,2)} m de haut</span><button type="button" data-del="walls41" data-id="${w.id}">Supprimer</button></li>`)});
  const c=u.closest('.ilc40');if(c&&(S.walls41||[]).length){const e=c.querySelector('.ile40');if(e)e.remove();const s=c.querySelector('h5 span');if(s)s.textContent=u.querySelectorAll('.itlink').length}}}
{const _oe41=openEditor;openEditor=function(k,id){if(k!=='walls41')return _oe41.apply(this,arguments);try{if(WZ.on&&WZ.step!==4)wizGo(4)}catch(e){}setTimeout(()=>{try{applyTabs([...new Set([...curTabs(),'fonct'])])}catch(e){}renderFonc();const c=document.querySelector(`#sout41 [data-wid="${id}"]`);if(c){c.scrollIntoView({behavior:'smooth',block:'start'});c.classList.add('flash41');setTimeout(()=>c.classList.remove('flash41'),1600)}},150)}}
{const _ss41b=stepSecs;stepSecs=function(n){const s=_ss41b(n);if(n===4&&((S.walls41||[]).length||S.want.has('soutenement'))&&!s.includes('fonct')){const i=s.indexOf('machines');i>=0?s.splice(i,0,'fonct'):s.push('fonct')}return s}}
try{WST40.soutenement=[()=>(S.walls41||[]).length?`${S.walls41.length} mur(s), ${nf(S.walls41.reduce((a,w)=>a+lenLL(w.pts),0),1)} m`:'','a_mur','fonct']}catch(e){}
{const _bl41=budgetLines;budgetLines=function(){const L_=_bl41();const W=S.walls41||[];if(!W.length)return L_;let lo=0,hi=0,dl=0,dh=0,A=0;
  W.forEach(w=>{const o=w.opts,R=rank41(o),t=o.type!=='auto'&&WT41[o.type]?o.type:(R.list[0]?R.list[0].k:'gabion'),Q=qty41(t,o,R.pp,lenLL(w.pts));lo+=Q.cost[0];hi+=Q.cost[1];A+=Q.A;const diy=['gabion','pierre','blocs','rondins','fascine','caisson','talus','vegetal'].includes(t);dl+=diy?Q.cost[0]*0.45:Q.cost[0];dh+=diy?Q.cost[1]*0.5:Q.cost[1]});
  const h=A*3;L_.push({k:'sout41',t:'Murs de soutènement',sup:[0,0],vat:21,qtxt:`${W.length} mur(s), ${nf(A,1)} m² de face`,rent:[0,0],hDiy:h,hPro:h/1.8,fix:{diy:[dl,dh],pro:[lo,hi],lab:[lo*0.5,hi*0.5]}});return L_}}

/* --- 4. propositions végétales qui accompagnent le fonctionnel (terrasse, piscine, allée, mur) --- */
function edges41(P){const out=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];out.push([a,b])}return out}
function strip41(a,b,P,gap,dep){const mp=mPer(a[0]),dx=(b[1]-a[1])*mp,dy=(b[0]-a[0])*111320,Lg=Math.hypot(dx,dy)||1;let nx=-dy/Lg,ny=dx/Lg;const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];
  if(P&&P.length>2&&inPolyLL([m[0]+ny*0.2/111320,m[1]+nx*0.2/mp],P)){nx=-nx;ny=-ny}const o=(p,d)=>[p[0]+ny*d/111320,p[1]+nx*d/mp];const cut=Math.min(0.15,0.05*Lg);
  const a2=[a[0]+(b[0]-a[0])*cut,a[1]+(b[1]-a[1])*cut],b2=[b[0]+(a[0]-b[0])*cut,b[1]+(a[1]-b[1])*cut];return{pts:[o(a2,gap),o(b2,gap),o(b2,gap+dep),o(a2,gap+dep)],len:Lg*(1-2*cut),n:[nx,ny]}}
function nearBld41(p){return S.shapes.some(s=>s.kind==='obsPoly'&&s.nat!=='arbu'&&s.nat!=='viv'&&distPtPoly(p,s.pts)<1.2)}
{const _pl41=proposeLayout;proposeLayout=function(){const R=_pl41();try{if(!R||!R.props)return R;const prevDrop=R.drop40||[];const W=S.want,wanted=k=>W.has(k);
  const F=[...(S.amen||[]).map(a=>({kind:a.kind,pts:a.pts})),...R.props.filter(p=>/^a_(terrasse|piscine|allee)$/.test(p.k)).map(p=>({kind:p.k.slice(2),pts:p.pts,prop:1})),...(S.walls41||[]).map(w=>({kind:'mur',pts:w.pts,side:w.opts.side}))];
  if(!F.length)return R;const add=[];const hasBed=!!S.bed||R.props.some(p=>p.k==='bed');
  const order=['terrasse','piscine','mur','allee'];F.sort((a,b)=>order.indexOf(a.kind)-order.indexOf(b.kind));
  /* un massif qui accompagne l’aménagement le plus vécu (terrasse d’abord) */
  if(!S.bed){for(const f of F){let best=null;
    if(f.kind==='mur'){const a=f.pts[0],b=f.pts[f.pts.length-1];const s=strip41(a,b,null,0.3,1);if((f.side||'L')==='R'){s.pts=strip41(b,a,null,0.3,1).pts}best={s,why:'en haut du mur : plantes retombantes qui adoucissent le mur et retiennent la terre'}}
    else{const E=edges41(f.pts).map(([a,b])=>({a,b,m:[(a[0]+b[0])/2,(a[1]+b[1])/2]})).filter(e=>!nearBld41(e.m));const gap=f.kind==='piscine'?1.2:f.kind==='allee'?0:0.1,dep=f.kind==='allee'?0.8:f.kind==='piscine'?1.2:1.5;
     E.forEach(e=>{const s=strip41(e.a,e.b,f.pts,gap,dep);if(s.len>=2&&(!best||s.len>best.s.len))best={s,why:f.kind==='terrasse'?'il habille la terrasse et crée un seuil entre l’espace de vie et le jardin':f.kind==='piscine'?'à 1,2 m du bassin (plage libre) : graminées et vivaces qui perdent peu de feuilles, sans épines ni baies':'bordure qui guide le pas le long de l’allée'}})}
    if(best){const P=best.s.pts,lab=f.kind==='terrasse'?'Massif le long de la terrasse':f.kind==='piscine'?'Massif près de la piscine':f.kind==='mur'?'Massif en haut du mur de soutènement':'Massif en bordure d’allée';
      const i=R.props.findIndex(p=>p.k==='bed');const pr={k:'bed',w:'massif',lab:lab+(wanted('massif')?'':' (suggestion)'),pts:P,why:`${nf(areaLL(P))} m² ; ${best.why}`,off:!wanted('massif'),link41:f.kind};if(i>=0)R.props.splice(i,1,pr);else add.push(pr);break}}}
  /* piscine : haie brise-vue du côté opposé à la maison */
  F.filter(f=>f.kind==='piscine').forEach(f=>{const E=edges41(f.pts).map(([a,b])=>({a,b,m:[(a[0]+b[0])/2,(a[1]+b[1])/2]}));let far=null,fd=-1;const hs=S.shapes.filter(s=>s.kind==='obsPoly'&&s.nat==='bat');
    E.forEach(e=>{const d=hs.length?Math.min(...hs.map(h=>distPtPoly(e.m,h.pts))):0;const l=llDist(e.a,e.b);if(l>=2&&d>fd){fd=d;far=e}});if(!far)return;const s=strip41(far.a,far.b,f.pts,2.2,0);
    add.push({k:'hedge',w:'haie',lab:'Haie brise-vue derrière la piscine'+(wanted('haie')?'':' (suggestion)'),pts:[s.pts[0],s.pts[1]],why:'persistante et taillée, à 2 m du bord : intimité et abri du vent, sans feuilles dans l’eau',off:!wanted('haie')})});
  /* terrasse : un arbre d’ombrage au sud-ouest, pour l’après-midi */
  if(!S.trees.length&&!R.props.some(p=>p.k==='tree')){const t=F.find(f=>f.kind==='terrasse');if(t){const c=cen(t.pts),mp=mPer(c[0]);let r=0;t.pts.forEach(p=>{r=Math.max(r,llDist(c,p))});const d=r+3.5,p=[c[0]-0.7*d/111320,c[1]-0.7*d/mp];
    add.push({k:'tree',w:'arbre',lab:'Arbre d’ombrage pour la terrasse'+(wanted('arbre')?'':' (suggestion)'),pts:[p],why:'au sud-ouest, il ombrage la terrasse l’après-midi en été ; caduc, il laisse passer le soleil en hiver',off:!wanted('arbre')})}}
  if(add.length){R.props.push(...add);check40(R);R.drop40=prevDrop.concat(R.drop40||[])}}catch(e){console.warn(e)}return R}}
{const _rp41=renderProps;renderProps=function(){_rp41();const box=$('#propBox');if(!box||!PROP19||box.hidden)return;if(PROP19.props.some(p=>/\(suggestion\)/.test(p.lab))&&!box.querySelector('.prop41'))box.insertAdjacentHTML('beforeend','<p class="small prop41">Les « suggestions » accompagnent votre terrasse, votre piscine ou vos allées mais ne font pas partie de vos envies : cochez-les si elles vous plaisent.</p>')}}

/* --- 5. principes de l’architecture du paysage : bibliothèque et regard du paysagiste sur le projet --- */
const PAY41=[
 ['Composition','Unité','Un jardin réussi se lit comme un tout : peu de matériaux (2 ou 3), une palette de couleurs, des formes qui se répondent.'],
 ['Composition','Rythme et répétition','Répéter 3 à 5 plantes clés en groupes impairs (3, 5, 7) crée un rythme et évite l’effet « catalogue ».'],
 ['Composition','Équilibre','Équilibrer les masses de part et d’autre d’un axe, en symétrie (formel) ou en asymétrie (naturel).'],
 ['Composition','Proportion et échelle','Les éléments sont à l’échelle de la maison et des personnes : terrasse de 2,5 m² par personne, massif aussi profond que la hauteur de ses plus grandes plantes, arbre en rapport avec la façade.'],
 ['Composition','Contraste','Opposer les textures (feuillage fin / large), les formes (boules / verticales) et les valeurs (clair / sombre) pour animer sans surcharger.'],
 ['Composition','Hiérarchie et point focal','Un point d’appel (arbre isolé, bassin, sculpture, banc) attire le regard et structure la vue depuis la maison.'],
 ['Composition','Simplicité','Moins mais mieux : des grandes masses simples plutôt que de nombreux petits éléments.'],
 ['Espace','Pleins et vides','Alterner masses plantées (pleins) et espaces ouverts (vides : pelouse, prairie, terrasse) ; viser environ un tiers à la moitié de surfaces plantées.'],
 ['Espace','Ouverture et fermeture','Fermer les vues indésirables (vis-à-vis), cadrer les belles vues, garder des respirations.'],
 ['Espace','Seuils et transitions','Marquer le passage entre espaces : un massif autour de la terrasse, une arche, un changement de sol.'],
 ['Espace','Axes et perspectives','Prolonger les axes de la maison (portes, fenêtres) dans le jardin ; placer un point focal au bout d’un axe.'],
 ['Espace','Emprunt de paysage','Intégrer la vue lointaine (arbres voisins, campagne) en laissant des ouvertures dans les haies.'],
 ['Usages','Zonage','Organiser par usages : accueil, vie (terrasse), jeux, potager, service (compost, abri), espaces sauvages en fond de jardin.'],
 ['Usages','Circulations','Allées de 0,9 m pour une personne, 1,2 m pour deux, 1,5 m pour un fauteuil ; relier la maison aux lieux utilisés souvent.'],
 ['Usages','Ergonomie','Marches confortables : 2 hauteurs + 1 giron ≈ 63 cm (formule de Blondel) ; pentes d’allée inférieures à 5 % si possible.'],
 ['Usages','Intimité et confort','Abriter la terrasse du vent et des regards, garder du soleil et de l’ombre selon l’heure.'],
 ['Vivant','La bonne plante au bon endroit','Choisir selon le sol, l’exposition et le climat plutôt que corriger le lieu : moins d’entretien, moins d’eau.'],
 ['Vivant','Strates','Arbres, arbustes, vivaces et couvre-sols superposés : plus de vie, sol couvert, effet naturel.'],
 ['Vivant','Quatre saisons','Floraisons étalées, feuillages d’automne, écorces, graminées et persistants pour l’hiver.'],
 ['Vivant','Biodiversité','Plantes indigènes et mellifères, haie champêtre, point d’eau, tas de bois : le jardin devient un refuge.'],
 ['Vivant','L’eau à la parcelle','Infiltrer et garder l’eau de pluie sur place : noue, jardin de pluie, citerne, revêtements perméables.'],
 ['Vivant','Sol vivant','Ne pas laisser le sol nu : paillage, couvre-sols, compost ; éviter de tasser et de retourner.'],
 ['Contexte','Esprit du lieu','Partir de ce qui existe : relief, arbres, murs anciens, architecture de la maison, matériaux de la région.'],
 ['Contexte','Durabilité','Matériaux locaux et durables, entretien prévu dès la conception, croissance des plantes anticipée (taille adulte).']];
function look41(){const R=[];const has=(k)=>S.want.has(k);let A=0;try{const D=propDomain();if(D)A=areaLL(D)}catch(e){}
  const bld=S.shapes.filter(s=>s.kind==='obsPoly'&&s.nat==='bat');const amen=S.amen||[],terr=amen.filter(a=>a.kind==='terrasse'),all=amen.filter(a=>a.kind==='allee');
  const pl=(S.bed&&S.bed.ll?areaLL(S.bed.ll):0)+S.potagers.reduce((a,p)=>a+areaLL(p.pts),0)+S.orchards.reduce((a,p)=>a+areaLL(p.pts),0)+(S.zones||[]).reduce((a,z)=>a+areaLL(z.pts),0)+S.hedges.reduce((a,h)=>a+lenLL(h.pts)*(h.w||1.2),0)+S.trees.length*12+S.shapes.filter(s=>s.kind==='obsPoly'&&(s.nat==='arbu'||s.nat==='viv')).reduce((a,s)=>a+areaLL(s.pts),0);
  const free=A?Math.max(1,A-bld.reduce((a,b)=>a+areaLL(b.pts),0)):0;
  if(terr.length){const t=terr[0],d=bld.length?Math.min(...bld.map(b=>distPtPoly(cen(t.pts),b.pts))):99,a=areaLL(t.pts);R.push([d<4?'ok':'warn','Zonage','Espace de vie',d<4?`la terrasse prolonge la maison (${nf(a)} m²)`:`la terrasse est à ${nf(d)} m de la maison : prévoyez une allée confortable pour y aller, ou rapprochez-la`]);
    R.push([a>=12?'ok':'warn','Proportion et échelle','Taille de la terrasse',a>=12?`${nf(a)} m² : une table de 4 à 6 personnes et ses chaises tiennent à l’aise (≈ 2,5 m² par personne)`:`${nf(a)} m² : juste pour 2 personnes ; comptez 12 m² pour une table de 4`]);
    try{const h=amSun(cen(t.pts));if(isFinite(h)&&h>=0&&h<=16)R.push([h>=5?'ok':'info','Intimité et confort','Soleil sur la terrasse',h>=5?`≈ ${nf(h,1)} h de soleil par jour en saison : pensez à un coin d’ombre (arbre, pergola, voile)`:`≈ ${nf(h,1)} h de soleil : terrasse fraîche, idéale en été ; un second coin au soleil peut servir au printemps`])}catch(e){}}
  else if(has('terrasse'))R.push(['warn','Zonage','Espace de vie','la terrasse souhaitée n’est pas encore placée : idéalement contre la façade la plus ensoleillée, en prolongement du séjour']);
  all.forEach((a,i)=>{const P=a.pts;let Lg=0;P.forEach(p=>P.forEach(q=>{Lg=Math.max(Lg,llDist(p,q))}));const w=areaLL(P)/Math.max(1,Lg);R.push([w>=1.1?'ok':w>=0.85?'info':'warn','Circulations',`Largeur de l’allée ${i+1}`,`≈ ${nf(w,1)} m : ${w>=1.1?'deux personnes s’y croisent':w>=0.85?'confortable pour une personne ; 1,2 m pour marcher à deux':'trop étroite : 0,9 m minimum pour une personne'}`])});
  if(free){const r=pl/free;R.push([r>=0.25&&r<=0.7?'ok':'info','Pleins et vides','Équilibre planté / ouvert',`≈ ${Math.round(r*100)} % du terrain libre est planté. ${r<0.25?'Le jardin manque de masses végétales : ajoutez un massif, une haie ou des arbres pour structurer l’espace.':r>0.7?'Peu d’espaces ouverts : gardez une pelouse, une prairie ou une terrasse pour respirer.':'Bon équilibre entre masses plantées et espaces ouverts.'}`])}
  const st=[S.trees.length||S.obs.some(o=>o.type!=='bat')?1:0,S.hedges.length||S.shapes.some(s=>s.nat==='arbu')?1:0,S.bed?1:0,S.lawns.length||(S.zones||[]).length?1:0].reduce((a,b)=>a+b,0);
  R.push([st>=3?'ok':'info','Strates','Étages de végétation',st>=3?'arbres, arbustes et vivaces sont présents : un jardin riche et vivant':'ajoutez un étage manquant (un arbre, une haie ou des couvre-sols) pour un effet plus naturel et plus de biodiversité']);
  try{const rows=((typeof lastCompo!=='undefined'&&lastCompo)||{}).rows||[];if(rows.length&&S.bed){const a=areaLL(S.bed.ll),n=new Set(rows.map(r=>r.p.n)).size,ideal=Math.round(Math.min(15,5+a/5));R.push([n<=ideal*1.4?'ok':'warn','Rythme et répétition','Nombre d’espèces du massif',n<=ideal*1.4?`${n} espèces pour ${nf(a)} m² : assez répétées pour un ensemble lisible`:`${n} espèces pour ${nf(a)} m² : c’est beaucoup ; gardez 3 à 5 plantes clés répétées en groupes impairs (environ ${ideal} espèces)`]);
    const M=new Set();rows.forEach(r=>{const f=r.p.f;if(f&&f.length===2){for(let m=f[0];m!==((f[1])%12)+1;m=m%12+1){M.add(m);if(M.size>12)break}}});R.push([M.size>=7?'ok':'info','Quatre saisons','Floraisons',`fleurs ${M.size} mois sur 12${M.size<7?' : ajoutez des floraisons de printemps (bulbes) ou d’automne (asters, graminées)':''}`])}}catch(e){}
  const foc=S.trees.length||S.ponds.length||S.obs.some(o=>o.type!=='bat'&&(o.h||0)>=6);R.push([foc?'ok':'info','Hiérarchie et point focal','Point d’appel',foc?'un arbre ou un point d’eau attire le regard : placez-le dans l’axe d’une fenêtre ou de la terrasse':'aucun point d’appel : un arbre isolé, un bassin ou un banc au bout d’une perspective structurerait la vue']);
  try{const D=propDomain();if(D){let per=0,cov=0;D.forEach((p,i)=>{const q=D[(i+1)%D.length],l=llDist(p,q),n=Math.max(1,Math.round(l/2));for(let k=0;k<n;k++){const m=[p[0]+(q[0]-p[0])*(k+.5)/n,p[1]+(q[1]-p[1])*(k+.5)/n];per++;const near=S.hedges.some(h=>h.pts.some((x,j)=>j&&distPtPoly(m,[h.pts[j-1],x,h.pts[j-1]])<2))||(S.fences||[]).some(h=>h.pts.some((x,j)=>j&&distPtPoly(m,[h.pts[j-1],x,h.pts[j-1]])<2))||S.shapes.some(s=>(s.kind==='obsLine'||s.nat==='bat')&&distPtPoly(m,s.pts.length>2?s.pts:[s.pts[0],s.pts[1],s.pts[0]])<2);if(near)cov++}});const r=cov/per;
    R.push([r>=0.5?'ok':r>=0.25?'info':'warn','Ouverture et fermeture','Limites du terrain',`≈ ${Math.round(r*100)} % des limites sont fermées (haie, clôture, mur, bâtiment). ${r<0.5?'Pour l’intimité, une haie champêtre ou une clôture plantée sur les côtés exposés aux regards.':'Gardez une ouverture vers une belle vue si elle existe (emprunt de paysage).'}`])}}catch(e){}
  const imp=terr.reduce((a,t)=>a+areaLL(t.pts),0)+all.reduce((a,t)=>a+areaLL(t.pts),0)+bld.reduce((a,b)=>a+areaLL(b.pts),0),inf=(S.zones||[]).some(z=>z.kind==='pluie'||z.kind==='noue')||S.ponds.length||has('eau');
  if(imp>20)R.push([inf?'ok':'warn','L’eau à la parcelle','Eau de pluie',inf?`${nf(imp)} m² de toits et revêtements ; l’eau est gardée sur place (noue, jardin de pluie, mare ou citerne)`:`${nf(imp)} m² de toits et revêtements imperméables : prévoyez une citerne, une noue ou un jardin de pluie`]);
  const bio=[S.hedges.some(h=>h.type!=='thuya'),S.ponds.length>0,(S.zones||[]).length>0,S.lawns.some(l=>/prair/i.test(l.type||''))].filter(Boolean).length;R.push([bio>=2?'ok':'info','Biodiversité','Refuges pour la faune',bio>=2?'haie, eau ou prairie : votre jardin accueille oiseaux, insectes et hérissons':'une haie champêtre, une mare ou un coin de prairie fleurie feraient du jardin un refuge']);
  S.trees.forEach((t,i)=>{try{const d=bld.length?Math.min(...bld.map(b=>distPtPoly(t.pts[0],b.pts))):99;if(d<5)R.push(['warn','Proportion et échelle',`Arbre ${i+1}`,`à ${nf(d,1)} m d’un bâtiment : à l’âge adulte, sa couronne touchera la façade ; préférez un petit arbre ou éloignez-le`])}catch(e){}});
  (S.walls41||[]).forEach((w,i)=>{if(w.opts.H>1)R.push(['info','Ergonomie',`Mur de soutènement ${i+1}`,`${nf(w.opts.H,2)} m de dénivelé : garde-corps ou haie en haut, et un escalier (2 hauteurs + 1 giron ≈ 63 cm) pour relier les deux niveaux`])});
  return R}
function look41Html(){const R=look41();if(!R.length)return'';const n={ok:0,warn:0,info:0};R.forEach(r=>n[r[0]]++);
  return `<div class="card look41" id="look41"><h3>Le regard du paysagiste</h3><p class="small">Votre projet relu avec les principes de l’architecture du paysage : ${n.ok} point${n.ok>1?'s':''} solide${n.ok>1?'s':''}${n.warn?`, ${n.warn} à revoir`:''}${n.info?`, ${n.info} idée${n.info>1?'s':''}`:''}.</p>
   <ul class="r40c">${R.map(([s,pr,t,d])=>`<li class="${s==='ok'?'ok':s==='warn'?'warn':'todo'}"><span class="r40i" aria-hidden="true">${s==='ok'?'✓':s==='warn'?'!':'i'}</span><span class="r40t"><b>${esc(t)}</b><small>${esc(d)}</small><em class="pr41">${esc(pr)}</em></span></li>`).join('')}</ul>
   <details class="pay41"><summary>Les principes de l’architecture du paysage utilisés par le site</summary>${[...new Set(PAY41.map(p=>p[0]))].map(c=>`<h5>${c}</h5><ul>${PAY41.filter(p=>p[0]===c).map(p=>`<li><b>${p[1]}</b> : ${p[2]}</li>`).join('')}</ul>`).join('')}</details></div>`}
{const _r41=recap40;recap40=function(){_r41();const el=$('#recap40w');if(!el||el.hidden)return;try{el.insertAdjacentHTML('beforeend',look41Html())}catch(e){console.warn(e)}}}
function lookPro41(){if(WZ.on)return;const b=document.querySelector('#synthese .in');if(!b)return;const o=b.querySelector('#look41');if(o)o.remove();if(!projStarted())return;try{b.insertAdjacentHTML('beforeend',look41Html())}catch(e){}}
{const _ic41=itemsChanged;itemsChanged=function(){const r=_ic41.apply(this,arguments);try{lookPro41()}catch(e){}return r}}
/* l’assistant IA connaît aussi ces principes et l’analyse du projet */
{const _ac41=askClaude;askClaude=function(system,content,max){try{if(typeof system==='string'&&/^Tu es (l'assistant de Plantania|paysagiste|jardinier-paysagiste)/.test(system)){const L_=look41().map(r=>`- ${r[1]} / ${r[2]} : ${r[3]}`).join('\n');
  system+=`\n\nAppuie tes conseils sur les principes de l’architecture du paysage (composition : unité, rythme, équilibre, proportion, contraste, point focal, simplicité ; espace : pleins et vides, ouverture/fermeture, seuils, axes, emprunt de paysage ; usages : zonage, circulations 0,9/1,2/1,5 m, ergonomie 2h+g≈63 cm, intimité ; vivant : bonne plante au bon endroit, strates, 4 saisons, biodiversité, eau à la parcelle, sol vivant ; contexte : esprit du lieu, durabilité). Cite le principe quand tu donnes un conseil.${L_?`\nAnalyse actuelle du projet :\n${L_}`:''}`}}catch(e){}return _ac41.call(this,system,content,max)}}

/* --- 6. chaque étape s’ouvre comme l’accueil : grand titre, illustration, apparition au défilement --- */
const SH41={
 1:['Votre terrain, vu de près','Situez-le, dessinez ce qui existe puis votre projet : soleil, ombres, sol et climat se calculent tout seuls.','plan'],
 2:['Vos envies','Dites-nous ce qui vous ferait plaisir au jardin : le site s’occupe du reste.','fleurs'],
 3:['Votre aménagement','Dessinez vos massifs, haies, terrasse ou mare, ou laissez le site vous faire des propositions.','plan'],
 4:['Votre jardin, composé pour vous','Plantes, plans, budget et entretien, à partir de vos envies et de votre terrain.','massif'],
 5:['Votre projet en main','Rapport, liste d’achats, professionnels et magasins : tout pour passer à l’action.','outils']};
function shSvg41(k){const sky='<rect width="320" height="200" rx="18" fill="#F3E7CF"/><circle class="sh41-sun" cx="250" cy="50" r="22" fill="#F2C64E"/>';
  if(k==='plan')return `<svg viewBox="0 0 320 200" aria-hidden="true">${sky}<g class="sh41-l2"><path d="M40 170 L70 70 L270 60 L290 165Z" fill="#B9C9A3" stroke="#FFFDF8" stroke-width="3" stroke-dasharray="10 7"/><rect x="120" y="85" width="70" height="45" fill="#E9DCC2" stroke="#8C5A3C" stroke-width="2"/><path d="M190 130 l30 25" stroke="#1F3D2B" stroke-width="3" opacity=".25"/><circle cx="230" cy="100" r="22" fill="#4F8C57"/><path d="M80 150 C120 140 160 158 200 150" stroke="#C96F8A" stroke-width="9" stroke-linecap="round"/><circle cx="96" cy="100" r="12" fill="#78ADC7"/></g><g class="sh41-l1"><path d="M70 40 l12 -4 l6 10Z" fill="#B3402A"/><path d="M76 38 v28" stroke="#B3402A" stroke-width="2"/></g></svg>`;
  if(k==='fleurs')return `<svg viewBox="0 0 320 200" aria-hidden="true">${sky}<path d="M0 160 C100 140 220 170 320 150 V200 H0Z" fill="#7FA06A"/><g class="sh41-l2">${[40,75,110,150,190,230,270].map((x,i)=>`<path d="M${x} 170 q-4 -40 2 -${60+(i%3)*15}" stroke="#4E7F45" stroke-width="3" fill="none"/><circle cx="${x+2}" cy="${110-(i%3)*15}" r="${10+(i%2)*4}" fill="${['#C96F8A','#8E7CC3','#F2B84B','#E9EEF0'][i%4]}"/>`).join('')}</g><g class="sh41-l1"><path d="M200 70 C190 60 180 72 200 74 C220 72 210 60 200 70Z" fill="#E3A73A"/></g></svg>`;
  if(k==='massif')return `<svg viewBox="0 0 320 200" aria-hidden="true">${sky}<path d="M0 150 C100 130 220 160 320 140 V200 H0Z" fill="#7FA06A"/><g class="sh41-l2"><ellipse cx="160" cy="160" rx="130" ry="26" fill="#9A7B4F" opacity=".35"/>${Array.from({length:14},(_,i)=>{const x=40+i*18,h=30+((i*37)%40);return `<path d="M${x} 160 q-3 -${h/2} 1 -${h}" stroke="#4E7F45" stroke-width="3" fill="none"/>${i%4===3?`<path d="M${x} 160 l-8 -${h+10} M${x} 160 l0 -${h+16} M${x} 160 l8 -${h+10}" stroke="#B8B26A" stroke-width="2.4"/>`:`<circle cx="${x}" cy="${160-h}" r="${8+(i%3)*2}" fill="${['#C96F8A','#8E7CC3','#F2B84B','#E9EEF0','#D9536F'][i%5]}"/>`}`}).join('')}<circle cx="262" cy="96" r="28" fill="#4F8C57"/><rect x="258" y="110" width="8" height="40" fill="#6E4A33"/></g></svg>`;
  return `<svg viewBox="0 0 320 200" aria-hidden="true">${sky}<path d="M0 160 C100 140 220 170 320 150 V200 H0Z" fill="#7FA06A"/><g class="sh41-l2"><rect x="70" y="45" width="110" height="140" rx="10" fill="#FFFDF8" stroke="#1F3D2B" stroke-width="3"/><rect x="100" y="36" width="50" height="18" rx="6" fill="#E3A73A"/>${[75,100,125,150].map((y,i)=>`<path d="M88 ${y} l7 7 l12 -14" stroke="#2D6A3D" stroke-width="4" fill="none"/><path d="M118 ${y} h${44-(i%2)*12}" stroke="#C9C2B4" stroke-width="5" stroke-linecap="round"/>`).join('')}<path d="M225 60 v100" stroke="#8C5A3C" stroke-width="6"/><path d="M210 160 q15 30 30 0Z" fill="#9AA7AE"/></g></svg>`}
function sh41(){let el=$('#sh41');const step=WZ.on?WZ.step:0,h36=$('#hero36'),heroOn=h36&&!h36.hidden;const D=SH41[step];const show=WZ.on&&D&&!heroOn;
  if(!el){const si=$('#stepIntro');if(!si)return;si.insertAdjacentHTML('beforebegin','<section class="sh41" id="sh41" aria-label="Présentation de l’étape"></section>');el=$('#sh41')}
  el.hidden=!show;if(!show)return;const O=wzOrder(),p=O.indexOf(step)+1;
  el.innerHTML=`<div class="in sh41in"><div class="sh41t"><h2>${esc(D[0])}</h2><p class="sh41d">${esc(D[1])}</p></div><div class="sh41i">${shSvg41(D[2])}</div></div>`;
  el.classList.remove('sh41go');void el.offsetWidth;el.classList.add('sh41go');if(LANG!=='fr')try{setLang(LANG)}catch(e){}sh41Scroll()}
function sh41Scroll(){const el=$('#sh41');if(!el||el.hidden||RM37.matches)return;const r=el.getBoundingClientRect(),p=Math.max(-1,Math.min(1,-r.top/Math.max(1,r.height)));el.style.setProperty('--sp',p.toFixed(3))}
{const _wa41=wizApply;wizApply=function(){_wa41.apply(this,arguments);try{sh41()}catch(e){console.warn(e)}}}
{let q=0;addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(()=>{q=0;sh41Scroll()})},{passive:true})}
setTimeout(()=>{try{sh41()}catch(e){}},0);
/* titres de section : apparition plus marquée */

/* --- 7. atelier de dessin : outils détachés du plan, calques, propriétés, barre d’état --- */
const REDO41=[];
{const _pu41=pushUndo;pushUndo=function(){_pu41();if(!restoring)REDO41.length=0}}
{const _un41=undo;undo=function(){if(UNDO.length)REDO41.push(snapDrawings());_un41();at41Sync()}}
function redo41(){const s=REDO41.pop();if(!s){toast('Rien à rétablir');return}UNDO.push(snapDrawings());restoreDrawings(s);toast('Action rétablie');at41Sync()}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&(e.key.toLowerCase()==='y'||(e.shiftKey&&e.key.toLowerCase()==='z'))&&!e.target.closest('input,textarea,select,[contenteditable]')){e.preventDefault();redo41()}});
const LAY41=[['cad','Limites cadastrales','grp'],['ombres','Ombres portées','shade'],['ex','Existant','cat'],['veg','Aménagement végétal','cat'],['fonc','Aménagement fonctionnel','cat'],['demo','Démolition','cat'],['prop','Propositions','grp'],['det','Détection de l’existant','grp'],['plan','Plan importé','grp'],['grille','Grille de 1 et 5 m','grid']];
const LV41={hid:new Set(['grille']),lock:new Set()};
const GRP41=()=>({cad:parcelLayer,prop:propLayer,det:detLayer,plan:planLayer});
const grid41=L.layerGroup?L.layerGroup():null;
function gridDraw41(){if(!grid41)return;grid41.clearLayers();if(LV41.hid.has('grille')||S.lat==null)return;try{const b=map.getBounds(),z=map.getZoom(),st=z>=20?1:z>=18?5:10,mp=mPer(S.lat);
  const s0=b.getSouth(),n0=b.getNorth(),w0=b.getWest(),e0=b.getEast(),dy=st/111320,dx=st/mp;let k=0;
  for(let la=S.lat+Math.floor((s0-S.lat)/dy)*dy;la<=n0&&k<400;la+=dy,k++){const i=Math.round((la-S.lat)/dy);L.polyline([[la,w0],[la,e0]],{color:'#ffffff',weight:i%5===0?1.2:0.5,opacity:i%5===0?.55:.3,interactive:false}).addTo(grid41)}
  for(let lo=S.lon+Math.floor((w0-S.lon)/dx)*dx;lo<=e0&&k<800;lo+=dx,k++){const i=Math.round((lo-S.lon)/dx);L.polyline([[s0,lo],[n0,lo]],{color:'#ffffff',weight:i%5===0?1.2:0.5,opacity:i%5===0?.55:.3,interactive:false}).addTo(grid41)}}catch(e){}}
try{grid41&&grid41.addTo(map);map.on&&map.on('moveend zoomend',gridDraw41)}catch(e){}
{const _di41b=drawItems;drawItems=function(){const H=LV41.hid,cats=['ex','veg','fonc','demo'].filter(c=>H.has(c));if(!cats.length)return _di41b.apply(this,arguments);
  const keep={},ks=[...LISTS,'fruits'];ks.forEach(k=>{keep[k]=S[k];if(Array.isArray(S[k]))S[k]=S[k].filter(it=>!H.has(cat40(k,it)))});try{return _di41b.apply(this,arguments)}finally{ks.forEach(k=>{S[k]=keep[k]})}}}
function layApply41(){const H=LV41.hid,G=GRP41();Object.entries(G).forEach(([k,g])=>{try{if(!g)return;if(H.has(k))map.removeLayer(g);else if(!map.hasLayer||!map.hasLayer(g))g.addTo(map)}catch(e){}});
  try{toggleShade(!H.has('ombres'))}catch(e){}
  try{[bedLayer,plantLayer].forEach(g=>{if(H.has('veg'))map.removeLayer(g);else if(!map.hasLayer||!map.hasLayer(g))g.addTo(map)})}catch(e){}
  try{S.obs.forEach(o=>{[o.circle,o.marker].forEach(l=>{if(!l)return;if(H.has('ex'))map.removeLayer(l);else if(!map.hasLayer||!map.hasLayer(l))l.addTo(map)})})}catch(e){}
  try{drawItems()}catch(e){}gridDraw41();at41Lay()}
const catOfMode41=m=>TG38.exist.includes(m)?'ex':TG38.fonc.includes(m)?'fonc':TG38.demo.includes(m)?'demo':TG38.veg.includes(m)||/^z_/.test(m)?'veg':null;
{const _sm41=setMode;setMode=function(m){const c=catOfMode41(m);if(c&&LV41.lock.has(c)){toast(`Le calque « ${LAY41.find(x=>x[0]===c)[1]} » est verrouillé : déverrouillez-le pour dessiner.`);return}if(c&&LV41.hid.has(c)){LV41.hid.delete(c);layApply41()}const r=_sm41(m);at41Sync();return r}}
{const _ip41=itemPopup;itemPopup=function(ll,kind,id,label){let it=null;try{it=item36(kind,id)}catch(e){}const c=kind==='obs'?'ex':cat40(kind,it);if(LV41.lock.has(c)){toast(`Calque « ${LAY41.find(x=>x[0]===c)[1]} » verrouillé.`);return}return _ip41.apply(this,arguments)}}
{const _dl41=delItem;delItem=function(kind,id){let it=null;try{it=item36(kind,id)}catch(e){}const c=kind==='obs'?'ex':kind==='bed'?'veg':cat40(kind,it);if(LV41.lock.has(c)){toast('Calque verrouillé : rien n’a été supprimé.');return}return _dl41.apply(this,arguments)}}
try{const _h41=hits36;hits36=function(lat,lng){return _h41(lat,lng).filter(h=>{let it=null;try{it=item36(h.k,h.i)}catch(e){}const c=h.k==='obs'?'ex':h.k==='bed'?'veg':cat40(h.k,it);return !LV41.lock.has(c)&&!LV41.hid.has(c)})}}catch(e){}
/* l’atelier */
document.body.insertAdjacentHTML('beforeend',`<div class="at41" id="at41" hidden role="dialog" aria-modal="true" aria-label="Atelier de dessin">
 <header class="at41h"><div class="at41ti"><b>Atelier de dessin</b><span id="at41pn"></span></div>
  <div class="at41hb" role="toolbar" aria-label="Commandes"><button type="button" data-a41="undo" title="Annuler (Ctrl+Z)">↶ Annuler</button><button type="button" data-a41="redo" title="Rétablir (Ctrl+Y)">↷ Rétablir</button><span class="at41sep"></span>
   <label class="at41tg"><input type="checkbox" data-a41t="snap"> Aimanter</label><label class="at41tg"><input type="checkbox" data-a41t="curve"> Courbes</label><label class="at41tg"><input type="checkbox" data-a41t="grid"> Grille</label><span class="at41sep"></span>
   <button type="button" data-a41="measure" title="Mesurer une distance">Mesurer</button><button type="button" data-a41="props" title="Proposer des aménagements">Propositions</button><button type="button" data-a41="side" class="at41mob">Calques</button><button type="button" data-a41="help">Aide</button><button type="button" class="pri" data-a41="close">Fermer l’atelier</button></div></header>
 <nav class="at41t" id="at41t" aria-label="Outils de dessin"></nav>
 <main class="at41c" id="at41c"></main>
 <aside class="at41s" aria-label="Calques et éléments"><div class="at41tabs" role="tablist"><button type="button" role="tab" data-a41tab="lay" aria-selected="true">Calques</button><button type="button" role="tab" data-a41tab="items" aria-selected="false">Éléments et propriétés</button></div>
  <div class="at41p" id="at41lay"></div><div class="at41p" id="at41items" hidden></div></aside>
 <footer class="at41f"><span class="at41m" id="at41mode"></span><span class="at41hint" id="at41hint"></span><span class="at41xy" id="at41xy"></span></footer></div>`);
const AT41={on:false,moved:[],imm:null};
function at41Tools(){const nav=$('#at41t');if(!nav)return;const T=new Map(TOOLS.filter(t=>t[0]!=='g').map(t=>[t[0],t]));const pub=WZ.on&&AUD!=='pro',wants=S.want.size>0;
  const okW=v=>{if(FONC40[v])return foncOk40(v);const k=TOOLWANT[v];return !pub||!wants||!k||S.want.has(k)};const demoOn=S.pmode==='modify'||S.pmode==='redo'||(!pub&&!S.pmode);
  const btn=v=>{const t=T.get(v);if(!t)return'';const c=catOfMode41(v),lk=c&&LV41.lock.has(c);return `<button type="button" data-at41v="${v}" aria-pressed="${S.mode===v}"${lk?' disabled title="Calque verrouillé"':''}>${swatch(t[0],t[2])}<span>${esc((SHORT[v]||t[1]).replace(/ \((forme|ligne|point)\)$/,''))}</span></button>`};
  const grp=(t,arr)=>{const h=arr.map(btn).join('');return h?`<div class="at41g"><h6>${t}</h6>${h}</div>`:''};
  nav.innerHTML=grp('Sélection',['site'])+grp('1. Existant',TG38.exist)+grp('2. Végétal',TG38.veg.filter(okW))+grp('2. Fonctionnel',TG38.fonc.filter(okW))+(demoOn?grp('3. Démolition',TG38.demo):'')+grp('Outils',['measure','erase'])}
function at41Lay(){const el=$('#at41lay');if(!el)return;el.innerHTML=`<p class="small">Œil : afficher ou masquer. Cadenas : protéger un calque contre les modifications.</p><ul class="at41ly">${LAY41.map(([k,l,t])=>{const vis=!LV41.hid.has(k),lk=LV41.lock.has(k);return `<li><button type="button" class="at41eye" data-l41v="${k}" aria-pressed="${vis}" title="${vis?'Masquer':'Afficher'}">${vis?'👁':'—'}</button><span>${esc(l)}</span>${t==='cat'?`<button type="button" class="at41lk" data-l41l="${k}" aria-pressed="${lk}" title="${lk?'Déverrouiller':'Verrouiller'}">${lk?'🔒':'🔓'}</button>`:''}</li>`}).join('')}</ul>
  <p class="small"><button type="button" class="linkb" data-a41="base">Changer le fond de carte (photo, plan, relief…)</button></p>`}
function at41Sync(){if(!AT41.on)return;document.body.classList.toggle('at41nodb',!((S.mode in SHAPE_MODES)&&S.mode!=='measure'));try{at41Tools()}catch(e){}const m=S.mode,t=(TOOLS.find(x=>x[0]===m)||[])[1]||'';$('#at41mode').textContent=SHORT[m]||t||'Sélection';
  let h='';try{h=(m in SHAPE_MODES&&m!=='measure')?step40(m,S.drawPts.length):(HINT[m]||'Cliquez un élément pour voir ce que c’est ; choisissez un outil à gauche pour dessiner.')}catch(e){}$('#at41hint').textContent=h;
  ['snap','curve'].forEach(k=>{const i=document.querySelector(`[data-a41t="${k}"]`),src=k==='snap'?$('#snapMode'):$('#curveMode');if(i&&src)i.checked=src.checked});const g=document.querySelector('[data-a41t="grid"]');if(g)g.checked=!LV41.hid.has('grille');
  const u=document.querySelector('[data-a41="undo"]'),r=document.querySelector('[data-a41="redo"]');if(u)u.disabled=!UNDO.length;if(r)r.disabled=!REDO41.length;$('#at41pn').textContent=PRJ.name||''}
function at41Move(el,dest){if(!el||!dest)return;AT41.moved.push([el,el.parentNode,el.nextSibling]);dest.appendChild(el)}
function at41Open(){if(AT41.on)return;if(!S.siteOk&&!GATEOFF41){toast('Indiquez d’abord l’adresse du jardin.');return}AT41.on=true;AT41.imm=IMM;if(IMM){IMM=false;try{immApply()}catch(e){}}
  at41Move($('#mapwrap'),$('#at41c'));at41Move($('#itemsPanel'),$('#at41items'));at41Move($('#propBox'),$('#at41items'));
  $('#at41').hidden=false;document.body.classList.add('atelier41');at41Lay();at41Sync();setTimeout(()=>{try{map.invalidateSize()}catch(e){}gridDraw41()},80);
  const ip=$('#itemsPanel');if(ip)ip.open=true;const f=$('#at41 [data-a41="close"]');if(f)f.focus()}
function at41Close(){if(!AT41.on)return;AT41.on=false;AT41.moved.slice().reverse().forEach(([el,p,n])=>{try{p.insertBefore(el,n&&n.parentNode===p?n:null)}catch(e){p.appendChild(el)}});AT41.moved=[];
  $('#at41').hidden=true;document.body.classList.remove('atelier41');if(AT41.imm){IMM=true;try{immApply()}catch(e){}}setTimeout(()=>{try{map.invalidateSize()}catch(e){}},80);const b=$('#at41open');if(b)b.focus()}
$('#at41').addEventListener('click',e=>{const v=e.target.closest('[data-at41v]');if(v){const m=v.dataset.at41v,c=catOfMode41(m);try{if(c==='ex'&&curPhase()!=='exist')setPhase('exist');else if(c&&c!=='ex'&&curPhase()!=='create')setPhase('create')}catch(err){}setMode(m);at41Sync();return}
  const a=e.target.closest('[data-a41]');if(a){const k=a.dataset.a41;if(k==='close')at41Close();else if(k==='undo')undo();else if(k==='redo')redo41();else if(k==='measure')setMode('measure');else if(k==='props'){try{if(curPhase()!=='create')setPhase('create');runProps();document.querySelector('[data-a41tab="items"]').click()}catch(err){}}
   else if(k==='side'){document.body.classList.toggle('at41side');setTimeout(()=>{try{map.invalidateSize()}catch(e){}},60)}else if(k==='help'){try{help38()}catch(err){}}else if(k==='base'){const l=$('#layers');if(l){if(l.tagName==='DETAILS')l.open=true;l.scrollIntoView({block:'nearest'})}}at41Sync();return}
  const tb=e.target.closest('[data-a41tab]');if(tb){document.querySelectorAll('[data-a41tab]').forEach(b=>b.setAttribute('aria-selected',String(b===tb)));$('#at41lay').hidden=tb.dataset.a41tab!=='lay';$('#at41items').hidden=tb.dataset.a41tab!=='items';return}
  const ly=e.target.closest('[data-l41v]');if(ly){const k=ly.dataset.l41v;LV41.hid.has(k)?LV41.hid.delete(k):LV41.hid.add(k);layApply41();return}
  const lk=e.target.closest('[data-l41l]');if(lk){const k=lk.dataset.l41l;LV41.lock.has(k)?LV41.lock.delete(k):LV41.lock.add(k);at41Lay();at41Tools()}});
$('#at41').addEventListener('change',e=>{const k=e.target.dataset.a41t;if(!k)return;if(k==='grid'){e.target.checked?LV41.hid.delete('grille'):LV41.hid.add('grille');layApply41();return}const src=k==='snap'?$('#snapMode'):$('#curveMode');if(src){src.checked=e.target.checked;src.dispatchEvent(new Event('change',{bubbles:true}))}if(k==='curve')S.curve=e.target.checked});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&AT41.on&&!S.drawPts.length&&!e.target.closest('input,textarea,select'))at41Close()});
try{map.on&&map.on('mousemove',e=>{if(!AT41.on||!e.latlng)return;let t=`${e.latlng.lat.toFixed(6)}, ${e.latlng.lng.toFixed(6)}`;try{if(S.lat!=null){const d=llDist([S.lat,S.lon],[e.latlng.lat,e.latlng.lng]);t+=` · ${nf(d,1)} m du point d’étude`}}catch(err){}$('#at41xy').textContent=t})}catch(e){}
{const _ud41=updateDrawUI;updateDrawUI=function(){_ud41();at41Sync()}}
{const w=$('#mapwrap');if(w)w.insertAdjacentHTML('beforeend','<button type="button" class="at41open" id="at41open" title="Ouvrir l’atelier de dessin en plein écran">⤢ Atelier de dessin</button>');$('#at41open').addEventListener('click',e=>{e.stopPropagation();AT41.on?at41Close():at41Open()});try{L.DomEvent&&L.DomEvent.disableClickPropagation($('#at41open'))}catch(e){}}
window.__p41={gate41,rank41,push41,dims41,qty41,look41,at41Open,at41Close,LV41,layApply41,redo41,sh41};

/* ================= v42 : envies qui défilent, « qui profite du jardin » étoffé, existant protégé, fiches à valider,
   atelier amélioré, résultats plus clairs, rendu réaliste des aménagements ================= */
/* --- 1. Mes envies : défilement automatique après chaque réponse --- */
{const W=ENVQ.find(q=>q.k==='who');if(W){W.q='Qui profite du jardin, et pour quoi faire ?';const add=[['host','On reçoit souvent famille et amis'],['teen','Des enfants plus grands (ballon, jeux)'],['dog','Un chien qui court beaucoup'],['hens','Des poules'],['relax','Un coin calme pour se reposer, lire'],['pmr','Une personne en fauteuil ou qui marche difficilement'],['allergy','Une personne allergique aux pollens']];add.forEach(o=>{if(!W.o.some(x=>x[0]===o[0]))W.o.push(o)})}}
const multi42=k=>{const q=ENVQ.find(x=>x.k===k)||ENVF.find(x=>x.k===k);return !!(q&&q.m)};
function envNext42(from){const qs=[...document.querySelectorAll('#enviesBox .envq')];let n=document.querySelector('#enviesBox .envq.envcur');if(!n||n.dataset.q===from){const i=qs.findIndex(q=>q.dataset.q===from);n=qs.slice(i+1).find(q=>!q.hidden)||document.querySelector('#enviesBox .envend')}
  if(n)n.scrollIntoView({behavior:RM37.matches?'auto':'smooth',block:'center'})}
$('#envies').addEventListener('click',e=>{const b=e.target.closest('[data-eq]');if(!b)return;const k=b.dataset.eq;if(k==='want'||multi42(k))return;setTimeout(()=>envNext42(k),140)});
$('#envies').addEventListener('click',e=>{const b=e.target.closest('[data-envnq42]');if(b)envNext42(b.dataset.envnq42)});
{const _re42=renderEnvies;renderEnvies=function(){_re42();document.querySelectorAll('#enviesBox .envq').forEach(q=>{const k=q.dataset.q;if(!k||k==='want'||!multi42(k)||q.querySelector('.envnq'))return;const E=S.env||{},has=Array.isArray(E[k])&&E[k].length;
  q.insertAdjacentHTML('beforeend',`<div class="envnq"><button type="button" class="${has?'pri cta':''}" data-envnq42="${k}">${has?'C’est tout : question suivante ↓':'Aucun de ces cas : question suivante ↓'}</button><span class="small">Plusieurs réponses possibles.</span></div>`)})}}
/* allergies : pas de plantes au pollen allergisant (vent) dans les compositions */
const ALLERG42=['Betula','Alnus','Corylus','Carpinus','Platanus','Fraxinus','Olea','Cupressus','Chamaecyparis','Juniperus','Thuja','Artemisia','Ambrosia','Parietaria','Plantago','Miscanthus','Pennisetum','Calamagrostis','Stipa','Festuca','Deschampsia','Molinia','Panicum','Hakonechloa','Sesleria','Briza','Phleum','Lolium','Dactylis','Holcus','Populus','Quercus','Castanea','Morus'];
{const _pf42=passF;passF=function(p,c){if(!_pf42(p,c))return false;const w=S.env&&S.env.who||[];if(w.includes('allergy')){const g=(p.l||'').split(' ')[0];if(ALLERG42.includes(g))return false}return true}}
/* conséquences dans le récapitulatif */
{const _r42=recap40Html;recap40Html=function(){let h=_r42();const E=S.env||{},w=E.who||[];if(!h||!w.length)return h;const add=[];const terr=(S.amen||[]).filter(a=>a.kind==='terrasse'),allee=(S.amen||[]).filter(a=>a.kind==='allee');
  if(w.includes('host')){const a=terr.reduce((s,t)=>s+areaLL(t.pts),0);add.push([a>=20,'Recevoir famille et amis',a?(a>=20?`terrasse de ${nf(a)} m² : une grande table et des chaises longues tiennent`:`terrasse de ${nf(a)} m² : comptez 20 m² et plus pour recevoir 8 personnes`):'prévoyez une terrasse d’au moins 20 m², près de la cuisine, avec un coin d’ombre et de l’éclairage'])}
  if(w.includes('teen'))add.push([S.lawns.length>0||S.want.has('pelouse'),'Jeux et ballon',S.lawns.length||S.want.has('pelouse')?'gardez une pelouse robuste (gazon sport) d’au moins 8 × 10 m, loin des massifs fragiles':'ajoutez une pelouse de jeux résistante au piétinement']);
  if(w.includes('dog'))add.push([true,'Chien','plantes toxiques écartées ; clôture d’au moins 1,2 m bien enterrée ; paillage en écorce plutôt qu’en cacao ; massifs bordés de plantes robustes']);
  if(w.includes('hens'))add.push([true,'Poules','poulailler à 5 m au moins des voisins et de la maison, 5 m² de parcours par poule (10 m² idéalement), clôture de 1,8 m ; les poules ne doivent pas accéder au potager ni aux jeunes plantations']);
  if(w.includes('relax'))add.push([S.trees.length>0||S.obs.some(o=>o.type!=='bat'),'Coin calme',S.trees.length||S.obs.some(o=>o.type!=='bat')?'installez un banc à l’ombre de l’arbre, à l’abri des regards, avec des plantes parfumées autour':'un petit arbre d’ombre ou une pergola plantée créera ce coin de repos']);
  if(w.includes('pmr')){const mn=allee.length?Math.min(...allee.map(a=>{const P=a.pts;let Lg=0;P.forEach(p=>P.forEach(q=>{Lg=Math.max(Lg,llDist(p,q))}));return areaLL(P)/Math.max(1,Lg)})):0;add.push([allee.length?mn>=1.4:false,'Fauteuil, marche difficile',allee.length?`allée la plus étroite ≈ ${nf(mn,1)} m (1,5 m conseillé), revêtement stable et sans marche, pente de moins de 5 %, bacs surélevés de 70 à 80 cm avec dégagement pour les genoux`:'prévoyez des allées de 1,5 m, stables (dalles, béton désactivé, stabilisé), sans marche, et des bacs surélevés'])}
  if(w.includes('allergy'))add.push([true,'Allergies aux pollens','bouleaux, noisetiers, aulnes, cyprès, oliviers et graminées ornementales écartés ; préférez des plantes pollinisées par les insectes et une prairie fleurie tondue avant la floraison des graminées']);
  if(!add.length)return h;const li=add.map(([ok,t,d])=>`<li class="${ok?'ok':'warn'}"><span class="r40i" aria-hidden="true">${ok?'✓':'!'}</span><span class="r40t"><b>${esc(t)}</b><small>${esc(d)}</small></span></li>`).join('');
  return h.includes('<ul class="r40c">')?h.replace('<ul class="r40c">','<ul class="r40c">'+li):h.replace(/<\/div>$/,`<h4>Vos choix pris en compte</h4><ul class="r40c">${li}</ul></div>`)}}

/* --- 2. carte : rien d’autre que le satellite avant l’adresse ; existant et aménagement côte à côte --- */
function nosite42(){document.body.classList.toggle('nosite42',!S.siteOk&&!GATEOFF41)}
{const _g42=gate41;gate41=function(){_g42();nosite42()}}
/* outils rapides : l’existant et l’aménagement sont proposés ensemble, le site change de partie tout seul */
{const _rmt42=renderMapTools;renderMapTools=function(){_rmt42();const box=$('#mapTools');if(!box)return;const ph=curPhase(),have=new Set([...box.querySelectorAll('[data-mt]')].map(b=>b.dataset.mt));
  const other=ph==='create'?['obs','obsPoly','obsLine','obsShrub','obsHedge','obsFence','path']:['bed','hedge','tree','potager','pond','lawn','orchard','a_terrasse','a_allee','a_piscine','a_mur','fence'].filter(v=>{if(typeof FONC40!=='undefined'&&FONC40[v])return foncOk40(v);const k=TOOLWANT[v];return !k||!S.want.size||S.want.has(k)});
  const T=new Map(TOOLS.filter(t=>t[0]!=='g').map(t=>[t[0],t]));const add=other.filter(v=>!have.has(v)&&T.has(v));if(!add.length)return;
  box.insertAdjacentHTML('beforeend',`<span class="mt42sep">${ph==='create'?'Ajouter à l’existant :':'Mon aménagement :'}</span>`+add.map(v=>`<button type="button" class="mt42o" data-mt="${v}" data-mt42="${ph==='create'?'exist':'create'}">${swatch(v,T.get(v)[2])}${esc(SHORT[v]||T.get(v)[1])}</button>`).join(''))}}
$('#mapTools').addEventListener('click',e=>{const b=e.target.closest('[data-mt42]');if(!b)return;e.stopImmediatePropagation();e.preventDefault();try{setPhase(b.dataset.mt42)}catch(err){}setMode(b.dataset.mt)},true);
/* arbres seulement en rond ; les bâtiments se dessinent en forme, sans ovale ni courbe */
SHORT.obs='Arbre existant';SHORT.obsPoly='Bâtiment (forme)';SHORT.obsShrub='Massif arbustif existant';SHORT.obsViv='Massif de vivaces existant';
{const t=TOOLS.find(x=>x[0]==='obs');if(t)t[1]='Arbre existant (point)'}
{const sel=$('#obsType');if(sel){[...sel.options].forEach(o=>{if(o.value==='bat'||o.value==='haie')o.hidden=true});if(sel.value==='bat'||sel.value==='haie')sel.value='caduc'}}
{const _sm42=setMode;setMode=function(m){const r=_sm42(m);if(m==='obs'){const sel=$('#obsType');if(sel&&(sel.value==='bat'||sel.value==='haie'))sel.value='caduc'}return r}}
const NOROUND42=new Set(['obsPoly']);
{const _ud42=updateDrawUI;updateDrawUI=function(){_ud42();if(!NOROUND42.has(S.mode))return;const bar=$('#drawBar');if(!bar)return;bar.querySelectorAll('[data-dm40="oval"],#freeBtn,.db40-cv').forEach(x=>x.remove());if(S.dm40m&&S.dm40m[S.mode]==='oval')S.dm40m[S.mode]='pts';if(S.curve){S.curve=false;const c=$('#curveMode');if(c)c.checked=false}}}
try{rebuildToolLists()}catch(e){}
{const _al42=applyLayers;applyLayers=function(){const r=_al42.apply(this,arguments);if(!S.siteOk&&!GATEOFF41){try{Object.values(OVL).forEach(g=>map.removeLayer(g));}catch(e){}}return r}}
{const _g42b=gate41;gate41=function(){_g42b();try{applyLayers()}catch(e){}}}
try{nosite42();if(!S.siteOk&&!GATEOFF41)applyLayers()}catch(e){}

/* --- 3. fiches des éléments : existant en lecture seule pendant l’aménagement, bouton « Valider » --- */
function exInfo42(kind,it){const R=[];const P=it.pts||(it.ll)||null;
  const nm=it.name||(kind==='obs'?(OBT[it.type]||{}).l:kind==='paths'?(it.nat==='terrasse'?'Terrasse existante':'Chemin existant'):kind==='plots'?'Limite du terrain':'Élément existant');R.push(['Nom',nm]);
  if(kind==='obs')R.push(['Type',(OBT[it.type]||{}).l||'']);
  if(kind==='shapes'){const n={arbu:'Massif arbustif',viv:'Massif de vivaces',haie:'Haie',cloture:'Clôture',palissade:'Palissade',mur:'Mur'}[it.nat];R.push(['Type',n||(it.kind==='obsPoly'?'Bâtiment ou abri':'Mur ou haie')])}
  if(it.h!=null)R.push(['Hauteur',nf(it.h,1)+' m']);if(kind==='obs'&&it.w!=null)R.push(['Envergure',nf(it.w,1)+' m']);
  if(P&&P.length>2&&!(kind==='shapes'&&it.kind==='obsLine'))R.push(['Surface',nf(areaLL(P))+' m²']);else if(P&&P.length>1)R.push(['Longueur',nf(lenLL(P),1)+' m']);
  try{const f=fateOf(kind,it);R.push(['Devenir',f==='del'?'à démolir':f==='mod'?'à transformer':'conservé'])}catch(e){}
  return R}
{const _eh42=editorHtml;editorHtml=function(kind,it){if(!it)return _eh42(kind,it);
  if(locked(kind,it))return `<div class="ited ed42ro"><p class="ed42k">🔒 Existant · lecture seule</p><dl class="ed42dl">${exInfo42(kind,it).map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl><p class="small">Cet élément est déjà sur place : il compte pour l’ombre, les distances et les conseils, mais ne se modifie pas pendant le dessin de l’aménagement. Rien ne peut être posé dessus.</p><div class="chips"><button type="button" data-ed42="close">Fermer</button></div></div>`;
  let h=_eh42(kind,it);const ok=`<div class="ed42ok"><button type="button" class="pri" data-ed42="ok">✓ Valider</button><span class="small">Enregistre les caractéristiques et ferme la fiche.</span></div>`;
  return h.replace(/<\/div>\s*$/,ok+'</div>')}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ed42]');if(!b)return;const a=b.dataset.ed42;e.preventDefault();
  if(a==='ok'){const li=b.closest('.itedli');let lab='';try{const it=itemOf(li.dataset.ek,li.dataset.ei);lab=it&&(it.name||it.label)||''}catch(err){}saveNow(true);SEL19=null;renderItemsList();toast(lab?`« ${lab} » enregistré.`:'Élément enregistré.')}
  if(a==='close'){SEL19=null;renderItemsList()}});
/* après un tracé, la fiche de l’élément s’ouvre (avec son bouton Valider) */
function snapIds42(){const o={};[...LISTS,'fruits','trees','walls41','zones','amen','fences','paths','boxes'].forEach(k=>{if(Array.isArray(S[k]))o[k]=new Set(S[k].map(x=>String(x.id)))});o.obs=new Set(S.obs.map(x=>String(x.id)));o.bed=S.bed?JSON.stringify(S.bed.raw||S.bed.ll||''):'';o.u=UNDO.length;return o}
function newItem42(b){if(!b)return null;for(const k of Object.keys(b)){if(k==='bed')continue;const arr=k==='obs'?S.obs:S[k];if(!Array.isArray(arr))continue;const it=arr.find(x=>!b[k].has(String(x.id)));if(it)return{kind:k,it}}
  if(S.bed&&JSON.stringify(S.bed.raw||S.bed.ll||'')!==b.bed)return{kind:'bed',it:S.bed};return null}
/* --- 4. atelier : clic sur un élément = onglet « Éléments et propriétés » ; panneau d’affichage simplifié ; existant ; étape suivante --- */
function at41Tab42(t){const tb=document.querySelector(`#at41 [data-a41tab="${t}"]`);if(tb)tb.click();if(innerWidth<900&&AT41.on)document.body.classList.add('at41side')}
{const _oe42=openEditor;openEditor=function(kind,id){const r=_oe42(kind,id);if(AT41.on)at41Tab42('items');return r}}
{const _oq42=edOpenQuiet;edOpenQuiet=function(kind,id){const r=_oq42(kind,id);if(AT41.on)at41Tab42('items');return r}}
const VIEW42=[['ex','Ce qui existe déjà','maison, arbres, murs, chemins'],['amen','Mon aménagement','végétal et fonctionnel'],['demo','Démolition','ce qui sera retiré'],['prop','Propositions','suggestions du site'],['ombres','Ombres portées','à l’heure choisie'],['cad','Limites cadastrales',''],['grille','Grille de 1 et 5 m','pour mesurer d’un coup d’œil']];
const isOn42=k=>k==='amen'?!(LV41.hid.has('veg')&&LV41.hid.has('fonc')):!LV41.hid.has(k);
at41Lay=function(){const el=$('#at41lay');if(!el)return;LV41.lock.clear();const demoOn=S.pmode==='modify'||S.pmode==='redo'||AUD==='pro';
  const base=(document.querySelector('#layers [name=base]:checked')||{}).value||'sat';
  el.innerHTML=`<p class="small">Touchez une ligne pour afficher ou masquer ce qu’elle contient.</p><ul class="v42">${VIEW42.filter(v=>v[0]!=='demo'||demoOn).map(([k,l,d])=>`<li><button type="button" class="v42b" data-v42="${k}" aria-pressed="${isOn42(k)}"><span class="v42s" aria-hidden="true"></span><span><b>${esc(l)}</b>${d?`<small>${esc(d)}</small>`:''}</span></button></li>`).join('')}</ul>
  <h6 class="v42h">Fond de carte</h6><div class="v42f" role="radiogroup">${[['sat','Photo aérienne'],['ortho','Photo nette (Belgique)'],['plan','Plan'],['blank','Fond blanc']].map(([k,l])=>`<button type="button" role="radio" data-v42base="${k}" aria-checked="${base===k}">${esc(l)}</button>`).join('')}</div>
  <h6 class="v42h">Rendu</h6><ul class="v42"><li><button type="button" class="v42b" data-v42="real" aria-pressed="${!S.real42off}"><span class="v42s" aria-hidden="true"></span><span><b>Matières réalistes</b><small>bois, dalles, eau, gazon, fleurs sur le plan</small></span></button></li></ul>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-v42],[data-v42base]');if(!b||!b.closest('#at41'))return;e.stopPropagation();
  if(b.dataset.v42base){const r=document.querySelector(`#layers [name=base][value="${b.dataset.v42base}"]`);if(r){r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}))}at41Lay();return}
  const k=b.dataset.v42;if(k==='real'){S.real42off=!S.real42off;try{localStorage.setItem('plantania:real42',S.real42off?'off':'on')}catch(err){}try{real42Apply()}catch(err){}at41Lay();return}
  const on=isOn42(k);(k==='amen'?['veg','fonc']:[k]).forEach(c=>on?LV41.hid.add(c):LV41.hid.delete(c));layApply41()},true);
{const tl=document.querySelector('#at41 [data-a41tab="lay"]'),ti=document.querySelector('#at41 [data-a41tab="items"]');if(tl&&ti){tl.textContent='Affichage';ti.textContent='Éléments';ti.parentNode.insertBefore(ti,tl);
  tl.insertAdjacentHTML('afterend','<button type="button" role="tab" data-a41tab="ex42" aria-selected="false">Existant</button>');
  const pl=$('#at41lay');pl.insertAdjacentHTML('afterend','<div class="at41p" id="at41ex" hidden></div>');}}
document.addEventListener('click',e=>{const tb=e.target.closest('#at41 [data-a41tab]');if(!tb)return;const t=tb.dataset.a41tab;const x=$('#at41ex');if(x)x.hidden=t!=='ex42';if(t==='ex42'){$('#at41lay').hidden=true;$('#at41items').hidden=true;try{renderPm();renderFate()}catch(err){}}});
function at41ExHtml42(){return `<div class="ex42h"><p class="small">Dessinez d’abord ce qui est déjà sur place : c’est ce qui fait de l’ombre et ce sur quoi rien ne peut être posé.</p><div class="ex42q">${['obsPoly','obs','obsLine','obsHedge','obsFence','obsShrub','obsViv','path'].filter(v=>TOOLS.some(t=>t[0]===v)).map(v=>`<button type="button" data-at41v="${v}">${swatch(v,(TOOLS.find(t=>t[0]===v)||[])[2])}<span>${esc(SHORT[v]||v)}</span></button>`).join('')}</div><button type="button" class="pri" data-ex42det="1">🔎 Repérer l’existant automatiquement</button></div>`}
document.addEventListener('click',e=>{if(e.target.closest('[data-ex42det]')){try{detOpen(false)}catch(err){console.warn(err)}}});
/* l’étape suivante depuis l’atelier */
{const hb=document.querySelector('#at41 .at41hb');if(hb){const c=hb.querySelector('[data-a41="close"]');c.insertAdjacentHTML('beforebegin','<button type="button" class="cta" data-a41next42="1">Étape suivante →</button>');const sd=hb.querySelector('[data-a41="side"]');if(sd)sd.textContent='Panneau';}}
document.addEventListener('click',e=>{if(!e.target.closest('[data-a41next42]'))return;at41Close();setTimeout(()=>{if(WZ.on){const O=wzOrder(),i=O.indexOf(WZ.step);if(i>=0&&i<O.length-1)wizGo(O[i+1])}else{const r=$('#resultats')||$('#synthese');if(r)r.scrollIntoView({behavior:'smooth'})}},60)});
{const _ao42=at41Open;at41Open=function(){const was=AT41.on;_ao42();if(was||!AT41.on)return;const x=$('#at41ex');if(x){x.innerHTML=at41ExHtml42();['#pmCard','#detCard','#fateCard'].forEach(s=>{const el=$(s);if(el)at41Move(el,x)})}at41Tab42('items');document.body.classList.remove('at41side')}}
{const _as42=at41Sync;at41Sync=function(){_as42();const n=document.querySelector('[data-a41next42]');if(n){const O=WZ.on?wzOrder():[],i=O.indexOf(WZ.step);n.hidden=WZ.on&&(i<0||i>=O.length-1)}}}

/* --- 5. rien ne se pose sur l’existant --- */
function exObst42(){const O={polys:[],lines:[],pts:[]};const kept=(k,it)=>{try{return fateOf(k,it)==='keep'}catch(e){return true}};
  (S.shapes||[]).forEach(s=>{if(!kept('shapes',s)||!s.pts)return;const nm=s.name||({arbu:'le massif arbustif existant',viv:'le massif de vivaces existant'}[s.nat])||(s.kind==='obsPoly'?'un bâtiment existant':'un mur ou une haie existante');
    if(s.kind==='obsPoly'&&s.pts.length>2)O.polys.push({P:s.pts,why:nm,soft:s.nat==='arbu'||s.nat==='viv'});else if(s.pts.length>1)O.lines.push({P:s.pts,b:Math.max(0.15,(s.w||0.3)/2),why:nm})});
  (S.paths||[]).forEach(p=>{if(!isExistItem('paths',p)||!kept('paths',p)||!p.pts)return;const nm=p.name||(p.nat==='terrasse'?'la terrasse existante':'un chemin existant');if(p.pts.length>2)O.polys.push({P:p.pts,why:nm});else O.lines.push({P:p.pts,b:Math.max(0.4,(p.w||1)/2),why:nm})});
  (S.obs||[]).forEach(o=>{if(!kept('obs',o))return;if(o.type==='bat')O.pts.push({p:[o.lat,o.lng],r:Math.max(1,(o.w||8)/2),why:o.name||'un bâtiment existant',hard:1});else O.pts.push({p:[o.lat,o.lng],r:0.7,why:o.name||'le tronc d’un arbre existant',tree:1})});
  return O}
const toM42=(q,o)=>{const mp=mPer(o[0]);return[(q[1]-o[1])*mp,(q[0]-o[0])*111320]};
const fromM42=(x,y,o)=>[o[0]+y/111320,o[1]+x/mPer(o[0])];
function dLine42(q,P){const mp=mPer(q[0]),T=p=>[(p[1]-q[1])*mp,(p[0]-q[0])*111320];let d=1e9;for(let i=0;i<P.length-1;i++){const a=T(P[i]),b=T(P[i+1]),vx=b[0]-a[0],vy=b[1]-a[1],L2=vx*vx+vy*vy,t=L2?Math.max(0,Math.min(1,-(a[0]*vx+a[1]*vy)/L2)):0;d=Math.min(d,Math.hypot(a[0]+vx*t,a[1]+vy*t))}return d}
/* échantillons à l’intérieur d’une forme (ou le long d’une ligne), en mètres */
function samples42(P,closed){const o=P[0],M=P.map(p=>toM42(p,o)),out=[];
  if(!closed){for(let i=0;i<M.length-1;i++){const a=M[i],b=M[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/0.25));for(let k=0;k<=n;k++)out.push(fromM42(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n,o))}return{pts:out,cell:0.25}}
  const xs=M.map(p=>p[0]),ys=M.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);const st=Math.max(0.2,Math.sqrt((x1-x0)*(y1-y0))/45);
  for(let x=x0+st/2;x<x1;x+=st)for(let y=y0+st/2;y<y1;y+=st){const q=fromM42(x,y,o);if(inPolyLL(q,P)&&distEdge(q,P)>0.12)out.push(q)}return{pts:out,cell:st}}
/* quels éléments existants une nouvelle forme recouvre-t-elle ? */
const TREEOK42=new Set(['bed','lawns','orchards','zones','hedges','fences','vines']);
function hitsExist42(kind,it){const O=exObst42();if(!O.polys.length&&!O.lines.length&&!O.pts.length)return null;
  let P,closed=true;if(kind==='bed')P=it.ll;else if(kind==='obs')return null;else if(kind==='trees')P=it.pts;else if(kind==='fruits')P=[[it.lat,it.lng]];else P=it.pts;
  if(!P||!P.length)return null;const pt=P.length===1;if(!pt)closed=!(['hedges','fences','vines','walls41'].includes(kind)||(kind==='amen'&&P.length<3));
  const sm=pt?{pts:P,cell:0}:samples42(P,closed),cnt=new Map();const A=sm.cell*sm.cell;
  sm.pts.forEach(q=>{for(const o of O.polys){if(inPolyLL(q,o.P)&&distEdge(q,o.P)>(pt?0.05:0.15)){cnt.set(o.why,(cnt.get(o.why)||0)+1);break}}
    for(const o of O.lines){if(dLine42(q,o.P)<o.b-0.05){cnt.set(o.why,(cnt.get(o.why)||0)+1);break}}
    for(const o of O.pts){if(o.tree&&TREEOK42.has(kind)&&!pt)continue;const r=pt&&o.tree?2:o.r;if(llDist(q,o.p)<r){cnt.set(o.why,(cnt.get(o.why)||0)+1);break}}});
  for(const [why,n] of cnt){if(pt||!closed||n*A>=0.3)return why}return null}
function toast42(msg,ms,btn){const box=$('#toasts');if(!box){toast(msg);return}const d=document.createElement('div');d.className='toast toast42';d.setAttribute('role','status');d.innerHTML=`<span>${esc(msg)}</span>${btn?`<button type="button" class="tundo">${esc(btn[0])}</button>`:''}<button type="button" class="tx" aria-label="Fermer">×</button>`;
  box.appendChild(d);const kill=()=>{d.classList.add('out');setTimeout(()=>d.remove(),250)};d.querySelector('.tx').onclick=kill;if(btn)d.querySelector('.tundo').onclick=()=>{kill();btn[1]()};setTimeout(kill,ms||6000);while(box.children.length>3)box.firstElementChild.remove()}
let BLOCK42=false,TF42=false;
{const _xf42=exFate;exFate=function(){TF42=true;try{return _xf42.apply(this,arguments)}finally{TF42=false}};try{window.__p31.exFate=exFate}catch(e){}}
function reject42(why,n,b){const r=REDO41.length;BLOCK42=true;try{if(UNDO.length>b.u)undo();else if(n.kind==='bed'){S.bed=null;drawBed();itemsChanged(true)}else{const A=n.kind==='obs'?S.obs:S[n.kind];const i=A.indexOf(n.it);if(i>=0)A.splice(i,1);itemsChanged(true)}}finally{BLOCK42=false}REDO41.length=Math.min(REDO41.length,r);try{$('#toasts').innerHTML=''}catch(e){}
  toast42(`Impossible de poser cet élément sur ${why} : rien ne peut être placé sur l’existant. Dessinez-le à côté, ou indiquez dans « Que devient l’existant ? » que cet élément sera démoli ou transformé.`,8000)}
function after42(b,src){if(TF42)return;const n=newItem42(b);if(!n)return;if(curPhase()==='create'&&!isExistItem(n.kind,n.it)){const why=hitsExist42(n.kind,n.it);if(why){reject42(why,n,b);return}}
  if(src==='shape'){try{if(n.kind==='bed')return;edOpenQuiet(n.kind,n.it.id)}catch(e){}}}
{const _fs42=finishShape;finishShape=function(){if(BLOCK42)return _fs42.apply(this,arguments);const b=snapIds42();const r=_fs42.apply(this,arguments);try{after42(b,'shape')}catch(e){console.warn(e)}return r}}
{const _sc42=siteClick;siteClick=function(lat,lng){const m=S.mode;if(!['tree','fruit'].includes(m))return _sc42(lat,lng);const b=snapIds42();const r=_sc42(lat,lng);try{after42(b,'pt')}catch(e){console.warn(e)}return r}}
/* massifs existants : clairement nommés, et un massif existant peut devenir « mon nouveau massif » */
{const t=TOOLS.find(x=>x[0]==='obsViv');if(t)t[1]='Massif de vivaces existant (forme)'}
function exMassifs42(){return(S.shapes||[]).filter(s=>s.kind==='obsPoly'&&(s.nat==='viv'||s.nat==='arbu')&&s.pts&&s.pts.length>2)}
function toBed42(id){try{$('#toasts').innerHTML=''}catch(e){}const s=(S.shapes||[]).find(x=>String(x.id)===String(id));if(!s)return;pushUndo();const pts=s.pts.map(p=>p.slice());S.shapes=S.shapes.filter(x=>x!==s);const ph=S.phase;S.phase='create';const m0=S.mode;
  try{BLOCK42=true;S.mode='bed';S.drawPts=pts;S.curve=false;finishShape()}finally{BLOCK42=false}S.phase=ph;try{setMode(m0&&m0!=='bed'?m0:'site')}catch(e){}itemsChanged(true);try{renderCompo()}catch(e){}saveNow(true);toast('Ce massif est maintenant votre nouveau massif : sa composition est proposée dans les résultats.')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tobed42]');if(b){toBed42(b.dataset.tobed42);try{if(WZ.on&&WZ.step===4)recap40()}catch(err){}}});
/* l’existant dessiné alors qu’on voulait un nouveau massif : on le signale tout de suite */
{const _fs42b=finishShape;finishShape=function(){const m=S.mode,n0=(S.shapes||[]).length;const r=_fs42b.apply(this,arguments);if(['obsShrub','obsViv'].includes(m)&&S.shapes.length>n0&&S.want.has('massif')&&!S.bed){const s=S.shapes[S.shapes.length-1];
  toast42('Massif existant ajouté. S’il s’agit plutôt de votre futur massif, transformez-le en nouveau massif.',10000,['C’est mon nouveau massif',()=>toBed42(s.id)])}return r}}

/* --- 6. Mes résultats : « Liens entre aménagements » seulement s’il y a un souci ; bilan des envies remis en page --- */
const cohBad42=()=>{try{return interactions().filter(x=>x.lvl==='mid'||x.lvl==='bad'||x.lvl==='warn')}catch(e){return[]}};
{const _ss42=stepSecs;stepSecs=function(n){const s=_ss42(n);if(WZ.on&&n===4&&!cohBad42().length){const i=s.indexOf('coherence');if(i>=0)s.splice(i,1)}return s}}
{const _rc42=renderCoherence;renderCoherence=function(){_rc42();if(!WZ.on)return;const box=$('#cohBox');if(!box)return;const L=window.__inter||[];const bad=L.map((x,i)=>[x,i]).filter(([x])=>['mid','bad','warn'].includes(x.lvl)),oth=L.map((x,i)=>[x,i]).filter(([x])=>!['mid','bad','warn'].includes(x.lvl));if(!bad.length)return;
  const li=([x,i])=>`<li class="${x.lvl}"><b>${esc(x.t)}</b><br><span>${esc(x.d)}</span>${x.act?`<br><button type="button" data-coh="${i}">${esc(x.act.l)}</button>`:''}</li>`;
  box.innerHTML=`<p class="coh42">${bad.length} point${bad.length>1?'s':''} à vérifier entre vos aménagements :</p><ul class="cohlist">${bad.map(li).join('')}</ul>${oth.length?`<details class="coh42o"><summary>Autres conseils de voisinage (${oth.length})</summary><ul class="cohlist">${oth.map(li).join('')}</ul></details>`:''}`;
  const h=document.querySelector('#coherence .shead h2');if(h)h.textContent='À vérifier entre vos aménagements'}}
{const _r42b=recap40Html;recap40Html=function(){const h=_r42b();if(!h)return h;const T=document.createElement('template');T.innerHTML=h;const c=T.content.querySelector('.recap40');if(!c)return h;
  const keys=[...S.want].filter(k=>WANTS.find(x=>x[0]===k)&&WST40[k]);const rows=[...c.querySelectorAll('.r40w > li')];
  rows.forEach((li,i)=>{const k=keys[i];if(!k)return;li.dataset.k=k;const ic=li.querySelector('.r40i');if(ic)ic.insertAdjacentHTML('afterend',`<span class="r42ic" aria-hidden="true">${ico(k,22)}</span>`);
    if(k==='massif'&&li.classList.contains('todo')){const ex=exMassifs42();if(ex.length){const b=li.querySelector('.r40b');const a=areaLL(ex[0].pts);if(b)b.insertAdjacentHTML('afterbegin',`<button type="button" class="pri" data-tobed42="${ex[0].id}">Mon massif existant (${nf(a)} m²) devient le nouveau</button>`);const sm=li.querySelector('.r40t small');if(sm)sm.textContent='un massif existant est dessiné : s’il s’agit de votre projet, transformez-le en nouveau massif'}}});
  const tot=rows.filter(li=>li.dataset.k&&!['entretien','arrosage','diy','eau'].includes(li.dataset.k)),done=tot.filter(li=>li.classList.contains('ok')).length,n=tot.length,pc=n?Math.round(done/n*100):100;
  const head=c.querySelector('.r40h'),lead=head&&head.querySelector('p');const env=lead?lead.querySelector('[data-r40env]'):null;
  const R=15.9,C=2*Math.PI*R;
  if(head)head.outerHTML=`<div class="r42h"><div class="r42ht"><p class="r42k">Le bilan de votre projet</p><h3>Vos envies, et ce que nous en avons fait</h3><p class="r42lead">${n?(done===n?'Toutes vos envies ont trouvé leur place sur le terrain. Voici comment chacune a été traitée.':`${done} envie${done>1?'s':''} sur ${n} ${done>1?'sont placées':'est placée'} sur votre terrain. Pour les autres, le site peut proposer un emplacement, ou vous pouvez les dessiner.`):'Voici comment vos réponses ont été prises en compte.'}</p></div>
    <div class="r42ring" role="img" aria-label="${done} sur ${n} envies placées"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="${R}" class="r42r0"/><circle cx="18" cy="18" r="${R}" class="r42r1" stroke-dasharray="${(C*pc/100).toFixed(2)} ${C.toFixed(2)}"/></svg><b>${done}<small>/${n}</small></b><span>placées</span></div></div>`;
  const w=c.querySelector('.r40w'),hc=[...c.querySelectorAll('h4')].find(x=>/Vos choix/.test(x.textContent)),cl=c.querySelector('.r40c');
  const cols=document.createElement('div');cols.className='r42cols';const s1=document.createElement('section');s1.innerHTML='<h4>Sur votre terrain</h4>';if(w)s1.appendChild(w);cols.appendChild(s1);
  if(cl){const s2=document.createElement('section');s2.innerHTML='<h4>Vos choix pris en compte</h4>';s2.appendChild(cl);cols.appendChild(s2);if(hc)hc.remove()}
  c.appendChild(cols);if(!cl)c.classList.add('r42one');c.insertAdjacentHTML('beforeend',`<p class="r42f"><button type="button" class="linkb" data-r40env="1">Modifier mes envies</button></p>`);c.classList.add('r42');
  const d=document.createElement('div');d.appendChild(T.content.cloneNode(true));return d.innerHTML}}

/* --- 7. illustrations des bandeaux d’étape : scènes réalistes (lumière, matières, ombres, profondeur) --- */
function rng42(s){let r=s%2147483647||7;return()=>(r=(r*16807)%2147483647)/2147483647}
function defs42(p){return `<defs>
 <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FBCDF"/><stop offset=".55" stop-color="#CFE1EA"/><stop offset="1" stop-color="#F4EBDA"/></linearGradient>
 <radialGradient id="${p}sun" cx=".82" cy=".12" r=".6"><stop offset="0" stop-color="#FFF6D8" stop-opacity=".95"/><stop offset=".25" stop-color="#FFE9B0" stop-opacity=".45"/><stop offset="1" stop-color="#FFE9B0" stop-opacity="0"/></radialGradient>
 <radialGradient id="${p}vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1b2414" stop-opacity=".38"/></radialGradient>
 <radialGradient id="${p}leaf" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#9CC46A"/><stop offset=".45" stop-color="#5C8C3A"/><stop offset="1" stop-color="#2D4D22"/></radialGradient>
 <radialGradient id="${p}leafd" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#6E9E4E"/><stop offset=".5" stop-color="#3E6A2E"/><stop offset="1" stop-color="#1E3519"/></radialGradient>
 <radialGradient id="${p}leafb" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#B7C98A"/><stop offset=".55" stop-color="#7C9A55"/><stop offset="1" stop-color="#4C6537"/></radialGradient>
 <radialGradient id="${p}water" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#9FC6CF"/><stop offset=".5" stop-color="#4F8B95"/><stop offset="1" stop-color="#244E58"/></radialGradient>
 <linearGradient id="${p}lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8DB25B"/><stop offset="1" stop-color="#5E8A36"/></linearGradient>
 <linearGradient id="${p}wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#A9744A"/><stop offset=".5" stop-color="#C89262"/><stop offset="1" stop-color="#9C6941"/></linearGradient>
 <linearGradient id="${p}metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F1F3F4"/><stop offset=".45" stop-color="#A9B2B8"/><stop offset=".55" stop-color="#D9DEE1"/><stop offset="1" stop-color="#7D878E"/></linearGradient>
 <radialGradient id="${p}terra" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#E39A6B"/><stop offset=".6" stop-color="#C06A3D"/><stop offset="1" stop-color="#8A4626"/></radialGradient>
 <filter id="${p}soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
 <filter id="${p}blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>
 <filter id="${p}bk" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.4"/></filter>
 <filter id="${p}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .35  0 0 0 .55 -.18"/><feComposite in2="SourceGraphic" operator="in"/></filter>
 <filter id="${p}tex" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".05 .9" numOctaves="3" seed="9" result="n"/><feColorMatrix in="n" values="0 0 0 0 .25  0 0 0 0 .14  0 0 0 0 .06  0 0 0 .7 -.25"/><feComposite in2="SourceGraphic" operator="in"/></filter>
 <pattern id="${p}stripe" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><rect width="22" height="44" fill="#fff" opacity=".07"/></pattern>
 <pattern id="${p}tile" width="7" height="5" patternUnits="userSpaceOnUse"><rect width="7" height="5" fill="none"/><path d="M0 4.6H7" stroke="#000" stroke-opacity=".22" stroke-width=".8"/><path d="M3.5 0v4.6" stroke="#000" stroke-opacity=".12" stroke-width=".6"/></pattern>
 <pattern id="${p}plank" width="9" height="60" patternUnits="userSpaceOnUse"><rect width="9" height="60" fill="url(#${p}wood)"/><path d="M8.5 0v60" stroke="#5B3A22" stroke-opacity=".55" stroke-width="1"/><path d="M2 0 q1 30 0 60 M5 0 q-1 30 0 60" stroke="#6E4428" stroke-opacity=".18" stroke-width=".5" fill="none"/></pattern>
 <pattern id="${p}mulch" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#6B4A31"/><path d="M1 2l3 1M6 6l3-1M2 8l2 1M7 1l1 2" stroke="#3E2A1B" stroke-width="1.1"/><path d="M4 5l2 0M8 8l1 1" stroke="#9A7352" stroke-width=".9"/></pattern>
</defs>`}
/* couronne d’arbre vue de dessus : grappes de boules ombrées */
function crownTop42(p,R,x,y,r,dark){let s='';const n=9+Math.round(r/6);for(let i=0;i<n;i++){const a=R()*6.283,d=R()*r*.55,rr=r*(.38+R()*.3);s+=`<circle cx="${(x+Math.cos(a)*d).toFixed(1)}" cy="${(y+Math.sin(a)*d).toFixed(1)}" r="${rr.toFixed(1)}" fill="url(#${p}${dark?'leafd':'leaf'})"/>`}
  for(let i=0;i<n*2;i++){const a=R()*6.283,d=R()*r*.8;s+=`<circle cx="${(x-r*.2+Math.cos(a)*d*.6).toFixed(1)}" cy="${(y-r*.25+Math.sin(a)*d*.6).toFixed(1)}" r="${(1+R()*2.2).toFixed(1)}" fill="#C8E08E" opacity="${(.25+R()*.35).toFixed(2)}"/>`}return s}
/* arbre vu de face */
function treeSide42(p,R,x,y,h,dark){const w=h*.62;let s=`<ellipse cx="${x+h*.12}" cy="${y+3}" rx="${w*.7}" ry="${h*.06}" fill="#16240F" opacity=".35" filter="url(#${p}soft)"/><path d="M${x-h*.025} ${y} q${h*.01} ${-h*.3} ${-h*.03} ${-h*.5} l${h*.08} 0 q${-h*.03} ${h*.2} ${h*.0} ${h*.5}Z" fill="#5A4030"/>`;
  const cy=y-h*.64;s+=`<ellipse cx="${x}" cy="${cy+h*.06}" rx="${w*.36}" ry="${h*.2}" fill="url(#${p}leafd)"/>`;
  const CL=[];for(let c=0;c<18;c++){const a=R()*6.283,d=.35+Math.sqrt(R())*.65;CL.push([x+Math.cos(a)*d*w*.5,cy+Math.sin(a)*d*h*.27,h*(.08+R()*.05)])}CL.sort((A,B)=>B[1]-A[1]).reverse();
  for(const [ccx,ccy,cr] of CL){
    s+=`<circle cx="${ccx.toFixed(1)}" cy="${(ccy+cr*.25).toFixed(1)}" r="${cr.toFixed(1)}" fill="url(#${p}leafd)"/>`;
    for(let k=0;k<16;k++){const b=R()*6.283,e=Math.sqrt(R())*cr*.85;const lx=ccx+Math.cos(b)*e,ly=ccy+Math.sin(b)*e*.8-cr*.12,lr=h*(.025+R()*.025);s+=`<circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="${lr.toFixed(1)}" fill="url(#${p}${dark?'leafd':(ly<ccy-cr*.2&&lx<ccx?'leafb':'leaf')})"/>`}}
  for(let i=0;i<60;i++){const a=R()*6.283,d=Math.sqrt(R());s+=`<circle cx="${(x-w*.15+Math.cos(a)*d*w*.3).toFixed(1)}" cy="${(cy-h*.14+Math.sin(a)*d*h*.14).toFixed(1)}" r="${(h*.006+R()*h*.008).toFixed(1)}" fill="#E2F0B0" opacity="${(.25+R()*.4).toFixed(2)}"/>`}
  return s}
function shrub42(p,R,x,y,w,h,g){let s=`<ellipse cx="${x+w*.15}" cy="${y+2}" rx="${w*.6}" ry="${h*.12}" fill="#1a2a12" opacity=".35" filter="url(#${p}soft)"/>`;for(let i=0;i<9;i++){const a=Math.PI+R()*Math.PI,d=Math.sqrt(R());s+=`<circle cx="${(x+Math.cos(a)*d*w*.42).toFixed(1)}" cy="${(y-h*.35+Math.sin(a)*d*h*.5).toFixed(1)}" r="${(h*(.28+R()*.18)).toFixed(1)}" fill="url(#${p}${g||'leaf'})"/>`}return s}
function perennial42(p,R,x,y,h,col,kind){let s='';if(kind==='grass'){for(let i=0;i<16;i++){const dx=(R()-.5)*h*.9,hh=h*(.7+R()*.3);s+=`<path d="M${x+dx*.15} ${y} Q${x+dx*.45} ${y-hh*.6} ${x+dx} ${y-hh}" stroke="${R()<.5?'#B8B06E':'#9AA35C'}" stroke-width="1.3" fill="none" opacity=".9"/>`;if(R()<.5)s+=`<ellipse cx="${x+dx}" cy="${y-hh}" rx="1.6" ry="5" fill="#E8DDB2" opacity=".85" transform="rotate(${(dx/h*40).toFixed(0)} ${x+dx} ${y-hh})"/>`}return s}
  s+=`<ellipse cx="${x}" cy="${y-h*.25}" rx="${h*.42}" ry="${h*.3}" fill="url(#${p}leafd)"/>`;
  if(kind==='spike'){for(let i=0;i<7;i++){const xx=x+(R()-.5)*h*.6,hh=h*(.75+R()*.3);s+=`<path d="M${xx} ${y-h*.3}V${y-hh}" stroke="#4E6B35" stroke-width="1.2"/>`;for(let k=0;k<7;k++)s+=`<ellipse cx="${xx+(k%2?1.4:-1.4)}" cy="${y-hh+k*h*.07}" rx="1.9" ry="2.6" fill="${col}" opacity="${(.75+R()*.25).toFixed(2)}"/>`}return s}
  if(kind==='umbel'){for(let i=0;i<4;i++){const xx=x+(R()-.5)*h*.7,yy=y-h*(.7+R()*.3);s+=`<path d="M${x} ${y-h*.3}L${xx} ${yy}" stroke="#4E6B35" stroke-width="1"/>`;for(let k=0;k<10;k++)s+=`<circle cx="${(xx+(R()-.5)*h*.22).toFixed(1)}" cy="${(yy+(R()-.5)*h*.06).toFixed(1)}" r="1.8" fill="${col}"/>`}return s}
  for(let i=0;i<6;i++){const xx=x+(R()-.5)*h*.8,yy=y-h*(.55+R()*.45),r=h*.07;s+=`<path d="M${x} ${y-h*.3}Q${(x+xx)/2} ${yy+h*.2} ${xx} ${yy}" stroke="#4E6B35" stroke-width="1" fill="none"/><circle cx="${xx}" cy="${yy}" r="${r*1.3}" fill="${col}"/><circle cx="${xx}" cy="${yy}" r="${r*.55}" fill="#7A4A1E"/>`}return s}
function coneflower42(x,y,s,c,ang){let o=`<g transform="translate(${x} ${y}) rotate(${ang||0}) scale(${s})"><g transform="scale(1 .62)">`;for(let i=0;i<14;i++){const a=i*25.7+(i%2)*6,dr=Math.sin(a*Math.PI/180)>0?1.15:.85;
    o+=`<g transform="rotate(${a})"><path d="M2 0 C8 -5 22 -6 ${30*dr} 1 C22 7 8 6 2 0Z" fill="${c}"/><path d="M4 0 C12 -1.5 20 -1 ${27*dr} 1" stroke="#fff" stroke-opacity=".28" stroke-width="1.2" fill="none"/><path d="M2 0 C8 4 20 5 ${30*dr} 1" stroke="#000" stroke-opacity=".12" stroke-width="1" fill="none"/></g>`}
  o+=`</g><ellipse cy="-2" rx="9.5" ry="8" fill="#6E3A14"/><ellipse cy="-3" rx="8.5" ry="7" fill="#C8662A"/>`;for(let i=0;i<22;i++){const a=i*2.4,r=1+i*.33;o+=`<circle cx="${(Math.cos(a)*r).toFixed(1)}" cy="${(-3+Math.sin(a)*r*.8).toFixed(1)}" r=".9" fill="${i%3?'#E89A44':'#7A3A12'}"/>`}return o+`</g>`}
function sceneTop42(p){const R=rng42(11);let s=`${defs42(p)}<rect width="640" height="400" fill="#71904F"/><rect width="640" height="400" fill="#000" filter="url(#${p}grain)" opacity=".5"/>`;
  /* parcelles voisines, route */
  s+=`<path d="M0 352 L640 300 V400 H0Z" fill="#8A8D86"/><path d="M0 352 L640 300" stroke="#E9E4D6" stroke-width="3" opacity=".7"/><path d="M0 376 L640 326" stroke="#F4F1E8" stroke-width="2" stroke-dasharray="22 18" opacity=".6"/>`;
  const plot='M70 40 L560 18 L604 290 L92 336Z';s+=`<path d="${plot}" fill="url(#${p}lawn)"/><path d="${plot}" fill="url(#${p}stripe)"/>`;
  /* maison : toit en tuiles, deux pans, ombre portée */
  s+=`<path d="M248 70 L408 62 L416 168 L256 176Z" transform="translate(16 12)" fill="#16220F" opacity=".45" filter="url(#${p}soft)"/><path d="M248 70 L408 62 L412 116 L252 124Z" fill="#9C4E35"/><path d="M248 70 L408 62 L412 116 L252 124Z" fill="url(#${p}tile)"/><path d="M252 124 L412 116 L416 168 L256 176Z" fill="#7A3A27"/><path d="M252 124 L412 116 L416 168 L256 176Z" fill="url(#${p}tile)"/><path d="M252 124 L412 116" stroke="#C9826A" stroke-width="2.2"/><rect x="300" y="84" width="16" height="14" fill="#5E5E5E" transform="rotate(-3 308 91)"/>`;
  /* terrasse en bois */
  s+=`<path d="M262 182 L392 176 L396 230 L266 236Z" fill="url(#${p}plank)"/><path d="M262 182 L392 176 L396 230 L266 236Z" fill="none" stroke="#5B3A22" stroke-width="1.5"/><path d="M262 182 L392 176" stroke="#2a1a10" stroke-opacity=".35" stroke-width="6" filter="url(#${p}soft)"/>`;
  /* table et chaises */
  s+=`<ellipse cx="336" cy="210" rx="17" ry="12" fill="#F2EEE6"/><ellipse cx="339" cy="213" rx="17" ry="12" fill="#000" opacity=".18" filter="url(#${p}soft)"/>`;
  /* pas japonais vers la mare */
  [[300,250],[278,266],[252,280],[228,290]].forEach(([x,y],i)=>{s+=`<ellipse cx="${x+2}" cy="${y+2}" rx="9" ry="6" fill="#000" opacity=".25" filter="url(#${p}soft)"/><ellipse cx="${x}" cy="${y}" rx="9" ry="6" fill="#CFC7B8"/><ellipse cx="${x-2}" cy="${y-1.5}" rx="5" ry="3" fill="#E6E0D4"/>`});
  /* mare naturelle */
  const pond='M150 252 C170 230 222 232 232 258 C244 284 214 310 182 306 C148 302 128 276 150 252Z';
  s+=`<path d="${pond}" fill="#6A5A3C" transform="translate(0 3)"/><path d="${pond}" fill="url(#${p}water)"/><path d="M168 256 C184 248 204 250 214 258" stroke="#E6F2F2" stroke-width="2.2" opacity=".5" fill="none"/>`;
  [[176,282,7],[196,290,6],[205,270,5]].forEach(([x,y,r])=>{s+=`<path d="M${x} ${y} m-${r} 0 a${r} ${r*.75} 0 1 0 ${r*2} 0 a${r} ${r*.75} 0 1 0 -${r*2} 0Z M${x} ${y} l${r} -2" fill="#5F8F3E" stroke="#3E6A2E" stroke-width=".6"/>`});s+=`<circle cx="199" cy="288" r="2.6" fill="#F6E3EC"/>`;
  for(let i=0;i<18;i++){const a=i/18*6.283;s+=`<circle cx="${(190+Math.cos(a)*48).toFixed(1)}" cy="${(272+Math.sin(a)*34).toFixed(1)}" r="${(3+R()*3).toFixed(1)}" fill="${R()<.5?'#5C8A3A':'#7FA654'}"/>`}
  /* massif de vivaces paillé */
  const bed='M430 196 C470 186 540 190 566 214 C578 238 548 262 506 256 C470 250 446 240 430 226 C420 214 420 202 430 196Z';
  s+=`<path d="${bed}" fill="url(#${p}mulch)"/><path d="${bed}" fill="none" stroke="#3E2A1B" stroke-opacity=".5" stroke-width="2"/>`;
  const cols=['#C9567A','#8E6CC4','#F2C14E','#F4F1EA','#E0743A','#B04A8C'];
  for(let i=0;i<40;i++){let x,y,k=0;do{x=432+R()*134;y=192+R()*66;k++}while(k<20&&!((x-498)**2/70**2+(y-226)**2/30**2<1));s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(4+R()*4).toFixed(1)}" fill="url(#${p}leafd)"/>`;if(R()<.7)for(let k2=0;k2<4;k2++)s+=`<circle cx="${(x+(R()-.5)*7).toFixed(1)}" cy="${(y+(R()-.5)*7).toFixed(1)}" r="1.6" fill="${cols[i%cols.length]}"/>`}
  /* potager en carrés */
  [[96,96],[96,140],[150,92],[150,136]].forEach(([x,y])=>{s+=`<rect x="${x+3}" y="${y+3}" width="44" height="34" fill="#000" opacity=".25" filter="url(#${p}soft)"/><rect x="${x}" y="${y}" width="44" height="34" fill="#7A5638" stroke="#C79A6A" stroke-width="3"/>`;for(let r=0;r<4;r++)for(let c=0;c<6;c++)s+=`<circle cx="${x+6+c*6.4}" cy="${y+7+r*7}" r="${(2+R()*1.3).toFixed(1)}" fill="${r%2?'#7DB04B':'#4E8A35'}"/>`});
  /* haie de limite */
  for(let i=0;i<30;i++){const t=i/29,x=70+(560-70)*t,y=40+(18-40)*t;s+=`<circle cx="${x+4}" cy="${y+6}" r="10" fill="#000" opacity=".22" filter="url(#${p}soft)"/><circle cx="${x}" cy="${y}" r="${(8+R()*3).toFixed(1)}" fill="url(#${p}leafd)"/>`}
  /* arbres avec ombres portées */
  [[512,84,34],[140,206,26],[540,262,22],[470,140,16]].forEach(([x,y,r],i)=>{s+=`<ellipse cx="${x+r*.9}" cy="${y+r*.7}" rx="${r*1.05}" ry="${r*.85}" fill="#0E1A0A" opacity=".42" filter="url(#${p}soft)"/>`+crownTop42(p,R,x,y,r,i===2)});
  /* surcouches de plan : limite, cote, nord */
  s+=`<path d="${plot}" fill="none" stroke="#FFFDF5" stroke-width="2.4" stroke-dasharray="10 7"/><g font-family="Inter,system-ui,sans-serif" font-size="12" fill="#FFFDF5"><path d="M92 352 L604 306" stroke="#FFFDF5" stroke-width="1.2"/><path d="M92 346v12M604 300v12" stroke="#FFFDF5" stroke-width="1.2"/><g transform="translate(330 326) rotate(-5)"><rect x="-32" y="-10" width="64" height="19" rx="9.5" fill="#1F3D2B" opacity=".8"/><text y="4" text-anchor="middle" font-weight="700">23,40 m</text></g></g>
   <g transform="translate(600 52)"><circle r="17" fill="#FFFDF5" opacity=".92"/><path d="M0 -12 L6 8 L0 4 L-6 8Z" fill="#1F3D2B"/><text y="-20" font-size="11" text-anchor="middle" font-family="Inter,sans-serif" fill="#FFFDF5" font-weight="700">N</text></g>
   <path d="M60 30 Q330 -40 610 40" stroke="#FFD36E" stroke-width="2" stroke-dasharray="3 6" fill="none" opacity=".9"/><circle cx="470" cy="10" r="7" fill="#FFD36E"/>`;
  return s+`<rect width="640" height="400" fill="url(#${p}vig)"/>`}
function sceneFlowers42(p){const R=rng42(5);let s=`${defs42(p)}<rect width="640" height="400" fill="url(#${p}sky)"/><rect width="640" height="400" fill="url(#${p}sun)"/>`;
  s+=`<g filter="url(#${p}blur)">`;for(let i=0;i<26;i++)s+=`<circle cx="${(R()*640).toFixed(0)}" cy="${(150+R()*120).toFixed(0)}" r="${(30+R()*50).toFixed(0)}" fill="${['#5B8240','#3F6A33','#7FA65A','#4E7A3A'][i%4]}" opacity=".9"/>`;
  for(let i=0;i<18;i++)s+=`<circle cx="${(R()*640).toFixed(0)}" cy="${(120+R()*140).toFixed(0)}" r="${(6+R()*12).toFixed(0)}" fill="${['#F2D7E3','#FFF3C9','#E9D9F7'][i%3]}" opacity=".55"/>`;s+=`</g>`;
  s+=`<rect y="250" width="640" height="150" fill="#3E5F2C"/><g filter="url(#${p}bk)">`;for(let i=0;i<22;i++)s+=perennial42(p,R,20+i*29+R()*10,300+R()*12,70+R()*30,['#B69AD8','#F2C14E','#E7A0BD','#F4F1EA'][i%4],['grass','spike','umbel','daisy'][i%4]);s+=`</g>`;
  for(let i=0;i<70;i++){const x=R()*640,h=120+R()*120,dx=(R()-.5)*60;s+=`<path d="M${x.toFixed(0)} 400 Q${(x+dx*.4).toFixed(0)} ${(400-h*.6).toFixed(0)} ${(x+dx).toFixed(0)} ${(400-h).toFixed(0)}" stroke="${['#6E8F45','#8BA65A','#A9B56C','#55783A'][i%4]}" stroke-width="${(1+R()*1.6).toFixed(1)}" fill="none" opacity=".9"/>`}
  [[120,215,1.25,'#D5638C',-8],[210,262,1.0,'#C9567A',6],[292,198,1.45,'#E07BA3',-4],[392,250,1.1,'#D5638C',10],[468,206,1.35,'#C24E73',-12],[560,248,1.05,'#E58AB0',4]].forEach(([x,y,sc,c,a])=>{s+=`<path d="M${x} ${y+6} Q${x+8} ${y+80} ${x-4} 400" stroke="#4D6E34" stroke-width="${(3*sc).toFixed(1)}" fill="none"/><path d="M${x+2} ${y+120} q22 -14 40 -6 q-20 14 -40 6Z" fill="#5C8040"/>`+coneflower42(x,y,sc,c,a)});
  [[50,190],[350,170],[610,200],[250,150]].forEach(([x,y])=>{for(let k=0;k<12;k++)s+=`<ellipse cx="${x+(k%2?2.4:-2.4)}" cy="${y+k*7}" rx="3.2" ry="4.2" fill="#7E5BB8" opacity=".95"/>`;s+=`<path d="M${x} ${y}V400" stroke="#4D6E34" stroke-width="2.4"/>`});
  s+=`<g transform="translate(420 150) rotate(-14)"><path d="M0 0 C-16 -20 -34 -10 -22 6 C-14 14 -4 8 0 0Z" fill="#E98A2A"/><path d="M0 0 C16 -20 34 -10 22 6 C14 14 4 8 0 0Z" fill="#F09A35"/><path d="M0 0 C-10 8 -18 20 -8 22 C-2 20 0 10 0 0Z M0 0 C10 8 18 20 8 22 C2 20 0 10 0 0Z" fill="#D9771F"/><path d="M-22 -4 l6 2 M22 -4 l-6 2" stroke="#2b1a0a" stroke-width="2"/><ellipse rx="1.6" ry="10" fill="#2b1a0a"/></g>`;
  return s+`<rect width="640" height="400" fill="#000" filter="url(#${p}grain)" opacity=".35"/><rect width="640" height="400" fill="url(#${p}vig)"/>`}
function sceneGarden42(p){const R=rng42(23);let s=`${defs42(p)}<rect width="640" height="400" fill="url(#${p}sky)"/><rect width="640" height="400" fill="url(#${p}sun)"/>`;
  s+=`<g filter="url(#${p}blur)" opacity=".85">`;for(let i=0;i<16;i++)s+=`<circle cx="${(i*42+R()*20).toFixed(0)}" cy="${(150+R()*30).toFixed(0)}" r="${(34+R()*30).toFixed(0)}" fill="${['#7C9B6A','#6B8C5E','#8EA77A'][i%3]}"/>`;s+=`</g>`;
  /* façade enduite avec fenêtre */
  s+=`<rect x="420" y="70" width="240" height="190" fill="#EDE3D2"/><rect x="420" y="70" width="240" height="190" fill="#000" filter="url(#${p}grain)" opacity=".25"/><path d="M410 70 L660 50 V70Z" fill="#7A3A27"/><rect x="470" y="110" width="70" height="90" fill="#3D4B55"/><path d="M470 110 l70 0 l-46 90 l-24 0Z" fill="#9FB7C6" opacity=".45"/><rect x="470" y="110" width="70" height="90" fill="none" stroke="#F7F4EE" stroke-width="5"/><path d="M505 110v90M470 155h70" stroke="#F7F4EE" stroke-width="3"/><rect x="420" y="250" width="240" height="12" fill="#B8AE9C"/>`;
  /* pelouse en perspective */
  s+=`<path d="M0 240 C200 228 420 236 640 250 V400 H0Z" fill="url(#${p}lawn)"/>`;for(let i=0;i<9;i++)s+=`<path d="M${-200+i*130} 400 L${250+i*22} 238 L${262+i*22} 238 L${-120+i*130} 400Z" fill="#fff" opacity="${i%2?.05:0}"/>`;
  /* ombre portée de l’arbre sur la pelouse */
  s+=`<ellipse cx="190" cy="318" rx="150" ry="26" fill="#1E3015" opacity=".35" filter="url(#${p}blur)"/>`;
  /* massif en courbe : paillage, étagement */
  const bed='M60 262 C160 246 330 250 470 262 C520 268 540 286 520 296 C420 312 230 306 110 300 C60 296 40 276 60 262Z';s+=`<path d="${bed}" fill="url(#${p}mulch)"/><path d="M110 300 C230 306 420 312 520 296" stroke="#C8BFA9" stroke-width="5" fill="none"/>`;
  [[110,272,50,46,'leafd'],[220,266,60,58,'leaf'],[360,268,56,50,'leafb'],[460,276,44,40,'leafd']].forEach(([x,y,w,h,g])=>{s+=shrub42(p,R,x,y,w,h,g)});
  for(let i=0;i<16;i++){const x=80+i*28+R()*10,y=290+R()*8;s+=perennial42(p,R,x,y,30+R()*18,['#B69AD8','#E7A0BD','#F2C14E','#F4F1EA','#C9567A'][i%5],['spike','daisy','grass','umbel'][i%4])}
  s+=treeSide42(p,R,150,262,230,false);
  /* banc et pas japonais */
  s+=`<g><ellipse cx="560" cy="336" rx="60" ry="8" fill="#000" opacity=".25" filter="url(#${p}soft)"/><rect x="500" y="300" width="118" height="10" rx="2" fill="url(#${p}wood)"/><rect x="500" y="284" width="118" height="8" rx="2" fill="url(#${p}wood)"/><rect x="508" y="310" width="6" height="24" fill="#4A3424"/><rect x="604" y="310" width="6" height="24" fill="#4A3424"/></g>`;
  [[330,380,40,10],[300,346,30,8],[278,322,22,6],[262,306,16,4.5]].forEach(([x,y,rx,ry])=>{s+=`<ellipse cx="${x+2}" cy="${y+2}" rx="${rx}" ry="${ry}" fill="#000" opacity=".25" filter="url(#${p}soft)"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#CFC7B8"/>`});
  for(let i=0;i<90;i++){const x=R()*640,y=330+R()*70;s+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} l${((R()-.5)*4).toFixed(1)} -${(4+R()*6).toFixed(1)}" stroke="#4F7A2E" stroke-width="1" opacity=".55"/>`}
  return s+`<rect width="640" height="400" fill="#000" filter="url(#${p}grain)" opacity=".3"/><rect width="640" height="400" fill="url(#${p}vig)"/>`}
function sceneDesk42(p){const R=rng42(3);let s=`${defs42(p)}<rect width="640" height="400" fill="#A87A52"/>`;for(let i=0;i<6;i++)s+=`<rect x="0" y="${i*68}" width="640" height="66" fill="${['#B5865C','#A27149','#B07F55'][i%3]}"/><rect x="0" y="${i*68}" width="640" height="66" fill="#000" filter="url(#${p}tex)" opacity=".7"/><path d="M0 ${i*68+66}H640" stroke="#4A2E1A" stroke-width="2" opacity=".6"/>`;
  /* plan imprimé */
  s+=`<g transform="rotate(-6 250 200)"><rect x="96" y="66" width="320" height="250" fill="#000" opacity=".35" filter="url(#${p}soft)" transform="translate(8 10)"/><rect x="96" y="66" width="320" height="250" fill="#FBF8F1"/><g transform="translate(110 80) scale(.46)">${sceneTop42(p+'m').replace(/<defs>[\s\S]*?<\/defs>/,'').replace(/url\(#([a-z0-9]+?)(sky|sun|vig|leaf|leafd|leafb|water|lawn|wood|metal|terra|soft|blur|bk|grain|tex|stripe|tile|plank|mulch)\)/g,`url(#${p}$2)`)}</g>
   <rect x="110" y="270" width="292" height="34" fill="#FBF8F1"/><text x="118" y="290" font-family="Fraunces,Georgia,serif" font-size="15" fill="#1F3D2B">Plan d’aménagement</text><text x="118" y="302" font-family="Inter,sans-serif" font-size="8.5" fill="#6A6A60">Échelle 1/100 · Plantania</text><rect x="330" y="278" width="62" height="20" fill="none" stroke="#1F3D2B"/><text x="361" y="292" text-anchor="middle" font-family="Inter,sans-serif" font-size="8" fill="#1F3D2B">N° 01</text></g>`;
  /* crayon */
  s+=`<g transform="rotate(32 480 90)"><rect x="390" y="86" width="160" height="12" fill="#000" opacity=".3" filter="url(#${p}soft)" transform="translate(4 6)"/><rect x="400" y="84" width="140" height="11" fill="#E9B83A"/><rect x="400" y="84" width="140" height="4" fill="#F5D272"/><path d="M540 84 l18 5.5 l-18 5.5Z" fill="#E7C9A0"/><path d="M553 88 l5 1.5 l-5 1.5Z" fill="#333"/><rect x="392" y="84" width="10" height="11" fill="#C7C7C7"/></g>`;
  /* transplantoir */
  s+=`<g transform="rotate(-28 520 300)"><path d="M444 296 h70" stroke="#000" stroke-width="16" opacity=".25" filter="url(#${p}soft)" transform="translate(6 8)"/><rect x="430" y="289" width="80" height="15" rx="7" fill="url(#${p}wood)"/><rect x="506" y="292" width="16" height="9" fill="#8E9AA2"/><path d="M520 282 C560 280 600 288 612 296 C600 304 560 312 520 310Z" fill="url(#${p}metal)"/><path d="M528 296 H600" stroke="#6E7A82" stroke-width="1.2"/></g>`;
  /* pot et semis */
  s+=`<ellipse cx="548" cy="118" rx="50" ry="48" fill="#000" opacity=".3" filter="url(#${p}soft)" transform="translate(8 10)"/><circle cx="548" cy="118" r="48" fill="url(#${p}terra)"/><circle cx="548" cy="118" r="38" fill="#4A3324"/><circle cx="548" cy="118" r="38" fill="#000" filter="url(#${p}grain)" opacity=".5"/>`;
  [0,72,144,216,288,36,180].forEach((a,i)=>{const L=i>4?18:30;s+=`<g transform="translate(548 118) rotate(${a})"><path d="M0 0 C${L*.25} -${L*.3} ${L*.75} -${L*.32} ${L} 0 C${L*.75} ${L*.32} ${L*.25} ${L*.3} 0 0Z" fill="${i>4?'#8CC456':'#5D9A3B'}"/><path d="M0 0 C${L*.25} -${L*.3} ${L*.75} -${L*.32} ${L} 0" fill="#B7DE8A" opacity=".35"/><path d="M1 0H${L*.9}" stroke="#3E6A2E" stroke-width=".9"/></g>`});s+=`<circle cx="548" cy="118" r="3" fill="#6E9A3E"/>`;
  /* sachet de graines */
  s+=`<g transform="rotate(10 120 330)"><rect x="40" y="300" width="96" height="120" fill="#000" opacity=".3" filter="url(#${p}soft)" transform="translate(6 8)"/><rect x="40" y="300" width="96" height="120" fill="#F3EBDD"/><rect x="48" y="312" width="80" height="60" fill="#6E9A5A"/>${coneflower42(88,342,.8,'#D5638C',0)}<text x="88" y="390" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="11" fill="#1F3D2B">Échinacée</text></g>`;
  return s+`<rect width="640" height="400" fill="url(#${p}vig)"/>`}
function ill42(k,p){p=p||'i42'+k;const b=k==='plan'?sceneTop42(p):k==='fleurs'?sceneFlowers42(p):k==='massif'?sceneGarden42(p):sceneDesk42(p);return `<svg viewBox="0 0 640 400" class="ill42" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><g class="sh41-l2">${b}</g></svg>`}
shSvg41=function(k){return ill42(k)};
try{sh41()}catch(e){}

/* --- 8. rendu réaliste : matières sur le plan (bois, dalles, eau, gazon, fleurs), vignettes des propositions --- */
try{S.real42off=localStorage.getItem('plantania:real42')==='off'}catch(e){S.real42off=false}
function pats42(p){const R=rng42(17);let flowers='';for(let i=0;i<14;i++){const x=(R()*60).toFixed(1),y=(R()*60).toFixed(1);flowers+=`<circle cx="${x}" cy="${y}" r="${(5+R()*4).toFixed(1)}" fill="${['#3E6A2E','#4F7F37','#2F5626'][i%3]}"/>`;if(R()<.75)flowers+=`<circle cx="${x}" cy="${y}" r="2.2" fill="${['#D5638C','#8E6CC4','#F2C14E','#F4F1EA','#E0743A'][i%5]}"/>`}
  let grav='';for(let i=0;i<60;i++)grav+=`<circle cx="${(R()*40).toFixed(1)}" cy="${(R()*40).toFixed(1)}" r="${(.8+R()*1.4).toFixed(1)}" fill="${['#BFB5A3','#9E9482','#D8D0C0','#867C6C'][i%4]}"/>`;
  let mead='';for(let i=0;i<40;i++)mead+=`<circle cx="${(R()*60).toFixed(1)}" cy="${(R()*60).toFixed(1)}" r="${(1+R()*1.2).toFixed(1)}" fill="${['#F4F1EA','#F2C14E','#B69AD8','#E06A6A','#7FA654','#5E8A36'][i%6]}"/>`;
  let crowns='';for(let i=0;i<5;i++)crowns+=`<circle cx="${(R()*80).toFixed(0)}" cy="${(R()*80).toFixed(0)}" r="${(14+R()*10).toFixed(0)}" fill="url(#${p}cr)"/>`;
  return `<radialGradient id="${p}cr" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#7DAA4F"/><stop offset="1" stop-color="#2D4D22"/></radialGradient>
  <linearGradient id="${p}wg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#A9744A"/><stop offset=".5" stop-color="#C89262"/><stop offset="1" stop-color="#9C6941"/></linearGradient>
  <pattern id="${p}wood" width="200" height="15" patternUnits="userSpaceOnUse"><rect width="200" height="15" fill="#B07B4E"/><rect y="0" width="120" height="14" fill="#BC8656"/><rect x="120" width="80" height="14" fill="#A8734A"/><path d="M0 14.5H200M120 0v14" stroke="#4E3220" stroke-width="1.2"/><path d="M10 5h60M80 9h30M130 6h50" stroke="#7A4E2E" stroke-opacity=".35" stroke-width=".6"/></pattern>
  <pattern id="${p}pave" width="80" height="40" patternUnits="userSpaceOnUse"><rect width="80" height="40" fill="#8F877A"/><rect x="1" y="1" width="38" height="18" fill="#C9C1B1"/><rect x="41" y="1" width="38" height="18" fill="#BDB5A4"/><rect x="-19" y="21" width="38" height="18" fill="#C4BBAA"/><rect x="21" y="21" width="38" height="18" fill="#D2CABB"/><rect x="61" y="21" width="38" height="18" fill="#C4BBAA"/></pattern>
  <pattern id="${p}grav" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#CBC2AF"/>${grav}</pattern>
  <pattern id="${p}water" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="#3F7F8C"/><path d="M0 20 q10 -5 20 0 t20 0 t20 0 t20 0 M0 50 q10 -5 20 0 t20 0 t20 0 t20 0" stroke="#A7D3DA" stroke-opacity=".45" stroke-width="1.6" fill="none"/></pattern>
  <pattern id="${p}pool" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#3BB3C9"/><path d="M0 12 C12 4 18 22 30 14 S48 4 60 12 M0 42 C10 34 22 50 32 42 S50 34 60 44 M14 0 C8 20 22 36 16 60 M44 0 C50 22 38 38 46 60" stroke="#D6F6FA" stroke-opacity=".5" stroke-width="1.3" fill="none"/></pattern>
  <pattern id="${p}lawn" width="200" height="200" patternUnits="userSpaceOnUse"><rect width="200" height="200" fill="#6E9A42"/><rect width="100" height="200" fill="#7DAA4E"/></pattern>
  <pattern id="${p}mead" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#86A456"/>${mead}</pattern>
  <pattern id="${p}bed" width="150" height="150" patternUnits="userSpaceOnUse"><g transform="scale(2.5)"><rect width="60" height="60" fill="#6B4A31"/>${flowers}</g></pattern>
  <pattern id="${p}veg" width="40" height="30" patternUnits="userSpaceOnUse"><rect width="40" height="30" fill="#6E4C33"/>${[5,15,25,35].map(x=>`<circle cx="${x}" cy="8" r="4" fill="#5E9A3B"/><circle cx="${x+2}" cy="23" r="3.4" fill="#86B84F"/>`).join('')}</pattern>
  <pattern id="${p}hedge" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#2F5626"/><circle cx="8" cy="8" r="8" fill="#4E7F37"/><circle cx="22" cy="20" r="9" fill="#3E6A2E"/><circle cx="6" cy="24" r="5" fill="#6A9A48"/></pattern>
  <pattern id="${p}forest" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="#3E5F2C"/>${crowns}</pattern>`}
document.body.insertAdjacentHTML('beforeend',`<svg id="tx42defs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>${pats42('m42')}${pats42('t42')}</defs></svg>`);
function texScale42(){const z=map&&map.getZoom?map.getZoom():19,lat=S.lat||50;const ppm=256*Math.pow(2,z)/(40075016.686*Math.cos(lat*Math.PI/180));document.querySelectorAll('#tx42defs pattern[id^="m42"]').forEach(p=>p.setAttribute('patternTransform',`scale(${Math.max(.24,ppm/100).toFixed(4)})`))}
document.querySelectorAll('#tx42defs pattern[id^="t42"]').forEach(p=>p.setAttribute('patternTransform','scale(.35)'));
const TXK42={lawns:'lawn',ponds:'water',potagers:'veg',orchards:'mead',hedges:'hedge',taluses:'mead'};
function texOf42(kind,it){if(kind==='amen'&&it){if(it.kind==='piscine')return'pool';const m=String((it.opts&&(it.opts.mat||it.opts.amat))||it.mat||'');if(it.kind==='terrasse')return/bois|wood|composite|ipe|pin/i.test(m)||!m?'wood':'pave';return/grav|stabil|copeau/i.test(m)?'grav':'pave'}
  if(kind==='zones'&&it)return it.kind==='foret'?'forest':it.kind==='noue'||it.kind==='pluie'?'mead':'mead';if(kind==='lawns'&&it&&/prair|fleur/i.test(String(it.type||it.lt||'')))return'mead';return TXK42[kind]||null}
function tex42(l,t,op,line){const el=l&&(l._path||(l.getElement&&l.getElement()));if(!el||!t)return;if(S.real42off){el.style.fill='';el.style.fillOpacity='';el.style.stroke='';el.classList.remove('tx42');return}
  if(line)el.style.stroke=`url(#m42${t})`;else{el.style.fill=`url(#m42${t})`;el.style.fillOpacity=String(op||.92)}el.classList.add('tx42')}
{const _hk42=hook;hook=function(l,kind,id,label){const r=_hk42(l,kind,id,label);try{l.__k42=kind;l.__i42=id}catch(e){}return r}}
function real42Apply(){texScale42();try{itemsLayer.eachLayer(l=>{if(!l.__k42)return;const it=itemOf(l.__k42,l.__i42);const t=texOf42(l.__k42,it);if(t)tex42(l,t,.9,['hedges','vines','fences'].includes(l.__k42))})}catch(e){}
  try{let first=true;bedLayer.eachLayer(l=>{if(first&&l.getLatLngs){tex42(l,'bed',.95);first=false}})}catch(e){}
  try{if(PROP19){const P=PROP19.props.filter(p=>!p.off);let i=0;propLayer.eachLayer(l=>{if(!l.getLatLngs)return;const p=P[i++];if(!p)return;const t=propTex42(p);if(t)tex42(l,t,.72,p.k==='hedge')})}}catch(e){}}
function propTex42(p){const k=p.k||'',l=String(p.lab||'');if(/piscine/i.test(l)||k==='piscine')return'pool';if(/terrasse/i.test(l))return'wood';if(/allée|allee/i.test(l))return'grav';if(k==='pond'||/mare/i.test(l))return'water';if(k==='potager'||/potager/i.test(l))return'veg';if(k==='lawn'||/pelouse/i.test(l))return'lawn';if(k==='hedge'||/haie/i.test(l))return'hedge';if(k==='orchard'||/verger/i.test(l))return'mead';if(/forêt|foret/i.test(l))return'forest';if(k==='bed'||/massif/i.test(l))return'bed';return'mead'}
{const _di42=drawItems;drawItems=function(){const r=_di42.apply(this,arguments);try{real42Apply()}catch(e){}return r}}
{const _db42=drawBed;drawBed=function(){const r=_db42.apply(this,arguments);try{real42Apply()}catch(e){}return r}}
{const _dp42=drawProps;drawProps=function(){const r=_dp42.apply(this,arguments);try{real42Apply()}catch(e){}return r}}
try{map.on&&map.on('zoomend',texScale42)}catch(e){}
/* vignettes réalistes dans la liste des propositions */
function thumb42(t,p){const ob={wood:'<ellipse cx="40" cy="22" rx="9" ry="6" fill="#F2EEE6"/><ellipse cx="42" cy="24" rx="9" ry="6" fill="#000" opacity=".18"/>',pool:'<rect x="3" y="3" width="58" height="38" rx="3" fill="none" stroke="#EDE6D8" stroke-width="4"/>',water:'<ellipse cx="22" cy="26" rx="6" ry="4" fill="#5F8F3E"/><circle cx="23" cy="25" r="2" fill="#F6E3EC"/>',bed:'',veg:'<rect x="2" y="2" width="60" height="40" fill="none" stroke="#C79A6A" stroke-width="3"/>',lawn:'',hedge:'',mead:'',grav:'',forest:'',pave:''}[t]||'';
  return `<svg class="th42" width="64" height="44" viewBox="0 0 64 44" aria-hidden="true"><rect width="64" height="44" rx="8" fill="url(#t42${t})"/>${ob}<rect width="64" height="44" rx="8" fill="none" stroke="#000" stroke-opacity=".12"/></svg>`}
{const _rp42=renderProps;renderProps=function(){_rp42();if(!PROP19)return;const box=$('#propBox');if(!box)return;box.querySelectorAll('ul.props > li').forEach((li,i)=>{const p=PROP19.props[i];if(!p||li.querySelector('.th42'))return;li.insertAdjacentHTML('afterbegin',thumb42(propTex42(p)));li.classList.add('pr42')})}}

/* --- 9. photomontage : chaque type d’aménagement a sa silhouette réaliste ; aperçu sans photo --- */
const RNL42=new Set(['cloture','mur']);
{const _rs42=rnSources;rnSources=function(){const o=_rs42();const has=(k,w)=>o.some(x=>x[0]===k)||!w;const A=S.amen||[];
  const add=(k,l,c)=>{if(c&&!o.some(x=>x[0]===k))o.push([k,l])};
  add('terrasse','Terrasse',A.some(a=>a.kind==='terrasse')||wantOn('terrasse'));add('allee','Allée',A.some(a=>a.kind==='allee')||wantOn('allee'));add('piscine','Piscine ou baignade',A.some(a=>a.kind==='piscine')||wantOn('piscine'));
  add('mare','Mare',S.ponds.length||wantOn('mare'));add('pelouse','Pelouse ou prairie',S.lawns.length||wantOn('pelouse'));add('arbre','Arbre',S.trees.length||wantOn('arbre'));add('mur','Mur de soutènement (dessinez son pied)',(S.walls41||[]).length||wantOn('soutenement'));return o}}
const rnSeed42=()=>{RN.seed=7};
function rnGeo42(){const Z=RN.zone,ys=Z.map(p=>p[1]),xs=Z.map(p=>p[0]),yT=Math.min(...ys),yB=Math.max(...ys),x0=Math.min(...xs),x1=Math.max(...xs),wPx=Math.max(1,x1-x0);
  const wm=parseFloat($('#rnW').value)||5,dep=parseFloat($('#rnDepth').value)||0;const sB=wPx/wm,s=y=>sB*(1-dep*(yB-y)/Math.max(1,yB-yT));const yv=dep>0?yB-(yB-yT)/dep:-1e7,vx=(x0+x1)/2;
  const xAt=(x,y)=>vx+(x-vx)*(y-yv)/(yB-yv);return{Z,yT,yB,x0,x1,wPx,wm,dep,sB,s,yv,vx,xAt,cx:(x0+x1)/2}}
const clip42=(g,Z)=>{g.beginPath();Z.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
const jit42=(c,d)=>hexMix(c,(rnRand()-.5)*d);
/* rangées en profondeur : chaque rangée fait dz mètres au sol */
function rows42(G,dz,cb){let y=G.yB,i=0;const c=.55;while(y>G.yT-2&&i<2000){const h=Math.max(.7,c*G.s(y)**2/G.sB*dz);cb(y-h,y,i);y-=h;i++}}
function cols42(G,dx,cb){const n=Math.ceil((G.x1-G.x0)/(dx*G.sB))+4;for(let j=-n;j<2*n;j++){const xb=G.x0+j*dx*G.sB;cb(xb,j)}}
function ao42(g,G,w){g.save();clip42(g,G.Z);g.clip();g.strokeStyle='rgba(20,14,8,.45)';g.lineWidth=w||Math.max(6,G.sB*.25);g.filter='blur(6px)';clip42(g,G.Z);g.stroke();g.restore()}
function light42(g,G){g.save();clip42(g,G.Z);g.clip();const gr=g.createLinearGradient(0,G.yT,0,G.yB);gr.addColorStop(0,'rgba(255,248,230,.22)');gr.addColorStop(1,'rgba(0,0,0,.12)');g.fillStyle=gr;g.fillRect(G.x0-5,G.yT-5,G.wPx+10,G.yB-G.yT+10);g.restore()}
function deck42(g,G){g.save();clip42(g,G.Z);g.clip();g.fillStyle='#3B2616';g.fillRect(G.x0-5,G.yT-5,G.wPx+10,G.yB-G.yT+10);
  rows42(G,.145,(y0,y1,i)=>{const base=['#B47A4C','#A86F44','#BE8658','#9F683F'][i%4];let x=G.x0-G.wPx*.6-rnRand()*G.sB*2;while(x<G.x1+G.wPx*.6){const L=(1.8+rnRand()*2.4)*G.sB;const xa=G.xAt(x,y1),xb=G.xAt(x+L,y1),xa0=G.xAt(x,y0),xb0=G.xAt(x+L,y0);
      g.fillStyle=jit42(base,26);g.beginPath();g.moveTo(xa,y1-.8);g.lineTo(xb-1,y1-.8);g.lineTo(xb0-1,y0+.4);g.lineTo(xa0,y0+.4);g.closePath();g.fill();
      g.strokeStyle='rgba(70,40,20,.22)';g.lineWidth=.6;const Lp=xb-xa;for(let k=0;k<3;k++){const yy=y0+(y1-y0)*(.25+.25*k);g.beginPath();g.moveTo(xa+rnRand()*Lp*.3,yy);g.lineTo(xa+Lp*(.5+rnRand()*.4),yy+(rnRand()-.5));g.stroke()}x+=L}});
  g.restore();light42(g,G);ao42(g,G)}
function pave42(g,G,sz,col){g.save();clip42(g,G.Z);g.clip();g.fillStyle='#6E675C';g.fillRect(G.x0-5,G.yT-5,G.wPx+10,G.yB-G.yT+10);
  rows42(G,sz[1],(y0,y1,i)=>{const off=i%2?sz[0]/2:0;const n=Math.ceil(G.wPx/(sz[0]*G.sB))+4;for(let j=-n;j<2*n;j++){const xb=G.x0+(j*sz[0]+off)*G.sB,xb2=xb+sz[0]*G.sB;
    const a=[G.xAt(xb,y1),y1],b=[G.xAt(xb2,y1),y1],c=[G.xAt(xb2,y0),y0],d=[G.xAt(xb,y0),y0];const k=.06,m=[(a[0]+c[0])/2,(a[1]+c[1])/2],sh=p=>[p[0]+(m[0]-p[0])*k*2,p[1]+(m[1]-p[1])*k*3];
    g.fillStyle=jit42(col[(((i+j)%col.length)+col.length)%col.length],22);g.beginPath();[a,b,c,d].map(sh).forEach((p,q)=>q?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
    g.fillStyle='rgba(255,255,255,.08)';g.beginPath();[d,c].map(sh).forEach((p,q)=>q?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.lineTo(sh(c)[0],sh(c)[1]+(y1-y0)*.25);g.lineTo(sh(d)[0],sh(d)[1]+(y1-y0)*.25);g.closePath();g.fill()}});
  g.restore();light42(g,G);ao42(g,G)}
function gravel42(g,G){g.save();clip42(g,G.Z);g.clip();g.fillStyle='#C8BFAE';g.fillRect(G.x0-5,G.yT-5,G.wPx+10,G.yB-G.yT+10);const n=Math.min(26000,Math.round(G.wPx*(G.yB-G.yT)/6));
  for(let i=0;i<n;i++){const y=G.yT+rnRand()*(G.yB-G.yT),x=G.x0+rnRand()*G.wPx,r=Math.max(.5,.012*G.s(y));g.fillStyle=['#A89E8B','#D9D1C2','#8E8574','#E6DFD1','#B5AB97'][i%5];g.beginPath();g.ellipse(x,y,r,r*.7,0,0,7);g.fill()}g.restore();light42(g,G);ao42(g,G,G.sB*.12)}
function lawn42(g,G,mead){g.save();clip42(g,G.Z);g.clip();const gr=g.createLinearGradient(0,G.yT,0,G.yB);gr.addColorStop(0,'#93B866');gr.addColorStop(1,'#5D8A35');g.fillStyle=gr;g.fillRect(G.x0-5,G.yT-5,G.wPx+10,G.yB-G.yT+10);
  if(!mead)cols42(G,1,(xb,j)=>{if(j%2)return;const xb2=xb+G.sB;g.fillStyle='rgba(255,255,255,.07)';g.beginPath();g.moveTo(xb,G.yB);g.lineTo(xb2,G.yB);g.lineTo(G.xAt(xb2,G.yT),G.yT);g.lineTo(G.xAt(xb,G.yT),G.yT);g.closePath();g.fill()});
  const n=Math.min(30000,Math.round(G.wPx*(G.yB-G.yT)/5));for(let i=0;i<n;i++){const y=G.yT+rnRand()*(G.yB-G.yT),x=G.x0+rnRand()*G.wPx,h=(mead?.12:.035)*G.s(y)*(.6+rnRand());g.strokeStyle=['#4F7A2E','#7FA654','#6B963F','#A3C46E'][i%4];g.lineWidth=Math.max(.5,G.s(y)*.004);g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnRand()-.5)*h*.5,y-h);g.stroke();
    if(mead&&rnRand()<.08){g.fillStyle=['#F4F1EA','#F2C14E','#B69AD8','#E06A6A'][i%4];g.beginPath();g.arc(x,y-h,Math.max(1,G.s(y)*.012),0,7);g.fill()}}g.restore();ao42(g,G,G.sB*.15)}
function water42(g,G,pool){g.save();clip42(g,G.Z);g.clip();const gr=g.createLinearGradient(0,G.yT,0,G.yB);if(pool){gr.addColorStop(0,'#9FE0EA');gr.addColorStop(.5,'#3CB4C9');gr.addColorStop(1,'#1D8BA3')}else{gr.addColorStop(0,'#B5CDD3');gr.addColorStop(.45,'#577F87');gr.addColorStop(1,'#22434A')}
  g.fillStyle=gr;g.fillRect(G.x0-5,G.yT-5,G.wPx+10,G.yB-G.yT+10);
  if(pool){g.strokeStyle='rgba(225,250,252,.55)';for(let i=0;i<90;i++){const y=G.yT+rnRand()*(G.yB-G.yT),x=G.x0+rnRand()*G.wPx,r=.35*G.s(y);g.lineWidth=Math.max(.6,G.s(y)*.012);g.beginPath();g.moveTo(x-r,y);g.bezierCurveTo(x-r*.3,y-r*.3,x+r*.3,y+r*.3,x+r,y-r*.1);g.stroke()}}
  else{g.strokeStyle='rgba(230,242,242,.35)';for(let i=0;i<40;i++){const y=G.yT+rnRand()*(G.yB-G.yT),x=G.x0+rnRand()*G.wPx,r=(.3+rnRand()*.5)*G.s(y);g.lineWidth=Math.max(.6,G.s(y)*.008);g.beginPath();g.ellipse(x,y,r,r*.12,0,0,7);g.stroke()}
    for(let i=0;i<7;i++){const y=G.yT+(G.yB-G.yT)*(.3+rnRand()*.6),X=rnPolyX(y);if(X.length<2)continue;const x=X[0]+(X[1]-X[0])*(.2+rnRand()*.6),r=.22*G.s(y);g.fillStyle=jit42('#5F8F3E',30);g.beginPath();g.ellipse(x,y,r,r*.35,0,.3,6.0);g.lineTo(x,y);g.closePath();g.fill();if(rnRand()<.4){g.fillStyle='#F6E3EC';g.beginPath();g.ellipse(x+r*.3,y-r*.12,r*.25,r*.16,0,0,7);g.fill()}}}
  g.restore();ao42(g,G,G.sB*.3)}
function edge42(g,G,kind){const Z=G.Z;if(kind==='pool'){g.save();g.strokeStyle='#E8E1D3';g.lineJoin='round';const w=Math.max(4,.32*G.s((G.yT+G.yB)/2));g.lineWidth=w;clip42(g,Z);g.stroke();g.strokeStyle='rgba(0,0,0,.15)';g.lineWidth=1;g.stroke();g.restore();
    const xr=G.x1-G.wPx*.12,yr=G.yT+(G.yB-G.yT)*.35,h=.9*G.s(yr);g.strokeStyle='#C9D3D8';g.lineWidth=Math.max(2,G.s(yr)*.04);[0,.45].forEach(o=>{g.beginPath();g.moveTo(xr+o*G.s(yr),yr+h*.4);g.lineTo(xr+o*G.s(yr),yr-h*.25);g.quadraticCurveTo(xr+o*G.s(yr),yr-h*.55,xr+o*G.s(yr)-h*.25,yr-h*.5);g.stroke()});return}
  const per=[];for(let i=0;i<Z.length;i++){const a=Z[i],b=Z[(i+1)%Z.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]),st=Math.max(6,.35*G.s((a[1]+b[1])/2)),n=Math.ceil(L/st);for(let k=0;k<n;k++)per.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}
  per.sort((p,q)=>p[1]-q[1]).forEach((p,i)=>{const s=G.s(p[1]);if(p[1]>G.yT+(G.yB-G.yT)*.55&&i%3===0){g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(p[0]+s*.04,p[1]+s*.03,s*.18,s*.06,0,0,7);g.fill();g.fillStyle=jit42('#A39C90',40);g.beginPath();g.ellipse(p[0],p[1],s*.16,s*.08,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.ellipse(p[0]-s*.04,p[1]-s*.03,s*.07,s*.03,0,0,7);g.fill()}
    else if(i%2===0)rnPlant(g,{t:rnRand()<.6?'graminee':'vivace',h:.5+rnRand()*.6,c:['bleu'],f:[5,6,7],pers:0,fo:[]},p[0],p[1],s)})}
function furniture42(g,G){const y=G.yT+(G.yB-G.yT)*.55,X=rnPolyX(y);if(X.length<2)return;const x=(X[0]+X[1])/2,s=G.s(y);
  g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x+s*.15,y+s*.05,s*.9,s*.18,0,0,7);g.fill();
  const chair=(cx,cy,f)=>{const ss=G.s(cy);g.fillStyle='#3F4A4F';g.fillRect(cx-ss*.22,cy-ss*.45,ss*.44,ss*.05);g.fillRect(cx-ss*.2*f-ss*.02,cy-ss*.9,ss*.04,ss*.9);g.fillRect(cx+ss*.2*f-ss*.02,cy-ss*.45,ss*.04,ss*.45);g.fillRect(cx-ss*.2*f-ss*.02,cy-ss*.9,ss*.42,ss*.06)};
  chair(x-s*.75,y-s*.08,1);chair(x+s*.75,y-s*.08,-1);
  g.fillStyle='#4A4036';[-.45,.45].forEach(o=>g.fillRect(x+o*s-s*.025,y-s*.74,s*.05,s*.74));g.fillStyle='#D9CFC0';g.beginPath();g.ellipse(x,y-s*.75,s*.55,s*.12,0,0,7);g.fill();g.fillStyle='#BFB3A2';g.fillRect(x-s*.55,y-s*.75,s*1.1,s*.04);
  g.fillStyle='#6E9A5A';g.beginPath();g.ellipse(x,y-s*.82,s*.08,s*.05,0,0,7);g.fill()}
function tree42(g,G){const y=G.yB-(G.yB-G.yT)*.15,X=rnPolyX(y);const x=X.length>=2?(X[0]+X[1])/2:G.cx,s=G.s(y);let H=5,W=4;try{const t=S.trees[0];if(t){const C=t._ch||tChoose(t);H=Math.min(12,C.h*.6);W=Math.min(9,C.W*.6)}}catch(e){}H=Math.min(H,(y-10)/s/1.0);W=Math.min(W,H*.9);
  g.save();g.fillStyle='rgba(20,30,12,.35)';g.filter='blur(5px)';g.beginPath();g.ellipse(x+W*s*.2,y+s*.1,W*s*.6,W*s*.14,0,0,7);g.fill();g.restore();
  const tr=g.createLinearGradient(x-s*.15,0,x+s*.15,0);tr.addColorStop(0,'#4A3526');tr.addColorStop(.4,'#7A5C44');tr.addColorStop(1,'#3A2A1E');g.fillStyle=tr;g.beginPath();g.moveTo(x-s*.16,y);g.lineTo(x-s*.09,y-H*s*.45);g.lineTo(x+s*.09,y-H*s*.45);g.lineTo(x+s*.16,y);g.closePath();g.fill();
  const cy=y-H*s*.64,cw=W*s*.5,ch=H*s*.32;const lit=(bx,by)=>Math.max(0,Math.min(1,.55-((bx-x)/cw)*.3-((by-cy)/ch)*.45));
  const blob=(bx,by,r,tone)=>{const rg=g.createRadialGradient(bx-r*.3,by-r*.35,r*.05,bx,by,r);const L=lit(bx,by)+tone;rg.addColorStop(0,`hsl(${85+L*10},${45+L*10}%,${30+L*32}%)`);rg.addColorStop(.7,`hsl(${100},40%,${22+L*22}%)`);rg.addColorStop(1,`hsla(105,40%,${18+L*18}%,.85)`);g.fillStyle=rg;g.beginPath();g.arc(bx,by,r,0,7);g.fill()};
  for(let i=0;i<26;i++){const a=rnRand()*6.283,d=Math.sqrt(rnRand())*.75;blob(x+Math.cos(a)*d*cw,cy+Math.sin(a)*d*ch+ch*.12,(.5+rnRand()*.4)*s,-.35)}
  const P=[];for(let i=0;i<260;i++){const a=rnRand()*6.283,d=Math.pow(rnRand(),.6);P.push([x+Math.cos(a)*d*cw,cy+Math.sin(a)*d*ch*(Math.sin(a)<0?1.05:.9),(.14+rnRand()*.2)*s])}P.sort((A,B)=>A[1]-B[1]).forEach(([bx,by,r])=>blob(bx,by,r,(rnRand()-.5)*.2));
  for(let i=0;i<60;i++){const a=rnRand()*6.283,d=Math.sqrt(rnRand())*.9;g.fillStyle=`rgba(225,240,170,${(.08+rnRand()*.18).toFixed(2)})`;g.beginPath();g.arc(x-cw*.2+Math.cos(a)*d*cw*.6,cy-ch*.3+Math.sin(a)*d*ch*.5,(.03+rnRand()*.04)*s,0,7);g.fill()}}
function wall42(g,G){const w=(S.walls41||[])[0];let H=w?(w.opts.H||1):1,t='gabion';try{if(w){const R=rank41(w.opts);t=w.opts.type!=='auto'&&WT41[w.opts.type]?w.opts.type:(R.list[0]?R.list[0].k:'gabion')}}catch(e){}
  const Z=G.Z;for(let i=0;i<Z.length-1;i++){const a=Z[i],b=Z[i+1],ha=G.s(a[1])*H,hb=G.s(b[1])*H;g.save();g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(a[0],a[1]-ha);g.lineTo(b[0],b[1]-hb);g.lineTo(b[0],b[1]);g.closePath();g.clip();
    const minx=Math.min(a[0],b[0]),maxx=Math.max(a[0],b[0]),top=Math.min(a[1]-ha,b[1]-hb),bot=Math.max(a[1],b[1]);const sm=(G.s(a[1])+G.s(b[1]))/2;
    if(t==='gabion'||t==='enroch'||t==='pierre'){g.fillStyle='#6F6A62';g.fillRect(minx,top,maxx-minx,bot-top);const n=Math.round((maxx-minx)*(bot-top)/(sm*sm*.02));for(let k=0;k<Math.min(5000,n);k++){const x=minx+rnRand()*(maxx-minx),y=top+rnRand()*(bot-top),r=sm*(.06+rnRand()*.06);g.fillStyle=jit42('#A39C90',50);g.beginPath();g.ellipse(x,y,r,r*.7,rnRand()*3,0,7);g.fill();g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(x-r*.3,y-r*.3,r*.35,r*.2,0,0,7);g.fill()}
      if(t==='gabion'){g.strokeStyle='rgba(210,215,218,.75)';g.lineWidth=Math.max(.8,sm*.008);for(let x=minx;x<maxx;x+=sm*.1){g.beginPath();g.moveTo(x,top);g.lineTo(x,bot);g.stroke()}for(let y=top;y<bot;y+=sm*.1){g.beginPath();g.moveTo(minx,y);g.lineTo(maxx,y);g.stroke()}}}
    else if(['rondins','palplanche','caisson','fascine','vegetal'].includes(t)){for(let x=minx;x<maxx;x+=sm*.16){g.fillStyle=jit42('#8A6440',40);g.fillRect(x,top,sm*.15,bot-top);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x,top,sm*.04,bot-top)}}
    else{const gr=g.createLinearGradient(0,top,0,bot);gr.addColorStop(0,'#C9C6BF');gr.addColorStop(1,'#9E9A92');g.fillStyle=gr;g.fillRect(minx,top,maxx-minx,bot-top);g.strokeStyle='rgba(0,0,0,.12)';for(let x=minx;x<maxx;x+=sm*1.0){g.beginPath();g.moveTo(x,top);g.lineTo(x,bot);g.stroke()}if(t==='blocs'||t==='poids'){for(let y=bot;y>top;y-=sm*.2){g.beginPath();g.moveTo(minx,y);g.lineTo(maxx,y);g.stroke()}}}
    const sh=g.createLinearGradient(minx,0,maxx,0);sh.addColorStop(0,'rgba(0,0,0,.12)');sh.addColorStop(1,'rgba(255,255,255,.06)');g.fillStyle=sh;g.fillRect(minx,top,maxx-minx,bot-top);g.restore();
    g.fillStyle='#D8D2C6';g.beginPath();g.moveTo(a[0],a[1]-ha);g.lineTo(b[0],b[1]-hb);g.lineTo(b[0],b[1]-hb-sm*.06);g.lineTo(a[0],a[1]-ha-sm*.06);g.closePath();g.fill();
    rnPlant(g,{t:'vivace',h:.4,c:['jaune'],f:[5,6,7],pers:1,fo:[]},a[0]+(b[0]-a[0])*.3,Math.min(a[1]-ha,b[1]-hb)+sm*.02,sm*.8)}}
function gen42(){const c=document.createElement('canvas');c.width=RN.img.width;c.height=RN.img.height;const g=c.getContext('2d');rnSeed42();const G=rnGeo42();RN.month=+$('#rnMonth').value;const w=RN.what,A=S.amen||[];
  const mat=k=>{const a=A.find(x=>x.kind===k);return String(a&&a.opts&&(a.opts.mat||a.opts.amat)||'')};
  if(w==='mur'){wall42(g,G);RN.closed=true}
  else if(w==='terrasse'){/bois|composite|ip|pin/i.test(mat('terrasse'))||!mat('terrasse')?deck42(g,G):pave42(g,G,[.6,.4],['#C9C1B1','#BDB5A4','#D2CABB']);furniture42(g,G)}
  else if(w==='allee'){/grav|stabil|copeau/i.test(mat('allee'))?gravel42(g,G):pave42(g,G,[.2,.1],['#9C5A3C','#A8664A','#8E4F34','#B37052']);g.save();g.strokeStyle='#5A5148';g.lineWidth=Math.max(2,G.sB*.06);clip42(g,G.Z);g.stroke();g.restore()}
  else if(w==='piscine'){water42(g,G,true);edge42(g,G,'pool')}
  else if(w==='mare'){water42(g,G,false);edge42(g,G,'pond')}
  else if(w==='pelouse'){lawn42(g,G,!!(S.lawns[0]&&/prair|fleur/i.test(String(S.lawns[0].type||''))))}
  else if(w==='arbre'){tree42(g,G)}
  RN.out=c;RN.ai=null;$('#rnAiOut').innerHTML='';renderRender()}
{const _gr42=generateRender;generateRender=function(){if(['terrasse','allee','piscine','mare','pelouse','arbre','mur'].includes(RN.what))return gen42();return _gr42()}}
{const _rr42=renderRender;renderRender=function(){_rr42();if(RN.what==='mur'){const n=RN.zone.length;$('#rnStep').textContent=n<2?'Cliquez le pied du mur, d’un bout à l’autre (au moins 2 points).':'Cliquez « Générer » quand la ligne est tracée.';$('#rnGen').disabled=n<2}}}
$('#rnCanvas').addEventListener('click',e=>{if(RN.what!=='mur'||!RN.img)return;e.stopImmediatePropagation();const c=e.currentTarget,r=c.getBoundingClientRect();RN.zone.push([(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]);RN.out=null;renderRender()},true);
{const _rd42=rnDefaults;rnDefaults=function(){_rd42();const W=$('#rnW');if(!W)return;const A=S.amen||[];const wOf=P=>{const lo=P.map(p=>p[1]*111320*Math.cos(p[0]*Math.PI/180));return Math.max(...lo)-Math.min(...lo)};let w=null;
  const k={terrasse:'terrasse',allee:'allee',piscine:'piscine'}[RN.what];if(k){const a=A.find(x=>x.kind===k);if(a)w=wOf(a.pts)}if(RN.what==='mare'&&S.ponds[0])w=wOf(S.ponds[0].pts);if(RN.what==='pelouse'&&S.lawns[0])w=wOf(S.lawns[0].pts);if(RN.what==='mur'&&S.walls41&&S.walls41[0])w=lenLL(S.walls41[0].pts);if(RN.what==='arbre')w=6;
  if(w)W.value=Math.round(Math.max(1,Math.min(200,w))*10)/10}}
/* aperçu sans photo : un jardin d’exemple en perspective, la zone est placée toute seule */
function demoBg42(){const c=document.createElement('canvas');c.width=1400;c.height=900;const g=c.getContext('2d');RN.seed=3;
  let gr=g.createLinearGradient(0,0,0,520);gr.addColorStop(0,'#86B4DA');gr.addColorStop(.7,'#CFE1EA');gr.addColorStop(1,'#EEE7D8');g.fillStyle=gr;g.fillRect(0,0,1400,520);
  g.filter='blur(8px)';for(let i=0;i<40;i++){g.fillStyle=['#6E8E5E','#5D7E50','#7E9C6A','#4F7043'][i%4];g.beginPath();g.arc(rnRand()*1400,380+rnRand()*90,60+rnRand()*90,0,7);g.fill()}g.filter='none';
  g.fillStyle='#E9DFCE';g.fillRect(1020,200,380,330);g.fillStyle='#7A3A27';g.beginPath();g.moveTo(990,205);g.lineTo(1400,150);g.lineTo(1400,205);g.closePath();g.fill();g.fillStyle='#3D4B55';g.fillRect(1100,280,110,150);g.strokeStyle='#F7F4EE';g.lineWidth=8;g.strokeRect(1100,280,110,150);
  for(let x=0;x<1020;x+=18){g.fillStyle=jit42('#8A6440',30);g.fillRect(x,430,16,100)}g.fillStyle='rgba(0,0,0,.15)';g.fillRect(0,520,1400,8);
  gr=g.createLinearGradient(0,520,0,900);gr.addColorStop(0,'#94B868');gr.addColorStop(1,'#557F30');g.fillStyle=gr;g.fillRect(0,520,1400,380);
  for(let i=0;i<9000;i++){const y=520+rnRand()*380,x=rnRand()*1400,h=2+(y-520)/38*rnRand();g.strokeStyle=['#4F7A2E','#7FA654','#6B963F','#A3C46E'][i%4];g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnRand()-.5)*2,y-h);g.stroke()}
  return c.toDataURL('image/jpeg',.9)}
function demo42(){const url=demoBg42();const im=new Image();im.onload=()=>{RN.img=im;RN.url=url;const W=1400,H=900,dep=parseFloat($('#rnDepth').value)||.45;const bw=W*.62,yB=H*.9,yT=H*.66,tw=bw*(1-dep);
    RN.zone=RNL42.has(RN.what)?[[W/2-bw/2,yB-30],[W/2+bw/2,yB-110]]:[[W/2-bw/2,yB],[W/2+bw/2,yB],[W/2+tw/2,yT],[W/2-tw/2,yT]];RN.closed=!RNL42.has(RN.what);RN.out=null;$('#rnWrap').hidden=false;renderRender();try{generateRender()}catch(e){console.warn(e)}};im.src=url}
{const b=$('#rnPick');if(b)b.insertAdjacentHTML('afterend','<button type="button" id="rnDemo42">🏡 Aperçu sur un jardin d’exemple</button>')}
$('#rendu').addEventListener('click',e=>{if(e.target.id==='rnDemo42')demo42()});

/* ================= v43 : revoir l’introduction, cotes au clavier, objets à l’échelle, application installable, projet exemple ================= */
/* --- 1. Menu « Revoir l’introduction » : l’accueil animé se relance même sur un projet commencé --- */
const SS43={force:false};
{const _h43=hero37;hero37=function(){if(!SS43.force)return _h43();const ps=projStarted;projStarted=()=>false;try{return _h43()}finally{projStarted=ps}}}
{const _wg43=wizGo;wizGo=function(n){const fl=[...document.querySelectorAll('#steps li')].find(l=>!l.hidden&&getComputedStyle(l).display!=='none'),first=fl?+fl.querySelector('button').dataset.step:2;if(SS43.force&&n!==first)SS43.force=false;return _wg43.apply(this,arguments)}}
function replayIntro43(){closeMenu();SS37.skip=false;SS43.force=true;if(AUD==='pro'){try{setAud('pub')}catch(e){}}if(!WZ.on){try{wizSet(true)}catch(e){WZ.on=true}}
  const O=wzOrder();try{wizGo(O[0])}catch(e){}try{hero37()}catch(e){}try{sh41()}catch(e){}window.scrollTo({top:0,behavior:'auto'})}
{const ml=$('#menuList'),w=$('#mWelcome');if(ml){(w||ml.firstElementChild).insertAdjacentHTML(w?'afterend':'beforebegin','<button type="button" id="mIntro43">Revoir l’introduction animée</button>');$('#mIntro43').addEventListener('click',replayIntro43)}}
/* --- 2. cotes au clavier pendant le tracé : tapez une longueur (ou « 4 x 3 » pour un rectangle) puis Entrée --- */
let KB43=null;
function kbOk43(){const m=S.mode;return canShape40(m)&&!S.free&&S.drawPts.length>=1&&(dm40()==='pts'||(dm40()==='rect'&&S.drawPts.length===1)||!isArea40(m))}
function kbBox43(){let b=$('#kb43');if(!b){const mw=$('#mapwrap')||document.body;mw.insertAdjacentHTML('beforeend','<div id="kb43" class="kb43" hidden role="dialog" aria-label="Saisir une longueur"><label><span id="kb43l">Longueur</span> <input id="kb43i" inputmode="decimal" autocomplete="off" spellcheck="false"></label><span class="kb43u">m</span><small id="kb43h">Entrée pour poser le point · Échap pour annuler</small></div>');b=$('#kb43');
  $('#kb43i').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();kbApply43()}else if(e.key==='Escape'){e.preventDefault();kbClose43()}e.stopPropagation()});$('#kb43i').addEventListener('input',kbPrev43)}return b}
function kbOpen43(ch){const b=kbBox43(),rect=dm40()==='rect'&&isArea40(S.mode);$('#kb43l').textContent=rect?'Largeur × profondeur':'Longueur';$('#kb43h').textContent=rect?'ex. « 4 x 3 » puis Entrée · Échap pour annuler':'Entrée pour poser le point · la direction suit la souris · Échap pour annuler';b.hidden=false;const i=$('#kb43i');i.value=ch||'';i.focus();KB43=true;kbPrev43()}
function kbClose43(){const b=$('#kb43');if(b)b.hidden=true;KB43=null;try{rubber.clearLayers()}catch(e){}}
const num43=v=>{const x=parseFloat(String(v).replace(',','.'));return isFinite(x)&&x>0?x:null};
function dir43(){const n=S.drawPts.length,a=S.drawPts[n-1];let b=MOUSE40;try{if(b){const r=align25(b[0],b[1]);b=r.p}}catch(e){}const mp=mPer(a[0]);let dx=b?(b[1]-a[1])*mp:1,dy=b?(b[0]-a[0])*111320:0;const L=Math.hypot(dx,dy);if(L<1e-6){const t=ax40();dx=Math.cos(t);dy=Math.sin(t)}else{dx/=L;dy/=L}return{a,dx,dy,mp}}
function kbTarget43(){const v=$('#kb43i').value.trim();if(dm40()==='rect'&&isArea40(S.mode)){const m=v.split(/\s*[x×*]\s*/i).map(num43);if(m.length<2||!m[0]||!m[1])return null;const a=S.drawPts[0],t=ax40(),c=Math.cos(t),s=Math.sin(t),mp=mPer(a[0]);let sx=1,sy=1;if(MOUSE40){const X=(MOUSE40[1]-a[1])*mp,Y=(MOUSE40[0]-a[0])*111320;sx=(X*c+Y*s)<0?-1:1;sy=(-X*s+Y*c)<0?-1:1}
    const u=m[0]*sx,w=m[1]*sy,x=u*c-w*s,y=u*s+w*c;return{rect:true,b:[a[0]+y/111320,a[1]+x/mp]}}
  const L=num43(v);if(!L)return null;const d=dir43();return{p:[d.a[0]+d.dy*L/111320,d.a[1]+d.dx*L/d.mp]}}
function kbPrev43(){try{rubber.clearLayers();const T=kbTarget43();if(!T)return;const col=TC[S.mode]||'#e3a018';if(T.rect)L.polygon(rectPts40(S.drawPts[0],T.b),{color:col,weight:2,dashArray:'6 6',fillOpacity:.15,interactive:false}).addTo(rubber);else L.polyline([S.drawPts[S.drawPts.length-1],T.p],{color:col,weight:3,interactive:false}).addTo(rubber)}catch(e){}}
function kbApply43(){const T=kbTarget43();if(!T){toast(dm40()==='rect'?'Tapez deux mesures, par exemple « 4 x 3 ».':'Tapez une longueur en mètres, par exemple « 4,5 ».');return}
  if(T.rect){const P=rectPts40(S.drawPts[0],T.b);kbClose43();S.drawPts=P;S.drawFlags=P.map(()=>0);const cv=S.curve;S.curve=false;try{finishShape()}finally{S.curve=cv}return}
  S.drawPts.push(T.p);if(Array.isArray(S.drawFlags)){S.drawFlags.length=S.drawPts.length-1;S.drawFlags.push(0)}drawTemp();try{updateDrawUI()}catch(e){}$('#kb43i').value='';kbPrev43();$('#kb43i').focus()}
document.addEventListener('keydown',e=>{if(KB43||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;if(t&&(t.closest('input,textarea,select,[contenteditable]')))return;if(!/^[0-9.,]$/.test(e.key)||!kbOk43())return;e.preventDefault();kbOpen43(e.key)});
{const _ud43=updateDrawUI;updateDrawUI=function(){_ud43();if(KB43&&!canShape40(S.mode))kbClose43();const bar=$('#drawBar');if(!bar||bar.hidden||!canShape40(S.mode)||S.free||bar.querySelector('.kb43t'))return;bar.insertAdjacentHTML('beforeend','<button type="button" class="kb43t" data-kb43="1" title="Ou tapez directement un chiffre au clavier">⌨ Cote</button>')}}
document.addEventListener('click',e=>{if(!e.target.closest('[data-kb43]'))return;if(!kbOk43()){toast('Posez d’abord un premier point sur la carte, puis tapez la longueur du côté.');return}kbOpen43('')});

/* --- 3. objets à l’échelle : pour juger les surfaces (rien n’est compté au budget) --- */
const OBJ43=[
 ['table6','Table 6 personnes et chaises','🍽️',3.0,2.4,'rect','Table de 1,8 × 0,9 m et la place pour reculer les chaises'],
 ['table4','Table ronde 4 personnes','☕',2.4,2.4,'round','Table de Ø 1 m et chaises'],
 ['salon','Salon de jardin','🛋️',2.6,2.2,'rect','Canapé, 2 fauteuils, table basse'],
 ['transat','Deux bains de soleil','🌞',2.0,1.8,'rect','2 × (2 × 0,7 m) et le passage'],
 ['parasol','Parasol déporté','⛱️',3.0,3.0,'round','Toile de 3 m'],
 ['bbq','Barbecue ou plancha','🔥',1.4,0.7,'rect','Avec une zone de recul'],
 ['tramp','Trampoline Ø 3,66 m','🤸',3.66,3.66,'round','Prévoir 2 m de dégagement autour'],
 ['portique','Portique de jeux','🛝',4.5,2.0,'rect','Balançoires : 2 m de dégagement devant et derrière'],
 ['sable','Bac à sable','🏖️',1.5,1.5,'rect',''],
 ['abri','Abri de jardin','🛖',2.5,2.0,'rect','Moins de 20 m² : souvent sans permis (vérifier la commune)'],
 ['serre','Petite serre','🌱',3.0,2.0,'rect',''],
 ['compost','Composteur double','♻️',2.0,1.0,'rect','Deux bacs de 1 m³'],
 ['cuve','Récupérateur d’eau 1 000 L','💧',1.2,1.0,'rect',''],
 ['poule','Poulailler et parcours (3 poules)','🐔',5.0,3.0,'rect','5 m² de parcours par poule au minimum'],
 ['hamac','Hamac sur pied','🧺',3.6,1.2,'rect',''],
 ['velo','Abri 3 vélos','🚲',2.0,1.8,'rect',''],
 ['voiture','Voiture (place de parking)','🚗',5.0,2.5,'rect','Place de 5 × 2,5 m'],
 ['spa','Spa 5 places','🛁',2.2,2.2,'rect','Dalle porteuse nécessaire']];
S.obj43=S.obj43||[];let PICK43=null,SEL43=null,OC43=0;
const obj43Layer=L.layerGroup().addTo(map);
function objPts43(o){const D=OBJ43.find(x=>x[0]===o.t)||[0,0,0,2,2,'rect'];const w=D[3],d=D[4],mp=mPer(o.lat),t=o.rot||0,c=Math.cos(t),s=Math.sin(t);
  const loc=D[5]==='round'?Array.from({length:28},(_,k)=>{const a=k/28*2*Math.PI;return[Math.cos(a)*w/2,Math.sin(a)*d/2]}):[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]];
  return loc.map(([x,y])=>[o.lat+(x*s+y*c)/111320,o.lng+(x*c-y*s)/mp])}
function drawObj43(){obj43Layer.clearLayers();(S.obj43||[]).forEach(o=>{const D=OBJ43.find(x=>x[0]===o.t);if(!D)return;const P=objPts43(o),sel=SEL43===o.id;
  const pg=L.polygon(P,{color:sel?'#C9821E':'#5B4636',weight:sel?3:1.6,dashArray:'5 4',fillColor:'#F4EBDA',fillOpacity:.75,interactive:true}).addTo(obj43Layer);pg.on&&pg.on('click',ev=>{OC43=Date.now();SEL43=o.id;drawObj43();objCard43()});
  const mk=L.marker([o.lat,o.lng],{draggable:true,zIndexOffset:900,title:D[1],icon:L.divIcon({className:'',html:`<span class="ob43">${D[2]}</span>`,iconSize:[26,26],iconAnchor:[13,13]})}).addTo(obj43Layer);
  mk.on&&mk.on('click',()=>{OC43=Date.now();SEL43=o.id;drawObj43();objCard43()});mk.on&&mk.on('dragend',ev=>{const ll=ev.target.getLatLng();o.lat=ll.lat;o.lng=ll.lng;SEL43=o.id;drawObj43();objCard43();saveNow(true)})})}
function objCard43(){let c=$('#obj43card');const o=(S.obj43||[]).find(x=>x.id===SEL43);if(!o){if(c)c.hidden=true;return}const D=OBJ43.find(x=>x[0]===o.t);
  if(!c){($('#mapwrap')||document.body).insertAdjacentHTML('beforeend','<div id="obj43card" class="obj43card" role="dialog" aria-label="Objet à l’échelle"></div>');c=$('#obj43card')}
  c.hidden=false;c.innerHTML=`<p class="o43t"><span aria-hidden="true">${D[2]}</span> <b>${esc(D[1])}</b></p><p class="small">${D[5]==='round'?'Ø '+nf(D[3],2):nf(D[3],1)+' × '+nf(D[4],1)} m · ${nf(areaLL(objPts43(o)),1)} m²${D[6]?' · '+esc(D[6]):''}</p>
   <div class="chips"><button type="button" data-o43="l">⟲ 15°</button><button type="button" data-o43="r">⟳ 15°</button><button type="button" data-o43="ax">Aligner sur la maison</button><button type="button" data-o43="dup">Dupliquer</button><button type="button" data-o43="del">Supprimer</button><button type="button" class="pri" data-o43="ok">✓ OK</button></div><p class="small">Glissez l’icône pour déplacer l’objet. Les objets servent à juger la place : ils ne comptent pas dans le budget.</p>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-o43]');if(!b)return;const o=(S.obj43||[]).find(x=>x.id===SEL43);if(!o)return;const a=b.dataset.o43;
  if(a==='l')o.rot=(o.rot||0)+Math.PI/12;if(a==='r')o.rot=(o.rot||0)-Math.PI/12;if(a==='ax')o.rot=houseAx43();
  if(a==='dup'){const n={...o,id:Date.now(),lat:o.lat+1.5/111320,lng:o.lng+1.5/mPer(o.lat)};S.obj43.push(n);SEL43=n.id}
  if(a==='del'){S.obj43=S.obj43.filter(x=>x!==o);SEL43=null}if(a==='ok')SEL43=null;drawObj43();objCard43();saveNow(true)});
function houseAx43(){try{const hs=S.shapes.filter(s=>s.kind==='obsPoly'&&s.nat==='bat').sort((x,y)=>areaLL(y.pts)-areaLL(x.pts))[0];if(hs){const t=longAx(hs.pts,true);if(t!=null)return t}}catch(e){}return ax40()}
function objPal43(){let p=$('#obj43pal');if(!p){document.body.insertAdjacentHTML('beforeend','<div id="obj43pal" class="obj43pal" role="dialog" aria-modal="true" aria-labelledby="o43h" hidden><div class="o43box"><div class="o43hd"><h3 id="o43h">Objets à l’échelle</h3><button type="button" class="o43x" data-o43pal="close" aria-label="Fermer">×</button></div><p class="small">Choisissez un objet, puis cliquez sur le plan pour le poser. Il garde sa vraie taille : pratique pour voir si une terrasse est assez grande.</p><div class="o43grid" id="o43grid"></div></div></div>');p=$('#obj43pal');
  p.addEventListener('click',e=>{if(e.target===p||e.target.closest('[data-o43pal=close]')){p.hidden=true;return}const b=e.target.closest('[data-o43t]');if(!b)return;PICK43=b.dataset.o43t;p.hidden=true;try{if(AT41.on===false&&WZ.on&&WZ.step!==1)wizGo(1)}catch(err){}try{setMode('site')}catch(err){}document.body.classList.add('pick43');toast('Cliquez sur le plan à l’endroit où poser l’objet (Échap pour annuler).')})}
  $('#o43grid').innerHTML=OBJ43.map(D=>`<button type="button" data-o43t="${D[0]}"><span class="o43i" aria-hidden="true">${D[2]}</span><b>${esc(D[1])}</b><small>${D[5]==='round'?'Ø '+nf(D[3],2):nf(D[3],1)+' × '+nf(D[4],1)} m</small></button>`).join('');p.hidden=false;const f=p.querySelector('[data-o43t]');if(f)f.focus()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(PICK43){PICK43=null;document.body.classList.remove('pick43')}const p=$('#obj43pal');if(p&&!p.hidden)p.hidden=true}});
{const _sc43=siteClick;siteClick=function(lat,lng){if(!PICK43&&Date.now()-OC43<400)return;if(PICK43){const o={id:Date.now(),t:PICK43,lat,lng,rot:houseAx43()};S.obj43.push(o);PICK43=null;document.body.classList.remove('pick43');SEL43=o.id;drawObj43();objCard43();saveNow(true);return}return _sc43.apply(this,arguments)}}
/* sauvegarde avec le projet */
{const _se43=serialize;serialize=function(){const d=_se43.apply(this,arguments);try{d.obj43=clone(S.obj43||[])}catch(e){}return d}}
{const _rs43=restoreState;restoreState=function(d){S.obj43=[];SEL43=null;const r=_rs43.apply(this,arguments);S.obj43=d&&Array.isArray(d.obj43)?clone(d.obj43):[];drawObj43();objCard43();return r}}
{const _rp43=resetProject;resetProject=function(){const r=_rp43.apply(this,arguments);S.obj43=[];SEL43=null;try{drawObj43();objCard43()}catch(e){}return r}}
/* boutons d’accès : outils de la carte et atelier */
{const _rmt43=renderMapTools;renderMapTools=function(){_rmt43();const box=$('#mapTools');if(box&&!box.querySelector('[data-o43open]'))box.insertAdjacentHTML('beforeend','<button type="button" class="mt43o" data-o43open="1" title="Table, salon, trampoline, voiture… à leur vraie taille">🪑 Objets à l’échelle</button>')}}
document.addEventListener('click',e=>{if(e.target.closest('[data-o43open]')){e.preventDefault();objPal43()}});
{const _at43=at41Tools;at41Tools=function(){_at43.apply(this,arguments);const el=$('#at41t');if(el&&!el.querySelector('[data-o43open]'))el.insertAdjacentHTML('beforeend','<div class="at41g"><h6>Objets</h6><button type="button" data-o43open="1"><span class="sw" aria-hidden="true">🪑</span><span>Objets à l’échelle</span></button></div>')}}
try{renderMapTools()}catch(e){}try{drawObj43()}catch(e){}

/* --- 4. application installable : service worker (site utilisable hors connexion) et bouton d’installation --- */
let BIP43=null;
const standalone43=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const ios43=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')&&document.querySelector('link[rel="manifest"]')){addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').then(reg=>{reg.addEventListener('updatefound',()=>{const w=reg.installing;if(!w)return;w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)toast42('Une nouvelle version du site est prête.',12000,['Recharger',()=>location.reload()])})})}).catch(e=>console.warn('sw',e))})}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();BIP43=e;inst43()});
addEventListener('appinstalled',()=>{BIP43=null;inst43();toast('Plantania est installée : retrouvez-la sur votre écran d’accueil.')});
function inst43(){const b=$('#mInstall43');if(!b)return;b.hidden=standalone43()||!(BIP43||ios43()||document.querySelector('link[rel="manifest"]'))}
{const ml=$('#menuList');if(ml){ml.insertAdjacentHTML('beforeend','<button type="button" id="mInstall43">📲 Installer l’application</button>');inst43();$('#mInstall43').addEventListener('click',async()=>{closeMenu();
  if(BIP43){BIP43.prompt();try{await BIP43.userChoice}catch(e){}BIP43=null;inst43();return}
  const d=document.createElement('div');d.className='obj43pal';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
  d.innerHTML=`<div class="o43box"><div class="o43hd"><h3>Installer Plantania</h3><button type="button" class="o43x" aria-label="Fermer">×</button></div>${ios43()?'<ol class="inst43"><li>Dans Safari, touchez le bouton <b>Partager</b> (carré avec une flèche vers le haut).</li><li>Choisissez <b>Sur l’écran d’accueil</b>.</li><li>Touchez <b>Ajouter</b> : l’icône Plantania apparaît avec vos autres applications.</li></ol>':'<ol class="inst43"><li>Dans Chrome ou Edge, ouvrez le menu du navigateur (⋮ ou …).</li><li>Choisissez <b>Installer Plantania</b> ou <b>Ajouter à l’écran d’accueil</b>.</li><li>Sur ordinateur, l’icône d’installation peut aussi apparaître à droite de la barre d’adresse.</li></ol>'}<p class="small">Une fois installé, le site s’ouvre en plein écran et reste utilisable sans connexion pour vos projets déjà enregistrés. La carte, la météo et le sol ont toujours besoin d’Internet.</p></div>`;
  document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.o43x'))d.remove()});d.querySelector('.o43x').focus()})}}

/* --- 5. projet exemple : un jardin de ville fictif, tout dessiné, pour découvrir le site --- */
const DEMO43={lat:50.5612,lon:4.6990,name:'Projet exemple : jardin de ville'};
const m2ll43=(x,y)=>[DEMO43.lat+y/111320,DEMO43.lon+x/mPer(DEMO43.lat)];
const rect43=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(([x,y])=>m2ll43(x,y));
const oval43=(cx,cy,rx,ry,n)=>Array.from({length:n||14},(_,k)=>{const a=k/(n||14)*2*Math.PI;return m2ll43(cx+Math.cos(a)*rx,cy+Math.sin(a)*ry)});
{const _lp43=loadParcel;loadParcel=function(lat,lon){if(S.demo43){++parcelTok;const R=rect43(-10,-18,10,17).map(([a,b])=>[b,a]);R.push(R[0]);S.parcel={ring:R,id:'exemple',src:'terrain fictif du projet exemple'};S.parcelErr=null;drawParcel();return}return _lp43.apply(this,arguments)}}
function shape43(mode,pts,ph){try{setPhase(ph)}catch(e){}setMode(mode);S.drawPts=pts;S.drawFlags=pts.map(()=>0);const cv=S.curve;S.curve=false;BLOCK42=true;try{finishShape()}finally{BLOCK42=false;S.curve=cv}}
function demo43(){closeMenu();try{saveNow(true)}catch(e){}newProject();PRJ.name=DEMO43.name;$('#projName').value=PRJ.name;S.demo43=true;
  if(AUD==='pro'){try{setAud('pub',true)}catch(e){}}
  S.lat=null;setSite(DEMO43.lat,DEMO43.lon,true);S.siteOk=true;try{gate41()}catch(e){}try{SITELOCK=true}catch(e){}
  ['massif','terrasse','mare','pelouse','potager','arbre','haie','fruit'].forEach(k=>setWant(k,true));
  S.env=Object.assign(S.env||{},{amb:'ang',care:'mid',who:['kids','bio','host'],water:'ok',diy:'me'});
  try{S.pmode='new'}catch(e){}
  shape43('obsPoly',rect43(-7,9,7,16.5),'exist');{const h=S.shapes[S.shapes.length-1];if(h){h.nat='bat';h.name='Maison';h.h=7}}
  setMode('obs');{const sel=$('#obsType');if(sel)sel.value='caduc'}try{addObstacle(...m2ll43(-7,-16))}catch(e){}{const o=S.obs[S.obs.length-1];if(o){o.name='Vieux pommier';o.h=5;o.w=5}}
  shape43('a_terrasse',rect43(-5,4,3,8.9),'create');
  shape43('obsShrub',[[-9.6,9],[-7.6,9],[-7.4,16.4],[-9.6,16.4]].map(([x,y])=>m2ll43(x,y)),'exist');
  shape43('lawn',[[-5,-17.3],[2,-17.3],[2.4,-10.8],[9.4,-10.6],[9.4,8.6],[-9.4,8.6],[-9.4,3.6],[-5.2,3.2],[-4.6,-4],[-5.4,-11.5]].map(([x,y])=>m2ll43(x,y)),'create');
  shape43('bed',[[-9.5,-11.5],[-6.2,-11.8],[-4.8,-7],[-5.6,-1],[-5.2,3],[-9.5,3.2]].map(([x,y])=>m2ll43(x,y)),'create');
  shape43('hedge',[[-9.8,-17.8],[9.8,-17.8],[9.8,8]].map(([x,y])=>m2ll43(x,y)),'create');
  shape43('pond',oval43(5.5,-5.5,2.4,1.8),'create');
  shape43('potager',rect43(3,-17,8.5,-11.5),'create');
  try{setMode('tree');siteClick(...m2ll43(6.5,4))}catch(e){}
  try{setMode('fruit');addFruit(...m2ll43(-2.5,-14.8));addFruit(...m2ll43(0.6,-12.4))}catch(e){}
  setMode('site');try{setPhase('create')}catch(e){}itemsChanged(true);try{renderEnvies()}catch(e){}try{renderCompo()}catch(e){}try{applyLayers()}catch(e){}saveNow(true);
  try{const O=wzOrder();wizGo(O.includes(4)?4:O[O.length-1])}catch(e){}window.scrollTo({top:0});
  toast42('Projet exemple ouvert : un jardin de ville fictif (20 × 35 m, près de Gembloux). Modifiez-le librement : vos autres projets restent dans « Mes projets ».',9000)}
{const _se43b=serialize;serialize=function(){const d=_se43b.apply(this,arguments);if(S.demo43)d.demo43=1;return d}}
let PEND43=false;
{const _rs43b=restoreState;restoreState=function(d){PEND43=!!(d&&d.demo43);S.demo43=PEND43;try{return _rs43b.apply(this,arguments)}finally{S.demo43=PEND43;PEND43=false;try{applyLayers()}catch(e){}}}}
{const _rp43b=resetProject;resetProject=function(){S.demo43=PEND43;return _rp43b.apply(this,arguments)}}
/* sur le terrain fictif, pas de photo aérienne ni de cadastre réels (ils ne correspondraient pas au dessin) */
{const _al43=applyLayers;applyLayers=function(){const r=_al43.apply(this,arguments);const on=!!S.demo43;document.documentElement.classList.toggle('demo43',on);if(on){try{Object.values(OVL).forEach(g=>map.removeLayer(g))}catch(e){}}return r}}
{const ml=$('#menuList');if(ml){const w=$('#mIntro43');(w||ml.firstElementChild).insertAdjacentHTML(w?'afterend':'beforebegin','<button type="button" id="mDemo43">Ouvrir le projet exemple</button>');$('#mDemo43').addEventListener('click',demo43)}}
{const _hh43=hero37Html;hero37Html=function(){const h=_hh43.apply(this,arguments);return h.replace(/(<button type="button" data-wexp="1">[\s\S]*?<\/button>)/,'$1<button type="button" data-demo43="1">Voir un projet exemple</button>')}}
document.addEventListener('click',e=>{if(e.target.closest('[data-demo43]')){e.preventDefault();demo43()}});
{const h=$('#hero36');if(h){h.remove();try{hero37()}catch(e){}}}

/* --- 6. coupes techniques : couches, épaisseurs et matériaux préconisés pour chaque aménagement fonctionnel --- */
/* Ordres de grandeur de la pratique belge et française (CCT Qualiroutes, NIT du CSTC/Buildwise, règles des fabricants) ; à adapter par l’entrepreneur. */
const soilOf43=a=>{try{return withSoil25(a,()=>cond().sol)}catch(e){try{return cond().sol}catch(e2){return'l'}}};
const SOILN43={s:'sableux (porteur et drainant)',l:'limoneux (sensible à l’eau et au gel)',a:'argileux (peu porteur, gonfle et se rétracte)'};
/* couleur et motif de chaque matériau */
const MATV43={terre:['#6E5236','soil'],fond:['#8B6B4A','soil'],geo:['#E8E4D8','geo'],c056:['#A79F92','grav2'],c032:['#B9B1A3','grav'],c26:['#DDD5C6','sand'],sable:['#E3D3A6','sand'],beton:['#B8B6B0','conc'],mortier:['#CFCBC2','conc'],paves:['#9C5A3C','block'],dalle:['#C9C1B1','block'],pierre:['#5E6B73','block'],ceram:['#D6CFC4','block'],bois:['#B07B4E','wood'],compo:['#7A6E64','wood'],lamb:['#8E6440','wood'],plot:['#3A3A3A','plot'],grav:['#D8CFBF','grav'],dolo:['#E2DACB','grav'],eau:['#7FC4D4','water'],liner:['#2F6E8A','line'],epdm:['#2B2B2B','line'],feutre:['#F2EFE7','geo'],gazon:['#6E9A42','grass'],drain:['#C9A64A','grav']};
function cut43(a){const o={...ADEF(a.kind),...(a.opts||{})},sol=soilOf43(a),car=a.kind==='allee'&&o.use==='voiture',arg=sol==='a',lim=sol==='l',L=[],N=[];let title='',kind='stack';
  const add=(n,e,m,k)=>L.push({n,e,m,k});
  if(a.kind==='piscine'){kind='pool';const t=o.type||'coque';title=PT[t]?PT[t].l:'Piscine';var depth=o.depth||(PT[t]||{d:1.5}).d;
    if(t==='naturelle'){add('Eau de baignade',0,`profondeur ${nf(o.depth||2,1)} m dans la zone de nage`,'eau');add('Membrane EPDM 1,14 mm (ou PVC armé 1,5 mm)',0.2,'soudée d’une pièce, remontée au-dessus du niveau de l’eau (bord capillaire)','epdm');add('Géotextile de protection 500 g/m²',0.5,'contre le poinçonnement par les cailloux et les racines','feutre');add('Sable de pose',5,'réglé et légèrement compacté','sable');add('Fond de fouille compacté',0,arg?'argile : drain périphérique et puits de décompression conseillés (nappe)':'pentes des berges 1/3 au plus dans la zone plantée','fond');
      N.push('Zone de régénération (plantes) : 30 à 50 % de la surface, 30 à 50 cm d’eau, substrat de gravier lavé 4/8 sans terre (5 à 10 cm).','Mur de séparation entre nage et régénération en sacs de sable stabilisé ou blocs, arrêté 20 à 30 cm sous l’eau.','Pas de terre végétale dans le bassin : elle nourrit les algues.')}
    else if(t==='coque'){add('Coque polyester',1,'posée de niveau, remplie d’eau au fur et à mesure du remblai','liner');add('Lit de sable stabilisé (ciment 150 kg/m³)',10,'réglé à ± 1 cm','sable');add('Empierrement 0/32 compacté',15,'ou radier béton armé de 15 cm si le sol est mou ou humide','c032');add('Géotextile 200 g/m²',0.5,'','geo');add('Fond de fouille compacté',0,arg?'argile : radier béton conseillé, drain et puits de décompression':'','fond');
      N.push('Remblai latéral en sable stabilisé (150 à 200 kg de ciment/m³) ou gravier roulé 4/8, monté par couches de 30 cm en même temps que le remplissage.','Ceinture béton armée de 15 à 20 cm sous les margelles, sur tout le pourtour.','Margelles collées au mortier-colle sur la ceinture, pente de 1 à 2 % vers l’extérieur.')}
    else if(t==='beton'){add('Revêtement d’étanchéité',0.2,'liner 75/100, membrane PVC armé 150/100 ou enduit + carrelage','liner');add('Radier en béton armé C25/30',20,'treillis double nappe, ferraillage relié aux murs','beton');add('Béton de propreté',5,'','beton');add('Empierrement 0/32 compacté',15,'','c032');add('Fond de fouille compacté',0,arg?'argile : drain périphérique et puits de décompression':'','fond');
      N.push('Murs en blocs à bancher de 20 cm remplis de béton et armés (ou voiles coulés), chaînage en tête sous les margelles.','Drain périphérique dans du gravier 4/8 enveloppé de géotextile, relié à un exutoire ou à un puits de décompression.')}
    else{add('Liner du kit',0.1,'tendu sans pli','liner');add('Tapis de sol (feutre)',0.5,'','feutre');add(arg?'Dalle béton armé':'Dalle béton ou sable stabilisé',arg?15:10,'parfaitement de niveau','beton');add('Empierrement 0/32 compacté',10,'','c032');add('Fond de fouille compacté',0,'','fond');N.push('Pour un kit semi-enterré, la partie enterrée reçoit un remblai drainant (gravier 4/8) et une contre-cloison si le fabricant l’impose.')}
    N.push(`Sol ${SOILN43[sol]||''} : ${arg?'prévoir un drain et un puits de décompression, ne jamais vider le bassin sans avis (poussée de la nappe)':'fond de fouille compacté, sans terre végétale'}.`);return{title,kind,L,N,sol,depth}}
  if(a.kind==='cloture'){kind='fence';title=(FM[o.model]||{l:'Clôture'}).l;const h=o.h||1.5,dep=Math.max(60,Math.round((h>1.6?80:60)));
    if(o.fix==='platine'){add('Poteau sur platine',0,'fixée par 4 chevilles chimiques M10','plot');add('Dalle ou muret en béton',Math.max(15,20),'béton C25/30, hors gel au droit des poteaux','beton');add('Empierrement 0/32',15,'','c032');add('Sol en place',0,'','fond')}
    else{add('Poteau scellé',0,`hauteur hors sol ${nf(h,2)} m`,'plot');add('Plot de scellement en béton',dep,`30 × 30 cm, profondeur ${dep} cm (hors gel : 60 cm au moins en Belgique)`,'beton');add('Fond du trou',5,'5 cm de gravier pour drainer le pied du poteau','c26');add('Sol en place',0,'','fond')}
    if(o.soub)add('Soubassement béton',0,'plaques de 25 cm entre les poteaux, enterrées de 5 cm','beton');
    N.push('Poteau tous les '+nf((FM[o.model]||{sp:2.5}).sp,2)+' m ; jambes de force aux angles et aux extrémités pour les grillages souples.',arg?'Argile : plots plus profonds (80 cm) et béton dosé à 350 kg/m³.':'Laisser prendre le béton 48 h avant de tendre le grillage ou de poser les panneaux.');return{title,kind,L,N,sol}}
  /* terrasses et allées */
  const M=AMAT[o.mat]||AMAT.gravier;title=M.l;const base=M.base;
  const fd=car?(arg||lim?30:25):(a.kind==='terrasse'?(arg?20:15):(arg?15:12)),sf=(car&&(arg||lim))||(arg&&a.kind==='terrasse'&&base!=='plots')?15:0;
  if(base==='plots'){kind='deck';const cer=o.mat==='ceram';
    if(cer){add('Dalles en grès cérame 2 cm',2,'60 × 60 cm, posées directement sur les plots (joints ouverts de 3 mm)','ceram')}
    else{add(o.mat==='composite'?'Lames en composite':'Lames en bois',o.mat==='composite'?2.3:2.7,`jeu de 5 à 8 mm entre lames, vissées ou clipsées${o.mat==='composite'?' ; dilatation en bout de lame':''}`,o.mat==='composite'?'compo':'bois');add('Lambourdes',4.5,`${o.mat==='composite'?'aluminium ou composite structurel, entraxe 30 à 40 cm':'bois classe 4, 45 × 70 mm, entraxe 40 à 50 cm'}, bande bitumineuse dessus`,'lamb')}
    add('Plots réglables',6,'hauteur selon le niveau (3 à 25 cm), tous les 50 à 60 cm sous les lambourdes','plot');add(arg?'Semelles en béton sous les plots':'Dalles de répartition sous les plots',arg?10:5,arg?'20 × 20 cm, sur 10 cm de 0/32 compacté':'dalles béton 40 × 40 × 5 cm','beton');
    add('Gravier ou concassé 0/20',5,'couche drainante et stable','c26');add('Géotextile anti-repousses',0.5,'100 à 150 g/m², recouvrements de 20 cm','geo');add('Sol décapé et compacté',0,'terre végétale retirée (10 à 15 cm), pente de 1 à 2 %','fond');
    N.push('Garder au moins 2 cm sous les lambourdes et une ventilation sur les côtés : le bois doit sécher.','Pente des lames : 1 à 2 % vers le jardin, jamais vers la façade.')}
  else if(base==='her'){kind='slab';add('Béton désactivé C25/30',car?15:12,'granulats apparents, treillis 150 × 150 × 6 mm à mi-épaisseur','beton');add('Film ou géotextile',0.3,'','geo');add('Empierrement 0/32 compacté',fd,'compacté par couches de 15 cm au plus','c032');if(sf)add('Sous-fondation 0/56',sf,'concassé grossier, pour répartir les charges sur un sol mou','c056');add('Géotextile de séparation 150 g/m²',0.5,'empêche le mélange avec le sol','geo');add('Fond de forme compacté',0,'','fond');
    N.push('Joints de dilatation tous les 4 m (cases de 16 m² au plus) et le long de la façade.','Pente de 1,5 à 2 % ; béton coulé par temps doux, protégé du gel et du soleil.')}
  else if(o.mat==='pasjap'){kind='stack';add('Pas en pierre ou béton',4,'40 à 60 cm de diamètre, posés au pas (60 à 65 cm d’axe à axe)','dalle');add('Sable ou gravillon 2/6',4,'pour caler le pas à 1 cm sous le gazon','sable');add('Terre compactée',0,'','fond');N.push('Le pas affleure le gazon : la tondeuse passe dessus.')}
  else if(o.mat==='dolomie'){kind='stack';add('Dolomie ou gravier 0/7 damé',car?8:6,'arrosé puis compacté à la plaque vibrante','dolo');add('Empierrement 0/32 compacté',fd,'','c032');if(sf)add('Sous-fondation 0/56',sf,'','c056');add('Géotextile 150 g/m²',0.5,'','geo');add('Fond de forme compacté',0,'','fond');N.push('Bordures (acier, bois classe 4 ou béton) indispensables pour tenir la dolomie.')}
  else if(o.mat==='gravier'){kind='stack';add('Gravier 6/14 dans les alvéoles',3,'1 cm au-dessus des alvéoles','grav');add('Dalles alvéolaires (stabilisateur)',3,car?'modèle carrossable (charge 400 t/m²)':'modèle piéton','block');add('Lit de pose 2/6',3,'','c26');add('Empierrement 0/32 compacté',fd,'','c032');if(sf)add('Sous-fondation 0/56',sf,'','c056');add('Géotextile 150 g/m²',0.5,'','geo');add('Fond de forme compacté',0,'','fond');N.push('Perméable : l’eau de pluie s’infiltre sur place.')}
  else{kind='paved';const th={paves:car?8:6,pnat:car?10:8,dalle:car?8:4,pierre:car?8:3}[o.mat]||5;const nm={paves:'Pavés béton ou klinkers',pnat:'Pavés en pierre naturelle',dalle:'Dalles en béton',pierre:'Dalles en pierre bleue'}[o.mat]||M.l;
    add(nm,th,`épaisseur ${th} cm${car?' (carrossable)':''} ; joints ${o.mat==='paves'||o.mat==='pnat'?'au sable fin ou mortier perméable':'de 3 à 5 mm'}`,o.mat==='pierre'?'pierre':o.mat==='dalle'?'dalle':'paves');
    add(o.mat==='pierre'?'Lit de pose : mortier drainant':'Lit de pose : concassé 2/6',o.mat==='pierre'?4:3,o.mat==='pierre'?'mortier drainant (ou 2/6 non lié pour les dalles épaisses), barbotine d’accrochage':'réglé à la règle, non compacté avant la pose','c26');
    add('Fondation : empierrement 0/32',fd,`concassé calcaire ou recyclé certifié, compacté par couches de 15 cm${car?' (portance ≥ 35 MPa)':''}`,'c032');if(sf)add('Sous-fondation : concassé 0/56',sf,arg?'sol argileux : couche de répartition indispensable':'','c056');
    add('Géotextile de séparation 150 g/m²',0.5,'','geo');add('Fond de forme compacté',0,'terre végétale retirée, pente de 1 à 2 %','fond');
    N.push('Bordures béton posées sur une fondation de béton maigre (10 à 15 cm) avec contrebutage, avant le revêtement.',car?'Pour une voiture, ne jamais poser sur sable seul : les pavés s’enfoncent sous les roues.':'Pour une terrasse contre la façade : 15 cm sous le seuil et pente vers le jardin.')}
  if(lim)N.push('Sol limoneux : il perd sa portance quand il est mouillé et gèle ; ne compactez pas sous la pluie et gardez la fondation drainante.');if(arg)N.push('Sol argileux : fondation épaissie et géotextile ; évacuez l’eau (pente, caniveau ou drain), sinon elle stagne sous la terrasse.');
  if(o.drain==='drain')N.push('Drain Ø 80 à 100 mm dans une tranchée de gravier 4/8 enveloppée de géotextile, en bas de pente.');if(o.drain==='caniveau')N.push('Caniveau à fente le long de la façade, relié à un exutoire (citerne, égout autorisé ou jardin de pluie).');
  return{title,kind,L,N,sol,car}}
/* dessin de la coupe en SVG, à l’échelle verticale */
function cutSvg43(C){const W=720,X0=40,X1=350,LX=372;const layers=C.L.filter(l=>l.e>0),tot=layers.reduce((s,l)=>s+l.e,0);const k=Math.max(2.2,Math.min(7,220/Math.max(10,tot)));
  const top=C.kind==='deck'?40:C.kind==='fence'?150:C.kind==='pool'?90:40;let y=top,svg='',lab='';const P='c43';
  const defs=`<defs><pattern id="${P}soil" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#6E5236"/><circle cx="3" cy="4" r="1.2" fill="#4E3A26"/><circle cx="10" cy="10" r="1" fill="#8A6A48"/></pattern>
   <pattern id="${P}grav" width="12" height="10" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2" fill="#8E8576"/><circle cx="9" cy="7" r="2.4" fill="#A0978A"/><circle cx="8" cy="2" r="1" fill="#6E6658"/></pattern>
   <pattern id="${P}grav2" width="18" height="14" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="3.6" fill="#7E7668"/><circle cx="13" cy="10" r="3.2" fill="#918878"/></pattern>
   <pattern id="${P}sand" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#E3D3A6"/><circle cx="2" cy="2" r=".7" fill="#B49F6A"/><circle cx="6" cy="5" r=".6" fill="#B49F6A"/></pattern>
   <pattern id="${P}conc" width="16" height="12" patternUnits="userSpaceOnUse"><rect width="16" height="12" fill="#BDBBB4"/><path d="M2 3l2 1-1 2zM10 8l3 0-1 2z" fill="#8F8D86"/><circle cx="12" cy="3" r=".8" fill="#77756F"/></pattern>
   <pattern id="${P}block" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0V40" stroke="#00000055" stroke-width="2"/></pattern>
   <pattern id="${P}wood" width="30" height="8" patternUnits="userSpaceOnUse"><path d="M0 3h30M0 6h20" stroke="#00000022" stroke-width=".8"/></pattern>
   <pattern id="${P}grass" width="6" height="8" patternUnits="userSpaceOnUse"><path d="M1 8l1-6M4 8l1-7" stroke="#4E7A2E" stroke-width="1"/></pattern></defs>`;
  const fill=l=>{const v=MATV43[l.k]||['#ccc','x'];return{c:v[0],p:v[1]}};
  let used=[];if(C.kind==='fence'){const b=layers.find(l=>l.k==='beton'),g=layers.find(l=>l.k==='c26');const pe=b?b.e*k:0,gh=g?g.e*k:0;svg+=`<rect x="${X0}" y="${top}" width="${X1-X0}" height="${pe+gh}" fill="url(#${P}soil)"/>`;const xm=(X0+X1)/2;if(g)svg+=`<rect x="${xm-20}" y="${top+pe}" width="40" height="${gh}" fill="url(#${P}grav)"/>`;if(b)used.push([b,top,pe]);if(g)used.push([g,top+pe,gh]);y=top+pe+gh}
  else layers.forEach((l,i)=>{const h=Math.max(l.k==='geo'||l.k==='feutre'||l.k==='liner'||l.k==='epdm'?3:5,l.e*k),f=fill(l);
    if(C.kind==='deck'&&(l.k==='bois'||l.k==='compo'||l.k==='lamb'||l.k==='plot'||l.k==='ceram'||(l.k==='beton'&&i<4))){used.push([l,y,h]);y+=h;return}
    if(f.p==='geo'||f.p==='line'){svg+=`<rect x="${X0}" y="${y}" width="${X1-X0}" height="${h}" fill="${f.c}"/><path d="M${X0} ${y+h/2}H${X1}" stroke="${f.p==='geo'?'#9A9488':'#1d1d1d'}" stroke-width="${f.p==='geo'?1.5:2.5}" stroke-dasharray="${f.p==='geo'?'6 4':''}"/>`}
    else{svg+=`<rect x="${X0}" y="${y}" width="${X1-X0}" height="${h}" fill="${f.c}"/>`;if(['soil','grav','grav2','sand','conc','wood','grass'].includes(f.p))svg+=`<rect x="${X0}" y="${y}" width="${X1-X0}" height="${h}" fill="url(#${P}${f.p})" opacity="${f.p==='wood'?1:.95}"/>`;if(f.p==='block'){const bw=C.kind==='paved'?Math.max(24,(C.car?20:20)*k*.9):60;for(let x=X0+bw;x<X1;x+=bw)svg+=`<path d="M${x} ${y}V${y+h}" stroke="#2b2b2b" stroke-width="1.6"/>`}}
    svg+=`<path d="M${X0} ${y+h}H${X1}" stroke="#00000033"/>`;used.push([l,y,h]);y+=h});
  /* sol en place sous les couches */
  svg+=`<rect x="${X0}" y="${y}" width="${X1-X0}" height="46" fill="url(#${P}soil)"/><path d="M${X0} ${y+46}q40 -6 80 0t80 0t80 0t80 0" stroke="#6E5236" fill="none"/>`;const ySol=y;
  /* éléments au-dessus selon le type */
  let over='';if(C.kind==='deck'){const D=used.filter(([l])=>['bois','compo','lamb','plot','ceram','beton'].includes(l.k)).map(([l,yy,h])=>({l,yy,h}));const base=D.find(d=>d.l.k==='beton'),plot=D.find(d=>d.l.k==='plot'),lamb=D.find(d=>d.l.k==='lamb'),lam=D.find(d=>d.l.k==='bois'||d.l.k==='compo'||d.l.k==='ceram');
    const yb=top+D.reduce((s,d)=>s+d.h,0);let yy=yb;[base,plot,lamb,lam].filter(Boolean).forEach(d=>{yy-=0});
    const hB=base?base.h:0,hP=plot?plot.h:0,hL=lamb?lamb.h:0,hS=lam?lam.h:0;const yBase=yb-hB,yPlot=yBase-hP,yLamb=yPlot-hL,ySurf=yLamb-hS;
    for(let x=X0+30;x<X1-10;x+=90){if(base)over+=`<rect x="${x-22}" y="${yBase}" width="44" height="${hB}" fill="#BDBBB4" stroke="#77756F"/>`;if(plot)over+=`<path d="M${x-14} ${yBase}h28l-6 ${-hP*.3}h-5v${-hP*.5}h7v${-hP*.2}h-26v${hP*.2}h7v${hP*.5}h-5z" fill="#3A3A3A"/>`}
    if(lamb)for(let x=X0+30;x<X1-10;x+=90)over+=`<rect x="${x-12}" y="${yLamb}" width="24" height="${hL}" fill="#8E6440" stroke="#5B3A22"/>`;
    if(lam){const c=MATV43[lam.l.k][0];over+=`<rect x="${X0-6}" y="${ySurf}" width="${X1-X0+12}" height="${hS}" fill="${c}" stroke="#4E3220"/>`;for(let x=X0+40;x<X1;x+=46)over+=`<path d="M${x} ${ySurf}v${hS}" stroke="#F6F1E6" stroke-width="2"/>`}
    used=used.map(([l,yy0,h])=>{const m={bois:ySurf,compo:ySurf,ceram:ySurf,lamb:yLamb,plot:yPlot,beton:yBase}[l.k];return[l,m!=null&&D.some(d=>d.l===l)?m:yy0,h]})}
  if(C.kind==='pool'){over+=`<rect x="${X0}" y="${top-70}" width="${X1-X0}" height="70" fill="#7FC4D4" opacity=".85"/><path d="M${X0} ${top-70}q20 -4 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" stroke="#fff" fill="none" opacity=".8"/><path d="M${X0+150} ${top-48}l14 -8 0 12 14 -8" stroke="#2F6E8A" stroke-width="2" fill="none"/><text x="${X0+8}" y="${top-50}" font-size="11.5" fill="#0E4A5C">Eau : profondeur ${nf(C.depth||1.5,1)} m</text><text x="${X0+8}" y="${top-34}" font-size="10.5" fill="#0E4A5C">(eau non représentée à l’échelle)</text>`}
  if(C.kind==='fence'){const b=C.L.find(l=>l.k==='beton'),pe=b?b.e*k:0;const xm=(X0+X1)/2;over+=`<rect x="${X0}" y="${top-6}" width="${X1-X0}" height="6" fill="#6E9A42"/><rect x="${xm-20}" y="${top}" width="40" height="${pe}" fill="url(#${P}conc)" stroke="#77756F"/><rect x="${xm-5}" y="${top-130}" width="10" height="${130+pe-8}" fill="#3A3F44"/><path d="M${xm+5} ${top-118}H${X1} M${xm+5} ${top-30}H${X1} M${X0} ${top-118}H${xm-5} M${X0} ${top-30}H${xm-5}" stroke="#3A3F44" stroke-width="2"/>`;for(let x=X0;x<X1;x+=14)over+=`<path d="M${x} ${top-118}V${top-30}" stroke="#3A3F44" stroke-width=".8" opacity=".7"/>`}
  /* étiquettes avec traits de rappel */
  let ly=Math.max(28,top-20);used.forEach(([l,yy,h])=>{const cy=yy+h/2,ty=Math.max(ly,cy);ly=ty+30;lab+=`<path d="M${X1+2} ${cy}L${LX-6} ${ty-4}" stroke="#555" stroke-width=".8" fill="none"/><circle cx="${X1+2}" cy="${cy}" r="2" fill="#555"/><text x="${LX}" y="${ty-6}" font-size="12.5" font-weight="700" fill="#1F2A22">${esc(l.n)}${l.e>=1?` · ${nf(l.e,l.e%1?1:0)} cm`:''}</text>${l.m?`<text x="${LX}" y="${ty+8}" font-size="10.5" fill="#5C6159">${esc(l.m.length>52?l.m.slice(0,50).replace(/[ ,;(]+\S*$/,'')+'…':l.m)}</text>`:''}`});
  const H=Math.max(ySol+78,ly+16);
  /* cote totale */
  const exc=layers.filter(l=>!['bois','compo','lamb','plot','eau'].includes(l.k)).reduce((s,l)=>s+l.e,0);
  const dim=C.kind==='fence'?'':`<path d="M${X0-18} ${C.kind==='deck'?used[0]?used[0][1]:top:top}V${ySol}" stroke="#C9821E" stroke-width="1.4"/><path d="M${X0-24} ${C.kind==='deck'?(used[0]?used[0][1]:top):top}h12M${X0-24} ${ySol}h12" stroke="#C9821E" stroke-width="1.4"/><text x="${X0-22}" y="${(top+ySol)/2}" font-size="11" fill="#9A6B1F" transform="rotate(-90 ${X0-22} ${(top+ySol)/2})" text-anchor="middle">${nf(tot,0)} cm</text>`;
  return{svg:`<svg viewBox="0 0 ${W} ${H}" class="cut43" role="img" aria-label="Coupe technique : ${esc(C.title)}">${defs}<rect width="${W}" height="${H}" fill="#FBF8F1"/>${svg}${over}${dim}${lab}<text x="${X0}" y="${H-8}" font-size="10" fill="#7A7A70">Coupe de principe, épaisseurs à l’échelle (sauf l’eau). Sol ${esc(SOILN43[C.sol]||'')}.</text></svg>`,tot,exc}}
function cutHtml43(a){const C=cut43(a),R=cutSvg43(C);const rows=C.L.filter(l=>l.k!=='fond'&&l.k!=='eau').map(l=>`<tr><td>${esc(l.n)}</td><td>${l.e>=1?nf(l.e,l.e%1?1:0)+' cm':l.e>0?'—':''}</td><td>${esc(l.m||'')}</td></tr>`).join('');
  return `<div class="cut43w">${R.svg}<table class="stack cut43t"><thead><tr><th>Couche (de haut en bas)</th><th>Épaisseur</th><th>Matériau et mise en œuvre</th></tr></thead><tbody>${rows}</tbody></table>${C.kind!=='pool'&&C.kind!=='fence'?`<p class="small"><b>Profondeur à terrasser</b> : environ ${nf(R.exc,0)} cm sous le niveau fini${C.kind==='deck'?' (plus la hauteur des plots, réglable)':''}.</p>`:''}<ul class="small">${C.N.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><p class="small muted">Valeurs indicatives de bonne pratique, à valider par l’entrepreneur selon l’étude du sol et les charges réelles.</p></div>`}
function cutOpen43(a,title){const d=document.createElement('div');d.className='obj43pal';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.innerHTML=`<div class="o43box cut43box"><div class="o43hd"><h3>Coupe technique · ${esc(title)}</h3><button type="button" class="o43x" aria-label="Fermer">×</button></div>${cutHtml43(a)}<div class="chips"><button type="button" data-cut43dl="1">Télécharger l’image</button></div></div>`;
  document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.o43x'))d.remove();if(e.target.closest('[data-cut43dl]')){const s=d.querySelector('svg.cut43');const url=URL.createObjectURL(new Blob([s.outerHTML],{type:'image/svg+xml'}));const l=document.createElement('a');l.href=url;l.download='coupe-technique-'+title.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.svg';l.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}});
  if(LANG!=='fr')try{setLang(LANG)}catch(e){}d.querySelector('.o43x').focus()}
/* boutons « Voir la coupe technique » dans les fiches */
{const _ac43=amenCard;amenCard=function(a,I){const h=_ac43(a,I);return h.replace(/<\/div>$/,`<div class="chips cut43b"><button type="button" class="pri" data-cut43a="${a.id}">📐 Voir la coupe technique</button></div></div>`)}}
{const _fc43=fenceCard;fenceCard=function(f,i){const h=_fc43(f,i);return h.replace(/<\/div>$/,`<div class="chips cut43b"><button type="button" data-cut43f="${f.id}">📐 Voir la coupe technique</button></div></div>`)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-cut43a],[data-cut43f]');if(!b)return;e.preventDefault();
  if(b.dataset.cut43a){const a=(S.amen||[]).find(x=>String(x.id)===b.dataset.cut43a);if(a)cutOpen43(a,aName(a))}
  else{const f=S.fences.find(x=>String(x.id)===b.dataset.cut43f);if(f)cutOpen43({kind:'cloture',opts:f,pts:f.pts,soil:f.soil},'Clôture '+(S.fences.indexOf(f)+1))}});
/* fiche de l’élément (Éléments et propriétés) : lien vers la coupe */
{const _eh43=editorHtml;editorHtml=function(kind,it){const h=_eh43(kind,it);if(!it||kind!=='amen'&&kind!=='fences')return h;if(h.includes('ed42ro'))return h;return h.replace('<div class="ed42ok">',`<p class="small"><button type="button" class="linkb" ${kind==='amen'?'data-cut43a':'data-cut43f'}="${it.id}">📐 Voir la coupe technique (couches et matériaux)</button></p><div class="ed42ok">`)}}
/* rapport : tableau des couches pour chaque aménagement fonctionnel */
{const _vs43=v4Sections;v4Sections=function(){const o=_vs43();try{(S.amen||[]).forEach(a=>{const C=cut43(a);const t=aName(a).toUpperCase();const sec=o.find(s=>s.title===t);const tb={h:'Coupe technique : couches, du revêtement au sol',head:['Couche','Épaisseur','Matériau et mise en œuvre'],rows:C.L.filter(l=>l.k!=='fond').map(l=>[l.n,l.e>=1?nf(l.e,l.e%1?1:0)+' cm':'',l.m||'']),w:[4200,1600,8438]};if(sec){sec.tables=sec.tables||[];sec.tables.push(tb)}})}catch(e){console.warn(e)}return o}}

/* --- 6 bis. coupes techniques en bloc 3D « écorché » : chaque couche dépasse de celle du dessus et montre sa matière --- */
function cutSvg43(C){const R=rng42(31+C.L.length*7);const P='c'+Math.floor(R()*1e6);let cid=0,defs='',out='';
  const OX=64,OY=-36,X0=60,clip=(pts)=>{const id=P+'k'+(cid++);defs+=`<clipPath id="${id}"><polygon points="${pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')}"/></clipPath>`;return id};
  const poly=(pts,f,extra)=>`<polygon points="${pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="${f}" ${extra||''}/>`;
  const shade=(c,d)=>{try{return hexMix(c,d)}catch(e){return c}};
  /* matières procédurales */
  const stones=(bb,rmin,rmax,cols,dens,flat)=>{let s='';const n=Math.min(700,Math.round(bb[2]*bb[3]*dens/((rmin+rmax)**2/4)));for(let i=0;i<n;i++){const x=bb[0]+R()*bb[2],y=bb[1]+R()*bb[3],r=rmin+R()*(rmax-rmin),c=cols[Math.floor(R()*cols.length)],ry=r*(flat?.5:.72+R()*.2),a=(R()*60-30).toFixed(0);
    s+=`<ellipse cx="${x.toFixed(1)}" cy="${(y+r*.25).toFixed(1)}" rx="${r.toFixed(1)}" ry="${ry.toFixed(1)}" fill="#00000030" transform="rotate(${a} ${x.toFixed(1)} ${y.toFixed(1)})"/><ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${r.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${c}" transform="rotate(${a} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;if(r>2)s+=`<ellipse cx="${(x-r*.3).toFixed(1)}" cy="${(y-ry*.35).toFixed(1)}" rx="${(r*.35).toFixed(1)}" ry="${(ry*.25).toFixed(1)}" fill="#ffffff" opacity=".28"/>`}return s};
  const dots=(bb,r,cols,dens)=>{let s='';const n=Math.min(900,Math.round(bb[2]*bb[3]*dens));for(let i=0;i<n;i++)s+=`<circle cx="${(bb[0]+R()*bb[2]).toFixed(1)}" cy="${(bb[1]+R()*bb[3]).toFixed(1)}" r="${(r*(.6+R()*.8)).toFixed(2)}" fill="${cols[i%cols.length]}"/>`;return s};
  const TEX={
   fond:bb=>dots(bb,1.6,['#4E3A26','#7A5A3C','#5C452E'],.035)+Array.from({length:Math.round(bb[2]/60)},()=>{const x=bb[0]+R()*bb[2],y=bb[1]+R()*bb[3]*.5;return `<path d="M${x.toFixed(0)} ${y.toFixed(0)} q${(R()*16-8).toFixed(0)} 10 ${(R()*10-5).toFixed(0)} 22 t${(R()*8-4).toFixed(0)} 16" stroke="#3E2C1C" stroke-width=".9" fill="none" opacity=".55"/>`}).join(''),
   terre:bb=>TEX.fond(bb),
   c032:bb=>stones(bb,2.6,5.2,['#A9A194','#C2BAAD','#8F887C','#B5AD9F','#9C9486'],.85),
   c056:bb=>stones(bb,4,8.5,['#9E9688','#B4AC9E','#857E72','#A59D90'],.9),
   c26:bb=>stones(bb,1,2,['#BEB6A8','#D4CDBF','#A49C8E'],.9),
   grav:bb=>stones(bb,1.6,3.2,['#D9D0BF','#BFB5A2','#E8E0D0','#A99F8C'],.9),
   dolo:bb=>dots(bb,.9,['#CFC6B4','#F0EBE0','#B8AE9A'],.5),
   drain:bb=>stones(bb,2,4,['#D7C9A0','#C2B386','#E4D8B6'],.9),
   sable:bb=>dots(bb,.65,['#C9B27A','#B59C62','#E9DBB4','#D6C38E'],.6),
   beton:bb=>dots(bb,.9,['#8F8D86','#A9A7A0','#77756F','#CFCDC6'],.16)+stones(bb,1.2,2.4,['#9C9A93','#B3B1AA'],.12),
   mortier:bb=>dots(bb,.7,['#A9A7A0','#BDBBB4'],.2),
   geo:bb=>{let s='';for(let x=bb[0]-bb[3];x<bb[0]+bb[2];x+=3)s+=`<path d="M${x.toFixed(1)} ${(bb[1]+bb[3]).toFixed(1)}l${bb[3].toFixed(1)} ${(-bb[3]).toFixed(1)}" stroke="#BDB7A8" stroke-width=".6"/>`;return s},
   feutre:bb=>TEX.geo(bb),epdm:()=>'',liner:()=>'',eau:()=>''};
  const layers=C.L.filter(l=>l.e>0&&l.k!=='eau');
  const DECK=new Set(['bois','compo','lamb','plot','ceram']);const deck=C.kind==='deck';
  const cont=layers.filter((l,i)=>!(deck&&(DECK.has(l.k)||(l.k==='beton'&&i<4))));const dk=deck?layers.filter(l=>!cont.includes(l)):[];
  const n=cont.length,step=Math.max(16,Math.min(36,200/Math.max(1,n))),tot=cont.reduce((s,l)=>s+l.e,0)+(deck?dk.reduce((s,l)=>s+l.e,0):0);
  const k=Math.max(2.4,Math.min(7.5,230/Math.max(10,tot)));const X1=X0+(deck?300:170)+(n-1)*step;
  const top=C.kind==='pool'?160:C.kind==='fence'?200:deck?140:104;
  /* hauteur des éléments de terrasse (au-dessus des couches continues) */
  const hOf=l=>Math.max(l.k==='geo'||l.k==='feutre'||l.k==='liner'||l.k==='epdm'?4:6,l.e*k);
  const dH=dk.reduce((s,l)=>s+hOf(l),0);let y=top+dH;const yCont0=y,items=[];
  /* couches continues, de bas en haut pour que le dessus recouvre */
  const geo=cont.map((l,i)=>{const h=hOf(l),yy=y;y+=h;return{l,y:yy,h,xr:X1-(n-1-i)*step,num:0}});const yBot=y;
  const soilH=54,soilXr=X1+step;
  const face=(x0,y0,x1,y1,l,kind,df)=>{const ox=OX*(df||1),oy=OY*(df||1);const v=MATV43[l.k]||['#ccc'];let base=v[0];const pts=kind==='front'?[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]:kind==='side'?[[x1,y0],[x1+ox,y0+oy],[x1+ox,y1+oy],[x1,y1]]:[[x0,y0],[x1,y0],[x1+ox,y0+oy],[x0+ox,y0+oy]];
    const id=clip(pts),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),bb=[Math.min(...xs)-6,Math.min(...ys)-6,Math.max(...xs)-Math.min(...xs)+12,Math.max(...ys)-Math.min(...ys)+12];
    let s=poly(pts,base);const T=TEX[l.k];
    if(T)s+=`<g clip-path="url(#${id})">${T(bb)}</g>`;
    if(['paves','dalle','pierre','ceram'].includes(l.k)){const bw=l.k==='paves'?22:l.k==='pierre'?52:40;let g='';if(kind==='front'){for(let x=x0+bw;x<x1;x+=bw)g+=`<path d="M${x} ${y0}V${y1}" stroke="#00000066" stroke-width="1.4"/>`;g+=`<path d="M${x0} ${y0+1}H${x1}" stroke="#ffffff55" stroke-width="1.2"/>`}
      else if(kind==='top'){for(let x=x0;x<x1+OX;x+=bw)g+=`<path d="M${x} ${y0}l${OX} ${OY}" stroke="#00000055" stroke-width="1.2"/>`;for(let f=1;f<4;f++){const t=f/4;g+=`<path d="M${x0+OX*t} ${y0+OY*t}H${x1+OX*t}" stroke="#00000055" stroke-width="1.2"/>`}}
      else{for(let f=1;f<4;f++){const t=f/4;g+=`<path d="M${x1+OX*t} ${y0+OY*t}V${y1+OY*t}" stroke="#00000055" stroke-width="1.2"/>`}}s+=`<g clip-path="url(#${id})">${g}</g>`}
    if(kind==='side')s+=poly(pts,'#000',`opacity=".2"`);if(kind==='top')s+=poly(pts,'#fff',`opacity=".14"`);s+=poly(pts,'none',`stroke="#00000040" stroke-width=".8"`);return s};
  /* sol en place */
  const soilL={k:'fond'};out+=face(X0,yBot,soilXr,yBot+soilH,soilL,'side')+face(X0,yBot,soilXr,yBot+soilH,soilL,'front')+face(X0,yBot,soilXr,yBot+soilH,soilL,'top');
  out+=`<path d="M${X0} ${yBot+soilH}q30 8 60 0t60 0t60 0t60 0t60 0" stroke="none" fill="#FBF8F1"/>`;
  for(let i=geo.length-1;i>=0;i--){const g=geo[i];out+=face(X0,g.y,g.xr,g.y+g.h,g.l,'top')+face(X0,g.y,g.xr,g.y+g.h,g.l,'side')+face(X0,g.y,g.xr,g.y+g.h,g.l,'front');if(g.l.k==='geo'||g.l.k==='feutre')out+=`<path d="M${X0} ${g.y+g.h/2}H${g.xr}l${OX} ${OY}" stroke="#9A9488" stroke-width="1" stroke-dasharray="5 3" fill="none"/>`;if(g.l.k==='epdm'||g.l.k==='liner')out+=`<path d="M${X0} ${g.y+1}H${g.xr}l${OX} ${OY}" stroke="#ffffff66" stroke-width="1" fill="none"/>`}
  /* bordure pour les revêtements posés */
  if(['paved','stack','slab'].includes(C.kind)&&geo.length>1&&!/Pas en/.test(C.L[0].n)){const yt=geo[0].y-6,yb=geo[Math.min(2,geo.length-1)].y+geo[Math.min(2,geo.length-1)].h,bx=X0-26;const bl={k:'beton'};
    out+=face(bx-8,yb-20,bx+30,yb+8,{k:'mortier'},'front')+face(bx,yt,bx+22,yb-20,bl,'top')+face(bx,yt,bx+22,yb-20,bl,'front');items.push({n:'Bordure sur béton maigre',e:0,m:'contrebutée, posée avant le revêtement',x:bx+11,y:(yt+yb)/2,side:'l'})}
  /* terrasse sur plots : semelles, plots, lambourdes, lames (écorché) */
  if(deck){const g0=geo[0]||{xr:X1,y:yCont0};const lam=dk.find(l=>['bois','compo','ceram'].includes(l.k)),lb=dk.find(l=>l.k==='lamb'),pl=dk.find(l=>l.k==='plot'),se=dk.find(l=>l.k==='beton');
    const hS=se?hOf(se):0,hP=pl?hOf(pl):0,hL=lb?hOf(lb):0,hB=lam?hOf(lam):0;const ySe=yCont0-hS,yPl=ySe-hP,yLb=yPl-hL,yBd=yLb-hB;const xs=[];for(let x=X0+40;x<g0.xr-30;x+=Math.max(80,(g0.xr-X0-60)/3))xs.push(x);
    xs.slice().reverse().forEach(x=>{const t=.12,cx=x+OX*t,cy=0+OY*t;
      if(se)out+=face(cx-18,ySe+cy,cx+18,yCont0+cy,se,'top',.4)+face(cx-18,ySe+cy,cx+18,yCont0+cy,se,'side',.4)+face(cx-18,ySe+cy,cx+18,yCont0+cy,se,'front',.4);
      if(pl){const px=x+OX*(t+.2),py=OY*(t+.2);out+=`<path d="M${px-11} ${ySe+py}h22l-5 ${-hP*.28}h-4v${-hP*.5}h6v${-hP*.22}h-26v${hP*.22}h6v${hP*.5}h-4z" fill="#3A3A3A"/><path d="M${px-4} ${yPl+py+hP*.25}v${hP*.5}" stroke="#ffffff40" stroke-width="2"/>`}});
    if(lb)xs.forEach(x=>{const L0={k:'lamb'};out+=`<polygon points="${x-9},${yLb} ${x+9},${yLb} ${x+9+OX},${yLb+OY} ${x-9+OX},${yLb+OY}" fill="${shade('#8E6440',18)}" stroke="#5B3A22" stroke-width=".6"/><polygon points="${x+9},${yLb} ${x+9+OX},${yLb+OY} ${x+9+OX},${yPl+OY} ${x+9},${yPl}" fill="#6E4A2C"/><rect x="${x-9}" y="${yLb}" width="18" height="${hL}" fill="#8E6440" stroke="#5B3A22" stroke-width=".6"/>`});
    if(lam){const xr=xs.length>1?xs[xs.length-1]-14:g0.xr;const c=MATV43[lam.k][0];const nb=7;for(let j=nb-1;j>=0;j--){const t0=j/nb,t1=(j+.86)/nb;out+=`<polygon points="${X0+OX*t0},${yBd+OY*t0} ${xr+OX*t0},${yBd+OY*t0} ${xr+OX*t1},${yBd+OY*t1} ${X0+OX*t1},${yBd+OY*t1}" fill="${shade(c,(j%2?10:-6))}" stroke="#00000030" stroke-width=".5"/>`;for(let q=0;q<3;q++){const tt=t0+(t1-t0)*(.3+q*.2);out+=`<path d="M${(X0+OX*tt+R()*40).toFixed(1)} ${(yBd+OY*tt).toFixed(1)}h${(40+R()*80).toFixed(0)}" stroke="#00000018" stroke-width=".7"/>`}}
      out+=`<rect x="${X0}" y="${yBd}" width="${xr-X0}" height="${hB}" fill="${shade(c,-16)}" stroke="#00000055" stroke-width=".6"/><polygon points="${xr},${yBd} ${xr+OX},${yBd+OY} ${xr+OX},${yBd+OY+hB} ${xr},${yBd+hB}" fill="${shade(c,-40)}"/>`}
    [[lam,yBd,hB,X0+40],[lb,yLb,hL,xs[xs.length-1]||X0+30],[pl,yPl,hP,(xs[xs.length-1]||X0+30)+OX*.32],[se,ySe,hS,(xs[xs.length-2]||X0+90)+OX*.12]].forEach(([l,yy,h,x])=>{if(l)items.push({l,y:yy+h/2+(l===pl?OY*.32:l===se?OY*.12:0),x})})}
  /* bassin : eau au-dessus des couches */
  if(C.kind==='pool'){const g0=geo[0];const xr=g0?g0.xr:X1,yw=top-58;out+=`<polygon points="${X0},${yw} ${xr},${yw} ${xr+OX},${yw+OY} ${X0+OX},${yw+OY}" fill="#9FD7E3" opacity=".9"/><rect x="${X0}" y="${yw}" width="${xr-X0}" height="${top-yw}" fill="#6FBFD2" opacity=".85"/><polygon points="${xr},${yw} ${xr+OX},${yw+OY} ${xr+OX},${top+OY} ${xr},${top}" fill="#4FA6BC" opacity=".9"/>`;
    for(let i=0;i<6;i++){const x=X0+20+R()*(xr-X0-60),t=R();out+=`<path d="M${(x+OX*t).toFixed(1)} ${(yw+OY*t).toFixed(1)}q8 -3 16 0t16 0" stroke="#ffffff" stroke-width="1.2" fill="none" opacity=".7"/>`}
    out+=`<path d="M${X0+12} ${yw+26}l10 -6v10l10 -6" stroke="#ffffff" stroke-width="1.6" fill="none"/><text x="${X0+30}" y="${yw+34}" font-size="12" font-weight="700" fill="#0E4A5C">Eau · ${nf(C.depth||1.5,1)} m</text><text x="${X0+30}" y="${yw+48}" font-size="10" fill="#0E4A5C">(hauteur non à l’échelle)</text>`}
  /* clôture : poteau dans son plot de béton */
  if(C.kind==='fence'){const b=C.L.find(l=>l.k==='beton'&&l.e>=20),g=C.L.find(l=>l.k==='c26'),xm=X0+(X1-X0)*.45,pe=b?b.e*k:0,gh=g?g.e*k:0;
    out=face(X0,top,X1,top+pe+gh+30,soilL,'side')+face(X0,top,X1,top+pe+gh+30,soilL,'front')+face(X0,top,X1,top+pe+gh+30,{k:'terre'},'top');
    out+=`<polygon points="${X0},${top} ${X1},${top} ${X1+OX},${top+OY} ${X0+OX},${top+OY}" fill="#6E9A42" opacity=".9"/>`;for(let i=0;i<80;i++){const t=R(),x=X0+R()*(X1-X0)+OX*t,yy=top+OY*t;out+=`<path d="M${x.toFixed(1)} ${yy.toFixed(1)}l${(R()*3-1.5).toFixed(1)} -${(3+R()*5).toFixed(1)}" stroke="#4E7A2E" stroke-width="1"/>`}
    if(b)out+=face(xm-22,top,xm+22,top+pe,b,'front');if(g)out+=face(xm-22,top+pe,xm+22,top+pe+gh,g,'front');
    const ph=150;out+=`<rect x="${xm-6}" y="${top-ph}" width="12" height="${ph+pe-6}" fill="#3A3F44"/><rect x="${xm-6}" y="${top-ph}" width="4" height="${ph+pe-6}" fill="#ffffff22"/>`;
    const panel=(x0,x1)=>{let s=`<path d="M${x0} ${top-ph+14}H${x1}M${x0} ${top-24}H${x1}" stroke="#3A3F44" stroke-width="2.2"/>`;for(let x=x0+8;x<x1;x+=12)s+=`<path d="M${x} ${top-ph+14}V${top-24}" stroke="#3A3F44" stroke-width="1"/>`;return s};out+=panel(X0+4,xm-6)+panel(xm+6,X1-4);
    if(b)items.push({l:b,x:xm,y:top+pe/2});if(g)items.push({l:g,x:xm,y:top+pe+gh/2});items.push({n:C.L[0].n,e:0,m:C.L[0].m,x:xm,y:top-ph*.6})}
  else geo.forEach(g=>items.push({l:g.l,x:g.xr-18,y:g.y+g.h/2}));
  /* pastilles numérotées et légende */
  const ord=items.map(it=>({...it,yy:it.y})).sort((a,b)=>a.yy-b.yy);{const pl2=[];ord.forEach(o=>{let g=0;while(g<12&&pl2.some(q=>Math.hypot(q.x-o.x,q.yy-o.yy)<22)){o.x+=22;g++}pl2.push(o)})}const LX=Math.max(X1,soilXr)+OX+34,W=LX+330;let ly=Math.max(24,Math.min(...ord.map(o=>o.yy))-10),leg='',mk='';
  ord.forEach((it,i)=>{const L_=it.l||it,num=i+1;mk+=`<circle cx="${it.x}" cy="${it.yy}" r="9" fill="#1F3D2B" stroke="#FBF8F1" stroke-width="1.6"/><text x="${it.x}" y="${it.yy+3.8}" font-size="10.5" font-weight="700" fill="#FBF8F1" text-anchor="middle">${num}</text>`;
    const ty=Math.max(ly,it.yy-6);const m=L_.m||'';const lines=[];let cur='';m.split(' ').forEach(w=>{if((cur+' '+w).trim().length>48){lines.push(cur.trim());cur=w}else cur+=' '+w});if(cur.trim())lines.push(cur.trim());const ml=lines.slice(0,2);if(lines.length>2)ml[1]=ml[1].replace(/[ ,;]*$/,'')+'…';
    leg+=`<circle cx="${LX+9}" cy="${ty+4}" r="9" fill="#1F3D2B"/><text x="${LX+9}" y="${ty+7.8}" font-size="10.5" font-weight="700" fill="#FBF8F1" text-anchor="middle">${num}</text><text x="${LX+26}" y="${ty+8}" font-size="12.5" font-weight="700" fill="#1F2A22">${esc(L_.n)}${L_.e>=1?`<tspan fill="#9A6B1F"> · ${nf(L_.e,L_.e%1?1:0)} cm</tspan>`:''}</text>${ml.map((t,j)=>`<text x="${LX+26}" y="${ty+22+j*12.5}" font-size="10.5" fill="#5C6159">${esc(t)}</text>`).join('')}`;ly=ty+30+ml.length*12.5});
  const H=Math.max(yBot+soilH+40,ly+16,C.kind==='fence'?top+150:0);
  const exc=layers.filter(l=>!['bois','compo','lamb','plot','eau'].includes(l.k)).reduce((s,l)=>s+l.e,0);
  const yTopDim=deck&&dk.length?yCont0-dH:top;const dim=C.kind==='fence'?'':`<g stroke="#C9821E" stroke-width="1.3"><path d="M${X0-40} ${yTopDim}V${yBot}"/><path d="M${X0-46} ${yTopDim}h12M${X0-46} ${yBot}h12"/></g><text x="${X0-46}" y="${(yTopDim+yBot)/2}" font-size="11.5" font-weight="700" fill="#9A6B1F" transform="rotate(-90 ${X0-46} ${(yTopDim+yBot)/2})" text-anchor="middle">${nf(tot,0)} cm</text>`;
  const title=`<text x="${X0-46}" y="22" font-family="Fraunces,Georgia,serif" font-size="17" fill="#1F3D2B">${esc(C.title)}</text><text x="${X0-46}" y="38" font-size="10.5" fill="#7A7A70">Coupe de principe · épaisseurs à l’échelle${C.kind==='pool'?' (sauf l’eau)':''} · sol ${esc(SOILN43[C.sol]||'')}</text>`;
  const sh=`<filter id="${P}sh" x="-10%" y="-10%" width="130%" height="130%"><feDropShadow dx="6" dy="10" stdDeviation="8" flood-color="#2b2418" flood-opacity=".22"/></filter>`;
  return{svg:`<svg viewBox="0 0 ${W} ${H+10}" class="cut43" role="img" aria-label="Coupe technique : ${esc(C.title)}"><defs>${defs}${sh}</defs><rect width="${W}" height="${H+10}" fill="#FBF8F1"/>${title}<g filter="url(#${P}sh)">${out}</g>${mk}${dim}${leg}</svg>`,tot,exc}}

/* ================= v44 : variantes du projet et comparaison ; partage par lien ================= */
/* --- 1. résumé chiffré du projet, mis à jour à chaque enregistrement --- */
function sum44(){const o={t:Date.now()};const A=p=>p&&p.length>2?areaLL(p):0,sumA=(arr,f)=>(arr||[]).filter(f||(()=>1)).reduce((s,x)=>s+A(x.pts),0);
  try{o.parcel=S.parcel&&S.parcel.ring?areaLL(S.parcel.ring.map(([lo,la])=>[la,lo])):(S.plots&&S.plots[0]?A(S.plots[0].pts):0)}catch(e){}
  try{o.massif=S.bed&&S.bed.ll?A(S.bed.ll):0;o.pelouse=sumA(S.lawns);o.mare=sumA(S.ponds);o.potager=sumA(S.potagers);o.verger=sumA(S.orchards);
    o.terrasse=sumA(S.amen,a=>a.kind==='terrasse');o.allee=sumA(S.amen,a=>a.kind==='allee');o.piscine=sumA(S.amen,a=>a.kind==='piscine');
    o.haies=(S.hedges||[]).reduce((s,h)=>s+(h.pts&&h.pts.length>1?lenLL(h.pts):0),0);o.arbres=(S.trees||[]).length+(S.fruits||[]).length;
    o.imper=(S.amen||[]).reduce((s,a)=>{const m=AMAT[((a.opts||{}).mat)||'']||{perm:0};return s+(a.kind==='piscine'||(m.perm||0)<.5?A(a.pts):0)},0)}catch(e){}
  try{o.plantes=S.lastCompo&&S.lastCompo.rows?S.lastCompo.rows.reduce((s,x)=>s+(x.qty||0),0):0}catch(e){}
  try{const B=budgetTotals(budgetLines());o.pro=B.pro;o.diy=B.diy}catch(e){}
  try{o.hrs=maintPlan().reduce((s,x)=>s+(x.hrs||0),0)}catch(e){}
  try{const W=[...S.want].filter(k=>WST40[k]);o.envies=W.length;o.placees=W.filter(k=>{try{return !!WST40[k][0]()}catch(e){return false}}).length}catch(e){}
  try{o.objets=(S.obj43||[]).length}catch(e){}return o}
let SUMT44=0;
{const _sn44=saveNow;saveNow=function(){const r=_sn44.apply(this,arguments);clearTimeout(SUMT44);const id0=PRJ.id;SUMT44=setTimeout(()=>{if(!PRJ.id||PRJ.id!==id0||S.lat==null)return;try{localStorage.setItem('plantania:sum:'+PRJ.id,JSON.stringify(sum44()))}catch(e){}},1200);return r}}
const getSum44=id=>{try{return JSON.parse(localStorage.getItem('plantania:sum:'+id)||'null')}catch(e){return null}};
/* --- 2. créer une variante (copie du projet ouvert, ouverte aussitôt) --- */
function variant44(){saveNow(true);if(!PRJ.id||S.lat==null){toast('Placez d’abord votre terrain : la variante copie le projet ouvert.');return}const d=serialize();const ix=pIdx();try{localStorage.setItem('plantania:sum:'+PRJ.id,JSON.stringify(sum44()))}catch(e){}
  const base=(PRJ.name||'Projet').replace(/\s+–\s+variante\s+[A-Z]$/,'');const used=new Set(Object.values(ix).map(v=>v.name));let L='B';for(const c of 'BCDEFGHIJKLMNOPQRSTUVWXYZ'){if(!used.has(`${base} – variante ${c}`)){L=c;break}}
  const id='p'+Date.now().toString(36);d.name=`${base} – variante ${L}`;try{localStorage.setItem('plantania:p:'+id,JSON.stringify(d));const pk=localStorage.getItem('plantania:plan:'+PRJ.id);if(pk)localStorage.setItem('plantania:plan:'+id,pk)}catch(e){toast('Mémoire pleine : impossible de créer la variante (Menu → Mes projets → sauvegarde).');return}
  ix[id]={...(ix[PRJ.id]||{}),name:d.name,updated:Date.now()};pSetIdx(ix);if(!/variante [A-Z]$/.test(PRJ.name)){PRJ.name=`${base} – variante A`;$('#projName').value=PRJ.name;saveNow(true)}
  openProject(id);toast42(`« ${d.name} » créée et ouverte : modifiez-la librement, la variante A reste intacte. Comparez-les dans Menu → Comparer des projets.`,9000)}
/* --- 3. comparer 2 à 4 projets --- */
const CMP44=[['parcel','Terrain','m²'],['massif','Massif','m²'],['pelouse','Pelouse ou prairie','m²'],['terrasse','Terrasse','m²'],['allee','Allées','m²'],['piscine','Piscine','m²'],['mare','Mare','m²'],['potager','Potager','m²'],['verger','Verger','m²'],['haies','Haies','m'],['arbres','Arbres et fruitiers',''],['plantes','Plantes du massif',''],['imper','Surfaces imperméables','m²'],['pro','Budget, fait par un professionnel','€'],['diy','Budget, fait soi-même','€'],['hrs','Entretien','h/an'],['placees','Envies placées','']];
function cmpHtml44(ids){const ix=pIdx(),D=ids.map(id=>({id,n:(ix[id]||{}).name||'Projet',s:id===PRJ.id?sum44():getSum44(id)}));
  const val=(s,k)=>{if(!s)return null;const v=s[k];if(Array.isArray(v))return v;return v==null?null:v};
  const fmt=(k,v,u)=>{if(v==null)return'—';if(Array.isArray(v))return rg(v);if(k==='placees')return '';return nf(v,u==='h/an'&&v<10?1:0)+(u&&u!=='€'?' '+u:'')};
  const rows=CMP44.map(([k,l,u])=>{const vs=D.map(d=>val(d.s,k));if(vs.every(v=>v==null||v===0||(Array.isArray(v)&&!v[1])))return'';const nums=vs.map(v=>Array.isArray(v)?(v[0]+v[1])/2:v);
    const lowGood=['pro','diy','hrs','imper'].includes(k),cand=nums.filter(v=>v!=null);const best=cand.length>1&&new Set(cand).size>1?(lowGood?Math.min(...cand):null):null;
    return `<tr><th scope="row">${esc(l)}</th>${D.map((d,i)=>`<td class="${best!=null&&nums[i]===best?'best44':''}">${k==='placees'&&d.s?`${d.s.placees||0} / ${d.s.envies||0}`:fmt(k,vs[i],u)}</td>`).join('')}</tr>`}).join('');
  const miss=D.filter(d=>!d.s).map(d=>d.n);
  return `<div class="cmp44w"><table class="stack cmp44"><thead><tr><th></th>${D.map(d=>`<th scope="col">${esc(d.n)}${d.id===PRJ.id?'<small>ouvert</small>':''}${d.s&&d.s.t?`<small>calculé le ${new Date(d.s.t).toLocaleDateString('fr-BE')}</small>`:''}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>${miss.length?`<p class="small">Pas encore de chiffres pour : ${miss.map(esc).join(', ')}. Ouvrez ce projet une fois : ses chiffres seront calculés et gardés.</p>`:''}<p class="small muted">En vert : la valeur la plus basse (budget, entretien, surfaces imperméables). Budgets TVA comprise, fourchettes indicatives.</p>`}
function cmpOpen44(){closeMenu();saveNow(true);const ix=pIdx(),ids=Object.keys(ix).sort((a,b)=>ix[b].updated-ix[a].updated);const d=document.createElement('div');d.className='obj43pal';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
  const sel=new Set([PRJ.id].concat(ids.filter(id=>id!==PRJ.id&&(ix[id].name||'').replace(/\s+–\s+variante\s+[A-Z]$/,'')===(PRJ.name||'').replace(/\s+–\s+variante\s+[A-Z]$/,''))).filter(Boolean).slice(0,4));
  const draw=()=>{d.innerHTML=`<div class="o43box cmp44box"><div class="o43hd"><h3>Comparer des projets</h3><button type="button" class="o43x" aria-label="Fermer">×</button></div><p class="small">Cochez 2 à 4 projets (variantes d’un même jardin, ou projets différents).</p>
    <div class="cmp44pick">${ids.map(id=>`<label><input type="checkbox" data-c44="${id}" ${sel.has(id)?'checked':''} ${!sel.has(id)&&sel.size>=4?'disabled':''}> ${esc(ix[id].name)}</label>`).join('')}</div>
    ${sel.size>=2?cmpHtml44([...sel]):'<p class="empty">Cochez au moins deux projets.</p>'}<div class="chips"><button type="button" data-v44="1">Créer une variante du projet ouvert</button></div></div>`;d.querySelector('.o43x').focus()};
  draw();document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.o43x'))d.remove();if(e.target.closest('[data-v44]')){d.remove();variant44()}});
  d.addEventListener('change',e=>{const c=e.target.closest('[data-c44]');if(!c)return;c.checked?sel.add(c.dataset.c44):sel.delete(c.dataset.c44);draw()})}
/* menu et fenêtre « Mes projets » */
{const ml=$('#menuList'),mp=$('#mProjects');if(ml&&mp){mp.insertAdjacentHTML('afterend','<button type="button" id="mVar44">Créer une variante de ce projet</button><button type="button" id="mCmp44">Comparer des projets</button>');$('#mVar44').addEventListener('click',()=>{closeMenu();variant44()});$('#mCmp44').addEventListener('click',cmpOpen44)}}
{const _rp44=renderProjDlg;renderProjDlg=function(){_rp44();const ul=$('#projList');if(!ul||document.getElementById('pCmp44'))return;ul.insertAdjacentHTML('beforebegin','<div class="chips"><button type="button" id="pVar44">Créer une variante du projet ouvert</button><button type="button" id="pCmp44">Comparer des projets</button></div>');
  $('#pVar44').addEventListener('click',()=>{$('#projDlg').close();variant44()});$('#pCmp44').addEventListener('click',()=>{$('#projDlg').close();cmpOpen44()})}}

/* --- 4. partage par lien : le projet entier, compressé dans l’adresse ; ouvert chez l’autre comme une copie --- */
const b64u44={enc:u8=>{let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},dec:t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u}};
async function pack44(obj){const raw=new TextEncoder().encode(JSON.stringify(obj));if(typeof CompressionStream==='function'){const cs=new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'));return'z'+b64u44.enc(new Uint8Array(await new Response(cs).arrayBuffer()))}return'j'+b64u44.enc(raw)}
async function unpack44(t){const k=t[0],u=b64u44.dec(t.slice(1));let raw=u;if(k==='z'){if(typeof DecompressionStream!=='function')throw new Error('navigateur trop ancien');const ds=new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'));raw=new Uint8Array(await new Response(ds).arrayBuffer())}return JSON.parse(new TextDecoder().decode(raw))}
async function share44(){closeMenu();saveNow(true);if(S.lat==null){toast('Placez d’abord votre terrain : il n’y a encore rien à partager.');return}const d=serialize();try{if(d.set)delete d.set.planImg}catch(e){}
  let code;try{code=await pack44(d)}catch(e){toast('Impossible de préparer le lien sur ce navigateur.');return}const url=location.origin+location.pathname+'#partage='+code;
  const dlg=document.createElement('div');dlg.className='obj43pal';dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');const long=url.length>30000;
  dlg.innerHTML=`<div class="o43box"><div class="o43hd"><h3>Partager ce projet par un lien</h3><button type="button" class="o43x" aria-label="Fermer">×</button></div>
   <p>La personne qui ouvre ce lien reçoit une <b>copie</b> de « ${esc(PRJ.name||'Mon projet')} » dans ses propres projets. Vos modifications ultérieures ne la changent pas : renvoyez un lien après chaque version importante.</p>
   <label class="sh44"><span class="small">Lien (${nf(Math.round(url.length/100)/10,1)} k caractères)</span><textarea id="sh44u" rows="3" readonly>${esc(url)}</textarea></label>
   <div class="chips"><button type="button" class="pri" data-sh44="copy">Copier le lien</button>${navigator.share?'<button type="button" data-sh44="share">Partager…</button>':''}<button type="button" data-sh44="mail">Envoyer par e-mail</button><button type="button" data-sh44="file">Plutôt un fichier</button></div>
   ${long?'<p class="warn small">Ce lien est très long (plan détaillé) : certaines messageries le coupent. Si la personne n’arrive pas à l’ouvrir, envoyez plutôt le fichier du projet.</p>':''}
   <p class="small muted">🔒 Le lien contient l’adresse du jardin et tout le projet : partagez-le seulement avec des personnes de confiance. Rien n’est envoyé sur un serveur : tout est dans le lien. Le plan importé (image) n’est pas inclus.</p></div>`;
  document.body.appendChild(dlg);const ta=dlg.querySelector('#sh44u');ta.addEventListener('focus',()=>ta.select());
  dlg.addEventListener('click',async e=>{if(e.target===dlg||e.target.closest('.o43x')){dlg.remove();return}const b=e.target.closest('[data-sh44]');if(!b)return;const a=b.dataset.sh44;
    if(a==='copy'){try{await navigator.clipboard.writeText(url);b.textContent='✓ Lien copié'}catch(err){ta.focus();ta.select();try{document.execCommand('copy');b.textContent='✓ Lien copié'}catch(e2){toast('Sélectionnez le lien et copiez-le (Ctrl+C).')}}}
    if(a==='share'){try{await navigator.share({title:'Plantania : '+(PRJ.name||'projet'),text:'Voici mon projet de jardin :',url})}catch(err){}}
    if(a==='mail'){location.href='mailto:?subject='+encodeURIComponent('Projet de jardin : '+(PRJ.name||''))+'&body='+encodeURIComponent('Voici mon projet de jardin sur Plantania (il s’ouvre comme une copie dans vos projets) :\n\n'+url)}
    if(a==='file'){dlg.remove();exportProject()}});dlg.querySelector('[data-sh44=copy]').focus()}
async function recv44(){const h=location.hash||'';if(!h.startsWith('#partage='))return;const code=h.slice(9);let d;try{d=await unpack44(code)}catch(e){toast('Ce lien de partage est incomplet ou abîmé : demandez à le recevoir à nouveau, ou en fichier.');history.replaceState(null,'',location.pathname+location.search);return}
  if(!d||d.v!==1||!d.draw){toast('Ce lien ne contient pas de projet Plantania.');return}
  const dlg=document.createElement('div');dlg.className='obj43pal';dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');
  dlg.innerHTML=`<div class="o43box"><div class="o43hd"><h3>Un projet vous a été partagé</h3><button type="button" class="o43x" aria-label="Fermer">×</button></div><p>« <b>${esc(d.name||'Projet partagé')}</b> » sera ajouté à vos projets comme une copie. Vos propres projets restent intacts.</p><div class="chips"><button type="button" class="pri" data-rc44="open">Ouvrir le projet partagé</button><button type="button" data-rc44="no">Ne pas l’ouvrir</button></div></div>`;
  document.body.appendChild(dlg);const clean=()=>{try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}};
  dlg.addEventListener('click',e=>{const b=e.target.closest('[data-rc44]');if(e.target===dlg||e.target.closest('.o43x')||(b&&b.dataset.rc44==='no')){dlg.remove();clean();return}if(!b)return;
    try{saveNow(true)}catch(err){}PRJ.id='p'+Date.now().toString(36);PRJ.name=(d.name||'Projet')+' (partagé)';$('#projName').value=PRJ.name;restoreState(d);lastSaved='';saveNow(true);dlg.remove();clean();try{const O=wzOrder();if(WZ.on&&O.includes(4))wizGo(4)}catch(err){}toast(`Projet « ${PRJ.name} » ajouté à vos projets et ouvert.`)});dlg.querySelector('[data-rc44=open]').focus()}
{const ml=$('#menuList'),c=$('#mCmp44');if(ml){(c||ml.lastElementChild).insertAdjacentHTML('afterend','<button type="button" id="mShare44">🔗 Partager ce projet par un lien</button>');$('#mShare44').addEventListener('click',share44)}}
addEventListener('hashchange',()=>{if((location.hash||'').startsWith('#partage='))recv44()});
{const go=()=>{if(window.__pboot)setTimeout(recv44,300);else setTimeout(go,200)};go()}

/* --- 5. plan d’implantation « au feutre » : rendu dessiné à la main, à notre palette ---
   Inspiré de la technique des avant-projets de paysagistes (feutre, encre, annotations manuscrites), avec un style propre à Plantania. */
{if(!document.querySelector('link[data-hand44]')){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Architects+Daughter&display=swap';l.dataset.hand44='1';document.head.appendChild(l)}}
const HAND44="'Architects Daughter','Segoe Print','Bradley Hand',cursive";
const PAL44={ink:'#2A2B26',paper:'#FCFAF3',lawn:'#C9E3A0',lawnE:'#8DBE5E',meadow:'#D8E6A8',deck:'#D9A46C',deckL:'#A8723F',pave:'#D2C6B4',paveL:'#9C8F7C',grav:'#EDE4CF',step:'#8E8276',water:'#A9DCEA',waterE:'#3E8FAE',crown:'#F2F1DC',crownN:'#DCEBB4',crownS:'#A9CC78',shrub:'#2F6A3A',shrubL:'#5D9B49',bed:'#A7CF76',soil:'#C29A6B',veg:'#5E9A3E',hedge:'#FFFFFF',house:'#FFFFFF',flowers:['#D9577E','#9B6BC9','#F0B93A','#F6F3EA','#E2743E']};
function pip44(p,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if(((a[1]>p[1])!==(b[1]>p[1]))&&(p[0]<(b[0]-a[0])*(p[1]-a[1])/((b[1]-a[1])||1e-9)+a[0]))c=!c}return c}
const pstr44=P=>P.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
function scallop44(cx,cy,r,R,bump){const n=Math.max(9,Math.round(r/(bump||5))),pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,rr=r*(.92+R()*.12);pts.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,a])}
  let d=`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n],am=(p[2]+(i===n-1?q[2]+Math.PI*2:q[2]))/2,ro=r*(1.1+R()*.08);d+=` Q${(cx+Math.cos(am)*ro).toFixed(1)} ${(cy+Math.sin(am)*ro).toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`}return d+'Z'}
function tree44(cx,cy,r,R,o){const ex=o&&o.ex;let s='';const d=scallop44(cx,cy,r,R,Math.max(4,r/7));
  s+=`<path d="${d}" fill="${ex?PAL44.crown:PAL44.crownN}"/>`;
  s+=`<clipPath id="tc${o.id}"><path d="${d}"/></clipPath><g clip-path="url(#tc${o.id})"><path d="${scallop44(cx+r*.28,cy+r*.3,r*.95,R,Math.max(4,r/7))}" fill="${ex?'#DDE6BC':PAL44.crownS}" opacity=".75"/><rect x="${cx-r}" y="${cy-r}" width="${2*r}" height="${2*r}" fill="url(#mk44)"/></g>`;
  s+=`<path d="${d}" fill="none" stroke="${PAL44.ink}" stroke-width="${ex?1.1:1.4}"/>`;
  const nb=6+Math.floor(R()*3);for(let i=0;i<nb;i++){const a=i/nb*6.283+R()*.4,l=r*(.5+R()*.25),x=cx+Math.cos(a)*l,y=cy+Math.sin(a)*l;s+=`<path d="M${cx.toFixed(1)} ${cy.toFixed(1)} L${x.toFixed(1)} ${y.toFixed(1)} M${x.toFixed(1)} ${y.toFixed(1)} l${(Math.cos(a+.6)*r*.14).toFixed(1)} ${(Math.sin(a+.6)*r*.14).toFixed(1)} M${x.toFixed(1)} ${y.toFixed(1)} l${(Math.cos(a-.6)*r*.14).toFixed(1)} ${(Math.sin(a-.6)*r*.14).toFixed(1)}" stroke="${PAL44.ink}" stroke-width=".9" fill="none" stroke-linecap="round"/>`}
  return s}
function shrub44(cx,cy,r,R,c){const d=scallop44(cx,cy,r,R,Math.max(2.5,r/4));return `<path d="${d}" fill="${c||PAL44.shrub}"/><path d="${scallop44(cx-r*.25,cy-r*.25,r*.55,R,3)}" fill="${PAL44.shrubL}" opacity=".7"/><path d="${d}" fill="none" stroke="${PAL44.ink}" stroke-width=".8" opacity=".8"/>`}
function tuft44(cx,cy,r,R,c){let s='';const n=7+Math.floor(R()*5);for(let i=0;i<n;i++){const a=i/n*6.283+R()*.3;s+=`<path d="M${cx.toFixed(1)} ${cy.toFixed(1)} l${(Math.cos(a)*r).toFixed(1)} ${(Math.sin(a)*r).toFixed(1)}" stroke="${c||'#4E7F33'}" stroke-width="1.2" stroke-linecap="round"/>`}return s}
/* modèle : coordonnées en mètres (x vers l’est, y vers le nord) */
function model44(){const o0=[S.lat,S.lon],T=p=>[(p[1]-o0[1])*mPer(o0[0]),(p[0]-o0[0])*111320],TP=P=>(P||[]).map(T);const it=[];const A=P=>P&&P.length>2?areaLL(P):0;
  let parcel=null;try{if(S.parcel&&S.parcel.ring)parcel=S.parcel.ring.map(([lo,la])=>T([la,lo]));else if(S.plots&&S.plots[0])parcel=TP(S.plots[0].pts)}catch(e){}
  const kept=(k,x)=>{try{return fateOf(k,x)!=='del'}catch(e){return true}};
  (S.shapes||[]).forEach(s=>{if(!kept('shapes',s)||!s.pts)return;if(s.kind==='obsPoly'){if(s.nat==='arbu')it.push({t:'shrubbed',P:TP(s.pts),lab:s.name||'Massif arbustif existant'});else if(s.nat==='viv')it.push({t:'bed',P:TP(s.pts),lab:s.name||'Massif de vivaces existant'});else it.push({t:'house',P:TP(s.pts),lab:s.name||(A(s.pts)>40?'Maison':'Abri')})}
    else{const L=s.nat==='haie'?'hedge':['mur','muret'].includes(s.nat)?'wall':'fence';it.push({t:L,P:TP(s.pts),w:s.w||(L==='hedge'?1.2:.2),ex:1,lab:L==='hedge'?(s.name||'Haie existante'):null})}});
  (S.obs||[]).forEach(b=>{if(!kept('obs',b))return;const c=T([b.lat,b.lng]);if(b.type==='bat'){const w=(b.w||6)/2;it.push({t:'house',P:[[c[0]-w,c[1]-w],[c[0]+w,c[1]-w],[c[0]+w,c[1]+w],[c[0]-w,c[1]+w]],lab:b.name||'Bâtiment'})}else it.push({t:'tree',c,r:Math.max(1.5,(b.w||5)/2),ex:1,k:b.type==='pers'?'con':'dec',lab:b.name||'Arbre existant'})});
  (S.paths||[]).forEach(p=>{if(!isExistItem('paths',p)||!kept('paths',p)||!p.pts)return;it.push({t:p.nat==='pasjap'?'steps':'pave',P:TP(p.pts),open:p.pts.length<3,lab:p.nat==='terrasse'?'Terrasse existante':null})});
  (S.lawns||[]).forEach(l=>it.push({t:/prair|fleur/i.test(String(l.type||l.lt||''))?'meadow':'lawn',P:TP(l.pts),lab:/prair|fleur/i.test(String(l.type||l.lt||''))?'Prairie fleurie':'Pelouse'}));
  (S.zones||[]).forEach(z=>it.push({t:z.kind==='foret'?'forest':'meadow',P:TP(z.pts),lab:z.kind==='foret'?'Micro-forêt':z.kind==='pluie'?'Jardin de pluie':z.kind==='noue'?'Noue plantée':'Zone plantée'}));
  (S.amen||[]).forEach(a=>{const m=String((a.opts||{}).mat||'');if(a.kind==='piscine')it.push({t:(a.opts||{}).type==='naturelle'?'pond':'pool',P:TP(a.pts),lab:(a.opts||{}).type==='naturelle'?'Baignade naturelle':'Piscine'});
    else if(a.kind==='terrasse')it.push({t:/bois|exo|composite/.test(m)?'deck':'pave',P:TP(a.pts),lab:/bois|exo|composite/.test(m)?'Terrasse en bois':'Terrasse'});
    else it.push({t:m==='pasjap'?'steps':/grav|dolomie/.test(m)?'grav':'pave',P:TP(a.pts),lab:m==='pasjap'?'Pas japonais':'Allée'})});
  (S.ponds||[]).forEach(p=>it.push({t:'pond',P:TP(p.pts),lab:'Mare naturelle'}));
  (S.potagers||[]).forEach(p=>it.push({t:'potager',P:TP(p.pts),lab:'Potager'}));
  (S.orchards||[]).forEach(p=>it.push({t:'meadow',P:TP(p.pts),lab:'Verger'}));
  if(S.bed&&S.bed.ll)it.push({t:'bed',P:TP(S.bed.ll),lab:'Massif '+(S.style&&STY[S.style]?'('+String(STY[S.style].l||'').toLowerCase()+')':'de vivaces'),nw:1});
  (S.hedges||[]).forEach(h=>it.push({t:'hedge',P:TP(h.pts),w:h.w||1.2,lab:'Haie plantée'}));
  (S.fences||[]).forEach(f=>it.push({t:'fence',P:TP(f.pts),lab:'Clôture'}));
  (S.walls41||[]).forEach(w=>it.push({t:'wall',P:TP(w.pts),lab:'Mur de soutènement'}));
  (S.trees||[]).forEach(t=>{let r=2.5,lab='Arbre planté',k='dec';try{const C=t._ch||tChoose(t);r=Math.max(1.5,Math.min(6,(C.W||5)/2*.8));if(C.p){lab=(C.p.n||'Arbre')+(C.cv&&C.cv.n?` ‘${C.cv.n}’`:'')+(C.p.l?' · '+C.p.l.split(' ').slice(0,2).join(' '):'');k=treeKind46(C.p)}}catch(e){}const ll=t.pts&&t.pts[0]?t.pts[0]:[t.lat,t.lng];it.push({t:'tree',c:T(ll),r,lab,k})});
  (S.fruits||[]).forEach(f=>{let lab='Fruitier';try{lab=FRUITS[f.sp].n}catch(e){}const ll=f.pts&&f.pts[0]?f.pts[0]:[f.lat,f.lng];it.push({t:'tree',c:T(ll),r:1.8,lab,k:'fruit'})});
  (S.vines||[]).forEach(v=>{if(v.pts&&v.pts.length>1)it.push({t:'climber',P:TP(v.pts),lab:'Plantes grimpantes'})});
  (S.obj43||[]).forEach(b=>{try{it.push({t:'obj',P:TP(objPts43(b)),lab:null})}catch(e){}});
  const ok=p=>p&&isFinite(p[0])&&isFinite(p[1]);return{parcel,items:it.filter(i=>(i.c?ok(i.c):(i.P&&i.P.length>1&&i.P.every(ok)))),title:PRJ.name||'Mon jardin'}}
/* dessin */
let SKN44=0;
function sketch44(M,opt){opt=opt||{};const R=rng42(opt.seed||44);let id=0;const pre='k'+(++SKN44)+'_';const nid=()=>pre+(id++);
  const all=[];if(M.parcel)all.push(...M.parcel);M.items.forEach(i=>{if(i.P)all.push(...i.P);if(i.c){all.push([i.c[0]-i.r,i.c[1]-i.r],[i.c[0]+i.r,i.c[1]+i.r])}});if(!all.length)return'';
  /* rotation : grand côté du terrain à l’horizontale */
  let th=0;const ref=M.parcel||all;if(opt.rot!==false&&M.parcel){let bl=0;for(let i=0;i<M.parcel.length;i++){const a=M.parcel[i],b=M.parcel[(i+1)%M.parcel.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l>bl){bl=l;th=Math.atan2(b[1]-a[1],b[0]-a[0])}}}
  const c=Math.cos(-th),s_=Math.sin(-th),rot=p=>[p[0]*c-p[1]*s_,p[0]*s_+p[1]*c];
  const RP=all.map(rot),xs=RP.map(p=>p[0]),ys=RP.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const W=opt.W||1400,mT=opt.labels===false?40:150,mB=opt.labels===false?40:190,mX=opt.labels===false?40:100;const sc=Math.min((W-2*mX)/((x1-x0)||1),((opt.H||Math.round(W*1.5))-mT-mB)/((y1-y0)||1));const H=opt.H||Math.round((y1-y0)*sc+mT+mB);
  const ox=(W-(x1-x0)*sc)/2,oy=mT+((H-mT-mB)-(y1-y0)*sc)/2;const X=p=>{const q=rot(p);return[ox+(q[0]-x0)*sc,oy+(y1-q[1])*sc]};const XP=P=>P.map(X);
  let fills='',ink='',over='',shad='',labs=[];const sh=(x,y,r)=>{shad+=`<circle cx="${(x+r*.32).toFixed(1)}" cy="${(y+r*.32).toFixed(1)}" r="${(r*.96).toFixed(1)}" fill="#3A3A20"/>`};
  const outline=(P,closed,w,col,dash)=>`<${closed?'polygon':'polyline'} points="${pstr44(P)}" fill="none" stroke="${col||PAL44.ink}" stroke-width="${w||1.3}" stroke-linejoin="round" stroke-linecap="round"${dash?` stroke-dasharray="${dash}"`:''}/>`;
  const area=(P,col,edge)=>{const k=nid();return `<clipPath id="${k}"><polygon points="${pstr44(P)}"/></clipPath><polygon points="${pstr44(P)}" fill="${col}"/><g clip-path="url(#${k})"><rect x="${Math.min(...P.map(p=>p[0])).toFixed(0)}" y="${Math.min(...P.map(p=>p[1])).toFixed(0)}" width="${(Math.max(...P.map(p=>p[0]))-Math.min(...P.map(p=>p[0]))).toFixed(0)}" height="${(Math.max(...P.map(p=>p[1]))-Math.min(...P.map(p=>p[1]))).toFixed(0)}" fill="url(#mk44)"/>${edge?`<polygon points="${pstr44(P)}" fill="none" stroke="${edge}" stroke-width="${Math.max(4,sc*.5)}" opacity=".55"/>`:''}</g>`};
  const inside=(P,n,pad)=>{const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),bx0=Math.min(...xs),bx1=Math.max(...xs),by0=Math.min(...ys),by1=Math.max(...ys),out=[];let g=0;while(out.length<n&&g<n*40){g++;const q=[bx0+R()*(bx1-bx0),by0+R()*(by1-by0)];if(pip44(q,P)&&(!pad||P.every((a,i)=>{const b=P[(i+1)%P.length],vx=b[0]-a[0],vy=b[1]-a[1],L2=vx*vx+vy*vy||1,t=Math.max(0,Math.min(1,((q[0]-a[0])*vx+(q[1]-a[1])*vy)/L2));return Math.hypot(a[0]+vx*t-q[0],a[1]+vy*t-q[1])>pad})))out.push(q)}return out};
  const order=['meadow','lawn','forest','grav','pave','deck','potager','pool','pond','bed','shrubbed','steps','house','obj','wall','fence','climber','hedge','tree'];
  const items=M.items.slice().sort((a,b)=>order.indexOf(a.t)-order.indexOf(b.t)||(b.r||0)-(a.r||0));
  if(M.parcel)fills+=`<polygon points="${pstr44(XP(M.parcel))}" fill="#E6EFCF"/>`;
  items.forEach(it=>{const P=it.P?XP(it.P):null;const bb=P?[Math.min(...P.map(p=>p[0]))-2,Math.min(...P.map(p=>p[1]))-2,Math.max(...P.map(p=>p[0]))+2,Math.max(...P.map(p=>p[1]))+2]:null;
    if(it.t==='lawn'||it.t==='meadow'){fills+=area(P,it.t==='lawn'?PAL44.lawn:PAL44.meadow,PAL44.lawnE);if(it.t==='meadow')inside(P,Math.min(400,Math.round(Math.abs(polyA44(P))/90)),0).forEach((q,i)=>{fills+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="1.6" fill="${PAL44.flowers[i%5]}"/>`})}
    else if(it.t==='forest'){fills+=area(P,'#9CC56B',PAL44.lawnE);inside(P,Math.min(60,Math.round(Math.abs(polyA44(P))/(sc*sc*6))+3),sc*1.2).forEach(q=>{const r=sc*(1.2+R()*.8);sh(q[0],q[1],r);over+=tree44(q[0],q[1],r,R,{id:nid()})})}
    else if(it.t==='grav'){fills+=area(P,PAL44.grav);inside(P,Math.min(600,Math.round(Math.abs(polyA44(P))/40)),0).forEach(q=>{fills+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${(.7+R()*.8).toFixed(1)}" fill="#A99C84"/>`});ink+=outline(P,1,1.1)}
    else if(it.t==='pave'&&!it.open){fills+=area(P,PAL44.pave);const k=nid();fills+=`<clipPath id="${k}"><polygon points="${pstr44(P)}"/></clipPath><g clip-path="url(#${k})" stroke="${PAL44.paveL}" stroke-width=".8" opacity=".8">`;const st=Math.max(6,sc*.6);for(let y=bb[1];y<bb[3];y+=st)fills+=`<path d="M${bb[0].toFixed(0)} ${y.toFixed(1)}H${bb[2].toFixed(0)}"/>`;for(let x=bb[0];x<bb[2];x+=st*1.5)fills+=`<path d="M${x.toFixed(1)} ${bb[1].toFixed(0)}V${bb[3].toFixed(0)}"/>`;fills+=`</g>`;ink+=outline(P,1,1.3)}
    else if(it.t==='deck'){fills+=area(P,PAL44.deck);const k=nid();fills+=`<clipPath id="${k}"><polygon points="${pstr44(P)}"/></clipPath><g clip-path="url(#${k})" stroke="${PAL44.deckL}" stroke-width=".9">`;const st=Math.max(4,sc*.16);for(let y=bb[1];y<bb[3];y+=st)fills+=`<path d="M${bb[0].toFixed(0)} ${y.toFixed(1)}H${bb[2].toFixed(0)}"/>`;fills+=`</g>`;ink+=outline(P,1,1.4)}
    else if(it.t==='potager'){fills+=area(P,PAL44.soil);const k=nid();fills+=`<clipPath id="${k}"><polygon points="${pstr44(P)}"/></clipPath><g clip-path="url(#${k})">`;const st=Math.max(7,sc*.4);for(let y=bb[1];y<bb[3];y+=st)for(let x=bb[0]+(Math.round((y-bb[1])/st)%2)*st/2;x<bb[2];x+=st)fills+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(st*.3).toFixed(1)}" fill="${PAL44.veg}"/>`;fills+=`</g>`;ink+=outline(P,1,1.3)}
    else if(it.t==='pool'){fills+=area(P,'#8ED6E8');ink+=outline(P,1,Math.max(3,sc*.3),'#FFFFFF')+outline(P,1,1.2);}
    else if(it.t==='pond'){fills+=area(P,PAL44.water,PAL44.waterE);const cn=P.reduce((a,p)=>[a[0]+p[0]/P.length,a[1]+p[1]/P.length],[0,0]);fills+=`<path d="M${cn[0]-sc} ${cn[1]-sc*.4}q${sc*.6} -${sc*.25} ${sc*1.2} 0M${cn[0]-sc*.3} ${cn[1]+sc*.4}q${sc*.5} -${sc*.2} ${sc} 0" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>`;ink+=outline(P,1,1.2,PAL44.waterE);P.forEach((p,i)=>{if(i%2===0)over+=tuft44(p[0],p[1],sc*.45,R,'#3F7A3A')})}
    else if(it.t==='bed'||it.t==='shrubbed'){fills+=area(P,it.t==='bed'?PAL44.bed:'#7FAF5A',PAL44.lawnE);const Ar=Math.abs(polyA44(P))/(sc*sc);const nS=Math.round(Ar/(it.t==='bed'?6:2.5))+1,nT=it.t==='bed'?Math.round(Ar/1.2)+3:0;
      inside(P,Math.min(80,nS),sc*.4).forEach(q=>{const r=sc*(.5+R()*.5);sh(q[0],q[1],r);over+=shrub44(q[0],q[1],r,R)});inside(P,Math.min(260,nT),sc*.25).forEach((q,i)=>{over+=R()<.45?tuft44(q[0],q[1],sc*.35,R):`<path d="${scallop44(q[0],q[1],sc*(.25+R()*.15),R,2.2)}" fill="${['#8CC062','#6FA84C','#B9D86A'][i%3]}" stroke="${PAL44.ink}" stroke-width=".5"/>${R()<.6?`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${Math.max(1.4,sc*.08).toFixed(1)}" fill="${PAL44.flowers[i%5]}"/>`:''}`});ink+=outline(P,1,1.1)}
    else if(it.t==='steps'){const pts=P;let acc=0;for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),an=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;for(let d=acc;d<L;d+=sc*.7){const x=a[0]+(b[0]-a[0])*d/L,y=a[1]+(b[1]-a[1])*d/L,w=sc*(.75+R()*.35),h=sc*.38;over+=`<rect x="${(x-w/2).toFixed(1)}" y="${(y-h/2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="1.5" fill="${PAL44.step}" stroke="${PAL44.ink}" stroke-width=".7" transform="rotate(${(an+90+(R()*14-7)).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}acc=0}}
    else if(it.t==='house'){const so=sc*.9;shad+=`<polygon points="${pstr44(P.map(p=>[p[0]+so,p[1]+so]))}" fill="#3A3A20"/>`;ink+=`<polygon points="${pstr44(P)}" fill="#FFFFFF"/>`+outline(P,1,2.6)}
    else if(it.t==='obj'){fills+=`<polygon points="${pstr44(P)}" fill="#E9B97A"/>`;ink+=outline(P,1,.9)}
    else if(it.t==='wall'){ink+=outline(P,0,Math.max(4,sc*.35),'#8F877A')+outline(P,0,1)}
    else if(it.t==='fence'){ink+=outline(P,0,1.2);for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let d=0;d<=L;d+=sc*2.5){const x=a[0]+(b[0]-a[0])*d/L,y=a[1]+(b[1]-a[1])*d/L;ink+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2" fill="${PAL44.ink}"/>`}}}
    else if(it.t==='hedge'){const r=Math.max(sc*.55,sc*(it.w||1.2)/2);for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let d=0;d<=L;d+=r*1.25){const x=a[0]+(b[0]-a[0])*d/L,y=a[1]+(b[1]-a[1])*d/L;sh(x,y,r);over+=it.ex?`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r*(.92+R()*.16)).toFixed(1)}" fill="#FFFFFF" stroke="${PAL44.ink}" stroke-width=".9"/>`:shrub44(x,y,r,R,'#3E7A3A')}}}
    else if(it.t==='tree'){const q=X(it.c);sh(q[0],q[1],it.r*sc);over+=tree44(q[0],q[1],it.r*sc,R,{ex:it.ex,id:nid()})}
    if(it.lab&&opt.labels!==false){let q;if(it.c)q=X(it.c);else if(P){const cn=P.reduce((a,p)=>[a[0]+p[0]/P.length,a[1]+p[1]/P.length],[0,0]);q=it.open||!pip44(cn,P)?P[Math.floor(P.length/2)]:cn}if(q){const pr=it.lab.split(' · ');labs.push({q,t:pr[0].toUpperCase()+(pr[1]?' · '+pr[1]:'')})}}});
  /* limite du terrain */
  if(M.parcel)ink+=outline(XP(M.parcel),1,1.3,PAL44.ink);
  /* annotations : en haut ou en bas, flèches courbes */
  let lab='';const seen=new Set();labs=labs.filter(l=>{const k=l.t;if(seen.has(k)&&!/ARBRE|FRUITIER/.test(k))return false;seen.add(k);return true}).slice(0,16);
  const mid=(oy+(H-mB))/2;const top=labs.filter(l=>l.q[1]<mid).sort((a,b)=>a.q[0]-b.q[0]),bot=labs.filter(l=>l.q[1]>=mid).sort((a,b)=>a.q[0]-b.q[0]);
  const place=(arr,yTxt,up)=>{let lastX=-1e9;const xmax=up?W-260:W-560;arr.forEach((l,i)=>{let x=Math.max(60,Math.min(xmax,l.q[0]-40));if(x<lastX+150)x=lastX+150;lastX=x;const words=l.t.split(' '),lines=[];let cur='';words.forEach(w=>{if((cur+' '+w).trim().length>16){lines.push(cur.trim());cur=w}else cur+=' '+w});lines.push(cur.trim());
    const ty=up?yTxt-(lines.length-1)*17:yTxt;lab+=lines.map((t,j)=>`<text x="${x}" y="${ty+j*17}" font-family="${HAND44}" font-size="15" letter-spacing=".4" fill="${PAL44.ink}">${esc(t)}</text>`).join('');
    const ax=x+20,ay=up?yTxt+8:yTxt-16,ex=l.q[0],ey=l.q[1],cx2=(ax+ex)/2+(R()*40-20),cy2=up?ay+(ey-ay)*.25:ay-(ay-ey)*.25;lab+=`<path d="M${ax} ${ay} Q${cx2.toFixed(1)} ${cy2.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${PAL44.ink}" stroke-width=".9"/><circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="2.2" fill="${PAL44.ink}"/>`})};
  place(top,48,true);place(bot,H-mB+86,false);
  /* nord, échelle, cartouche maison */
  let deco='';if(opt.labels!==false){const nA=-th+Math.PI/2;const nx=W-64,ny=66,rd=(-nA*180/Math.PI+90).toFixed(1);deco+=`<g transform="translate(${nx} ${ny}) rotate(${rd})" stroke="${PAL44.ink}" stroke-width=".9"><circle r="17" fill="none"/><circle r="22" fill="none" stroke-dasharray="2 3"/><path d="M0 -30 L5 0 L0 5 L-5 0Z" fill="${PAL44.ink}"/><path d="M0 30 L5 0 L0 -5 L-5 0Z" fill="#FFFDF7"/><path d="M-30 0 L0 4 L5 0 L0 -4Z" fill="#FFFDF7"/><path d="M30 0 L0 4 L-5 0 L0 -4Z" fill="#FFFDF7"/><text y="-36" font-family="${HAND44}" font-size="14" text-anchor="middle" fill="${PAL44.ink}" stroke="none" transform="rotate(${-rd} 0 -36)">N</text></g>`;
    if(M.parcel){const fmt=v=>v.toFixed(2).replace('.',','),bx0=ox,bx1=ox+(x1-x0)*sc,by0=oy,by1=oy+(y1-y0)*sc,dy=by1+26,dx=bx0-30;
      deco+=`<g stroke="${PAL44.ink}" stroke-width=".9"><path d="M${bx0} ${dy}H${bx1}M${bx0} ${dy-6}V${dy+6}M${bx1} ${dy-6}V${dy+6}M${bx0-4} ${dy+4}l8 -8M${bx1-4} ${dy+4}l8 -8"/><path d="M${dx} ${by0}V${by1}M${dx-6} ${by0}H${dx+6}M${dx-6} ${by1}H${dx+6}M${dx-4} ${by0+4}l8 -8M${dx-4} ${by1+4}l8 -8"/></g><text x="${(bx0+bx1)/2}" y="${dy-6}" font-family="${HAND44}" font-size="14" text-anchor="middle" fill="${PAL44.ink}">${fmt(x1-x0)} m</text><text x="${dx-8}" y="${(by0+by1)/2}" font-family="${HAND44}" font-size="14" text-anchor="middle" fill="${PAL44.ink}" transform="rotate(-90 ${dx-8} ${(by0+by1)/2})">${fmt(y1-y0)} m</text>`}
    const m=[1,2,5,10,20][[1,2,5,10,20].findIndex(v=>v*sc>110)]||20;deco+=`<g transform="translate(70 ${H-50})"><path d="M0 0H${(m*sc).toFixed(1)}M0 -5V5M${(m*sc).toFixed(1)} -5V5M${(m*sc/2).toFixed(1)} -3V3" stroke="${PAL44.ink}" stroke-width="1.3"/><text x="${(m*sc/2).toFixed(1)}" y="-9" font-family="${HAND44}" font-size="13" text-anchor="middle" fill="${PAL44.ink}">${m} m</text></g>`;
    const cw=330,ch=92,cx0=W-cw-24,cy0=H-ch-18;deco+=`<g font-family="${HAND44}" fill="${PAL44.ink}"><rect x="${cx0}" y="${cy0}" width="${cw}" height="${ch}" fill="#FFFDF7" stroke="${PAL44.ink}" stroke-width="1.2"/><path d="M${cx0} ${cy0+30}H${cx0+cw}M${cx0} ${cy0+58}H${cx0+cw}" stroke="${PAL44.ink}" stroke-width=".8"/><rect x="${cx0}" y="${cy0}" width="8" height="${ch}" fill="#C9821E"/>
      <text x="${cx0+18}" y="${cy0+21}" font-size="15">ESQUISSE D’AMÉNAGEMENT</text><text x="${cx0+18}" y="${cy0+49}" font-size="13">${esc((M.title||'').toUpperCase().slice(0,34))}</text><text x="${cx0+18}" y="${cy0+78}" font-size="12">PLANTAÑ.IA · ${new Date().toLocaleDateString('fr-BE')}</text></g>`}
  const defs=`<defs><pattern id="mk44" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 4H22M0 13H22" stroke="#000" stroke-opacity=".06" stroke-width="6" stroke-linecap="round"/></pattern>
    <filter id="wob44" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter>
    <filter id="shd44" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="3"/></filter><filter id="pap44"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .4  0 0 0 0 .35  0 0 0 0 .25  0 0 0 .06 0"/></filter></defs>`;
  return `<svg viewBox="0 0 ${W} ${H}" class="sk44" role="img" aria-label="Plan d’implantation dessiné"${opt.slice?' preserveAspectRatio="xMidYMid slice"':''}>${defs}<rect width="${W}" height="${H}" fill="${PAL44.paper}"/><rect width="${W}" height="${H}" filter="url(#pap44)"/><g filter="url(#wob44)">${fills}</g><g filter="url(#shd44)" opacity=".28">${shad}</g><g filter="url(#wob44)">${ink}</g>${over}${lab}${deco}</svg>`}
function polyA44(P){let a=0;for(let i=0,j=P.length-1;i<P.length;j=i++)a+=(P[j][0]+P[i][0])*(P[j][1]-P[i][1]);return a/2}
/* plan dessiné dans « Mes résultats » (et en mode libre, sous le bilan), téléchargeable */
let SK44T=0;
function sk44Card(){let el=$('#sk44w');const show=projStarted()&&(WZ.on?WZ.step===4:true);const host=$('#recap40w');
  if(!el){if(!host)return;host.insertAdjacentHTML('afterend','<div class="in sk44w" id="sk44w"></div>');el=$('#sk44w')}
  el.hidden=!show||(WZ.on&&host&&host.hidden&&!projStarted());if(el.hidden)return;
  let svg='';try{svg=sketch44(model44(),{seed:7})}catch(e){console.warn(e)}if(!svg){el.hidden=true;return}
  el.innerHTML=`<div class="card sk44c"><div class="sk44h"><div><p class="r42k">Esquisse</p><h3>Votre plan d’aménagement, dessiné</h3><p class="small">Dessiné automatiquement à partir de votre plan, à la manière d’une esquisse de paysagiste. Il se met à jour à chaque modification.</p></div><div class="chips"><button type="button" data-sk44="big">Agrandir</button><button type="button" data-sk44="png">Télécharger (image)</button><button type="button" data-sk44="svg">Télécharger (SVG)</button></div></div><div class="sk44f">${svg}</div></div>`}
function sk44Sched(){clearTimeout(SK44T);SK44T=setTimeout(()=>{try{sk44Card()}catch(e){console.warn(e)}},500)}
{const _r44=recap40;recap40=function(){const r=_r44.apply(this,arguments);sk44Sched();return r}}
{const _ic44=itemsChanged;itemsChanged=function(){const r=_ic44.apply(this,arguments);if(WZ.on&&WZ.step===4)sk44Sched();return r}}
function sk44Png(svg,name){const m=svg.match(/viewBox="0 0 (\d+) (\d+)"/);const w=+m[1],h=+m[2],img=new Image();img.onload=()=>{const k=typeof QX47==='number'?QX47:2,c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);const g=c.getContext('2d');g.scale(k,k);g.drawImage(img,0,0);c.toBlob(b=>download(b,name+'.png'),'image/png')};img.onerror=()=>toast('Image impossible à créer sur ce navigateur : utilisez le SVG.');img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sk44]');if(!b)return;const svg=sketch44(model44(),{seed:7});const name='esquisse-'+(PRJ.name||'jardin').toLowerCase().replace(/[^a-z0-9à-ÿ]+/g,'-');
  if(b.dataset.sk44==='svg')download(new Blob([svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')],{type:'image/svg+xml'}),name+'.svg');
  if(b.dataset.sk44==='png')sk44Png(svg,name);
  if(b.dataset.sk44==='big'){const d=document.createElement('div');d.className='obj43pal';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.innerHTML=`<div class="o43box sk44box"><div class="o43hd"><h3>Votre plan d’aménagement</h3><button type="button" class="o43x" aria-label="Fermer">×</button></div><div class="sk44f">${svg}</div></div>`;document.body.appendChild(d);d.addEventListener('click',ev=>{if(ev.target===d||ev.target.closest('.o43x'))d.remove()});d.querySelector('.o43x').focus()}});
/* bandeau « vue en plan » : esquisse d’un jardin type dans le même style */
const BAN44=(()=>{const R=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],O=(cx,cy,rx,ry,n)=>Array.from({length:n||16},(_,k)=>{const a=k/(n||16)*6.283;return[cx+Math.cos(a)*rx*(1+.08*Math.sin(3*a)),cy+Math.sin(a)*ry]});
  return{parcel:R(0,0,34,16),title:'Jardin type',items:[{t:'meadow',P:[[30,5],[33.6,5],[33.6,15.2],[29,15.2],[28,11]]},{t:'lawn',P:[[10,3],[20,2.4],[27,4.6],[28.5,10],[24,12.6],[14,12.4],[10,9.5]]},
   {t:'house',P:R(0,4,8,13)},{t:'deck',P:R(8,5,12.5,12)},{t:'obj',P:R(9,6,10.8,7.2)},{t:'obj',P:R(9,8,10.8,9.2)},{t:'pave',P:R(8,2,10,5)},
   {t:'bed',P:[[12,12.6],[20,13.4],[27,13],[28.6,15.5],[12,15.5]]},{t:'bed',P:[[10.5,.5],[19,.5],[20,2.3],[14,2.8],[10.5,2.8]]},{t:'bed',P:[[0,13.2],[8,13.2],[8,15.5],[0,15.5]]},{t:'bed',P:[[0,.4],[7.8,.4],[7.8,3.6],[0,3.6]]},{t:'shrubbed',P:[[20.5,.5],[28,.5],[28,3.4],[22,4]]},
   {t:'pond',P:O(24.6,7.4,2.6,1.9)},{t:'steps',P:[[12.5,8.5],[16,9.5],[19.5,8.7],[21.8,7.8]]},{t:'potager',P:R(29.5,.8,33.4,4.4)},
   {t:'hedge',P:[[0,15.75],[34,15.75]],w:1,ex:1},{t:'hedge',P:[[28.8,.3],[34,.3]],w:1.1},{t:'tree',c:[16.5,4.8],r:3.2,k:'dec'},{t:'tree',c:[29.2,11.5],r:3.6,ex:1},{t:'tree',c:[21.5,11.8],r:2.1,k:'flower'},{t:'tree',c:[4,2],r:1.7,k:'fruit'},{t:'tree',c:[32.5,8],r:1.5,k:'con'},{t:'tree',c:[5,14.3],r:1.4,k:'con'},{t:'tree',c:[26,2.2],r:1.9,k:'light'},{t:'fence',P:[[8,12.2],[8,15.2]]},{t:'climber',P:[[8,12.2],[8,15.2]]},{t:'climber',P:[[10.5,.6],[19,.6]]}]}})();
{const _sv44=shSvg41;shSvg41=function(k){if(k!=='plan')return _sv44(k);return sketch44(BAN44,{W:1280,H:800,labels:false,slice:true,rot:false,seed:3}).replace('class="sk44"','class="ill42 sk44"')}}
try{sh41()}catch(e){}

/* --- 6. vues de profil « au feutre » (bandeaux d’étape) : même technique que le plan, palette Plantania --- */
function scE44(cx,cy,rx,ry,R,b){const n=Math.max(10,Math.round((rx+ry)/(b||9))),pts=[];for(let i=0;i<n;i++){const a=i/n*6.283;pts.push([cx+Math.cos(a)*rx*(.9+R()*.14),cy+Math.sin(a)*ry*(.9+R()*.14),a])}
  let d=`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n],am=(p[2]+(i===n-1?q[2]+6.283:q[2]))/2,k=1.12+R()*.1;d+=` Q${(cx+Math.cos(am)*rx*k).toFixed(1)} ${(cy+Math.sin(am)*ry*k).toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`}return d+'Z'}
/* masse de feuillage : base au feutre, zones claires laissées blanches, accents sombres, contour encre partiel */
function mass44(cx,cy,rx,ry,col,R,o){o=o||{};let s='';const dark=o.dark||hexMix(col,-55),lite=o.lite||'#FFFFFF';
  const lobes=o.lobes||6;for(let i=0;i<lobes;i++){const a=R()*6.283,d=Math.sqrt(R())*.55;s+=`<path d="${scE44(cx+Math.cos(a)*rx*d,cy+Math.sin(a)*ry*d,rx*(.45+R()*.25),ry*(.45+R()*.25),R,o.b||8)}" fill="${col}"/>`}
  s+=`<path d="${scE44(cx,cy,rx*.8,ry*.8,R,o.b||8)}" fill="${col}"/>`;
  for(let i=0;i<Math.max(3,lobes);i++){const a=Math.PI*(1.05+R()*.6),d=.35+R()*.4;s+=`<path d="${scE44(cx+Math.cos(a)*rx*d,cy+Math.sin(a)*ry*d,rx*(.14+R()*.12),ry*(.1+R()*.1),R,5)}" fill="${lite}" opacity="${o.hl||.85}"/>`}
  for(let i=0;i<lobes+2;i++){const a=Math.PI*(.05+R()*.85),d=.45+R()*.45;s+=`<path d="${scE44(cx+Math.cos(a)*rx*d,cy+Math.sin(a)*ry*d,rx*(.1+R()*.12),ry*(.07+R()*.08),R,4)}" fill="${dark}" opacity=".8"/>`}
  const ol=scE44(cx,cy,rx*.98,ry*.98,R,o.b||8);return `<g>${s}<path d="${ol}" fill="url(#st44)"/><path d="${ol}" fill="none" stroke="${PAL44.ink}" stroke-width="1" stroke-dasharray="${(30+R()*30).toFixed(0)} ${(18+R()*24).toFixed(0)}" opacity=".75" filter="url(#wb44)"/></g>`}
function stem44(x0,y0,x1,y1,w){return `<path d="M${x0} ${y0} Q${(x0+x1)/2+(x1-x0)*.2} ${(y0+y1)/2} ${x1} ${y1}" stroke="${PAL44.ink}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`}
function defs44(){return `<defs><pattern id="st44" width="40" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><path d="M-2 3H30" stroke="#000" stroke-opacity=".055" stroke-width="5" stroke-linecap="round"/><path d="M14 7.5H44" stroke="#fff" stroke-opacity=".12" stroke-width="2.5" stroke-linecap="round"/></pattern>
 <filter id="wb44" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="11"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter>
 <filter id="pp44"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 .4  0 0 0 0 .35  0 0 0 0 .25  0 0 0 .07 0"/></filter></defs>`}
/* jardin en perspective : allée de gravier, pergola, arbre multi-troncs, bordures */
function sceneSketchGarden44(){const R=rng42(91);let s=defs44()+`<rect width="640" height="400" fill="${PAL44.paper}"/><rect width="640" height="400" filter="url(#pp44)"/>`;
  s+=`<g opacity=".55">${[0,1,2,3].map(i=>`<path d="M${20+i*60} ${20+i*9}q120 -8 240 4" stroke="#BFDDEA" stroke-width="12" stroke-linecap="round" fill="none"/>`).join('')}</g>`;
  /* fond : haie libre et arbres lointains */
  s+=mass44(120,170,130,46,'#C9DB7A',R,{lobes:8,hl:.6})+mass44(330,160,120,40,'#8DBB62',R,{lobes:7,hl:.5})+mass44(540,168,120,44,'#B5D26E',R,{lobes:8,hl:.6});
  /* pergola en bois et glycine */
  s+=`<g filter="url(#wb44)" stroke="${PAL44.ink}" stroke-width="1.6" fill="#E6C49A"><rect x="352" y="118" width="8" height="112"/><rect x="452" y="114" width="8" height="118"/><path d="M336 118 L476 110 L478 118 L338 126Z"/><path d="M344 112l0 14M372 110l0 14M400 109l0 14M428 108l0 14M456 107l0 14"/></g>`;
  s+=mass44(410,110,80,20,'#C6DE95',R,{lobes:5,hl:.5});for(let i=0;i<9;i++){const x=356+i*12+R()*6;s+=`<path d="M${x} 118 q2 14 0 ${20+R()*16}" stroke="#9B78C9" stroke-width="5" stroke-linecap="round"/>`}
  s+=`<g filter="url(#wb44)"><rect x="386" y="196" width="46" height="6" fill="#C79A63" stroke="${PAL44.ink}"/><path d="M390 202v18M428 202v18" stroke="${PAL44.ink}" stroke-width="2"/></g>`;
  /* pelouse */
  s+=`<path d="M0 222 C160 210 420 214 640 226 V400 H0Z" fill="#CFE6A4"/><path d="M0 222 C160 210 420 214 640 226 V400 H0Z" fill="url(#st44)"/>`;for(let i=0;i<40;i++){const x=R()*640,y=240+R()*130;s+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)}l2 -6M${(x+4).toFixed(0)} ${y.toFixed(0)}l-1 -5" stroke="#6E9A42" stroke-width="1"/>`}
  /* allée de gravier courbe, avec bordure */
  s+=`<path d="M250 400 C270 330 330 290 396 232 L414 232 C380 290 360 340 380 400Z" fill="#EFE6D2"/><g opacity=".7">${Array.from({length:120},()=>{const t=R(),y=232+t*168,xl=250+(396-250)*(1-t)**1.2,xr=380+(414-380)*(1-t);const x=xl+(xr-xl)*R();return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(.6+t*1.4).toFixed(1)}" fill="#A99C84"/>`}).join('')}</g><g filter="url(#wb44)" fill="none" stroke="${PAL44.ink}" stroke-width="1.3"><path d="M250 400 C270 330 330 290 396 232"/><path d="M380 400 C360 340 380 290 414 232"/></g>`;
  /* arbre multi-troncs à gauche */
  s+=`<g filter="url(#wb44)">${stem44(150,330,120,160,4)}${stem44(160,330,190,150,3.6)}${stem44(150,330,160,170,3)}${stem44(140,330,90,190,2.4)}</g>`;
  s+=mass44(140,120,120,70,'#A8CF6A',R,{lobes:9,hl:.9})+mass44(70,165,60,40,'#93C05C',R,{lobes:5});
  /* massif à droite : arbuste fleuri blanc, vivaces terre cuite et violettes */
  s+=mass44(560,250,90,60,'#7EB458',R,{lobes:7})+mass44(470,286,70,40,'#E9EFC9',R,{lobes:6,dark:'#8FB86A',hl:.9});
  for(let i=0;i<9;i++){const x=500+i*14+R()*6,y=300+R()*10;s+=`<path d="M${x} ${y} l${(R()*8-4).toFixed(1)} -${(36+R()*20).toFixed(0)}" stroke="#5E8A3A" stroke-width="1.4"/>`;for(let k=0;k<5;k++)s+=`<ellipse cx="${(x+(k%2?2:-2)).toFixed(1)}" cy="${(y-30-k*5).toFixed(1)}" rx="2.6" ry="3.6" fill="#8E5FC4"/>`}
  for(let i=0;i<10;i++){const x=440+R()*150,y=330+R()*30;s+=`<path d="M${x.toFixed(0)} ${(y+30).toFixed(0)}L${x.toFixed(0)} ${y.toFixed(0)}" stroke="#5E8A3A" stroke-width="1.2"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="5.5" fill="#E07B39"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="2" fill="#7A3A14"/>`}
  /* premier plan gauche : graminées et boule claire */
  s+=mass44(80,360,90,50,'#D9E86A',R,{lobes:7,dark:'#9DB43A'});for(let i=0;i<34;i++){const x=150+R()*90,h=50+R()*60;s+=`<path d="M${x.toFixed(0)} 400 q${(R()*20-10).toFixed(0)} -${(h/2).toFixed(0)} ${(R()*36-18).toFixed(0)} -${h.toFixed(0)}" stroke="${['#8FAF4A','#B3C46A','#6E9A42'][i%3]}" stroke-width="1.4" fill="none"/>`}
  s+=`<g filter="url(#wb44)"><path d="M590 360 l10 40 h30 l10 -40Z" fill="#C8683D" stroke="${PAL44.ink}" stroke-width="1.4"/></g>`+mass44(615,342,30,22,'#6FA84C',R,{lobes:4});
  return s}
/* gros plan de bordure fleurie */
function sceneSketchFlowers44(){const R=rng42(57);let s=defs44()+`<rect width="640" height="400" fill="${PAL44.paper}"/><rect width="640" height="400" filter="url(#pp44)"/>`;
  s+=mass44(160,150,200,80,'#C9DB7A',R,{lobes:9,hl:.7})+mass44(480,140,200,80,'#8DBB62',R,{lobes:9,hl:.6});
  for(let i=0;i<60;i++){const x=R()*640,h=120+R()*140;s+=`<path d="M${x.toFixed(0)} 400 q${(R()*30-15).toFixed(0)} -${(h*.6).toFixed(0)} ${(R()*50-25).toFixed(0)} -${h.toFixed(0)}" stroke="${['#8FAF4A','#B3C46A','#6E9A42','#A7B85E'][i%4]}" stroke-width="${(1+R()*1.4).toFixed(1)}" fill="none"/>`}
  [[60,190],[230,175],[400,185],[590,180]].forEach(([x,y])=>{for(let k=0;k<12;k++)s+=`<ellipse cx="${x+(k%2?3:-3)}" cy="${y+k*8}" rx="4" ry="5.5" fill="#8E5FC4"/>`;s+=`<path d="M${x} ${y}V400" stroke="#5E8A3A" stroke-width="2"/>`});
  const daisy=(x,y,r,c)=>{let o='';for(let i=0;i<12;i++){const a=i/12*6.283;o+=`<ellipse cx="${(x+Math.cos(a)*r*.6).toFixed(1)}" cy="${(y+Math.sin(a)*r*.35).toFixed(1)}" rx="${(r*.5).toFixed(1)}" ry="${(r*.2).toFixed(1)}" fill="${c}" transform="rotate(${(a*57.3).toFixed(0)} ${(x+Math.cos(a)*r*.6).toFixed(1)} ${(y+Math.sin(a)*r*.35).toFixed(1)})"/>`}return o+`<ellipse cx="${x}" cy="${y-2}" rx="${r*.3}" ry="${r*.24}" fill="#6B3A14"/>`};
  [[110,240,26,'#E07B39'],[200,280,22,'#D9577E'],[300,230,28,'#E9A23B'],[380,290,24,'#E07B39'],[470,240,27,'#D9577E'],[560,285,23,'#E9A23B'],[150,330,20,'#F6F3EA'],[520,340,21,'#F6F3EA']].forEach(([x,y,r,c])=>{s+=`<path d="M${x} ${y+4} Q${x+8} ${y+80} ${x-4} 400" stroke="#5E8A3A" stroke-width="2.4" fill="none"/>`+daisy(x,y,r,c)});
  s+=mass44(80,380,110,50,'#8EC060',R,{lobes:7})+mass44(560,385,120,46,'#A8CF6A',R,{lobes:7});
  s+=`<g filter="url(#wb44)" transform="translate(430 150) rotate(-12)"><path d="M0 0 C-14 -18 -30 -8 -20 6 C-12 12 -4 6 0 0Z M0 0 C14 -18 30 -8 20 6 C12 12 4 6 0 0Z" fill="#F0A646" stroke="${PAL44.ink}" stroke-width="1"/><ellipse rx="1.4" ry="9" fill="${PAL44.ink}"/></g>`;
  return s}
{const _sv44b=shSvg41;shSvg41=function(k){if(k==='massif')return `<svg viewBox="0 0 640 400" class="ill42 sk44" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><g class="sh41-l2">${sceneSketchGarden44()}</g></svg>`;if(k==='fleurs')return `<svg viewBox="0 0 640 400" class="ill42 sk44" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><g class="sh41-l2">${sceneSketchFlowers44()}</g></svg>`;return _sv44b(k)}}
try{sh41()}catch(e){}

/* plan posé sur la table : la même esquisse */
{const _sv44c=shSvg41;shSvg41=function(k){const h=_sv44c(k);if(k!=='outils')return h;return h.replace(/<g transform="translate\(110 80\) scale\(\.46\)">[\s\S]*?<\/g>\s*<rect x="110" y="270"/,`<svg x="110" y="80" width="292" height="186" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice">${sketch44(BAN44,{W:1280,H:800,labels:false,rot:false,seed:5}).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')}</svg><rect x="110" y="270"`)}}
try{sh41()}catch(e){}

/* --- 7. rendu de plan professionnel : feuillages texturés en relief, ombres portées, matières fines (remplace l’esquisse tremblée) --- */
function pdefs45(){return `<defs>
 ${[['folL',.06],['folM',.12],['folS',.2]].map(([k,f])=>`<filter id="${k}" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="3" seed="${k.length*7}" result="n"/><feDiffuseLighting in="n" surfaceScale="4.2" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="42"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1="1.62" k2="0" k3="0" k4="-.04" result="m"/><feComposite in="m" in2="SourceGraphic" operator="in"/></filter>`).join('')}
 <filter id="shL" x="-30%" y="-30%" width="170%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="7"/><feOffset dx="14" dy="16"/><feComponentTransfer><feFuncA type="linear" slope=".5"/></feComponentTransfer></filter>
 <filter id="shS" x="-30%" y="-30%" width="170%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.6"/><feOffset dx="4" dy="5"/><feComponentTransfer><feFuncA type="linear" slope=".5"/></feComponentTransfer></filter>
 <filter id="grs45"><feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="2" seed="8" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.3 1" result="a"/><feComposite in="SourceGraphic" in2="a" operator="arithmetic" k1="0" k2="1" k3="-.34" k4=".04"/></filter>
 <filter id="grv45"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.35" result="a"/><feComposite in="SourceGraphic" in2="a" operator="arithmetic" k1="0" k2="1" k3="-.32" k4="0"/></filter>
 <filter id="wd45"><feTurbulence type="fractalNoise" baseFrequency=".008 .45" numOctaves="2" seed="2" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1" result="a"/><feComposite in="SourceGraphic" in2="a" operator="arithmetic" k1="0" k2="1" k3="-.22" k4="0"/></filter>
 <filter id="soft45b" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="3"/></filter>
 <filter id="wt45"><feTurbulence type="fractalNoise" baseFrequency=".02 .06" numOctaves="2" seed="6" result="n"/><feDiffuseLighting in="n" surfaceScale="1.2" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="60"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1="1.15" k2="0" k3="0" k4="0" result="m"/><feComposite in="m" in2="SourceGraphic" operator="in"/></filter>
 ${[['g45',['#C8E38A','#7FB24A','#2F5C22']],['gd45',['#7DB55A','#356B2E','#12301A']],['gy45',['#F0EE9A','#C9C955','#76802C']],['gp45',['#C98FA2','#7E3F5E','#3E1830']],['gb45',['#A5C6B8','#557F72','#21423A']],['gx45',['#D9E2BE','#9DB07C','#5B6B45']],['gf45',['#D6EB9E','#8DC055','#3E7428']],['gr45',['#F2B7C6','#D6668A','#8E2D4E']],['gw45',['#FFFFFF','#EEF0E6','#B9C2A8']],['gl45',['#D8C8EE','#9C7FCC','#5E3E92']]].map(([k,c])=>`<radialGradient id="${k}" cx=".34" cy=".3" r=".82"><stop offset="0" stop-color="${c[0]}"/><stop offset=".56" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`).join('')}
 <linearGradient id="roof45" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9AA0A6"/><stop offset="1" stop-color="#6B7178"/></linearGradient>
 <radialGradient id="pond45" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#2E6474"/><stop offset=".7" stop-color="#4F8E9C"/><stop offset="1" stop-color="#8CC3CB"/></radialGradient>
 <linearGradient id="pool45" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8FDCEB"/><stop offset=".5" stop-color="#43B5CF"/><stop offset="1" stop-color="#2690B0"/></linearGradient></defs>`}
function lob45(cx,cy,r,R,b){const n=Math.max(8,Math.round(r/(b||Math.max(3,r/9)))),pts=[];for(let i=0;i<n;i++){const a=i/n*6.283,rr=r*(.9+R()*.12);pts.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,a])}
  let d=`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n],am=(p[2]+(i===n-1?q[2]+6.283:q[2]))/2,ro=r*(1.05+R()*.07);d+=` Q${(cx+Math.cos(am)*ro).toFixed(1)} ${(cy+Math.sin(am)*ro).toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`}return d+'Z'}
function crown45(cx,cy,r,R,g,o){o=o||{};const d=lob45(cx,cy,r,R),fl=r>45?'folL':r>14?'folM':'folS';let s='';
  if(!o.noShadow)s+=`<path d="${d}" filter="url(#${r>14?'shL':'shS'})"/>`;
  s+=`<g filter="url(#${fl})"><path d="${d}" fill="url(#${g})"/>`;const k=r>14?Math.min(16,Math.round(r/6)):0;for(let i=0;i<k;i++){const a=R()*6.283,dd=R()*r*.6;s+=`<path d="${lob45(cx+Math.cos(a)*dd,cy+Math.sin(a)*dd,r*(.2+R()*.16),R)}" fill="url(#${g})" opacity=".9"/>`}s+=`</g>`;
  s+=`<path d="${d}" fill="none" stroke="#22331A" stroke-width="${r>14?1:.6}" opacity=".5"${o.ex?' stroke-dasharray="5 3"':''}/>`;
  if(o.star&&r>12){const nb=7;for(let i=0;i<nb;i++){const a=i/nb*6.283+R()*.3;s+=`<path d="M${cx.toFixed(1)} ${cy.toFixed(1)}L${(cx+Math.cos(a)*r*.6).toFixed(1)} ${(cy+Math.sin(a)*r*.6).toFixed(1)}" stroke="#F6F8EA" stroke-opacity=".38" stroke-width="${r>40?1.4:1}"/>`}s+=`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${Math.max(1.2,r*.04).toFixed(1)}" fill="#3B2A1C" opacity=".6"/>`}return s}
function grassStar45(cx,cy,r,R,c){let s='';const n=18;for(let i=0;i<n;i++){const a=i/n*6.283+R()*.2,l=r*(.6+R()*.4);s+=`<path d="M${cx.toFixed(1)} ${cy.toFixed(1)}L${(cx+Math.cos(a)*l).toFixed(1)} ${(cy+Math.sin(a)*l).toFixed(1)}" stroke="${c||'#B8A85E'}" stroke-width=".8"/>`}return `<g filter="url(#shS)" opacity=".5">${s}</g>${s}`}
function plan45(M,opt){opt=opt||{};const R=rng42(opt.seed||44);let id=0;const pre='p'+(++SKN44)+'_',nid=()=>pre+(id++);
  const all=[];if(M.parcel)all.push(...M.parcel);M.items.forEach(i=>{if(i.P)all.push(...i.P);if(i.c){all.push([i.c[0]-i.r,i.c[1]-i.r],[i.c[0]+i.r,i.c[1]+i.r])}});if(!all.length)return'';
  let th=0;if(opt.rot!==false&&M.parcel){let bl=0;for(let i=0;i<M.parcel.length;i++){const a=M.parcel[i],b=M.parcel[(i+1)%M.parcel.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l>bl){bl=l;th=Math.atan2(b[1]-a[1],b[0]-a[0])}}}
  const c=Math.cos(-th),s_=Math.sin(-th),rot=p=>[p[0]*c-p[1]*s_,p[0]*s_+p[1]*c];const RP=all.map(rot),xs=RP.map(p=>p[0]),ys=RP.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const lab_=opt.labels!==false,W=opt.W||1400,mT=lab_?120:30,mB=lab_?150:30,mX=lab_?110:30;const sc=Math.min((W-2*mX)/((x1-x0)||1),((opt.H||Math.round(W*1.5))-mT-mB)/((y1-y0)||1));const H=opt.H||Math.round((y1-y0)*sc+mT+mB);
  const ox=(W-(x1-x0)*sc)/2,oy=mT+((H-mT-mB)-(y1-y0)*sc)/2,X=p=>{const q=rot(p);return[ox+(q[0]-x0)*sc,oy+(y1-q[1])*sc]},XP=P=>P.map(X);
  const bbx=P=>[Math.min(...P.map(p=>p[0])),Math.min(...P.map(p=>p[1])),Math.max(...P.map(p=>p[0])),Math.max(...P.map(p=>p[1]))];
  let g0='',g1='',g2='',g3='',labs=[];const clip=P=>{const k=nid();return[`<clipPath id="${k}"><polygon points="${pstr44(P)}"/></clipPath>`,k]};
  const inside=(P,n,pad)=>{const b=bbx(P),out=[];let g=0;while(out.length<n&&g<n*40){g++;const q=[b[0]+R()*(b[2]-b[0]),b[1]+R()*(b[3]-b[1])];if(pip44(q,P)&&(!pad||P.every((a,i)=>{const bq=P[(i+1)%P.length],vx=bq[0]-a[0],vy=bq[1]-a[1],L2=vx*vx+vy*vy||1,t=Math.max(0,Math.min(1,((q[0]-a[0])*vx+(q[1]-a[1])*vy)/L2));return Math.hypot(a[0]+vx*t-q[0],a[1]+vy*t-q[1])>pad})))out.push(q)}return out};
  const edge=(P,col,w)=>`<polygon points="${pstr44(P)}" fill="none" stroke="${col}" stroke-width="${w||1}" stroke-linejoin="round"/>`;
  if(M.parcel){const P=XP(M.parcel);g0+=`<polygon points="${pstr44(P)}" fill="#CFE2A8" filter="url(#grs45)"/>`}
  const order=['meadow','lawn','forest','grav','pave','deck','potager','pool','pond','bed','shrubbed','steps','obj','house','wall','fence','hedge','tree'];
  M.items.slice().sort((a,b)=>order.indexOf(a.t)-order.indexOf(b.t)||(b.r||0)-(a.r||0)).forEach(it=>{const P=it.P?XP(it.P):null,bb=P?bbx(P):null;
    if(it.t==='lawn'||it.t==='meadow'||it.t==='forest'){const [cd,k]=clip(P);g0+=cd+`<polygon points="${pstr44(P)}" fill="${it.t==='lawn'?'#9CCB5E':it.t==='meadow'?'#C2D47C':'#8BBE5C'}" filter="url(#grs45)"/>`;
      if(it.t==='lawn'){let st='';const w=Math.max(8,sc*1.6);for(let x=bb[0]-bb[3];x<bb[2];x+=2*w)st+=`<path d="M${x.toFixed(0)} ${bb[3].toFixed(0)}l${(bb[3]-bb[1]).toFixed(0)} ${(-(bb[3]-bb[1])).toFixed(0)}" stroke="#fff" stroke-opacity=".11" stroke-width="${w.toFixed(0)}"/>`;g0+=`<g clip-path="url(#${k})">${st}</g>`}
      if(it.t==='meadow'){let f='';inside(P,Math.min(1200,Math.round(Math.abs(polyA44(P))/30)),0).forEach((q,i)=>{f+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${(.9+R()*.9).toFixed(1)}" fill="${['#F4F1EA','#F2C14E','#B69AD8','#E06A6A','#F6F3EA'][i%5]}"/>`});g0+=f}
      if(it.t==='forest')inside(P,Math.min(50,Math.round(Math.abs(polyA44(P))/(sc*sc*7))+3),sc*1.2).forEach((q,i)=>{g3+=crown45(q[0],q[1],sc*(1.3+R()*.9),R,['g45','gd45','gf45'][i%3],{star:1})});g0+=edge(P,'#6E9A42',.8)}
    else if(it.t==='grav'||(it.t==='pave'&&it.open)){g1+=`<polygon points="${pstr44(P)}" fill="#E4DAC4" filter="url(#grv45)"/>`+edge(P,'#8C8270',.9)}
    else if(it.t==='pave'){const [cd,k]=clip(P);let t='';const tw=Math.max(8,sc*.6),tl=Math.max(6,sc*.4);let row=0;for(let y=bb[1];y<bb[3];y+=tl,row++)for(let x=bb[0]-(row%2?tw/2:0);x<bb[2];x+=tw)t+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(tw-1).toFixed(1)}" height="${(tl-1).toFixed(1)}" fill="${['#DCD3C3','#D1C7B5','#E4DCCD','#CABFAC'][Math.floor(R()*4)]}"/>`;
      g1+=cd+`<g clip-path="url(#${k})"><rect x="${bb[0]}" y="${bb[1]}" width="${bb[2]-bb[0]}" height="${bb[3]-bb[1]}" fill="#A89C88"/>${t}<rect x="${bb[0]}" y="${bb[1]}" width="${bb[2]-bb[0]}" height="${bb[3]-bb[1]}" fill="#C9BFAE" filter="url(#grv45)" opacity=".35"/></g>`+edge(P,'#7E7262',1)}
    else if(it.t==='deck'){const [cd,k]=clip(P);let t='';const bw=Math.max(3.5,sc*.145);for(let y=bb[1];y<bb[3];y+=bw){let x=bb[0]-R()*sc*2;while(x<bb[2]){const L=sc*(2.4+R()*1.8);t+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(L-.8).toFixed(1)}" height="${(bw-.7).toFixed(1)}" fill="${['#C99662','#BE8955','#D3A06C','#B98250'][Math.floor(R()*4)]}"/>`;x+=L}}
      g1+=cd+`<g clip-path="url(#${k})"><rect x="${bb[0]}" y="${bb[1]}" width="${bb[2]-bb[0]}" height="${bb[3]-bb[1]}" fill="#6E4A2C"/><g filter="url(#wd45)">${t}</g></g>`+edge(P,'#5B3A22',1.1)}
    else if(it.t==='potager'){const [cd,k]=clip(P);let t='';const st=Math.max(8,sc*.45);for(let y=bb[1]+st/2;y<bb[3];y+=st)for(let x=bb[0]+st/2;x<bb[2];x+=st*.8)t+=`<circle cx="${(x+R()*2).toFixed(1)}" cy="${(y+R()*2).toFixed(1)}" r="${(st*(.26+R()*.1)).toFixed(1)}" fill="url(#${['gf45','g45','gy45'][Math.floor(y/st)%3]})"/>`;
      g1+=cd+`<g clip-path="url(#${k})"><rect x="${bb[0]}" y="${bb[1]}" width="${bb[2]-bb[0]}" height="${bb[3]-bb[1]}" fill="#8C6A4A" filter="url(#grv45)"/><g filter="url(#folS)">${t}</g></g>`+edge(P,'#C79A6A',Math.max(2,sc*.12))}
    else if(it.t==='pool'){g1+=`<polygon points="${pstr44(P)}" fill="url(#pool45)" filter="url(#wt45)"/>`+edge(P,'#F1ECE2',Math.max(4,sc*.35))+edge(P,'#8F8676',.8)}
    else if(it.t==='pond'){g1+=`<polygon points="${pstr44(P)}" fill="url(#pond45)" filter="url(#wt45)"/>`+edge(P,'#5E7F5A',Math.max(2,sc*.12));P.forEach((p,i)=>{if(i%2===0)g2+=grassStar45(p[0],p[1],sc*.5,R,'#6E8F3E')});const cn=P.reduce((a,p)=>[a[0]+p[0]/P.length,a[1]+p[1]/P.length],[0,0]);for(let i=0;i<3;i++){const x=cn[0]+(R()-.5)*(bb[2]-bb[0])*.4,y=cn[1]+(R()-.5)*(bb[3]-bb[1])*.4,r=sc*.28;g2+=`<path d="M${x} ${y} m${r} 0 a${r} ${r} 0 1 1 -${r*.4} -${r*.9}Z" fill="#6E9F4A" stroke="#3E6A2E" stroke-width=".5"/>`}}
    else if(it.t==='bed'||it.t==='shrubbed'){const [cd,k]=clip(P);g1+=cd+`<polygon points="${pstr44(P)}" fill="#A68B6A" filter="url(#grv45)"/>`;const Ar=Math.abs(polyA44(P))/(sc*sc);
      const sh=inside(P,Math.min(110,Math.round(Ar/(it.t==='bed'?2.4:1.3))+2),sc*.3),pe=it.t==='bed'?inside(P,Math.min(420,Math.round(Ar/.38)+6),sc*.12):[],gr=it.t==='bed'?inside(P,Math.min(60,Math.round(Ar/3)),sc*.25):[];
      let t='';if(it.plants&&it.plants.length){const base={vivace:'#9DB07E',graminee:'#C4BE92',couvre:'#8FA673',bulbe:'#A9B98A',fougere:'#7E9A6A',aromatique:'#A7B49A'};let dr='';const spc={};it.plants.filter(p=>p.cell).forEach(p=>{const q=X(p.c);if(!spc[p.sp])spc[p.sp]=mix45(base[p.t]||'#9DB07E',COLM45[p.col]||'#9DB07E',p.col&&p.col!=='vert'?.42:0);dr+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${(p.r*sc).toFixed(1)}" fill="${spc[p.sp]}"/>`});
        t+=`<g filter="url(#folS)">${dr}</g>`;const PP=it.plants.filter(p=>!p.cell).sort((a,b)=>b.r-a.r);PP.filter(p=>p.t!=='arbuste'&&p.t!=='arbre').concat(PP.filter(p=>p.t==='arbuste'||p.t==='arbre')).forEach((p,i)=>{const q=X(p.c),r=Math.max(1.5,p.r*sc),fc=COLM45[p.col]||'#C9909F';
        if(p.t==='graminee')t+=grassStar45(q[0],q[1],r,R,'#A89F6E');
        else if(p.t==='arbuste'||p.t==='arbre'){t+=crown45(q[0],q[1],r,R,['gd45','g45','gb45','gp45'][i%4],{});if(fc&&p.col&&p.col!=='vert')for(let j=0;j<Math.round(r/2.2);j++)t+=`<circle cx="${(q[0]+(R()-.5)*r*1.3).toFixed(1)}" cy="${(q[1]+(R()-.5)*r*1.3).toFixed(1)}" r="${Math.max(1,r*.1).toFixed(1)}" fill="${fc}" stroke="#2B2E25" stroke-width=".3"/>`}
        else{t+=crown45(q[0],q[1],r,R,p.t==='couvre'?'gf45':'g45',{noShadow:r<7});for(let j=0;j<4;j++)t+=`<circle cx="${(q[0]+(R()-.5)*r*1.1).toFixed(1)}" cy="${(q[1]+(R()-.5)*r*1.1).toFixed(1)}" r="${Math.max(.8,r*.16).toFixed(1)}" fill="${fc}" stroke="#2B2E25" stroke-width=".25"/>`}});pe.length=0;gr.length=0;sh.length=0}
      pe.forEach((q,i)=>{const r=sc*(.24+R()*.16);t+=crown45(q[0],q[1],r,R,['gf45','g45','gy45','gp45','gl45','gw45','gr45'][i%7],{noShadow:r<6});if(R()<.7){const fc=PAL44.flowers[i%5];for(let j=0;j<7;j++)t+=`<circle cx="${(q[0]+(R()-.5)*r*1.2).toFixed(1)}" cy="${(q[1]+(R()-.5)*r*1.2).toFixed(1)}" r="${Math.max(.9,r*.14).toFixed(1)}" fill="${fc}"/>`}});
      gr.forEach(q=>{t+=grassStar45(q[0],q[1],sc*(.35+R()*.2),R)});sh.forEach((q,i)=>{t+=crown45(q[0],q[1],sc*(.55+R()*.5),R,['gd45','g45','gb45','gp45','gf45','gy45'][i%6],{})});g2+=`<g clip-path="url(#${k})">${t}<polygon points="${pstr44(P)}" fill="none" stroke="#1E2A12" stroke-opacity=".35" stroke-width="${Math.max(6,sc*.6)}" filter="url(#soft45b)"/></g>`+edge(P,'#4B3C2C',1)}
    else if(it.t==='steps'){let acc=0;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),an=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;for(let d=acc;d<L;d+=sc*.68){const x=a[0]+(b[0]-a[0])*d/L,y=a[1]+(b[1]-a[1])*d/L,w=sc*(.78+R()*.3),h=sc*.38;g2+=`<rect x="${(x-w/2).toFixed(1)}" y="${(y-h/2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="1.5" fill="#A59D90" filter="url(#grv45)" transform="rotate(${(an+90+(R()*10-5)).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/><rect x="${(x-w/2).toFixed(1)}" y="${(y-h/2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="1.5" fill="none" stroke="#6E665C" stroke-width=".7" transform="rotate(${(an+90).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}}}
    else if(it.t==='house'){const so=Math.max(6,sc*.9);g2+=`<polygon points="${pstr44(P)}" filter="url(#shL)" transform="translate(${so*.2} ${so*.2})"/><polygon points="${pstr44(P)}" fill="url(#roof45)"/>`;
      /* faîtage le long du grand côté */let bl=0,e=null;P.forEach((p,i)=>{const q=P[(i+1)%P.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(l>bl){bl=l;e=[p,q]}});if(e&&P.length===4){const i=P.indexOf(e[0]),o=P[(i+2)%4],m=[(e[0][0]+P[(i+3)%4][0])/2,(e[0][1]+P[(i+3)%4][1])/2],m2=[(e[1][0]+o[0])/2,(e[1][1]+o[1])/2];g2+=`<path d="M${m[0].toFixed(1)} ${m[1].toFixed(1)}L${m2[0].toFixed(1)} ${m2[1].toFixed(1)}" stroke="#C6CBD0" stroke-width="2"/>`}g2+=edge(P,'#3B3F44',1.4)}
    else if(it.t==='obj'){g2+=`<polygon points="${pstr44(P)}" fill="#E7C79A" filter="url(#shS)"/><polygon points="${pstr44(P)}" fill="#E7C79A" stroke="#7A5A3A" stroke-width=".8"/>`}
    else if(it.t==='wall'){g2+=`<polyline points="${pstr44(P)}" fill="none" stroke="#9C9486" stroke-width="${Math.max(4,sc*.35)}" stroke-linejoin="round"/><polyline points="${pstr44(P)}" fill="none" stroke="#5E574D" stroke-width=".8"/>`}
    else if(it.t==='fence'){g2+=`<polyline points="${pstr44(P)}" fill="none" stroke="#3A3F44" stroke-width="1.1"/>`;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let d=0;d<=L;d+=sc*2.5)g2+=`<rect x="${(a[0]+(b[0]-a[0])*d/L-2).toFixed(1)}" y="${(a[1]+(b[1]-a[1])*d/L-2).toFixed(1)}" width="4" height="4" fill="#3A3F44"/>`}}
    else if(it.t==='hedge'){const r=Math.max(4,sc*(it.w||1.2)/2);for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let d=0;d<=L;d+=r*1.1)g3+=crown45(a[0]+(b[0]-a[0])*d/L,a[1]+(b[1]-a[1])*d/L,r*(.95+R()*.15),R,it.ex?'gx45':'gd45',{ex:it.ex})}}
    else if(it.t==='tree'){const q=X(it.c);g3+=crown45(q[0],q[1],it.r*sc,R,it.ex?'gx45':['g45','gf45','gy45','gb45'][Math.floor(R()*4)],{star:1,ex:it.ex})}
    if(it.lab&&lab_){let q;if(it.c)q=X(it.c);else if(P){const cn=P.reduce((a,p)=>[a[0]+p[0]/P.length,a[1]+p[1]/P.length],[0,0]);const ln=['hedge','fence','wall','steps'].includes(it.t);if(ln){const i=Math.max(0,Math.floor((P.length-1)/2));const a=P[i],b=P[Math.min(P.length-1,i+1)];q=[(a[0]+b[0])/2,(a[1]+b[1])/2]}else q=it.open||!pip44(cn,P)?P[Math.floor(P.length/2)]:cn}if(q)labs.push({q,t:it.lab})}});
  if(M.parcel)g3+=`<polygon points="${pstr44(XP(M.parcel))}" fill="none" stroke="#2A2B26" stroke-width="1.3" stroke-dasharray="14 4 2 4"/>`;
  /* annotations nettes */
  let lab='';const seen=new Set();labs=labs.filter(l=>{const k=l.t.split(' · ')[0];if(seen.has(k))return false;seen.add(k);return true}).slice(0,16);
  const mid=(oy+(H-mB))/2,top=labs.filter(l=>l.q[1]<mid).sort((a,b)=>a.q[0]-b.q[0]),bot=labs.filter(l=>l.q[1]>=mid).sort((a,b)=>a.q[0]-b.q[0]);
  const place=(arr,yT,up)=>{let lastX=-1e9;const xmax=up?W-250:W-590;arr.forEach(l=>{let x=Math.max(30,Math.min(xmax,l.q[0]-30));if(x<lastX+140)x=lastX+140;lastX=x;const pr=l.t.split(' · ');const L1=pr[0].toUpperCase(),L2=pr[1]||'';
    lab+=`<text x="${x}" y="${yT}" font-family="Figtree,Inter,sans-serif" font-size="12" font-weight="700" letter-spacing=".6" fill="#2A2B26">${esc(L1.length>26?L1.slice(0,25)+'…':L1)}</text>${L2?`<text x="${x}" y="${yT+14}" font-family="Figtree,Inter,sans-serif" font-size="11" font-style="italic" fill="#55594F">${esc(L2)}</text>`:''}`;
    const ay=up?yT+(L2?20:6):yT-14,ex=l.q[0],ey=l.q[1];lab+=`<path d="M${x} ${up?yT+(L2?18:4):yT-14}H${x+24}L${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="#2A2B26" stroke-width=".8"/><circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="2.4" fill="#2A2B26" stroke="#fff" stroke-width=".8"/>`})};
  if(lab_){place(top,44,true);place(bot,H-mB+104,false)}
  let deco='';if(lab_){const nA=-th+Math.PI/2,nx=W-62,ny=62,rd=(-nA*180/Math.PI+90).toFixed(1);deco+=`<g transform="translate(${nx} ${ny}) rotate(${rd})"><circle r="24" fill="#FFFDF7" stroke="#2A2B26" stroke-width=".8"/><path d="M0 -21 L6 0 L0 5 L-6 0Z" fill="#2A2B26"/><path d="M0 21 L6 0 L0 -5 L-6 0Z" fill="#FFFDF7" stroke="#2A2B26" stroke-width=".7"/><text y="-28" font-family="Figtree,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#2A2B26" transform="rotate(${-rd} 0 -28)">N</text></g>`;
    if(M.parcel){const fmt=v=>v.toFixed(2).replace('.',','),bx0=ox,bx1=ox+(x1-x0)*sc,by0=oy,by1=oy+(y1-y0)*sc,dy=by1+46,dx=bx0-48;deco+=`<g stroke="#2A2B26" stroke-width=".8"><path d="M${bx0} ${dy}H${bx1}M${bx0} ${dy-7}V${dy+7}M${bx1} ${dy-7}V${dy+7}M${bx0-5} ${dy+5}l10 -10M${bx1-5} ${dy+5}l10 -10"/><path d="M${dx} ${by0}V${by1}M${dx-7} ${by0}H${dx+7}M${dx-7} ${by1}H${dx+7}M${dx-5} ${by0+5}l10 -10M${dx-5} ${by1+5}l10 -10"/></g><text x="${(bx0+bx1)/2}" y="${dy-7}" font-family="Figtree,sans-serif" font-size="12.5" font-weight="600" text-anchor="middle" fill="#2A2B26">${fmt(x1-x0)} m</text><text x="${dx-9}" y="${(by0+by1)/2}" font-family="Figtree,sans-serif" font-size="12.5" font-weight="600" text-anchor="middle" fill="#2A2B26" transform="rotate(-90 ${dx-9} ${(by0+by1)/2})">${fmt(y1-y0)} m</text>`}
    const m=[1,2,5,10,20][[1,2,5,10,20].findIndex(v=>v*sc>100)]||20;deco+=`<g transform="translate(${W-362} ${H-122})" font-family="Figtree,sans-serif" font-size="11" fill="#2A2B26"><rect width="${(m*sc/2).toFixed(1)}" height="6" fill="#2A2B26"/><rect x="${(m*sc/2).toFixed(1)}" width="${(m*sc/2).toFixed(1)}" height="6" fill="#fff" stroke="#2A2B26" stroke-width=".8"/><text y="-5">0</text><text x="${(m*sc).toFixed(1)}" y="-5" text-anchor="middle">${m} m</text></g>`;
    const cw=340,ch=84,cx0=W-cw-22,cy0=H-ch-16;deco+=`<g font-family="Figtree,sans-serif" fill="#2A2B26"><rect x="${cx0}" y="${cy0}" width="${cw}" height="${ch}" fill="#FFFDF7" stroke="#2A2B26" stroke-width=".9"/><rect x="${cx0}" y="${cy0}" width="${cw}" height="24" fill="#1F3D2B"/><text x="${cx0+12}" y="${cy0+16.5}" font-size="11.5" font-weight="700" letter-spacing="1.2" fill="#F6F1E6">PLAN D’AMÉNAGEMENT · ESQUISSE</text><text x="${cx0+12}" y="${cy0+46}" font-family="Fraunces,Georgia,serif" font-size="17">${esc((M.title||'').slice(0,36))}</text><text x="${cx0+12}" y="${cy0+70}" font-size="11" fill="#55594F">Plantania · ${new Date().toLocaleDateString('fr-BE')} · document indicatif</text><rect x="${cx0}" y="${cy0+24}" width="5" height="${ch-24}" fill="#C9821E"/></g>`}
  return `<svg viewBox="0 0 ${W} ${H}" class="sk44" role="img" aria-label="Plan d’aménagement"${opt.slice?' preserveAspectRatio="xMidYMid slice"':''}>${pdefs45()}<rect width="${W}" height="${H}" fill="#FBFAF5"/>${g0}${g1}${g2}${g3}${lab}${deco}</svg>`}
sketch44=plan45;
try{sh41()}catch(e){}

/* --- 8. vues de profil professionnelles : feuillages en relief, lumière du nord-ouest, profondeur atmosphérique --- */
function pdefsP45(){return pdefs45().replace('</defs>',`
 <linearGradient id="sky45" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCE9EE"/><stop offset=".7" stop-color="#EEF2E8"/><stop offset="1" stop-color="#F3EFE3"/></linearGradient><linearGradient id="fadeB45" x1="0" y1="0" x2="0" y2="1"><stop offset=".72" stop-color="#F6F1E6" stop-opacity="0"/><stop offset="1" stop-color="#F6F1E6" stop-opacity=".95"/></linearGradient><linearGradient id="fadeX45" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F6F1E6" stop-opacity=".8"/><stop offset=".12" stop-color="#F6F1E6" stop-opacity="0"/><stop offset=".88" stop-color="#F6F1E6" stop-opacity="0"/><stop offset="1" stop-color="#F6F1E6" stop-opacity=".8"/></linearGradient>
 <linearGradient id="lawnP45" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C2DB8A"/><stop offset=".55" stop-color="#93C057"/><stop offset="1" stop-color="#5F9236"/></linearGradient>
 <linearGradient id="trunk45" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5B4A3C"/><stop offset=".35" stop-color="#8E7A66"/><stop offset="1" stop-color="#3E3128"/></linearGradient>
 <linearGradient id="woodP45" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B98352"/><stop offset=".5" stop-color="#D7A773"/><stop offset="1" stop-color="#9A6A40"/></linearGradient>
 <linearGradient id="path45" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9DFC9"/><stop offset="1" stop-color="#D2C3A3"/></linearGradient>
 <radialGradient id="terra45" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#E39A6B"/><stop offset=".6" stop-color="#C06A3D"/><stop offset="1" stop-color="#8A4626"/></radialGradient>
 <filter id="soft45" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>
 <filter id="blur45" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter></defs>`)}
/* masse de feuillage en perspective (ellipse festonnée + amas), texture en relief */
function massP45(cx,cy,rx,ry,g,R,o){o=o||{};const sy=ry/rx;let inner='';const n=o.n||Math.round(6+rx/18);
  const lob=(x,y,r,b)=>`<path d="${lob45(x,(y-cy)/sy+cy,r,R,b||Math.max(2.2,r/6))}" transform="translate(0 ${(cy-cy*sy).toFixed(1)}) scale(1 ${sy.toFixed(3)})" fill="url(#${g})"/>`;
  inner+=lob(cx,cy+ry*.05,rx*.78);for(let i=0;i<n*2;i++){const a=Math.PI*(1.05+R()*.9),d=.25+R()*.5;inner+=lob(cx+Math.cos(a)*rx*d,cy+Math.sin(a)*ry*d,rx*(.16+R()*.16))}
  const fr=Math.round(14+rx/4);for(let i=0;i<fr;i++){const a=i/fr*6.283+R()*.2,up=Math.sin(a)<.2;if(!up&&R()<.5)continue;const d=.7+R()*.14,r=rx*(.07+R()*.06);inner+=lob(cx+Math.cos(a)*rx*d,cy+Math.sin(a)*ry*d,r,Math.max(1.6,r/3))}
  const fl=rx>90?'folM':'folS';return `${o.shadow?`<ellipse cx="${(cx+rx*.15).toFixed(1)}" cy="${(o.shadow).toFixed(1)}" rx="${(rx*.95).toFixed(1)}" ry="${(rx*.16).toFixed(1)}" fill="#203A15" opacity=".35" filter="url(#soft45)"/>`:''}<g filter="url(#${fl})"${o.haze?` opacity="${1-o.haze*.35}"`:''}>${inner}</g>${o.haze?`<g opacity="${o.haze*.4}" filter="url(#blur45)">${inner.replace(/url\(#[a-z0-9]+\)/g,'#E4EDEF')}</g>`:''}`}
function spike45(x,y,h,c,R){let s=`<path d="M${x} ${y} q${(R()*6-3).toFixed(1)} ${(-h*.5).toFixed(1)} 0 ${(-h).toFixed(1)}" stroke="#4E7A30" stroke-width="1.6" fill="none"/>`;for(let k=0;k<11;k++){const yy=y-h+k*h*.045,w=2.2+k*.25;s+=`<ellipse cx="${(x+(k%2?w*.6:-w*.6)).toFixed(1)}" cy="${yy.toFixed(1)}" rx="${w.toFixed(1)}" ry="${(w*1.3).toFixed(1)}" fill="${c}" opacity="${(.75+R()*.25).toFixed(2)}"/>`}return s}
function daisy45(x,y,r,c,R,tilt){let o=`<g transform="translate(${x} ${y}) rotate(${tilt||0}) scale(1 .62)">`;for(let i=0;i<14;i++){const a=i*25.7;o+=`<path d="M2 0 C8 -4.5 ${r*.75} -4 ${r} 0 C${r*.75} 4 8 4.5 2 0Z" fill="${c}" transform="rotate(${a})"/><path d="M4 0 H${r*.85}" stroke="#fff" stroke-opacity=".3" stroke-width="1" transform="rotate(${a})"/>`}o+=`</g><ellipse cx="${x}" cy="${y-2}" rx="${r*.28}" ry="${r*.22}" fill="#6B3A14"/><ellipse cx="${x-r*.08}" cy="${y-r*.08-2}" rx="${r*.12}" ry="${r*.08}" fill="#B86A2A"/>`;return o}
function grass45(x,y,h,n,R,c){let s='';for(let i=0;i<n;i++){const dx=(R()-.5)*h*.9,hh=h*(.6+R()*.4);s+=`<path d="M${(x+dx*.12).toFixed(1)} ${y} Q${(x+dx*.45).toFixed(1)} ${(y-hh*.6).toFixed(1)} ${(x+dx).toFixed(1)} ${(y-hh).toFixed(1)}" stroke="${c||['#9DAE5A','#B9C06C','#7E9A44'][i%3]}" stroke-width="${(.9+R()*.8).toFixed(1)}" fill="none"/>`;if(R()<.35)s+=`<ellipse cx="${(x+dx).toFixed(1)}" cy="${(y-hh).toFixed(1)}" rx="1.8" ry="6" fill="#E6DAB0" opacity=".9" transform="rotate(${(dx/h*50).toFixed(0)} ${(x+dx).toFixed(1)} ${(y-hh).toFixed(1)})"/>`}return s}
/* arbre conique (conifère) et arbre ovale du fond */
function coneP45(cx,by,w,h,g,R,o){let s='';const n=9;for(let i=0;i<n;i++){const t=i/(n-1),y=by-h*t,ww=w*(1-t*.85)*(.9+R()*.2);s+=massP45(cx+(R()-.5)*w*.08,y,ww/2,h/n*1.4,g,R,{n:3,...(o||{})})}return s}
function rose45(x,y,r,R){let s='';for(let i=0;i<5;i++){const a=i/5*6.283;s+=`<ellipse cx="${(x+Math.cos(a)*r*.45).toFixed(1)}" cy="${(y+Math.sin(a)*r*.38).toFixed(1)}" rx="${(r*.5).toFixed(1)}" ry="${(r*.42).toFixed(1)}" fill="url(#gr45)"/>`}return s+`<circle cx="${x}" cy="${y}" r="${(r*.3).toFixed(1)}" fill="#B23E64"/>`}
function allium45(x,y,h,R){let s=`<path d="M${x} ${y}q2 ${-h/2} 0 ${-h}" stroke="#5E8A3A" stroke-width="1.6" fill="none"/>`;const cy=y-h;for(let i=0;i<26;i++){const a=R()*6.283,d=Math.sqrt(R())*7;s+=`<circle cx="${(x+Math.cos(a)*d).toFixed(1)}" cy="${(cy+Math.sin(a)*d).toFixed(1)}" r="1.5" fill="${R()<.5?'#A77FD8':'#7E54B8'}"/>`}return s}
function lavender45(x,y,w,R){let s=massP45(x,y,w,w*.4,'gx45',R,{n:5});for(let i=0;i<Math.round(w*1.2);i++){const xx=x+(R()-.5)*w*1.8,hh=w*(.5+R()*.4);s+=`<path d="M${xx.toFixed(1)} ${(y-w*.2).toFixed(1)}l${(R()*4-2).toFixed(1)} ${(-hh).toFixed(1)}" stroke="#8C9E6E" stroke-width=".8"/><ellipse cx="${xx.toFixed(1)}" cy="${(y-w*.2-hh).toFixed(1)}" rx="1.6" ry="4.5" fill="#8E6CC4"/>`}return s}
function hydr45(x,y,w,R){let s=massP45(x,y,w,w*.6,'gd45',R,{n:6});for(let i=0;i<Math.round(w/5);i++){const a=Math.PI*(1.1+R()*.8),d=R()*.7;s+=`<g filter="url(#folS)"><circle cx="${(x+Math.cos(a)*w*d).toFixed(1)}" cy="${(y+Math.sin(a)*w*.6*d).toFixed(1)}" r="${(w*.13+R()*3).toFixed(1)}" fill="url(#gw45)"/></g>`}return s}
function sceneGardenP45(){const R=rng42(311);let s=pdefsP45()+`<rect width="640" height="400" fill="url(#sky45)"/>`;
  /* fond : rideau d’arbres variés */
  for(let i=0;i<9;i++){const x=i*76+R()*20;if(i%3===1)s+=coneP45(x,212,54,130,'gb45',R);else s+=massP45(x,140+R()*16,52+R()*20,66+R()*10,['gx45','gb45','g45'][i%3],R,{n:8})}
  /* haie taillée et mur bas */
  s+=`<g filter="url(#folS)"><rect x="0" y="176" width="640" height="38" rx="6" fill="url(#gd45)"/></g><rect x="0" y="176" width="640" height="6" fill="#fff" opacity=".12"/>`;
  /* pergola et rosier grimpant */
  s+=`<rect x="402" y="128" width="8" height="96" fill="url(#woodP45)"/><rect x="500" y="125" width="8" height="99" fill="url(#woodP45)"/><path d="M388 128 L520 122 L521 130 L389 136Z" fill="#C7955F"/>${[396,416,436,456,476,496,514].map(x=>`<rect x="${x}" y="119" width="5" height="16" fill="#A97B4B"/>`).join('')}`;
  s+=massP45(456,130,74,20,'gf45',R,{n:8})+massP45(410,170,20,46,'g45',R,{n:5})+massP45(503,168,20,46,'g45',R,{n:5});for(let i=0;i<22;i++)s+=rose45(398+R()*120,120+R()*80*(R()<.5?.3:1),3+R()*2.5,R);
  /* pelouse */
  s+=`<path d="M0 212 H640 V400 H0Z" fill="url(#lawnP45)"/><path d="M0 212 H640 V400 H0Z" fill="#9CC85E" filter="url(#grs45)" opacity=".6"/>`;for(let i=-4;i<10;i++)s+=`<path d="M${320+i*22} 212 L${320+i*160} 400 L${320+(i+1)*160} 400 L${320+(i+1)*22} 212Z" fill="#fff" opacity="${i%2?0:.07}"/>`;
  /* allée */
  const pth='M246 400 C270 330 330 276 442 214 L462 214 C398 272 372 330 384 400Z';s+=`<path d="${pth}" fill="url(#path45)"/><path d="${pth}" fill="#D3C4A4" filter="url(#grv45)" opacity=".9"/><path d="M246 400 C270 330 330 276 442 214" stroke="#5E5546" stroke-width="2" fill="none" opacity=".5"/><path d="M384 400 C372 330 398 272 462 214" stroke="#5E5546" stroke-width="2" fill="none" opacity=".5"/>`;
  /* ombres */
  s+=`<ellipse cx="170" cy="330" rx="190" ry="30" fill="#1E3A14" opacity=".38" filter="url(#soft45)"/><ellipse cx="560" cy="300" rx="120" ry="18" fill="#1E3A14" opacity=".32" filter="url(#soft45)"/>`;
  /* bordure du fond, devant la haie */
  for(let i=0;i<14;i++){const x=i*48+R()*20;if(x>380&&x<520)continue;s+=massP45(x,220,22+R()*12,14,['gf45','gp45','gy45','g45'][i%4],R,{n:4})}
  for(let i=0;i<10;i++){const x=R()*380;s+=spike45(x,232,26+R()*12,'#9C7FCC',R)}
  /* arbre multi-troncs, couronne dense */
  [[150,330,112,150,7],[160,330,196,140,6],[148,330,150,165,5],[140,330,86,178,4.4]].forEach(([x0,y0,x1,y1,w])=>{s+=`<path d="M${x0-w/2} ${y0} Q${(x0+x1)/2+(x1-x0)*.2} ${(y0+y1)/2} ${x1} ${y1} L${x1+w*.6} ${y1} Q${(x0+x1)/2+(x1-x0)*.2+w} ${(y0+y1)/2} ${x0+w/2} ${y0}Z" fill="url(#trunk45)"/>`});
  s+=massP45(150,104,140,76,'g45',R,{n:16})+massP45(60,150,70,48,'gf45',R,{n:8})+massP45(236,138,70,42,'gy45',R,{n:7})+massP45(170,70,80,34,'gf45',R,{n:8});
  /* bordure gauche dense */
  s+=hydr45(60,300,52,R)+massP45(150,312,46,30,'gp45',R,{n:6})+massP45(228,322,36,24,'gy45',R,{n:5});for(let i=0;i<7;i++)s+=spike45(170+i*12+R()*6,330,40+R()*14,'#8E5FC4',R);
  for(let i=0;i<6;i++){const x=100+R()*140,y=338+R()*12;s+=`<path d="M${x.toFixed(0)} ${(y+30).toFixed(0)}L${x.toFixed(0)} ${y.toFixed(0)}" stroke="#4E7A30" stroke-width="1.3"/>`+daisy45(x,y,9+R()*3,['#E07B39','#D9577E','#E9A23B'][i%3],R,(R()*30-15))}
  /* bordure droite dense */
  s+=massP45(574,246,86,54,'gd45',R,{n:11})+hydr45(486,280,44,R)+massP45(612,300,40,30,'gp45',R,{n:5});for(let i=0;i<9;i++)s+=allium45(505+i*13+R()*6,322,44+R()*16,R);
  for(let i=0;i<10;i++){const x=470+R()*160,y=330+R()*22;s+=`<path d="M${x.toFixed(0)} ${(y+40).toFixed(0)}L${x.toFixed(0)} ${y.toFixed(0)}" stroke="#4E7A30" stroke-width="1.3"/>`+daisy45(x,y,8+R()*4,['#E07B39','#E9A23B','#F6F3EA'][i%3],R,(R()*30-15))}
  /* premier plan : lavandes le long de l’allée, graminées, pot */
  s+=lavender45(214,392,40,R)+lavender45(420,396,40,R)+massP45(40,382,80,40,'gy45',R,{n:8})+grass45(130,400,110,40,R);
  s+=`<path d="M590 356 l9 42 h34 l9 -42Z" fill="url(#terra45)"/><rect x="587" y="352" width="58" height="8" rx="2" fill="#B8603A"/>`+massP45(616,334,32,24,'gd45',R,{n:6});
  return s+`<rect width="640" height="400" fill="url(#fadeB45)" opacity=".5"/>`}
function sceneFlowersP45(){const R=rng42(97);let s=pdefsP45()+`<rect width="640" height="400" fill="url(#sky45)"/>`;
  /* fond sombre flou (haie) qui fait ressortir les fleurs */
  s+=`<g filter="url(#blur45)">`+Array.from({length:9},(_,i)=>massP45(i*80,130+R()*30,70,70,['gd45','g45','gb45'][i%3],R,{n:6})).join('')+`</g>`;
  s+=`<rect y="230" width="640" height="170" fill="url(#lawnP45)"/>`;
  s+=`<g filter="url(#blur45)">`;for(let i=0;i<12;i++)s+=massP45(i*58,250+R()*20,40,30,['gf45','g45','gp45','gy45'][i%4],R,{n:5});s+=`</g>`;
  for(let i=0;i<14;i++)s+=allium45(20+i*46+R()*14,320,90+R()*50,R);
  s+=grass45(60,400,200,36,R)+grass45(320,400,180,30,R)+grass45(600,400,200,36,R);
  [[40,190],[150,175],[270,200],[500,185],[610,195]].forEach(([x,y])=>{s+=`<g filter="url(#folS)">${spike45(x,400,400-y,'#8E5FC4',R)}</g>`});
  for(let i=0;i<9;i++){const x=40+R()*560,y=320+R()*30;let u=`<path d="M${x} 400 L${x} ${y}" stroke="#5E8A3A" stroke-width="1.6"/>`;for(let k=0;k<22;k++){const a=R()*6.283,d=Math.sqrt(R())*16;u+=`<circle cx="${(x+Math.cos(a)*d).toFixed(1)}" cy="${(y+Math.sin(a)*d*.35).toFixed(1)}" r="2" fill="${i%2?'#F2D24A':'#F6F3EA'}"/>`}s+=u}
  [[110,240,30,'#E07B39',-8],[200,282,26,'#D9577E',6],[300,236,32,'#E9A23B',-4],[380,290,27,'#E07B39',10],[470,240,31,'#D9577E',-12],[560,286,26,'#E9A23B',4],[150,332,22,'#F6F3EA',0],[250,350,21,'#D9577E',4],[430,348,22,'#E07B39',-6],[520,340,23,'#F6F3EA',0]].forEach(([x,y,r,c,t])=>{s+=`<path d="M${x} ${y+4} Q${x+8} ${y+80} ${x-4} 400" stroke="#4E7A30" stroke-width="2.6" fill="none"/><path d="M${x+2} ${y+80} q20 -12 36 -5 q-18 12 -36 5Z" fill="#5C8A3A"/>`+daisy45(x,y,r,c,R,t)});
  s+=massP45(70,388,110,46,'gd45',R,{n:10})+massP45(330,396,90,34,'gf45',R,{n:8})+massP45(580,390,120,44,'g45',R,{n:10});
  s+=`<g transform="translate(440 150) rotate(-12)"><path d="M0 0 C-14 -18 -30 -8 -20 6 C-12 12 -4 6 0 0Z M0 0 C14 -18 30 -8 20 6 C12 12 4 6 0 0Z" fill="#F0A646"/><path d="M0 0 C-10 8 -16 18 -8 20 C-2 18 0 9 0 0Z M0 0 C10 8 16 18 8 20 C2 18 0 9 0 0Z" fill="#D9862A"/><ellipse rx="1.5" ry="9" fill="#2A2018"/></g>`;
  return s}
{const _sv45=shSvg41;shSvg41=function(k){if(k==='massif'||k==='fleurs')return `<svg viewBox="0 0 640 400" class="ill42" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><g class="sh41-l2">${k==='massif'?sceneGardenP45():sceneFlowersP45()}</g></svg>`;return _sv45(k)}}
try{sh41()}catch(e){}

/* --- 9. rendu « plan 2D » : couleurs désaturées, contours marqués, plantes du massif à l’échelle (plan de plantation réel) --- */
const COLM45={rose:'#C9909F',blanc:'#F2F0E8',rouge:'#B8695F',jaune:'#D8C27A',bleu:'#8FA3C4',violet:'#9A8DB8',orange:'#D39A6E',mauve:'#B79AB8',pourpre:'#8E6478',vert:'#A9B98A',creme:'#EDE4C8',saumon:'#D9A08C'};
function bedPlants45(){const L=S.lastLayout;if(!L||!L.geo||!L.geo.poly||!S.bed||!S.bed.ll)return null;const la0=S.bed.ll[0][0],ln0=S.bed.ll[0][1],kc=111320*Math.cos(la0*Math.PI/180);const ll=(x,y)=>[la0+y/111320,ln0+x/kc];const out=[];
  (L.pts||[]).forEach(p=>{const r=L.rows[p.i];if(!r)return;out.push({ll:ll(p.x,p.y),r:Math.max(.25,p.rad||.5),t:r.p.t,col:r.col,l:r.p.n})});
  (L.cells||[]).forEach(c=>{if(typeof c.sp!=='number')return;const r=L.rows[c.sp];if(!r)return;out.push({cell:1,sp:c.sp,ll:ll(c.x,c.y),r:(L.cs||.25)*.78,t:r.p.t,col:r.col,l:r.p.n})});return out}
const mix45=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
{const _m45=model44;model44=function(){const M=_m45.apply(this,arguments);try{const pl=bedPlants45();if(pl&&pl.length){const o0=[S.lat,S.lon],T=p=>[(p[1]-o0[1])*mPer(o0[0]),(p[0]-o0[0])*111320];const b=M.items.find(i=>i.t==='bed'&&i.nw);if(b){b.plants=pl.map(p=>({...p,c:T(p.ll)}))}}}catch(e){console.warn(e)}return M}}
/* palette désaturée */
pdefs45=(f=>function(){return f().replace(/<radialGradient id="(g[a-z]*45)"[\s\S]*?<\/radialGradient>/g,(m,k)=>{const C={g45:['#CBD5AE','#93A673','#4F6340'],gd45:['#9DAF8E','#5E7655','#2C3F2A'],gy45:['#DEDDB6','#B3B183','#6F7049'],gp45:['#BFAAB0','#836A75','#4A3842'],gb45:['#B5C4BC','#738A80','#3D5049'],gx45:['#DADDCF','#ACB49E','#6E7664'],gf45:['#D2DDB6','#9DB07E','#5A7045'],gr45:['#E6CBD1','#BC8695','#7D4E5C'],gw45:['#FBFAF5','#ECEBE2','#BFC2B2'],gl45:['#D2CCDF','#A096B8','#625A80']}[k];return C?`<radialGradient id="${k}" cx=".34" cy=".3" r=".82"><stop offset="0" stop-color="${C[0]}"/><stop offset=".56" stop-color="${C[1]}"/><stop offset="1" stop-color="${C[2]}"/></radialGradient>`:m}).replace('surfaceScale="4.2"','surfaceScale="3"').replace('k1="1.62" k2="0" k3="0" k4="-.04"','k1="1.42" k2="0" k3="0" k4="-.02"').replace(/slope="\.5"/g,'slope=".36"')})(pdefs45);
PAL44.flowers=['#C9909F','#9A8DB8','#D8C27A','#F2F0E8','#D39A6E'];
/* contours plus marqués : surcharge du rendu final */
{const _p45=plan45;plan45=function(M,opt){let s=_p45(M,opt);
  s=s.replace(/stroke="#22331A" stroke-width="([\d.]+)" opacity="\.5"/g,(m,w)=>`stroke="#2B2E25" stroke-width="${Math.max(.8,+w*1.15).toFixed(2)}" opacity=".95"`)
   .replace(/fill="none" stroke="#6E9A42" stroke-width="\.8"/g,'fill="none" stroke="#2B2E25" stroke-width="1.1"')
   .replace(/stroke="#4B3C2C" stroke-width="1"/g,'stroke="#2B2E25" stroke-width="1.4"')
   .replace(/stroke="#5B3A22" stroke-width="1.1"/g,'stroke="#2B2E25" stroke-width="1.4"').replace(/stroke="#7E7262" stroke-width="1"/g,'stroke="#2B2E25" stroke-width="1.3"').replace(/stroke="#8C8270" stroke-width="\.9"/g,'stroke="#2B2E25" stroke-width="1.2"')
   .replace(/stroke="#3B3F44" stroke-width="1.4"/g,'stroke="#1F2226" stroke-width="2"').replace(/stroke="#5E7F5A"/g,'stroke="#2B2E25"').replace(/stroke="#C79A6A"/g,'stroke="#6E5236"')
   .replace(/fill="#9CCB5E"/g,'fill="#C3D6A0"').replace(/fill="#C2D47C"/g,'fill="#CFD9A8"').replace(/fill="#8BBE5C"/g,'fill="#A9C089"').replace(/fill="#CFE2A8"/g,'fill="#E3EAD3"')
   .replace(/fill="#A68B6A"/g,'fill="#B8A88F"').replace(/fill="#8C6A4A"/g,'fill="#9C8468"');
  return s}}
sketch44=plan45;

/* --- 10. plan « dessiné à la main » : technique feutre et encre des avant-projets (formes organiques, aplats au feutre, couronnes festonnées) ---
   Tout est à l’échelle : arbres selon l’espèce, arbustes et vivaces selon le plan de plantation. */
const HP46={ink:'#2A2B25',lawn:'#D5EDAE',lawnD:'#A9D46E',meadow:'#E4EEB6',shrub:'#3E6E3C',shrubL:'#5E9A50',mid:'#9CCB6E',lime:'#CDE58A',crown:'#F7F6EC',crownSh:'#DCEBB8',deck:'#E8C496',deckL:'#B9895A',stone:'#9A918A',pave:'#E4DFD5',grav:'#F1ECE0',water:'#A6DAEC',waterD:'#6BB6D2',soil:'#C9A882',veg:'#86B85A',flowers:['#E39BB0','#F6F3EA','#B99BD6','#F0CB5A','#E89A6A']};
const QD46=()=>typeof QD47==='number'?QD47:1;
function chaikin46(P,it,closed){let Q=P;for(let k=0;k<(it||3);k++){const n=[];const L=Q.length;for(let i=0;i<(closed?L:L-1);i++){const a=Q[i],b=Q[(i+1)%L];n.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}if(!closed){n.unshift(Q[0]);n.push(Q[L-1])}Q=n}return Q}
/* trait à la main : petites ondulations, épaisseur qui varie un peu */
function hline46(P,closed,R,w,col,o){o=o||{};const pts=[];const L=P.length;for(let i=0;i<(closed?L:L-1);i++){const a=P[i],b=P[(i+1)%L],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1,n=Math.max(1,Math.round(len/18)),nx=-dy/len,ny=dx/len;
    let s0=0,e0=0;if(o.over){s0=-Math.min(5,len*.08);e0=Math.min(5,len*.08)}for(let k=0;k<=n;k++){const t=k/n,j=(k===0||k===n)?0:(R()-.5)*(o.j||1.1);pts.push([a[0]+dx*t+nx*j+(k===0?dx/len*s0:k===n?dx/len*e0:0),a[1]+dy*t+ny*j+(k===0?dy/len*s0:k===n?dy/len*e0:0)])}if(o.over)pts.push(null)}
  if(o.over){let d='';let first=true;pts.forEach(p=>{if(!p){first=true;return}d+=(first?'M':'L')+p[0].toFixed(1)+' '+p[1].toFixed(1)+' ';first=false});return `<path d="${d}" fill="none" stroke="${col||HP46.ink}" stroke-width="${w||1}" stroke-linecap="round" stroke-linejoin="round"/>`}
  let d='M'+pts[0][0].toFixed(1)+' '+pts[0][1].toFixed(1);for(let i=1;i<pts.length;i++){const p=pts[i-1],q=pts[i];d+=` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${((p[0]+q[0])/2).toFixed(1)} ${((p[1]+q[1])/2).toFixed(1)}`}if(closed)d+='Z';
  return `<path d="${d}" fill="none" stroke="${col||HP46.ink}" stroke-width="${w||1.2}" stroke-linecap="round" stroke-linejoin="round"/>`}
/* aplat au feutre : couleur, traînées, bord chargé */
function marker46(P,col,R,id,o){o=o||{};const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);const dark=o.dark||hexMix(col,-28);
  let st='';const ang=o.ang!=null?o.ang:-35,w=o.w||12,diag=Math.hypot(x1-x0,y1-y0);const cx=(x0+x1)/2,cy=(y0+y1)/2;for(let t=-diag/2;t<diag/2;t+=w*.78/Math.sqrt(QD46())){let s=-diag/2;while(s<diag/2){const L=diag*(.25+R()*.6),g=R()*20;st+=`<path d="M${(s).toFixed(0)} ${t.toFixed(1)}h${L.toFixed(0)}" stroke="${dark}" stroke-opacity="${(.08+R()*.1).toFixed(2)}" stroke-width="${(w*(.8+R()*.4)).toFixed(1)}" stroke-linecap="round"/>`;s+=L+g}}
  return `<clipPath id="${id}"><path d="${pathOf46(P)}"/></clipPath><path d="${pathOf46(P)}" fill="${col}"/><g clip-path="url(#${id})"><g transform="translate(${cx.toFixed(0)} ${cy.toFixed(0)}) rotate(${ang})">${st}</g><path d="${pathOf46(P)}" fill="none" stroke="${dark}" stroke-opacity="${o.edge!=null?o.edge:.55}" stroke-width="${o.ew||9}"/></g>`}
const pathOf46=P=>'M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z';
/* couronne festonnée faite de petites feuilles, encre */
function scal46(cx,cy,r,R,bump){const n=Math.max(12,Math.round(2*Math.PI*r/(bump||Math.max(5,r/5)))),pts=[];for(let i=0;i<n;i++){const a=i/n*6.283+R()*.08,rr=r*(.93+R()*.1);pts.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,a])}
  let d=`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n],am=(p[2]+(i===n-1?q[2]+6.283:q[2]))/2,ro=r*(1.06+R()*.06);d+=` Q${(cx+Math.cos(am)*ro).toFixed(1)} ${(cy+Math.sin(am)*ro).toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`}return d+'Z'}
function tree46(cx,cy,r,R,id,o){o=o||{};if(o.k==='con')return conifer46(cx,cy,r,R,id);if(o.k==='light'){o.fill='#FBFBF4';o.sh='#E4F0C6'}if(o.k==='fruit'){o.fill='#EEF5D2';o.sh='#C9E192'}if(o.k==='flower'){o.fill='#FBF4F4';o.sh='#EBD8DE'}const extra=o.k==='fruit'||o.k==='flower'?(()=>{let e='';for(let i=0;i<Math.min(40,Math.round(r/1.8));i++){const a=R()*6.283,dd=r*Math.sqrt(R())*.8;e+=`<circle cx="${(cx+Math.cos(a)*dd).toFixed(1)}" cy="${(cy+Math.sin(a)*dd).toFixed(1)}" r="${Math.max(1.4,r*.05).toFixed(1)}" fill="${o.k==='fruit'?['#D9653B','#E39A3B'][i%2]:['#E39BB0','#F6F3EA'][i%2]}" stroke="${HP46.ink}" stroke-width=".3"/>`}return e})():'';const __t=tree46b(cx,cy,r,R,id,o);return __t.replace(/(<path d="[^"]*" fill="none" stroke="#2A2B25" stroke-width="[\d.]+"(?: stroke-dasharray="6 3")?\/>)$/,extra+'$1')}
function tree46b(cx,cy,r,R,id,o){o=o||{};const d=scal46(cx,cy,r,R);let s=`<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${o.fill||HP46.crown}"/>`;
  s+=`<g clip-path="url(#${id})"><path d="${scal46(cx+r*.35,cy+r*.38,r*.92,R)}" fill="${o.sh||HP46.crownSh}" opacity=".85"/>`;for(let i=0;i<6;i++){const a=R()*6.283,dd=r*(.45+R()*.4);s+=`<path d="M${(cx+Math.cos(a)*dd-r*.2).toFixed(1)} ${(cy+Math.sin(a)*dd).toFixed(1)}h${(r*.4).toFixed(1)}" stroke="#9CC567" stroke-opacity=".35" stroke-width="${(r*.12).toFixed(1)}" stroke-linecap="round" transform="rotate(-35 ${cx.toFixed(1)} ${cy.toFixed(1)})"/>`}s+=`</g>`;
  /* petites feuilles intérieures, branches en étoile */
  for(let i=0;i<Math.min(70,Math.round(r*1.1*QD46()));i++){const a=R()*6.283,dd=r*(.35+R()*.6),x=cx+Math.cos(a)*dd,y=cy+Math.sin(a)*dd,rr=Math.max(1.3,r*(.04+R()*.04));s+=`<path d="M${(x-rr).toFixed(1)} ${y.toFixed(1)}q${rr.toFixed(1)} ${(-rr*1.3).toFixed(1)} ${(2*rr).toFixed(1)} 0" fill="none" stroke="${HP46.ink}" stroke-width=".45" opacity="${(.3+R()*.35).toFixed(2)}"/>`}
  for(let i=0;i<Math.min(60,Math.round(r*.9*QD46()));i++){const a=R()*6.283,dd=r*(.86+R()*.1),x=cx+Math.cos(a)*dd,y=cy+Math.sin(a)*dd,rr=Math.max(1.2,r*.05);s+=`<path d="M${(x-rr*Math.sin(a)).toFixed(1)} ${(y+rr*Math.cos(a)).toFixed(1)}q${(Math.cos(a)*rr*1.4).toFixed(1)} ${(Math.sin(a)*rr*1.4).toFixed(1)} ${(2*rr*Math.sin(a)).toFixed(1)} ${(-2*rr*Math.cos(a)).toFixed(1)}" fill="none" stroke="${HP46.ink}" stroke-width=".5" opacity=".6"/>`}
  const nb=o.k==='light'?9:5+Math.floor(R()*3),bw=Math.max(1,r*(o.k==='light'?.016:.028));for(let i=0;i<nb;i++){const a=i/nb*6.283+R()*.5,l=r*(.5+R()*.2),x=cx+Math.cos(a)*l,y=cy+Math.sin(a)*l,mx=cx+Math.cos(a+.08)*l*.5,my=cy+Math.sin(a+.08)*l*.5;
    s+=`<path d="M${cx.toFixed(1)} ${cy.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}" stroke="${HP46.ink}" stroke-width="${bw.toFixed(1)}" fill="none" stroke-linecap="round"/>`;for(const f of [.55,-.5])s+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a+f)*r*.15).toFixed(1)} ${(Math.sin(a+f)*r*.15).toFixed(1)}" stroke="${HP46.ink}" stroke-width="${(bw*.6).toFixed(1)}" stroke-linecap="round"/>`;
    const bx=cx+Math.cos(a)*l*.55,by=cy+Math.sin(a)*l*.55;s+=`<path d="M${bx.toFixed(1)} ${by.toFixed(1)}l${(Math.cos(a+.7)*r*.16).toFixed(1)} ${(Math.sin(a+.7)*r*.16).toFixed(1)}" stroke="${HP46.ink}" stroke-width="${(bw*.55).toFixed(1)}" stroke-linecap="round"/>`}
  return s+`<path d="${d}" fill="none" stroke="${HP46.ink}" stroke-width="${o.ex?.9:1.15}"${o.ex?' stroke-dasharray="6 3"':''}/>`}
function treeKind46(p){const l=(p&&p.l)||'';if(/Pinus|Abies|Picea|Taxus|Thuja|Cupressus|Juniperus|Cedrus|Sequoia|Chamaecyparis|Cryptomeria|Pseudotsuga|Ilex/.test(l))return'con';if(/Betula|Gleditsia|Robinia|Albizia|Sophora|Fraxinus|Ginkgo|Gymnocladus/.test(l))return'light';if(/Malus|Pyrus|Prunus (avium|domestica|cerasus)|Ficus|Juglans|Corylus|Mespilus|Cydonia/.test(l))return'fruit';if(/Prunus|Amelanchier|Cercis|Magnolia|Cornus|Sorbus|Crataegus|Koelreuteria|Catalpa|Paulownia|Laburnum/.test(l))return'flower';return'dec'}
function conifer46(cx,cy,r,R,id){const n=Math.max(14,Math.min(60,Math.round(r/2.2))),pts=[];for(let i=0;i<2*n;i++){const a=i/(2*n)*6.283,rr=(i%2?r*.7:r)*(.94+R()*.1);pts.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr])}const d='M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z';
  let s=`<path d="${d}" fill="#4F7F4A"/><path d="${d}" fill="#6E9F5E" transform="translate(${(-r*.12).toFixed(1)} ${(-r*.12).toFixed(1)}) scale(.82) translate(${(cx*.22+r*.15).toFixed(1)} ${(cy*.22+r*.15).toFixed(1)})" opacity=".8"/>`;for(let i=0;i<2*n;i+=2)s+=`<path d="M${cx.toFixed(1)} ${cy.toFixed(1)}L${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}" stroke="#1E3A1E" stroke-width=".55" opacity=".7"/>`;return s+`<path d="${d}" fill="none" stroke="${HP46.ink}" stroke-width=".9" stroke-linejoin="round"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="1.6" fill="${HP46.ink}"/>`}
function climber46(P,R,sc){let s=hline46(P,0,R,.8,HP46.ink);for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L;for(let d=Math.max(3,sc*.4);d<L;d+=Math.max(7,sc*(.9+R()*.6))){const side=R()<.5?1:-1,x=a[0]+(b[0]-a[0])*d/L+nx*side*sc*.25,y=a[1]+(b[1]-a[1])*d/L+ny*side*sc*.25;s+=clump46(x,y,sc*(.3+R()*.2),R,[HP46.lime,HP46.mid,'#6FA35A'][Math.floor(R()*3)]);if(R()<.4)s+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}c${(nx*sc*.4).toFixed(1)} ${(ny*sc*.4).toFixed(1)} ${(nx*sc*.5+3).toFixed(1)} ${(ny*sc*.5-3).toFixed(1)} ${(nx*sc*.35).toFixed(1)} ${(ny*sc*.6).toFixed(1)}" fill="none" stroke="${HP46.ink}" stroke-width=".5"/>`;if(R()<.35)s+=`<circle cx="${(x+(R()-.5)*sc*.3).toFixed(1)}" cy="${(y+(R()-.5)*sc*.3).toFixed(1)}" r="1.8" fill="${HP46.flowers[Math.floor(R()*5)]}"/>`}}return s}
function shrub46(cx,cy,r,R,col){const d=scal46(cx,cy,r,R,Math.max(2.5,r/3.2));const c=col||HP46.shrub;let m='';for(let i=0;i<Math.min(40,Math.round(r/1.6*QD46()));i++){const a=R()*6.283,dd=r*R()*.75,x=cx+Math.cos(a)*dd,y=cy+Math.sin(a)*dd,rr=Math.max(1.1,r*.1);m+=`<path d="M${(x-rr).toFixed(1)} ${y.toFixed(1)}q${rr.toFixed(1)} ${(-rr).toFixed(1)} ${(2*rr).toFixed(1)} 0" fill="none" stroke="#1E2A18" stroke-width=".45" opacity=".5"/>`}return `<path d="${d}" fill="${c}"/><path d="${scal46(cx-r*.22,cy-r*.25,r*.55,R,2.4)}" fill="${hexMix(c,45)}" opacity=".7"/>${m}<path d="${d}" fill="none" stroke="${HP46.ink}" stroke-width=".7"/>`}
function clump46(cx,cy,r,R,col){const d=scal46(cx,cy,r,R,Math.max(2,r/2.6));return `<path d="${d}" fill="${col}"/><path d="${d}" fill="none" stroke="${HP46.ink}" stroke-width=".55" opacity=".85"/>`}
function grass46(cx,cy,r,R){let s=`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(r*.75).toFixed(1)}" fill="#D7E39A" opacity=".8"/>`;const n=14;for(let i=0;i<n;i++){const a=i/n*6.283+R()*.2,l=r*(.7+R()*.35);s+=`<path d="M${cx.toFixed(1)} ${cy.toFixed(1)}q${(Math.cos(a+.3)*l*.5).toFixed(1)} ${(Math.sin(a+.3)*l*.5).toFixed(1)} ${(Math.cos(a)*l).toFixed(1)} ${(Math.sin(a)*l).toFixed(1)}" stroke="${HP46.ink}" stroke-width=".6" fill="none"/>`}return s}
function scrib46(P,n,R,inside,col){let s='';inside(P,n,0).forEach(q=>{const w=3+R()*4;s+=`<path d="M${(q[0]-w).toFixed(1)} ${q[1].toFixed(1)}q${(w/2).toFixed(1)} -${(w*.8).toFixed(1)} ${w.toFixed(1)} 0t${w.toFixed(1)} 0" fill="none" stroke="${col||HP46.ink}" stroke-width=".55" opacity=".6"/>`});return s}
function hand46(M,opt){opt=opt||{};const R=rng42(opt.seed||46);let id=0;const pre='h'+(++SKN44)+'_',nid=()=>pre+(id++);
  const all=[];if(M.parcel)all.push(...M.parcel);M.items.forEach(i=>{if(i.P)all.push(...i.P);if(i.c){all.push([i.c[0]-i.r,i.c[1]-i.r],[i.c[0]+i.r,i.c[1]+i.r])}});if(!all.length)return'';
  let th=0;if(opt.rot!==false&&M.parcel){let bl=0;for(let i=0;i<M.parcel.length;i++){const a=M.parcel[i],b=M.parcel[(i+1)%M.parcel.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l>bl){bl=l;th=Math.atan2(b[1]-a[1],b[0]-a[0])}}}
  const c=Math.cos(-th),s_=Math.sin(-th),rot=p=>[p[0]*c-p[1]*s_,p[0]*s_+p[1]*c];const RP=all.map(rot),xs=RP.map(p=>p[0]),ys=RP.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const lab_=opt.labels!==false,W=opt.W||1400,mT=lab_?130:30,mB=lab_?160:30,mX=lab_?110:30;const HX=opt.H||Math.round(W*1.5),sc=Math.min(320,(W-2*mX)/((x1-x0)||1),(HX-mT-mB)/((y1-y0)||1));const H=opt.H||Math.max(Math.round(W*.45),Math.round((y1-y0)*sc+mT+mB));
  const ox=(W-(x1-x0)*sc)/2,oy=mT+((H-mT-mB)-(y1-y0)*sc)/2,X=p=>{const q=rot(p);return[ox+(q[0]-x0)*sc,oy+(y1-q[1])*sc]},XP=P=>P.map(X);
  const inside=(P,n,pad)=>{const b=[Math.min(...P.map(p=>p[0])),Math.min(...P.map(p=>p[1])),Math.max(...P.map(p=>p[0])),Math.max(...P.map(p=>p[1]))],out=[];let g=0;while(out.length<n&&g<n*40){g++;const q=[b[0]+R()*(b[2]-b[0]),b[1]+R()*(b[3]-b[1])];if(pip44(q,P)&&(!pad||P.every((a,i)=>{const bq=P[(i+1)%P.length],vx=bq[0]-a[0],vy=bq[1]-a[1],L2=vx*vx+vy*vy||1,t=Math.max(0,Math.min(1,((q[0]-a[0])*vx+(q[1]-a[1])*vy)/L2));return Math.hypot(a[0]+vx*t-q[0],a[1]+vy*t-q[1])>pad})))out.push(q)}return out};
  const SOFT=new Set(['lawn','meadow','forest','bed','shrubbed','pond']);
  let g0='',g1='',g2='',g3='',labs=[];
  const order=['meadow','lawn','forest','grav','pave','deck','potager','pool','pond','bed','shrubbed','steps','obj','house','wall','fence','climber','hedge','tree'];
  M.items.slice().sort((a,b)=>order.indexOf(a.t)-order.indexOf(b.t)||(b.r||0)-(a.r||0)).forEach(it=>{let P=it.P?XP(it.P):null;if(P&&SOFT.has(it.t)&&P.length>2)P=chaikin46(P,3,true);
    if(it.t==='lawn'||it.t==='meadow'||it.t==='forest'){g0+=marker46(P,it.t==='lawn'?HP46.lawn:it.t==='meadow'?HP46.meadow:'#B9DA8A',R,nid(),{dark:HP46.lawnD,ew:16,edge:.55})+hline46(P,1,R,.9,HP46.ink);inside(P,Math.round(Math.min(160,Math.round(Math.abs(polyA44(P))/900)+4)*QD46()),10).forEach(q=>{g1+=`<path d="M${(q[0]-3).toFixed(1)} ${q[1].toFixed(1)}l1.5 -4l1.5 4l1.5 -3l1.5 3" fill="none" stroke="#6E9A42" stroke-width=".7" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>`});
      if(it.t==='meadow')inside(P,Math.round(Math.min(400,Math.round(Math.abs(polyA44(P))/120))*QD46()),0).forEach((q,i)=>{g1+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="1.6" fill="${HP46.flowers[i%5]}"/>`});
      if(it.t==='forest')inside(P,Math.min(40,Math.round(Math.abs(polyA44(P))/(sc*sc*7))+3),sc*1.2).forEach(q=>{g3+=tree46(q[0],q[1],sc*(1.2+R()*.8),R,nid())})}
    else if(it.t==='grav'||(it.t==='pave'&&it.open)){g1+=marker46(P,HP46.grav,R,nid(),{edge:.35,ew:6})+hline46(P,1,R,1.1,HP46.ink,{over:1});inside(P,Math.round(Math.min(500,Math.round(Math.abs(polyA44(P))/50))*QD46()),0).forEach(q=>{g1+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r=".8" fill="#9C927F"/>`})}
    else if(it.t==='pave'){g1+=marker46(P,HP46.pave,R,nid(),{edge:.4,ew:6});const b=[Math.min(...P.map(p=>p[0])),Math.min(...P.map(p=>p[1])),Math.max(...P.map(p=>p[0])),Math.max(...P.map(p=>p[1]))],k=nid();let jt='';const st=Math.max(8,sc*.6);for(let y=b[1]+st;y<b[3];y+=st)jt+=hline46([[b[0],y],[b[2],y]],0,R,.5,'#8F877A');g1+=`<clipPath id="${k}"><path d="${pathOf46(P)}"/></clipPath><g clip-path="url(#${k})">${jt}</g>`+hline46(P,1,R,1.2,HP46.ink,{over:1})}
    else if(it.t==='deck'){g1+=marker46(P,HP46.deck,R,nid(),{dark:'#B97F45',edge:.5,ew:8,ang:0});const b=[Math.min(...P.map(p=>p[0])),Math.min(...P.map(p=>p[1])),Math.max(...P.map(p=>p[0])),Math.max(...P.map(p=>p[1]))],k=nid();let bl='';const st=Math.max(4,sc*.15);for(let y=b[1]+st;y<b[3];y+=st)bl+=hline46([[b[0],y],[b[2],y]],0,R,.55,HP46.deckL,{j:.6});g1+=`<clipPath id="${k}"><path d="${pathOf46(P)}"/></clipPath><g clip-path="url(#${k})">${bl}</g>`+hline46(P,1,R,1.3,HP46.ink,{over:1})}
    else if(it.t==='potager'){g1+=marker46(P,HP46.soil,R,nid(),{edge:.35,ew:6});const b=[Math.min(...P.map(p=>p[0])),Math.min(...P.map(p=>p[1])),Math.max(...P.map(p=>p[0])),Math.max(...P.map(p=>p[1]))],k=nid();let v='';const st=Math.max(9,sc*.5);for(let y=b[1]+st/2,row=0;y<b[3];y+=st,row++){v+=hline46([[b[0]+3,y],[b[2]-3,y]],0,R,.5,'#8A6A4A');for(let x=b[0]+st/2;x<b[2];x+=st*(.7+R()*.3))v+=clump46(x+R()*2,y-1+R()*2,st*(.2+R()*.1),R,[HP46.veg,HP46.lime,'#A9CF7A'][row%3])}g2+=`<clipPath id="${k}"><path d="${pathOf46(P)}"/></clipPath><g clip-path="url(#${k})">${v}</g>`+hline46(P,1,R,1,'#6E5236',{over:1,j:.5})}
    else if(it.t==='pool'){g1+=marker46(P,HP46.water,R,nid(),{dark:HP46.waterD,ew:10,edge:.7})+hline46(P,1,R,Math.max(4,sc*.3),'#F4F0E6')+hline46(P,1,R,1.2,HP46.ink,{over:1})}
    else if(it.t==='pond'){g1+=marker46(P,HP46.water,R,nid(),{dark:HP46.waterD,ew:12,edge:.8})+hline46(P,1,R,1.2,HP46.ink);const cn=P.reduce((a,p)=>[a[0]+p[0]/P.length,a[1]+p[1]/P.length],[0,0]);g1+=`<path d="M${(cn[0]-sc).toFixed(1)} ${(cn[1]-sc*.4).toFixed(1)}q${(sc*.6).toFixed(1)} -${(sc*.25).toFixed(1)} ${(sc*1.2).toFixed(1)} 0" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".9"/>`;P.forEach((p,i)=>{if(i%7===0)g2+=grass46(p[0],p[1],sc*.4,R);else if(i%3===0){const rr=sc*(.12+R()*.08);g2+=`<ellipse cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" rx="${(rr*1.3).toFixed(1)}" ry="${rr.toFixed(1)}" fill="#D9D3C8" stroke="${HP46.ink}" stroke-width=".6"/>`}});for(let i=0;i<3;i++){const q=[cn[0]+(R()-.5)*sc*1.6,cn[1]+(R()-.5)*sc*1.2],rr=sc*.2;g2+=`<path d="M${q[0].toFixed(1)} ${q[1].toFixed(1)}m${rr.toFixed(1)} 0a${rr.toFixed(1)} ${rr.toFixed(1)} 0 1 1 -${(rr*.35).toFixed(1)} -${(rr*.9).toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}Z" fill="#A9D27A" stroke="${HP46.ink}" stroke-width=".5"/>`}}
    else if(it.t==='bed'||it.t==='shrubbed'){g1+=marker46(P,'#EEF3DC',R,nid(),{dark:'#CFE0A8',edge:.45,ew:8});const k=nid();let t='';
      if(it.plants&&it.plants.length){const base={vivace:HP46.mid,graminee:'#D7E39A',couvre:'#9FCB6E',bulbe:HP46.lime,fougere:'#5E9A55',aromatique:'#A9C49A'};const spc={};
        const PALB=[HP46.mid,HP46.lime,'#B2D68A','#8DBF66','#C6E29A','#A3CC78','#D6E9A6','#94C46C'];const cells=it.plants.filter(p=>p.cell);cells.forEach(p=>{const q=X(p.c);if(!spc[p.sp])spc[p.sp]=p.t==='graminee'?'#D7E39A':PALB[p.sp%PALB.length];t+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${(p.r*sc*1.05).toFixed(1)}" fill="${spc[p.sp]}"/>`});
        const seen=new Set();cells.slice().sort(()=>R()-.5).forEach(p=>{const q0=X(p.c),q=[q0[0]+(R()-.5)*sc*.4,q0[1]+(R()-.5)*sc*.4],k2=p.sp+'|'+Math.round(q0[0]/(sc*1.1))+'|'+Math.round(q0[1]/(sc*1.1));if(seen.has(k2))return;seen.add(k2);if(p.t==='graminee')t+=grass46(q[0],q[1],sc*(.32+R()*.12),R);else{const rr=sc*(.22+R()*.16);t+=`<path d="${scal46(q[0],q[1],rr,R,2.2)}" fill="${hexMix(spc[p.sp],R()<.5?14:-14)}" stroke="${HP46.ink}" stroke-width=".45" opacity=".9"/>`;if(p.col&&p.col!=='vert'&&R()<.8)for(let j=0;j<3;j++)t+=`<circle cx="${(q[0]+(R()-.5)*sc*.5).toFixed(1)}" cy="${(q[1]+(R()-.5)*sc*.5).toFixed(1)}" r="${Math.max(1.1,sc*.05).toFixed(1)}" fill="${COLM45[p.col]?mix45(COLM45[p.col],'#FFFFFF',-.2>0?0:0):HP46.flowers[0]}"/>`}});
        it.plants.filter(p=>!p.cell).sort((a,b)=>b.r-a.r).forEach((p,i)=>{const q=X(p.c),r=Math.max(3,p.r*sc);t+=p.t==='arbre'?tree46(q[0],q[1],r,R,nid()):shrub46(q[0],q[1],r,R,['#5E9A50','#2F5A33','#7A6478','#86B85A','#3E6E3C'][i%5])})}
      else{const Ar=Math.abs(polyA44(P))/(sc*sc);inside(P,Math.min(200,Math.round(Ar/.6)+4),sc*.15).forEach((q,i)=>{t+=clump46(q[0],q[1],sc*(.25+R()*.18),R,[HP46.mid,HP46.lime,'#9FCB6E'][i%3]);if(R()<.4)t+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="1.6" fill="${HP46.flowers[i%5]}"/>`});inside(P,Math.min(30,Math.round(Ar/4)),sc*.3).forEach(q=>{t+=grass46(q[0],q[1],sc*.4,R)});inside(P,Math.min(50,Math.round(Ar/(it.t==='bed'?3:1.4))+1),sc*.35).forEach((q,i)=>{t+=shrub46(q[0],q[1],sc*(.5+R()*.45),R,['#5E9A50','#2F5A33','#86B85A','#4F8247','#A3CC78'][i%5])})}
      g2+=`<clipPath id="${k}"><path d="${pathOf46(P)}"/></clipPath><g clip-path="url(#${k})">${t}</g>`+hline46(P,1,R,1.1,HP46.ink)}
    else if(it.t==='steps'){let acc=0;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),an=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;for(let d=acc;d<L;d+=Math.max(6,sc*.7)){const x=a[0]+(b[0]-a[0])*d/L,y=a[1]+(b[1]-a[1])*d/L,w=sc*(.8+R()*.3),h=sc*.36,an2=an+90+(R()*12-6),k=nid();
      const Q=[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(([u,v])=>{const ar=an2*Math.PI/180;return[x+u*Math.cos(ar)-v*Math.sin(ar),y+u*Math.sin(ar)+v*Math.cos(ar)]});g2+=marker46(Q,HP46.stone,R,k,{edge:.4,ew:4})+hline46(Q,1,R,.9,HP46.ink,{over:1,j:.5})}}}
    else if(it.t==='house'){const cn=P.reduce((a,p)=>[a[0]+p[0]/P.length,a[1]+p[1]/P.length],[0,0]),In=P.map(p=>[p[0]+(cn[0]-p[0])*.06,p[1]+(cn[1]-p[1])*.06]);g2+=`<path d="${pathOf46(P)}" fill="#FFFFFF"/>`+hline46(P,1,R,1.8,HP46.ink,{over:1,j:.4})+hline46(In,1,R,.5,'#8A8A80',{j:.3})}
    else if(it.t==='obj'){g2+=marker46(P,HP46.deck,R,nid(),{edge:.5,ew:4,ang:0})+hline46(P,1,R,.9,HP46.ink,{over:1,j:.4})}
    else if(it.t==='wall'){g2+=hline46(P,0,R,Math.max(4,sc*.3),'#B8B0A2')+hline46(P,0,R,1,HP46.ink)}
    else if(it.t==='fence'){g2+=hline46(P,0,R,1.1,HP46.ink);for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let d=0;d<=L;d+=Math.max(10,sc*2.5))g2+=`<circle cx="${(a[0]+(b[0]-a[0])*d/L).toFixed(1)}" cy="${(a[1]+(b[1]-a[1])*d/L).toFixed(1)}" r="2" fill="${HP46.ink}"/>`}}
    else if(it.t==='hedge'){const r=Math.max(4,sc*(it.w||1.2)/2);for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let d=0;d<=L;d+=r*1.15){const x=a[0]+(b[0]-a[0])*d/L,y=a[1]+(b[1]-a[1])*d/L;g3+=it.ex?`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r*(.95+R()*.12)).toFixed(1)}" fill="#FFFFFF" stroke="${HP46.ink}" stroke-width=".8"/>`:shrub46(x,y,r*(.95+R()*.1),R,['#6FA35A','#3E6E3C','#86B85A','#5E9A50'][Math.floor(R()*4)])}}}
    else if(it.t==='tree'){const q=X(it.c);g3+=tree46(q[0],q[1],it.r*sc,R,nid(),{ex:it.ex,k:it.k})}
    else if(it.t==='climber'){g3+=climber46(P,R,sc)}
    if(it.lab&&lab_){let q;if(it.c)q=X(it.c);else if(P){const cn=P.reduce((a,p)=>[a[0]+p[0]/P.length,a[1]+p[1]/P.length],[0,0]);const ln=['hedge','fence','wall','steps'].includes(it.t);if(ln){const i=Math.max(0,Math.floor((P.length-1)/2));const a=P[i],b=P[Math.min(P.length-1,i+1)];q=[(a[0]+b[0])/2,(a[1]+b[1])/2]}else q=it.open||!pip44(cn,P)?P[Math.floor(P.length/2)]:cn}if(q)labs.push({q,t:it.lab})}});
  if(M.parcel)g3+=hline46(XP(M.parcel),1,R,1.1,HP46.ink,{over:1,j:.6});
  /* annotations manuscrites et flèches courbes */
  let lab='';const seen=new Set();labs=labs.filter(l=>{const k=l.t.split(' · ')[0];if(seen.has(k))return false;seen.add(k);return true}).slice(0,16);
  const mid=(oy+(H-mB))/2,top=labs.filter(l=>l.q[1]<mid).sort((a,b)=>a.q[0]-b.q[0]),bot=labs.filter(l=>l.q[1]>=mid).sort((a,b)=>a.q[0]-b.q[0]);
  const place=(arr,yT,up)=>{let lastX=-1e9;const xmax=up?W-250:W-600;arr.forEach(l=>{let x=Math.max(30,Math.min(xmax,l.q[0]-50));if(x<lastX+150)x=lastX+150;lastX=x;const pr=l.t.split(' · ');const words=pr[0].toUpperCase().split(' '),lines=[];let cur='';words.forEach(w=>{if((cur+' '+w).trim().length>15){lines.push(cur.trim());cur=w}else cur+=' '+w});lines.push(cur.trim());if(pr[1])lines.push(pr[1]);
    const ty=up?yT-(lines.length-1)*17:yT;lines.forEach((t,j)=>{lab+=`<text x="${x}" y="${ty+j*17}" font-family="${HAND44}" font-size="${j===lines.length-1&&pr[1]?13:15}" fill="${HP46.ink}"${j===lines.length-1&&pr[1]?' font-style="italic"':''}>${esc(t)}</text>`});
    const ax=x+30,ay=up?yT+9:yT-17,ex=l.q[0],ey=l.q[1],mx=(ax+ex)/2+(ex>ax?-30:30),my=up?ay+(ey-ay)*.25:ay-(ay-ey)*.25;const ang=Math.atan2(ey-my,ex-mx);
    lab+=`<path d="M${ax} ${ay}Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${HP46.ink}" stroke-width=".9"/><path d="M${ex.toFixed(1)} ${ey.toFixed(1)}l${(-Math.cos(ang-.4)*9).toFixed(1)} ${(-Math.sin(ang-.4)*9).toFixed(1)}M${ex.toFixed(1)} ${ey.toFixed(1)}l${(-Math.cos(ang+.4)*9).toFixed(1)} ${(-Math.sin(ang+.4)*9).toFixed(1)}" stroke="${HP46.ink}" stroke-width=".9" stroke-linecap="round"/>`})};
  if(lab_){place(top,58,true);place(bot,H-mB+86,false)}
  let deco='';if(lab_){const nA=-th+Math.PI/2,nx=W-62,ny=62,rd=(-nA*180/Math.PI+90).toFixed(1);deco+=`<g transform="translate(${nx} ${ny}) rotate(${rd})"><path d="M0 -26 L7 10 L0 4 L-7 10Z" fill="${HP46.ink}"/><circle r="18" fill="none" stroke="${HP46.ink}" stroke-width=".8"/></g><text x="${nx}" y="${ny+40}" font-family="${HAND44}" font-size="15" text-anchor="middle" fill="${HP46.ink}">N</text>`;
    const m=[1,2,5,10,20][[1,2,5,10,20].findIndex(v=>v*sc>100)]||20;deco+=`<g transform="translate(${W-372} ${H-136})" font-family="${HAND44}" font-size="13" fill="${HP46.ink}">${hline46([[0,0],[m*sc,0]],0,R,1.4,HP46.ink)}${hline46([[0,-5],[0,5]],0,R,1.2)}${hline46([[m*sc,-5],[m*sc,5]],0,R,1.2)}<text x="${(m*sc/2).toFixed(1)}" y="-9" text-anchor="middle">${m} m</text></g>`;
    const cw=350,ch=96,cx0=W-cw-22,cy0=H-ch-18;deco+=`<g font-family="${HAND44}" fill="${HP46.ink}"><rect x="${cx0}" y="${cy0}" width="${cw}" height="${ch}" fill="#FFFFFF"/>${hline46([[cx0,cy0],[cx0+cw,cy0],[cx0+cw,cy0+ch],[cx0,cy0+ch]],1,R,1.2,HP46.ink,{over:1,j:.4})}${hline46([[cx0,cy0+32],[cx0+cw,cy0+32]],0,R,.8)}${hline46([[cx0,cy0+62],[cx0+cw,cy0+62]],0,R,.8)}
      <text x="${cx0+cw/2}" y="${cy0+22}" font-size="16" text-anchor="middle">ESQUISSE D’AMÉNAGEMENT</text><text x="${cx0+cw/2}" y="${cy0+52}" font-size="14" text-anchor="middle">${esc((M.title||'').toUpperCase().slice(0,32))}</text><text x="${cx0+cw/2}" y="${cy0+84}" font-size="13" text-anchor="middle">PLANTAÑ.IA · ${new Date().toLocaleDateString('fr-BE')}</text></g>`}
  return `<svg viewBox="0 0 ${W} ${H}" class="sk44" role="img" aria-label="Plan d’aménagement dessiné"${opt.slice?' preserveAspectRatio="xMidYMid slice"':''}><rect width="${W}" height="${H}" fill="#FFFFFF"/>${g0}${g1}${g2}${g3}${lab}${deco}</svg>`}
sketch44=hand46;
try{sh41()}catch(e){}

/* ================= v45 : coupe du massif (vue de face, feutre et encre, à l’échelle, au fil des saisons) ================= */
/* --- qualité de rendu adaptative : ULTRA / HIGH / MEDIUM / LOW selon l'appareil (réglable par localStorage plantania:quality) --- */
const QL47=(()=>{try{const o=localStorage.getItem('plantania:quality');if(['ultra','high','medium','low'].includes(o))return o}catch(e){}
  try{const c=navigator.connection||{},mem=navigator.deviceMemory||4,cores=navigator.hardwareConcurrency||4,small=Math.min(screen.width,screen.height)<520,dpr=window.devicePixelRatio||1;
    if(c.saveData||/(^|-)2g$/.test(c.effectiveType||'')||mem<=1)return'low';if(mem<=2||cores<=2||(small&&mem<=4))return'medium';if(mem>=8&&cores>=8&&dpr>=1.5&&!small)return'ultra';return'high'}catch(e){return'high'}})();
const QD47={ultra:1,high:1,medium:.7,low:.45}[QL47],QX47={ultra:3,high:2,medium:2,low:1.5}[QL47];try{document.documentElement.dataset.quality=QL47}catch(e){}
const MOIS47=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const FOL47=['#8DBF66','#6FA35A','#A3CC78','#5E9A50','#B2D68A','#7FAF5E','#97C46E','#699E55'];
let EL47M=0,EL47N=0;
const tr47=s=>{if(!s||typeof LANG==='undefined'||LANG==='fr'||typeof trSeg!=='function')return s;try{return trSeg(s,LANG)||s}catch(e){return s}};
/* contour festonné le long d'un arc d'ellipse (a de a0 à a1, y vers le haut) */
function scalEl47(cx,cy,rx,ry,R,a0,a1,bump){const L=Math.abs(a1-a0)*(rx+ry)/2,n=Math.max(5,Math.min(70,Math.round(L/(bump||Math.max(4,Math.min(12,Math.min(rx,ry)/2.2)))))),P=[];
  for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n+(i&&i<n?(R()-.5)*.5/n:0),f=.97+R()*.05;P.push([cx+Math.cos(a)*rx*f,cy-Math.sin(a)*ry*f])}
  let d=`M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;const sg=a1>a0?-1:1;for(let i=1;i<P.length;i++){const p=P[i-1],q=P[i],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,o=l*(.42+R()*.18)*sg;d+=` Q${(mx+dy/l*o).toFixed(1)} ${(my-dx/l*o).toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`}return d}
function twig47(x,y,l,a,dp,R,w){if(dp<=0||l<2)return'';const x2=x+Math.cos(a)*l,y2=y-Math.sin(a)*l;let s=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}Q${((x+x2)/2+(R()-.5)*l*.15).toFixed(1)} ${((y+y2)/2).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${HP46.ink}" stroke-width="${Math.max(.4,w).toFixed(2)}" fill="none" stroke-linecap="round"/>`;
  const k=2+(R()<.4?1:0);for(let i=0;i<k;i++)s+=twig47(x2,y2,l*(.55+R()*.2),a+(i-(k-1)/2)*(.5+R()*.3),dp-1,R,w*.62);return s}
function flowerCol47(c){return COLM45[c]||COLM45[(c||'').split(' ')[0]]||'#C9909F'}
function shape47(p){const n=(p.n||'')+' '+(p.l||'');if(/Ail d|Allium/i.test(n))return'ball';if(/Tulip/i.test(n))return'cup';if(/Échinac|Rudbeck|Aster|Marguer|Hélén|Coréops|Leucanth|Anthemis|Cosmos|Gaillard/i.test(n))return'daisy';
  if(/Sauge|Salvia|Véroni|Lavand|Népéta|Nepeta|Digital|Lupin|Agastach|Persicair|Veronicastr|Épiaire|Stachys|Liatris|Molène|Verbascum|Kniphof|Delphin|Pied-d|Linaire|Gaura|Perovsk/i.test(n))return'spike';if(/Achill|Sedum|Orpin|Eupator|Angéliq|Fenouil/i.test(n))return'plate';return'dome'}
/* état de la plante au mois m : facteur de croissance, fleurs, feuillage */
function state47(p,m){const t=p.t,pers=!!p.pers,f=p.f||[],fl=f.includes(m),win=[12,1,2].includes(m);let g=1,leaf=true,bare=false,straw=false,gone=false;
  if(t==='vivace'||t==='fougere'||t==='graminee'){if(!pers){const G={1:.12,2:.12,3:.3,4:.55,5:.85,6:1,7:1,8:1,9:1,10:.9,11:.5,12:.12};g=G[m];if(t==='graminee'&&(m>=10||m<=3)){g=Math.max(.8,g);straw=m>=11||m<=3}else if(win||m===3){leaf=m===3;if(!leaf)straw=true}}
    const fm=f.length?Math.max(...f):12;if(t==='vivace'&&f.length&&fm<=5&&(m>fm+1&&m<11)){gone=true}if(t==='vivace'&&f.length&&fm<=5&&m>=11)gone=true}
  if((t==='arbuste'||t==='arbre')&&!pers&&(win||m===3)){bare=true;leaf=false}
  const fo=(p.fo||['vert']).join(' '),aut=/automne/.test(fo)&&(m===10||m===11)&&!bare;return{g,fl,leaf,bare,straw,gone,aut}}
function folCol47(p,i,st){const fo=(p.fo||['vert']).join(' ');if(st.straw)return'#D9C79A';if(st.aut)return i%2?'#D8AE72':'#CC9466';if(/pourpre/.test(fo))return'#8E6478';if(/gris/.test(fo))return'#AFC3A8';if(/panache/.test(fo))return'#C9DDA0';return FOL47[i%FOL47.length]}
/* une plante vue de face, posée sur le sol (x, gy), largeur w et hauteur h en pixels */
function plant47(it,x,gy,w,h,R,m,fade,id){const p=it.p,st=state47(p,m);if(st.gone)return'';const ink=HP46.ink;let c=folCol47(p,it.i,st);if(fade)c=mix45(c.startsWith('#')?c:'#8DBF66','#FFFFFF',fade);
  const fc=flowerCol47(it.col||(p.c||[])[0]),port=p.p||'arrondi',t=p.t;let s='';const hh=Math.max(3,h*st.g),ww=Math.max(3,w*(st.g<.5?.7+st.g*.6:1));
  const flowersOn=(cx,cy,rx,ry,n,r)=>{let o='';for(let k=0;k<n;k++){const a=Math.PI*(.1+R()*.8),dd=Math.sqrt(R());o+=`<circle cx="${(cx+Math.cos(a)*rx*dd*.95).toFixed(1)}" cy="${(cy-Math.sin(a)*ry*dd*.95).toFixed(1)}" r="${r.toFixed(1)}" fill="${fc}" stroke="${ink}" stroke-width=".3"/>`}return o};
  if(t==='arbre'){const th=hh*.38,tw=Math.max(3,ww*.06);s+=`<path d="M${(x-tw/2).toFixed(1)} ${gy}C${(x-tw/2).toFixed(1)} ${(gy-th*.6).toFixed(1)} ${(x-tw*.3).toFixed(1)} ${(gy-th).toFixed(1)} ${x.toFixed(1)} ${(gy-th*1.1).toFixed(1)}C${(x+tw*.3).toFixed(1)} ${(gy-th).toFixed(1)} ${(x+tw/2).toFixed(1)} ${(gy-th*.6).toFixed(1)} ${(x+tw/2).toFixed(1)} ${gy}Z" fill="#B59A7A" stroke="${ink}" stroke-width=".8"/>`;
    if(st.bare)return s+twig47(x,gy-th,hh*.3,Math.PI/2,4,R,Math.max(1.2,tw*.5));
    const cy=gy-hh*.6,rx=ww/2,ry=hh*.42;if(port==='colonne'||/conif|If |Taxus|Pin |Pinus|Thuya|Sapin|Épicéa|Cyprès|Genévrier/i.test(p.n)){s+=`<path d="M${(x-rx*.7).toFixed(1)} ${(gy-th).toFixed(1)}Q${(x-rx*.5).toFixed(1)} ${(gy-hh*.7).toFixed(1)} ${x.toFixed(1)} ${(gy-hh).toFixed(1)}Q${(x+rx*.5).toFixed(1)} ${(gy-hh*.7).toFixed(1)} ${(x+rx*.7).toFixed(1)} ${(gy-th).toFixed(1)}Z" fill="#4F7F4A" stroke="${ink}" stroke-width=".9"/>`;return s}
    const d=scalEl47(x,cy,rx,ry,R,0,Math.PI*2,Math.max(6,Math.min(13,rx/5)))+'Z';s+=`<path d="${d}" fill="${c}"/><path d="${scalEl47(x-rx*.3,cy-ry*.3,Math.min(rx*.45,80),Math.min(ry*.4,80),R,0,Math.PI*2,6)}Z" fill="#FFFFFF" opacity=".15"/>`;
    for(let k=0;k<Math.min(40,Math.round(rx*.5*QD47));k++){const a=R()*6.283,dd=Math.sqrt(R())*.85,xx=x+Math.cos(a)*rx*dd,yy=cy-Math.sin(a)*ry*dd,r=2+R()*1.5;s+=`<path d="M${(xx-r).toFixed(1)} ${yy.toFixed(1)}q${r.toFixed(1)} ${(-r).toFixed(1)} ${(2*r).toFixed(1)} 0" fill="none" stroke="${ink}" stroke-width=".4" opacity=".45"/>`}
    if(st.fl)s+=flowersOn(x,cy+ry*.2,rx*.9,ry*.9,Math.round(rx/2.5),Math.max(1.5,rx*.04));return s+`<path d="${d}" fill="none" stroke="${ink}" stroke-width=".9"/>`}
  if(t==='arbuste'){if(st.bare){let o=`<path d="M${(x-ww*.3).toFixed(1)} ${gy}Q${x.toFixed(1)} ${(gy-hh*.15).toFixed(1)} ${(x+ww*.3).toFixed(1)} ${gy}" fill="#C9B79A" stroke="${ink}" stroke-width=".5" opacity=".6"/>`;for(let k=0;k<5;k++)o+=twig47(x+(k-2)*ww*.06,gy,hh*(.35+R()*.15),Math.PI/2+(k-2)*.28,3,R,1);return o}
    let rx=ww/2,ry=hh;if(port==='colonne'){rx=ww*.32}if(port==='erige'){rx=ww*.45}
    const d=`M${(x+rx*.85).toFixed(1)} ${gy}`+scalEl47(x,gy,rx,ry,R,.25,Math.PI-.25,Math.max(5,Math.min(11,rx/5))).replace(/^M[^Q]*/,`L${(x+Math.cos(.25)*rx).toFixed(1)} ${(gy-Math.sin(.25)*ry).toFixed(1)}`)+`L${(x-rx*.85).toFixed(1)} ${gy}Z`;
    s+=`<path d="${d}" fill="${c}"/><path d="${scalEl47(x-rx*.28,gy-ry*.55,Math.min(rx*.42,60),Math.min(ry*.32,60),R,0,Math.PI*2,5)}Z" fill="#FFFFFF" opacity=".14"/>`;
    for(let k=0;k<Math.min(24,Math.round(rx*.4*QD47));k++){const a=Math.PI*(.15+R()*.7),dd=Math.sqrt(R())*.85,xx=x+Math.cos(a)*rx*dd,yy=gy-Math.sin(a)*ry*dd,r=1.6+R()*1.2;s+=`<path d="M${(xx-r).toFixed(1)} ${yy.toFixed(1)}q${r.toFixed(1)} ${(-r).toFixed(1)} ${(2*r).toFixed(1)} 0" fill="none" stroke="${ink}" stroke-width=".4" opacity=".45"/>`}
    if(st.fl)s+=flowersOn(x,gy,rx*.9,ry*.92,Math.max(4,Math.round(rx/2.2)),Math.max(1.6,Math.min(4,rx*.07)));return s+`<path d="${d}" fill="none" stroke="${ink}" stroke-width=".8" stroke-linejoin="round"/>`}
  if(t==='graminee'||port==='fontaine'){const n=Math.max(9,Math.min(26,Math.round(ww/3)));let o='';const col=st.straw?'#B9A06E':hexMix(c,-30);for(let k=0;k<n;k++){const a=Math.PI*(.12+.76*k/(n-1))+(R()-.5)*.08,l=hh*(.8+R()*.25),ex=x+Math.cos(a)*ww*.55,ey=gy-Math.sin(a)*l;o+=`<path d="M${(x+(R()-.5)*ww*.12).toFixed(1)} ${gy}Q${(x+Math.cos(a)*ww*.15).toFixed(1)} ${(gy-l*.9).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.1" stroke-linecap="round"/>`;
      if((st.fl||st.straw||m>=8)&&k%2===0){o+=`<path d="M${ex.toFixed(1)} ${ey.toFixed(1)}q${(Math.cos(a)*5).toFixed(1)} -6 ${(Math.cos(a)*3).toFixed(1)} -12" stroke="${st.straw?'#CDB688':hexMix(fc,10)}" stroke-width="3.2" stroke-linecap="round" fill="none" opacity=".85"/>`}}
    return `<path d="M${(x-ww*.2).toFixed(1)} ${gy}Q${x.toFixed(1)} ${(gy-hh*.35).toFixed(1)} ${(x+ww*.2).toFixed(1)} ${gy}Z" fill="${st.straw?'#E3D3A8':c}" opacity=".8"/>`+o}
  if(t==='fougere'){let o='';const n=7;for(let k=0;k<n;k++){const a=Math.PI*(.18+.64*k/(n-1)),ex=x+Math.cos(a)*ww*.55,ey=gy-Math.sin(a)*hh*(.75+R()*.25),mx=x+Math.cos(a)*ww*.12,my=gy-hh*1.05;o+=`<path d="M${x.toFixed(1)} ${gy}Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${st.straw?'#A88A5E':hexMix(c,-25)}" stroke-width="1.6" stroke-linecap="round"/>`;
      for(let j=1;j<6;j++){const tt=j/6,px=(1-tt)*(1-tt)*x+2*(1-tt)*tt*mx+tt*tt*ex,py=(1-tt)*(1-tt)*gy+2*(1-tt)*tt*my+tt*tt*ey,l=(1-tt)*ww*.12+3;o+=`<path d="M${px.toFixed(1)} ${py.toFixed(1)}l${(-l*.7).toFixed(1)} ${(l*.5).toFixed(1)}M${px.toFixed(1)} ${py.toFixed(1)}l${(l*.7).toFixed(1)} ${(l*.5).toFixed(1)}" stroke="${st.straw?'#B9A06E':c}" stroke-width="2.2" stroke-linecap="round"/>`}}return o}
  /* vivaces */
  if(port==='couvre'||port==='etale'){const rx=ww*.6,ry=Math.max(3,hh*(port==='couvre'?1:.9));const d=`M${(x+rx).toFixed(1)} ${gy}`+scalEl47(x,gy,rx,ry,R,.05,Math.PI-.05,Math.max(3,rx/4)).replace(/^M[^Q]*/,`L${(x+rx*.99).toFixed(1)} ${(gy-ry*.05).toFixed(1)}`)+'Z';s+=`<path d="${d}" fill="${st.straw?'#D9C79A':c}" stroke="${ink}" stroke-width=".6"/>`;if(st.fl)s+=flowersOn(x,gy,rx*.9,ry,Math.max(3,Math.round(rx/2.5)),Math.max(1.4,Math.min(3,rx*.07)));return s}
  const sh=shape47(p);const bh=sh==='dome'||port==='touffe'||port==='arrondi'?hh*.85:hh*.5,rx=ww*.5;
  if(!st.leaf&&st.straw)return `<path d="M${(x-rx*.5).toFixed(1)} ${gy}Q${x.toFixed(1)} ${(gy-Math.max(3,hh*.6)).toFixed(1)} ${(x+rx*.5).toFixed(1)} ${gy}" fill="#D9C79A" stroke="${ink}" stroke-width=".5" opacity=".8"/>`;
  if(sh==='dome'||port==='touffe'||port==='arrondi'){const d=`M${(x+rx).toFixed(1)} ${gy}`+scalEl47(x,gy,rx,bh,R,.1,Math.PI-.1,Math.max(3,rx/3)).replace(/^M[^Q]*/,`L${(x+rx*.98).toFixed(1)} ${(gy-bh*.1).toFixed(1)}`)+'Z';s+=`<path d="${d}" fill="${c}" stroke="${ink}" stroke-width=".6"/>`;if(st.fl)s+=flowersOn(x,gy,rx*.95,bh,Math.max(4,Math.round(rx/2)),Math.max(1.5,Math.min(3.2,rx*.08)));if(sh==='dome')return s}
  else{const d=`M${(x+rx*.8).toFixed(1)} ${gy}`+scalEl47(x,gy,rx*.8,bh,R,.15,Math.PI-.15,Math.max(3,rx/3)).replace(/^M[^Q]*/,`L${(x+rx*.78).toFixed(1)} ${(gy-bh*.15).toFixed(1)}`)+'Z';s+=`<path d="${d}" fill="${c}" stroke="${ink}" stroke-width=".6"/>`}
  /* tiges et fleurs au-dessus du feuillage */
  const ns=sh==='spike'?Math.max(3,Math.round(ww/7)):Math.max(2,Math.round(ww/9));for(let k=0;k<Math.min(ns,14);k++){const sx=x+(R()-.5)*ww*.7,tx=sx+(R()-.5)*ww*.15,ty=gy-hh*(.82+R()*.18);s+=`<path d="M${sx.toFixed(1)} ${(gy-bh*.5).toFixed(1)}Q${((sx+tx)/2).toFixed(1)} ${((gy+ty)/2).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}" stroke="${hexMix(c,-35)}" stroke-width=".9" fill="none"/>`;
    if(!st.fl)continue;const r=Math.max(2,Math.min(6,ww*.06));if(sh==='spike')s+=`<path d="M${tx.toFixed(1)} ${(ty+r*2.6).toFixed(1)}Q${(tx-r).toFixed(1)} ${(ty+r).toFixed(1)} ${tx.toFixed(1)} ${(ty-r*1.6).toFixed(1)}Q${(tx+r).toFixed(1)} ${(ty+r).toFixed(1)} ${tx.toFixed(1)} ${(ty+r*2.6).toFixed(1)}Z" fill="${fc}" stroke="${ink}" stroke-width=".45"/>`;
    else if(sh==='ball')s+=`<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${(r*1.4).toFixed(1)}" fill="${fc}" stroke="${ink}" stroke-width=".45"/>`;else if(sh==='cup')s+=`<path d="M${(tx-r).toFixed(1)} ${(ty-r).toFixed(1)}Q${tx.toFixed(1)} ${(ty+r*1.6).toFixed(1)} ${(tx+r).toFixed(1)} ${(ty-r).toFixed(1)}L${(tx+r*.4).toFixed(1)} ${(ty-r*.3).toFixed(1)}L${tx.toFixed(1)} ${(ty-r*1.2).toFixed(1)}L${(tx-r*.4).toFixed(1)} ${(ty-r*.3).toFixed(1)}Z" fill="${fc}" stroke="${ink}" stroke-width=".45"/>`;
    else if(sh==='plate')s+=`<ellipse cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" rx="${(r*1.6).toFixed(1)}" ry="${(r*.7).toFixed(1)}" fill="${fc}" stroke="${ink}" stroke-width=".45"/>`;else s+=`<g>${[0,1,2,3,4,5,6,7].map(j=>{const a=j/8*6.283;return`<path d="M${tx.toFixed(1)} ${ty.toFixed(1)}l${(Math.cos(a)*r*1.5).toFixed(1)} ${(Math.sin(a)*r*.7).toFixed(1)}" stroke="${fc}" stroke-width="${(r*.55).toFixed(1)}" stroke-linecap="round"/>`}).join('')}<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${(r*.5).toFixed(1)}" fill="#6B4A2E"/></g>`}
  return s}
/* données : plantes du plan de plantation réel, projetées sur l'axe long du massif */
function elevData47(L0){const L=L0||S.lastLayout;if(!L||!L.rows||!L.rows.length||!S.bed)return null;const it=[];
  (L.pts||[]).forEach(p=>{const r=L.rows[p.i];if(r&&r.p&&isFinite(p.x)&&isFinite(p.y))it.push({x:p.x,y:p.y,wm:Math.max(.3,(p.rad||.4)*2),p:r.p,col:r.col,i:p.i})});
  const seen=new Set();(L.cells||[]).forEach(c=>{if(typeof c.sp!=='number'||!isFinite(c.x)||!isFinite(c.y))return;const r=L.rows[c.sp];if(!r||!r.p)return;const g=Math.max(.3,Math.min(.7,(r.p.d||.4)*.7)),k=c.sp+'|'+Math.round(c.x/g)+'|'+Math.round(c.y/g);if(seen.has(k))return;seen.add(k);it.push({x:c.x,y:c.y,wm:Math.max(.25,Math.min(.9,(r.p.d||.4)*.85)),p:r.p,col:r.col,i:c.sp,cell:1})});
  if(it.length<1)return null;const mx=it.reduce((a,b)=>a+b.x,0)/it.length,my=it.reduce((a,b)=>a+b.y,0)/it.length;let sxx=0,syy=0,sxy=0;it.forEach(o=>{const dx=o.x-mx,dy=o.y-my;sxx+=dx*dx;syy+=dy*dy;sxy+=dx*dy});
  const ang=.5*Math.atan2(2*sxy,sxx-syy),u=[Math.cos(ang),Math.sin(ang)],v=[-u[1],u[0]];it.forEach(o=>{o.s=(o.x-mx)*u[0]+(o.y-my)*u[1];o.t=(o.x-mx)*v[0]+(o.y-my)*v[1]});
  const hm=it.reduce((a,b)=>a+(b.p.h||.5),0)/it.length;let cth=0;it.forEach(o=>cth+=(o.t)*((o.p.h||.5)-hm));if(cth<0)it.forEach(o=>{o.t=-o.t});
  const t0=Math.min(...it.map(o=>o.t)),t1=Math.max(...it.map(o=>o.t));it.forEach(o=>{o.dp=(o.t-t0)/((t1-t0)||1)});
  /* limite de sécurité : 900 plantes au plus */
  let out=it;if(out.length>900){out=out.slice().sort(()=>Math.random()-.5).slice(0,900)}
  return{it:out,rows:L.rows,len:Math.max(...it.map(o=>o.s+o.wm/2))-Math.min(...it.map(o=>o.s-o.wm/2)),s0:Math.min(...it.map(o=>o.s-o.wm/2))}}
function bestMonth47(D){let best=6,bn=-1;for(let m=4;m<=9;m++){const n=new Set(D.it.filter(o=>(o.p.f||[]).includes(m)).map(o=>o.i)).size;if(n>bn){bn=n;best=m}}return best}
function elev47(opt){opt=opt||{};const D=elevData47(opt.L);if(!D)return'';const R=rng42(opt.seed||47),m=opt.m||bestMonth47(D),W=opt.W||1400,lab_=opt.labels!==false,ink=HP46.ink;
  const maxh=Math.max(1.9,...D.it.map(o=>o.p.h||.5)),nr=Math.max(1,Math.min(3,Math.ceil(D.len/8.5))),seg=D.len/nr,mX=lab_?120:40,soil=40,band=lab_?120:24;
  const sc=Math.min(170,(W-2*mX-90)/(seg||1)),rowH=band+maxh*sc*1.05+soil+34,H=Math.round(nr*rowH+(lab_?(opt.cart===false?70:140):20));
  let s='',deco='';const cont=nr>1,LBL=new Set();
  for(let r=0;r<nr;r++){const a=D.s0+r*seg,b=a+seg,gy=Math.round(band+maxh*sc*1.05+r*rowH),x0=(W-seg*sc)/2-a*sc+(lab_?15:0),X=v=>x0+v*sc,bx0=X(a),bx1=X(b);
    /* plantes de cette bande (avec un léger débord pour ne pas couper les touffes) */
    const its=D.it.filter(o=>nr===1||(r===0?o.s<b:r===nr-1?o.s>=a:o.s>=a&&o.s<b));
    s+=`<path d="M${(bx0-8).toFixed(1)} ${gy}L${(bx1+8).toFixed(1)} ${gy}L${(bx1+2).toFixed(1)} ${gy+soil}L${(bx0-2).toFixed(1)} ${gy+soil}Z" fill="#E4D3BC"/>`;
    for(let k=0;k<Math.min(300,Math.round((bx1-bx0)/3*QD47));k++){const xx=bx0+R()*(bx1-bx0),yy=gy+3+R()*(soil-6);s+=`<circle cx="${xx.toFixed(1)}" cy="${yy.toFixed(1)}" r="${(.6+R()*1.2).toFixed(1)}" fill="${R()<.5?'#A88B66':'#8C6F4E'}" opacity=".55"/>`}
    s+=`<path d="M${bx0.toFixed(1)} ${gy+1}L${bx1.toFixed(1)} ${gy+1}L${bx1.toFixed(1)} ${gy+7}L${bx0.toFixed(1)} ${gy+7}Z" fill="#9C7A55" opacity=".5"/>`;
    const lawnL=r===0||!cont,lawnR=r===nr-1||!cont;[[lawnL,40,bx0-8],[lawnR,bx1+8,W-40]].forEach(([on,u,v])=>{if(!on||v-u<10)return;s+=`<path d="M${u} ${gy}L${v} ${gy}L${v} ${gy+8}L${u} ${gy+8}Z" fill="${HP46.lawn}"/>`;for(let xx=u+4;xx<v-4;xx+=7+R()*4)s+=`<path d="M${xx.toFixed(1)} ${gy}l1.5 -6l1.5 6" fill="none" stroke="#6E9A42" stroke-width=".7"/>`});
    const P=its.slice().sort((p,q)=>q.dp-p.dp||(q.p.h||0)-(p.p.h||0));const top={};let pl='';
    P.forEach(o=>{const hp=(o.p.h||.5)*sc,wp=Math.max(6,o.wm*sc),x=X(o.s),fade=o.dp>.66?.26:o.dp>.33?.1:0;pl+=plant47(o,x,gy,wp,hp,R,m,fade);const st=state47(o.p,m);if(!st.gone&&x>bx0-20&&x<bx1+20){const ty=gy-hp*st.g;const c=top[o.i];if(!c||o.dp<c.dp-.15||(Math.abs(o.dp-c.dp)<=.15&&ty<c.y))top[o.i]={x,y:ty,n:o.p.n,dp:o.dp}}});
    s+=`<g clip-path="url(#elc${r}_${EL47N})">${pl}</g><clipPath id="elc${r}_${EL47N}"><rect x="0" y="${gy-band-maxh*sc*1.05+30}" width="${W}" height="${band+maxh*sc*1.05-30+1}"/></clipPath>`;
    s+=hline46([[lawnL?30:bx0-12,gy],[lawnR?W-30:bx1+12,gy]],0,R,1.3,ink,{over:1})+hline46([[bx0-2,gy+soil],[bx1+2,gy+soil]],0,R,.8,ink);
    if(cont){if(r<nr-1)deco+=`<text x="${(bx1).toFixed(1)}" y="${gy+soil+20}" text-anchor="end" font-family="${HAND44}" font-size="13" fill="${ink}">${tr47('suite')} ↓</text>`;if(r>0)deco+=`<text x="${(bx0).toFixed(1)}" y="${gy+soil+20}" font-family="${HAND44}" font-size="13" fill="${ink}">↳ ${tr47('suite')}</text>`}
    if(!lab_)continue;
    /* règle des hauteurs */
    const rx=Math.max(30,bx0-(lawnL?58:46));deco+=hline46([[rx,gy],[rx,gy-maxh*sc]],0,R,1,ink);for(let hm=.5;hm<=maxh+.01;hm+=.5){const yy=gy-hm*sc;deco+=hline46([[rx-5,yy],[rx+5,yy]],0,R,.9,ink);if(Math.abs(hm-Math.round(hm))<.01||sc>60)deco+=`<text x="${rx-9}" y="${(yy+4).toFixed(1)}" font-family="${HAND44}" font-size="12" text-anchor="end" fill="${ink}">${String(hm).replace('.',',')} m</text>`}
    /* personne de 1,70 m pour l'échelle */
    if(r===0){const px=Math.min(W-50,bx1+Math.max(42,sc*.6)),ph=1.7*sc,hd=ph*.065;deco+=`<g fill="none" stroke="${ink}" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><circle cx="${px.toFixed(1)}" cy="${(gy-ph+hd).toFixed(1)}" r="${hd.toFixed(1)}" fill="#FFFFFF"/><path d="M${(px-ph*.09).toFixed(1)} ${(gy-ph*.8).toFixed(1)}Q${px.toFixed(1)} ${(gy-ph*.86).toFixed(1)} ${(px+ph*.09).toFixed(1)} ${(gy-ph*.8).toFixed(1)}L${(px+ph*.08).toFixed(1)} ${(gy-ph*.46).toFixed(1)}L${(px-ph*.08).toFixed(1)} ${(gy-ph*.46).toFixed(1)}Z" fill="#FFFFFF"/><path d="M${(px-ph*.05).toFixed(1)} ${(gy-ph*.46).toFixed(1)}L${(px-ph*.06).toFixed(1)} ${gy}M${(px+ph*.05).toFixed(1)} ${(gy-ph*.46).toFixed(1)}L${(px+ph*.06).toFixed(1)} ${gy}M${(px-ph*.09).toFixed(1)} ${(gy-ph*.78).toFixed(1)}L${(px-ph*.12).toFixed(1)} ${(gy-ph*.5).toFixed(1)}M${(px+ph*.09).toFixed(1)} ${(gy-ph*.78).toFixed(1)}L${(px+ph*.12).toFixed(1)} ${(gy-ph*.5).toFixed(1)}"/></g><text x="${px.toFixed(1)}" y="${gy+22}" font-family="${HAND44}" font-size="12" text-anchor="middle" fill="${ink}">1,70 m</text>`}
    /* étiquettes manuscrites sur deux niveaux */
    const L=Object.values(top).filter(l=>!LBL.has(l.n)).sort((p,q)=>p.x-q.x),last=[-1e9,-1e9],yT=gy-maxh*sc*1.05-band+46;let lv=0;L.forEach(l=>{let x=Math.max(30,Math.min(W-240,l.x-50));let k=-1;for(const t of [lv,1-lv])if(x>=last[t]+165){k=t;break}if(k<0)return;last[k]=x;lv=1-k;LBL.add(l.n);
      const mt=l.n.match(/^(.*?)\s('.+')$/),nm=tr47(mt?mt[1]:l.n).toUpperCase(),cv=mt?mt[2]:'';const words=nm.split(' '),lines=[];let cur='';words.forEach(w=>{if((cur+' '+w).trim().length>16){lines.push(cur.trim());cur=w}else cur+=' '+w});lines.push(cur.trim());if(cv)lines.push(cv.length>20?cv.slice(0,19)+'…\'':cv);
      const ty=k?yT+18:yT-(lines.length-1)*15,yb=k?ty+(lines.length-1)*15:yT;lines.forEach((t,j)=>{deco+=`<text x="${x}" y="${ty+j*15}" font-family="${HAND44}" font-size="${cv&&j===lines.length-1?12:13.5}" fill="${ink}"${cv&&j===lines.length-1?' font-style="italic"':''}>${esc(t)}</text>`});
      const ax=x+28,ay=yb+8,ex=l.x,ey=l.y-3,mx2=(ax+ex)/2+(ex>ax?-22:22),my2=ay+(ey-ay)*.3,an=Math.atan2(ey-my2,ex-mx2);
      deco+=`<path d="M${ax} ${ay}Q${mx2.toFixed(1)} ${my2.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${ink}" stroke-width=".8"/><path d="M${ex.toFixed(1)} ${ey.toFixed(1)}l${(-Math.cos(an-.4)*8).toFixed(1)} ${(-Math.sin(an-.4)*8).toFixed(1)}M${ex.toFixed(1)} ${ey.toFixed(1)}l${(-Math.cos(an+.4)*8).toFixed(1)} ${(-Math.sin(an+.4)*8).toFixed(1)}" stroke="${ink}" stroke-width=".8" stroke-linecap="round"/>`})}
  if(lab_){const gyl=Math.round(band+maxh*sc*1.05+(nr-1)*rowH),bx=(W-seg*sc)/2+15,mm=[1,2,5][[1,2,5].findIndex(v=>v*sc>90)]||5;deco+=`<g transform="translate(${bx.toFixed(1)} ${gyl+soil+44})" font-family="${HAND44}" font-size="13" fill="${ink}">${hline46([[0,0],[mm*sc,0]],0,R,1.3,ink)}${hline46([[0,-5],[0,5]],0,R,1.1)}${hline46([[mm*sc,-5],[mm*sc,5]],0,R,1.1)}<text x="${(mm*sc/2).toFixed(1)}" y="-8" text-anchor="middle">${mm} m</text></g>`;
    if(opt.cart!==false){const cw=330,ch=92,cx0=W-cw-20,cy0=H-ch-14,nm=((PRJ&&PRJ.name)||'').toUpperCase();deco+=`<g font-family="${HAND44}" fill="${ink}"><rect x="${cx0}" y="${cy0}" width="${cw}" height="${ch}" fill="#FFFFFF"/>${hline46([[cx0,cy0],[cx0+cw,cy0],[cx0+cw,cy0+ch],[cx0,cy0+ch]],1,R,1.1,ink,{over:1,j:.4})}${hline46([[cx0,cy0+30],[cx0+cw,cy0+30]],0,R,.8)}${hline46([[cx0,cy0+60],[cx0+cw,cy0+60]],0,R,.8)}
      <text x="${cx0+cw/2}" y="${cy0+21}" font-size="15" text-anchor="middle">${esc(tr47('Coupe du massif · vue de face').toUpperCase())}</text><text x="${cx0+cw/2}" y="${cy0+50}" font-size="13" text-anchor="middle">${esc(nm.length>34?nm.slice(0,33)+'…':nm)}</text><text x="${cx0+cw/2}" y="${cy0+81}" font-size="12" text-anchor="middle">${esc(((typeof LANG!=='undefined'&&LANG!=='fr'?'In ':'En ')+tr47(MOIS47[m-1])).toUpperCase())} · PLANTAÑ.IA · ${new Date().toLocaleDateString('fr-BE')}</text></g>`}}
  EL47N++;return `<svg viewBox="0 0 ${W} ${H}" class="sk44 el47" role="img" aria-label="Coupe du massif en ${MOIS47[m-1]}"><rect width="${W}" height="${H}" fill="#FFFFFF"/>${s}${deco}</svg>`}
/* carte dans « Mes résultats » */
const EL47S=[[4,'Printemps'],[6,'Début d’été'],[8,'Été'],[10,'Automne'],[1,'Hiver']];
function el47Card(){let el=$('#el47w');const host=$('#sk44w')||$('#recap40w');if(!el){if(!host)return;host.insertAdjacentHTML('afterend','<div class="in sk44w" id="el47w"></div>');el=$('#el47w')}
  const D=(projStarted()&&(WZ.on?WZ.step===4:true))?elevData47():null;el.hidden=!D;if(!D)return;const m=EL47M||bestMonth47(D);let svg='';try{svg=elev47({m,seed:11})}catch(e){console.warn(e)}if(!svg){el.hidden=true;return}
  const chips=EL47S.map(([mm,l])=>`<button type="button" data-el47m="${mm}" class="${mm===m?'on':''}" aria-pressed="${mm===m}">${l}</button>`).join('')+(EL47S.some(x=>x[0]===m)?'':`<button type="button" class="on" aria-pressed="true">${MOIS47[m-1].replace(/^./,c=>c.toUpperCase())}</button>`);
  el.innerHTML=`<div class="card sk44c"><div class="sk44h"><div><p class="r42k">Coupe</p><h3>Votre massif vu de face, à l’échelle</h3><p class="small">Chaque plante du plan de plantation à sa hauteur adulte, du fond vers l’avant. Choisissez la saison pour voir les floraisons, les couleurs d’automne et l’aspect en hiver.</p></div><div class="chips">${chips}</div></div><p class="small sk47hint">↔ Faites glisser le dessin pour voir tout le massif.</p><div class="sk44f">${svg}</div><div class="chips el47d"><button type="button" data-el47="big">Agrandir</button><button type="button" data-el47="png">Télécharger (image)</button><button type="button" data-el47="svg">Télécharger (SVG)</button></div></div>`}
function el47Sched(){clearTimeout(el47Sched.t);el47Sched.t=setTimeout(()=>{try{el47Card()}catch(e){console.warn(e)}},650)}
{const _r47=recap40;recap40=function(){const r=_r47.apply(this,arguments);el47Sched();return r}}
{const _ic47=itemsChanged;itemsChanged=function(){const r=_ic47.apply(this,arguments);if(WZ.on&&WZ.step===4)el47Sched();return r}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-el47m],[data-el47]');if(!b)return;if(b.dataset.el47m){EL47M=+b.dataset.el47m;el47Card();return}
  const svg=elev47({m:EL47M||undefined,seed:11});if(!svg)return;const name='coupe-massif-'+((PRJ&&PRJ.name)||'jardin').toLowerCase().replace(/[^a-z0-9à-ÿ]+/g,'-');
  if(b.dataset.el47==='svg')download(new Blob([svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')],{type:'image/svg+xml'}),name+'.svg');
  if(b.dataset.el47==='png')sk44Png(svg,name);
  if(b.dataset.el47==='big'){const d=document.createElement('div');d.className='obj43pal';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.innerHTML=`<div class="o43box sk44box"><div class="o43hd"><h3>Coupe du massif</h3><button type="button" class="o43x" aria-label="Fermer">×</button></div><div class="sk44f">${svg}</div></div>`;document.body.appendChild(d);d.addEventListener('click',ev=>{if(ev.target===d||ev.target.closest('.o43x'))d.remove()});d.querySelector('.o43x').focus()}});
/* robustesse : plantes du massif pour le plan dessiné (valeurs non numériques écartées, 2 500 touffes au plus) */
{const _bp47=bedPlants45;bedPlants45=function(){let o=null;try{o=_bp47.apply(this,arguments)}catch(e){console.warn(e);return null}if(!o)return o;o=o.filter(p=>p&&p.ll&&isFinite(p.ll[0])&&isFinite(p.ll[1])&&isFinite(p.r));const cells=o.filter(p=>p.cell),pts=o.filter(p=>!p.cell);if(cells.length>2500){const k=cells.length/2500,keep=[];for(let i=0;i<2500;i++)keep.push(cells[Math.floor(i*k)]);return pts.concat(keep)}return o}}
/* robustesse du plan dessiné : points non numériques, doublons et formes dégénérées écartés */
{const _h47=hand46;hand46=function(M,opt){if(!M||!Array.isArray(M.items))return'';const ok=p=>Array.isArray(p)&&isFinite(p[0])&&isFinite(p[1]);const clean=P=>{const o=[];(P||[]).forEach(p=>{if(!ok(p))return;const q=o[o.length-1];if(q&&Math.abs(q[0]-p[0])<1e-6&&Math.abs(q[1]-p[1])<1e-6)return;o.push(p)});return o};
  const LINES=new Set(['hedge','fence','wall','steps','climber']),items=[];M.items.forEach(it=>{if(!it)return;const n={...it};if(it.c!=null){if(!ok(it.c)||!isFinite(it.r)||it.r<=0)return}
    if(it.P){n.P=clean(it.P);const need=LINES.has(it.t)?2:3;if(n.P.length<need)return;if(!LINES.has(it.t)){const xs=n.P.map(p=>p[0]),ys=n.P.map(p=>p[1]);if(Math.max(...xs)-Math.min(...xs)<1e-3||Math.max(...ys)-Math.min(...ys)<1e-3)return}}
    if(it.plants)n.plants=it.plants.filter(p=>p&&ok(p.c)&&isFinite(p.r)&&p.r>0);if(n.lab)n.lab=n.lab.split(' · ').map((x,i)=>i?x:tr47(x)).join(' · ');items.push(n)});
  const parcel=M.parcel?clean(M.parcel):null;let out=_h47({...M,items,parcel:parcel&&parcel.length>=3?parcel:null},opt);if(out&&typeof LANG!=='undefined'&&LANG!=='fr')out=out.replace('>ESQUISSE D’AMÉNAGEMENT<','>'+esc(tr47('Esquisse d’aménagement').toUpperCase())+'<');return out};sketch44=hand46}
/* vue de face de l'onglet Massif : même dessin, réglée par le curseur des saisons */
{const _de47=drawElev;drawElev=function(r,Lg){const box=$('#elev');let svg='';try{if(r&&(Lg||S.lastLayout))svg=elev47({L:Lg||S.lastLayout,m:(S.planMonth|0)||undefined,seed:11,cart:false})}catch(e){console.warn(e)}
  if(!svg||!box){if(box)box.classList.remove('el47box');return _de47.apply(this,arguments)}box.classList.add('el47box');if(box.dataset.el47!==svg.length+'|'+(S.planMonth|0)){box.dataset.el47=svg.length+'|'+(S.planMonth|0);box.innerHTML=svg}}}
{const _sk47=sk44Card;sk44Card=function(){const r=_sk47.apply(this,arguments);try{const f=document.querySelector('#sk44w .sk44f');if(f&&!document.querySelector('#sk44w .sk47hint'))f.insertAdjacentHTML('beforebegin','<p class="small sk47hint">↔ Faites glisser le plan pour le voir en entier.</p>')}catch(e){}return r}}

/* --- v45 : esquisse dessinée et coupe du massif dans le rapport (PDF et Word) --- */
{const _cr45=collectReport;collectReport=async function(){const R=await _cr45();try{if(R&&R.sections&&projStarted()){
    let at=R.sections.findIndex(s=>s.title==='PLAN D’ENSEMBLE'||s.title==='PLAN FOURNI ET AMÉNAGEMENTS');at=at>=0?at+1:Math.min(1,R.sections.length);
    const sk=sketch44(model44(),{seed:7});if(sk){const im=await svgStrToPng(sk,1000);if(im){R.sections.splice(at++,0,{title:'ESQUISSE D’AMÉNAGEMENT',intro:'Le même projet, dessiné à la manière d’une esquisse de paysagiste : arbres à l’envergure adulte de l’essence, massif d’après le plan de plantation.',tables:[],pngs:[null,im],planPng:im.data})}}
    const D=elevData47();if(D){const m=EL47M||bestMonth47(D),ev=elev47({m,seed:11});if(ev){const im=await svgStrToPng(ev,1000);if(im){const sp={};D.it.forEach(o=>{if(!sp[o.p.n])sp[o.p.n]=o.p});const rows=Object.values(sp).sort((a,b)=>(b.h||0)-(a.h||0)).map(p=>[p.n,nf(p.h||0,(p.h||0)<1?2:1)+' m',(p.f||[]).length?MOIS47[p.f[0]-1]+((p.f.length>1)?' – '+MOIS47[p.f[p.f.length-1]-1]:''):'—',p.pers?'persistant':'caduc']);
      R.sections.splice(at++,0,{title:'COUPE DU MASSIF — EN '+MOIS47[m-1].toUpperCase(),intro:'Le massif vu de face, à l’échelle, chaque plante à sa hauteur adulte (personne de 1,70 m pour comparer).',tables:[{head:['Plante','Hauteur adulte','Floraison','Feuillage'],rows,w:[6400,2400,3800,2238]}],pngs:[null,im],planPng:im.data})}}}}}catch(e){console.warn('v45 rapport',e)}return R}}

/* --- v45 : bandeaux de profil au feutre et à l'encre (même technique que le plan et la coupe du massif) --- */
let BAN47N=0;
const P47=(n,t,port,h,f,c,o)=>Object.assign({n,t,p:port,h,f,c:[c],fo:['vert'],pers:0},o||{});
const BP47={
  vero:P47('Véronique de Virginie','vivace','erige',1.4,[7,8],'violet'),sauge:P47('Sauge des bois','vivace','erige',.6,[6,7,8],'violet'),echi:P47('Échinacée pourpre','vivace','erige',.9,[7,8,9],'rose'),
  achi:P47('Achillée','vivace','erige',.7,[6,7,8],'jaune'),ail:P47('Ail d’ornement','vivace','erige',.9,[6,7],'mauve'),gaura:P47('Gaura','vivace','erige',.8,[6,7,8,9],'blanc'),
  gera:P47('Géranium vivace','vivace','couvre',.4,[6,7,8,9],'bleu'),alch:P47('Alchémille','vivace','couvre',.4,[6,7],'jaune'),nep:P47('Népéta','vivace','touffe',.5,[6,7,8],'bleu'),
  marg:P47('Marguerite','vivace','erige',.7,[6,7],'blanc'),rud:P47('Rudbeckia','vivace','erige',.7,[7,8,9],'jaune'),
  misc:P47('Miscanthus','graminee','fontaine',1.2,[8,9],'creme'),pen:P47('Pennisetum','graminee','fontaine',.7,[7,8,9],'rose'),fet:P47('Fétuque bleue','graminee','fontaine',.3,[6],'creme',{fo:['gris']}),
  fou:P47('Fougère','fougere','touffe',.8,[],'vert'),
  rose:P47('Rosier anglais','arbuste','arrondi',1.2,[6,7,8,9],'rose'),hort:P47('Hortensia','arbuste','arrondi',1.2,[7,8,9],'blanc'),buis:P47('Petit arbuste persistant','arbuste','arrondi',.6,[],'vert',{pers:1}),
  haie:P47('Charme','arbuste','arrondi',1.8,[],'vert',{pers:1}),ama:P47('Amélanchier','arbre','arrondi',4,[4],'blanc'),erab:P47('Érable champêtre','arbre','arrondi',8,[],'vert',{fo:['vert automne']}),
  pom:P47('Pommier','arbre','arrondi',4,[4,5],'blanc'),tax:P47('If','arbre','colonne',3,[],'vert',{pers:1}),bou:P47('Bouleau','arbre','arrondi',9,[],'vert')};
function ink47(d,w){return `<path d="${d}" fill="none" stroke="${HP46.ink}" stroke-width="${w||1}" stroke-linecap="round" stroke-linejoin="round"/>`}
function bfly47(x,y,s,col){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-6 -10 -16 -8 -12 0C-16 6 -8 10 0 2C8 10 16 6 12 0C16 -8 6 -10 0 0Z" fill="${col}" stroke="${HP46.ink}" stroke-width=".8"/><path d="M0 -3V5M0 -3l-3 -5M0 -3l3 -5" stroke="${HP46.ink}" stroke-width=".8" fill="none"/></g>`}
/* bordure fleurie vue de face, à l'échelle (150 px par mètre) */
function banFleurs47(){const R=rng42(4701),gy=366,sc=150,m=7,id='bf'+(++BAN47N),SZ47=h=>h*sc;let s=`<rect width="640" height="400" fill="#FFFFFF"/>`;
  s+=marker46([[-20,0],[660,0],[660,300],[-20,300]],'#F3F6EA',R,id+'a',{dark:'#E1E9CF',w:34,edge:0,ang:-24});
  const L=[];const add=(p,x,dp,ws,hs)=>L.push({p,x,dp,w:(ws||Math.min(1.2,p.h*.9+.25))*sc,h:p.h*sc*(hs||1)});
  /* fond : arbres qui dépassent de la haie, haie taillée */
  add(BP47.tax,300,.98,.7,.62);[[70,104,100,78],[185,122,70,60],[560,100,104,84],[455,126,64,52]].forEach(([cx,cy,rx,ry])=>{const d=scalEl47(cx,cy,rx,ry,R,0,Math.PI*2,9)+'Z';s+=`<path d="${d}" fill="#DCE7C6"/><path d="${d}" fill="none" stroke="${HP46.ink}" stroke-width=".7" opacity=".7"/>`});
  /* milieu : grandes vivaces et graminées */
  [[30,'vero'],[110,'misc'],[175,'echi'],[235,'ail'],[300,'vero'],[350,'rose'],[420,'echi'],[480,'misc'],[548,'achi'],[610,'vero']].forEach(([x,k])=>add(BP47[k],x+(R()-.5)*16,.55+R()*.1));
  [[10,'sauge'],[70,'gaura'],[140,'rud'],[205,'pen'],[265,'echi'],[330,'achi'],[395,'gaura'],[455,'rud'],[515,'pen'],[580,'echi'],[640,'sauge']].forEach(([x,k])=>add(BP47[k],x+(R()-.5)*14,.3+R()*.08));
  [[-10,'gera'],[60,'alch'],[120,'nep'],[190,'gera'],[250,'fet'],[300,'alch'],[360,'nep'],[430,'gera'],[495,'fet'],[540,'alch'],[600,'nep'],[655,'gera']].forEach(([x,k])=>add(BP47[k],x+(R()-.5)*10,.05+R()*.08,BP47[k].t==='graminee'?.45:.75));
  L.filter(o=>o.dp>.95).forEach((o,i)=>{s+=plant47({p:o.p,col:o.p.c[0],i:i%8},o.x,gy,o.w,o.h,R,m,.32)});s+=hedge47(-20,660,gy,SZ47(1.5),R,'#5E8A4E',id+'h',0);
  L.filter(o=>o.dp<=.95).sort((a,b)=>b.dp-a.dp).forEach((o,i)=>{s+=plant47({p:o.p,col:o.p.c[0],i:i%8},o.x,gy,o.w,o.h,R,m,o.dp>.85?.18:o.dp>.5?.06:0)});
  s+=`<path d="M-10 ${gy}L650 ${gy}L650 410L-10 410Z" fill="#E4D3BC"/>`;for(let k=0;k<Math.round(160*QD47);k++)s+=`<circle cx="${(R()*640).toFixed(1)}" cy="${(gy+4+R()*30).toFixed(1)}" r="${(.6+R()*1.2).toFixed(1)}" fill="${R()<.5?'#A88B66':'#8C6F4E'}" opacity=".55"/>`;
  s+=hline46([[-10,gy],[650,gy]],0,R,1.3,HP46.ink,{over:1});s+=bfly47(462,118,1.3,'#E2A35B')+bfly47(168,150,.95,'#F3F1E6');return s}
/* haie taillée continue (bande festonnée) */
function hedge47(x0,x1,yb,ht,R,col,id,fade){const n=Math.max(6,Math.round((x1-x0)/Math.max(8,ht*.35)));let top=`M${x0} ${yb}L${x0} ${(yb-ht*.92).toFixed(1)}`;for(let i=0;i<n;i++){const a=x0+(x1-x0)*i/n,b=x0+(x1-x0)*(i+1)/n,yy=yb-ht*(.94+R()*.08);top+=`Q${((a+b)/2).toFixed(1)} ${(yy-ht*.12-R()*ht*.05).toFixed(1)} ${b.toFixed(1)} ${(yb-ht*(.93+R()*.06)).toFixed(1)}`}top+=`L${x1} ${yb}Z`;
  const c=fade?mix45(col,'#FFFFFF',fade):col;let m='';for(let k=0;k<Math.min(260,Math.round((x1-x0)*ht/260));k++){const x=x0+R()*(x1-x0),y=yb-R()*ht*.9,r=Math.max(1.2,ht*.025)*(1+R());m+=`<path d="M${(x-r).toFixed(1)} ${y.toFixed(1)}q${r.toFixed(1)} ${(-r).toFixed(1)} ${(2*r).toFixed(1)} 0" fill="none" stroke="#1E2A18" stroke-width=".45" opacity="${fade?.25:.45}"/>`}
  return `<clipPath id="${id}"><path d="${top}"/></clipPath><path d="${top}" fill="${c}"/><g clip-path="url(#${id})"><path d="M${x0} ${(yb-ht*.35).toFixed(1)}H${x1}V${yb}H${x0}Z" fill="#000" opacity=".08"/>${m}</g><path d="${top}" fill="none" stroke="${HP46.ink}" stroke-width="${fade?.7:1}"/>`}
/* jardin en perspective vraie : œil à 1,6 m, focale 600 px */
function banMassif47(){const R=rng42(4702),m=6,id='bm'+(++BAN47N),F=600,E=1.6,hz=112,cxs=320;const PX=(x,d)=>[cxs+F*x/d,hz+F*E/d],SZ=(h,d)=>F*h/d;
  let s=`<rect width="640" height="400" fill="#FFFFFF"/>`;s+=marker46([[-20,0],[660,0],[660,hz+20],[-20,hz+20]],'#F2F6EC',R,id+'s',{dark:'#E0E9D2',w:30,edge:0,ang:-18});
  const L=[];const add=(p,x,d,o)=>{const q=PX(x,d);L.push(Object.assign({p,x:q[0],y:q[1],d,w:SZ(Math.min(1.3,p.h*.85+.3),d),h:SZ(p.h,d),fade:d>22?.32:d>13?.14:0},o||{}))};
  /* arbres derrière la haie */
  [[-13,33,'erab',1.1],[-7,36,'bou',1],[-2.5,34,'tax',1],[3,37,'erab',1.05],[8,33,'pom',1.2],[13,35,'bou',1]].forEach(([x,d,k2,f])=>{const p=BP47[k2],h=(p.p==='colonne'?6:p.h)*f*.72;add(Object.assign({},p,{h}),x,d,{w:SZ(p.p==='colonne'?1.6:h*.8,d),h:SZ(h,d),fade:.38})});
  /* pelouse */
  const dB=28,yB=PX(0,dB)[1];let g=marker46([[-20,yB],[660,yB],[660,410],[-20,410]],HP46.lawn,R,id+'l',{dark:HP46.lawnD,w:20,edge:0,ang:-10});
  for(let i=0;i<Math.round(120*QD47);i++){const d=3+R()*24,q=PX((R()-.5)*d*1.2,d),f=SZ(.09,d);g+=`<path d="M${q[0].toFixed(1)} ${q[1].toFixed(1)}l${(f*.3).toFixed(1)} ${(-f).toFixed(1)}l${(f*.3).toFixed(1)} ${f.toFixed(1)}" fill="none" stroke="#6E9A42" stroke-width=".7" opacity=".7"/>`}
  /* allée courbe en gravier, 1,2 m de large */
  const ax=d=>.9*Math.sin((d-3)/7)-.2*(d-3)/6,LE=[],RE=[];for(let d=2.6;d<=dB;d+=.6){LE.push(PX(ax(d)-.6,d));RE.unshift(PX(ax(d)+.6,d))}const pa=[...LE,...RE];g+=marker46(pa,HP46.grav,R,id+'p',{dark:'#D9CDB4',w:10,edge:.4,ew:5,ang:-70})+hline46(LE,0,R,.9,HP46.ink)+hline46(RE,0,R,.9,HP46.ink);
  for(let i=0;i<Math.round(260*QD47);i++){const d=2.8+Math.pow(R(),1.6)*25,q=PX(ax(d)+(R()-.5)*1.1,d);g+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${Math.max(.35,SZ(.012,d)).toFixed(1)}" fill="#9C927F" opacity=".7"/>`}
  /* massifs (contours au sol) */
  const bed=(pts,j)=>{const P=chaikin46(pts.map(([x,d])=>PX(x,d)),3,true);g+=marker46(P,'#EEF3DC',R,id+'b'+j,{dark:'#CFE0A8',w:10,edge:.35,ew:5})+hline46(P,1,R,.9,HP46.ink);return P};
  const B1=[[-9,3],[-2.2,3],[-1.6,5],[-2.4,8],[-3.6,11.5],[-6,14],[-9,14]],B2=[[1.9,6.5],[3.6,6],[7,7],[12,9],[12,17],[6,16.5],[3.2,13],[2.2,9.5]],B3=[[-16,25],[16,25],[16,27.6],[-16,27.6]];
  const P1=bed(B1,1),P2=bed(B2,2),P3=bed(B3,3);s+=g+hedge47(-20,660,yB,SZ(1.8,dB),R,'#5E8A4E',id+'h',.12)+hline46([[-10,yB],[650,yB]],0,R,.9,HP46.ink);
  /* plantes des massifs, positions au sol puis projection */
  const fillB=(Bm,keys,n)=>{const xs=Bm.map(p=>p[0]),ds=Bm.map(p=>p[1]);for(let i=0;i<n;i++){const x=Math.min(...xs)+R()*(Math.max(...xs)-Math.min(...xs)),d=Math.min(...ds)+R()*(Math.max(...ds)-Math.min(...ds));if(!pip44([x,d],Bm))continue;const p=BP47[keys[Math.floor(R()*keys.length)]];add(p,x,d)}};
  fillB(B1,['echi','vero','misc','gera','alch','nep','achi','ail','pen','sauge','gaura','fou','gera','nep'],170);fillB(B2,['echi','misc','gera','nep','rud','marg','pen','sauge','ail','buis','fet','vero','rose'],110);fillB(B3,['rose','hort','misc','vero','echi','buis','achi'],60);
  add(BP47.ama,-4.6,9.5,{w:SZ(3.4,9.5),h:SZ(5.5,9.5)});add(BP47.erab,6.2,19,{w:SZ(5.5,19),h:SZ(8,19),fade:.18});
  /* banc et pot */
  const bq=PX(3.8,21.5),bs=SZ(1,21.5);L.push({d:21.4,draw:()=>`<g transform="translate(${bq[0].toFixed(1)} ${bq[1].toFixed(1)}) scale(${(bs/40).toFixed(3)})"><path d="M-30 -16h60v-14h-60Z" fill="#E8C496" stroke="${HP46.ink}" stroke-width="1.6"/><path d="M-30 -16h60v5h-60Z" fill="#D7AE7E" stroke="${HP46.ink}" stroke-width="1.6"/>${ink47('M-27 -11v11M27 -11v11',1.8)}</g>`});
  L.sort((a,b)=>b.d-a.d);let pl='';L.forEach((o,i)=>{pl+=o.draw?o.draw():plant47({p:o.p,col:o.p.c[0],i:i%8},o.x,o.y,o.w,o.h,R,m,o.fade)});void P1;void P2;void P3;
  return s+pl+bfly47(250,150,1,'#E2A35B')}
{const _sv47=shSvg41;shSvg41=function(k){if(k==='massif'||k==='fleurs'){let g='';try{g=k==='massif'?banMassif47():banFleurs47()}catch(e){console.warn(e)}if(g)return `<svg viewBox="0 0 640 400" class="ill42 sk47" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><g class="sh41-l2">${g}</g></svg>`}return _sv47(k)}}
try{sh41()}catch(e){}

/* --- v45 : accessibilité (étiquettes manquantes des champs, sans toucher à leur fonctionnement) --- */
function a11yLabels47(root){(root||document).querySelectorAll('input:not([type=hidden]):not([aria-label]):not([aria-labelledby]),select:not([aria-label]):not([aria-labelledby]),textarea:not([aria-label]):not([aria-labelledby])').forEach(e=>{
  if(e.closest('label')||e.title||(e.id&&document.querySelector(`label[for="${CSS.escape(e.id)}"]`)))return;let t='';const td=e.closest('td,th');
  if(td){const tr=td.parentElement,tb=td.closest('table'),i=[...tr.children].indexOf(td),head=tb&&tb.querySelector('thead tr, tr');const col=head&&head!==tr&&head.children[i]?head.children[i].textContent.trim():'';const row=tr.children[0]&&tr.children[0]!==td?tr.children[0].textContent.trim():'';t=[row,col].filter(Boolean).join(' — ')}
  if(!t)t=e.placeholder||'';if(!t){const p=e.previousElementSibling;if(p&&/^(SPAN|B|STRONG|SMALL|P)$/.test(p.tagName))t=p.textContent.trim()}
  if(!t){const c=e.closest('.card,section,details,figure');const h=c&&c.querySelector('h2,h3,h4,summary,figcaption');if(h)t=h.textContent.trim()}if(t)e.setAttribute('aria-label',t.replace(/^[^0-9A-Za-zÀ-ÿ]+/,'').replace(/\s+/g,' ').slice(0,90))})}
{let T47=0;const mo=new MutationObserver(()=>{clearTimeout(T47);T47=setTimeout(()=>{try{a11yLabels47()}catch(e){}},500)});try{mo.observe(document.body,{childList:true,subtree:true})}catch(e){}setTimeout(()=>{try{a11yLabels47()}catch(e){}},800)}
/* fenêtres (palettes, coupes, comparaison, partage, plan agrandi) : Échap ferme la fenêtre du dessus, Tab reste dans la fenêtre, le focus revient au bouton d'origine */
{const OPN47=new WeakMap();let LAST47=null;document.addEventListener('focusin',e=>{if(!e.target.closest('.obj43pal'))LAST47=e.target},true);document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button,a,[tabindex]');if(b&&!b.closest('.obj43pal'))LAST47=b},true);new MutationObserver(ms=>{ms.forEach(m=>{m.addedNodes.forEach(n=>{if(n.nodeType===1&&n.classList&&n.classList.contains('obj43pal'))OPN47.set(n,LAST47)});m.removedNodes.forEach(n=>{if(n.nodeType===1&&n.classList&&n.classList.contains('obj43pal')){const o=OPN47.get(n);if(o&&o.isConnected&&!document.querySelector('.obj43pal'))try{o.focus({preventScroll:true})}catch(e){}}})})}).observe(document.body,{childList:true});
  document.addEventListener('keydown',e=>{const all=[...document.querySelectorAll('.obj43pal[role=dialog]')];const d=all[all.length-1];if(!d)return;
    if(e.key==='Escape'){e.preventDefault();const x=d.querySelector('.o43x');if(x)x.click();else d.remove();return}
    if(e.key==='Tab'){const f=[...d.querySelectorAll('button,a[href],input:not([type=hidden]),select,textarea,[tabindex]:not([tabindex="-1"])')].filter(el=>!el.disabled&&el.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];
      if(!d.contains(document.activeElement)){e.preventDefault();a.focus();return}if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}},true)}
/* traduction intégrée du navigateur : utilisée seulement si le modèle est déjà installé (pas de téléchargement imposé),
   une seule tentative par langue (avant : nouvelle tentative à chaque changement de page, ce qui pouvait faire planter l'onglet au rechargement) */
{const F47={};trApiGet=async function(lang){if(TR_API[lang])return TR_API[lang];if(F47[lang])return null;F47[lang]=1;if(!('Translator' in self)||!self.Translator)return null;
  try{const av=await Translator.availability({sourceLanguage:'fr',targetLanguage:lang});if(av!=='available')return null;TR_API[lang]=await Translator.create({sourceLanguage:'fr',targetLanguage:lang});return TR_API[lang]}catch(e){return null}};
  addEventListener('pagehide',()=>{for(const l in TR_API){try{if(TR_API[l]&&TR_API[l].destroy)TR_API[l].destroy();TR_API[l]=null}catch(e){}}})}
/* --- « Mes résultats » plus léger pour les particuliers : les sections de détail (potager, haies et pelouse, arbres, terrasse, jardin dans le temps)
   sont repliées à la première ouverture ; le résumé, les points à vérifier et le massif restent ouverts. Un clic sur le titre ou le sommaire les rouvre. --- */
const PUBSEC47=['potager','amenagements','pelouse','arbres','fonct','temps'];
function pubFold47(){try{if(typeof AUD==='undefined'||AUD!=='pub'||!WZ.on||WZ.step!==4)return;PUBSEC47.forEach(id=>{const s=document.getElementById(id);if(!s||s.dataset.pf47||!s.offsetHeight)return;const b=s.querySelector('.shead > h2 .foldb');if(!b)return;s.dataset.pf47='1';if(!s.classList.contains('folded'))setFold(b,true,s,'sec|'+id,1)})}catch(e){}}
{const _fp47=foldPass;foldPass=function(){const r=_fp47.apply(this,arguments);pubFold47();try{document.querySelectorAll('nav.toc a').forEach(a=>{if(/^[▾▸]/.test(a.textContent))a.textContent=a.textContent.replace(/^[▾▸]\s*/,'')})}catch(e){}return r}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-toc]');if(a){const s=document.getElementById(a.dataset.toc);if(s&&s.classList.contains('folded')){const b=s.querySelector('.shead > h2 .foldb');if(b)setFold(b,false,s,'sec|'+s.id)}return}
  const h=e.target.closest('section.band.folded .shead > h2');if(h&&!e.target.closest('.foldb')){const b=h.querySelector('.foldb');if(b){e.preventDefault();b.click()}}},true);
/* un lien ou un bouton qui amène vers un élément situé dans une section repliée la rouvre d'abord (fiche d'un élément de la carte, sommaire, aide…) */
{const _siv47=Element.prototype.scrollIntoView;Element.prototype.scrollIntoView=function(){try{const s=this.closest&&this.closest('section.band.folded');if(s&&this!==s&&!this.closest('.shead')){const b=s.querySelector('.shead > h2 .foldb');if(b)setFold(b,false,s,'sec|'+s.id)}}catch(e){}return _siv47.apply(this,arguments)}}

/* --- v45 : demande de devis rédigée dans la langue de l'interface (néerlandais, anglais) --- */
{const _ps47=projectSummary;projectSummary=function(){if(typeof LANG==='undefined'||LANG==='fr')return _ps47.apply(this,arguments);
  try{const nl=LANG==='nl',T=(a,b)=>nl?a:b,L=[],r=S.lastCompo,w=[];
    if(r)w.push(T(`de aanleg van een border (${tr47(r.st.l).toLowerCase()}, ongeveer ${nf(r.A)} m²)`,`creating a planted bed (${tr47(r.st.l).toLowerCase()}, about ${nf(r.A)} m²)`));
    if(S.hedges.length){const m=nf(S.hedges.reduce((t,h)=>t+lenLL(h.pts),0));w.push(T(`het planten van ${S.hedges.length>1?S.hedges.length+' hagen':'een haag'} (${m} m in totaal)`,`planting ${S.hedges.length>1?S.hedges.length+' hedges':'a hedge'} (${m} m in total)`))}
    {const n=S.fruits.filter(f=>!f.orch).length;if(n)w.push(T(`het planten van ${n} fruitbo${n>1?'men':'om'}`,`planting ${n} fruit tree${n>1?'s':''}`))}
    if(S.vines.length)w.push(T('het plaatsen van een leiconstructie en het planten van een wijnstok','installing a trellis and planting a vine'));
    if(lawnArea())w.push(T(`de aanleg van een gazon (ongeveer ${nf(lawnArea())} m²)`,`laying a lawn (about ${nf(lawnArea())} m²)`));
    if(S.ponds.length)w.push(T('de aanleg van een natuurlijke vijver','creating a natural pond'));
    if(S.taluses.length)w.push(T('het stabiliseren en beplanten van een talud','stabilising and planting a bank'));
    if(S.boxes&&S.boxes.length)w.push(T(`het leveren en beplanten van bloembakken (${S.boxes.length} plaats${S.boxes.length>1?'en':''})`,`supplying and planting window boxes (${S.boxes.length} location${S.boxes.length>1?'s':''})`));
    if(S.potagers&&(S.potagers.length||S.veg.touched)){const md=S.veg.mode;w.push(T(`de aanleg van een moestuin ${md==='bac'?'in bakken':md==='serre'?'onder glas':md==='perma'?'in permacultuur':'in volle grond'}`,`creating a vegetable garden ${md==='bac'?'in raised beds':md==='serre'?'under glass':md==='perma'?'in permaculture':'in open ground'}`))}
    if(S.orchards&&(S.orchards.length||S.orch.touched)){const n=orchPlan().trees.length;if(n)w.push(T(`het planten van een boomgaard met ${n} fruitbo${n>1?'men':'om'}`,`planting an orchard of ${n} fruit tree${n>1?'s':''}`))}
    L.push(T('Geachte mevrouw, geachte heer,','Dear Sir or Madam,'),'');
    L.push(T('Ik zou graag inrichtingswerken in mijn tuin laten uitvoeren en zou u dankbaar zijn als u mij een offerte wilt bezorgen.','I would like to have landscaping work carried out in my garden and would be grateful if you could send me a quote.'),'');
    if(w.length){L.push(T('De geplande werken omvatten:','The planned work includes:'));w.forEach(x=>L.push('• '+x[0].toUpperCase()+x.slice(1)+'.'));L.push('')}
    L.push(T('In bijlage vindt u het gedetailleerde rapport van mijn project: beplantingsplan, plantenpalet, hoeveelheden planten en benodigdheden, en onderhoudsprincipes. Uiteraard sta ik open voor uw advies en voorstellen tot aanpassing.','Please find attached the detailed report of my project: planting plan, plant palette, quantities of plants and supplies, and maintenance principles. I am of course open to your advice and suggestions for changes.'),'');
    L.push(T('Ik ben beschikbaar om een bezoek ter plaatse af te spreken op een moment dat u past.','I am available to arrange a site visit at a time that suits you.'),'');
    L.push(T('Alvast bedankt voor uw aandacht. Met vriendelijke groeten,','Thank you in advance for your attention. Kind regards,'),'');
    L.push(CLI.name||'');return L.join('\n').trim()}catch(e){console.warn(e);return _ps47.apply(this,arguments)}}}
/* objet du courriel dans la langue de l'interface */
{const SUBJ47={nl:'Offerteaanvraag — tuininrichting',en:'Quote request — garden landscaping'};
  const fix=()=>{const a=$('#devisMailto');if(!a||typeof LANG==='undefined'||!SUBJ47[LANG])return;a.href=a.href.replace(/subject=[^&]*/,'subject='+encodeURIComponent(SUBJ47[LANG]))};
  const _rp47=renderPros;renderPros=function(){const r=_rp47.apply(this,arguments);try{fix();['#devisMail','#devisTxt'].forEach(s=>{const e=$(s);if(e&&!e.__s47){e.__s47=1;e.addEventListener('input',fix)}})}catch(e){}return r}}
/* changement de langue : la lettre non modifiée est réécrite dans la nouvelle langue */
{const _sl47=setLang;setLang=function(){const r=_sl47.apply(this,arguments);try{if(!S.devisDirty&&$('#prosBox'))renderPros()}catch(e){}return r}}

/* --- v45 : améliorer la photo du jardin avant le rendu (onglet « Rendus sur photo »)
   1) correction automatique gratuite, faite sur l'appareil (exposition, contraste, couleurs, netteté), sans rien inventer ;
   2) amélioration par IA, facultative, via le relais du site (payante, une image à la fois, accord pour l'envoi de photo).
   Avant / après affichés : on garde la version améliorée seulement si elle est meilleure. --- */
const FIX47={orig:null,cand:null,kind:''};
function autoFix47(img){const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0);
  const D=g.getImageData(0,0,w,h),d=D.data,n=w*h,H=[new Uint32Array(256),new Uint32Array(256),new Uint32Array(256)];for(let i=0;i<d.length;i+=4){H[0][d[i]]++;H[1][d[i+1]]++;H[2][d[i+2]]++}
  const pct=(hh,p)=>{let t=0;const lim=n*p;for(let v=0;v<256;v++){t+=hh[v];if(t>=lim)return v}return 255};
  /* étirement des niveaux : moitié commun (garde l'équilibre des couleurs), moitié par canal (corrige une dominante légère) */
  const lo=[0,1,2].map(k=>pct(H[k],.004)),hi=[0,1,2].map(k=>pct(H[k],.996)),loC=Math.min(...lo),hiC=Math.max(...hi);
  const LO=lo.map(v=>Math.round((v+loC)/2)),HI=hi.map(v=>Math.round((v+hiC)/2));
  let m=0;for(let i=0;i<d.length;i+=16){m+=.2126*Math.min(1,Math.max(0,(d[i]-LO[0])/Math.max(20,HI[0]-LO[0])))+.7152*Math.min(1,Math.max(0,(d[i+1]-LO[1])/Math.max(20,HI[1]-LO[1])))+.0722*Math.min(1,Math.max(0,(d[i+2]-LO[2])/Math.max(20,HI[2]-LO[2])))}m/=Math.ceil(d.length/16);
  const gam=Math.min(1.3,Math.max(.75,Math.log(.47)/Math.log(Math.min(.95,Math.max(.05,m))))),stretch=Math.max(...LO)>14||Math.min(...HI)<241;
  if(!stretch&&Math.abs(gam-1)<.08)return{same:true};
  const LUT=[0,1,2].map(k=>{const t=new Uint8ClampedArray(256);for(let v=0;v<256;v++)t[v]=255*Math.pow(Math.min(1,Math.max(0,(v-LO[k])/Math.max(20,HI[k]-LO[k]))),gam);return t});
  const Y=new Float32Array(n);for(let i=0,j=0;i<d.length;i+=4,j++){let r=LUT[0][d[i]],gg=LUT[1][d[i+1]],b=LUT[2][d[i+2]];const l=.299*r+.587*gg+.114*b;r=l+(r-l)*1.08;gg=l+(gg-l)*1.08;b=l+(b-l)*1.08;d[i]=r;d[i+1]=gg;d[i+2]=b;Y[j]=.299*d[i]+.587*d[i+1]+.114*d[i+2]}
  /* netteté douce : masque flou 3×3 sur la luminance */
  const amt=.4;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const j=y*w+x;const bl=(Y[j-w-1]+Y[j-w]+Y[j-w+1]+Y[j-1]+Y[j]+Y[j+1]+Y[j+w-1]+Y[j+w]+Y[j+w+1])/9,dl=(Y[j]-bl)*amt,i=j*4;d[i]+=dl;d[i+1]+=dl;d[i+2]+=dl}
  g.putImageData(D,0,0);return{url:c.toDataURL('image/jpeg',.92),gam,LO,HI}}
function fixBox47(){let o=$('#rnFix47Out');if(!o){const w=$('#rnWrap');if(!w)return null;w.insertAdjacentHTML('beforebegin','<div id="rnFix47Out" aria-live="polite"></div>');o=$('#rnFix47Out')}return o}
function fixShow47(url,kind){const o=fixBox47();if(!o)return;FIX47.cand=url;FIX47.kind=kind;const before=RN.img.src;
  o.innerHTML=`<div class="card fix47"><h4>${kind==='ai'?'Photo améliorée par IA':'Photo corrigée automatiquement'}</h4><div class="fix47g"><figure><img src="${before}" alt="Photo d’origine"><figcaption>Avant</figcaption></figure><figure><img src="${url}" alt="Photo améliorée"><figcaption>Après</figcaption></figure></div>
  <p class="small">${kind==='ai'?'Générée par IA à partir de votre photo : vérifiez qu’aucun détail n’a été inventé ou retiré. En la gardant, la zone dessinée est à refaire (le cadrage peut changer légèrement).':'Exposition, contraste, couleurs et netteté corrigés sur votre appareil, sans rien ajouter ni retirer.'} Gardez-la seulement si elle vous paraît meilleure.</p>
  <div class="chips"><button type="button" class="pri" data-fix47="keep">Garder la version améliorée</button><button type="button" data-fix47="drop">Garder l’original</button></div></div>`}
async function aiFix47(){const o=fixBox47();if(!o||!RN.img)return;if(typeof AST==='undefined'||AST.mode!=='proxy'||!AST.proxy){o.innerHTML='<p class="koo">L’amélioration par IA passe par le serveur relais du site et une clé de génération d’images placée dans ce serveur (réglages de l’assistant ⚙). La correction automatique, elle, fonctionne sans IA et sans envoi.</p>';return}
  const b=$('#rnAiFix47');if(b)b.disabled=true;o.innerHTML='<p class="state">Amélioration de la photo par IA (30 à 90 secondes)… Chaque amélioration est une génération d’image facturée sur le compte du relais.</p>';
  try{const c=document.createElement('canvas');c.width=RN.img.width;c.height=RN.img.height;c.getContext('2d').drawImage(RN.img,0,0);
    const prompt='Enhance this garden photo faithfully, as a professional photo retoucher would: correct exposure and white balance, recover shadows and highlights, reduce noise and compression artefacts, improve sharpness and natural colours. Do not add, remove, move or change any object, plant, building, person or the composition. Keep the exact same framing and perspective. No stylisation, no filters.';
    const r=await fetch(AST.proxy.replace(/\/+$/,'')+'/image',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({image:c.toDataURL('image/png').split(',')[1],prompt})});
    const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error((j.error&&j.error.message)||('HTTP '+r.status));if(!j.b64)throw new Error('pas d’image reçue');fixShow47('data:image/png;base64,'+j.b64,'ai')}
  catch(e){o.innerHTML=`<p class="koo">Amélioration par IA impossible : ${esc(e.message)}. Votre photo d’origine est conservée.</p>`}finally{if(b)b.disabled=false}}
function fixKeep47(){const url=FIX47.cand,kind=FIX47.kind;if(!url)return;if(!FIX47.orig)FIX47.orig=RN.img.src;const im=new Image();im.onload=()=>{const same=im.width===RN.img.width&&im.height===RN.img.height;RN.img=im;RN.url=url;if(kind==='ai'||!same){RN.zone=[];RN.closed=false;RN.out=null}renderRender();fixBtns47()};im.src=url;
  const o=fixBox47();if(o)o.innerHTML=`<p class="small okk">Version améliorée utilisée. <button type="button" class="linkb" data-fix47="orig">Revenir à la photo d’origine</button></p>`;FIX47.cand=null}
function fixBtns47(){const a=$('#rnFix47'),b=$('#rnAiFix47'),on=!!(typeof RN!=='undefined'&&RN.img);if(a)a.hidden=!on;if(b)b.hidden=!on}
{const p=$('#rnPick');if(p&&!$('#rnFix47'))p.insertAdjacentHTML('afterend','<button type="button" id="rnFix47" hidden title="Exposition, contraste, couleurs et netteté, sur votre appareil">✨ Corriger la photo</button><button type="button" id="rnAiFix47" hidden title="Via le serveur relais du site (génération d’image payante)">🤖 Améliorer par IA</button>')}
{const _rr47=renderRender;renderRender=function(){const r=_rr47.apply(this,arguments);try{fixBtns47()}catch(e){}return r}}
$('#rnFile')&&$('#rnFile').addEventListener('change',()=>{FIX47.orig=null;FIX47.cand=null;const o=$('#rnFix47Out');if(o)o.innerHTML=''});
document.addEventListener('click',e=>{const t=e.target.closest('#rnFix47,#rnAiFix47,[data-fix47]');if(!t||typeof RN==='undefined'||!RN.img)return;
  if(t.id==='rnFix47'){const o=fixBox47();if(o)o.innerHTML='<p class="state">Correction de la photo…</p>';setTimeout(()=>{let r;try{r=autoFix47(RN.img)}catch(err){if(o)o.innerHTML=`<p class="koo">Correction impossible : ${esc(err.message)}.</p>`;return}if(r.same){if(o)o.innerHTML='<p class="small okk">Votre photo est déjà bien exposée : aucune correction n’est nécessaire.</p>';return}fixShow47(r.url,'auto')},30);return}
  if(t.id==='rnAiFix47'){aiFix47();return}
  const k=t.dataset.fix47;if(k==='keep')fixKeep47();if(k==='drop'){FIX47.cand=null;const o=fixBox47();if(o)o.innerHTML='<p class="small">Photo d’origine conservée.</p>'}
  if(k==='orig'&&FIX47.orig){const im=new Image(),u=FIX47.orig;im.onload=()=>{const same=im.width===RN.img.width&&im.height===RN.img.height;RN.img=im;RN.url=u;if(!same){RN.zone=[];RN.closed=false;RN.out=null}renderRender()};im.src=u;FIX47.orig=null;const o=fixBox47();if(o)o.innerHTML='<p class="small">Photo d’origine rétablie.</p>'}});
/* confidentialité : l'accord pour l'envoi de photo est aussi demandé pour les rendus et améliorations par IA (corps JSON « image » en base64), oubli des versions précédentes */
{const _ipr47=isPhotoReq;isPhotoReq=function(url,init){if(_ipr47(url,init))return true;const b=init&&init.body;return typeof b==='string'&&b.length>1500&&/"(image|mask)"\s*:\s*"[A-Za-z0-9+\/=]{200}/.test(b.slice(0,4000))}}

/* ================= v48 : adresses fiables, détection stricte de l’existant, vérification IA automatique ================= */
/* --- 1. recherche d’adresse : plusieurs services, délais limités, message clair --- */
async function tfetch47(u,ms){const ac=new AbortController(),t=setTimeout(()=>ac.abort(),ms);try{return await fetch(u,{signal:ac.signal})}finally{clearTimeout(t)}}
async function geo47(q,lat,lon){lat=isFinite(lat)?lat:50.6;lon=isFinite(lon)?lon:4.6;let err=0,ok=0;
  const photon=async()=>{const r=await tfetch47(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=6&lang=fr&lat=${(+lat).toFixed(3)}&lon=${(+lon).toFixed(3)}`,4500);if(!r.ok)throw new Error('photon '+r.status);const j=await r.json();
    return(j.features||[]).map(f=>{const p=f.properties||{},st=[p.street||p.name,p.housenumber].filter(Boolean).join(' ');return{lat:f.geometry.coordinates[1],lon:f.geometry.coordinates[0],l1:st||p.name||p.city||'',l2:[[p.postcode,p.city||p.town||p.village||p.county].filter(Boolean).join(' '),p.country].filter(Boolean).join(', ')}}).filter(x=>x.l1&&isFinite(x.lat))};
  const geopunt=async()=>{const r=await tfetch47(`https://geo.api.vlaanderen.be/geolocation/v4/Location?q=${encodeURIComponent(q)}&c=5`,4500);if(!r.ok)throw new Error('geopunt '+r.status);const j=await r.json();
    return(j.LocationResult||[]).map(x=>{const L=x.Location||{};return{lat:+L.Lat_WGS84,lon:+L.Lon_WGS84,l1:[x.Thoroughfarename,x.Housenumber].filter(Boolean).join(' ')||x.FormattedAddress||'',l2:[[x.Zipcode,x.Municipality].filter(Boolean).join(' '),'Belgique'].filter(Boolean).join(', ')}}).filter(x=>x.l1&&isFinite(x.lat)&&isFinite(x.lon))};
  const nomi=async()=>{const r=await tfetch47(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&accept-language=fr&addressdetails=1&q=${encodeURIComponent(q)}`,6000);if(!r.ok)throw new Error('nominatim '+r.status);const j=await r.json();
    return(j||[]).map(x=>{const a=x.address||{},st=[a.road||a.pedestrian||x.name,a.house_number].filter(Boolean).join(' ');return{lat:+x.lat,lon:+x.lon,l1:st||String(x.display_name||'').split(',')[0],l2:[[a.postcode,a.city||a.town||a.village||a.municipality].filter(Boolean).join(' '),a.country].filter(Boolean).join(', ')}}).filter(x=>x.l1&&isFinite(x.lat))};
  const run=f=>f().then(r=>{ok++;return r},e=>{err++;return[]});
  const [a,b]=await Promise.all([run(photon),run(geopunt)]);let list=[...a,...b];
  if(!a.length)list=[...list,...await run(nomi)];
  const seen=new Set();list=list.filter(x=>{const k=(x.l1+'|'+x.l2).toLowerCase();if(seen.has(k))return false;seen.add(k);return true}).slice(0,6);
  return{list,err:!list.length&&!ok}}
window.__geo47=geo47;
exGeocode=async function(q){const tk=++exTok;exSugg('Recherche…');const r=await geo47(q,S.lat,S.lon);if(tk!==exTok)return;EX.sugg=r.list;
  exSugg(EX.sugg.length?'':r.err?'Le service d’adresses ne répond pas pour le moment. Réessayez dans un instant, ou fermez cette fenêtre et placez le point vous-même sur la carte.':'Aucune adresse trouvée : vérifiez l’orthographe, ou ajoutez la commune.')};

/* --- 2. détection stricte : seulement ce qui se voit réellement sur le relief et la photo aérienne --- */
function lineSamples47(pts,step){const out=[];for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],d=llDist(a,b),n=Math.max(1,Math.round(d/step));for(let k=0;k<n;k++){const f=k/n;out.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f])}}if(pts.length)out.push(pts[pts.length-1]);return out}
function hMax47(G,ll,r){let m=NaN;if(!G)return m;for(const p of G.pts){if(!isFinite(p.h)||!p.ll)continue;if(llDist(p.ll,ll)<=r&&!(p.h<=m))m=p.h}return m}
function vRas47(){try{return REL47&&VR47.DSM&&VR47.DSM.r&&VR47.DTM&&VR47.DTM.r?VR47:null}catch(e){return null}}
function hAt47(G,ll,r){const V=vRas47();if(V){let m=NaN;const mp=mPer(ll[0]);for(let dx=-r;dx<=r+1e-9;dx+=0.5)for(let dy=-r;dy<=r+1e-9;dy+=0.5){if(dx*dx+dy*dy>r*r+1e-9)continue;const a=ll[0]+dy/111320,b=ll[1]+dx/mp,h=vlaAt47(V.DSM.r,a,b)-vlaAt47(V.DTM.r,a,b);if(isFinite(h)&&!(h<=m))m=h}return m}return hMax47(G,ll,r)}
/* hauteur le long d’une haie : mesurée directement (3 points par mètre : axe et ±0,5 m), plus de maille trop lâche */
function perp47(pts,i){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],mp=mPer(a[0]),dx=(b[1]-a[1])*mp,dy=(b[0]-a[0])*111320,n=Math.hypot(dx,dy)||1;return[-dy/n,dx/n]}
async function lineH47(c){const S_=lineSamples47(c.pts,1).slice(0,150);if(!S_.length)return[];const V=vRas47();if(V)return S_.map(p=>hAt47(null,p,0.8));
  if(!DET.grid)return S_.map(()=>NaN);const P=[];S_.forEach((p,i)=>{const [ux,uy]=perp47(S_,i),mp=mPer(p[0]);P.push(p,[p[0]+uy*0.5/111320,p[1]+ux*0.5/mp],[p[0]-uy*0.5/111320,p[1]-ux*0.5/mp])});
  let s_=[],t_=[];try{[s_,t_]=await Promise.all([pixMany(MNS,P),pixMany(MNT,P)])}catch(e){return S_.map(()=>NaN)}
  return S_.map((p,i)=>{let m=NaN;for(let k=0;k<3;k++){const h=s_[i*3+k]-t_[i*3+k];if(isFinite(h)&&!(h<=m))m=h}return m})}
function ndviLine47(c,NV){if(!NV)return null;const S_=lineSamples47(c.pts,1),nd=S_.map(p=>ndviAt(NV.su,p,0.6)).filter(isFinite);if(nd.length<S_.length*0.5)return null;return{mean:nd.reduce((a,b)=>a+b,0)/nd.length,frac:nd.filter(v=>v>0.15).length/nd.length}}
/* une haie est retenue si elle est nette : continue (≥ 4 m), d’une hauteur de haie, et verte en infrarouge ; si une seule des deux sources existe, elle doit être très nette */
async function hedgeSeen47(c,G,NV){if(!c.pts||c.pts.length<2||lenLL(c.pts)<4)return null;const relief=!!(G||vRas47());let rh=null,ph=null;
  if(relief){const hs=await lineH47(c),ok=hs.filter(isFinite);if(ok.length>=hs.length*0.6){const cov=ok.filter(h=>h>=0.7),fr=cov.length/hs.length,med=cov.length?cov.sort((a,b)=>a-b)[Math.floor(cov.length/2)]:0;rh={fr,med,ok:fr>=0.65&&med>=0.7&&med<=6,strong:fr>=0.8&&med>=0.9&&med<=5};if(rh.ok)c.h=Math.round(med*10)/10}}
  const nv=ndviLine47(c,NV);if(nv)ph={ok:nv.mean>=0.16&&nv.frac>=0.6,strong:nv.mean>=0.22&&nv.frac>=0.75};
  if(rh&&ph)return rh.ok&&ph.ok?'vue sur le relief et la photo':null;if(rh)return rh.strong?'vue sur le relief':null;if(ph)return ph.strong&&c.src!=='LiDAR'?'vue sur la photo':null;return null}
function treeSeen47(c,G,NV){if(!c.pt)return null;const w=c.w||6,relief=!!(G||vRas47());let rh=null,ph=null;
  if(relief){const h=hAt47(G,c.pt,Math.max(1.5,Math.min(3,w*0.35)));if(isFinite(h))rh=h>=3}
  if(NV){const nd=ndviAt(NV.su,c.pt,Math.min(2,w*0.3));if(isFinite(nd))ph=nd>0.15}
  if(rh!==null&&ph!==null)return rh&&ph?'vu sur le relief et la photo':null;if(rh!==null)return rh?'vu sur le relief':null;if(ph!==null)return ph&&c.src!=='LiDAR'?'vu sur la photo':null;return null}
function pathSeen47(c,NV){if(!NV||!c.pts||c.pts.length<3)return false;const P=[cen(c.pts),...c.pts.filter((p,i)=>i%2===0)],nd=P.map(p=>ndviAt(NV.su,p,0.5)).filter(isFinite);return nd.length>=2&&nd.reduce((a,b)=>a+b,0)/nd.length<0.12}
async function strict47(L){const G=DET.grid,NV=DET.NV,data=!!(G||NV||vRas47()),out=[];let nS=0,nH=0,nT=0,nF=0,nP=0;
  for(const c of L){
    if(c.cat==='shrub'){nS++;continue}
    if(c.cat==='bat'){out.push(c);continue}
    if(!data){out.push({...c,on:false,conf:'à vérifier',vis:'non vérifiable ici'});continue}
    if(c.cat==='hedge'){const v=await hedgeSeen47(c,G,NV);if(v)out.push({...c,on:true,conf:v.includes(' et ')?'sûr':'probable',vis:v});else nH++;continue}
    if(c.cat==='tree'){const v=treeSeen47(c,G,NV);if(v)out.push({...c,on:true,vis:v});else nT++;continue}
    if(c.cat==='path'){if(pathSeen47(c,NV))out.push({...c,on:true,vis:'vue sur la photo'});else nP++;continue}
    if(c.cat==='fence'){nF++;continue}
    out.push(c)}
  {const T_=out.filter(c=>c.cat==='tree').sort((a,b)=>(b.h||0)-(a.h||0)),rm=new Set();T_.forEach((t,i)=>{if(rm.has(t)||t.src!=='LiDAR')return;if(T_.slice(0,i).some(u=>!rm.has(u)&&(u.h||0)>=(t.h||0)&&(llDist(u.pt,t.pt)<Math.max(3.2,0.6*(u.w||6))||((t.h||0)<=0.8*(u.h||0)&&llDist(u.pt,t.pt)<Math.max(3.2,0.75*(u.w||6))))))rm.add(t)});for(let k=out.length-1;k>=0;k--)if(rm.has(out[k]))out.splice(k,1)}
  const lg=DET.log||(DET.log=[]),parts=[];if(nS)parts.push(`${nS} massif${nS>1?'s':''}`);if(nH)parts.push(`${nH} haie${nH>1?'s':''} peu nette${nH>1?'s':''}`);if(nT)parts.push(`${nT} arbre${nT>1?'s':''} non visible${nT>1?'s':''}`);if(nP)parts.push(`${nP} allée${nP>1?'s':''} non visible${nP>1?'s':''}`);if(nF)parts.push(`${nF} clôture${nF>1?'s':''} ou mur${nF>1?'s':''} (peu visibles d’avion)`);
  if(parts.length)lg.push('écartés car pas nettement visibles : '+parts.join(', '));
  if(!G&&!vRas47())lg.push('relief indisponible : arbres et haies vérifiés sur la photo seulement');if(!NV)lg.push('photo infrarouge indisponible : arbres et haies vérifiés sur le relief seulement');if(!data)lg.push('ni relief ni photo ici : rien n’est coché, à confirmer vous-même ou par l’IA');
  out.forEach((c,i)=>c.n=i+1);return out}
{const _dr47=detRun;detRun=async function(prog){return await strict47(await _dr47(prog))};if(window.__p31)window.__p31.detRun=detRun}
{const _dm47=detMeta;detMeta=function(c){return _dm47(c)+(c.vis?' · '+c.vis:'')}}

/* --- 3. l’IA : jamais de massif, haies seulement si nettes, éléments refusés retirés ; lancée automatiquement --- */
try{delete AICAT.bed;delete AICAT.shrub}catch(e){}
{const _da47=detAI;detAI=async function(){let rm=0,kept=0;const before=new Set(DET.list.filter(c=>c.on).map(c=>c.n)),seen=new Map(DET.list.map(c=>[c.n,c.vis||'']));await _da47();const G=DET.grid,NV=DET.NV,keep=[];
  for(const c of DET.list){if(c.cat==='shrub')continue;
    if(before.has(c.n)&&c.on===false&&c.ai){const v=seen.get(c.n)||'';if(/relief|photo/.test(v)){c.on=false;c.vis=v+' · l’IA ne le voit pas nettement : à vérifier';kept++;keep.push(c)}continue}
    if(c.src==='IA'&&c.cat==='hedge'&&(G||vRas47()||NV)){const v=await hedgeSeen47(c,G,NV);if(!v){rm++;continue}}
    if((c.src==='IA'||(c.ai&&c.on))&&!String(c.vis||'').includes('IA'))c.vis=(c.vis?c.vis+', ':'')+'✓ confirmé par l’IA sur la photo';keep.push(c)}
  DET.list=keep;try{detDraw();detList()}catch(e){}const m=$('#detAImsg');if(m){if(rm)m.textContent+=` ${rm} ajout${rm>1?'s':''} de l’IA retiré${rm>1?'s':''} : pas assez net${rm>1?'s':''} sur le relief.`;if(kept)m.textContent+=` ${kept} élément${kept>1?'s':''} vu${kept>1?'s':''} sur le relief mais pas par l’IA : décoché${kept>1?'s':''}, à vérifier.`}}}
{const _dg47=detGo;detGo=async function(){await _dg47();const b=$('#detAI'),m=$('#detAImsg');if(!b)return;
  if(aiReady()&&['wal','vla','bxl'].includes(regionKey())&&DET.list){if(m)m.textContent='🤖 L’IA vérifie maintenant la photo aérienne : elle retire ce qu’elle ne voit pas et ajoute ce qui manque…';b.textContent='🔁 Relancer la vérification par l’IA';await detAI()}
  else if(!aiReady()&&m)m.textContent='Activez l’IA (Menu › 🤖 IA du site) pour que la photo aérienne soit vérifiée automatiquement.'}}

/* ================= v49 : Flandre et Bruxelles : relief LiDAR (DHMV II), photos infrarouges et couleur (Digitaal Vlaanderen) ================= */
/* WGS84 → Belgian Lambert 72 (EPSG:31370), décalage de datum BD72 (7 paramètres), précision ≈ 1 cm (contrôlé sur Geopunt) */
const L72_47=(()=>{const r=Math.PI/180,dms=(d,m,s)=>d+m/60+s/3600;
  const ecef=(lat,lon,a,f)=>{const e2=2*f-f*f,p=lat*r,l=lon*r,N=a/Math.sqrt(1-e2*Math.sin(p)**2);return[N*Math.cos(p)*Math.cos(l),N*Math.cos(p)*Math.sin(l),N*(1-e2)*Math.sin(p)]};
  const geo=(X,Y,Z,a,f)=>{const e2=2*f-f*f,l=Math.atan2(Y,X),p=Math.hypot(X,Y);let la=Math.atan2(Z,p*(1-e2));for(let i=0;i<8;i++){const N=a/Math.sqrt(1-e2*Math.sin(la)**2);la=Math.atan2(Z+e2*N*Math.sin(la),p)}return[la/r,l/r]};
  const sec=Math.PI/180/3600,T=[106.8686,-52.2978,103.7239],R=[-0.3366*sec,0.457*sec,-1.8422*sec],K=1+1.2747e-6;
  const a=6378388,f=1/297,e=Math.sqrt(2*f-f*f),m=p=>Math.cos(p)/Math.sqrt(1-e*e*Math.sin(p)**2),t=p=>Math.tan(Math.PI/4-p/2)/Math.pow((1-e*Math.sin(p))/(1+e*Math.sin(p)),e/2);
  const P1=dms(51,10,0.00204)*r,P2=dms(49,50,0.00204)*r,n=(Math.log(m(P1))-Math.log(m(P2)))/(Math.log(t(P1))-Math.log(t(P2))),F=m(P1)/(n*Math.pow(t(P1),n)),rh=x=>a*F*Math.pow(t(x),n),r0=rh(Math.PI/2),L0=dms(4,22,2.952);
  return(lat,lon)=>{const [x,y,z]=ecef(lat,lon,6378137,1/298.257223563),[rx,ry,rz]=R,Q=[T[0]+K*(x-rz*y+ry*z),T[1]+K*(rz*x+y-rx*z),T[2]+K*(-ry*x+rx*y+z)],[la,lo]=geo(...Q,a,f),th=n*(lo-L0)*r,rr=rh(la*r);return[150000.013+rr*Math.sin(th),5400088.438+r0-rr*Math.cos(th)]}})();
window.__L72=L72_47;

/* lecture de GeoTIFF (bandes, tuiles, sans compression, deflate, LZW, prédicteurs 2 et 3) */
function lzw47(src){const out=[];let dict=[],bits=9,pos=0,prev=null;const reset=()=>{dict=[];for(let i=0;i<256;i++)dict[i]=[i];dict[256]=null;dict[257]=null;bits=9};reset();
  const read=()=>{let v=0;for(let i=0;i<bits;i++){const B=src[(pos+i)>>3];if(B===undefined)return 257;v=(v<<1)|((B>>(7-((pos+i)&7)))&1)}pos+=bits;return v};
  for(;;){const c=read();if(c===257)break;if(c===256){reset();prev=null;continue}let w;if(c<dict.length&&dict[c])w=dict[c];else if(prev)w=prev.concat([prev[0]]);else break;for(const b of w)out.push(b);if(prev)dict.push(prev.concat([w[0]]));prev=w;
    if(dict.length+1>=(1<<bits)&&bits<12)bits++}return new Uint8Array(out)}
async function inflate47(u8){const ds=new DecompressionStream('deflate'),s=new Blob([u8]).stream().pipeThrough(ds);return new Uint8Array(await new Response(s).arrayBuffer())}
async function tiff47(buf){const dv=new DataView(buf),le=dv.getUint16(0)===0x4949,g16=o=>dv.getUint16(o,le),g32=o=>dv.getUint32(o,le);if(g16(2)!==42)throw new Error('réponse non TIFF');
  const ifd=g32(4),n=g16(ifd),T={},SZ={1:1,2:1,3:2,4:4,5:8,6:1,7:1,8:2,9:4,10:8,11:4,12:8};
  for(let i=0;i<n;i++){const o=ifd+2+i*12,tag=g16(o),ty=g16(o+2),cnt=g32(o+4),sz=(SZ[ty]||1)*cnt,vo=sz<=4?o+8:g32(o+8),v=[];
    for(let k=0;k<cnt&&k<100000;k++){const p=vo+k*(SZ[ty]||1);v.push(ty===3?g16(p):ty===4?g32(p):ty===8?dv.getInt16(p,le):ty===9?dv.getInt32(p,le):ty===11?dv.getFloat32(p,le):ty===12?dv.getFloat64(p,le):ty===5?g32(p)/g32(p+4):dv.getUint8(p))}T[tag]=ty===2?String.fromCharCode(...v).replace(/\0+$/,''):v}
  const W=T[256][0],H=T[257][0],bps=(T[258]||[32])[0],comp=(T[259]||[1])[0],spp=(T[277]||[1])[0],sf=(T[339]||[bps===32?3:1])[0],pred=(T[317]||[1])[0],Bp=bps/8;
  if(![1,5,8,32946].includes(comp))throw new Error('compression TIFF '+comp+' non lue');
  const tiled=!!T[322],tw=tiled?T[322][0]:W,th=tiled?T[323][0]:((T[278]||[H])[0]),offs=tiled?T[324]:T[273],cnts=tiled?T[325]:T[279],out=new Float32Array(W*H).fill(NaN),across=Math.ceil(W/tw);
  const rd=(u,p,be)=>{const d=new DataView(u.buffer,u.byteOffset+p,Bp),L=!be&&le;return sf===3?(Bp===4?d.getFloat32(0,L):d.getFloat64(0,L)):sf===2?(Bp===2?d.getInt16(0,L):Bp===4?d.getInt32(0,L):d.getInt8(0)):(Bp===2?d.getUint16(0,L):Bp===4?d.getUint32(0,L):d.getUint8(0))};
  for(let c=0;c<offs.length;c++){let u=new Uint8Array(buf,offs[c],cnts[c]);if(comp===5)u=lzw47(u);else if(comp===8||comp===32946)u=await inflate47(u);else u=new Uint8Array(u);
    const cx=tiled?(c%across)*tw:0,cy=tiled?Math.floor(c/across)*th:c*th,cw=tw,rows=Math.min(th,H-cy),rowB=cw*spp*Bp;let be=false;
    if(pred===3){be=true;const tmp=new Uint8Array(rowB);for(let y=0;y<rows;y++){const o=y*rowB;for(let i=spp;i<rowB;i++)u[o+i]=(u[o+i]+u[o+i-spp])&255;tmp.set(u.subarray(o,o+rowB));for(let x=0;x<cw*spp;x++)for(let b=0;b<Bp;b++)u[o+x*Bp+b]=tmp[b*cw*spp+x]}}
    for(let y=0;y<rows;y++){let acc=0;for(let x=0;x<cw;x++){const X=cx+x,Y=cy+y,p=(y*cw+x)*spp*Bp;if(p+Bp>u.length)break;let v=rd(u,p,be);if(pred===2){acc=(x?acc:0)+v;if(sf!==3&&Bp<4)acc=Bp===2?(sf===2?((acc<<16)>>16):acc&65535):acc&255;v=acc}if(X<W&&Y<H)out[Y*W+X]=v}}}
  const sc=T[33550],tp=T[33922],mt=T[34264],nd=T[42113]!=null?parseFloat(T[42113]):null;let x0,y0,sx,sy;
  if(sc&&tp){sx=sc[0];sy=sc[1];x0=tp[3]-tp[0]*sx;y0=tp[4]+tp[1]*sy}else if(mt){sx=mt[0];sy=-mt[5];x0=mt[3];y0=mt[7]}else throw new Error('géoréférence absente');
  return{W,H,data:out,x0,y0,sx,sy,nodata:nd}}
window.__tiff47=tiff47;

/* relief de Flandre (et Bruxelles si couvert) : une seule demande par modèle pour toute la zone */
let REL47=null;const VR47={};
async function vlaCov47(cov,box){const c=VR47[cov];if(c&&c.box[0]<=box[0]&&c.box[1]<=box[1]&&c.box[2]>=box[2]&&c.box[3]>=box[3])return c.r;if(c&&c.fail&&c.fail>Date.now()-60000)throw new Error('relief indisponible');
  const b=[Math.floor(box[0])-3,Math.floor(box[1])-3,Math.ceil(box[2])+3,Math.ceil(box[3])+3];if((b[2]-b[0])*(b[3]-b[1])>1.2e6)throw new Error('zone trop grande pour le relief');
  const base=`https://geo.api.vlaanderen.be/DHMV/wcs?service=WCS&version=2.0.1&request=GetCoverage&coverageId=DHMVII_${cov}_1m&format=image/tiff`;let last=null;
  for(const v of[`&subset=x(${b[0]},${b[2]})&subset=y(${b[1]},${b[3]})`,`&subset=X(${b[0]},${b[2]})&subset=Y(${b[1]},${b[3]})`,`&subset=E(${b[0]},${b[2]})&subset=N(${b[1]},${b[3]})`]){
    try{const rr=await tfetch47(base+v,25000);if(!rr.ok)throw new Error('HTTP '+rr.status);const r=await tiff47(await rr.arrayBuffer());VR47[cov]={box:b,r};return r}catch(e){last=e}}
  VR47[cov]={box:[0,0,0,0],fail:Date.now()};throw last||new Error('relief indisponible')}
function vlaAt47(r,lat,lon){const [X,Y]=L72_47(lat,lon),i=Math.floor((X-r.x0)/r.sx),j=Math.floor((r.y0-Y)/r.sy);if(i<0||j<0||i>=r.W||j>=r.H)return NaN;const v=r.data[j*r.W+i];return!isFinite(v)||v<-500||v>2000||(r.nodata!=null&&v===r.nodata)?NaN:v}
function boxOf47(lls,pad){const P=lls.map(p=>L72_47(p[0],p[1])),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);return[Math.min(...xs)-pad,Math.min(...ys)-pad,Math.max(...xs)+pad,Math.max(...ys)+pad]}
{const _pm=pixMany;pixMany=async function(base,lls,tick){if(REL47&&(base===MNS||base===MNT)&&lls.length){let out;try{const r=await vlaCov47(base===MNS?'DSM':'DTM',boxOf47(lls,2));out=lls.map(p=>vlaAt47(r,p[0],p[1]))}catch(e){out=lls.map(()=>NaN)}if(tick)tick(lls.length);return out}return _pm(base,lls,tick)}}
{const _px=pix;pix=async function(base,lat,lon){if(REL47&&(base===MNS||base===MNT))return(await pixMany(base,[[lat,lon]]))[0];return _px(base,lat,lon)}}

/* photos de Digitaal Vlaanderen (WMS) : infrarouge d’été pour le végétal, couleur pour l’IA */
async function vlaImg47(svc,layer,bb,res){const dLat=bb[2]-bb[0],dLon=bb[3]-bb[1],H=Math.min(900,Math.ceil(dLat*111320/(res||0.25))),W=Math.max(1,Math.min(1400,Math.round(H*dLon/dLat*Math.cos(bb[0]*Math.PI/180))));
  const u=`https://geo.api.vlaanderen.be/${svc}/wms?service=WMS&version=1.1.1&request=GetMap&layers=${layer}&styles=&srs=EPSG:4326&bbox=${bb[1].toFixed(7)},${bb[0].toFixed(7)},${bb[3].toFixed(7)},${bb[2].toFixed(7)}&width=${W}&height=${H}&format=image/png`;
  const img=await new Promise((ok,ko)=>{const im=new Image();im.crossOrigin='anonymous';const t=setTimeout(()=>ko(new Error('délai dépassé')),25000);im.onload=()=>{clearTimeout(t);ok(im)};im.onerror=()=>{clearTimeout(t);ko(new Error('image indisponible'))};im.src=u});
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,W,H);let d;try{d=x.getImageData(0,0,W,H).data}catch(e){const er=new Error('lecture des pixels refusée par le serveur');er.cors=1;throw er}
  let n=0,sm=0;for(let i=0;i<d.length;i+=4*41){sm+=d[i]+d[i+1]+d[i+2];n++}const mean=sm/n/3;if(mean>250||mean<3)throw new Error('image vide');return{W,H,bb,d,y:'20'+((layer.match(/(\d\d)VL/)||[])[1]||'')}}
{const _ip=irPair;irPair=async function(bb){if(!REL47)return _ip(bb);let last=null;for(const l of['OMZNIR24VL','OMZNIR21VL']){try{return{su:await vlaImg47('OMZ',l,bb),sp:null}}catch(e){last=e;if(e.cors)throw e}}throw last||new Error('indisponible')}}
{const _rc=rgbCanvas;rgbCanvas=async function(bb){const reg=regionKey();if(reg!=='vla'&&reg!=='bxl')return _rc(bb);let last=null;
  for(const [s,l] of[['OMZ','OMZRGB24VL'],['OMW','OMWRGB25VL'],['OMZ','OMZRGB21VL']]){try{const I=await vlaImg47(s,l,bb,0.2);const c=document.createElement('canvas');c.width=I.W;c.height=I.H;c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(I.d),I.W,I.H),0,0);return{c,I,svc:l}}catch(e){last=e;if(e.cors)throw e}}throw last||new Error('photo indisponible')}}

/* la détection choisit les sources selon la région, et charge le relief en une fois */
{const _dr49=detRun;detRun=async function(prog){const reg=regionKey();REL47=reg==='vla'||reg==='bxl'?'vla':null;
  if(REL47){try{const D=propDomain();if(D){const box=boxOf47(D,22);await Promise.allSettled([vlaCov47('DSM',box),vlaCov47('DTM',box)])}}catch(e){}}
  const L_=await _dr49(prog);if(REL47&&DET.grid)(DET.log||(DET.log=[])).push('relief de Flandre et Bruxelles mesuré en 2013-2015 : un arbre planté ou abattu depuis peut manquer ou rester ; la photo infrarouge de 2024 et l’IA le vérifient');return L_};if(window.__p31)window.__p31.detRun=detRun}

/* Bruxelles : bâtiments UrbIS (Région de Bruxelles-Capitale) ; relief DHMV II et photos de Digitaal Vlaanderen (couvrent Bruxelles) */
async function urbisQ47(bb){const j=await getJ(`https://geoservices-vector.irisnet.be/geoserver/urbisvector/wfs?service=WFS&version=2.0.0&request=GetFeature&typeNames=urbisvector:Buildings&outputFormat=application/json&srsName=EPSG:4326&count=400&bbox=${bb[0]},${bb[1]},${bb[2]},${bb[3]},urn:ogc:def:crs:EPSG::4326`,20000);
  const fix=c=>c[0]>40?[c[0],c[1]]:[c[1],c[0]];return(j.features||[]).filter(f=>f.geometry).map(f=>{const g=f.geometry,ring=g.type==='Polygon'?g.coordinates[0]:g.type==='MultiPolygon'?g.coordinates[0][0]:null;return ring&&ring.length>3?{pts:ring.slice(0,-1).map(fix),lbl:''}:null}).filter(Boolean)}

/* ================= v51 : clic droit (ou appui long) sur un élément de la carte : modifier, dupliquer, supprimer ================= */
const C51={el:null};
function ctxClose51(){if(C51.el){C51.el.remove();C51.el=null}document.removeEventListener('pointerdown',ctxOut51,true);document.removeEventListener('keydown',ctxKey51,true);window.removeEventListener('resize',ctxClose51);window.removeEventListener('scroll',ctxClose51)}
function ctxOut51(e){if(C51.el&&!C51.el.contains(e.target))ctxClose51()}
function ctxKey51(e){if(!C51.el)return;const B=[...C51.el.querySelectorAll('button:not(:disabled)')],i=B.indexOf(document.activeElement);
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();ctxClose51()}else if(e.key==='ArrowDown'){e.preventDefault();(B[(i+1)%B.length]||B[0]).focus()}else if(e.key==='ArrowUp'){e.preventDefault();(B[(i-1+B.length)%B.length]||B[0]).focus()}else if(e.key==='Tab'){e.preventDefault();(B[(i+(e.shiftKey?-1:1)+B.length)%B.length]||B[0]).focus()}}
function ctxShow51(x,y,html,on){ctxClose51();const m=document.createElement('div');m.className='ctx51';m.id='ctx51';m.setAttribute('role','menu');m.innerHTML=html;document.body.appendChild(m);C51.el=m;
  const r=m.getBoundingClientRect();m.style.left=Math.max(8,Math.min(x,innerWidth-r.width-8))+'px';m.style.top=Math.max(8,Math.min(y,innerHeight-r.height-8))+'px';
  m.addEventListener('click',e=>{const b=e.target.closest('button[data-c51]');if(!b||b.disabled)return;on(b.dataset.c51,b)});m.addEventListener('contextmenu',e=>e.preventDefault());
  setTimeout(()=>{if(C51.el!==m)return;document.addEventListener('pointerdown',ctxOut51,true);const f=m.querySelector('button:not(:disabled)');if(f)try{f.focus({preventScroll:true})}catch(e){}},0);
  document.addEventListener('keydown',ctxKey51,true);window.addEventListener('resize',ctxClose51);window.addEventListener('scroll',ctxClose51)}
const bt51=(a,ic,t,o)=>{o=o||{};return`<button type="button" role="menuitem" data-c51="${a}"${o.dis?' disabled':''}${o.cls?` class="${o.cls}"`:''}${o.tip?` title="${esc(o.tip)}"`:''}><span class="c51i" aria-hidden="true">${ic}</span><span class="c51t">${esc(t)}</span>${o.k?`<kbd>${o.k}</kbd>`:''}</button>`};
function ctxItem51(x,y,ll,h){const kind=h.k,id=h.i;let it=null;try{it=item36(kind,id)}catch(e){}if(!it){ctxClose51();return}
  let lock=false,ex=false,lay=false;try{lock=locked(kind,it)}catch(e){}try{ex=isExistItem(kind,it)}catch(e){}try{const c=kind==='obs'?'ex':cat40(kind,it);lay=LV41.lock.has(c)}catch(e){}
  const P=kind==='bed'?it.ll:it.pts,shape=!!(P&&P.length>1),curve=shape&&kind!=='obs'&&kind!=='fruits',dup=kind==='obs'||kind==='shapes',T=typeof KTAB!=='undefined'&&KTAB[kind];
  const typ=kind==='obs'&&typeof OBT!=='undefined'&&OBT[it.type]?OBT[it.type].l:kind==='shapes'?(it.kind==='obsLine'?'Mur, clôture ou haie existante':'Bâtiment ou zone existante'):(KN36[kind]||'Élément');
  const dis=lock||lay,why=lay?'Calque verrouillé dans l’atelier : déverrouillez-le d’abord':'Élément existant : passez à « 1. L’existant » pour le changer';
  let html=`<div class="c51h"><small>${esc(typ)} · ${ex?'existant':'nouvel aménagement'}</small><b>${esc(h.lab||typ)}</b></div>`;
  html+=bt51('ed','✏️',lock?'Voir la fiche':'Modifier les réglages');
  if(shape)html+=bt51('shape','⬡','Modifier la forme',{dis,tip:dis?why:''});
  if(curve)html+=bt51('curve','〰',it.smooth?'Revenir aux angles droits':'Arrondir en courbes',{dis,tip:dis?why:''});
  if(dup)html+=bt51('dup','⧉','Dupliquer',{dis,tip:dis?why:'',k:'Ctrl+C'});
  if(T&&!lock)html+=bt51('tab','↗',`Ouvrir l’onglet « ${T[1]} »`);
  if(lock)html+=bt51('exist','↩','Modifier l’existant');
  html+='<hr>'+bt51('del','🗑',lock?'Supprimer (depuis « L’existant »)':'Supprimer',{dis,cls:'dng',tip:dis?why:''});
  if(dis)html+=`<p class="c51n">${esc(why)}.</p>`;
  ctxShow51(x,y,html,a=>{ctxClose51();
    if(a==='ed'){try{edShow36()}catch(e){}openEditor(kind,id)}
    else if(a==='shape'){try{edShow36()}catch(e){}openEditor(kind,id);setTimeout(()=>{setEditing(true);toast('Déplacez les points sur la carte, ✥ pour déplacer, ⟳ pour tourner ; « Terminer la modification » pour finir.')},80)}
    else if(a==='curve')toggleCurve(kind,id);
    else if(a==='dup')dupItem(kind,it,null);
    else if(a==='tab'){try{applyTabs([...new Set([...curTabs(),T[0]])]);showTab(T[0],true)}catch(e){}}
    else if(a==='exist'){setPhase('exist');setTimeout(()=>ctxItem51(x,y,ll,h),250)}
    else if(a==='del')delItem(kind,id)})}
function ctxAt51(x,y,ll){let H=[];try{H=hits36(ll.lat,ll.lng)}catch(e){}if(!H.length)return false;
  if(H.length===1){ctxItem51(x,y,ll,H[0]);return true}
  ctxShow51(x,y,`<div class="c51h"><small>Plusieurs éléments ici</small><b>Lequel voulez-vous modifier ?</b></div>`+H.slice(0,8).map((h,j)=>bt51('h'+j,'›',h.lab)).join(''),a=>ctxItem51(x,y,ll,H[+a.slice(1)]));return true}
function ctxDraw51(x,y){const n=(S.drawPts||[]).length;
  ctxShow51(x,y,`<div class="c51h"><small>Tracé en cours</small><b>${n} point${n>1?'s':''} posé${n>1?'s':''}</b></div>`+bt51('fin','✓','Terminer la forme',{dis:n<2})+bt51('undo','↶','Retirer le dernier point',{dis:!n})+'<hr>'+bt51('stop','✕','Abandonner ce tracé',{cls:'dng'}),
    a=>{ctxClose51();if(a==='fin')finishShape();else if(a==='undo'){const b=$('#undoPt');if(b)b.click()}else if(a==='stop'){S.drawPts=[];try{drawTemp()}catch(e){}setMode('site')}})}
{const mc=document.getElementById('map'),llOf=e=>{try{return map.mouseEventToLatLng(e)}catch(err){return null}};
  const skip=e=>e.target.closest&&e.target.closest('.leaflet-control,.maptools,.drawbar,.ctx51,.lockfab,.layfloat,.at41open,.leaflet-popup');
  const open=(x,y,e)=>{const ll=llOf({clientX:x,clientY:y});if(!ll)return false;if((S.mode in SHAPE_MODES)&&(S.drawPts||[]).length){ctxDraw51(x,y);return true}return ctxAt51(x,y,ll)};
  if(mc){mc.addEventListener('contextmenu',e=>{if(skip(e))return;try{map.closePopup()}catch(err){}if(open(e.clientX,e.clientY,e))e.preventDefault()},true);
    let lp=null;mc.addEventListener('touchstart',e=>{if(e.touches.length!==1||skip(e)){lp=null;return}const t=e.touches[0],x=t.clientX,y=t.clientY;if(lp)clearTimeout(lp.t);
      lp={x,y,t:setTimeout(()=>{if(lp&&open(x,y)){lp.done=1;try{navigator.vibrate&&navigator.vibrate(15)}catch(err){}}},600)}},{passive:true});
    mc.addEventListener('touchmove',e=>{if(!lp)return;const t=e.touches[0];if(Math.hypot(t.clientX-lp.x,t.clientY-lp.y)>10){clearTimeout(lp.t);lp=null}},{passive:true});
    mc.addEventListener('touchend',e=>{if(!lp)return;clearTimeout(lp.t);if(lp.done&&e.cancelable)e.preventDefault();lp=null},{passive:false})}}
window.__ctx51={at:(lat,lng,x,y)=>ctxAt51(x||300,y||300,{lat,lng}),draw:(x,y)=>ctxDraw51(x||300,y||300),close:ctxClose51};
/* astuce affichée une seule fois, dès qu’un élément est sur la carte */
{const _ic51=itemsChanged;itemsChanged=function(...a){const r=_ic51.apply(this,a);try{if(!localStorage.getItem('plantania:tip51')&&document.querySelectorAll('#itemsList .itlink').length){localStorage.setItem('plantania:tip51','1');setTimeout(()=>toast('Astuce : clic droit (ou appui long sur téléphone) sur un élément de la carte pour le modifier, le dupliquer ou le supprimer.'),1500)}}catch(e){}return r}}

/* ================= v52 : sous la carte, en deux colonnes « L’existant » / « Mon aménagement », tout ce qui ne sert pas directement au dessin ================= */
const UM52=[['um52ex',['pm','det','fate','cons','site']],['um52am',['prop']],['um52full',['items']]];
let um52Raf=0;
function um52Build(){const w=$('#mapwrap');if(!w)return null;let u=$('#underMap52');if(u)return u;
  w.insertAdjacentHTML('afterend',`<section id="underMap52" class="um52" aria-label="Mon terrain : l’existant et mon aménagement" hidden>
   <div class="um52col" id="um52ex"><h3 class="um52h"><span class="um52n">1</span> L’existant</h3></div>
   <div class="um52col" id="um52am"><h3 class="um52h"><span class="um52n">2</span> Mon aménagement</h3><p class="um52e small" id="um52amE">Dessinez avec les outils de la carte, ou laissez le site proposer un emplacement pour vos envies. <button type="button" id="um52prop">✨ Proposer des aménagements</button></p></div>
   <div class="um52full" id="um52full"></div></section>`);
  u=$('#underMap52');new MutationObserver(()=>{if(um52Raf)return;um52Raf=requestAnimationFrame(()=>{um52Raf=0;try{immSync()}catch(e){}})}).observe(u,{subtree:true,attributes:true,attributeFilter:['hidden'],childList:true});return u}
function um52Place(){const on=!!($('#carte')&&$('#carte').classList.contains('immersive'));let u=$('#underMap52');
  if(!on){if(u){const b=$('#immBody');if(b)u.querySelectorAll('.imm-sec').forEach(d=>b.appendChild(d));u.hidden=true}return}
  u=um52Build();if(!u)return;
  UM52.forEach(([col,ids])=>{const C=$('#'+col);ids.forEach(id=>{const d=$('#imms-'+id);if(d&&d.parentNode!==C){C.appendChild(d);if(!d.dataset.um52){d.dataset.um52='1';d.open=id!=='site'}}})});
  const pr=$('#imms-prop'),E=$('#um52amE');if(E)E.hidden=!!(pr&&!pr.hidden);u.hidden=false}
{const _ia52=immApply;immApply=function(){_ia52();um52Place()}}
{const _is52=immSync;immSync=function(){_is52();if($('#immBody')&&[...$('#immBody').children].some(d=>UM52.some(([c,ids])=>ids.includes((d.id||'').replace('imms-','')))))um52Place();const pr=$('#imms-prop'),E=$('#um52amE');if(E)E.hidden=!!(pr&&!pr.hidden)}}
document.addEventListener('click',e=>{if(e.target.closest('#um52prop')){const g=$('#propGo');if(g)g.click()}});
setTimeout(um52Place,50);

/* ================= v53 : « Modifier mon jardin » / « Tout changer » : expliquer qu’il faut dessiner l’existant à enlever ================= */
function pmGuide53(m){if(!(m==='modify'||m==='redo'))return;let d=$('#pmGuide53');
  if(!d){document.body.insertAdjacentHTML('beforeend','<dialog class="dlg pmg53" id="pmGuide53" aria-labelledby="pmg53t"><div class="leghead"><h3 id="pmg53t"></h3><button type="button" class="welx" data-pg53="x" aria-label="Fermer">×</button></div><div id="pmg53b"></div></dialog>');d=$('#pmGuide53');
    d.addEventListener('click',e=>{const b=e.target.closest('[data-pg53]');if(!b)return;const a=b.dataset.pg53;d.close();
      if(a==='draw'){try{setPhase('exist')}catch(err){}const w=$('#mapwrap');if(w)w.scrollIntoView({block:'start',behavior:'smooth'});setTimeout(()=>toast('Choisissez un outil de « 1. L’existant » (arbre, haie, massif, terrasse, abri…) et dessinez ce qui est sur place aujourd’hui.'),400)}
      else if(a==='det'){try{detOpen(false)}catch(err){}const c=$('#detCard');if(c)setTimeout(()=>c.scrollIntoView({block:'center',behavior:'smooth'}),150)}})}
  let n=0;try{n=exList().filter(x=>!isBld(x.k,x.it)).length}catch(e){}
  $('#pmg53t').textContent=m==='redo'?'🔄 Tout changer':'✏️ Modifier mon jardin';
  $('#pmg53b').innerHTML=`<p><b>Dessinez d’abord sur la carte ce qui existe aujourd’hui et que vous voulez enlever${m==='modify'?' ou transformer':''}</b> : arbres, haies, massifs, pelouse, terrasse, allées, abri, clôture…</p>
   <p class="small">${m==='redo'?'Tout l’existant dessiné sera retiré, sauf les bâtiments et les arbres que vous gardez. Sans dessin, le site ne peut ni le retirer, ni en tenir compte, ni chiffrer la démolition.':'Ensuite, dans « Que devient l’existant ? », choisissez pour chaque élément : garder, transformer ou retirer. Ce qui n’est pas dessiné n’est ni retiré, ni chiffré.'}</p>
   <p class="pmg53n ${n?'ok':'no'}">${n?`Déjà dessiné : ${n} élément${n>1?'s':''} existant${n>1?'s':''} (hors bâtiments). Ajoutez ceux qui manquent.`:'Rien n’est encore dessiné dans l’existant (hors bâtiments).'}</p>
   <div class="chips"><button type="button" class="pri" data-pg53="draw">✏️ Dessiner l’existant</button><button type="button" data-pg53="det">🔎 Le détecter automatiquement</button><button type="button" data-pg53="x">Plus tard</button></div>`;
  if(d.showModal&&!d.open)d.showModal();else d.setAttribute('open','')}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#pmCard [data-pm]');if(!b)return;const m=b.dataset.pm;setTimeout(()=>pmGuide53(m),260)},true);

/* ================= v54 : valider l’existant incertain « à la Tinder » : une carte par élément, glisser à droite = garder, à gauche = écarter ================= */
const SW54={q:[],i:0,hist:[],hl:null,img:null};
{const _rc54=rgbCanvas;rgbCanvas=async function(bb){const r=await _rc54(bb);try{DET.rgb=r}catch(e){}return r}}
const unsure54=c=>c&&!c.sw54&&(c.on===false||(c.conf&&c.conf!=='sûr'));
function swSrc54(){try{if(DET.rgb&&DET.rgb.c&&DET.rgb.I)return{c:DET.rgb.c,I:DET.rgb.I,lab:'photo aérienne '+(DET.rgb.I.y||'')};
  const su=DET.NV&&DET.NV.su;if(su&&su.d){if(!su.__c54){const c=document.createElement('canvas');c.width=su.W;c.height=su.H;c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(su.d),su.W,su.H),0,0);su.__c54=c}return{c:su.__c54,I:su,lab:'photo infrarouge '+(su.y||'')+' (rouge = végétation)'}}}catch(e){}return null}
function swGeom54(c){if(c.pts&&c.pts.length)return c.pts;if(c.pt){const r=Math.max(1.5,(c.w||5)/2),mp=mPer(c.pt[0]),P=[];for(let k=0;k<20;k++){const a=k/20*2*Math.PI;P.push([c.pt[0]+Math.sin(a)*r/111320,c.pt[1]+Math.cos(a)*r/mp])}return P}return[]}
function swDraw54(cv,c){const x=cv.getContext('2d'),W=cv.width,H=cv.height,S_=swSrc54(),G=swGeom54(c);x.fillStyle='#2a3a2a';x.fillRect(0,0,W,H);if(!G.length)return'';
  const la=G.map(p=>p[0]),lo=G.map(p=>p[1]),cl=(Math.min(...la)+Math.max(...la))/2,cg=(Math.min(...lo)+Math.max(...lo))/2,mp=mPer(cl);
  const ext=Math.max(16,(Math.max(...la)-Math.min(...la))*111320+10,(Math.max(...lo)-Math.min(...lo))*mp+10),hm=ext*H/W>ext?ext:ext,span={lat:(ext*H/W)/111320,lon:ext/mp};
  const bb=[cl-span.lat/2,cg-span.lon/2,cl+span.lat/2,cg+span.lon/2],P=p=>[(p[1]-bb[1])/(bb[3]-bb[1])*W,(bb[2]-p[0])/(bb[2]-bb[0])*H];
  if(S_){const I=S_.I,sx=(bb[1]-I.bb[1])/(I.bb[3]-I.bb[1])*I.W,sy=(I.bb[2]-bb[2])/(I.bb[2]-I.bb[0])*I.H,sw=(bb[3]-bb[1])/(I.bb[3]-I.bb[1])*I.W,sh=(bb[2]-bb[0])/(I.bb[2]-I.bb[0])*I.H;try{x.drawImage(S_.c,sx,sy,sw,sh,0,0,W,H)}catch(e){}}
  x.lineWidth=3;x.strokeStyle='#FFD54A';x.setLineDash([7,5]);x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=4;x.beginPath();G.forEach((p,k)=>{const [a,b]=P(p);k?x.lineTo(a,b):x.moveTo(a,b)});if(c.cat!=='hedge')x.closePath();x.stroke();x.setLineDash([]);x.shadowBlur=0;
  const sc=W/ext,len=Math.pow(10,Math.floor(Math.log10(ext/3))),bl=(ext/3>=5*len?5*len:ext/3>=2*len?2*len:len)*sc;x.fillStyle='rgba(0,0,0,.55)';x.fillRect(8,H-24,bl+40,18);x.fillStyle='#fff';x.fillRect(12,H-14,bl,3);x.font='11px Figtree,sans-serif';x.fillText(`${Math.round(bl/sc)} m`,16+bl,H-10);
  return S_?S_.lab:'pas de photo disponible : seul le contour est montré'}
function swHi54(c){try{if(!SW54.hl)SW54.hl=L.layerGroup().addTo(map);SW54.hl.clearLayers();const G=swGeom54(c);if(!G.length)return;const o={color:'#FFD54A',weight:4,dashArray:'8 6',fill:c.cat!=='hedge',fillOpacity:.15};
  (c.cat==='hedge'?L.polyline(G,o):L.polygon(G,o)).addTo(SW54.hl);if(map.fitBounds)map.fitBounds(L.latLngBounds(G),{padding:[80,80],maxZoom:20})}catch(e){}}
function swWhy54(c){const w=[];if(c.conf&&c.conf!=='sûr')w.push(`confiance : ${c.conf}`);if(c.vis)w.push(c.vis);if(c.src)w.push(`source : ${c.src}`);return w.join(' · ')}
function swOpen54(){const q=DET.list.map((c,i)=>i).filter(i=>unsure54(DET.list[i]));if(!q.length){toast('Aucun élément incertain : tout est déjà sûr.');return}
  SW54.q=q;SW54.i=0;SW54.hist=[];let d=$('#sw54');if(d)d.remove();
  document.body.insertAdjacentHTML('beforeend',`<div class="sw54" id="sw54" role="dialog" aria-label="Valider l’existant détecté, un élément à la fois"><div class="sw54top"><b>Est-ce bien là ?</b><span id="sw54n" class="small"></span><button type="button" class="welx" data-sw="x" aria-label="Fermer">×</button></div><div id="sw54body"></div></div>`);
  const m=$('#mapwrap');if(m)m.scrollIntoView({block:'start',behavior:'smooth'});swShow54()}
function swShow54(){const B=$('#sw54body');if(!B)return;const n=SW54.q.length;
  if(SW54.i>=n){try{SW54.hl&&SW54.hl.clearLayers()}catch(e){}const kept=SW54.hist.filter(h=>h.v).length,drop=SW54.hist.length-kept,on=DET.list.filter(c=>c.on).length;$('#sw54n').textContent='';
    B.innerHTML=`<div class="sw54end"><p class="sw54big">✓ Terminé</p><p>${kept} gardé${kept>1?'s':''}, ${drop} écarté${drop>1?'s':''}.</p><div class="chips"><button type="button" class="pri" data-sw="add"${on?'':' disabled'}>Ajouter ${on} élément${on>1?'s':''} à l’existant</button>${SW54.hist.length?'<button type="button" data-sw="undo">↶ Revenir au dernier</button>':''}<button type="button" data-sw="x">Fermer</button></div></div>`;return}
  const c=DET.list[SW54.q[SW54.i]];$('#sw54n').textContent=`${SW54.i+1} / ${n}`;
  B.innerHTML=`<div class="sw54card" id="sw54card" tabindex="0" aria-describedby="sw54h"><span class="sw54lab yes" aria-hidden="true">GARDER ✓</span><span class="sw54lab no" aria-hidden="true">✕ ÉCARTER</span>
    <canvas width="360" height="220" aria-hidden="true"></canvas><p class="sw54src small"></p>
    <div class="sw54b"><span class="deti" aria-hidden="true">${DCAT[c.cat]?DCAT[c.cat][0]:'•'}</span><span><b>${c.n}. ${esc(c.name)}</b><small>${esc(detMeta(c))}</small></span></div><p class="sw54why small">${esc(swWhy54(c))}</p></div>
   <div class="sw54act"><button type="button" class="sw54no" data-sw="no" aria-label="Écarter ${esc(c.name)}">✕<span>Écarter</span></button><button type="button" class="sw54u" data-sw="undo"${SW54.hist.length?'':' disabled'} aria-label="Revenir à l’élément précédent">↶</button><button type="button" class="sw54yes" data-sw="yes" aria-label="Garder ${esc(c.name)}">✓<span>Garder</span></button></div>
   <p class="small sw54h" id="sw54h">Glissez la carte vers la droite pour garder, vers la gauche pour écarter. Clavier : → garder, ← écarter, Retour arrière pour revenir.</p>`;
  const cv=B.querySelector('canvas');B.querySelector('.sw54src').textContent=swDraw54(cv,c);swHi54(c);swDrag54($('#sw54card'));try{$('#sw54card').focus({preventScroll:true})}catch(e){}}
function swDecide54(v){const n=SW54.q.length;if(SW54.i>=n)return;const k=SW54.q[SW54.i],c=DET.list[k];SW54.hist.push({k,prev:c.on,v});c.on=v;c.sw54=1;if(v&&c.conf!=='sûr')c.conf='vérifié';SW54.i++;try{detDraw();detList()}catch(e){}
  const card=$('#sw54card');if(card){card.style.transition='transform .22s ease-in, opacity .22s';card.style.transform=`translateX(${v?420:-420}px) rotate(${v?18:-18}deg)`;card.style.opacity='0';setTimeout(swShow54,200)}else swShow54()}
function swUndo54(){const h=SW54.hist.pop();if(!h)return;const c=DET.list[h.k];c.on=h.prev;delete c.sw54;SW54.i=Math.max(0,SW54.i-1);try{detDraw();detList()}catch(e){}swShow54()}
function swClose54(){const d=$('#sw54');if(d)d.remove();try{SW54.hl&&SW54.hl.clearLayers()}catch(e){}}
function swDrag54(card){if(!card)return;let x0=null,dx=0,id=null;const yes=card.querySelector('.yes'),no=card.querySelector('.no');
  card.addEventListener('pointerdown',e=>{if(e.button)return;x0=e.clientX;dx=0;id=e.pointerId;try{card.setPointerCapture(id)}catch(err){}card.style.transition='none'});
  card.addEventListener('pointermove',e=>{if(x0==null)return;dx=e.clientX-x0;card.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`;const t=Math.min(1,Math.abs(dx)/110);yes.style.opacity=dx>0?t:0;no.style.opacity=dx<0?t:0});
  const end=()=>{if(x0==null)return;x0=null;if(Math.abs(dx)>=110)swDecide54(dx>0);else{card.style.transition='transform .2s';card.style.transform='';yes.style.opacity=0;no.style.opacity=0}};
  card.addEventListener('pointerup',end);card.addEventListener('pointercancel',end)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sw]');if(!b)return;const a=b.dataset.sw;
  if(a==='yes')swDecide54(true);else if(a==='no')swDecide54(false);else if(a==='undo')swUndo54();else if(a==='x')swClose54();else if(a==='add'){swClose54();const d=$('#detAdd');if(d&&!d.disabled)d.click()}else if(a==='open')swOpen54()});
document.addEventListener('keydown',e=>{if(!$('#sw54')||e.target.closest('input,select,textarea'))return;if(e.key==='ArrowRight'){e.preventDefault();swDecide54(true)}else if(e.key==='ArrowLeft'){e.preventDefault();swDecide54(false)}else if(e.key==='Backspace'){e.preventDefault();swUndo54()}else if(e.key==='Escape'){swClose54()}});
/* bouton dans la détection, et ouverture automatique à la fin de la détection (et de la vérification par l’IA) */
{const _dl54=detList;detList=function(){_dl54();const box=$('#detList');if(!box)return;const n=DET.list.filter(unsure54).length;let b=$('#sw54go');
  if(n){if(!b){box.insertAdjacentHTML('afterbegin','<div class="sw54go" id="sw54go"></div>');b=$('#sw54go')}b.innerHTML=`<span><b>${n} élément${n>1?'s':''} incertain${n>1?'s':''}</b> : validez-les un par un, en glissant à droite ou à gauche.</span><button type="button" class="pri" data-sw="open">👆 Trier</button>`}else if(b)b.remove()}}
{const _dg54=detGo;detGo=async function(){await _dg54();try{if(DET.list&&DET.list.some(unsure54)&&$('#detCard')&&!$('#detCard').hidden)setTimeout(swOpen54,300)}catch(e){}}}
window.__sw54={open:swOpen54,yes:()=>swDecide54(true),no:()=>swDecide54(false),undo:swUndo54,close:swClose54};

/* ================= v54 : détection en deux temps : 1. le construit (maison, abris, terrasses, allées), 2. le végétal (arbres, haies) ================= */
window.DST54=null;
const BUILT54=c=>c.cat==='bat'||c.cat==='path'||c.cat==='fence',VEG54=c=>c.cat==='tree'||c.cat==='hedge'||c.cat==='shrub';
function stageHead54(){const c=$('#detCard');if(!c)return;let h=$('#dst54');const st=window.DST54;if(!st){if(h)h.remove();return}
  if(!h){const hd=c.querySelector('.dethead');if(!hd)return;hd.insertAdjacentHTML('afterend','<div class="dst54" id="dst54" role="group" aria-label="Étapes de la détection"></div>');h=$('#dst54')}
  h.innerHTML=`<ol class="dst54s"><li class="${st==='built'?'on':'done'}"><span>1</span> Le construit <small>maison, abris, terrasses, allées</small></li><li class="${st==='veg'?'on':''}"><span>2</span> Le végétal <small>arbres, haies</small></li></ol>${st==='built'?'<p class="small">Validez d’abord le construit : il servira à ne pas confondre un toit ou une terrasse avec un arbre à l’étape 2.</p><button type="button" data-ds54="skip">Passer au végétal sans rien ajouter →</button>':'<p class="small">Le construit est connu : arbres et haies sont cherchés en dehors.</p>'}`;
  const a=$('#detAdd');if(a&&st==='built'){const n=DET.list.filter(x=>x.on).length;a.textContent=n?`Ajouter ${n} élément${n>1?'s':''} et passer au végétal →`:'Passer au végétal →';a.disabled=false}}
{const _dl=detList;detList=function(){_dl();stageHead54()}}
/* la détection garde tout, mais ne montre d’abord que le construit */
{const _dr54=detRun;detRun=async function(prog){const L=await _dr54(prog);if(!DET.two54){window.DST54=null;return L}
  DET.veg54=L.filter(VEG54);const B=L.filter(c=>!VEG54(c));if(!B.length){window.DST54='veg';DET.veg54=null;return L.filter(VEG54).map((c,i)=>({...c,n:i+1}))}
  window.DST54='built';return B.map((c,i)=>({...c,n:i+1}))};if(window.__p31)window.__p31.detRun=detRun}
{const _dg=detGo;detGo=async function(){DET.two54=true;try{await _dg()}finally{DET.two54=false}stageHead54()}}
/* l’IA ne travaille que sur l’étape en cours */
{const _da=detAI;detAI=async function(){const st=window.DST54;await _da();if(!st)return;const n0=DET.list.length;DET.list=DET.list.filter(c=>st==='built'?!VEG54(c):!BUILT54(c));if(DET.list.length!==n0){try{detDraw();detList()}catch(e){}}stageHead54()}}
async function vegStage54(){const acc=(S.shapes||[]).filter(s=>s.kind==='obsPoly').map(s=>s.pts).concat((S.paths||[]).map(p=>p.pts)).filter(P=>P&&P.length>2);
  const inB=p=>acc.some(P=>{try{return inPolyLL(p,P)}catch(e){return false}});
  let V=(DET.veg54||[]).filter(c=>{if(c.cat==='tree')return!inB(c.pt);if(c.cat==='hedge'){const S_=lineSamples47(c.pts,1);return S_.filter(inB).length<S_.length*0.5}return true});
  window.DST54='veg';DET.veg54=null;DET.list=V.map((c,i)=>({...c,n:i+1}));try{detDraw();detList()}catch(e){}stageHead54();
  const m=$('#detAImsg');if(aiReady()&&['wal','vla','bxl'].includes(regionKey())){if(m)m.textContent='🤖 L’IA vérifie maintenant les arbres et les haies sur la photo aérienne…';try{await detAI()}catch(e){}}
  try{detDraw();detList()}catch(e){}if(DET.list.some(unsure54))setTimeout(swOpen54,300);else if(!DET.list.length)toast('Aucun arbre ni haie nettement visible : dessinez-les vous-même si besoin.')}
document.addEventListener('click',e=>{const b=e.target.closest('#detAdd,[data-ds54]');if(!b||window.DST54!=='built')return;e.preventDefault();e.stopImmediatePropagation();
  const L_=b.id==='detAdd'?DET.list.filter(c=>c.on):[];if(L_.length){if(curPhase()!=='exist'){S.phase='exist';applyPhase()}const n=detAccept(L_);toast(`${n} élément${n>1?'s':''} construit${n>1?'s':''} ajouté${n>1?'s':''} à l’existant. Étape 2 : le végétal.`)}
  vegStage54()},true);
/* fermer la détection remet à zéro les étapes */
document.addEventListener('click',e=>{const b=e.target.closest('#detCard [data-dx="close"]');if(b){window.DST54=null;DET.veg54=null}},true);
document.addEventListener('click',e=>{const b=e.target.closest('#detAdd');if(b&&window.DST54==='veg')setTimeout(()=>{window.DST54=null},0)});

/* ================= v54 : « Décrire mon projet » : les envies comprises par l’assistant s’affichent dans « Mes envies » ================= */
function envSys54(){try{return `\nSi la personne exprime des envies, ajoute aussi dans ACTIONS : "envies" (liste de clés parmi : ${WANTS.map(w=>w[0]+' = '+w[1]).join(' ; ')}), "qui" (liste parmi kids, pets, bio, senior), "entretien" ("low","mid","high"), "arrosage" ("ok","auto","none"), "realisation" ("me","pro"), "budget" ("s" moins de 500 €, "m" 500 à 3 000 €, "l" plus). N’ajoute une envie que si la personne la demande clairement, jamais si elle la refuse ou hésite.`}catch(e){return''}}
function envFromActs54(a){if(!a||typeof a!=='object')return[];const r={want:Array.isArray(a.envies)?a.envies.filter(k=>WANTS.some(w=>w[0]===k)):[],who:Array.isArray(a.qui)?a.qui:[]};
  if(a.entretien)r.care=a.entretien;if(a.arrosage)r.water=a.arrosage;if(a.realisation)r.diy=a.realisation;if(a.budget)r.budget=a.budget;
  if(!r.want.length&&!r.who.length&&!r.care&&!r.water&&!r.diy&&!r.budget)return[];const before=new Set(S.want);envApply(r,'ia');return r.want.filter(k=>!before.has(k)).map(k=>WANTS.find(w=>w[0]===k)[1])}
function envNote54(added){if(!added.length)return'';try{toast(`Ajouté à « Mes envies » : ${added.join(', ')}.`)}catch(e){}return`envies ajoutées à « Mes envies » : ${added.join(', ')}`}
{const _aa54=applyActions;applyActions=function(a){const done=_aa54(a);try{const n=envNote54(envFromActs54(a));if(n)done.push(n)}catch(e){}return done}}
{const _la54=localAssistant;localAssistant=function(t){let out=_la54(t);try{const before=new Set(S.want),r=envParse(t);if(r.want.length||r.who.length){envApply(r,'kw');const added=r.want.filter(k=>!before.has(k)).map(k=>WANTS.find(w=>w[0]===k)[1]);const n=envNote54(added);if(n)out+='\n\n✔ '+n.charAt(0).toUpperCase()+n.slice(1)+'.'}}catch(e){}return out}}
try{TOXG.push('Pulsatilla','Lamprocapnos')}catch(e){}

/* ================= v56 : comptes (Supabase) : compte gratuit, sauvegarde en ligne, partie pro réservée, statistiques d’usage avec accord ================= */
/* L’URL et la clé publique (publishable) de Supabase sont faites pour être publiques : la sécurité repose sur les règles RLS de la base. */
const SUPA55={url:'https://dvhvlblbzzvmflkzlubq.supabase.co',key:'sb_publishable_qrXAbp2rMy2Apbr-sclaCA_3TyLkUrY'};
const ACC={user:null,prof:null,sess:null,busy:false,pending:null,q:[],bkT:0,bkAt:0};
const gate55=()=>!!(SUPA55.url&&SUPA55.key);
const logged55=()=>!!(ACC.sess&&ACC.user);
function sessLoad55(){try{const s=JSON.parse(localStorage.getItem('plantania:auth')||'null');if(s&&s.access_token){ACC.sess=s;ACC.user=s.user||null}}catch(e){}}
function sessSave55(s){ACC.sess=s;ACC.user=s?s.user:null;try{s?localStorage.setItem('plantania:auth',JSON.stringify(s)):localStorage.removeItem('plantania:auth')}catch(e){}}
async function sb55(path,o){o=o||{};const h={'apikey':SUPA55.key,'content-type':'application/json',...(o.h||{})};if(o.auth!==false&&ACC.sess&&ACC.sess.access_token)h.authorization='Bearer '+ACC.sess.access_token;
  const r=await fetch(SUPA55.url.replace(/\/$/,'')+path,{method:o.m||'GET',headers:h,body:o.b!=null?JSON.stringify(o.b):undefined,keepalive:!!o.keep});const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch(e){}
  if(!r.ok){const msg=(j&&(j.msg||j.error_description||j.message||j.error))||('HTTP '+r.status);const er=new Error(msg);er.status=r.status;er.code=j&&(j.error_code||j.code);throw er}return j}
function sessFrom55(j){return{access_token:j.access_token,refresh_token:j.refresh_token,expires_at:Date.now()+((j.expires_in||3600)-60)*1000,user:j.user?{id:j.user.id,email:j.user.email,meta:j.user.user_metadata||{}}:null}}
async function fresh55(){if(!ACC.sess)return false;if(ACC.sess.expires_at>Date.now())return true;try{const j=await sb55('/auth/v1/token?grant_type=refresh_token',{m:'POST',b:{refresh_token:ACC.sess.refresh_token},auth:false});sessSave55(sessFrom55(j));return true}catch(e){if(e.status===400||e.status===401){sessSave55(null);accRender55()}return false}}
const redir55=()=>location.origin+location.pathname;
function errFr55(e){const m=String(e&&e.message||e||'');if(/invalid login|invalid_credentials|invalid grant/i.test(m))return'Adresse e-mail ou mot de passe incorrect.';if(/not confirmed/i.test(m))return'Adresse e-mail pas encore confirmée : ouvrez le lien reçu par e-mail.';if(/already registered|already exists|user_already_exists/i.test(m))return'Un compte existe déjà avec cette adresse : connectez-vous, ou utilisez « Mot de passe oublié ».';if(/password/i.test(m)&&/(short|least|weak)/i.test(m))return'Mot de passe trop faible : au moins 8 caractères, avec des lettres et des chiffres.';if(/rate limit|too many/i.test(m))return'Trop d’essais : réessayez dans quelques minutes.';if(/fetch|network/i.test(m))return'Connexion impossible au service des comptes : vérifiez votre connexion internet.';return m}
/* --- profil, sauvegarde en ligne, journal d’usage --- */
async function profLoad55(){if(!logged55())return;try{await fresh55();const j=await sb55(`/rest/v1/profiles?id=eq.${ACC.user.id}&select=*`);ACC.prof=(j&&j[0])||{account_type:(ACC.user.meta||{}).account_type||'pub',consent_usage:false};sb55(`/rest/v1/profiles?id=eq.${ACC.user.id}`,{m:'PATCH',b:{last_seen:new Date().toISOString(),lang:typeof LANG!=='undefined'?LANG:'fr'},h:{prefer:'return=minimal'}}).catch(()=>{})}catch(e){ACC.prof=ACC.prof||{account_type:'pub',consent_usage:false}}}
async function profSet55(p){await fresh55();await sb55(`/rest/v1/profiles?id=eq.${ACC.user.id}`,{m:'PATCH',b:p,h:{prefer:'return=minimal'}});ACC.prof={...ACC.prof,...p}}
async function gz55(s){const cs=new CompressionStream('gzip'),b=await new Response(new Blob([s]).stream().pipeThrough(cs)).arrayBuffer(),u=new Uint8Array(b);let o='';for(let i=0;i<u.length;i+=0x8000)o+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(o)}
async function ungz55(b64){const u=Uint8Array.from(atob(b64),c=>c.charCodeAt(0)),ds=new DecompressionStream('gzip');return await new Response(new Blob([u]).stream().pipeThrough(ds)).text()}
function bkPayload55(){const d=backupData();Object.keys(d.items).forEach(k=>{if(/^plantania:(ph:|auth$)/.test(k))delete d.items[k]});return d}
async function bkPush55(){if(!logged55())return;try{await fresh55();const d=bkPayload55(),n=Object.keys(d.items).filter(k=>k.startsWith('plantania:p:')).length,data=await gz55(JSON.stringify(d));
    await sb55('/rest/v1/backups?on_conflict=user_id',{m:'POST',b:{user_id:ACC.user.id,updated_at:new Date().toISOString(),projects:n,bytes:data.length,data},h:{prefer:'resolution=merge-duplicates,return=minimal'}});ACC.bkAt=Date.now();accStatus55(`☁ ${n} projet${n>1?'s':''} sauvegardé${n>1?'s':''} en ligne.`)}
  catch(e){accStatus55('Sauvegarde en ligne impossible pour l’instant : '+errFr55(e))}}
function bkSoon55(){if(!logged55())return;clearTimeout(ACC.bkT);ACC.bkT=setTimeout(bkPush55,20000)}
async function bkPull55(){if(!logged55())return 0;try{await fresh55();const j=await sb55(`/rest/v1/backups?user_id=eq.${ACC.user.id}&select=data,projects,updated_at`);if(!j||!j[0]||!j[0].data)return 0;const txt=await ungz55(j[0].data);restoreBackup(new File([txt],'plantania-en-ligne.json',{type:'application/json'}));return j[0].projects||0}catch(e){accStatus55('Récupération des projets en ligne impossible : '+errFr55(e));return 0}}
function track55(kind,detail){if(!gate55()||!logged55()||!ACC.prof||!ACC.prof.consent_usage)return;ACC.q.push({user_id:ACC.user.id,kind:String(kind).slice(0,40),detail:detail==null?null:String(detail).slice(0,200),account_type:typeof AUD!=='undefined'?AUD:null,lang:typeof LANG!=='undefined'?LANG:null});if(ACC.q.length>=20)flush55()}
async function flush55(keep){if(!ACC.q.length||!logged55())return;const b=ACC.q.splice(0,ACC.q.length);try{if(!keep)await fresh55();await sb55('/rest/v1/usage_events',{m:'POST',b,h:{prefer:'return=minimal'},keep:!!keep})}catch(e){}}
setInterval(()=>flush55(),30000);addEventListener('pagehide',()=>flush55(true));
/* --- connexion, inscription, mot de passe --- */
async function signIn55(email,pw){const j=await sb55('/auth/v1/token?grant_type=password',{m:'POST',b:{email,password:pw},auth:false});sessSave55(sessFrom55(j));await afterLogin55('connexion')}
async function signUp55(email,pw,meta){const j=await sb55('/auth/v1/signup?redirect_to='+encodeURIComponent(redir55()),{m:'POST',b:{email,password:pw,data:meta},auth:false});if(j&&j.access_token){sessSave55(sessFrom55(j));await afterLogin55('inscription');return'in'}return'mail'}
async function recover55(email){await sb55('/auth/v1/recover?redirect_to='+encodeURIComponent(redir55()),{m:'POST',b:{email},auth:false})}
async function signOut55(){try{await flush55();await bkPush55();await sb55('/auth/v1/logout',{m:'POST'})}catch(e){}sessSave55(null);ACC.prof=null;if(typeof AUD!=='undefined'&&AUD==='pro')try{setAud('pub',true)}catch(e){}gateApply55();accRender55();toast('Vous êtes déconnecté. Vos projets restent aussi dans ce navigateur.')}
async function afterLogin55(how){await profLoad55();track55(how);const n=await bkPull55();await bkPush55();gateApply55();accRender55();
  const p=ACC.pending;ACC.pending=null;if(p==='pro'){if(ACC.prof&&ACC.prof.account_type!=='pro'){try{await profSet55({account_type:'pro'})}catch(e){}}try{setAud('pro')}catch(e){}}
  toast(`Bienvenue ${ACC.user.email} !${n?` ${n} projet${n>1?'s':''} récupéré${n>1?'s':''} depuis votre compte.`:''}`)}
async function hashAuth55(){const h=location.hash;if(!/access_token=|error_description=/.test(h))return;const q=new URLSearchParams(h.slice(1));history.replaceState(null,'',location.pathname+location.search);
  if(q.get('error_description')){setTimeout(()=>accOpen55('login',null,q.get('error_description').replace(/\+/g,' ')),400);return}
  const s={access_token:q.get('access_token'),refresh_token:q.get('refresh_token'),expires_at:Date.now()+((+q.get('expires_in')||3600)-60)*1000,user:null};sessSave55(s);
  try{const u=await sb55('/auth/v1/user');sessSave55({...s,user:{id:u.id,email:u.email,meta:u.user_metadata||{}}})}catch(e){sessSave55(null);return}
  if(q.get('type')==='recovery'){setTimeout(()=>accOpen55('reset'),300);return}
  await afterLogin55(q.get('type')==='signup'?'inscription':'connexion')}
/* --- interface --- */
const WHY55={pro:'La partie professionnelle est réservée aux comptes. Le compte professionnel est gratuit.',res:'Créez votre compte gratuit pour voir tout le détail de vos résultats : plans, plantes, quantités, budget détaillé.',ent:'Créez votre compte gratuit pour obtenir le plan d’entretien mois par mois et le calendrier.',exp:'Créez votre compte gratuit pour télécharger le rapport (PDF, Word), la liste de plantation et le calendrier.',ia:'Les fonctions d’intelligence artificielle sont réservées aux comptes gratuits.'};
function accStatus55(t){const s=$('#acc55st');if(s)s.textContent=t}
function accBtn55(){if(!gate55())return;let b=$('#acc55');if(!b){const m=$('#menuBtn')||document.querySelector('.hmenu button:last-of-type');const host=document.querySelector('.hmenu');if(!host)return;host.insertAdjacentHTML('afterbegin','<button type="button" id="acc55" class="acc55b"></button>');b=$('#acc55')}
  b.textContent=logged55()?'👤 Mon compte':'👤 Se connecter';b.title=logged55()?ACC.user.email:'Créer un compte gratuit ou se connecter'}
function accRender55(){accBtn55();const d=$('#acc55dlg');if(d&&d.open)accView55(d.dataset.v||'account')}
function accOpen55(v,why,err){if(!gate55())return;let d=$('#acc55dlg');if(!d){document.body.insertAdjacentHTML('beforeend','<dialog class="dlg acc55d" id="acc55dlg" aria-labelledby="acc55t"><div class="leghead"><h3 id="acc55t">Mon compte</h3><button type="button" class="welx" data-a55="x" aria-label="Fermer">×</button></div><div id="acc55b"></div></dialog>');d=$('#acc55dlg');
    d.addEventListener('click',accClick55);d.addEventListener('submit',accSubmit55);d.addEventListener('close',()=>{if(!logged55())ACC.pending=ACC.pending==='pro'?null:ACC.pending})}
  d.dataset.why=why||'';accView55(logged55()?(v==='reset'?'reset':'account'):(v||'signup'),err);if(!d.open){d.showModal?d.showModal():d.setAttribute('open','')}}
function accView55(v,err){const d=$('#acc55dlg'),B=$('#acc55b');if(!d||!B)return;d.dataset.v=v;const why=d.dataset.why?`<p class="acc55why">${esc(WHY55[d.dataset.why]||'')}</p>`:'',e=err?`<p class="acc55err" role="alert">${esc(err)}</p>`:'';
  const pwF=(id,ac)=>`<label>Mot de passe<input type="password" id="${id}" autocomplete="${ac}" minlength="8" required></label>`;
  if(v==='signup'){$('#acc55t').textContent='Créer un compte gratuit';B.innerHTML=`${why}${e}<form data-f55="signup" class="acc55f"><label>Adresse e-mail<input type="email" id="a55em" autocomplete="email" required></label>${pwF('a55pw','new-password')}<small>Au moins 8 caractères.</small>
     <fieldset class="acc55ty"><legend>Je suis</legend><label><input type="radio" name="a55ty" value="pub"${d.dataset.why==='pro'?'':' checked'}> un particulier</label><label><input type="radio" name="a55ty" value="pro"${d.dataset.why==='pro'?' checked':''}> un professionnel (paysagiste, entrepreneur…)</label></fieldset>
     <label class="chk"><input type="checkbox" id="a55us"> J’accepte que mon utilisation du site (étapes, fonctions utilisées) soit enregistrée pour l’améliorer. <span class="small">(facultatif, modifiable à tout moment)</span></label>
     <label class="chk"><input type="checkbox" id="a55cg" required> J’accepte les <a href="#conditions-utilisation" data-a55="cgu">conditions d’utilisation</a> et j’ai lu la <a href="#confidentialite" data-a55="priv">politique de confidentialité</a>.</label>
     <button type="submit" class="pri">Créer mon compte gratuit</button></form><p class="small">Déjà un compte ? <button type="button" class="lnk" data-a55="login">Se connecter</button></p>`}
  else if(v==='login'){$('#acc55t').textContent='Se connecter';B.innerHTML=`${why}${e}<form data-f55="login" class="acc55f"><label>Adresse e-mail<input type="email" id="a55em" autocomplete="email" required></label>${pwF('a55pw','current-password')}<button type="submit" class="pri">Se connecter</button></form>
     <p class="small"><button type="button" class="lnk" data-a55="forgot">Mot de passe oublié ?</button> · Pas encore de compte ? <button type="button" class="lnk" data-a55="signup">Créer un compte gratuit</button></p>`}
  else if(v==='forgot'){$('#acc55t').textContent='Mot de passe oublié';B.innerHTML=`${e}<form data-f55="forgot" class="acc55f"><label>Adresse e-mail du compte<input type="email" id="a55em" autocomplete="email" required></label><button type="submit" class="pri">Recevoir un lien</button></form><p class="small"><button type="button" class="lnk" data-a55="login">← Retour</button></p>`}
  else if(v==='sent'){$('#acc55t').textContent='Vérifiez vos e-mails';B.innerHTML=`<p class="acc55ok">📧 ${esc(d.dataset.msg||'Un e-mail vient de vous être envoyé.')}</p><p class="small">Pensez à regarder dans les courriers indésirables. Le lien ramène ici et vous connecte.</p><div class="chips"><button type="button" data-a55="login">Se connecter</button><button type="button" data-a55="x">Fermer</button></div>`}
  else if(v==='reset'){$('#acc55t').textContent='Nouveau mot de passe';B.innerHTML=`${e}<form data-f55="reset" class="acc55f">${pwF('a55pw','new-password')}<button type="submit" class="pri">Enregistrer</button></form>`}
  else{const p=ACC.prof||{},pro=p.account_type==='pro';$('#acc55t').textContent='Mon compte';
    B.innerHTML=`${e}<p><b>${esc(ACC.user.email)}</b><br><span class="small">Compte ${pro?'professionnel':'particulier'} gratuit</span></p>
     <div class="chips">${pro?'':'<button type="button" data-a55="topro">Passer en compte professionnel (gratuit)</button>'}<button type="button" data-a55="bk">☁ Sauvegarder mes projets en ligne</button><button type="button" data-a55="pull">⬇ Récupérer mes projets en ligne</button></div>
     <p class="small" id="acc55st">${ACC.bkAt?'Dernière sauvegarde en ligne : '+new Date(ACC.bkAt).toLocaleString():'Vos projets sont sauvegardés en ligne automatiquement après chaque modification.'}</p>
     <label class="chk"><input type="checkbox" id="a55us2"${p.consent_usage?' checked':''}> Mon utilisation du site peut être enregistrée pour l’améliorer (facultatif).</label>
     <div class="chips"><button type="button" data-a55="out">Se déconnecter</button><a class="btnlike" href="mailto:arthur.tanguy13@yahoo.com?subject=${encodeURIComponent('Plantania : suppression de mon compte')}&body=${encodeURIComponent('Bonjour, je souhaite la suppression de mon compte Plantania ('+ACC.user.email+') et de toutes ses données.')}">Demander la suppression du compte</a></div>`}
  const f=B.querySelector('input');if(f)setTimeout(()=>{try{f.focus()}catch(e){}},50)}
async function accSubmit55(e){const f=e.target.closest('[data-f55]');if(!f)return;e.preventDefault();if(ACC.busy)return;const k=f.dataset.f55,em=($('#a55em')||{}).value,pw=($('#a55pw')||{}).value,btn=f.querySelector('[type=submit]');ACC.busy=true;if(btn)btn.disabled=true;const d=$('#acc55dlg');
  try{if(k==='login'){await signIn55(em.trim(),pw);d.close()}
    else if(k==='signup'){if(!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(pw))throw new Error('password too weak, at least 8');const ty=(f.querySelector('[name=a55ty]:checked')||{}).value||'pub';
      const r=await signUp55(em.trim(),pw,{account_type:ty,consent_usage:!!($('#a55us')||{}).checked,lang:typeof LANG!=='undefined'?LANG:'fr'});if(ty==='pro')ACC.pending='pro';
      if(r==='mail'){d.dataset.msg=`Pour activer votre compte, ouvrez le lien envoyé à ${em.trim()}.`;accView55('sent')}else d.close()}
    else if(k==='forgot'){await recover55(em.trim());d.dataset.msg=`Si un compte existe pour ${em.trim()}, un lien pour choisir un nouveau mot de passe vient d’être envoyé.`;accView55('sent')}
    else if(k==='reset'){await fresh55();await sb55('/auth/v1/user',{m:'PUT',b:{password:pw}});d.close();toast('Mot de passe modifié.');await afterLogin55('connexion')}}
  catch(err){accView55(k,errFr55(err))}finally{ACC.busy=false;if(btn)btn.disabled=false}}
async function accClick55(e){const b=e.target.closest('[data-a55]');if(!b)return;const a=b.dataset.a55,d=$('#acc55dlg');
  if(a==='x')d.close();else if(['login','signup','forgot'].includes(a))accView55(a);else if(a==='priv'){e.preventDefault();legOpen('confidentialite')}
  else if(a==='out'){d.close();await signOut55()}else if(a==='bk'){await bkPush55()}else if(a==='pull'){const n=await bkPull55();accStatus55(n?`${n} projet${n>1?'s':''} récupéré${n>1?'s':''} (les plus récents sont gardés).`:'Aucun projet en ligne pour l’instant.')}
  else if(a==='topro'){try{await profSet55({account_type:'pro'});track55('compte_pro');accView55('account');try{setAud('pro')}catch(err){}}catch(err){accView55('account',errFr55(err))}}}
document.addEventListener('change',async e=>{if(e.target.id==='a55us2'){try{await profSet55({consent_usage:e.target.checked,consent_at:e.target.checked?new Date().toISOString():null})}catch(err){e.target.checked=!e.target.checked;toast(errFr55(err))}}});
document.addEventListener('click',e=>{if(e.target.closest('#acc55'))accOpen55(logged55()?'account':'signup')});
/* --- ce qui est réservé --- */
const LOCK55=['massif','jardinieres','potager','verger','amenagements','pelouse','zones','demo','arbres','fonct','machines','temps','eau','arrosage','diy','cloture','budget','primes','entretien','export'];
function gateApply55(){const on=gate55()&&!logged55()&&(typeof AUD==='undefined'||AUD!=='pro');document.body.classList.toggle('lock55',on);
  LOCK55.forEach(id=>{const s=document.getElementById(id);if(!s)return;s.classList.toggle('lk55',on);let c=s.querySelector(':scope>.lk55c');
    if(!on){s.querySelectorAll('.lk55b').forEach(x=>x.classList.remove('lk55b'))}
    c=s.querySelector('.lk55c');if(on&&!c){const why=id==='entretien'?'ent':id==='export'?'exp':'res',h=s.querySelector('h2');let an=h;while(an&&an.parentElement&&an.parentElement!==s&&/flex|grid/.test(getComputedStyle(an.parentElement).display))an=an.parentElement;(an||s.firstElementChild||s).insertAdjacentHTML(an?'afterend':'beforebegin',`<div class="lk55c" role="note"><p><b>🔒 ${why==='ent'?'Plan d’entretien':why==='exp'?'Rapport et téléchargements':'Le détail de vos résultats'}</b><br>${esc(WHY55[why])}</p><div class="chips"><button type="button" class="pri" data-lk55="${why}">Créer mon compte gratuit</button><button type="button" data-lk55l="${why}">J’ai déjà un compte</button></div></div>`)}
    else if(!on&&c)c.remove();if(!on)s.querySelectorAll('.lk55c').forEach(x=>x.remove());
    if(on){const cc=s.querySelector('.lk55c');let n=cc;while(n&&n!==s){let x=n.nextElementSibling;while(x){x.classList.add('lk55b');x=x.nextElementSibling}n=n.parentElement}}});accBtn55()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lk55],[data-lk55l]');if(b){accOpen55(b.dataset.lk55?'signup':'login',b.dataset.lk55||b.dataset.lk55l);return}
  if(!document.body.classList.contains('lock55'))return;const x=e.target.closest('#exPdf,#exDoc,#exXls,#icsGo,#export button,#entretien button');if(x&&!x.closest('.lk55c')){e.preventDefault();e.stopImmediatePropagation();accOpen55('signup',x.closest('#entretien')?'ent':'exp')}},true);
/* partie professionnelle : seulement avec un compte */
{const _sa55=setAud;setAud=function(a,quiet){if(a==='pro'&&gate55()&&!logged55()){ACC.pending='pro';accOpen55('signup','pro');return}const r=_sa55(a,quiet);gateApply55();if(a==='pro'&&logged55()&&ACC.prof&&ACC.prof.account_type!=='pro')profSet55({account_type:'pro'}).catch(()=>{});return r}}
/* intelligence artificielle : seulement avec un compte */
{const _ar55=aiReady;aiReady=()=>gate55()&&!logged55()?false:_ar55()}
{const _ao55=aiOpen;aiOpen=function(){if(gate55()&&!logged55()){accOpen55('signup','ia');return}return _ao55.apply(this,arguments)}}
{const _ca55=claudeAssistant;claudeAssistant=async function(){if(gate55()&&!logged55()){setTimeout(()=>accOpen55('signup','ia'),200);throw new Error('Claude est réservé aux comptes gratuits')}track55('ia','assistant');return _ca55.apply(this,arguments)}}
{const _ac55=askClaude;askClaude=async function(sys,content,max){if(gate55()&&!logged55()){accOpen55('signup','ia');throw new Error('fonction IA réservée aux comptes gratuits')}track55('ia',String(sys||'').slice(0,60));return _ac55.apply(this,arguments)}}
/* journal d’usage : étapes, onglets, exports, détection, projet express */
{const _wg55=wizGo;wizGo=function(n){const r=_wg55.apply(this,arguments);track55('etape',String(n));return r}}
{const _st55=showTab;showTab=function(id,sc){const r=_st55.apply(this,arguments);track55('onglet',id);return r}}
document.addEventListener('click',e=>{const x=e.target.closest('#exPdf,#exDoc,#exXls,#icsGo,[data-demo43],#mBackup,#expOpenB,#detBtn,#propGo');if(x)track55(x.id==='exPdf'?'export':x.id==='exDoc'?'export':x.id==='exXls'?'export':x.id==='icsGo'?'export':x.id==='propGo'?'propositions':x.id==='detBtn'?'detection':x.id==='expOpenB'?'projet_express':'autre',x.id||'demo')});
/* sauvegarde en ligne automatique après chaque enregistrement */
{const _sn55=saveNow;saveNow=function(){const r=_sn55.apply(this,arguments);bkSoon55();return r}}
/* politique de confidentialité : paragraphe sur les comptes */
{const _lh55=legHtml;legHtml=function(w){let h=_lh55.apply(this,arguments);if(w==='confidentialite'&&gate55())h+=`<h4>Comptes</h4><p>Si vous créez un compte, Plantania enregistre chez Supabase (hébergement dans l’Union européenne) : votre adresse e-mail, le type de compte (particulier ou professionnel), la date d’inscription et de dernière visite, et une copie compressée de vos projets (sans vos photos) pour les retrouver sur un autre appareil. Si vous l’acceptez (case facultative, modifiable à tout moment dans « Mon compte »), le site enregistre aussi votre utilisation (étapes atteintes, fonctions utilisées) pour l’améliorer ; ces données ne sont ni vendues ni partagées. Vous pouvez demander la suppression de votre compte et de toutes ses données à l’adresse de contact des mentions légales.</p>`;return h}}
sessLoad55();setTimeout(async()=>{if(!gate55())return;await hashAuth55();if(logged55()){await fresh55();if(logged55()){await profLoad55();track55('visite')}}if(typeof AUD!=='undefined'&&AUD==='pro'&&!logged55())try{AUD='pub';localStorage.setItem('plantania:aud','pub');setAud('pub',true)}catch(e){}gateApply55()},120);
window.__acc55={cfg:SUPA55,state:ACC,gate:gateApply55,open:accOpen55,push:bkPush55,pull:bkPull55,flush:flush55};
/* v58 : jeton de compte joint aux appels du relais IA (le relais peut exiger un compte connecté) */
{const _f58=window.fetch.bind(window);
  const isRelay58=u=>{try{if(typeof AST==='undefined'||!AST.proxy)return false;const p=new URL(AST.proxy,location.href).origin;return new URL(u,location.href).origin===p}catch(e){return false}};
  window.fetch=async function(input,init){const u=typeof input==='string'?input:(input&&input.url)||'';
    if(!u||!isRelay58(u))return _f58(input,init);
    init={...(init||{})};const h=new Headers(init.headers||(typeof input!=='string'&&input.headers)||{});
    if(logged55()){try{await fresh55()}catch(e){}if(ACC.sess&&ACC.sess.access_token)h.set('x-plantania-token',ACC.sess.access_token)}
    init.headers=h;const r=await _f58(input,init);
    if(r.status===401){try{const j=await r.clone().json();if(j&&j.code==='compte_requis'){if(logged55()){sessSave55(null);accRender55();gateApply55()}accOpen55('login','ia',logged55()?'':'Votre session a expiré : reconnectez-vous pour utiliser l’IA.')}}catch(e){}}
    return r}}

/* ================= v58 : conditions d’utilisation ================= */
const CGUDATE='11 décembre 2026';
function cguHtml(){const nom=esc((typeof ED!=='undefined'&&ED.nom)||'l’éditeur'),mail=typeof ED!=='undefined'&&ED.email?`<a href="mailto:${esc(ED.email)}">${esc(ED.email)}</a>`:'l’adresse indiquée dans les mentions légales';
  return `<p class="small">En vigueur depuis le ${CGUDATE}.</p>
  <h4>1. Objet</h4><p>Les présentes conditions encadrent l’utilisation du site Plantania, édité par ${nom}. Utiliser le site, et a fortiori y créer un compte, vaut acceptation de ces conditions.</p>
  <h4>2. Le service</h4><p>Plantania aide à concevoir un jardin : climat, sol, soleil et ombre du terrain, choix de plantes, compositions, aménagements, budget estimatif, entretien et rapport. Le site est gratuit. Certaines fonctions (détail des résultats, entretien, rapport et téléchargements, intelligence artificielle, partie professionnelle) demandent un compte gratuit. Le service peut évoluer, être interrompu pour maintenance, ou voir une fonction modifiée ou retirée.</p>
  <h4>3. Compte</h4><p>Vous fournissez une adresse e-mail valide et gardez votre mot de passe secret ; vous êtes responsable de l’usage fait de votre compte. Un compte est personnel. L’éditeur peut suspendre ou supprimer un compte en cas d’abus ou de non-respect de ces conditions. Vous pouvez demander à tout moment la suppression de votre compte et de ses données à ${mail}.</p>
  <h4>4. Des résultats indicatifs</h4><p>Les informations fournies (climat, nature du sol, ensoleillement, ombres, plantes conseillées, quantités, prix, budgets, détection de l’existant, rendus et réponses de l’intelligence artificielle) sont des <b>estimations</b> calculées à partir de données publiques et de modèles. Elles peuvent être incomplètes ou inexactes et <b>ne remplacent pas</b> l’avis d’un professionnel qualifié, ni une étude de sol, ni un bureau d’études (murs de soutènement, terrassements, piscines, abattage de grands arbres). Avant de creuser, consultez les impétrants (réseaux enterrés : KLIM-CICC). Les mentions de toxicité et d’allergies sont indicatives : en cas de doute, demandez conseil à un médecin, un pharmacien ou un vétérinaire.</p>
  <h4>5. Règles locales</h4><p>Il vous appartient de vérifier et de respecter les règles qui s’appliquent à votre terrain : permis d’urbanisme, autorisations d’abattage, distances de plantation par rapport aux limites, règlements communaux, servitudes, zones protégées. Les règles et primes présentées par le site sont des repères à confirmer auprès de votre commune ou de votre Région.</p>
  <h4>6. Bon usage</h4><p>Vous vous engagez à ne pas perturber le site (envois massifs, robots, contournement des limites ou des accès), à ne pas y déposer de contenus illicites, et à respecter la vie privée d’autrui sur les photos que vous envoyez (évitez visages et plaques d’immatriculation).</p>
  <h4>7. Services tiers</h4><p>Le site s’appuie sur des services extérieurs (fonds de carte et données publiques, Open-Meteo, Pl@ntNet, Anthropic et OpenAI pour l’intelligence artificielle, Google Maps, Supabase pour les comptes, Cloudflare). Leur disponibilité n’est pas garantie et leur usage peut être limité (nombre de demandes par jour ou par heure).</p>
  <h4>8. Propriété intellectuelle</h4><p>Le site, ses textes, illustrations, dessins et logiciels appartiennent à l’éditeur ou à leurs auteurs. Vous restez propriétaire de vos projets et de vos photos. Les plans, rapports et documents produits pour vos projets peuvent être utilisés librement pour ces projets, y compris par un professionnel avec ses clients.</p>
  <h4>9. Responsabilité</h4><p>L’éditeur met tout en œuvre pour fournir un service fiable, sans pouvoir garantir l’absence d’erreurs ou d’interruptions. Dans les limites permises par la loi, il n’est pas responsable des dommages résultant de l’utilisation des résultats sans vérification, ni de la perte de données stockées uniquement dans votre navigateur : pensez à sauvegarder vos projets.</p>
  <h4>10. Données personnelles</h4><p>Le traitement de vos données est décrit dans la <a href="#confidentialite">politique de confidentialité</a>.</p>
  <h4>11. Modifications et droit applicable</h4><p>Ces conditions peuvent être modifiées ; la date d’entrée en vigueur figure en tête. Elles sont soumises au droit belge. En cas de litige, et sans préjudice des règles impératives protégeant les consommateurs, les tribunaux de Bruxelles sont compétents.</p>
  <h4>12. Contact</h4><p>${mail}</p>`}
{const _lh58=legHtml;legHtml=function(w){if(w==='conditions')return cguHtml();return _lh58.apply(this,arguments)}}
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#conditions-utilisation"],#mCgu,[data-a55="cgu"]');if(!a)return;e.preventDefault();legOpen('conditions')});
if(location.hash==='#conditions-utilisation')setTimeout(()=>legOpen('conditions'),400);

/* v59 : massifs — 40 % de persistants, sociabilité des plantes, disposition propre à chaque style
   Sources : mélanges de vivaces de Veitshöchheim (LWG Bavière : 5-15 % structure, 30-40 % compagnes, ≥ 50 % couvre-sol, plantés dans cet ordre),
   niveaux de sociabilité de Hansen et Stahl (I isolé, II 3-10, III 10-20, IV-V nappes), matrice d’Oudolf (60-70 %), couches de Rainer et West,
   longues dérives de Gertrude Jekyll. */
const EVG59={'Geranium macrorrhizum':1,'Epimedium × versicolor':1,'Ajuga reptans':1,'Stachys byzantina':1,'Asphodeline lutea':1,'Ballota pseudodictamnus':1,'Stipa gigantea':1,'Cyclamen hederifolium':1,'Cyclamen coum':1,
  'Kniphofia uvaria (hybrides)':.5,'Lamium maculatum':.5,'Pulmonaria officinalis':.5,'Deschampsia cespitosa':.5,'Geum rivale':.5,"Geum 'Totally Tangerine'":.5,'Viola odorata':.5,'Primula vulgaris':.5,'Iris germanica (hybrides)':.5,
  "Lysimachia nummularia 'Aurea'":.5,'Verbascum chaixii':.5,'Digitalis purpurea':.5,'Leucanthemum × superbum':.5,'Pseudofumaria lutea':.5,"Penstemon digitalis 'Husker Red'":.5,'Dianthus carthusianorum':.5,'Omphalodes verna':.5,'Centranthus ruber':.5,'Persicaria affinis':.5};
PL.forEach(p=>{const v=EVG59[p.l];if(v===1)p.pers=1;else if(v)p.semi=v});
const EVGT59=0.4;
/* repère de persistants propre à chaque style (40 % = repère général, adapté aux préceptes de chaque composition) */
const EVGS59={
 ang:{t:.3,keep:/Bulbes/,why:'Mixed border : la structure d’hiver vient des arbustes et de quelques persistants en bordure ; les vivaces fleuries restent majoritaires.'},
 ros:{t:.2,keep:/Rosiers/,why:'Roseraie : les rosiers perdent leurs feuilles ; les persistants se limitent à la bordure et aux compagnes.'},
 nw:{t:.2,keep:/structurantes|Ponctuations/,noAdd:1,why:'New wave : l’hiver repose surtout sur les tiges, les épis et les graines laissés debout ; seules les graminées précoces de la matrice (seslérie, laîches) sont persistantes.'},
 fr:{t:.3,noSwap:1,noAdd:1,why:'Jardin à la française : la structure persistante vient de la bordure taillée et des topiaires.'},
 jap:{t:.6,why:'Jardin japonais : une scène dominée par les persistants (arbustes taillés, fougères, mousses), calme toute l’année.'},
 med:{t:.5,why:'Jardin sec : beaucoup de sous-arbrisseaux au feuillage gris persistant (lavande, santoline, sauge, thym).'},
 viv:{t:.2,why:'Jardin vivrier : la récolte prime ; les aromatiques persistantes (thym, sauge, romarin) structurent l’hiver.'},
 eco:{t:.3,keep:/mellifères|précoces|Bulbes/,why:'Jardin écologique : les tiges creuses et les graines laissées l’hiver abritent la faune ; les persistants (lierre, laîches, fougères) offrent un couvert d’hiver.'},
 gra:{t:.4,noAdd:1,why:'Jardin graphique : les persistants taillés et les masses de graminées gardent le dessin en hiver.'},
 tal:{t:.5,why:'Talus : un couvert persistant protège le sol de l’érosion tout l’hiver.'},
 nat:{t:.4,why:'Sous-bois et lisière : la strate basse est souvent persistante (lierre, luzule, fougères, pervenche).'},
 medi:{t:.3,keep:/médicinales/,why:'Jardin médicinal : les aromatiques persistantes forment la structure.'}};
const evgCfg59=k=>EVGS59[k]||{t:EVGT59,why:''};
const bulb59=p=>isBulb(p)||/^(Scilla|Leucojum|Fritillaria|Erythronium|Allium (sphaerocephalon|cristophii|ursinum)|Galanthus|Crocus|Narcissus|Tulipa|Muscari|Camassia)/.test(p.l);
const evg59=p=>p?(p.pers?1:(p.semi||(p.base&&(p.base.pers?1:p.base.semi))||0)):0;
function foot59(x){if(x.m==='area')return x.qty/(x.p.d||7);if(x.m==='line')return x.qty*0.06;if(x.p.t==='arbre')return 0;const r=Math.max(.4,Math.min(x.p.h*.4,2.5));return Math.PI*r*r*x.qty}
function evgShare59(rows){let E=0,T=0;(rows||[]).forEach(x=>{const a=foot59(x);if(!a)return;T+=a;E+=a*evg59(x.p)});return T?E/T:0}
function soc59(p,role){role=role||'';if(bulb59(p))return{k:'tuf',n:[5,15]};if(/Matrice/.test(role))return{k:'mat',n:[15,40]};if(/Ponctuation/.test(role))return{k:'pon',n:[1,1]};
  if(p.p==='couvre')return{k:'nap',n:[10,30]};if(p.t==='graminee')return p.h>=1.2?{k:'iso',n:[1,3]}:{k:'grp',n:[7,15]};if(p.t==='fougere')return{k:'grp',n:[3,9]};
  if(p.h>=1.2)return{k:'iso',n:[1,3]};if(p.h>=0.6)return{k:'grp',n:[3,7]};return{k:'grp',n:[5,11]}}
function socTxt59(x){const s=soc59(x.p,x.role);return s.k==='tuf'?'en touffes de 5 à 15 bulbes':s.k==='mat'?'en matrice continue':s.k==='pon'?'pieds isolés dispersés':s.k==='nap'?'en nappes de 10 à 30':s.k==='iso'?'isolées ou par 2-3':`par groupes de ${s.n[0]} à ${s.n[1]}`}
function setArea59(x,a,key){x.qty=Math.max(1,Math.round(a*(x.p.d||7)));if(key!=='fr'&&!(key==='nw'&&x.p.t==='graminee'))x.qty=oddify(x.qty);x.det=`${nf(a,1)} m² · ${x.p.d}/m²`}
function evgFix59(r){
  const key=r.key,cfg=evgCfg59(key),tg=cfg.t,info={before:evgShare59(r.rows),tgt:tg,swaps:[],added:null};r.evg59=info;info.share=info.before;
  if(r.custom||cfg.noSwap&&cfg.noAdd||info.before>=tg-0.05||!r.rows.length)return;
  const roles=(r.st&&r.st.roles)||[],used=new Set(r.rows.map(x=>(x.p.base||x.p).l)),strict=['viv','medi','ros'].includes(key);
  const pool=scored().filter(x=>x.ok&&x.p.t!=='annuelle'&&evg59(x.p)>0&&passF(x.p,true)&&colOk(x.p,r.cset));
  const cands=r.rows.filter(x=>x.m==='area'&&evg59(x.p)<1&&!bulb59(x.p)&&!x.p.rose&&!/Floraison complémentaire/.test(x.role)&&!(cfg.keep&&cfg.keep.test(x.role))).sort((a,b)=>a.score-b.score);
  const maxSw=cfg.noSwap?0:Math.ceil(r.rows.filter(x=>x.m==='area').length/2);
  for(const x of cands){if(info.swaps.length>=maxSw||evgShare59(r.rows)>=tg)break;
    const rd=roles.find(o=>o.r===x.role),f=rd?rd.f:(p=>p.t===x.p.t);
    const others=new Set();r.rows.forEach(y=>{if(y!==x)y.p.f.forEach(m=>others.add(m))});const lost=x.p.f.filter(m=>!others.has(m));
    const best=pool.filter(y=>!used.has(y.p.l)&&f(y.p)&&(y.p.st.includes(key)||(x.off&&!strict))&&Math.abs(y.p.h-x.p.h)<=Math.max(.35,x.p.h*.6)&&y.score>=x.score-15&&evg59(y.p)>evg59(x.p)&&!bulb59(y.p)&&(!lost.length||y.p.f.filter(m=>lost.includes(m)).length>=Math.ceil(lost.length/2)))
      .map(y=>({y,v:y.score+10*evg59(y.p)+6*y.p.f.filter(m=>lost.includes(m)).length+(y.p.st.includes(key)?8:0)})).sort((a,b)=>b.v-a.v)[0];
    if(!best)continue;const a=x.qty/(x.p.d||7),old=x.p.n,p=best.y.p;used.add(p.l);
    x.p=p;x.score=best.y.score;x.off=!p.st.includes(key);x.col=pickCol(p,r.cset);x.warn='';setArea59(x,a,key);x.evgSwap59=old;info.swaps.push([old,p.n])}
  let sh=evgShare59(r.rows);
  if(sh<tg-0.05&&!cfg.noAdd){
    const T=r.rows.reduce((s,x)=>s+foot59(x),0),E=r.rows.reduce((s,x)=>s+foot59(x)*evg59(x.p),0),shrink=r.rows.filter(x=>x.m==='area'&&!evg59(x.p)&&!x.p.rose&&!bulb59(x.p)),Ns=shrink.reduce((s,x)=>s+foot59(x),0);
    const need=Math.min(tg*T-E,Ns*.6);
    const gc=pool.filter(y=>!used.has(y.p.l)&&evg59(y.p)===1&&(y.p.p==='couvre'||(y.p.h<=.45&&['vivace','graminee','fougere'].includes(y.p.t)))&&(y.p.st.includes(key)||!strict))
      .map(y=>({y,v:y.score+(y.p.st.includes(key)?12:0)+(y.p.p==='couvre'?6:0)})).sort((a,b)=>b.v-a.v)[0];
    if(gc&&need>0.01*T){const p=gc.y.p,k=1-need/Ns;
      shrink.forEach(x=>setArea59(x,foot59(x)*k,key));
      const row={role:'Couvre-sol persistant (sol couvert l’hiver)',m:'area',p,score:gc.y.score,qty:0,det:'',off:!p.st.includes(key),place:'',col:pickCol(p,r.cset),evgAdd59:1};
      setArea59(row,need,key);r.rows.push(row);info.added=p.n}
  }
  info.share=evgShare59(r.rows);
}
{const _co59=compose;compose=function(...a){const r=_co59(...a);try{if(r&&r.rows){(typeof withSoil25==='function'&&S.bed?f=>withSoil25(S.bed,f):f=>f())(()=>evgFix59(r));
  if(!r.custom)r.rows.forEach(x=>{if(x.m==='area'&&x.det&&!/ · (en |par |isolées|pieds isolés)/.test(x.det))x.det+=' · '+socTxt59(x)})}}catch(e){console.warn('persistants',e)}return r}}

/* ---- disposition ---- */
DISPO.forme='Selon le style (recommandé)';DISPO.bandes='Bandes parallèles aux bords';
try{$('#oDispo').innerHTML=opts(DISPO,S.dispo)}catch(e){}
const METH59={ang:'drift',ros:'drift',nw:'mix',nat:'mix',eco:'mix',med:'mix',tal:'mix',jap:'clump'};
function relay59(L,r){
  const meth=METH59[r.key];if(!meth||!L||!L.cells)return;
  const rows=L.rows,free=L.cells.filter(c=>typeof c.sp==='number'&&c.g!=='line'&&rows[c.sp]&&rows[c.sp].m==='area');const N=free.length;if(N<4)return;
  const items=rows.filter(x=>x.m==='area').map(x=>({x,i:x.i,a:x.qty/(x.p.d||7),h:x.p.h,soc:soc59(x.p,x.role)}));if(!items.length)return;
  const totA=items.reduce((s,v)=>s+v.a,0)||1,cs2=L.cs*L.cs,back=L.bi>=0,rand=rng(Math.round(L.geo.area*997)+r.key.length*59);
  items.forEach(v=>{v.n=Math.max(1,Math.round(N*v.a/totA));v.pc=Math.max(1,(1/(v.x.p.d||7))/cs2)});
  {const ord=items.filter(v=>v.soc.k!=='tuf').sort((x,y)=>y.h-x.h),ta=ord.reduce((q,v)=>q+v.a,0)||1;let cum=0;ord.forEach(v=>{v.t=Math.min(.95,Math.max(.05,(cum+v.a/2)/ta));cum+=v.a});items.forEach(v=>{if(v.t==null)v.t=.6})}
  let ux=1,uy=0;if(back){const P=L.geo.poly,b=L.bi,A=P[b],B=P[(b+1)%P.length],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1;ux=(B[0]-A[0])/l;uy=(B[1]-A[1])/l}
  const maxD=Math.max(...free.map(c=>c.d||0))||1,maxE=Math.max(...free.map(c=>c.e||0))||1;
  free.forEach(c=>{c.t59=back?Math.min(1,(c.d||0)/maxD):1-(c.e||0)/maxE});
  const depthM=back?maxD:maxE;
  const at=new Map(free.map(c=>[c.ix+','+c.iy,c]));
  const grow=(cells,seeds,o)=>{const n=cells.length;if(!n||!seeds.length)return;
    const tot=seeds.reduce((a,s)=>a+s.cap,0)||1;let left=n;seeds.forEach(s=>{s.q=Math.floor(s.cap/tot*n);left-=s.q});
    seeds.map(s=>[s,s.cap/tot*n-s.q]).sort((a,b)=>b[1]-a[1]).forEach(([s],j)=>{if(j<left)s.q++});
    const dist=(c,s)=>{const dx=c.x-s.x,dy=c.y-s.y,ca=Math.cos(s.ang),sa=Math.sin(s.ang),u=dx*ca+dy*sa,v=-dx*sa+dy*ca;return Math.hypot(u/s.st,v)+(o.dw?o.dw*Math.abs(c.t59-s.t):0)};
    const pr=[];cells.forEach((c,ci)=>seeds.forEach((sd,sj)=>pr.push([dist(c,sd),ci,sj])));pr.sort((a,b)=>a[0]-b[0]);
    const asg=new Array(n).fill(-1);for(const [,ci,sj] of pr){if(asg[ci]>=0||seeds[sj].q<=0)continue;asg[ci]=sj;seeds[sj].q--}
    cells.forEach((c,ci)=>{const sd=seeds[asg[ci]>=0?asg[ci]:0];c.sp=sd.i;c.g=sd.g});
    for(let pass=0;pass<2;pass++)cells.forEach(c=>{const nb=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>at.get((c.ix+a)+','+(c.iy+b))).filter(Boolean);
      const cnt={};nb.forEach(q=>{if(q.g!==c.g)cnt[q.g]=(cnt[q.g]||0)+1});const k=Object.keys(cnt).find(g=>cnt[g]>=3);if(k){const q=nb.find(z=>z.g===k);c.sp=q.sp;c.g=q.g}})};
  const pickNear=(want,pool,used)=>{let best=null,bv=1e18;for(const c of pool){if(used.has(c))continue;const v=Math.abs(c.t59-want.t)*depthM*1.2+(want.x!=null?Math.hypot(c.x-want.x,c.y-want.y):0)+rand()*.4;if(v<bv){bv=v;best=c}}return best};
  const tangent=(s)=>back?Math.atan2(uy,ux):Math.atan2(s.y-L.cy,s.x-L.cx)+Math.PI/2;
  let gid=0;
  if(meth==='drift'||meth==='clump'){
    /* Jekyll : longues dérives parallèles au fond qui se chevauchent ; japonais : touffes isolées d’effectifs impairs, asymétriques */
    const seeds=[],bulbs=items.filter(v=>v.soc.k==='tuf'),main=items.filter(v=>v.soc.k!=='tuf');
    (main.length?main:items).forEach(v=>{const plants=v.a*(v.x.p.d||7),gs=meth==='drift'?Math.max(v.soc.n[1],5):[3,5,7][Math.floor(rand()*3)],k=Math.max(1,Math.min(6,Math.round(plants/gs)));
      const lats=free.map(c=>c.lat),l0=Math.min(...lats),l1=Math.max(...lats);
      for(let j=0;j<k;j++){const want={t:Math.min(.95,Math.max(.05,v.t+(rand()-.5)*(meth==='drift'?.18:.35)))};
        if(back){const frac=(j+.5+(rand()-.5)*.5)/k;const lt=l0+(l1-l0)*frac;const cand=free.filter(c=>Math.abs(c.lat-lt)<=Math.max(L.cs*2,(l1-l0)/(k*3)));const c=pickNear(want,cand.length?cand:free,new Set(seeds.map(s=>s.c)));if(c)seeds.push({c,x:c.x,y:c.y})}
        else{const c=pickNear(want,free.filter((_,q)=>rand()<.35),new Set(seeds.map(s=>s.c)))||free[Math.floor(rand()*N)];seeds.push({c,x:c.x,y:c.y})}
        const s=seeds[seeds.length-1];if(!s||s.i!=null)continue;s.i=v.i;s.cap=v.n/k;s.w=1;s.t=want.t;s.g='d'+(gid++);
        s.ang=tangent(s)+(meth==='drift'?(rand()-.5)*.6:rand()*Math.PI);s.st=meth==='drift'?2.8:1.15}});
    grow(free,seeds.filter(s=>s.i!=null),{dw:meth==='drift'?depthM*.9:depthM*.3});
    if(main.length)bulbs.forEach(v=>{const plants=v.a*(v.x.p.d||7),k=Math.max(1,Math.min(30,Math.round(plants/10))),sz=Math.max(1,Math.round(v.n/k));
      for(let j=0;j<k;j++){const c0=free[Math.floor(rand()*N)];free.map(c=>[c,Math.hypot(c.x-c0.x,c.y-c0.y)]).sort((a,b)=>a[1]-b[1]).slice(0,sz).forEach(([c])=>{c.sp=v.i;c.g='b'+gid});gid++}});
    L.meth59=meth;return}
  /* mélange (Veitshöchheim) / matrice (Oudolf) : nappe de fond, puis structure isolée, compagnes en satellites, ponctuations dispersées */
  const isMat=v=>/Matrice|Couvre-sol|Couvre-sols/.test(v.x.role)||v.soc.k==='nap'||v.soc.k==='mat'||(v.x.p.t==='graminee'&&v.h<=.6&&r.key!=='nw');
  let M=items.filter(isMat);if(!M.length){const lo=items.filter(v=>v.h<=.4);M=lo.length?lo:[items.slice().sort((a,b)=>b.a-a.a)[0]]}
  const rest=items.filter(v=>!M.includes(v)),Fi=rest.filter(v=>v.soc.k==='tuf'||v.soc.k==='pon'),St=rest.filter(v=>!Fi.includes(v)&&(v.h>=1||/structur/i.test(v.x.role))),Co=rest.filter(v=>!Fi.includes(v)&&!St.includes(v));
  const mSeeds=[];M.forEach(v=>{const plants=v.a*(v.x.p.d||7),k=Math.max(1,Math.min(8,Math.round(plants/Math.max(12,v.soc.n[1]))));
    for(let j=0;j<k;j++){let c;if(!mSeeds.length)c=free[Math.floor(rand()*N)];else{let bv=-1;for(let q=0;q<N;q+=Math.max(1,Math.floor(N/300))){const cc=free[q],d=Math.min(...mSeeds.map(s=>Math.hypot(cc.x-s.x,cc.y-s.y)));if(d>bv){bv=d;c=cc}}}
      mSeeds.push({c,x:c.x,y:c.y,i:v.i,cap:N*v.a/totA/k,w:1,t:c.t59,g:'m'+(gid++),ang:rand()*Math.PI,st:1.3})}});
  grow(free,mSeeds,{});
  const taken=new Set(),centers=[];
  const blob=(ctr,size,v,g)=>{const pool=free.filter(c=>!taken.has(c)).map(c=>[c,Math.hypot(c.x-ctr.x,c.y-ctr.y)]).sort((a,b)=>a[1]-b[1]).slice(0,Math.max(1,Math.round(size)));pool.forEach(([c])=>{c.sp=v.i;c.g=g;taken.add(c)});return pool.length};
  const spread=(v,k,near)=>{for(let j=0;j<k;j++){const want={t:v.t};let pool=free.filter(c=>!taken.has(c)&&(v.h>=1?c.t59<=Math.max(.6,v.t+.4):Math.abs(c.t59-v.t)<.45)&&(c.e==null||c.e>=Math.min(.35,L.cs*1.5)||v.h<.6));if(!pool.length)pool=free.filter(c=>!taken.has(c));if(!pool.length)return;
      let best=null,bv=-1e18;const step=Math.max(1,Math.floor(pool.length/250));
      for(let q=0;q<pool.length;q+=step){const c=pool[q],dc=centers.length?Math.min(...centers.map(o=>Math.hypot(c.x-o.x,c.y-o.y))):3;let v2=Math.min(dc,4)-Math.abs(c.t59-want.t)*Math.min(depthM,6)*.35+rand()*.5;
        if(near&&near.length){const dn=Math.min(...near.map(o=>Math.hypot(c.x-o.x,c.y-o.y)));v2-=Math.abs(dn-1.1)*1.5}if(v2>bv){bv=v2;best=c}}
      if(!best)return;centers.push({x:best.x,y:best.y});blob(best,v.n/k,v,'g'+(gid++))}};
  const anchors=[];
  St.forEach(v=>{const plants=v.a*(v.x.p.d||7),per=r.key==='nw'?Math.max(3,v.soc.n[1]):v.soc.n[1],k=Math.max(1,Math.min(12,Math.round(plants/per)));const n0=centers.length;spread(v,k);anchors.push(...centers.slice(n0))});
  Co.forEach(v=>{const plants=v.a*(v.x.p.d||7),k=Math.max(1,Math.min(12,Math.round(plants/((v.soc.n[0]+v.soc.n[1])/2))));spread(v,k,anchors)});
  Fi.forEach(v=>{const plants=v.a*(v.x.p.d||7),per=v.soc.k==='tuf'?10:1,k=Math.max(1,Math.min(40,Math.round(plants/per))),sz=v.n/k;
    for(let j=0;j<k;j++){const pool=free.filter(c=>!taken.has(c));if(!pool.length)break;const c=pool[Math.floor(rand()*pool.length)];blob(c,sz,v,'f'+(gid++))}});
  L.meth59='mix';L.layers59={M:M.map(v=>v.i),S:St.map(v=>v.i),C:Co.map(v=>v.i),F:Fi.map(v=>v.i)};
}
function split59(L){/* un groupe coupé en morceaux devient plusieurs groupes : chaque numéro reste dans sa tache */
  const at=new Map(L.cells.map(c=>[c.ix+','+c.iy,c])),seen=new Set();let k=0;
  L.cells.forEach(c=>{if(seen.has(c)||typeof c.sp!=='number'||c.g==='line')return;const g=c.g,st=[c],id=g+'·'+(k++);seen.add(c);
    while(st.length){const q=st.pop();q.g=id;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const z=at.get((q.ix+a)+','+(q.iy+b));if(z&&!seen.has(z)&&z.g===g&&z.sp===q.sp){seen.add(z);st.push(z)}})}})}
{const _lay59=layout;layout=function(r){const d=S.dispo;
  if(d==='bandes'){S.dispo='forme';try{return _lay59(r)}finally{S.dispo='bandes'}}
  const L=_lay59(r);if(L&&r&&d==='forme'){try{relay59(L,r)}catch(e){console.warn('disposition',e)}}try{if(L&&L.cells)split59(L)}catch(e){}return L}}
const METHTXT59={drift:'longues dérives parallèles au fond qui se chevauchent (principe de Gertrude Jekyll), des plus hautes au fond aux plus basses devant, chaque plante répétée sur la longueur pour le rythme.',
  clump:'touffes d’effectifs impairs (3, 5, 7) disposées de façon asymétrique, avec le minéral comme respiration.',
  mix:'plantation en mélange (méthode des mélanges de vivaces de Veitshöchheim) : une nappe de fond couvre le sol, les plantes de structure sont réparties seules ou par 2-3, les compagnes en petits groupes autour d’elles, les ponctuations et les bulbes dispersés.'};
{const _pr59=principles;principles=function(r,Lg){_pr59(r,Lg);try{const out=S.lastChecks;if(!out||!r)return;const cfg=evgCfg59(r.key),e=r.evg59||{share:evgShare59(r.rows),tgt:cfg.t,swaps:[],added:null};
  const pc=Math.round(e.share*100),tg=cfg.t,ok=e.share>=tg-0.05,i=out.findIndex(o=>o.t==='Intérêt en hiver');
  const d=`${pc} % de la surface plantée reste verte en hiver. Repère pour ce style : ${Math.round(tg*100)} %. Repère général : 40 %, les semi-persistants comptant pour moitié.`+(cfg.why?' '+cfg.why:'')+(e.swaps.length?` Persistants mis à la place d’autres plantes : ${e.swaps.map(s=>s[1]).join(', ')}.`:'')+(e.added?` Couvre-sol persistant ajouté : ${e.added}.`:'')+(!ok&&!r.custom?' Pas assez de persistants adaptés à ces conditions et à ce style : ajoutez des graminées ou des arbustes persistants à la main.':'')+(!ok&&r.custom?' Ajoutez des persistants (laîches, luzules, géraniums à grosses racines, épimédiums, fougères persistantes…).':'');
  const it={s:ok?'ok':'in',t:'Persistants (structure en hiver)',d};if(i>=0)out[i]=it;else out.push(it);
  if(Lg&&Lg.meth59){const j=out.findIndex(o=>o.t==='Groupes et rythme');const g={s:'ok',t:'Groupes et rythme',d:'Disposition : '+METHTXT59[Lg.meth59]+' La taille des groupes suit le caractère de chaque plante (niveaux de sociabilité de Hansen et Stahl), indiquée dans la colonne « Détail ».'};if(j>=0)out[j]=g;else out.push(g)}
  $('#checks').innerHTML=out.map(o=>`<li><span class="st ${o.s}">${o.s==='ok'?'OK':o.s==='ko'?'À revoir':'Info'}</span><b>${esc(o.t)}</b><span>${esc(o.d)}</span></li>`).join('')}catch(err){console.warn('principes v59',err)}}}
{const _rc59=renderCompo;renderCompo=function(){_rc59.apply(this,arguments);try{const r=S.lastCompo,d=$('#stydesc');if(!r||!d||!r.rows||!r.rows.length)return;const e=r.evg59||{share:evgShare59(r.rows)};
  const tg=evgCfg59(r.key).t,pc=Math.round(e.share*100),ok=e.share>=tg-0.05;
  d.insertAdjacentHTML('beforeend',` <span class="evg59 ${ok?'ok':'in'}" title="Part de la surface plantée qui reste verte en hiver">🌿 Persistants : ${pc} % · repère pour ce style : ${Math.round(tg*100)} %.</span>`);
  const tb=$('#compo tbody');if(tb)[...tb.querySelectorAll('tr')].forEach((tr,i)=>{const x=r.rows[i];if(!x)return;const v=evg59(x.p),cell=tr.children[2]&&tr.children[2].querySelector('.pcell>div:last-child');if(v&&cell&&!cell.querySelector('.evg59b'))cell.insertAdjacentHTML('beforeend',`<br><span class="evg59b">${v===1?'persistant':'semi-persistant'}</span>`)})}catch(err){console.warn('indicateur v59',err)}}}
/* v61 : massif sans vide au dessin — cases du bord complétées (toutes formes et tailles), couleurs distinctes entre plantes, blanc lisible */
function edge59(L){if(!L||!L.cells||!L.cells.length||!L.geo)return[];if(L.edge59)return L.edge59;
  const cs=L.cs,P=L.geo.poly,n=P.length,c0=L.cells[0],x0=c0.x-(c0.ix+.5)*cs,y0=c0.y-(c0.iy+.5)*cs,at=new Map(L.cells.map(c=>[c.ix+','+c.iy,c]));
  const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),i0=Math.floor((Math.min(...xs)-x0)/cs)-1,i1=Math.ceil((Math.max(...xs)-x0)/cs)+1,j0=Math.floor((Math.min(...ys)-y0)/cs)-1,j1=Math.ceil((Math.max(...ys)-y0)/cs)+1;
  const out=[];
  for(let ix=i0;ix<=i1;ix++)for(let iy=j0;iy<=j1;iy++){if(at.has(ix+','+iy))continue;const x=x0+(ix+.5)*cs,y=y0+(iy+.5)*cs;
    let dmin=1e9;for(let k=0;k<n;k++){const a=P[k],b=P[(k+1)%n];dmin=Math.min(dmin,segDist(x,y,a[0],a[1],b[0],b[1]))}
    if(dmin>cs*.72&&!pip(x,y,P))continue;
    let best=null,bd=1e9;for(let r=1;r<=3&&!best;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const q=at.get((ix+a)+','+(iy+b));if(q&&q.sp!=null){const d=a*a+b*b;if(d<bd){bd=d;best=q}}}
    if(best)out.push({x,y,ix,iy,sp:best.sp,g:best.g,edge59:1,t:best.t,t59:best.t59,e:0,d:best.d,lat:best.lat})}
  L.edge59=out;return out}
const hex59=c=>{const m=/^#?([0-9a-f]{6})$/i.exec(c||'');if(!m)return null;const v=parseInt(m[1],16);return[v>>16&255,v>>8&255,v&255]};
const shade59=(c,f)=>{const r=hex59(c);if(!r)return c;return'#'+r.map(v=>Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f)))).map(v=>v.toString(16).padStart(2,'0')).join('')};
function palette59(rows){const used=new Map(),map=new Map(),steps=[-.22,.25,-.4,.42,-.55];
  (rows||[]).forEach(x=>{let c=seasonColor59o(x.p,x.col);const rgb=hex59(c);if(rgb&&(rgb[0]*.299+rgb[1]*.587+rgb[2]*.114)>226)c='#e2dcc0';
    if(!S.planMonth){const k=c.toLowerCase(),n=used.get(k)||0;used.set(k,n+1);if(n)c=shade59(c,steps[(n-1)%steps.length])}map.set(x.p.l+'|'+(x.col||''),c)});return map}
let seasonColor59o=null;
{const _dp59=drawPlan;drawPlan=function(r,Lg){if(!Lg||!Lg.cells)return _dp59(r,Lg);const ex=edge59(Lg),cells=Lg.cells;seasonColor59o=seasonColor;const pal=palette59(Lg.rows);
  const sc=seasonColor;seasonColor=function(p,col){const k=p&&(p.l+'|'+(col||''));return pal.has(k)?pal.get(k):sc(p,col)};
  try{Lg.cells=cells.concat(ex);return _dp59(r,Lg)}finally{Lg.cells=cells;seasonColor=sc}}}
{const _bp59=bedPlants45;bedPlants45=function(){const L=S.lastLayout;if(!L||!L.cells)return _bp59();const cells=L.cells;try{L.cells=cells.concat(edge59(L));return _bp59()}finally{L.cells=cells}}}

/* ---------- Démarrage ---------- */
if(window.__noMap){
  $('#map').innerHTML='<div class="nomap"><p><b>La carte n’a pas pu se charger.</b></p><p>Ce fichier doit être ouvert dans un navigateur (Chrome, Edge, Firefox ou Safari sur ordinateur) avec une connexion internet. Un aperçu de fichier, une application de messagerie ou le mode hors ligne bloquent la carte et les données en ligne.</p><p>Vous pouvez quand même saisir des coordonnées au-dessus de la carte.</p></div>';
  const b=$('#banner');b.hidden=false;b.querySelector('span').textContent='Carte indisponible : ouvrez le fichier directement dans votre navigateur, avec internet. Le reste de la page fonctionne avec des coordonnées saisies.';
  document.querySelectorAll('#tool,#drawBed2,.xbtns button').forEach(el=>{el.disabled=true});
}
$('#coords').addEventListener('submit',e=>{e.preventDefault();const la=parseFloat($('#cLat').value.replace(',','.')),lo=parseFloat($('#cLon').value.replace(',','.'));
  if(!(la>=-90&&la<=90&&lo>=-180&&lo<=180)){$('#siteinfo').textContent='Coordonnées invalides (ex. 50.5636 et 4.6990).';return}setSite(la,lo,true)});
const now=new Date();$('#date').value=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
$('#time').value=Math.min(1320,Math.max(240,Math.round((now.getHours()*60+now.getMinutes())/10)*10));
manVals();renderObs();
const ro=new ResizeObserver(()=>{drawOmbro();drawRose();drawTri();drawSunPath();if(S.lastCompo)drawPlan(S.lastCompo,S.lastLayout)});
['#ombro','#rose','#tri','#sunpath','#plan'].forEach(s=>ro.observe($(s)));
let start=[50.5636,4.699];try{const s=JSON.parse(localStorage.getItem('plantania:site'));if(Array.isArray(s)&&s.length===2)start=s}catch(e){}
map.setView(start,18);setSite(start[0],start[1]);
if(LANG!=='fr')setLang(LANG);
renderBoxes();renderVeg();renderOrch();
renderWants();projBoot();window.__pboot=1;if(WZ.on)wizGo(WZ.step);else wizApply();syncAdvSum();setTimeout(glossPass,600);
try{if(localStorage.getItem('plantania:welcome')!=='done')setTimeout(welOpen,400);else if(!localStorage.getItem('plantania:tuto'))setTimeout(()=>tutoGo(0),1500)}catch(e){}
