// Motor: o que a pessoa tem, o que dá para fazer e as contas de cada receita
const lido=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
let base=lido('bar-base',{}),pend=lido('bar-pend',{}),col=null,gravando=false;
// as fotos ficam fora da cópia local da base, para não encher o navegador
const guarda=()=>{const poe=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
 poe('bar-base',col?Object.fromEntries(Object.entries(base).filter(([k])=>!k.startsWith('q-'))):base);poe('bar-pend',pend)};
const ui={lado:'b',catb:'Whisky',catc:'Energéticos',modo:'prontas',semalc:false,compra:null,busca:'',buscar:'',buscaf:'',buscag:'',pedido:'',ag:{r:[],l:[],k:0},cr:null};
const docs=()=>{const o={...base,...pend};for(const k in o)if(!o[k])delete o[k];return o};
// D: todos os registros. HA: o que a pessoa tem, por item e por tipo. X: itens que ela cadastrou
let D,HA,X,FT,RS,RM,BU,pref={},aqui=new Set; // aqui: o que foi dito em “O que beber agora”
const ler=()=>{D=docs();HA={};X={};FT=new Map();RS=RM=null;BU=new Map;for(const k in D)if(k.startsWith('i-')){const id=k.slice(2),d=D[k];let i=I[id];
  if(!i){const tipo=I[d.tipo]&&!I[d.tipo].tipo?d.tipo:null,b=I[tipo];i=X[id]={id,n:String(d.n||id).slice(0,40),cor:b?.cor||'#f2a0a8',d:b?.d||(d.p=='b'?'b':'j'),p:b?.p||(d.p=='b'?'b':'c'),c:b?.c,tipo,a:tipo?b.a:Math.max(0,Math.min(96,+d.teor||0)),k:norm(String(d.n||id)).length,meu:1}}
  if(d.off)continue;(HA[id]??=[]).push(i);if(i.tipo)(HA[i.tipo]??=[]).push(i)}};ler();
const inf=id=>I[id]||X[id];
const mudar=ops=>{const volta={};for(const k in ops){volta[k]=D[k]||null;pend[k]=ops[k]}guarda();ler();desenhar();enviar();return volta};
async function enviar(){if(!col||gravando)return;gravando=true;try{for(let k;k=Object.keys(pend)[0];){const v=pend[k];
  if(v)await col.doc(k).set(v);else await col.doc(k).delete();
  if(pend[k]===v){if(v)base[k]=v;else delete base[k];delete pend[k];guarda()}
 }}catch{setTimeout(enviar,15000)}gravando=false}
const tem=id=>id in BASE||!!HA[id],marcado=id=>!!D['i-'+id]&&!D['i-'+id].off;
const meus=p=>Object.keys(D).filter(k=>k.startsWith('i-')&&!D[k].off).sort((a,b)=>(D[a].t||0)-(D[b].t||0)).map(k=>inf(k.slice(2))).filter(i=>!p||i.p==p);
// item cadastrado à mão continua guardado quando é desmarcado
const troca=id=>{const v=D['i-'+id],liga=!marcado(id);return{['i-'+id]:X[id]?{...v,off:!liga,t:Date.now()}:liga?{k:'i',t:Date.now()}:null}};
const alterna=id=>mudar(troca(id));
const criadas=()=>Object.keys(D).filter(k=>k.startsWith('r-')).map(k=>D[k].r).filter(r=>r&&Array.isArray(r.it)&&Array.isArray(r.s));
const todasR=()=>RS??=[...criadas(),...R],acha=id=>(RM??=new Map([...todasR()].reverse().map(r=>[r.id,r]))).get(id);

const nomeIt=t=>{const esc1=t.a?.find(i=>pref[i]);if(esc1&&HA[esc1]?.some(x=>x.n==pref[esc1]))return pref[esc1];if(t.n)return t.n;const dt=aqui.size&&t.a.find(i=>aqui.has(i)&&!HA[i]&&inf(i));if(dt)return pref[dt]||inf(dt).n;const m=[...new Set(t.a.flatMap(i=>(HA[i]||[]).map(x=>x.n)))];if(m.length)return m.slice(0,3).join(' ou ')+(m.length>3?' ou outro':'');
 return t.a.some(i=>i in BASE)?BASE[t.a.find(i=>i in BASE)]:t.a.map(i=>inf(i)?.n||i).join(' ou ')};
