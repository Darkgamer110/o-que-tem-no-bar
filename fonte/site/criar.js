// Criar receita: quatro telas (ingredientes, quantidades, preparo, copo e nome). O passo a passo é escrito pelo site
const BI=Object.fromEntries(Object.entries({gelo:'#eef4f8',agua:'#eef4f8',acucar:'#f8f6f0',sal:'#f8f8f8'}).map(([id,cor])=>[id,{id,n:id=='gelo'?'Gelo normal':BASE[id],p:'c',d:'j',cor}]));
const BC={gelo:'Gelos',agua:'Tônica, água e gás',acucar:'Xaropes e doces',sal:'Salgados e molhos'};
const TONS={Clara:'#efefe4',Dourada:'#d8b070','Média':'#a86a40',Escura:'#2a1410',Vermelha:'#d02838',Rosa:'#f07898',Laranja:'#ff9030',Amarela:'#f0d040',Verde:'#90c850',Azul:'#3088e0',Roxa:'#7a3098'};
const UNI=['ml','un','g','colher de sopa','colher de chá','copo','lata','xícara','fatia','cubo','folha','ramo','gota','pitada','bola'];
const MODOS={copo:['Montar no copo','Põe tudo e mexe'],shaker:['Bater e coar','Na coqueteleira, com coador'],despeja:['Bater sem coar','Vai tudo para o copo, com o gelo'],blender:['Liquidificador','Com fruta, leite ou sorvete'],soca:['Amassar no copo','Fruta ou folha com açúcar'],pan:['No fogão','Bebida quente'],mix:['Mexer e coar','Só bebidas, bem geladas'],seco:['Bater para espumar','Com clara: primeiro sem gelo'],camada:['Em camadas','Uma cor em cima da outra'],joga:['De um copo para outro','Mistura sem coqueteleira'],infusa:['Deixar curtindo','Descansa na geladeira'],jarra:['Na jarra','Para servir a turma']};
// estes ficam atrás de “Ver mais preparos”; os que batem ou mexem com gelo põem o gelo sozinhos
const MAISM=/^(mix|seco|camada|joga|infusa|jarra)$/,PGELO=/^(shaker|mix|despeja|seco|joga)$/;
const VS={jarra:'a jarra',furacao:'a taça',americano:'o copo',rocks:'o copo',high:'o copo',mart:'a taça',wine:'a taça',flute:'a taça',mug:'a caneca',shot:'o copinho',coupe:'a taça',cobre:'a caneca',copao:'o copão'};
const con=s=>new Set(s.split(' '));
const GASES=con('gas soda cola guarana fanta fantauva citrus tubaina cajuina tonica gingerale gingerbeer kombucha energetico espumante espsem cerveja cervpreta cervsem cervtrigo cervipa chopv guaranat sidra ice'),SUCO=con('limao siciliano limacravo laranja tangerina toranja'),BORDA=con('sal acucar chili'),TOPO=con('chantilly sorvete espuma'),
 MACIA=con('goiabada rapadura jambu hortela manjericao gengibre pimentad capim pepino zimbro cardamomo'),BATE=con('mangaba bacuri goiabada condensado sorvete iogurte acai banana manga abacate mamao ninho cupuacu graviola caja umbu seriguela tamarindo avela docel pacoca amendoim bombom achoc'),ESPEC=con('cravo canela anis gengibre cardamomo capim hibflor'),MISTO=con('creme leite leitecoco ovo mel');
const infCr=t=>inf(t.id)||BI[t.id]||{id:t.id,n:t.n||'Ingrediente',p:'c',d:'j',cor:'#c8a070',k:0,meu:1};
const teorCr=t=>infCr(t).a||0;

// ---------- quantidade de costume, tirada das próprias receitas do site ----------
let USO=null;
const uso=()=>{if(USO)return USO;USO={};for(const r of R)for(const t of r.it){const u=USO[t.a[0]]??={n:0,en:0,m:{},s:{}};u.n++;if(t.en)u.en++;const k=t.q+'|'+t.u+'|'+(t.en?1:'');u.m[k]=(u.m[k]||0)+1;u.s[t.u]=1}return USO};
const padrao=id=>{const y=tipoDe(id),u=uso()[y],i=infCr({id});if(y=='agua'||y=='gas')return{q:100,u:'ml',en:false};if(!u){const a=i.a||0;return i.p=='b'?{q:a>=30?50:a>=17?30:a?100:150,u:'ml',en:false}:/^x_/.test(y)?{q:15,u:'ml',en:false}:{q:1,u:'un',en:false}}
 const en=u.en*2>u.n,[q,un]=Object.entries(u.m).filter(([k])=>k.endsWith('|1')==en).sort((a,b)=>b[1]-a[1])[0][0].split('|');return{q:+q,u:un,en}};
const medidas=t=>{const y=tipoDe(t.id),s=Object.keys(uso()[y]?.s||{});return[...new Set([t.u,...s,...(SUCO.has(y)?['ml de suco']:[]),...UNI])]};
const passoQ=(q,u,d)=>{if(/^ml/.test(u)){const s=q+d*.01<20?5:q+d*.01<100?10:q+d*.01<300?25:50;return Math.max(5,Math.min(2000,d>0?Math.floor(q/s+.001)*s+s:Math.ceil(q/s-.001)*s-s))}
 if(/folha|gota|cubo|pitada|ramo|bola/.test(u))return Math.max(1,Math.min(99,Math.round(q)+d));return d<0&&q<=.5?.25:q<.5&&d>0?.5:Math.min(99,Math.max(.25,Math.round(q*2)/2+d*.5))};

