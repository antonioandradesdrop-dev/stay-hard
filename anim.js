"use strict";
/* Figuras esquemáticas. Cada pose: cabeza hombro codo mano cadera rodilla tobillo [rodilla2 tobillo2] */
const P=s=>s.split(' ').map(p=>p.split(',').map(Number));
/* mobiliario fijo */
const L=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}L${x2} ${y2}"/>`;
const BENCH=(x1,x2,y)=>L(x1,y,x2,y)+L(x1+6,y,x1+6,140)+L(x2-6,y,x2-6,140);
const BOX=(x,y,w)=>`<rect x="${x}" y="${y}" width="${w}" height="${140-y}" fill="none"/>`;
/* [pose A, pose B, {eq:material en la mano, fix:mobiliario, front:vista de frente, at:punto del peso, cable:[x,y]}] */
const M={
stand:'100,35 100,52 102,74 104,95 100,95 101,117 100,139',
squat:['102,30 100,47 90,62 104,50 98,90 100,115 98,139','122,62 108,76 96,90 112,80 80,112 114,112 98,139'],
goblet:['100,30 100,47 108,68 116,56 98,90 100,115 98,139','118,62 106,77 112,100 124,88 80,112 114,112 98,139'],
airsquat:['100,30 100,47 108,68 112,88 98,90 100,115 98,139','122,62 108,76 130,80 150,78 80,112 114,112 98,139'],
legpress:['42,62 52,76 66,94 80,100 80,112 98,78 130,80','42,62 52,76 66,94 80,100 80,112 112,88 142,58'],
split:['100,32 100,49 102,72 104,93 100,92 118,114 122,139 86,116 58,126','100,52 100,69 102,92 104,112 98,110 124,112 122,139 88,136 58,128'],
lunge:['100,32 100,49 102,72 104,93 100,92 102,115 102,139 98,115 98,139','100,52 100,69 102,92 104,112 98,110 124,112 122,139 76,136 48,134'],
stepup:['82,35 84,52 86,74 88,95 82,95 108,86 112,112 80,117 78,139','112,8 112,25 114,47 116,68 111,68 113,90 112,112 98,88 92,110'],
hinge:['100,30 100,47 102,70 104,92 98,90 100,115 98,139','140,64 126,70 126,93 126,114 80,92 96,114 98,139'],
onehinge:['100,30 100,47 102,70 104,92 98,90 100,115 98,139 100,115 98,139','146,78 130,80 130,102 130,122 90,88 98,113 98,139 60,86 30,84'],
thrust:['42,70 56,82 66,100 86,112 90,122 118,92 122,139','42,76 56,82 72,90 94,88 94,90 126,92 122,139'],
bridge:['36,132 52,134 66,136 82,137 92,132 118,100 128,139','36,132 52,134 66,136 82,137 90,106 120,96 128,139'],
onebridge:['36,132 52,134 66,136 82,137 92,132 118,100 128,139 116,118 144,110','36,132 52,134 66,136 82,137 90,106 120,96 128,139 118,86 146,70'],
bench:['48,92 64,96 76,112 70,92 108,100 134,104 140,139','48,92 64,96 66,76 66,54 108,100 134,104 140,139'],
incline:['54,62 66,74 82,94 78,72 100,108 130,104 136,139','54,62 66,74 72,54 78,32 100,108 130,104 136,139'],
chestmachine:['76,45 76,62 66,86 90,76 76,106 108,106 110,139','76,45 76,62 100,70 124,68 76,106 108,106 110,139'],
pushup:['158,86 144,94 144,116 144,138 100,108 74,121 46,134','160,117 146,122 126,120 144,138 102,127 75,132 46,136'],
incpush:['146,50 134,62 140,84 146,104 100,95 80,117 58,138','158,76 146,86 126,92 146,104 108,108 84,124 58,138'],
declpush:['162,94 148,96 148,118 148,139 104,92 80,90 54,86','166,120 152,118 130,116 148,139 108,104 82,96 54,86'],
pike:['130,88 128,74 140,106 148,138 98,45 80,92 62,138','150,128 136,108 122,126 148,138 100,62 82,100 62,138'],
ohp:['100,30 100,47 112,62 108,45 98,90 100,115 98,139','96,30 98,47 100,24 102,3 98,90 100,115 98,139'],
seatpress:['92,44 90,62 104,78 102,58 90,108 120,108 122,139','90,44 90,62 94,38 96,14 90,108 120,108 122,139'],
landmine:['92,34 92,50 100,72 112,56 88,92 92,116 88,139','100,34 100,50 120,48 138,32 90,92 92,116 88,139'],
scap:['100,30 100,47 102,70 104,92 100,90 100,115 100,139','100,30 100,47 122,46 144,40 100,90 100,115 100,139'],
wallslide:['100,30 100,47 120,66 122,44 98,90 100,115 98,139','100,30 100,47 120,30 124,6 98,90 100,115 98,139'],
row:['134,56 120,64 120,87 120,108 76,88 94,112 94,139','134,56 120,64 98,70 108,90 76,88 94,112 94,139'],
seatrow:['70,54 72,70 94,84 116,90 66,112 96,100 124,112','62,52 64,68 48,90 74,90 66,112 96,100 124,112'],
onerow:['140,62 126,68 126,90 126,112 80,84 92,108 70,108 82,112 84,139','140,62 126,68 104,66 112,88 80,84 92,108 70,108 82,112 84,139'],
inverted:['44,116 58,112 68,92 76,72 100,122 126,129 154,138','58,78 72,82 90,96 76,72 108,104 130,120 154,138'],
doorrow:['52,42 62,56 88,62 114,66 82,94 108,116 124,139','86,35 94,50 82,76 112,70 100,93 118,116 124,139'],
pulldown:['92,50 92,66 104,44 114,22 90,110 120,110 120,139','86,50 88,66 82,90 104,72 90,110 120,110 120,139'],
pullup:['96,60 100,76 100,48 100,22 100,116 108,128 92,139','100,16 96,32 122,44 100,22 96,72 108,92 92,108'],
pullover:['54,90 70,96 56,76 34,76 114,100 138,104 142,139','54,90 70,96 70,72 72,50 114,100 138,104 142,139'],
inchigh:['120,54 106,64 112,86 116,108 76,100 70,122 50,139','120,54 106,64 82,70 100,84 76,100 70,122 50,139'],
prone:['152,122 136,128 154,130 172,132 90,132 64,134 36,136','152,112 136,122 112,112 90,110 90,132 64,134 36,136'],
pronev:['152,122 136,128 154,132 172,136 90,132 64,134 36,136','152,110 136,122 154,112 172,100 90,132 64,134 36,136'],
legcurl:['48,88 64,94 62,112 50,110 108,94 134,94 162,96','48,88 64,94 62,112 50,110 108,94 134,94 130,66'],
slide:['36,132 52,134 66,136 82,137 90,116 128,124 162,139','36,132 52,134 66,136 82,137 90,104 112,100 112,139'],
nordic:['100,46 100,63 112,80 112,62 100,104 100,135 66,136','158,88 144,96 152,116 156,138 120,116 100,135 66,136'],
legext:['72,44 72,62 76,88 88,104 74,106 108,106 108,139','72,44 72,62 76,88 88,104 74,106 108,106 140,104'],
wallsit:['70,55 70,72 76,94 88,108 70,108 104,108 104,139','70,53 70,70 76,92 88,106 70,106 104,108 104,139'],
sissy:['100,30 100,47 120,52 142,50 98,90 100,115 96,139','78,48 84,64 112,62 142,50 98,104 126,118 98,134'],
calf:['100,35 100,52 102,74 104,95 100,95 101,117 100,139','100,23 100,40 102,62 104,83 100,83 101,105 100,127'],
curl:['100,32 100,49 100,72 104,95 98,92 100,115 98,139','100,32 100,49 100,72 118,56 98,92 100,115 98,139'],
pushdown:['102,32 100,49 100,72 120,62 96,92 100,115 96,139','102,32 100,49 100,72 108,95 96,92 100,115 96,139'],
ohext:['100,32 98,49 108,26 82,36 98,92 100,115 98,139','100,32 98,49 108,26 110,3 98,92 100,115 98,139'],
skull:['48,92 64,96 66,72 44,78 108,100 134,104 140,139','48,92 64,96 66,74 66,52 108,100 134,104 140,139'],
facepull:['92,35 92,52 118,58 144,54 90,95 98,117 86,139','92,35 92,52 70,46 96,36 90,95 98,117 86,139'],
plank:['160,96 146,104 146,136 168,136 102,112 76,123 46,134','160,94 146,102 146,136 168,136 102,109 76,121 46,134'],
sideplank:['154,82 142,94 142,134 164,136 102,126 76,132 46,137','154,68 142,82 142,134 164,136 102,104 76,120 46,137'],
deadbug:['38,128 54,132 56,108 58,86 96,132 100,102 126,102 100,102 126,102','38,128 54,132 34,118 14,112 96,132 100,102 126,102 126,126 156,130'],
birddog:['154,82 138,90 138,113 138,136 92,94 94,136 64,136 94,136 64,136','154,82 138,90 164,86 190,84 92,94 94,136 64,136 62,94 32,92'],
pallof:['100,35 100,52 92,76 112,70 100,95 108,117 104,139','100,35 100,52 124,66 148,66 100,95 108,117 104,139'],
legraise:['102,52 100,68 100,44 100,20 100,108 100,124 100,142','90,56 94,70 98,46 100,20 100,108 128,100 152,96'],
/* vista de frente: solo brazo y pierna derechos, se reflejan */
lateral:['100,32 112,52 116,74 118,96 108,94 110,117 112,139','100,32 112,52 136,54 160,52 108,94 110,117 112,139'],
rearfly:['100,50 112,68 110,90 102,108 108,100 112,119 112,139','100,50 112,68 136,64 160,66 108,100 112,119 112,139']
};
/* nombre del ejercicio → [animación, material] · material: B barra, D mancuerna, C polea desde x,y, K mochila */
const EXA={
'Sentadilla trasera con barra':['squat','B'],'Prensa de piernas':['legpress','',L(34,70,80,122)+L(80,122,100,122)+L(118,50,156,96)],'Sentadilla hack':['squat','',L(58,30,92,140)],'Sentadilla goblet':['goblet','D'],'Sentadilla búlgara con mancuernas':['split','D',BENCH(40,74,128)],'Sentadilla a banco (peso corporal)':['airsquat','',BENCH(52,88,116)],'Sentadilla libre':['airsquat'],'Zancada inversa':['lunge'],'Sentadilla búlgara':['split','',BENCH(40,74,128)],
'Peso muerto rumano con barra':['hinge','B'],'Peso muerto con barra hexagonal':['squat2','D'],'Hip thrust':['thrust','@B',BENCH(34,62,90)],'Peso muerto rumano con mancuernas':['hinge','D'],'Puente de glúteo':['bridge'],'Puente de glúteo a una pierna':['onebridge'],'Peso muerto a una pierna':['onehinge'],
'Press banca con barra':['bench','B',BENCH(36,122,106)],'Press inclinado con mancuernas':['incline','D',L(52,68,100,116)+L(100,116,116,116)+L(76,92,76,140)],'Press de banca con mancuernas':['bench','D',BENCH(36,122,106)],'Press en máquina':['chestmachine','D',L(66,48,66,110)+L(66,110,92,110)+L(80,110,80,140)],'Flexiones inclinadas':['incpush','',BENCH(132,176,106)],'Flexiones':['pushup'],'Flexiones con pies elevados':['declpush','',BENCH(36,70,92)],'Flexiones arquero':['pushup'],
'Press militar con barra':['ohp','B'],'Press de hombro con mancuernas':['seatpress','D',L(78,54,80,114)+BENCH(74,108,114)],'Press landmine':['landmine','D',L(176,140,138,32)],'Elevación en plano escapular':['scap','D'],'Flexiones pica':['pike'],'Deslizamientos de hombro en pared':['wallslide','',L(130,4,130,140)],
'Remo con barra':['row','B'],'Remo en polea sentado':['seatrow','C178,86',BENCH(46,92,120)+L(132,96,132,128)],'Remo en máquina con apoyo de pecho':['seatrow','C178,86',BENCH(46,92,120)+L(84,62,84,108)],'Remo con mancuerna a una mano':['onerow','D',BENCH(58,150,114)],'Remo invertido bajo mesa resistente':['inverted','',L(40,70,160,70)+L(150,70,176,140)],'Remo con toalla en puerta':['doorrow','',L(150,8,150,140)+L(118,66,150,66)],'Remo con mochila cargada':['row','K'],
'Jalón al pecho':['pulldown','C114,0',BENCH(72,110,116)],'Dominadas (asistidas si hace falta)':['pullup','',L(60,20,140,20)],'Pullover con mancuerna':['pullover','D',BENCH(36,126,106)],'Remo al pecho inclinado':['inchigh','D',L(72,110,116,62)+L(94,86,94,140)],'Ángeles boca abajo':['prone'],'Dominadas negativas (barra de puerta)':['pullup','',L(60,20,140,20)],'Dominadas':['pullup','',L(60,20,140,20)],
'Zancadas caminando con mancuernas':['lunge','D'],'Subida a cajón':['stepup','D',BOX(96,112,48)],'Zancada inversa con mancuernas':['lunge','D'],'Subida a silla estable':['stepup','',BOX(96,112,48)+L(144,112,144,66)],'Zancadas':['lunge'],
'Curl femoral en máquina':['legcurl','',BENCH(36,132,102)],'Curl femoral con mancuerna':['legcurl','@D6',BENCH(36,132,102)],'Curl deslizante con toalla':['slide'],'Curl nórdico (negativa)':['nordic','',L(58,128,58,140)+L(58,128,72,128)],
'Extensión de cuádriceps':['legext','',BENCH(58,106,112)+L(64,50,66,112)],'Sentadilla goblet con talones elevados':['goblet','D',L(84,140,110,140)],'Isométrico en pared':['wallsit','',L(62,10,62,140)],'Sentadilla española o sissy asistida':['sissy','',L(148,6,148,140)],
'Elevación de talones en máquina':['calf','',L(88,44,116,44)+BOX(94,139,24)],'Elevación de talones con mancuerna':['calf','D',BOX(94,139,24)],'Elevación de talones a una pierna':['calf','',BOX(94,139,24)],
'Elevaciones laterales en polea':['lateral','D'],'Elevaciones laterales con mancuernas':['lateral','D'],'Elevaciones en Y boca abajo':['pronev'],'Face pull':['facepull','C180,50'],'Pájaros con mancuernas':['rearfly','D'],'Elevaciones en T boca abajo':['prone'],
'Curl en polea':['curl','C150,140'],'Curl con mancuernas':['curl','D'],'Curl martillo':['curl','D'],'Curl con mochila':['curl','K'],
'Extensión en polea':['pushdown','C128,4'],'Extensión sobre la cabeza con mancuerna':['ohext','D'],'Press francés con mancuernas':['skull','D',BENCH(36,122,106)],'Flexiones diamante':['pushup'],'Flexiones cerradas inclinadas':['incpush','',BENCH(132,176,106)],
'Plancha':['plank'],'Dead bug':['deadbug'],'Press Pallof':['pallof','C20,68'],'Elevación de piernas colgado':['legraise','',L(60,18,140,18)],'Plancha lateral':['sideplank'],'Bird dog':['birddog']
};
M.squat2=['100,30 100,47 101,70 102,93 98,90 100,115 98,139','128,60 114,72 112,95 110,118 80,108 112,112 98,139'];
function animation(name){const d=EXA[name];if(!d)return'';const [key,eq='',fix='']=d,front=key==='lateral'||key==='rearfly';
 const [A,B]=M[key].map(P),mir=p=>[200-p[0],p[1]],ln=a=>'M'+a.map(p=>p.join(' ')).join('L');
 /* trazo del cuerpo y del material para una pose */
 const body=q=>{const [h,s,e,w,hp,k,a,k2,a2]=q;let t=ln([h,s,hp,k,a])+ln([s,e,w]);if(k2)t+=ln([hp,k2,a2]);if(front)t+=ln([mir(s),mir(e),mir(w)])+ln([mir(s),s])+ln([mir(hp),hp])+ln([mir(hp),mir(k),mir(a)]);else t+=ln([a,[a[0]+(key==='prone'||key==='pronev'||key==='legcurl'?-1:9),a[1]]]);return t};
 const off=eq.startsWith('@');
 const at=q=>off?(eq[1]==='B'?q[4]:q[6]):eq==='B'&&key==='squat'?q[1]:q[3];
 const attr=(n,a,b)=>`<animate attributeName="${n}" values="${a};${a};${b};${b};${a}" keyTimes="0;.12;.45;.62;1" dur="3s" repeatCount="indefinite"/>`;
 const still=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const path=(a,b,cls)=>`<path class="${cls}" d="${a}">${still?'':attr('d',a,b)}</path>`;
 const dot=(a,b,r,cls)=>`<circle class="${cls}" cx="${a[0]}" cy="${a[1]}" r="${r}">${still?'':attr('cx',a[0],b[0])+attr('cy',a[1],b[1])}</circle>`;
 let w='';const kind=eq.replace('@','')[0];
 if(kind==='B')w=dot(at(A),at(B),11,'kg')+dot(at(A),at(B),2,'head');
 if(kind==='D'){w=dot(at(A),at(B),6,'kg');if(front)w+=dot(mir(at(A)),mir(at(B)),6,'kg')}
 if(kind==='K')w=dot(at(A),at(B),9,'kg');
 if(kind==='C'){const o=eq.slice(1).split(',').map(Number);w=path(ln([o,A[3]]),ln([o,B[3]]),'cable')+dot(A[3],B[3],4,'kg')}
 return `<svg class="anim" viewBox="0 -8 200 156" role="img" aria-label="Animación de ${name}"><g class="prop">${L(10,143,190,143)}${fix}</g>${still?`<g class="ghost"><path d="${body(B)}"/></g>`:''}${path(body(A),body(B),'body')}${dot(A[0],B[0],9,'head')}${w}</svg>`}