const min=s=>s?s[0].toLowerCase()+s.slice(1):s,nomeMin=t=>{const n=nomeIt(t).split(' ou ')[0];return t.a?.some(i=>(HA[i]||[]).some(x=>x.n==n&&(x.tipo||x.meu)))?n:min(n)};
const falta=r=>{let f=FT.get(r);if(!f)FT.set(r,f=r.ia?[]:r.it.filter(t=>!t.op&&!t.a.some(tem)));return f};
const textoDe=r=>{let x=BU.get(r);if(!x)BU.set(r,x=norm(r.n+' '+(TB[r.id]||'')+' '+r.it.map(t=>(t.a||[]).flatMap(i=>[BASE[i]||inf(i)?.n||'',...(HA[i]||[]).map(y=>y.n)]).join(' ')+' '+(t.n||'')).join(' ')));return x};
const faltaA=r=>falta(r).filter(t=>!t.a.some(i=>aqui.has(i)));
const alcI=t=>inf(t.a?.find(tem)||t.a?.[0]);
const alcool=r=>r.it.reduce((s,t)=>{const i=alcI(t);return s+(i?.a&&t.u=='ml'&&!t.op?t.q*i.a/100*.789:0)},0)/14;
const comAlc=r=>r.ia?r.alc:r.it.some(t=>!t.op&&t.a.some(i=>inf(i)?.a));
const fav=r=>!!D['f-'+r.id];
const num=(n,frac)=>{if(!frac)return String(Math.round(n));const i=Math.floor(n+.01),f=n-i,q=f<.13?'':f<.38?'¼':f<.63?'½':f<.88?'¾':'';return f>=.88?String(i+1):(i||!q?i:'')+q};
const qtd=(t,p)=>{const n=t.q*p;if(/^ml/.test(t.u))return num(n)+' '+t.u;const v=num(n,1);if(t.u=='un')return v+' un.';
 return v+' '+(n>1?t.u.replace(/^colher/,'colheres').replace(/^(copo|fatia|folha|gota|pitada|cubo|bola|ramo|lata|xícara)$/,'$1s'):t.u)};
const lj=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' e '+l[l.length-1];
const partes=r=>r.it.filter(t=>!t.op&&!t.a?.some(i=>i in BASE));