// ---------- o preparo escrito sozinho ----------
const CURTO={gelo:'gelo',fogop:'licor paulista',raizes:'raízes amargas',southern:'licor de pêssego',pastis:'pastis',arak:'arak',ginsem:'gin sem álcool',espuma:'espuma de gengibre',ervam:'erva-mate',conhaque:'conhaque',whiskymel:'whisky com mel',cafe:'café',cereja_c:'cereja',ovo:'clara',gingerbeer:'ginger beer'};
const nomeP=t=>{const i=infCr(t);return CURTO[t.id]||(i.tipo||i.meu?i.n:min(i.n)).replace(/ \(.*/,'')};
// jeito: 'corta' vai em pedaços, 'puro' só o nome; sem jeito, a fruta cítrica vira suco
const parteP=(t,jeito)=>{const n=nomeP(t),y=tipoDe(t.id),u=t.u,p=t.q>1?'s':'';if(/polpa/.test(u)||y=='maracuja'&&jeito!='puro')return'polpa de '+n;if(u=='fatia'&&jeito!='corta'&&jeito!='puro')return`fatia${p} de ${n}`;
 if(SUCO.has(y)&&!t.en&&jeito!='corta')return'suco de '+n;if(FRUTA.has(y)&&(/^(un|fatia)$/.test(u)||jeito=='corta')&&!t.en)return jeito=='puro'?n:'pedaços de '+n;return u=='folha'||u=='ramo'||u=='fatia'?`${u}${p} de ${n}`:n};
const deAmassar=t=>{const y=tipoDe(t.id);return MACIA.has(y)||FRUTA.has(y)&&y!='maracuja'&&/^(un|fatia)$/.test(t.u)};
// quem escolheu amassar quer amassar: serve qualquer fruta e, se não houver, o que for sólido
const SOLIDO=/^(un|fatia|folha|ramo|cubo|colher|pitada|x[íi]cara|bola)/,praAmassar=r=>{for(const f of[deAmassar,t=>FRUTA.has(t.y)||SUCO.has(t.y),t=>SOLIDO.test(t.u)&&!/^(sal|canela|bitter)$/.test(t.y)]){const l=r.filter(f);if(l.length)return l}return[]};
const temGelo=l=>l.some(t=>!t.en&&/^gelo/.test(tipoDe(t.id)));
// coqueteleira e mexido só funcionam com gelo: se a pessoa não pôs, ele entra sozinho
const itensCr=c=>[...c.it,...(!c.liv&&(c.prep?c.prep.some(p=>PGELO.test(p.mp)&&p.ids.length):PGELO.test(c.mp))&&c.it.some(t=>!t.en)&&!temGelo(c.it)?[{id:'gelo',q:1,u:'copo',en:false,auto:1}]:[])];
function separa(c){const T=itensCr(c).map((t,k)=>({...t,k,y:tipoDe(t.id)})),v=T.filter(t=>!t.en),gelo=v.filter(t=>/^gelo/.test(t.y)),gas=v.filter(t=>GASES.has(t.y)),topo=c.mp=='blender'?[]:v.filter(t=>TOPO.has(t.y)),fora=new Set([...gelo,...gas,...topo]);
 const r=v.filter(t=>!fora.has(t)).sort((a,b)=>(b.y!='bitter'&&teorCr(b)>0)-(a.y!='bitter'&&teorCr(a)>0)||(a.y=='acucar')-(b.y=='acucar'));return{T,gelo,gas,topo,r,enf:T.filter(t=>t.en)}}
// o jeito escolhido só vale se houver o que bater, amassar ou esquentar
const valeModo=(mp,{r})=>mp=='soca'?praAmassar(r).length>0:mp=='pan'?r.some(t=>teorCr(t)<=20&&!/^(acucar|sal|canela|cravo)$/.test(t.y)):mp=='camada'?r.length>1:mp=='copo'||r.length>0;
// mais de um preparo: cada um escreve a sua parte, na ordem, só com o que a pessoa pôs nele
function passosVarios(c){const T=itensCr(c),S=[],pk=T.map(()=>0),junta=(f,mp)=>{const ix=T.map((t,k)=>k).filter(k=>f(T[k]));if(!ix.length)return;const o=passosCr({...c,prep:null,seg:S.length>0,mp,it:ix.map(k=>T[k])}),z=S.length;ix.forEach((k,j)=>pk[k]=z+(o.pk[j]||0));S.push(...o.s)};
 const borda=t=>t.en&&BORDA.has(tipoDe(t.id)),fora=t=>!t.en&&!t.auto&&!c.prep.some(p=>p.ids.includes(t.id));let gelo=T.some(t=>t.auto);junta(borda,'copo');
 c.prep.forEach((p,i)=>junta(t=>t.auto?gelo&&PGELO.test(p.mp)&&p.ids.length&&!(gelo=false):!t.en&&p.ids.includes(t.id)||i==c.prep.length-1&&fora(t),p.mp));junta(t=>t.en&&!borda(t),'copo');return{s:S,pk}}
// palpite do que vai em cada preparo; quem mexer com a mão manda
const reparte=c=>{const P=c.prep,X=separa({...c,prep:null,mp:'copo'}),acha=f=>P.find(f),so=X.T.filter(t=>!t.en),ult=P[P.length-1],soca=acha(p=>p.mp=='soca'),pan=acha(p=>p.mp=='pan'),bate=acha(p=>PGELO.test(p.mp)||/blender|infusa|jarra|camada/.test(p.mp)),copo=acha(p=>p.mp=='copo'),tem=new Set(P.flatMap(p=>p.ids));if(!c.prepEu)P.forEach(p=>p.ids=[]);
 for(const t of so){if(c.prepEu&&tem.has(t.id))continue;const y=t.y,a=soca&&(deAmassar(t)||y=='acucar'||FRUTA.has(y))?soca:pan&&(ESPEC.has(y)||teorCr(t)<=20&&!GASES.has(y)&&!/^gelo/.test(y)&&!bate)?pan:/^gelo/.test(y)?bate||copo||ult:GASES.has(y)?copo||ult:bate||copo||(P.find(p=>p!=soca&&p!=pan)||ult);a.ids.push(t.id)}};
function passosCr(c){if(c.prep)return passosVarios(c);const X=separa(c),{T,gelo,gas,topo,r,enf}=X,S=[],pk=T.map(()=>0),poe=(s,...l)=>{l.flat().forEach(t=>pk[t.k]=S.length);S.push(s)},o=VS[c.g],no='n'+o,nm=(l,j)=>lj(l.map(t=>parteP(t,j))).replace(/(pedaços de [^,]+?)(, | e )pedaços (?=de )/g,'$1$2'),mp=valeModo(c.mp,X)?c.mp:'copo';
 const borda=enf.filter(t=>BORDA.has(t.y)),fim=enf.filter(t=>!BORDA.has(t.y)),doce=r.filter(t=>t.y=='acucar'),pega=r.filter(deAmassar);
 const coar=()=>poe(/mart|coupe|flute/.test(c.g)?`Coe para ${o} gelada.`:`Coe para ${o}${c.g=='shot'?'':' com gelo'}.`),completa=()=>gas.length&&poe(`Complete com ${nm(gas)} e mexa de leve.`,gas);
 if(borda.length)poe(`Umedeça a borda d${o} e encoste no ${nm(borda)}.`,borda);
 if(mp=='shaker'||mp=='despeja'){const m=pega.filter(t=>!SUCO.has(t.y)||t.u=='fatia');if(m.length){const a=[...m,...doce],b=r.filter(t=>!a.includes(t));poe(`Amasse ${nm(a,'corta')} na coqueteleira.`,a);poe(`Junte ${nm([...b,...gelo])} e bata por 15 segundos.`,b,gelo)}else poe(`Bata ${nm(r)} com ${nm(gelo)} na coqueteleira por 15 segundos.`,r,gelo);mp=='despeja'?poe(`Despeje tudo ${no}, com o gelo.`):coar();completa()}
 else if(mp=='seco'){poe(`Bata ${nm(r)} sem gelo na coqueteleira por 15 segundos.`,r);poe(`Junte ${nm(gelo)} na coqueteleira e bata de novo por 15 segundos.`,gelo);coar();completa()}
 else if(mp=='joga'){poe(`Ponha ${nm(r)} com ${nm(gelo)} em um copo grande.`,r,gelo);poe('Passe de um copo para o outro, do alto, umas 6 vezes.');coar();completa()}
 else if(mp=='infusa'){poe(`Ponha ${nm(r,'corta')} em um pote com tampa.`,r);poe('Deixe descansar na geladeira por 4 horas.');poe(gelo.length?`Coe para ${o} com ${nm(gelo)}.`:`Coe para ${o}.`,gelo);completa()}
 else if(mp=='jarra'){poe(`Ponha ${nm(r,'corta')} em uma jarra e mexa.`,r);if(gelo.length||gas.length)poe(`Junte ${nm([...gelo,...gas])} na jarra e mexa de leve.`,gelo,gas);poe(c.g=='jarra'?'Sirva nos copos.':`Sirva ${no}.`)}
 else if(mp=='camada'){const pz=t=>/^(x_|grenadine|condensado|mel|agave)/.test(t.y)?0:teorCr(t)>=30?3:teorCr(t)>0?1:/^(creme|leitecoco)$/.test(t.y)?4:2,dz=r.filter(t=>/^(acucar|sal|canela)$/.test(t.y)),l=r.filter(t=>!dz.includes(t)).sort((a,b)=>pz(a)-pz(b)||teorCr(a)-teorCr(b));if(!l.length)l.push(...dz.splice(0));if(gelo.length)poe(`Ponha ${nm(gelo)} ${no}.`,gelo);l.forEach((t,i)=>poe(i?`Despeje ${nm([t])} devagar, nas costas de uma colher.`:`Ponha ${nm([t,...dz])} no fundo d${o}${dz.length?' e mexa':''}.`,...(i?[[t]]:[[t,...dz]])));if(gas.length)poe(`Complete com ${nm(gas)} bem devagar.`,gas)}
 else if(mp=='mix'){poe(`Mexa ${nm(r)} com bastante ${nm(gelo)} por 20 segundos.`,r,gelo);coar();completa()}
 else if(mp=='blender'){const f=r.filter(t=>FRUTA.has(t.y)&&!SUCO.has(t.y)&&t.y!='maracuja'&&/^(un|fatia)$/.test(t.u));if(f.length)poe(`Lave e pique ${nm(f,'puro')}.${f.some(t=>!/^(morango|amora|framboesa|mirtilo)$/.test(t.y))?' Tire casca e caroço, se tiver.':''}`,f);
  poe(`Bata ${lj([...r.map(t=>parteP(t,f.includes(t)?'puro':'')),...gelo.map(t=>parteP(t))])} no liquidificador até ficar liso.`,r.filter(t=>!f.includes(t)),gelo);poe(gas.length?`Sirva ${no} e complete com ${nm(gas)}.`:`Sirva ${no}.`,gas)}
 else if(mp=='pan'){const forte=r.filter(t=>teorCr(t)>20),q=r.filter(t=>!forte.includes(t)),coa=q.some(t=>/un|fatia|folha|ramo/.test(t.u)||ESPEC.has(t.y)&&t.u!='pitada');poe(`Esquente ${nm(q,'corta')} na panela por 5 minutos, em fogo baixo.`,q);if(forte.length)poe(`Desligue o fogo e junte ${nm(forte)}.`,forte);
  const s=coa?'coe para '+o:'sirva '+no;poe(gelo.length?`Espere esfriar e ${s} com ${nm(gelo)}.`:s[0].toUpperCase()+s.slice(1)+'.',gelo);completa()}
 else if(mp=='soca'){const a=[...new Set([...praAmassar(r),...doce])],b=r.filter(t=>!a.includes(t));poe(`Amasse ${nm(a,'corta')} ${no}.`,a);if(gelo.length)poe(`Encha ${o} de ${nm(gelo)}${b.length?', junte '+nm(b):''} e mexa.`,gelo,b);else if(b.length)poe(`Junte ${nm(b)} e mexa.`,b);completa()}
 else{const cheio=gelo.some(t=>t.u=='copo'&&t.q>=1||t.u!='copo'&&t.q>=4);if(gelo.length)poe(cheio?`Encha ${o} de ${nm(gelo)}.`:`Ponha ${nm(gelo)} ${no}.`,gelo);
  if(r.length)poe((gelo.length?`Junte ${nm(r)}`:`Ponha ${nm(r)} ${no}`)+(c.g=='shot'||r.length<2&&(gas.length||!gelo.length)?'':' e mexa')+'.',r);if(gas.length)gelo.length||r.length||c.seg?completa():poe(`Ponha ${nm(gas)} ${no}.`,gas)}
 if(topo.length)poe(`Ponha ${nm(topo)} por cima.`,topo);if(fim.length)poe(`Enfeite com ${nm(fim)}.`,fim);
 return{s:S,pk}}
const notaCr=c=>{if(c.prep){const k=c.prep.findIndex(p=>!p.ids.length);return k<0?'':`Falta escolher o que vai no preparo ${k+1}.`}const X=separa(c);if(!X.T.length)return'';if(!valeModo(c.mp,X))return{soca:'Falta o que amassar. Toque no que você quer pôr:',pan:'Falta o que esquentar. Toque no que você quer pôr:'}[c.mp]||'Só bebida com gás não dá para bater. Toque no que você quer pôr:';
 return X.gas.length&&/shaker|blender|despeja|seco/.test(c.mp)?`O que tem gás entra só no fim, para não vazar.`:X.T.some(t=>t.auto)?'O gelo entrou sozinho, porque este preparo precisa dele.':''};
// palpite de preparo e de copo pelos ingredientes; vale até a pessoa escolher
const sugere=c=>{const{gelo,gas,r}=separa({...c,mp:'copo',liv:true}),h=s=>r.some(t=>s.has(t.y)),alc=r.filter(t=>teorCr(t)&&t.y!='bitter'),outros=r.filter(t=>!teorCr(t)&&t.y!='acucar');
 if(!gelo.length&&r.some(t=>/^(cravo|canela|anis)$/.test(t.y))&&r.some(t=>/^(tinto|leite|agua|cafe|cha|s_maca|s_laranja)$/.test(t.y)))return'pan';if(c.it.some(t=>!t.en&&BATE.has(tipoDe(t.id))))return'blender';
 if(r.some(t=>deAmassar(t)&&(!SUCO.has(t.y)||t.u=='un'&&!gas.length&&r.some(x=>x.y=='acucar'))))return'soca';if(r.some(t=>t.y=='ovo'))return'seco';if(alc.length&&!gas.length&&(h(SUCO)||h(MISTO)||outros.some(t=>/^(x_|grenadine|maracuja)/.test(t.y))))return'shaker';return alc.length>1&&!outros.length&&!gas.length?'mix':'copo'};
const copoAuto=c=>{const X=separa(c),v=volume(brutoCr(c)),h=s=>X.gas.some(t=>s.includes(t.y)),g=c.mp=='jarra'?'jarra':c.mp=='pan'?'mug':h(['cerveja','cervpreta','cervsem'])&&X.r.length<2?'mug':h(['espumante','espsem'])&&!X.gelo.length?'flute':/mix|joga/.test(c.mp)?'mart':c.mp=='camada'&&v&&v<=60?'shot':c.mp=='soca'?(X.gas.length?'high':'rocks'):/shaker|despeja|seco/.test(c.mp)?(X.gas.length||v>170?'high':'rocks'):!X.gelo.length&&v&&v<=60?'shot':c.mp=='copo'&&!X.gas.length&&v<=120&&X.r.length?'rocks':'high';return v>ML[g]?v>350?'copao':'high':g};
// cor do líquido, não a da garrafa nem a da casca; o que é transparente quase não pesa
const LIQCR={energetico:'#e8d040',limao:'#cfe08a',siciliano:'#f2e694',tangerina:'#ff9a40'},CLAROCR=/^(vodka|gin|cachaca|rum|tequila|mezcal|pisco|sake|tonica|gas|agua|soda|seco|bianco)$/;
const corCr=c=>{if(TONS[c.tom])return[TONS[c.tom],TONS[c.tom]];let p=0,m=[0,0,0];for(const t of c.it){const y=tipoDe(t.id);if(t.en||/^gelo|^acucar$|^sal$/.test(y))continue;const h=LIQCR[y]||POLPA[y]||I[y]?.cor||infCr(t).cor,w=(mlDe({a:[y],q:t.q,u:t.u})||4)*(CLAROCR.test(y)?.06:1);p+=w;[1,3,5].forEach((i,k)=>m[k]+=w*parseInt(h.slice(i,i+2),16))}
 if(!p)return['#eceae0','#f8f7f2'];const hx=f=>'#'+m.map(x=>Math.min(255,Math.round(f(x/p))).toString(16).padStart(2,'0')).join('');return[hx(x=>x),hx(x=>x+(255-x)*.45)]};

// ---------- estado ----------
const crNovo=()=>({prep:null,prepEu:false,pa:0,id:null,n:'',g:'high',gEu:false,tom:'auto',it:[],mp:'copo',mpEu:false,liv:false,p:'',d:''});
const achaIt=n=>{const x=norm(n);return[...Object.values(X),...Object.values(I)].find(i=>norm(i.n)==x)||(k=>k&&BI[k])(Object.keys(BASE).find(k=>norm(BASE[k])==x))};
const brutoCr=c=>({g:c.g,s:[],it:itensCr(c).map(t=>{const i=inf(t.id),nu=t.id in BASE||i&&!i.tipo&&!i.meu;return{...(nu?{}:{n:infCr(t).n.slice(0,40)}),a:[i&&i.tipo&&!i.meu?i.tipo:t.id],q:Math.max(.25,+t.q||1),u:t.u,op:!!t.en,en:!!t.en}})});
const nomeAuto=c=>{const l=c.it.filter(t=>!t.en&&!(t.id in BASE)).sort((a,b)=>(teorCr(b)>0)-(teorCr(a)>0)).map(nomeP),s=l.length?l[0]+(l.length>1?' com '+lj(l.slice(1,3)):''):'Meu drink';return(s[0].toUpperCase()+s.slice(1)).slice(0,50)};
const linhasP=c=>c.p.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,10);
const montaCr=()=>{const c=ui.cr,a=c.liv?{s:linhasP(c)}:passosCr(c);return{...brutoCr(c),id:c.id||'minha-'+Date.now(),minha:true,n:(c.n.trim()||nomeAuto(c)).slice(0,50),c:corCr(c),...a,d:c.d.trim(),mp:c.mp,tom:c.tom,...(c.prep&&!c.liv?{prep:c.prep.map(p=>({mp:p.mp,k:p.ids.map(i=>c.it.findIndex(t=>t.id==i)).filter(k=>k>=0)}))}:{}),...(c.liv?{liv:true}:{})}};
let salvou=false;
function editar(r){salvou=false;ui.crb='';ui.crc='tipos';ui.cr=r?{id:r.id,n:r.n,g:COPO[r.g]?r.g:'high',gEu:true,tom:r.tom=='auto'||TONS[r.tom]?r.tom:Object.keys(TONS).find(k=>TONS[k]==r.c[0])||'auto',mp:MODOS[r.mp]?r.mp:metodo(r),mpEu:true,liv:!!r.liv||!r.mp,p:r.s.join('\n'),d:r.d||'',
  it:r.it.map(t=>{const a=t.a[0],i=t.n&&achaIt(t.n);return{id:i&&(i.id==a||i.tipo==a)?i.id:a,n:t.n||'',q:t.q,u:t.u,en:!!t.en}})}:crNovo();if(r&&Array.isArray(r.prep)&&r.prep.length>1&&!r.liv){ui.cr.prep=r.prep.filter(p=>MODOS[p.mp]).map(p=>({mp:p.mp,ids:p.k.map(k=>ui.cr.it[k]?.id).filter(Boolean)}));ui.cr.prepEu=true;ui.cr.pa=0}if(location.hash=='#criar')criar(1);else location.hash='criar'}
// ao escolher “Na jarra”, as medidas de 1 copo viram de 5; ao sair, voltam
const daJarra=(c,mp)=>{const f=mp=='jarra'&&c.mp!='jarra'&&volume(brutoCr(c))<600?5:mp!='jarra'&&c.mp=='jarra'&&volume(brutoCr(c))>=600?.2:0;if(f)c.it.forEach(t=>{const q=t.q*f;t.q=/^ml/.test(t.u)?Math.max(5,Math.min(2000,Math.round(q/5)*5)):Math.max(.25,Math.round(q*4)/4)})};
const ajusta=()=>{const c=ui.cr;if(c.prep){c.prep.forEach(p=>p.ids=p.ids.filter(naRec));reparte(c)}else if(!c.liv&&!c.mpEu)c.mp=sugere(c);if(!c.gEu)c.g=copoAuto(c)};

// ---------- procurar ingrediente: aceita nome, marca, apelido e erro de digitação ----------
// rótulos que a pessoa procura pelo nome da casa que faz
const OUTRO=Object.fromEntries('m-red-label m-black-label m-double-black m-gold-label m-green-label m-blue-label'.split(' ').map(i=>[i,'johnnie walker']));
const procura=(q,lim=36)=>{const x=norm(q),s=som(q),ap=APELIDO[x.replace(/ /g,'')],tudo=[...Object.values(BI),...Object.values(X),...Object.values(I)],g=i=>i.tipo?I[i.tipo]:null;
 const nota=i=>{const n=norm(i.n),t=g(i);return i.id==ap?0:n==x?0:n.startsWith(x)?1:n.split(/[ -]/).some(p=>p.startsWith(x))?2:n.includes(x)?3:OUTRO[i.id]&&(OUTRO[i.id].includes(x)||s.length>3&&som(OUTRO[i.id]).startsWith(s))?3.5:t&&norm(t.n).startsWith(x)?4:s.length>2&&sons(i).some(p=>p.startsWith(s))?5:s.length>3&&somDe(i).includes(s)?6:t&&(norm(t.n).includes(x)||t.id==ap)?7:9};
 let l=tudo.map((i,k)=>[i,nota(i),k]).filter(a=>a[1]<9);if(!l.length&&s.length>3)l=tudo.map((i,k)=>[i,Math.min(longe(s,somDe(i)),OUTRO[i.id]?longe(s,som(OUTRO[i.id])):9),k]).filter(a=>a[1]<=(s.length>6?2:1)).map(([i,d,k])=>{let c=0;const n=OUTRO[i.id]?som(OUTRO[i.id]):somDe(i);while(c<s.length&&n[c]==s[c])c++;return[i,d*20-c,k]});
 return l.sort((a,b)=>a[1]-b[1]||marcado(b[0].id)-marcado(a[0].id)||!!a[0].tipo-!!b[0].tipo||a[2]-b[2]).map(a=>a[0]).slice(0,lim)};