// ---------- ficha: o que dá para calcular a partir da receita ----------
const metodo=r=>{const x=norm(r.s.join(' '));return/liquidificador/.test(x)||/^bata (o abacaxi|a manga|acai|morango|a banana)/.test(x)?'blender':/fogo|ferva a agua/.test(x)?'pan':/coqueteleira|bata (tudo |bem|com|tequila|o licor)|e bata|gelo e bata/.test(x)?'shaker':/coe/.test(x)&&/mexa/.test(x)?'mix':/amasse/.test(x)?'soca':'copo'};
const MT={blender:['Batido no liquidificador',5,'Média','liquidificador'],pan:['Feito no fogão',15,'Média','panela, colher e coador'],shaker:['Batido com gelo',5,'Média','coqueteleira (ou pote com tampa) e coador'],mix:['Mexido com gelo e coado',4,'Média','copo grande, colher comprida e coador'],soca:['Amassado no copo',5,'Fácil','socador (ou cabo de colher de pau), faca e colher'],copo:['Montado no copo',3,'Fácil','colher comprida']};
// o que precisa ter à mão além do copo, lido do próprio modo de preparo: [procura, nome, o que serve no lugar]
const UTEN=[[/coqueteleira/,'coqueteleira','um pote com tampa'],[/liquidificador/,'liquidificador'],[/fogo|\bferva|\besquente/,'panela'],[/\bamasse/,'socador','o cabo de uma colher de pau'],[/\bbatedor/,'batedor','um garfo'],[/\bcoe\b/,'coador','uma peneira']];
const utensilios=r=>{const x=norm(r.s.join(' ')),l=UTEN.filter(u=>u[0].test(x)).map(u=>({n:u[1],s:u[2]}));if(metodo(r)=='mix'&&!/coqueteleira/.test(x))l.unshift({n:'copo grande para mexer com gelo'});return l};
const SEMCOPO={rocks:'qualquer copo baixo e largo',high:'um copo comum de 300 ml',mart:'uma taça de vinho pequena',wine:'um copo grande de vidro',flute:'uma taça de vinho branco',mug:'um copo grosso com alça',shot:'um copinho de café',coupe:'uma taça de vinho pequena',cobre:'uma caneca comum ou um copo baixo',copao:'um copo grande, de 500 ml ou mais'};
const SABOR=[['cítrico','limao siciliano limacravo toranja tangerina s_toranja s_tangerina citrus limoncello'],['doce','condensado grenadine x_maca x_morango amaretto irlandes cafe_l cacau_l l43 cola guarana fanta fantauva mel avela blue pessegol coco_l whiskymel sorvete yakult docel achoc pronto drambuie avela_l flor_s x_fv x_maracuja x_coco x_baunilha x_caramelo x_orgeat cajuina tubaina porto'],['cremoso','iogurte condensado creme leitecoco sorvete leite ninho irlandes'],['amargo','campari tonica cynar fernet bitter aperol jager jurubeba'],['refrescante','hortela pepino gas soda gelo_coco menta_l halls aguacoco tonica mate x_capim capim'],['frutado','morango maracuja abacaxi manga kiwi caju uva s_laranja laranja s_abacaxi s_cranberry melancia pessego s_pessego acai s_caju s_maracuja s_manga s_goiaba x_fv framboesa pitanga ameixa seriguela'],['picante','gingerbeer gengibre gingerale pimenta x_gengibre'],['com café','cafe cafe_l']];
const sabores=r=>{const n=SABOR.map(([s,l])=>[s,r.it.filter(t=>!t.op&&t.a?.some(i=>l.split(' ').includes(i))).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);if(!n.length&&r.it.some(t=>t.a?.some(i=>FRUTA.has(i))))n.push('frutado');return n};
const mlDe=t=>{const i=t.a?.[0];if(/^ml/.test(t.u))return t.q;if(t.u=='lata')return t.q*350;if(t.u=='xícara')return t.q*200;if(t.u=='un')return t.q*({limao:30,siciliano:40,limacravo:35,laranja:80,tangerina:60,maracuja:40,banana:90,manga:150,toranja:140,azeitona:0,bala:0,pacoca:0,zimbro:0,cardamomo:0,cravo:0,anis:0,halls:0}[i]||(FRUTA.has(i)?25:0));if(t.u=='colher de sopa')return t.q*12;if(t.u=='colher de chá')return t.q*3;if(t.u=='bola')return t.q*50;if(t.u=='copo'&&i=='gelo')return t.q*25;if(t.u=='cubo')return t.q*6;if(t.u=='fatia'&&FRUTA.has(i)&&t.q>1)return t.q*20;return 0};
const volume=r=>r.it.reduce((s,t)=>s+(t.op?0:mlDe(t)),0);
const caseira=(q,u)=>{if(u!='ml'&&u!='ml de suco'||q>60)return u=='ml'&&q>=100?`${num(q/200,1)==='0'?'':'cerca de '+num(q/200,1)+(q>200?' copos':' copo')+' de 200 ml'}`:'';const c=q/15;return q<10?`${num(q/5,1)} ${q>5?'colheres':'colher'} de chá`:`${num(c,1)} ${c>1.1?'colheres':'colher'} de sopa`};
const TROCA={cachaca:'vodka ou rum branco',vodka:'cachaça ou gin',gin:'vodka, com mais limão',rum:'cachaça envelhecida ou vodka',rumouro:'rum branco',tequila:'cachaça branca',whisky:'conhaque ou bourbon',whiskymel:'whisky com 1 colher de chá de mel',conhaque:'whisky',sake:'vodka, em metade da quantidade',soju:'saquê',laranjal:'suco de laranja com um pouco de açúcar',cafe_l:'café forte bem adoçado',irlandes:'leite condensado com um pouco de whisky',amaretto:'licor de café',campari:'Aperol, que fica mais suave',aperol:'Campari em metade da quantidade, com suco de laranja',rosso:'vinho tinto com um pouco de açúcar',seco:'vinho branco seco',espumante:'vinho branco com água com gás',limao:'limão-siciliano',siciliano:'limão comum, em quantidade menor',hortela:'manjericão',condensado:'leite em pó batido com açúcar e um pouco de água',leitecoco:'água de coco com creme de leite',creme:'leite integral',tonica:'água com gás com um pouco de limão',gas:'refrigerante de limão, sem pôr açúcar',soda:'água com gás, limão e açúcar',gingerale:'água com gás, gengibre e açúcar',cola:'outro refrigerante de cola',grenadine:'suco de morango bem adoçado',s_cranberry:'suco de uva ou de romã',s_laranja:'suco de tangerina',s_abacaxi:'abacaxi batido com água',bitter:'um pedaço de casca de laranja',mel:'açúcar dissolvido em um pouco de água',gelo_coco:'água de coco congelada em forminha',gelo_sab:'suco congelado em forminha',energetico:'refrigerante de guaraná',blue:'licor de laranja, só que sem a cor',cassis:'licor de amora ou suco de uva concentrado',amora_l:'licor de cassis',cacau_l:'chocolate em pó batido com um pouco de vodka',rumescuro:'rum ouro',mezcal:'tequila',pisco:'cachaça branca',gingerbeer:'ginger ale com gengibre ralado',maras:'licor de laranja',limoncello:'vodka com raspas de limão e açúcar',flor_s:'xarope de maçã verde',lillet:'vinho branco com um pouco de licor de laranja',x_orgeat:'amaretto em metade da quantidade',s_caju:'suco de manga',s_toranja:'suco de laranja com limão',espsem:'água com gás e um pouco de suco de uva branca',cervpreta:'cerveja comum',sorvete:'iogurte congelado',manjericao:'hortelã',alecrim:'um pedaço de casca de limão',ovo:'nada: só perde a espuma',maracuja:'suco de maracujá sem água'};
const DG={blender:'Bata o gelo por último e só até ficar liso, para não aguar.',pan:'Fogo baixo o tempo todo: fervendo, perde o aroma.',shaker:'Está no ponto quando a coqueteleira fica gelada por fora.',mix:'Mexa devagar, pelo canto do copo, para gelar sem virar água.',soca:'Aperte só o bastante para soltar o suco. Forçar demais amarga.',copo:'Copo e bebidas já gelados deixam o drink melhor até o fim.'};
// tudo o que a tela da receita mostra em números
const numeros=r=>{const m=metodo(r),M=MT[m],v=volume(r),a=alcool(r),ml=a*14/.789,ab=v?ml/v*100:0,x=norm(r.s.join(' ')),esp=Math.max(0,...[...x.matchAll(/(\d+) (minuto|hora)/g)].map(y=>y[1]*(y[2]=='hora'?60:1))),tm=Math.max(M[1],esp>0?esp+(m=='pan'?5:M[1]):0);
 return{m,M,v,a,ab,tm,forca:!comAlc(r)?'Sem álcool':ab<.5?'Com álcool':ab<8?'Leve':ab<15?'Média':'Forte'}};
// passo a passo com o que entra em cada passo; o que sobrou vira um passo de finalização
// ---------- outro copo: refaz as medidas na proporção do tamanho ----------
const ML={rocks:300,high:350,mart:200,wine:500,flute:200,mug:400,shot:50,coupe:200,cobre:400,copao:700};
// copos comuns em casa que não são de bar
const CASEIROS=[['Copo americano','rocks',190],['Copo de requeijão','high',250],['Copo descartável','copao',200]];
let copoUma=null; // troca só da receita aberta; a troca fixa por tipo de copo fica em p-copos
const copoG=r=>COPO[r.g]?r.g:'high',nomeCopo=c=>c.n&&CASEIROS.some(x=>x[0]==c.n)?c.n:COPO[c.g];
const copoDe=r=>{const c=copoUma?.id==r.id?copoUma:D['p-copos']?.m?.[copoG(r)];return c&&COPO[c.g]&&c.ml>=20&&c.ml<=2000&&(c.g!=copoG(r)||c.ml!=ML[c.g])?c:null};
const medida=(t,f)=>{const q=t.q*f;return/^ml/.test(t.u)?q>=20?Math.round(q/5)*5:Math.max(1,Math.round(q)):/folha|gota|cubo|pitada|ramo/.test(t.u)?Math.max(1,Math.round(q)):q>2?Math.round(q*2)/2:Math.max(.25,Math.round(q*4)/4)};
const noSeuCopo=s=>s.replace(/(^|[\s,(])(no próprio|no|na|num|numa|do|da|o|a|um|uma|em) (?:copo|taça|caneca|copão|copinho)((?: (?:de dose|de cobre|alto|baixo|grande|coupe|gelado|gelada))*)( cheia)?(?![\wà-ú])/gi,(x,a,p,adj,ch)=>{const q=p.toLowerCase(),n=/^(n|em)/.test(q)?'no seu copo':/^d/.test(q)?'do seu copo':'o seu copo';return a+(p[0]!=q[0]?n[0].toUpperCase()+n.slice(1):n)+(/gelad/.test(adj)?' gelado':'')+(ch?' cheio':'')}).replace('copo inclinada','copo inclinado');
const noCopo=r=>{r=r.orig||r;const c=copoDe(r);if(!c)return r;const f=c.ml/ML[copoG(r)];return{...r,orig:r,f,copo:c,g:c.g,it:r.it.map(t=>t.en?t:{...t,q:medida(t,f)}),s:c.g==copoG(r)?r.s:r.s.map(noSeuCopo)}};
const preparo=r=>{const e=etapas(r),s=[...r.s],m=metodo(r),bat=['blender','pan','shaker','mix'].includes(m);
 if(e.sobra.length||!s.length){const l=e.sobra.map(nomeMin);s.push(l.length?(e.sobra.every(t=>t.op)?'Finalize com '+lj(l)+', se tiver.':'Junte '+lj(l)+' e mexa.'):'Misture tudo e sirva.');e.q.push(e.sobra)}
 const n=s.map(norm),tot=e.q.flat().reduce((a,t)=>a+mlDe(t),0)||1;let v=0,
 serve=n.findIndex((x,i)=>/\bcoe\b|sirva|para (a|uma|um|o) (taca|copo)|na taca|caneca/.test(x)&&(i||n.length==1)&&!/liquidificador|coqueteleira/.test(x));if(serve<0)serve=n.length;
 return Object.assign(s.map((x,i)=>{v+=e.q[i].reduce((a,t)=>a+mlDe(t),0);return{s:x,its:e.q[i],vaso:bat&&i<serve?m:null,n:bat?1:Math.min(1,(v/tot)**(TA[r.g]?.pe?.55:1)),gelo:bat||e.q.slice(0,i+1).flat().some(t=>t.a?.some(a=>/^gelo/.test(a)))}}),{m,bat})};
const parecidas=r=>{const usa=r.it.filter(t=>!t.op).flatMap(t=>t.a||[]).filter(i=>!(i in BASE)),al=comAlc(r);return todasR().filter(x=>x.id!=r.id&&comAlc(x)==al).map(x=>[x,x.it.filter(t=>t.a?.some(i=>usa.includes(i))).length*2+(x.g==r.g)-falta(x).length*.4]).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x[0])};

// ---------- festa ----------
const plano=()=>({n:4,por:2,ids:[],...(D['p-festa']||{})}),grava=x=>mudar({'p-festa':{...plano(),...x,k:'p'}});
const somar=()=>{const F=plano(),l=todasR().filter(r=>F.ids.includes(r.id)),pc=l.length?Math.ceil(F.n*F.por/l.length):0,m={};
 for(const r of l)for(const t of r.it){if(t.op)continue;const n=nomeIt(t),k=n+'|'+t.u;(m[k]??={n,u:t.u,q:0,tem:!r.ia&&t.a.some(tem)}).q+=t.q*pc}
 return{F,l,pc,itens:Object.values(m).map(x=>({...x,txt:x.u=='ml'?(x.q>=1000?(Math.ceil(x.q/100)/10).toString().replace('.',',')+' litros':Math.ceil(x.q/50)*50+' ml'):qtd({q:Math.ceil(x.q),u:x.u},1)})).sort((a,b)=>a.tem-b.tem)}};

// ---------- o que beber agora: uma pergunta por tela, e cada resposta reduz as receitas ----------
const tipoDe=id=>inf(id)?.tipo||id;
const LIQ=new Set(['Energéticos','Refrigerantes','Tônica, água e gás','Sucos e chás']),LEITE=new Set(['leite','leitecoco','yakult']);
const grupoDe=id=>{const i=inf(id);return!i?'mais':i.p=='b'?(i.a?'mais':'liq'):LIQ.has(i.c)||LEITE.has(tipoDe(id))?'liq':i.c=='Gelos'?'gelo':i.c=='Frutas'?'fruta':'mais'};
const dito=t=>t.a.some(a=>a in BASE||aqui.has(a)),usa=(r,id)=>{const k=tipoDe(id);return r.it.some(t=>t.a.some(a=>a==id||a==k))};
// ordem em que as opções aparecem: o que é mais comum em casa vem antes
const COMUM=Object.fromEntries('vodka whisky gin cachaca rum cerveja tequila tinto espumante branco conhaque sake energetico cola guarana tonica soda gas s_laranja s_abacaxi leite aguacoco s_uva s_maracuja gelo_coco gelo_sab limao morango laranja maracuja abacaxi siciliano melancia uva kiwi manga banana macav hortela condensado mel canela gengibre'.split(' ').map((x,i)=>[x,i]));
// o que ainda pode ser escolhido: primeiro o que está em Meu bar, por marca, e depois o resto
const opcoes=(l,serve)=>{const m=new Map;for(const r of l)for(const t of r.it)if(!t.op&&!dito(t))for(const a of t.a)if(inf(a)&&serve(a)&&!m.has(a))m.set(a,l.filter(x=>usa(x,a)).length);
 const o=[...m].sort((x,y)=>(COMUM[x[0]]??99)-(COMUM[y[0]]??99)||y[1]-x[1]).map(x=>x[0]);return{seu:[...new Map(o.flatMap(a=>HA[a]||[]).map(i=>[i.id,i])).values()],mais:o.filter(a=>!HA[a]).map(inf)}};
function caminho(){let l=todasR().filter(r=>!r.ia),fim=false,mais=0;const nao=new Set,feito=new Set;aqui=new Set;pref={};
 for(const{p,id}of ui.ag.r){const antes=l;feito.add(p);
  if(id=='zero')l=l.filter(r=>!comAlc(r));
  else if(id){aqui.add(id);aqui.add(tipoDe(id));if(inf(id)?.tipo)pref[tipoDe(id)]=inf(id).n;if(p=='mais')mais++;l=l.filter(r=>usa(r,id)&&(p!='base'||r.it.some(t=>!t.op&&t.a.some(a=>aqui.has(a)))))}
  else if(p=='mais')fim=true;
  else{nao.add(p);l=l.filter(r=>r.it.every(t=>t.op||dito(t)||!t.a.every(a=>nao.has(grupoDe(a)))))}
  if(!l.length){l=antes;fim=true}}
 if(!ui.ag.r.length)return{passo:'base',l,...opcoes(l,a=>inf(a).p=='b'&&inf(a).a&&a!='bitter')};
 const falt=r=>r.it.filter(t=>!t.op&&!dito(t)&&!t.a.some(tem)).length,extra=r=>r.it.filter(t=>!t.op&&!dito(t)).length,completas=l.filter(r=>!falt(r));
 if(!fim&&l.length>1){for(const p of['liq','gelo','fruta'])if(!feito.has(p)){const o=opcoes(l,a=>grupoDe(a)==p);if(o.seu.length+o.mais.length)return{passo:p,l,...o}}
  if(mais<3&&(completas.length?!mais&&l.length>3:true)){const o=opcoes(l,a=>!nao.has(grupoDe(a)));if(o.seu.length+o.mais.length)return{passo:'mais',l,pronta:completas.length>0,...o}}}
 // fim: as que fecham com o que foi escolhido e, depois, as mais próximas com a mesma bebida
 const b0=ui.ag.r[0].id,com=r=>ui.ag.r.filter(x=>x.id&&x.id!='zero'&&usa(r,x.id)).length,ordem=x=>x.map(r=>[r,falt(r),extra(r),com(r),FAMA.has(r.id)]).sort((a,b)=>b[3]-a[3]||a[1]-b[1]||a[2]-b[2]||b[4]-a[4]).map(x=>x[0]),perto=todasR().filter(r=>!r.ia&&!l.includes(r)&&falt(r)<2&&(b0=='zero'?!comAlc(r):usa(r,b0)));
 return{passo:'fim',l:[...ordem(completas.length?completas:l),...ordem(perto)].slice(0,10)}}
// busca dentro da pergunta: tudo que ainda leva a alguma receita, por tipo e por marca
const buscaAgora=(c,q)=>{const base=c.passo=='base',o=opcoes(c.l,a=>base?inf(a).p=='b'&&inf(a).a&&a!='bitter':true),tipos=new Set([...o.mais.map(i=>i.id),...o.seu.map(i=>i.tipo||i.id)]),bate=i=>norm(i.n).includes(q),peso=i=>(norm(i.n).startsWith(q)?0:2)+(marcado(i.id)?0:1);
 const tudo=[...Object.values(X),...Object.values(I)],serve=i=>tipos.has(i.tipo||i.id)&&(bate(i)||i.tipo&&bate(I[i.tipo]));return{l:tudo.filter(serve).map((i,k)=>[i,k]).sort((a,b)=>peso(a[0])-peso(b[0])||!!a[0].tipo-!!b[0].tipo||a[1]-b[1]).map(x=>x[0]).slice(0,40),fora:tudo.find(i=>bate(i))}};