const maisUsados=()=>Object.entries(uso()).sort((a,b)=>b[1].n-a[1].n).map(([id])=>inf(id)||BI[id]).filter(Boolean).slice(0,42);
// o que costuma ir junto com o que já foi escolhido, contado nas receitas do site
const combina=c=>{const tem=new Set(c.it.map(t=>tipoDe(t.id))),m={};for(const r of R){const k=r.it.filter(t=>t.a.some(a=>tem.has(a))&&!t.a.includes('gelo')).length;if(k)for(const t of r.it)if(!t.a.some(a=>tem.has(a)))m[t.a[0]]=(m[t.a[0]]||0)+k**3*(FAMA.has(r.id)?2:1)}return Object.entries(m).sort((a,b)=>b[1]-a[1]).map(([id])=>inf(id)||BI[id]).filter(Boolean).slice(0,30)};
const daCat=k=>{const p=CATS.b[k]?'b':'c',l=CATS[p][k]||[];return[...Object.keys(BC).filter(b=>BC[b]==k).map(b=>BI[b]),...l.filter(i=>!I[i].tipo).flatMap(t=>[I[t],...Object.values(X).filter(x=>x.tipo==t),...l.filter(i=>I[i].tipo==t).map(i=>I[i])])]};

// ---------- as quatro telas ----------
const EC=['Ingredientes','Medidas','Preparo','Copo e nome'];
const naRec=id=>ui.cr.it.some(t=>t.id==id);
function criar(n){ui.cr??=crNovo();const c=ui.cr;if(!c.it.length)n=1;c.et=n;$('criar').dataset.et=n;ajusta();$('c-tit').textContent=c.id?'Mudar receita':'Criar receita';$('c-volta').textContent=n>1?'← '+EC[n-2]:'← Receitas';$('c-salva').hidden=!c.id||n==4;$('c-msg').textContent='';
 $('c-nav').innerHTML=EC.map((x,i)=>`<button type="button" data-et="${i+1}" aria-pressed="${i+1==n}"${c.it.length||!i?'':' disabled'}><b>${i+1}</b><span>${x}</span></button>`).join('');$('c-nav').querySelector('[aria-pressed=true]').scrollIntoView({block:'nearest',inline:'center'});
 $('c-seg').textContent=n<4?'Continuar':'Salvar receita';if(n==1){ui.crc??='tipos';$('c-busca').value=ui.crb||'';ui.crl=null;estante(true)}if(n==2)quantos();if(n==3)modos();if(n==4)final();$('c-form').querySelector(`[data-p="${n}"]`).scrollTop=0;pintaCr()}
function estante(novo){const c=ui.cr,q=(ui.crb||'').trim(),el=$('c-est');if(ui.crc=='comb'&&!c.it.length)ui.crc='tipos';const tipos=!q&&ui.crc=='tipos';
 const TIT={top:'Mais usados',comb:'Combina com o seu drink',tenho:'Do meu bar',sab:'Sabores de gelo'};$('c-cats').innerHTML=q?'':tipos?[...(meus().length?[['tenho',`Meu bar (${meus().length})`]]:[]),['top','Mais usados'],...(c.it.length?[['comb','Combina']]:[])].map(([k,n])=>`<button type="button" class="pill" data-cc="${k}">${n}</button>`).join(''):`<button type="button" class="volta" data-cc="tipos">← Todos os tipos</button><h2>${esc(TIT[ui.crc]||ui.crc)}</h2>`;
 if(tipos){if(!novo&&el.dataset.t)return;const x=el.scrollTop;el.dataset.t=1;ui.crl=null;el.innerHTML=menuTipos('b')+menuTipos('c');vigia(el);el.scrollTop=novo?0:x;return}delete el.dataset.t;
 const l=q?procura(q):novo||!ui.crl?(ui.crc=='top'?maisUsados():ui.crc=='comb'?combina(c):ui.crc=='tenho'?meus():ui.crc=='sab'?[...sabores_(''),I.gelo_sab]:daCat(ui.crc)):null;if(!q&&l)ui.crl=l.map(i=>i.id);
 // digitando, o que já estava na tela fica parado e só o que é novo entra animado
 const antes=new Set(q?[...el.querySelectorAll('[data-ci]')].map(b=>b.dataset.ci):[]),cartao=(i,k)=>`<button type="button" data-ci="${esc(i.id)}"${antes.has(i.id)?' class="ja"':''} style="--k:${q?0:Math.min(k,14)}" aria-pressed="${naRec(i.id)}">${q&&k<12?`<i class="ar" data-a="${esc(i.id)}">${arteVer(i)}</i>`:slot(i.id)}<span>${esc(i.n)}</span></button>`;
 if(!l){el.querySelectorAll('[data-ci]').forEach(b=>b.setAttribute('aria-pressed',naRec(b.dataset.ci)));return}
 const novoI=q&&!l.some(i=>norm(i.n)==norm(q))?`<div class="outro"><p>${l.length?'Não é nenhum destes?':`Não achei “${esc(q)}”.`}</p><div class="row"><button type="button" class="pill${l.length?'':' main'}" data-usa>+ Usar “${esc(q.slice(0,40))}”</button><button type="button" class="pill" data-diz>Dizer o que é</button></div></div>`:'';
 el.innerHTML=(l.length?`<div class="grade">${l.map(cartao).join('')}</div>`:'')+novoI;el.scrollTop=0;vigia(el)}
const tiraX='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
// uma linha por ingrediente, com menos e mais
function quantos(){const c=ui.cr,l=itensCr(c);$('c-its').innerHTML=l.map((t,k)=>t.auto?`<div class="cq auto">${slot('gelo')}<b>Gelo</b><p class="note">Entra sozinho: ${MODOS[c.mp][0].toLowerCase()} precisa de gelo.</p></div>`:`<div class="cq" data-l="${k}">${slot(t.id)}<b>${esc(infCr(t).n)}</b><button type="button" class="pill" data-enf aria-pressed="${!!t.en}">Enfeite</button><button type="button" class="x" data-tira="${esc(t.id)}" aria-label="Tirar ${esc(infCr(t).n)}">${tiraX}</button>
  <div class="ql"><div class="passo"><button type="button" class="pill" data-q="-1" aria-label="Menos">−</button><input type="number" min="0" step="any" inputmode="decimal" data-k="q" value="${+(+t.q).toFixed(2)}" aria-label="Quantidade de ${esc(infCr(t).n)}"><button type="button" class="pill" data-q="1" aria-label="Mais">+</button></div>
  <select data-k="u" aria-label="Medida de ${esc(infCr(t).n)}">${medidas(t).map(u=>`<option value="${esc(u)}"${u==t.u?' selected':''}>${esc(u=='un'?'unidade':u)}</option>`).join('')}</select></div></div>`).join('')+'<p class="note">Marque Enfeite no que é só para ficar bonito. Ele não conta para dizer se dá para fazer.</p>';vigia($('c-its'))}
// o que oferecer quando o preparo escolhido ainda não tem com o que ser feito
const FALTA={soca:['limao','hortela','morango','gengibre'],pan:['agua','leite','cafe','tinto'],shaker:['limao','s_laranja','grenadine','leite']};
const listaP=c=>{const r=montaCr(),u=utensilios(r),nota=c.liv?'':notaCr(c),poe=c.liv||c.prep||valeModo(c.mp,separa(c))?[]:FALTA[c.mp]||FALTA.shaker;return(u.length?`<p class="usa">${ICU[u.find(x=>ICU[x.n])?.n]||ICU.outro}<b>Precisa de ${esc(lj(u.map(x=>x.n)))}</b></p>`:'')+(nota?`<p class="${poe.length?'aviso':'note'}">${esc(nota)}</p>`:'')+(poe.length?`<div class="poe">${poe.map(id=>`<button type="button" data-poe="${id}">${slot(id)}<span>${esc((inf(id)||BI[id]).n)}</span></button>`).join('')}</div>`:'')+(c.liv?'':`<ol>${r.s.map((s,k)=>`<li style="--k:${k}">${esc(s)}</li>`).join('')}</ol>`)};
const FRASE={gelo:['Pôr gelo','monta',c=>`Encha ${VS[c.g]} de gelo.`],soca:['Amassar','soca',c=>`Amasse a fruta n${VS[c.g]}.`],shaker:['Bater com gelo','shaker',()=>'Bata tudo com gelo na coqueteleira.'],blender:['Liquidificador','blender',()=>'Bata tudo no liquidificador.'],mix:['Mexer com gelo','mix',()=>'Mexa tudo com bastante gelo por 20 segundos.'],despeja:['Despejar com gelo','despeja',c=>`Despeje tudo n${VS[c.g]}, com o gelo.`],coa:['Coar','coa',c=>`Coe para ${VS[c.g]}.`],camada:['Em camadas','camada',()=>'Despeje devagar, nas costas de uma colher.'],infusa:['Descansar','infusa',()=>'Deixe em um pote com tampa na geladeira por 4 horas.'],pan:['Esquentar','pan',()=>'Esquente em fogo baixo, sem ferver.']};
function modos(){const c=ui.cr,s=sugere(c);$('c-liv').textContent=c.liv?'Deixar o site escrever':'Escrever do meu jeito';$('c-plab').hidden=!c.liv;$('c-passos').value=c.p;
 $('c-modos').className=c.liv?'modos frases':c.prep?'modos curtos':'modos';$('c-modos').innerHTML=c.liv?Object.entries(FRASE).map(([k,[n,v]])=>`<button type="button" data-fr="${k}">${vaso(v)}<b>${n}</b></button>`).join(''):Object.entries(MODOS).filter(([k])=>!MAISM.test(k)||ui.crm||k==s||k==(c.prep?c.prep[c.pa].mp:c.mp)).map(([k,[n,d]])=>`<button type="button" data-mp="${k}" aria-pressed="${k==(c.prep?c.prep[c.pa].mp:c.mp)}">${vaso(k=='copo'?'monta':k)}<b>${n}</b><small${k==s&&!c.prep?' class="sug"':''}>${k==s&&!c.prep?'Sugerido':d}</small></button>`).join('');
 $('c-vm').hidden=c.liv;$('c-vm').textContent=ui.crm?'Ver menos preparos':'Ver mais preparos';$('c-mais').hidden=c.liv||!!c.prep||c.it.filter(t=>!t.en).length<2;$('c-prep').hidden=!c.prep||c.liv;if(c.prep&&!c.liv)preps();
 $('c-ptit').textContent=c.liv?'Toque no que você faz, ou escreva':'O passo a passo fica assim';$('c-lista').innerHTML=listaP(c);vigia($('c-lista'))}
// os preparos em ordem, e embaixo os ingredientes: preto é o que vai no preparo aberto
function preps(){const c=ui.cr,P=c.prep,p=P[c.pa],onde=id=>P.map((x,i)=>x.ids.includes(id)?i+1:0).filter(Boolean),l=c.it.filter(t=>!t.en);
 $('c-prep').innerHTML=`<h2>Seus preparos, na ordem</h2><div class="fila">${P.map((x,i)=>`<button type="button" data-pa="${i}" aria-pressed="${i==c.pa}"><b>${i+1}</b><span>${MODOS[x.mp][0]}<small>${x.ids.length?esc(lj(x.ids.map(id=>nomeP(c.it.find(t=>t.id==id))))):'Nada escolhido ainda'}</small></span></button>`).join('')}${P.length<4?'<button type="button" class="mais" data-pmais>+ Outro preparo</button>':''}</div>
 <h2>O que vai no preparo ${c.pa+1}?</h2><p class="note">Toque nos ingredientes. O que ficar preto entra em “${MODOS[p.mp][0]}”.</p><div class="grade vai">${l.map(t=>{const o=onde(t.id),x=o.includes(c.pa+1);return`<button type="button" class="ja" data-vai="${esc(t.id)}" aria-pressed="${x}">${slot(t.id)}<span>${esc(infCr(t).n)}</span><small>${x?'Vai neste':o.length?'Está no '+o.join(' e '):'Sem preparo'}</small></button>`}).join('')}</div><p class="row"><button type="button" class="pill" data-ptira>Tirar o preparo ${c.pa+1}</button></p><h2>Como é o preparo ${c.pa+1}?</h2>`;vigia($('c-prep'))}
function novoPrep(){const c=ui.cr;if(!c.prep)c.prep=[{mp:c.mp,ids:c.it.filter(t=>!t.en).map(t=>t.id)}];const ja=c.prep.map(p=>p.mp),mp=c.it.some(deAmassar)&&!ja.includes('soca')&&!ja.includes('blender')?'soca':['shaker','copo','blender','mix','pan','soca'].find(m=>!ja.includes(m));
 if(mp=='soca'&&!c.prepEu){c.prep.unshift({mp,ids:[]});aoSocar(c);c.pa=0}else{c.prep.push({mp,ids:[]});c.pa=c.prep.length-1}c.mpEu=true;ajusta();modos();pintaCr();bate(mp)}
function final(){const c=ui.cr,r=montaCr();$('c-nome').value=c.n;$('c-nome').placeholder=nomeAuto(c);$('c-dica').value=c.d;$('c-apaga').hidden=!c.id;delete $('c-apaga').dataset.certo;$('c-apaga').textContent='Apagar esta receita';coposCr(r)}
// o primeiro botão devolve a escolha ao site; os outros fixam o copo (gEu)
const botoesCopo=(r,c,v=volume(r))=>{const a=copoAuto(c),q=(g,k,n,d,on)=>`<button type="button" data-g="${k}" aria-pressed="${on}"><i class="mini">${drink({...r,g})}</i>${n}<small>${d}</small></button>`;return q(a,'auto','Automático','O site escolhe',!c.gEu)+Object.keys(COPO).map(g=>q(g,g,COPO[g],v>ML[g]*1.05?'Não cabe':ML[g]+' ml',c.gEu&&g==c.g)).join('')};
const poeCopo=g=>{const c=ui.cr;c.gEu=g!='auto';c.g=c.gEu?g:copoAuto(c);pintaCr()};
function abreCopoCr(){$('crc-copos').innerHTML=botoesCopo(montaCr(),ui.cr);$('dcrc').showModal();$('dcrc').scrollTop=0;$('crc-copos').querySelector('[aria-pressed=true]')?.focus({preventScroll:true})}
$('dcrc').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;poeCopo(b.dataset.g);if(ui.cr.et==4)coposCr();else if(ui.cr.et==3)modos();$('dcrc').close();$('c-tcopo').focus({preventScroll:true})});
function coposCr(r=montaCr()){const c=ui.cr,v=volume(r);$('c-copos').innerHTML=botoesCopo(r,c,v);
 $('c-tons').innerHTML=['auto',...Object.keys(TONS)].map(t=>`<button type="button" data-tom="${t}" aria-pressed="${t==c.tom}"><i class="mini">${drink({...r,c:corCr({...c,tom:t})})}</i>${t=='auto'?'Natural':t}</button>`).join('')}

// ---------- o copo que enche enquanto a pessoa monta ----------
const calmo=matchMedia('(prefers-reduced-motion:reduce)');let batendo;
function pintaCr(){const c=ui.cr;if(!c)return;const r=montaCr(),p=$('c-copo'),v=volume(r),n=v?Math.max(.12,Math.min(1,(v/(ML[c.g]*.8))**.8)):0,antes=+p.style.getPropertyValue('--n')||0,tg=temGelo(itensCr(c)),de=c.it.filter(t=>t.en).length,sig=JSON.stringify([c.g,r.c,r.it.map(t=>t.a[0]+t.en),r.s]);
 if(p.sig!=sig){p.sig=sig;const mudaG=tg&&!p.tg,mudaE=de>(p.de||0);p.innerHTML=drink(r);p.className=(tg&&!mudaG?'':'semgelo ')+(mudaE?'semdec':'');void p.offsetWidth;p.className=n>antes+.02?'enche':''}else p.classList.remove('vaso');p.tg=tg;p.de=de;p.style.setProperty('--n',n);
 $('c-tcopo').setAttribute('aria-label',`${COPO[c.g]}, ${c.gEu?'escolhido por você':'automático'}. Trocar copo`);const N=numeros(r),k=c.it.length,en=c.it.some(t=>tipoDe(t.id)=='energetico')&&N.a>.05;$('c-qn').textContent=c.n.trim()||(k?nomeAuto(c):'Seu drink');
 $('c-res').textContent=k?`${k} ${k>1?'ingredientes':'ingrediente'}${v?`, ${Math.round(v/5)*5} ml`:''}`:'Escolha o que vai no drink';$('c-nums').textContent=k?[N.forca+(N.ab>=.5?`, ${Math.round(N.ab)}%`:''),N.a>.05?N.a.toFixed(1).replace('.',',')+(N.a<1.95?' dose':' doses')+' de álcool'+(N.rd>1?' por copo':''):''].filter(Boolean).join('. '):'Toque nos desenhos e veja o copo encher';
 $('c-av').textContent=v>ML[c.g]*1.05?`São ${Math.round(v/10)*10} ml e ${VS[c.g]} tem ${ML[c.g]} ml. Diminua ou troque o copo.`:N.a>=3?`Está muito forte: ${N.a.toFixed(1).replace('.',',')} doses em um ${N.rd>1?'copo':'drink'} só.`:en?'Energético disfarça a embriaguez.':'';
 const ch=$('c-chips'),s2=c.it.map(t=>t.id).join();if(ch.sig!=s2){const nv=(ch.sig||'').split(',').length<c.it.length;ch.sig=s2;ch.innerHTML=c.it.map(t=>`<button type="button" data-tira="${esc(t.id)}" aria-label="Tirar ${esc(infCr(t).n)}">${slot(t.id)}<span>${esc(infCr(t).n)}</span>${tiraX}</button>`).join('');vigia(ch);if(nv)ch.scrollLeft=1e5}
 $('c-nav').querySelectorAll('[data-et]').forEach((b,i)=>b.disabled=i>0&&!k);$('c-seg').disabled=!k}
// o desenho sai do lugar tocado, vai até o copo e vira (garrafa) ou cai dentro
function voa(el,id){if(calmo.matches||!el?.animate)return 0;const a=el.getBoundingClientRect(),b=$('c-copo').getBoundingClientRect(),i=infCr({id}),v='bqlec'.includes(i.d)&&!(id in BASE);if(!a.width||!b.width)return 0;const f=document.createElement('i');f.className='voa';f.innerHTML=el.innerHTML||monta(arteDe(i));f.style.cssText=`left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;document.body.append(f);
 const z=Math.min(1,b.height*.55/a.height),x=b.left+b.width/2-a.left-a.width/2,y=b.top+b.height*.24-a.top-a.height/2,t=(px,py,s,r)=>`translate(${px}px,${py}px) scale(${s}) rotate(${r}deg)`;
 f.animate(v?[{transform:t(0,0,1,0),opacity:1},{transform:t(x*.6,y*.75-40,(1+z)/2,-8),opacity:1,offset:.35},{transform:t(x-b.width*.12,y-6,z,0),opacity:1,offset:.6},{transform:t(x-b.width*.12,y,z,112),opacity:1,offset:.85},{transform:t(x-b.width*.12,y-10,z,60),opacity:0}]:[{transform:t(0,0,1,0),opacity:1},{transform:t(x*.6,y*.8-50,(1+z)/2,-14),opacity:1,offset:.4},{transform:t(x,y-10,z,4),opacity:1,offset:.65},{transform:t(x,y+b.height*.42,z*.6,24),opacity:0}],{duration:820,easing:'cubic-bezier(.4,.1,.3,1)'}).onfinish=()=>f.remove();setTimeout(()=>f.remove(),1500);return v?430:480}
let caindo;const depois=ms=>{clearTimeout(caindo);if(ms)caindo=setTimeout(pintaCr,ms);else pintaCr()};
function poeCr(id,el,nome){const c=ui.cr;if(naRec(id))return tiraCr(id);if(c.it.length>=14){$('c-av').textContent='Já são 14 ingredientes. Tire um para pôr outro.';return}c.it.push({id,n:nome||infCr({id}).n,...padrao(id)});ajusta();depois(voa(el,id));estante()}
function tiraCr(id){const c=ui.cr;c.it=c.it.filter(t=>t.id!=id);ajusta();if(!c.it.length&&c.et>1){location.hash='criar';return}if(c.et==1)estante();if(c.et==2)quantos();if(c.et==3)modos();if(c.et==4)coposCr();pintaCr()}
// quem escreve do próprio jeito não precisa lembrar da palavra certa: o site completa o que falta
const arruma=c=>{const l=linhasP(c).map(s=>s.replace(/\b(coc?que?teleira|coqueteira|coquiteleira|cocketeleira|cocteleira|shaker)\b/gi,'coqueteleira').replace(/\b(liquidificadora?|liquidificado|liquificador|blender)\b/gi,'liquidificador').replace(/(^|[.;,]\s*| e )(bater?|batê|agit[ea]r?|chacoalh[ea]r?|sacud[ea]r?|amassar?|macer[ea]r?|soc[ao]r?|esmag[au]e?r?|mexer?|coar?|esquentar?|aquec[ea]r?|ferver?)(?=\s|[.,]|$)/gi,(x,a,v)=>{const w=norm(v),n=/^(bat|agit|chac|sacud)/.test(w)?'bata':/^(amass|mac|soc|esmag)/.test(w)?'amasse':/^mex/.test(w)?'mexa':/^coa/.test(w)?'coe':/^ferv/.test(w)?'ferva':'esquente';return a+(v[0]!=v[0].toLowerCase()?n[0].toUpperCase()+n.slice(1):n)}));
 const x=norm(l.join(' '));if(!/coqueteleira|liquidificador|batedor|garfo|mixer/.test(x)){const k=l.findIndex(s=>/\bbata\b/i.test(s));if(k>=0){const o=c.it.some(t=>BATE.has(tipoDe(t.id)))?'no liquidificador':'na coqueteleira';l[k]=l[k].replace(/\s*\.?$/,` ${o}.`)}}
 if(/\b(esquente|ferva)\b/.test(x)&&!/fogo|micro/.test(x)){const k=l.findIndex(s=>/\b(esquente|ferva)\b/i.test(s));l[k]=l[k].replace(/\s*\.?$/,' em fogo baixo.')}return l.join('\n')};
const lidoLiv=()=>{const c=ui.cr;c.mp=metodo({s:linhasP(c)});$('c-lista').innerHTML=listaP(c)};
// limão em ml de suco vira limão inteiro, porque é ele que vai ser amassado
const aoSocar=c=>c.it.forEach(t=>{if(!t.en&&SUCO.has(tipoDe(t.id))&&/^ml/.test(t.u)){t.q=Math.max(.5,Math.round(t.q/30*2)/2);t.u='un'}});
function bate(q=ui.cr.mp){const p=$('c-copo'),m=q=='copo'?'monta':q;clearTimeout(batendo);p.querySelector('.vs')?.remove();if(!VASO[m]||calmo.matches)return;p.insertAdjacentHTML('beforeend',vaso(m));void p.offsetWidth;p.classList.add('vaso');batendo=setTimeout(()=>p.classList.remove('vaso'),1700)}
function salvaCr(){const c=ui.cr;if(!c.it.some(t=>!t.en)){$('c-av').textContent='Ponha pelo menos um ingrediente que não seja enfeite.';location.hash=c.it.length?'criar-2':'criar';return}if(c.liv)c.p=arruma(c);const r=montaCr();if(!r.s.length){c.liv=false;Object.assign(r,passosCr(c));delete r.liv}
 // ingrediente que o site não conhece entra também em Meu bar, para poder ser marcado
 const ops={['r-'+r.id]:{k:'r',r}};for(const t of r.it){const id=t.a[0];if(!inf(id)&&!(id in BASE))ops['i-'+id]={k:'i',n:t.n,p:'c',tipo:null,t:Date.now()}}
 ui.cr=null;salvou=true;mudar(ops);aberta=r;volta='receitas';location.hash='r-'+r.id}
const vaiCr=n=>location.hash=n>1?'criar-'+n:'criar';
// o que veio da janela "Dizer o que é" entra direto na receita
const veioItem=id=>{ui.crb=$('c-busca').value='';ui.crl=null;if(!naRec(id))poeCr(id,null);estante(true)};
const usaTexto=()=>{const n=(ui.crb||'').trim().slice(0,40);if(!n)return;const i=achaIt(n);ui.crb=$('c-busca').value='';ui.crl=null;const id=i?i.id:'x-'+slug(n);if(!naRec(id))poeCr(id,null,n);estante(true)};
const cf=$('c-form');cf.addEventListener('submit',e=>e.preventDefault());
$('criar').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=ui.cr,s=b.dataset,volta1=q=>$('criar').querySelector(q)?.focus({preventScroll:true});
 if(s.ci=='gelo_sab'&&ui.crc!='sab'&&!naRec('gelo_sab')){ui.crc='sab';ui.crb=$('c-busca').value='';ui.crl=null;estante(true)}
 else if(s.ci){const q=ui.crb,novo=!naRec(s.ci);poeCr(s.ci,b.querySelector('.ar'));if(q&&novo){ui.crb=$('c-busca').value='';estante(true)}}
 else if(s.cc||s.tipo){s.cc||=s.tipo;ui.crc=s.cc;ui.crb=$('c-busca').value='';estante(true);$('c-cats').querySelector('button')?.focus({preventScroll:true})}
 else if(s.usa!=null)usaTexto();
 else if(s.diz!=null){item(null,ui.crb.trim());ed.cr=true}
 else if(s.tira)tiraCr(s.tira);
 else if(s.et)vaiCr(+s.et);
 else if(b.id=='c-seg')c.et<4?vaiCr(c.et+1):salvaCr();
 else if(b.id=='c-salva')salvaCr();
 else if(b.id=='c-volta')c.et>1?vaiCr(c.et-1):location.hash='receitas';
 else if(s.q||s.enf!=null){const k=b.closest('[data-l]').dataset.l,t=c.it[k];if(s.q)t.q=passoQ(+t.q||0,t.u,+s.q);else t.en=!t.en;ajusta();if(s.q)b.parentNode.querySelector('input').value=+t.q.toFixed(2);else{b.setAttribute('aria-pressed',t.en);if(!!$('c-its').querySelector('.auto')!=itensCr(c).some(x=>x.auto)){quantos();volta1(`[data-l="${k}"] [data-enf]`)}}pintaCr()}
 else if(s.poe){if(!naRec(s.poe))c.it.push({id:s.poe,n:infCr({id:s.poe}).n,...padrao(s.poe),en:false});if(c.mp=='soca')aoSocar(c);ajusta();modos();voa(b.querySelector('.ar'),s.poe);pintaCr();setTimeout(bate,500)}
 else if(b.id=='c-vm'){ui.crm=!ui.crm;modos();volta1('#c-vm')}
 else if(s.pmais!=null||b.id=='c-mais'){novoPrep();$('criar').querySelector('[data-p="3"]').scrollTop=0}
 else if(s.pa){c.pa=+s.pa;modos();bate(c.prep[c.pa].mp)}
 else if(s.vai){const P=c.prep,p=P[c.pa],x=p.ids.includes(s.vai);c.prepEu=true;if(x){p.ids=p.ids.filter(i=>i!=s.vai);const v=P[c.pa?c.pa-1:1];if(!P.some(q=>q.ids.includes(s.vai)))v.ids.push(s.vai)}else{if(!/^gelo/.test(tipoDe(s.vai)))P.forEach(q=>q.ids=q.ids.filter(i=>i!=s.vai));p.ids.push(s.vai)}modos();pintaCr();volta1(`[data-vai="${CSS.escape(s.vai)}"]`)}
 else if(s.ptira!=null){c.prep.splice(c.pa,1);c.pa=0;if(c.prep.length<2){c.mp=c.prep[0].mp;c.prep=null;c.prepEu=false}ajusta();modos();pintaCr()}
 else if(s.mp&&c.prep){c.prep[c.pa].mp=s.mp;if(s.mp=='soca')aoSocar(c);ajusta();modos();pintaCr();bate(s.mp)}
 else if(s.mp){daJarra(c,s.mp);c.mp=s.mp;c.mpEu=true;if(s.mp=='soca')aoSocar(c);ajusta();modos();pintaCr();bate();volta1(`[data-mp="${s.mp}"]`)}
 else if(s.fr){c.p=(c.p.trim()?c.p.trim()+'\n':'')+FRASE[s.fr][2](c);$('c-passos').value=c.p;$('c-passos').scrollTop=1e5;lidoLiv();pintaCr();bate()}
 else if(b.id=='c-liv'){if(!c.liv){c.p=passosCr(c).s.join('\n');c.liv=true;c.prep=null;c.prepEu=false}else{c.liv=false;if(!MODOS[c.mp])c.mp=sugere(c)}modos();pintaCr()}
 else if(b.id=='c-tcopo')abreCopoCr();
 else if(s.g){poeCopo(s.g);coposCr();volta1(`[data-g="${s.g}"]`)}
 else if(s.tom){c.tom=s.tom;coposCr();pintaCr();volta1(`[data-tom="${s.tom}"]`)}
 else if(b.id=='c-apaga'){if(s.certo){const id=c.id;ui.cr=null;salvou=true;mudar({['r-'+id]:null,['f-'+id]:null});location.hash='receitas'}else{s.certo=1;b.textContent='Toque de novo para apagar'}}});
cf.addEventListener('input',e=>{const t=e.target,c=ui.cr,l=t.closest('[data-l]');if(l){const x=c.it[l.dataset.l];if(t.dataset.k=='q')x.q=Math.max(0,Math.min(2000,parseFloat(String(t.value).replace(',','.'))||0));else{const de=x.u;x.u=t.value;if(/^ml/.test(de)!=/^ml/.test(x.u)){x.q=/^ml/.test(x.u)?(/^ml$/.test(padrao(x.id).u)?padrao(x.id).q:30):1;l.querySelector('input').value=x.q}}ajusta();pintaCr()}
 else if(t.id=='c-nome'){c.n=t.value;pintaCr()}else if(t.id=='c-dica')c.d=t.value;else if(t.id=='c-passos'){c.p=t.value;lidoLiv()}});
cf.addEventListener('change',e=>{if(e.target.id=='c-passos'){const c=ui.cr,p=arruma(c);if(p!=linhasP(c).join('\n')){c.p=p;e.target.value=p}lidoLiv();pintaCr()}});
let espC;$('c-busca').addEventListener('input',e=>{ui.crb=e.target.value;clearTimeout(espC);espC=setTimeout(()=>estante(true),90)});
$('c-busca').addEventListener('keydown',e=>{if(e.key!='Enter')return;e.preventDefault();clearTimeout(espC);ui.crb=e.target.value;if(!ui.crb.trim())return;const l=procura(ui.crb),i=l.find(x=>!naRec(x.id));if(i&&l.length){estante(true);const b=[...$('c-est').querySelectorAll('[data-ci]')].find(x=>x.dataset.ci==i.id);ui.crb=$('c-busca').value='';poeCr(i.id,b?.querySelector('.ar'));estante(true)}else if(!l.length)usaTexto()});
