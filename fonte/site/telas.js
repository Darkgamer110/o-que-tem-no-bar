// Telas: desenha cada parte e responde aos toques
const tela=$('tela'),vista=()=>tela.dataset.v;
let maisLista=null,aberta=null,porc=1,toca=null,volta='receitas',rolagem={},etp=null,desfaz=null,passoAt=-1;
const FOTO=/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
const foto=id=>{const q=D['q-'+id]?.d;return typeof q=='string'&&FOTO.test(q)?q:null};
const arteVer=i=>{const f=foto(i.id);return f?`<img src="${f}" alt="">`:monta(arteDe(i))};
const slot=id=>`<i class="ar" data-a="${esc(id)}"></i>`,mini=id=>`<i class="mini" data-m="${esc(id)}"></i>`;
// desenho só é montado quando chega perto da tela
const vis=new IntersectionObserver(es=>{let mapa;for(const e of es)if(e.isIntersecting){const x=e.target;vis.unobserve(x);if(x.firstChild)continue;
  if(x.dataset.a){const i=inf(x.dataset.a)||BI[x.dataset.a]||x.closest('#criar')&&infCr({id:x.dataset.a});if(i)x.innerHTML=arteVer(i)}else{mapa??=new Map(todasR().map(r=>[r.id,r]));const r=mapa.get(x.dataset.m);if(r)x.innerHTML=drink(r)}}},{rootMargin:'250px'});
const vigia=el=>el.querySelectorAll('.ar:empty,.mini:empty').forEach(e=>vis.observe(e));
const CAM='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 8h4l2-3h6l2 3h4v11H3Z"/><circle cx="12" cy="13" r="3.600"/></svg>';
const ic=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${d}</svg>`;
const ICU={coqueteleira:ic('<path d="M10 2h4v3h-4ZM8.500 5h7l1.500 5H7ZM6.500 10h11L16 22H8Z"/><path d="M13.500 13 13 19"/>'),liquidificador:ic('<path d="M6 3h11l-1.500 11h-8ZM17 5h3v5h-3.500M7.500 14h8l1.500 8H6Z"/><path d="M10 6.500v4M11.500 18.500h.1"/>'),panela:ic('<path d="M4 9h13v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3ZM17 11h5M8 6q-1.500-1.500 0-3M12.500 6q-1.500-1.500 0-3"/>'),outro:ic('<path d="M8 2h5v7q-2.500 2-5 0ZM10.500 10v12M16 2v20M16 2q4 4 0 8"/>')};
const ENF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9.500"/><circle cx="12" cy="12" r="7"/><path d="M12 5v14M5 12h14M7 7l10 10M17 7 7 17"/></svg>';

// um sinal por passo do preparo, e o de troca
const ICP={despeja:ic('<path d="M3 8 11 3l3 6-8 5ZM14 9q2 1 2 4M8 14h11l-1.500 8h-8ZM11 16h3v3h-3Z"/>'),seco:ic('<path d="M7 9h10l-1.500 13h-7ZM7 9q0-4 3-5h4q3 1 3 5M10 4V2h4v2M10 14h.1M13 13h.1M12 17h.1M10.500 19h.1M14 18h.1"/>'),camada:ic('<path d="M6 7h12l-1.500 15h-9ZM6.500 12h11M7 17h10M12 11 20 2"/>'),joga:ic('<path d="M2 5 9 2l2 6-6 4ZM10 6q5 1 5 8M9 14h12l-1.500 8h-9ZM3 16v5M1.500 19.500 3 21l1.500-1.500"/>'),infusa:ic('<path d="M7 3h10v4H7ZM7 7q-2 1-2 4v9q0 2 2 2h10q2 0 2-2v-9q0-3-2-4M5 14h14M9 18h.1M14 17h.1"/>'),jarra:ic('<path d="M7 4h10l2-1v3l-1 3 1 11q0 2-2 2H8q-2 0-2-2ZM7 8H4q-2 0-2 2v5q0 2 2 2h2M7 12h11M14 11 17 2"/>'),verte:ic('<path d="M9 3h5v4l2 3v11H7V10l2-3ZM7 14h9"/>'),gelo:ic('<path d="M12 4l7 4v8l-7 4-7-4V8ZM5 8l7 4 7-4M12 12v8"/>'),soca:ic('<path d="M10 2h4v10h-4ZM9 12h6v4H9ZM5 9l1.500 12h11L19 9M8 18.500h8"/>'),mexe:ic('<path d="M15 2 11 14M11 14q-2.500 3 0 4.500 2.500-1 1.500-4M5 8l1.500 13h11L19 8M8 11h2M14 11h2"/>'),shaker:ICU.coqueteleira,blender:ICU.liquidificador,pan:ICU.panela,mix:ic('<path d="M16 2 12 15M6 6h12l-1.500 15h-9ZM7 12h9.500"/>'),coa:ic('<path d="M3 7h13q0 7-6.500 7T3 7ZM16 7h5M7 7v5M11 7v6M9.500 17v1M9.500 20.500v.5"/>'),faca:ic('<path d="M4 15 15 4q4 3 3 7l-9 7ZM4 15l3 3-3 3-2-2ZM12 21h9"/>'),borda:ic('<path d="M4 8q8 4 16 0M4 8l2 13h12l2-13M5 5h.1M9 6h.1M13 6h.1M17 5.500h.1M20 4h.1"/>'),enfeite:ic('<path d="M12 12m-8 0a8 8 0 1 0 16 0 8 8 0 1 0-16 0M12 4v16M4 12h16M6.500 6.500l11 11M17.500 6.500l-11 11"/>')};
const ICT='<svg class="tci" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/></svg>';

// ---------- números do menu e da barra ----------
const okAlc=r=>!ui.alc||(ui.alc=='com')==!!comAlc(r);
function contas(){const l=todasR().filter(r=>!r.ia&&okAlc(r)),np=l.filter(r=>!falta(r).length).length,nt=l.filter(trocas).length,nb=meus('b').length,nc=meus('c').length,nd=plano().ids.filter(acha).length,t=np?np+(np>1?' receitas prontas':' receita pronta'):'Nenhuma receita pronta ainda';
 $('conta').textContent=nb+nc?t:'Toque no que você tem';$('n-r').textContent=nb+nc?t+(nt?` e ${nt} com troca`:''):`${l.length} receitas para ver`;$('n-m').textContent=nb+nc?`${nb+nc} ${nb+nc==1?'item marcado':'itens marcados'}`:'Marque o que você tem';
 $('n-g').textContent='Uma ideia na hora';$('n-c').textContent=nd?`${nd} ${nd==1?'drink':'drinks'} na lista`:'Lista para a turma'}

// ---------- menu de tipos: o primeiro passo para achar qualquer item ----------
const CAPA={Gelos:'gelo','Tônica, água e gás':'tonica','Do Brasil':'catuaba','Do mundo':'amaro','Ervas e especiarias':'hortela','Salgados e molhos':'azeitona','Xaropes e doces':'x_morango','Leites e cremes':'leite','Vermutes e amargos':'campari','Ice e prontas':'ice',Frutas:'morango'},capa=(p,k)=>CAPA[k]||CATS[p][k].find(i=>!I[i].tipo);
const menuTipos=(p,conta)=>`<h2 class="tit">${p=='b'?'Bebidas':'Complementos'}</h2><div class="grade tipos">${Object.keys(CATS[p]).map((k,i)=>{const n=conta?meus(p).filter(x=>(I[x.tipo]||x).c==k).length:0;return`<button type="button" data-tipo="${esc(k)}" style="--k:${Math.min(i,14)}">${slot(capa(p,k))}<span>${esc(k)}</span>${n?`<small>${n} ${n>1?'marcados':'marcado'}</small>`:''}</button>`}).join('')}</div>`;
const CASA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 11 12 3l9 8M5.500 9.500V21h13V9.500M10 21v-6h4v6"/></svg>';

// no celular a busca diz só “Procurar”
const estreita=matchMedia('(max-width:44rem)'),dicas=['buscar','busca','buscaf','c-busca'].map(i=>[$(i),$(i).placeholder]),encurta=()=>dicas.forEach(([e,t])=>e.placeholder=estreita.matches?'Procurar':t);encurta();estreita.addEventListener('change',encurta);

// ---------- meu bar ----------
const linha=i=>`<div class="li${i.meu?' meu':''}"><button data-i="${esc(i.id)}" aria-pressed="${marcado(i.id)}">${slot(i.id)}<span>${esc(i.nt||i.n)}</span></button>${i.id in BASE?'':`<button class="ed" data-ed="${esc(i.id)}" aria-label="Foto e detalhes de ${esc(i.n)}" title="Foto e detalhes">${CAM}</button>`}</div>`;
// só para bebida que a pessoa não tem: diz quais das parecidas dela servem, ou quais procurar
const semEla=id=>{const l=PARE[id]?.filter(x=>inf(x)?.p=='b');if(!l?.length||tem(id))return'';const eu=l.filter(tem).map(nomeId);return`<p class="note">${ICT}${eu.length?`Sem ${esc(min(I[id].n))}, use ${esc(lj(eu.slice(0,2)).replace(/ e /,' ou '))}, que você tem.`:`Parecidas: ${esc(l.slice(0,3).map(x=>min(I[x].n)).join(', '))}.`}</p>`};
const proprios=p=>Object.values(X).filter(i=>i.p==p);
function grupo(p,cat){let h='',solto='';for(const id of CATS[p][cat].filter(i=>!I[i].tipo)){const ms=[...proprios(p).filter(i=>i.tipo==id),...CATS[p][cat].filter(i=>I[i].tipo==id).map(i=>I[i])];
 if(ms.length)h+=`<h2>${I[id].n}</h2>${semEla(id)}${ms.map(linha).join('')}${linha(I[id])}`;else solto+=linha(I[id])}
 const bs=Object.keys(BC).filter(b=>p=='c'&&BC[b]==cat);if(bs.length)h=`<h2>${cat}</h2>`+bs.map(b=>linha(BI[b])).join('')+solto+h,solto='';
 return h+(solto?`<h2>${h?'Outros':cat}</h2>`+solto:'')}
// uma fileira só: Bebidas, Complementos e Já tenho. Dentro de um tipo, ela vira “← Bebidas”
const ABAB={Bebidas:'b',Complementos:'c',Tenho:''};
function painel(){const m=meus(),b=norm(ui.busca),ch=$('cats'),el=$('itens');let cat=ui.cat;if(!(cat in ABAB)&&!CATS.b[cat]&&!CATS.c[cat])cat=ui.cat='Bebidas';const p=CATS.c[cat]||cat=='Complementos'?'c':'b',den=!b&&!(cat in ABAB),nome=p=='b'?'Bebidas':'Complementos';ui.lado=p;
 const sx=ch.scrollLeft,sy=ch.scrollTop;ch.className=den?'dentro':'tabs';ch.innerHTML=den?`<button class="volta" data-cat="${nome}">← ${nome}</button><h2>${cat}</h2>`:[['Bebidas','Bebidas'],['Complementos','Complementos'],['Tenho',`Já tenho${m.length?` (${m.length})`:''}`]].map(([c,n])=>`<button data-cat="${c}" aria-pressed="${!b&&c==cat}">${n}</button>`).join('');ch.scrollLeft=sx;ch.scrollTop=sy;
 let h;if(b){const tudo=procura(ui.busca,120);h='';for(const[x,n]of[['b','Bebidas'],['c','Complementos']]){const l=tudo.filter(i=>i.p==x);if(l.length)h+=`<h2>${n}</h2>${l.map(linha).join('')}`}
  if(!tudo.some(i=>norm(i.n)==b))h+=`<p>${tudo.length?'Não é nenhum destes? ':''}<button class="pill${tudo.length?'':' main'}" data-novo>+ Adicionar “${esc(ui.busca.trim())}”</button></p>`}
 else if(cat=='Tenho'){const fora=[...proprios('b'),...proprios('c')].filter(i=>!marcado(i.id));h=desfaz?'<p><button class="pill" data-desf>Desfazer</button></p>':'';for(const[x,n]of[['b','Bebidas'],['c','Complementos']]){const l=m.filter(i=>i.p==x);if(l.length)h+=`<h2>${n}</h2>${l.map(linha).join('')}`}
  h+=m.length?'<p><button class="pill" data-limpa>Desmarcar tudo</button></p>':'<p>Nada marcado ainda. Toque em Bebidas ou Complementos e escolha o que você tem.</p>';if(fora.length)h+=`<h2>Adicionados por você, sem marcar</h2>${fora.map(linha).join('')}`}
 else if(cat in ABAB)h=menuTipos(p,true).replace(/<h2.*?<\/h2>/,'');
 else h=grupo(p,cat)+(Object.values(BC).includes(cat)?'<p class="note">Gelo normal, água, açúcar e sal já vêm marcados. Desmarque quando acabar.</p>':'');
 // se só mudou o que está marcado, não redesenha: a animação continua e a linha só inverte
 const sig=p+cat+h.replace(/aria-pressed="\w+"/g,'');if(el.sig==sig)el.querySelectorAll('[data-i]').forEach(e=>e.setAttribute('aria-pressed',marcado(e.dataset.i)));else{el.sig=sig;el.innerHTML=h;vigia(el)}}

// ---------- receitas ----------
const temT=(...x)=>{const c=new Set(x);return r=>r.it.some(t=>!t.op&&t.a?.some(i=>c.has(inf(i)?.tipo||i)))};
// atalhos por bebida, usados em Receitas e em Quanto comprar
const PORB={Whisky:temT('whisky','whiskymel','southern'),Vodka:temT('vodka'),Gin:temT('gin','genebra','steinhager'),'Cachaça':temT('cachaca','cach_sab','tiquira'),Rum:temT('rum','rumouro','rumescuro','coco_l'),Tequila:temT('tequila','mezcal','pisco'),Conhaque:temT('conhaque','calvados','grappa'),'Saquê e soju':temT('sake','soju','shochu','umeshu'),Licores:r=>r.it.some(t=>!t.op&&t.a?.some(i=>I[i]?.c=='Licores'||/_l$|^fogop$|^violeta$/.test(i)&&I[i]?.p=='b')),Vinho:temT('tinto','branco','rose','porto','xerez','chopv','hidromel'),Espumante:temT('espumante','sidra','espsem'),Cerveja:temT('cerveja','cervpreta','cervtrigo','cervipa','cervsem'),'Energético':temT('energetico'),'Do Brasil':r=>doBrasil(r),'Com café':temT('cafe'),'Com frutas':r=>r.it.some(t=>!t.op&&t.a?.some(i=>FRUTA.has(i)&&!/^(limao|siciliano)$/.test(i))),'Sem álcool':r=>!comAlc(r)};
// temas de quem ainda não marcou nada: o botão fica no lugar e só a lista de baixo muda. Não marca item nenhum
const soCom=(...x)=>{const c=new Set(x);return r=>r.it.every(t=>t.op||t.a?.some(i=>i in BASE||c.has(inf(i)?.tipo||i)))},TEMAS={Churrasco:soCom('cachaca','vodka','cerveja','limao','morango','abacaxi','laranja','maracuja','guarana','cola','condensado','gas'),Brasil:r=>doBrasil(r),'Sem álcool':r=>!comAlc(r),'Whisky e energético':r=>temT('whisky','whiskymel','energetico')(r)&&soCom('whisky','whiskymel','energetico','gelo_coco','gelo_sab','cola','guarana','gingerale','gas','limao','mel')(r)};
const temas=()=>`<div class="row" id="temas">${Object.keys(TEMAS).map(k=>`<button class="pill" data-tema="${k}" aria-pressed="${k==ui.tema}">${k}${k=='Brasil'?' <i class="fama brasil" aria-hidden="true">★</i>':''}</button>`).join('')}</div>`;
const EST='<i class="fama" role="img" aria-label="Famosa">★</i>',ESB='<i class="fama brasil" role="img" aria-label="Brasileira">★</i>';
// brasileiro: leva bebida ou ingrediente daqui, ou nasceu aqui (SIM). NAO são os de fora que a regra pegaria por engano
const BRI=new Set([...CATS.b['Do Brasil'],'cachaca','guarana','guaranat','cajuina','caldo','ervam','jambu','rapadura','tubaina']),BSIM=con('acai-energetico gin-tropical capeta maria-mole espanhola hi-fi meia-de-seda limonada-suica vaca-preta leite-de-brigadeiro suco-de-caju-com-hortela refresco-de-caju-e-maracuja cupuacu-com-coco drink-bahia surfistinha coco-de-roda colada-de-cupuacu-sem-alcool tropicalia-sem-alcool'),BNAO=con('cafe-de-olla ti-punch canchanchara banoffee-de-beber daiquiri-de-banana licor-de-banana-com-leite spritz-de-hidromel hidromel-com-gengibre espresso-martini-de-doce-de-leite cafe-gelado-com-doce-de-leite-e-licor'),bra=new Map;
const doBrasil=r=>{if(r.ia||r.minha||r.pais)return false;let x=bra.get(r.id);if(x==null)bra.set(r.id,x=!BNAO.has(r.id)&&(BSIM.has(r.id)||/^(caipi|copao|quentao|batida-|mate-)/.test(r.id)||r.it.some(t=>!t.en&&t.a?.some(a=>BRI.has(inf(a)?.tipo||a)))));return x};
const est=r=>{const e=(FAMA.has(r.id)?EST:'')+(doBrasil(r)?ESB:'');return e&&`<span class="ests">${e}</span>`};
const resumo=r=>esc((TB[r.id]?TB[r.id]+'. ':'')+partes(r).map(nomeIt).join(', '))+(comAlc(r)?'':'. Sem álcool');
// troca de aba: todos os cartões à vista entram do lado da aba tocada, fileira por fileira, e o risco preto corre até ela
const desliza=d=>{if(calmo.matches)return;const L=$('lista'),a=L.getBoundingClientRect(),v=[];for(const e of L.children){if(e.className=='vazio')continue;const r=e.getBoundingClientRect();if(r.top>a.bottom)break;if(r.bottom>a.top)v.push([e,r])}
 const y0=v[0]?.[1].top;for(const[e,r]of v)e.animate([{opacity:0,transform:`translateX(${d*36}px)`},{opacity:1,transform:'none'}],{duration:280,delay:Math.min(260,(r.top-y0)*.38+(r.left-a.left)*.05),easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'})};
const aba=id=>{const b=$(id).querySelector('[aria-pressed=true]');return b&&{x:b.offsetLeft,w:b.offsetWidth}};
const corre=(de,b)=>{if(calmo.matches||!de||!b||de.x==b.offsetLeft)return;const m=b.parentNode,i=document.createElement('i');i.className='risco';i.style.cssText=`left:${b.offsetLeft}px;width:${b.offsetWidth}px`;m.append(i);b.classList.add('semrisco');i.animate([{transform:`translateX(${de.x-b.offsetLeft}px) scaleX(${de.w/b.offsetWidth})`},{transform:'none'}],{duration:260,easing:'cubic-bezier(.3,.9,.3,1)'}).onfinish=()=>{i.remove();b.classList.remove('semrisco')}};
function lista(){const todas=todasR(),n1=r=>falta(r).length,ok=okAlc,prontas=todas.filter(r=>!n1(r)&&!r.ia||r.ia),comT=todas.filter(r=>!r.ia&&trocas(r)),umas=todas.filter(r=>n1(r)==1),minhas=criadas();
 const vaziob=!meus().length,salvas=todas.filter(r=>fav(r)||r.minha),M={prontas:[vaziob?'Para começar':'Dá para fazer',prontas],falta1:['Falta 1 item',umas],brasil:['<i class="fama brasil" aria-hidden="true">★</i> Brasil',todas.filter(doBrasil)],famosas:['★ Famosas',todas.filter(r=>FAMA.has(r.id))],...(salvas.length||ui.modo=='salvas'?{salvas:['Salvas',salvas]}:{}),todas:['Todas',todas]};if(!M[ui.modo])ui.modo='prontas';M_=M;
 const el=$('modos'),sx=el.scrollLeft;el.innerHTML=Object.keys(M).filter(k=>/prontas|salvas|famosas|todas/.test(k)||k=='brasil'&&!vaziob||k==ui.modo).map(k=>`<button data-modo="${k}" aria-pressed="${k==ui.modo}">${M[k][0]}${vaziob&&k=='prontas'?'':`${vaziob?'<span class="ct">':''} (${M[k][1].filter(ok).length})${vaziob?'</span>':''}`}</button>`).join('');el.scrollLeft=sx;const nf=!!ui.alc+!!ui.porb;$('filtra').textContent=nf?`Filtrar (${nf})`:'Filtrar';$('filtra').setAttribute('aria-pressed',nf>0);
 const np=prontas.filter(ok).length;$('sorteio').hidden=!np||ui.modo!='prontas';
 const q=norm(ui.buscar);let l=(ui.modo=='prontas'&&q?[...prontas,...comT]:M[ui.modo][1]).filter(ok),fora=0;if(ui.porb)l=l.filter(PORB[ui.porb]);if(q){l=procuraR(ui.buscar,l);if(!l.length&&ui.modo!='todas')fora=procuraR(ui.buscar,todas.filter(ok)).length}
 const n={};umas.filter(ok).forEach(r=>falta(r)[0].a.forEach(i=>i in BASE||(n[i]=(n[i]||0)+1)));const top=Object.entries(n).sort((a,b)=>b[1]-a[1]).slice(0,8),c=$('compra'),cx=c.scrollLeft;
 const chips=[...(ui.porb?[['porb',ui.porb]]:[]),...(ui.alc?[['alc',ui.alc=='com'?'Com álcool':'Sem álcool']]:[])];c.hidden=!chips.length&&(ui.modo!='falta1'||!top.length);c.innerHTML=chips.map(([k,n])=>`<button class="pill chip" data-tirf="${k}" aria-label="Tirar o filtro ${n}">${n}${tiraX}</button>`).join('')+(ui.modo!='falta1'?[]:top).map(([i,k])=>`<button data-compra="${esc(i)}" aria-pressed="${ui.compra==i}">Com ${esc(min(inf(i)?.n||''))}: +${k}</button>`).join('');c.scrollLeft=cx;
 if(ui.compra&&ui.modo=='falta1')l=l.filter(r=>falta(r)[0].a.includes(ui.compra));
 const tenho=new Map(l.map(r=>[r,r.it.filter(t=>!t.a?.some(i=>i in BASE)&&t.a?.some(tem)).length]));
 const fm=r=>-(FO.get(r.id)??999),vazioBar=!meus().length;if(/todas|famosas|brasil/.test(ui.modo)){const g=r=>trocas(r)?.5:n1(r);l=[...l].sort((a,b)=>(vazioBar?0:g(a)-g(b))||fm(b)-fm(a))}if(ui.modo=='prontas')l.sort((a,b)=>tenho.get(b)-tenho.get(a)||fm(b)-fm(a));if(ui.modo=='falta1')l.sort((a,b)=>(trocas(a)?.length||0)-(trocas(b)?.length||0)||fm(b)-fm(a));
 // procurando: o que não está nesta aba aparece logo embaixo, sem precisar trocar de aba
 if(q){l=procuraR(ui.buscar,l);if(ui.modo!='todas'){const ja=new Set(l),x=procuraR(ui.buscar,todas.filter(ok)).filter(r=>!ja.has(r)&&(!ui.porb||PORB[ui.porb](r)));if(x.length)l=[...l,`<h2 class="tit">${ja.size?'Em outras abas':'Em todas as receitas'}: ${x.length}</h2>`,...x]}}
 // embaixo das prontas, as que dão certo com uma troca; se ainda for pouco, as que pedem só 1 item
 if(ui.modo=='prontas'&&l.length&&!q){const ord=x=>x.filter(ok).sort((a,b)=>trocas(a)?.length-trocas(b)?.length||fm(b)-fm(a)),tr=ord(comT),n1=l.length+tr.length<9?ord(umas.filter(r=>!trocas(r))).slice(0,12):[];l=[...l,...(tr.length?[`<h2 class="tit">Dá certo com uma troca</h2>`,...tr]:[]),...(n1.length?['<h2 class="tit">Falta só 1 item</h2>',...n1]:[])]}
 const vz=!l.length&&!q&&!meus().length,cartao=r=>{if(typeof r=='string')return r;const f=falta(r),tc=trocas(r);return`<button data-r="${esc(r.id)}">${mini(r.id)}<h3>${esc(r.n)}${est(r)}</h3><em class="${f.length?tc?'tc':'':'ok'}">${tc?`${ICT}Use ${esc(tc.map(([t,x])=>x.n+' no lugar de '+nomeMin(t)).join(' e '))}`:f.length?(f.length==1?'Falta '+esc(nomeMin(f[0])):'Faltam '+f.length+' itens'):'Pronta'}</em><small>${resumo(r)}</small></button>`},
 nada0=l.length?'':vz&&!q&&ui.modo=='prontas'?`<div class="comeco"><div class="marca"><p>Marque o que você tem e veja o que dá para fazer.</p><button class="pill" data-ir="bebidas">Meu bar</button></div><h2>Ou comece por uma ideia</h2>${temas()}</div>`:`<div class="vazio"><p>${q?`Nada com “${esc(ui.buscar.trim())}” nesta aba.`:ui.modo=='salvas'?'Abra uma receita e toque em Favoritar para guardar aqui. As que você cria também ficam aqui.':'Nenhuma receita fecha só com o que está marcado. Marque mais coisas em Meu bar.'}</p><div class="row">${fora?`<button class="pill main" data-modo="todas">Ver ${fora} em Todas</button>`:q?'':'<button class="pill main" data-ir="bebidas">Abrir Meu bar</button>'}</div></div>`;
 const L=$('lista');let nada=nada0;if(vz&&ui.modo=='prontas'){l=todas.filter(r=>FAMA.has(r.id)&&ok(r)).sort((a,b)=>fm(b)-fm(a));const T=TEMAS[ui.tema];if(T)l=todas.filter(r=>T(r)&&ok(r)).sort((a,b)=>fm(b)-fm(a));nada+=`<h2 class="tit">${T?`${ui.tema}: ${l.length} drinks`:'As mais famosas'}</h2>`}
 else if(!l.length&&!q&&ui.modo=='prontas'&&(comT.some(ok)||umas.some(ok))){const tr=comT.some(ok);l=(tr?comT:umas).filter(ok).sort((a,b)=>fm(b)-fm(a));nada=`<h2 class="tit">${tr?'Nada pronto ainda, mas estas dão certo com uma troca:':'Nada pronto ainda. Nestas falta só 1 item:'}</h2>`}
 const sig=nada+ui.modo+l.map(r=>r.id?r.id+falta(r).length+(r.minha?JSON.stringify(r):''):r).join()+Object.keys(HA);if(L.sig==sig)return;L.sig=sig;
 // monta 36 por vez, conforme a pessoa rola
 let feitas=0;const poe=()=>{const t=document.createElement('template');t.innerHTML=l.slice(feitas,feitas+=innerWidth*innerHeight>3e6?80:36).map(cartao).join('');fimLista.before(t.content);vigia(L);if(feitas>=l.length)maisLista.disconnect()};
 maisLista?.disconnect();L.innerHTML=nada+'<p class="pef note">★ Famosa <i class="fama brasil">★</i> Brasileira. Bebidas com álcool são só para maiores de 18 anos. Se beber, não dirija. A conta de álcool é aproximada: 1 dose = 14 g de álcool puro.</p>';
 const fimLista=L.lastChild;maisLista=new IntersectionObserver(e=>{if(!e.some(x=>x.isIntersecting))return;poe();if(feitas<l.length){maisLista.unobserve(fimLista);maisLista.observe(fimLista)}},{root:L,rootMargin:'900px'});L.ate=y=>{while(feitas<l.length&&L.scrollHeight<y+L.clientHeight)poe()};if(l.length){poe();if(feitas<l.length)maisLista.observe(fimLista)}}

// ---------- quanto comprar: escolher os drinks de um lado, a lista do outro ----------
const SUG='caipirinha gin-tonica mojito cuba-libre vodka-com-energetico aperol-spritz moscow-mule sex-on-the-beach batida-de-coco caipiroska-de-morango limonada-suica pink-lemonade'.split(' ');
// filtro de receitas: tudo em uma tela só, por desenho
let M_=null;const CAPAB={'Cachaça':'cachaca','Saquê e soju':'sake',Licores:'laranjal',Vinho:'tinto','Energético':'energetico','Do Brasil':'catuaba','Com café':'cafe','Com frutas':'morango','Sem álcool':'s_laranja'},capaB=k=>CAPAB[k]||slug(k);
const menuPor=(l,at,sel)=>`<div class="grade tipos">${l.map(k=>`<button type="button" data-${at}="${esc(k)}" class="ja" aria-pressed="${k==sel}">${slot(capaB(k))}<span>${esc(k)}</span></button>`).join('')}</div>`;
function filtro(){const B=(at,k,n,on)=>`<button type="button" class="pill" data-${at}="${k}" aria-pressed="${on}">${n}</button>`,cont=['falta1'];
 $('fi-corpo').innerHTML=`<h3>Álcool</h3><div class="row">${B('falc','','Tanto faz',!ui.alc)}${B('falc','com','Com álcool',ui.alc=='com')}${B('falc','sem','Sem álcool',ui.alc=='sem')}</div><h3>Mostrar só</h3><div class="row">${cont.map(k=>B('fmodo',k,`${M_[k][0]} (${M_[k][1].filter(okAlc).length})`,ui.modo==k)).join('')}</div><h3>Feitas com</h3>${menuPor(Object.keys(PORB).filter(k=>k!='Sem álcool'&&k!='Do Brasil'),'fporb',ui.porb)}`;vigia($('fi-corpo'))}
$('filtra').addEventListener('click',()=>{filtro();$('dfiltro').showModal();$('dfiltro').scrollTop=0});
$('dfiltro').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset,y=$('dfiltro').scrollTop;if(s.falc!=null)ui.alc=s.falc;else if(s.fmodo)ui.modo=ui.modo==s.fmodo?'todas':s.fmodo;else if(s.fporb){ui.porb=ui.porb==s.fporb?'':s.fporb;if(ui.modo=='prontas'&&ui.porb)ui.modo='todas'}else if(b.id=='fi-limpa'){ui.alc='';ui.porb='';ui.modo='prontas'}else return;contas();lista();$('lista').scrollTop=0;filtro();$('dfiltro').scrollTop=y});
const FCAT={'Sugestões':()=>[...new Set([...todasR().filter(r=>fav(r)),...SUG.map(acha),...todasR().filter(r=>FAMA.has(r.id)).sort((a,b)=>(FO.get(a.id)??999)-(FO.get(b.id)??999))])].filter(Boolean),'Dá para fazer':()=>todasR().filter(r=>!falta(r).length),...Object.fromEntries(Object.keys(PORB).map(k=>[k,()=>todasR().filter(r=>!r.ia&&PORB[k](r)).sort((a,b)=>(FO.get(a.id)??999)-(FO.get(b.id)??999))])),'Por tipo':()=>[],Todas:()=>todasR()};
function compras(){const{F,l,pc,itens}=somar(),q=(ui.buscaf||'').trim(),n=l.length,sec=$('compras');$('f-n').textContent=F.n;$('f-por').textContent=F.por;if(!FCAT[ui.fcat])ui.fcat='Sugestões';sec.dataset.lado=ui.flado=ui.flado=='lista'?'lista':'drinks';
 const ch=$('f-cats'),sx=ch.scrollLeft;const pt=!q&&!!PORB[ui.fcat];ch.className=pt?'dentro':'tabs';ch.innerHTML=pt?`<button class="volta" data-fc="Por tipo">← Todos os tipos</button><h2>${ui.fcat}</h2>`:['Sugestões','Dá para fazer','Por tipo'].map(k=>`<button data-fc="${k}" aria-pressed="${!q&&k==ui.fcat}">${k}</button>`).join('');ch.scrollLeft=sx;
 const cand=q?procuraR(q,[...todasR()].sort((a,b)=>(FO.get(a.id)??999)-(FO.get(b.id)??999))):FCAT[ui.fcat](),ate=ui.fate||42,L=$('f-lista'),sig=q+'|'+ui.fcat+'|'+ate+cand.length+cand[0]?.id;
 if(L.sig==sig)L.querySelectorAll('[data-fr]').forEach(b=>b.setAttribute('aria-pressed',F.ids.includes(b.dataset.fr)));
 else{const novo=L.sig?.split('|').slice(0,2).join()!=sig.split('|').slice(0,2).join();L.sig=sig;L.innerHTML=!q&&ui.fcat=='Por tipo'?menuPor(Object.keys(PORB),'fc'):(cand.length?`<div class="grade">${cand.slice(0,ate).map((r,k)=>`<button data-fr="${esc(r.id)}" style="--k:${novo?Math.min(k,14):0}" aria-pressed="${F.ids.includes(r.id)}">${mini(r.id)}<span>${esc(r.n)}${est(r)}</span></button>`).join('')}</div>`:`<div class="vazio"><p>${q?`Nada com “${esc(q)}”. Tente o nome de uma bebida ou de uma fruta, como “gin” ou “vodka morango”.`:'Nenhuma receita aqui ainda. Marque o que você tem em Meu bar.'}</p></div>`)+(cand.length>ate?`<p class="ver"><button class="pill" data-fmais>Mostrar mais ${Math.min(60,cand.length-ate)}</button></p>`:'');if(novo)L.scrollTop=0;vigia(L)}
 const E=$('f-esc'),es=l.map(r=>r.id).join();if(E.sig!=es){E.sig=es;E.innerHTML=l.map(r=>`<button data-fr="${esc(r.id)}" aria-label="Tirar ${esc(r.n)}">${mini(r.id)}<span>${esc(r.n)}</span>${tiraX}</button>`).join('');vigia(E)}
 $('f-copia').hidden=!n;const ag=Math.ceil(F.n*F.por*2.5)/10,ok=F.ok||{},linhaF=(k,img,txt,sub,nome,ex,st,x)=>`<button data-ok="${esc(k)}" aria-pressed="${!!ok[k]}">${img}<b>${esc(txt)}${sub?`<small>${esc(sub)}</small>`:''}</b><span>${esc(nome)}${ex?`<small>${esc(ex)}</small>`:''}</span><em class="${x?'x':''}">${st}</em></button>`;
 $('f-soma').innerHTML=n?`<p class="note">${pc*n} drinks no total: ${pc} de cada. Toque no que já pegou.</p>`+itens.map(x=>linhaF(x.k,slot(x.id),x.txt,x.emb,x.n,x.sw?`Ou use ${x.sw.n}, que você tem`:x.ex&&x.ex!=x.n?'Ex.: '+x.ex:'',x.tem?'Você tem':'Comprar',!x.tem)).join('')+linhaF('agua',slot('agua'),`${decimal(ag)} ${ag<2?'litro':'litros'}`,'','Água para beber','Um copo por drink','',0)+'<p class="note">“Você tem” quer dizer que está marcado em Meu bar. Confira se a quantidade dá. Enfeites ficam de fora. Se tiver álcool, combine antes quem não vai beber para dirigir.</p>':'<p class="note">Escolha os drinks e a lista aparece aqui, já somada para todo mundo.</p>';vigia($('f-soma'));
 $('f-res').textContent=n?`${n} ${n==1?'drink':'drinks'} para ${F.n} ${F.n==1?'pessoa':'pessoas'}`:'Toque nos drinks';$('f-vait').textContent=ui.flado=='lista'?'← Drinks':'Ver a lista →'}
const desenhoLivre=(g,c,...a)=>drink({g,c:[].concat(c),it:[{a}],s:a.includes('leite')?['liquidificador']:[]});
const PERG={base:['Qual bebida você tem?','Quero uma sem álcool'],liq:['O que você tem para completar?','Não tenho nenhum destes'],gelo:['Qual gelo você tem?','Estou sem gelo'],fruta:['Tem alguma destas frutas?','Sem fruta'],mais:['Tem mais alguma destas coisas?','Ver a receita mais próxima']};
const limpaBusca=()=>{ui.buscag=$('buscag').value=''};
const hashAgora=n=>n?'agora-'+n:'agora',AGN={zero:'Sem álcool',semgelo:'Sem gelo'},nomeAg=id=>AGN[id]||(inf(id)||BI[id])?.n||'';
// gelo de sabor abre a lista dos sabores
const sabores_=q=>{const x=norm(q||''),l=[...Object.values(X),...Object.values(I)].filter(i=>i.tipo=='gelo_sab');return l.filter(i=>!x||norm(i.n).includes(x)).sort((a,b)=>marcado(b.id)-marcado(a.id))};
function qualSabor(){const q=(ui.buscag||'').trim(),l=sabores_(q),el=$('cartas');$('aq').textContent='Qual o sabor do gelo?';$('anada').firstElementChild.textContent='Outro sabor';$('anada').dataset.p='sabor';$('buscag').placeholder='Procurar sabor';trilha();
 const h=l.length?`<div class="cartas">${l.map(i=>`<button data-esc="${esc(i.id)}">${slot(i.id)}<span>${esc(i.n.replace(/^Gelo de /,'').replace(/^./,c=>c.toUpperCase()))}</span></button>`).join('')}</div>`:`<div class="vazio"><p>Não achei “${esc(q)}”. Toque em Outro sabor para continuar.</p></div>`;el.classList.remove('poucas');if(el.sig!=h){el.sig=h;el.innerHTML=h;el.scrollTop=0;vigia(el)}}
const trilha=()=>{const rs=ui.ag.r;$('trilha').innerHTML=rs.map((x,k)=>x.id?`<button data-ag="${k}" aria-label="Trocar ${esc(lj(idsAg(x).map(nomeAg)))}">${x.id=='zero'?`<i class="ar">${desenhoLivre('high',['#a8d870','#d8f0b8'],'gelo','limao')}</i>`:x.id=='semgelo'?`<i class="ar sem">${monta(arteDe(BI.gelo))}</i>`:slot(x.id)}${(x.mais||[]).slice(0,3).map(slot).join('')}<span>${esc(x.mais?.length>1?`${nomeAg(x.id)} e mais ${x.mais.length}`:lj(idsAg(x).map(nomeAg)))}</span></button>`:'').filter(Boolean).join('<i class="soma">+</i>');vigia($('trilha'))};
const barraAg=()=>{const n=ui.ag.vs.length,b=$('anada');b.classList.toggle('vai',n>0);if(n)b.firstElementChild.textContent=`Continuar com ${n==1?nomeAg(ui.ag.vs[0]):n+' escolhidos'}`;$('avarios').setAttribute('aria-pressed',!!ui.ag.multi);$('avarios').textContent=ui.ag.multi?'Escolhendo vários':'Escolher vários'};
function beber(){ui.ag.vs??=[];$('avarios').hidden=!!ui.ag.abre;if(ui.ag.abre)return qualSabor();const c=caminho();$('avarios').hidden=c.passo=='gelo';const _=0,rs=ui.ag.r,q=norm(ui.buscag||'');if(c.passo=='fim'){rs.length?rs.pop():0;return beber()}
 const[p,nada]=PERG[c.passo];const uma=c.seu.length+c.mais.length==1&&/gelo|fruta/.test(c.passo)&&[...c.seu,...c.mais][0];
 $('aq').textContent=uma?`Tem ${uma.tipo||uma.meu?uma.n:min(uma.n)}?`:c.passo=='liq'&&rs[0].id=='zero'?'O que você tem para começar?':p;$('anada').firstElementChild.textContent=c.pronta?'Só isso, ver a receita':uma&&c.passo=='fruta'?'Não tenho':nada;$('anada').dataset.p=c.passo;
 trilha();
 $('buscag').placeholder=estreita.matches?'Procurar':c.passo=='base'?'Procurar bebida ou marca':'Procurar o que você tem';
 const cb=i=>`<button data-esc="${esc(i.id)}"${ui.ag.multi&&c.passo!='gelo'?` aria-pressed="${ui.ag.vs.includes(i.id)}"`:''}>${slot(i.id)}<span>${esc(i.n)}</span></button>`,corta=!ui.ag.tudo&&c.mais.length>14,mais=corta?c.mais.slice(0,12):c.mais;let ac=q&&buscaAgora(c,q);
 const h=q?(ac.l.length?`<div class="cartas">${ac.l.map(cb).join('')}</div>`:`<div class="vazio"><p>${ac.fora?(c.passo=='base'&&(ac.fora.p!='b'||!ac.fora.a)?`Primeiro escolha a bebida. ${esc(ac.fora.n)} entra nas próximas perguntas.`:`${esc(ac.fora.n)} não entra em nenhuma receita com o que você já escolheu.`):`Não achei “${esc(ui.buscag.trim())}”.`}</p>${ac.fora?'':`<div class="row"><button class="pill main" data-novoag>+ Adicionar “${esc(ui.buscag.trim())}”</button></div>`}</div>`):(c.seu.length?`<h2>No seu bar</h2><div class="cartas">${c.seu.map(cb).join('')}</div>${c.mais.length?'<h2>Outras opções</h2>':''}`:'')+(mais.length?`<div class="cartas">${mais.map(cb).join('')}</div>`:'')+(corta?`<p class="ver"><button class="pill" data-tudo>Mostrar mais ${c.mais.length-12}</button></p>`:''),el=$('cartas');el.classList.toggle('poucas',!q&&c.seu.length+c.mais.length<4&&!(c.seu.length&&c.mais.length));
 barraAg();if(el.sig!=h){const so=ui.ag.tudo||ui.ag.vs.length;el.sig=h;el.innerHTML=h;if(!so)el.scrollTop=0;vigia(el)}}
// cada toque responde uma pergunta; quando sobra a receita certa, ela abre sozinha
function responde(p,id,outros=[]){const rs=ui.ag.r,g=id&&!outros.length&&!/^(zero|semgelo|gelo)$/.test(id)&&!/base|mais/.test(p)?grupoDe(id):p;if(g!=p)p=rs.some(x=>x.p==g)?'mais':g;rs.push({p,id,...(outros.length?{mais:outros}:{})});ui.ag.vs=[];ui.ag.tudo=false;ui.ag.abre=false;limpaBusca();const c=caminho();if(c.passo=='fim'){ui.ag.l=c.l.map(r=>r.id);ui.ag.k=0;abrir(c.l[0],true)}else location.hash=hashAgora(rs.length)}
function outra(){const g=ui.ag;g.k=(g.k+1)%g.l.length;const r=acha(g.l[g.k]);if(!r)return;try{history.replaceState(null,'','#r-'+r.id);mostra(r)}catch{abrir(r,true)}}

// ---------- receita ----------
function abrir(r,guardaPref){if(!r)return;if(!guardaPref){pref={};aqui=new Set}aberta=r;const h='r-'+r.id;if(location.hash.slice(1)==h)mostra(r);else location.hash=h}
function mostra(r){if(pia.id!=(r.orig||r).id||vista()!='prato'||!pia.ab)pia={id:(r.orig||r).id,ab:1,t:piada(r)};r=aberta=noCopo(r);porc=1;para();etp=preparo(r);$('palco').innerHTML=drink(r,1)+'<svg class="t d vs" viewBox="0 0 200 236" aria-hidden="true"></svg><svg class="t d gesto" viewBox="0 -28 200 262" aria-hidden="true"></svg><div class="cai"></div>';$('palco').className='zero';$('palco').style.setProperty('--b',((TA[r.g]||TA.high).p[0][0]+28)/2.62);$('ficha').dataset.aba='ing';ficha();requestAnimationFrame(()=>requestAnimationFrame(()=>cena(-1)))}
// o que está sendo amassado neste passo: os itens que o texto cita
const FOLHA=/^(hortela|manjericao|alecrim|jambu|capim|salvia)$/,noPasso=e=>{const x=norm(e.s),l=aberta.it.filter(t=>!t.en&&t.a).map(t=>[t,t.a.map(a=>inf(a)?.tipo||a).find(a=>F[a]||FOLHA.test(a))]).filter(y=>y[1]),c=l.filter(([t])=>e.its.includes(t)||t.a.some(a=>x.includes(norm(inf(a)?.n||'').split(' ').pop())));return(c.length?c:l).map(y=>y[1])};
function cena(k){passoAt=k;const p=$('palco'),ver=k<0?null:etp[k],f=k<0||k>=etp.length-1&&!ver.vaso,e=f?null:etp[k],vs=p.querySelector('.vs'),gs=p.querySelector('.gesto'),antes=+p.style.getPropertyValue('--n')||0,n=f?1:e.n,ult=ver;
 if(ver?.vaso&&vs.dataset.v!=ver.vaso){vs.dataset.v=ver.vaso;vs.innerHTML=VASO[ver.vaso]}gs.innerHTML=ver?.gesto?gestoSvg(ver.gesto,aberta.g,noPasso(ver)):'';
 p.style.setProperty('--n',n);p.className=(e?.vaso?'vaso ':'')+(ver?.gesto?'comgesto ':'')+(ver?.gesto=='soca'?'pisa ':'')+(f||e.gelo?'':'semgelo ')+(f?'':'semdec ');void p.offsetWidth;if(n>antes+.02&&!e?.vaso)p.classList.add('enche');
 p.querySelector('.cai').innerHTML=ult?ult.its.filter(t=>!t.a?.every(a=>a in BASE)).slice(0,3).map((t,j)=>{const i=inf(t.a.find(a=>aqui.has(a)))||inf(t.a.find(tem))||inf(t.a.find(a=>inf(a)));if(!i)return'';const m=t.n&&I['m-'+slug(t.n)]||[...aqui].map(inf).find(x=>x?.tipo==i.id)||(pref[i.id]?HA[i.id]?.find(x=>x.n==pref[i.id]):HA[i.id]?.[0]),v='bqlec'.includes(i.d);return`<i class="${v?'vira':''}" style="left:${v?[33,39,36][j]:[22,52,38][j]}%;--g:${j%2?-118:118}deg;animation-delay:${j*.45}s">${monta(arteDe(m||i))}</i>`}).join(''):'';
 document.querySelectorAll('#passos li').forEach((l,i)=>{l.classList.toggle('on',i==k);l.classList.toggle('ok',k>=0&&i<k)});if(k>=0)document.querySelector('#passos .on')?.scrollIntoView({block:'nearest'});
 p.classList.toggle('pronto',k==-2);$('pinfo').textContent=k<0?'Drink pronto':`Passo ${k+1} de ${etp.length}`}
function para(){clearInterval(toca);toca=null;$('play').textContent='Ver o preparo'}
function tocar(){if(toca)return para();$('ficha').dataset.aba='prep';marcaAba();let k=0;$('palco').className='zero';$('palco').style.setProperty('--n',0);cena(0);toca=setInterval(()=>{if(++k>=etp.length){para();return cena(-2)}cena(k)},2900);$('play').textContent='Parar'}
const marcaAba=()=>{const a=$('ficha').dataset.aba;$('dabas').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.aba==a||a=='prep'&&b.dataset.aba=='ing'&&getComputedStyle($('dabas').children[1]).display=='none'));cabe()};
// encolhe a letra aos poucos até tudo caber sem rolar
let cabeEm='';
function cabe(){const f=$('ficha');cabeEm=f.clientWidth+'x'+f.clientHeight;f.classList.remove('justa');const i=f.querySelector('.info');if(i.scrollHeight>i.clientHeight+1)f.classList.add('justa');
 for(const p of f.querySelectorAll('.pane')){if(!p.clientHeight)continue;const passa=()=>p.scrollHeight>p.clientHeight+1;let z=innerHeight<540?1:1.24;const poe=()=>p.style.setProperty('--z',z);p.classList.remove('n1','n2','n3');poe();
  // procura pela metade o maior tamanho que cabe (4 medidas em vez de 10)
  if(passa()){const z0=z;let a=1,b=Math.ceil((z0-.84)/.04-1e-6);const v=k=>{z=+(z0-.04*k).toFixed(2);poe()};while(a<b){const m=a+b>>1;v(m);if(passa())a=m+1;else b=m}v(a)}for(const n of['n1','n2','n3'])if(passa())p.classList.add(n);while(passa()&&z>.74){z=+(z-.04).toFixed(2);poe()}}}
const ICC=ic('<path d="M5 4h14l-2 17H7ZM6 10h12"/>');
let pia={};
function ficha(){const r=aberta,p=porc,f=faltaA(r),fluxo=volta.startsWith('agora'),N=numeros(r),sbr=sabores(r),en=comAlc(r)&&r.it.some(t=>t.a?.includes('energetico')||/energ/i.test(t.n||'')),G=COPO[r.g]?r.g:'high',q=t=>qtd(t,p),F=plano(),eu=!!D['r-'+r.id];
 $('dnome').innerHTML=esc(r.n)+est(r);$('dfrase').textContent=(r.copo?r.g=='jarra'&&copoG(r.orig)!='jarra'?'Medidas para a jarra. ':`Medidas para o seu copo de ${r.copo.ml} ml. `:'')+(TB[r.id]?`Também chamado de ${TB[r.id]}. `:'')+(r.pais?`Origem: ${r.pais}. `:'')+(fluxo&&f.length?`Também leva ${lj(f.map(nomeMin))}. `:'')+(sbr.length?'Drink '+lj(sbr)+'. ':'')+N.M[0]+'.';
 $('dfatos').innerHTML=[['Tempo',(h=>h?h[1]+(h[1]>1?' horas':' hora'):N.tm>=60?'1 hora ou mais':N.tm+' min')(/por (\d+) horas?\b/.exec(r.s.join(' ')))],['Dificuldade',N.M[2]],['Força',N.forca+(N.ab>=.5?`, ${Math.round(N.ab)}%`:'')],['Rende',N.rd>1?`${N.rd} ${POTE[r.id]?'copinhos':'copos'}`:N.v>20?`${Math.round(N.v/10)*10} ml`:'1 drink'],['Copo',r.copo?nomeCopo(r.copo):COPO[G]],['Álcool',N.a>.05?num(N.a*10)/10+'':'0']].map(([x,y])=>x=='Álcool'?[x,comAlc(r)?(N.a>.05?N.a.toFixed(1).replace('.',',')+(N.a<1.95?' dose':' doses')+(N.rd>1?POTE[r.id]?' por copinho':' por copo':''):'Não calculado'):'Nenhum']:[x,y]).map(([x,y])=>`<div><dt>${x}</dt><dd>${x=='Copo'?`<button data-copo class="bcopo">${ICC}<span>${esc(y)}${r.copo?` ${r.copo.ml} ml`:''}</span><u>Trocar</u></button>`:esc(y)}</dd></div>`).join('');
 const cu=cuidados(r,N),UT=utensilios(r),sw=new Map(r.ia?[]:f.map(t=>[t,parecida(r,t)])),nq=t=>q(t)+' de '+(sw.get(t)?sw.get(t).n+', no lugar de '+nomeMin(t):nomeMin(t)),itens=r.it.filter(t=>!t.en),enf=r.it.filter(t=>t.en),st=t=>r.ia||t.a.some(i=>tem(i)||aqui.has(i))?'Você tem':t.op?'':fluxo?'Precisa':'Falta';
 $('ping').innerHTML=`<div class="linha"><h2>Ingredientes</h2>${f.length?'<button class="pill deitado" data-tenho>Já tenho o que falta</button>':''}<div class="passo"><button class="pill" data-p="-1" aria-label="Menos drinks">−</button><b>${p} ${porJarra(r)[p>1?1:0]}</b><button class="pill" data-p="1" aria-label="Mais drinks">+</button></div></div>
 <ul class="ing">${UT.length?`<li class="uso">${ICU[UT.find(u=>ICU[u.n])?.n]||ICU.outro}<span><b>Precisa de ${esc(lj(UT.map(u=>u.n)))}</b>${UT.some(u=>u.s)?`<i>${esc(UT.filter(u=>u.s).slice(0,2).map((u,i)=>(i?'sem ':'Sem ')+u.n+', use '+u.s).join('; '))}.</i>`:''}</span></li>`:''}${itens.map(t=>{const s=st(t),c=caseira(t.q*p,t.u),sb=sw.get(t),tr=s!='Você tem'&&!sb&&TROCA[t.a?.[0]];return`<li><b>${esc(q(t))}</b><span>${esc(nomeIt(t))}${t.op?'<i>opcional</i>':''}${c?`<i class="cs">${esc(c)}</i>`:''}${sb?`<i class="sw">${ICT}Use ${esc(sb.n)}, que você tem</i>`:tr?`<i class="tr">Troque por ${esc(tr)}</i>`:''}</span><em class="${s=='Falta'||s=='Precisa'?'x':''}">${sb?'Troque':s}</em></li>`}).join('')}${enf.length?`<li class="enf">${ENF}<span>Só enfeite: ${esc(lj(enf.map(t=>q(t)+' de '+nomeMin(t))))}</span></li>`:''}</ul>${f.length?`<p class="em-pe" style="margin-top:.5em"><button class="pill" data-tenho>${f.length>1?'Já tenho esses itens':'Já tenho este item'}</button></p>`:''}`;
 $('pprep').innerHTML=`<h2>Modo de preparo</h2><ol id="passos">${etp.map((e,i)=>`<li><button data-passo="${i}"><b>${i+1}</b><span>${esc(e.s)}${e.its.length?`<i>${e.its.map(t=>esc(nq(t))).join(' · ')}</i>`:''}</span>${ICP[e.ic]||ICP.verte}</button></li>`).join('')}</ol>${r.f>1.15&&N.a>=2?`<p class="aviso">Neste copo o drink leva ${N.a.toFixed(1).replace('.',',')} doses de álcool, ${num(r.f,1)} vezes a receita original. Beba devagar.</p>`:N.a>=2.5?`<p class="aviso">Este drink leva ${N.a.toFixed(1).replace('.',',')} doses de álcool. Beba devagar e tome água.</p>`:''}${en?'<p class="aviso">A cafeína do energético disfarça a embriaguez e o rótulo não recomenda a mistura com álcool. Vá devagar, beba água e não repita várias vezes.</p>':''}${pia.t?`<p class="piada">${esc(pia.t)}</p>`:''}`;
 $('pdica').innerHTML=`<div class="dcol"><div><h2>Você vai usar</h2><p>${r.copo?nomeCopo(r.copo):COPO[G]}, medidor (ou colher de sopa, que tem 15 ml)${UT.length?', '+lj(UT.map(u=>u.n)):' e uma colher comprida'}.${r.copo?'':`<span class="ds"> Sem ${COPO[G].toLowerCase()}, serve ${SEMCOPO[G]}.</span><span class="dc"> Toque em Trocar para ajustar as medidas.</span>`}</p></div><div><h2>Para ficar melhor</h2><p>${esc(r.d?r.d+' ':'')}${DG[etp.m]}</p></div>${cu.length?`<div${cu.length<2?' class="dc"':''}><h2>Cuidados</h2><p>${esc(cu.join(' '))}</p></div>`:''}</div>${r.ia?'<p class="aviso">Receita inventada pelo Claude. Confira se faz sentido e prove um gole antes de fazer muito.</p>':''}<div class="par">${parecidas(r).map(x=>`<button data-par="${esc(x.id)}">${mini(x.id)}<span>${esc(x.n)}</span></button>`).join('')}</div>`;
 $('dacoes').innerHTML=(fluxo?`<button class="pill casa" data-casa aria-label="Ir para o menu">${CASA}<span>Menu</span></button>`:'')+(fluxo&&ui.ag.l.length>1&&ui.ag.l.includes(r.id)?'<button class="pill main" data-outra>Outra receita</button>':'')+(r.ia&&!eu?'<button class="pill main" data-salva>Guardar receita</button>':`${r.minha?'<button class="pill" data-muda>Mudar</button>':''}${r.ia?'<button class="pill" data-apaga>Apagar</button>':''}<button class="pill" data-fav aria-pressed="${fav(r)}">${fav(r)?'Favorita':'Favoritar'}</button><button class="pill" data-nafesta aria-pressed="${F.ids.includes(r.id)}">${F.ids.includes(r.id)?'Na lista':'Pôr na lista'}</button>`);
 document.querySelectorAll('#passos li').forEach((l,i)=>l.classList.toggle('on',i==passoAt));vigia($('pdica'));marcaAba()}
$('prato').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const r=aberta,s=b.dataset;
 if(b.id=='play')return tocar();if(s.volta!=null){location.hash=volta;return}if(s.outra!=null)return outra();if(s.casa!=null){location.hash='inicio';return}
 if(s.aba){$('ficha').dataset.aba=s.aba;if(s.aba=='dica')para();return marcaAba()}
 if(s.passo){para();return cena(+s.passo)}
 if(s.par)return abrir(acha(s.par));
 if(s.p){porc=Math.max(1,Math.min(20,porc+ +s.p));ficha();document.querySelector(`#ping [data-p="${s.p}"]`)?.focus({preventScroll:true});return}
 if(s.muda!=null)return editar(r.orig||r);if(s.copo!=null)return abreCopo();
 if(s.fav!=null)mudar({['f-'+r.id]:fav(r)?null:{k:'f'}});
 if(s.nafesta!=null){const F=plano();grava({ids:F.ids.includes(r.id)?F.ids.filter(i=>i!=r.id):[...F.ids,r.id]})}
 if(s.salva!=null)mudar({['r-'+r.id]:{k:'r',r:r.orig||r},['f-'+r.id]:{k:'f'}});
 if(s.apaga!=null){mudar({['r-'+r.id]:null,['f-'+r.id]:null});location.hash='receitas';return}
 if(s.tenho!=null)mudar(Object.assign({},...faltaA(r).map(t=>troca(t.a[0]))))});

// ---------- trocar o copo ----------
let kc=null;const LC=[...CASEIROS,...Object.keys(ML).map(g=>[COPO[g],g,ML[g]])].sort((a,b)=>a[2]-b[2]);
function abreCopo(){const o=aberta.orig||aberta,g=copoG(o),c=copoDe(o);kc={o,g:c?.g||g,ml:c?.ml||ML[g],n:c?nomeCopo(c):COPO[g]};$('k-sempre').checked=!!D['p-copos']?.m?.[g]&&copoUma?.id!=o.id;$('k-sempret').textContent=`Usar sempre que a receita pedir ${COPO[g].toLowerCase()}`;$('k-volta').hidden=!c;
 $('k-exato').open=!!c&&!LC.some(x=>x[0]==kc.n&&x[2]==kc.ml);$('k-copos').innerHTML=LC.filter(([,d])=>d!='jarra'||!/^(shot|mart|coupe|flute)$/.test(g)&&!POTE[o.id]).map(([n,d,ml])=>`<button type="button" data-kc="${esc(n)}"><i class="mini">${desenhoLivre(d,['#8fd0ea','#d8f0fa'])}</i><span>${esc(n)}</span><small>${n==COPO[g]?'da receita':ml+' ml'}</small></button>`).join('');previaCopo();$('dcopo').showModal();$('dcopo').scrollTop=0}
// os dois copos lado a lado, no tamanho certo um do outro
function previaCopo(){const{o,ml}=kc,og=copoG(o);$('k-sempre').closest('label').hidden=kc.g=='jarra'||og=='jarra';if(kc.g=='jarra')$('k-sempre').checked=false;const f=ml/ML[og],antes=copoUma,alt=v=>Math.max(38,Math.min(100,Math.cbrt(v/Math.max(ml,ML[og]))*100)),fig=(g,v,t)=>`<figure><i class="mini" style="height:${alt(v).toFixed(0)}%">${drink({...o,g})}</i><figcaption>${t}<b>${v} ml</b></figcaption></figure>`;$('k-copos').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kc==kc.n));if(+$('k-ml').value!=ml)$('k-ml').value=ml;
 $('k-par').innerHTML=fig(og,ML[og],'Da receita')+'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M3 12h17M14 6l6 6-6 6"/></svg>'+fig(kc.g,ml,'O seu');
 copoUma={id:o.id,...kc};const r=noCopo(o);copoUma=antes;const p=r.it.filter(t=>!t.op&&!t.a?.every(a=>a in BASE)).slice(0,3).map(t=>qtd(t,1)+' de '+nomeMin(t)),a=comAlc(o)&&!o.ia?numeros(r).a:0;
 $('k-previa').textContent=(Math.abs(f-1)<.02?'As medidas ficam iguais: ':'As medidas mudam para: ')+lj(p)+'.'+(kc.g=='jarra'&&og!='jarra'?` Dá uns ${rende(r)} copos.`:a>=2&&f>1.15?` Vai levar ${a.toFixed(1).replace('.',',')} doses de álcool.`:'')}
$('k-copos').addEventListener('click',e=>{const b=e.target.closest('[data-kc]');if(!b)return;const[n,g,ml]=LC.find(x=>x[0]==b.dataset.kc);Object.assign(kc,{n,g,ml});previaCopo()});
const kml=v=>{kc.ml=Math.max(20,Math.min(2000,Math.round(v)||20));previaCopo()};
$('dcopo').addEventListener('click',e=>{const v=e.target.closest('[data-kml]')?.dataset.kml;if(v)kml(kc.ml+v*(kc.ml<100||kc.ml==100&&v<0?10:50))});$('k-ml').addEventListener('change',e=>kml(+e.target.value));
const fimCopo=m=>{const o=kc.o;$('dcopo').close();if(JSON.stringify(m)!=JSON.stringify(D['p-copos']?.m||{}))mudar({'p-copos':Object.keys(m).length?{k:'p',m}:null});mostra(o);document.querySelector('[data-copo]')?.focus({preventScroll:true})};
$('dcopo').querySelector('form').addEventListener('submit',e=>{e.preventDefault();kml(+$('k-ml').value);const{o,g,ml,n}=kc,og=copoG(o),m={...(D['p-copos']?.m||{})},c={g,ml,n};if($('k-sempre').checked){m[og]=c;copoUma=null}else{delete m[og];copoUma={id:o.id,...c}}fimCopo(m)});
$('k-volta').addEventListener('click',()=>{const m={...(D['p-copos']?.m||{})};delete m[copoG(kc.o)];copoUma=null;fimCopo(m)});

// ---------- item: cadastrar, mudar e pôr foto ----------
let ed=null;
// palpite do tipo pelo nome: "Gin da Serra" já vem como gin
const chuta=n=>{const x=' '+norm(n)+' ',l=x.trim().split(/\s+/);if(!x.trim())return null;let m=null,t=0;for(const i of Object.values(I))if(!i.tipo){const w=norm(i.n).replace(/ \(.*/,'');if(x.includes(' '+w+' ')&&w.length>t){m=i.id;t=w.length}}return m||l.map(w=>APELIDO[w]).find(a=>I[a]&&!I[a].tipo)||null};
function item(id,nome=''){const i=id?inf(id):null,novo=!i,meu=novo||i.meu,p=i?.p||ui.lado;ed={id,foto:id?foto(id):null,p,fmt:i?.fmt||'',eu:!novo};$('ti').textContent=novo?'Adicionar item':i.n;$('t-campos').hidden=$('t-tipob').hidden=!meu;$('t-apaga').hidden=novo||!i.meu;$('t-msg').textContent='';$('t-mais').open=!meu;
 $('t-nome').value=i?.n||nome;$('t-teor').value=i?.a&&!i.tipo?i.a:'';const c=CATS[p][ui.cat]?.filter(t=>!I[t].tipo)||[];
 ed.tipo=novo?chuta(nome)||(c.length==1?c[0]:'')||'*'+p:i.tipo||'*'+i.p;fechaTipos();artItem();$('ditem').showModal();$('ditem').scrollTop=0;if(novo&&!nome)$('t-nome').focus()}
const tipoSel=()=>ed.tipo[0]=='*'?{tipo:null,p:ed.tipo[1]}:{tipo:ed.tipo,p:I[ed.tipo].p};
const fechaTipos=()=>{$('t-tipos').innerHTML='';$('t-abre').setAttribute('aria-expanded','false')};
// primeiro as categorias, depois os tipos dela
function abreTipos(cat){const p=cat&&(CATS.b[cat]?'b':'c');$('t-abre').setAttribute('aria-expanded','true');$('t-tipos').innerHTML=cat?`<button type="button" class="volta" data-tcat="">← Todos os tipos</button><div class="grade tipos">${CATS[p][cat].filter(t=>!I[t].tipo).map(t=>`<button type="button" class="ja" data-tt="${t}" aria-pressed="${t==ed.tipo}">${slot(t)}<span>${esc(I[t].n)}</span></button>`).join('')}<button type="button" class="ja" data-tt="*${p}"><i class="ar">${monta(arteDe({id:'~base',n:'',fmt:p=='b'?'garrafa':'pote'}))}</i><span>Outro, não está aqui</span></button></div>`:(ed.p=='c'?['c','b']:['b','c']).map(q=>menuTipos(q)).join('').replace(/data-tipo/g,'data-tcat');vigia($('t-tipos'))}
function artItem(){const{tipo,p}=tipoSel(),b=I[tipo],n=$('t-nome').value||'novo',i=inf(ed.id)&&!inf(ed.id).meu?inf(ed.id):{id:'~'+tipo+n,n,cor:b?.cor||'#b08060',d:b?.d||(p=='b'?'b':'j'),p,tipo,fmt:ed.fmt,k:norm(n).length};$('t-teorl').hidden=!!tipo||p!='b';$('t-semfoto').hidden=!ed.foto;$('t-arte').innerHTML=ed.foto?`<span class="ar" style="display:block;height:100%"><img src="${ed.foto}" alt="Foto escolhida"></span>`:monta(arteDe(i));
 $('t-qual').textContent=b?b.n:p=='b'?'Outra bebida':'Outro complemento';$('t-nota').textContent=!inf(ed.id)||inf(ed.id).meu?b?`Vai servir nas receitas que pedem ${min(b.n)}.`:'Escolha o tipo para ele entrar nas receitas do site.':'Ponha uma foto da sua garrafa e ela aparece no lugar do desenho.';
 $('t-fmt').innerHTML=['',...Object.keys(BASED)].map(f=>`<button type="button" class="ja" data-fmt="${f}" aria-pressed="${f==ed.fmt}"><i class="ar">${monta(arteDe({...i,id:'~f'+(f||i.id),fmt:f}))}</i><span>${f?BASED[f]:'Automático'}</span></button>`).join('');$('t-fmt').hidden=!!inf(ed.id)&&!inf(ed.id).meu}
$('t-nome').addEventListener('input',()=>{if(!ed.eu){const c=chuta($('t-nome').value);if(c)ed.tipo=c}artItem()});
$('ditem').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset,topo=()=>$('t-tipob').scrollIntoView({block:'start'});if(b.id=='t-abre')b.getAttribute('aria-expanded')=='true'?fechaTipos():abreTipos();else if(s.tcat!=null){abreTipos(s.tcat);topo()}else if(s.tt){ed.tipo=s.tt;ed.eu=true;fechaTipos();if(s.tt[0]=='*')$('t-mais').open=true;artItem();$('ditem').scrollTop=0}else if(s.fmt!=null){ed.fmt=s.fmt;const x=$('t-fmt').scrollLeft;artItem();$('t-fmt').scrollLeft=x}});
$('t-foto').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const m=$('t-msg');m.textContent='Preparando a foto...';try{const u=URL.createObjectURL(f),im=new Image;im.src=u;await im.decode();const c=document.createElement('canvas'),W2=210,H2=294,z=Math.max(W2/im.width,H2/im.height);c.width=W2;c.height=H2;c.getContext('2d').drawImage(im,(W2-im.width*z)/2,(H2-im.height*z)/2,im.width*z,im.height*z);URL.revokeObjectURL(u);ed.foto=c.toDataURL('image/jpeg',.72);m.textContent='';artItem()}catch{m.textContent='Não consegui abrir essa imagem. Tente uma foto em JPG ou PNG.'}});
$('t-semfoto').addEventListener('click',()=>{ed.foto=null;artItem()});
$('ditem').querySelector('form').addEventListener('submit',e=>{e.preventDefault();const ops={};let id=ed.id;const i=id?inf(id):null;
 if(!i||i.meu){const n=$('t-nome').value.trim(),{tipo,p}=tipoSel();if(!n){$('t-msg').textContent='Escreva o nome do item.';$('t-nome').focus();return}
  if(!i){const ja=achaIt(n);if(ja&&!(ja.id in BASE)){id=ja.id;if(!marcado(id))Object.assign(ops,troca(id))}else{id='x-'+slug(n)+(D['i-x-'+slug(n)]?'-'+Date.now()%1e4:'')}}
  if(!inf(id)||inf(id).meu)ops['i-'+id]={k:'i',n:n.slice(0,40),p,tipo,teor:+$('t-teor').value||0,...(ed.fmt?{fmt:ed.fmt}:{}),off:i?!!D['i-'+id]?.off:false,t:Date.now()};ui.lado=p;const alvo=tipo?I[tipo].c:'Tenho';if(!i)ui.cat=inf(id)?inf(id).c||alvo:alvo}
 if(ed.foto!=foto(id))ops['q-'+id]=ed.foto?{k:'q',d:ed.foto}:null;
 $('ditem').close();ui.busca=$('busca').value='';$('itens').sig='';if(Object.keys(ops).length)mudar(ops);else desenhar();if(ed.cr)veioItem(id)});
$('t-apaga').addEventListener('click',()=>{const id=ed.id;$('ditem').close();$('itens').sig='';desfaz=mudar({['i-'+id]:null,['q-'+id]:null})});

// ---------- cliques ----------
const semMouse=matchMedia('(hover:none)');
const entra=(b,f)=>{if(!semMouse.matches||!b.closest('.bl,#lista,.cartas'))return f();b.classList.add('toque');setTimeout(()=>{b.classList.remove('toque');f()},200)};
const surpresa=l=>abrir(l[Math.random()*l.length|0]);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.closest('dialog,#prato,#criar')||b.id=='filtra')return;const s=b.dataset,foco=q=>document.querySelector(q)?.focus({preventScroll:true});
 if(s.i){desfaz=marcado(s.i)?{['i-'+s.i]:D['i-'+s.i]}:null;alterna(s.i);foco(`#itens [data-i="${s.i}"]`)}
 else if(s.ed)item(s.ed);
 else if(b.id=='novoitem')item(null);
 else if(s.novoag!=null){ui.lado=$('anada').dataset.p=='base'?'b':'c';item(null,ui.buscag.trim())}
 else if(s.novo!=null)item(null,ui.busca.trim());
 else if(s.f){const F=plano(),v=Math.max(1,Math.min(s.f=='n'?200:6,F[s.f]+ +s.v));$('f-msg').textContent='';grava({[s.f]:v})}
 else if(s.fr){const F=plano(),on=F.ids.includes(s.fr),pai=b.parentNode;$('f-msg').textContent='';grava({ids:on?F.ids.filter(i=>i!=s.fr):[...F.ids,s.fr]});(b.isConnected?b:pai.querySelector('button'))?.focus({preventScroll:true})}
 else if(s.fc){const de=aba('f-cats');ui.fcat=s.fc;ui.fate=42;ui.buscaf=$('buscaf').value='';compras();foco('#f-cats button');corre(de,$('f-cats').querySelector('[aria-pressed=true]'))}
 else if(s.fmais!=null){ui.fate=(ui.fate||42)+60;compras()}
 else if(s.fl||b.id=='f-vai'){ui.flado=s.fl||(ui.flado=='lista'?'drinks':'lista');compras()}
 else if(s.ok){const F=plano(),ok={...F.ok};if(ok[s.ok])delete ok[s.ok];else ok[s.ok]=1;grava({ok});foco(`[data-ok="${s.ok}"]`)}
 else if(b.id=='f-copia'){const{F,l,itens}=somar(),c=itens.filter(x=>!x.tem),t=`${F.n} pessoas, ${F.por} drinks cada: ${l.map(r=>r.n).join(', ')}\n\nComprar:\n${c.map(x=>'- '+x.n+': '+x.txt+(x.emb?' ('+x.emb+')':'')).join('\n')||'- nada, já tenho tudo'}\n\nConferir se tenho o bastante:\n${itens.filter(x=>x.tem).map(x=>'- '+x.n+': '+x.txt).join('\n')||'- nada'}`;
  copiar(t).then(ok=>$('f-msg').textContent=ok?'Lista copiada. É só colar no WhatsApp.':'Não consegui copiar aqui. Selecione a lista acima e copie.')}
 else if(s.limpa!=null){desfaz=mudar(Object.assign({},...meus().map(i=>troca(i.id))));desenhar()}
 else if(s.desf!=null){const v=desfaz;desfaz=null;mudar(v)}
 else if(s.tema){ui.tema=ui.tema==s.tema?null:s.tema;const L=$('lista'),y=L.scrollTop;lista();L.scrollTop=y;foco(`[data-tema="${s.tema}"]`);desliza(1)}
 else if(s.tipo&&vista()=='bar'){ui.cat=s.tipo;desfaz=null;painel();$('itens').scrollTop=0;foco('#cats button')}
 else if(s.tirf){ui[s.tirf]='';contas();lista();$('lista').scrollTop=0}
 else if(s.cat){const de=aba('cats');ui.cat=s.cat;desfaz=null;ui.busca=$('busca').value='';painel();$('itens').scrollTop=0;foco(`[data-cat="${s.cat}"]`);corre(de,$('cats').querySelector('[aria-pressed=true]'))}
 else if(s.ir=='criar')editar(null)
 else if(s.ir)entra(b,()=>location.hash=s.ir);
 else if(s.modo){const m=[...$('modos').children],a=m.findIndex(x=>x.dataset.modo==ui.modo),n=m.findIndex(x=>x.dataset.modo==s.modo),de=aba('modos');ui.modo=s.modo;ui.compra=null;lista();$('lista').scrollTop=0;foco(`[data-modo="${s.modo}"]`);if(a!=n){const x=$('modos').querySelector(`[data-modo="${s.modo}"]`);x.scrollIntoView({block:'nearest',inline:'nearest'});desliza(n>a?1:-1);corre(de,x)}}
 else if(s.compra){ui.compra=ui.compra==s.compra?null:s.compra;lista();$('lista').scrollTop=0;foco(`[data-compra="${s.compra}"]`)}
 else if(b.id=='abreia')$('dia').showModal();
 else if(b.id=='sorteio')surpresa(todasR().filter(r=>!falta(r).length&&okAlc(r)));
 else if(b.id=='avarios'){ui.ag.multi=!ui.ag.multi;ui.ag.vs=[];beber()}
 else if(b.id=='anada'&&ui.ag.vs?.length)responde(s.p,ui.ag.vs[0],ui.ag.vs.slice(1));
 else if(s.esc&&ui.ag.multi&&!ui.ag.abre&&!/^gelo/.test(tipoDe(s.esc))){const v=ui.ag.vs;ui.ag.vs=v.includes(s.esc)?v.filter(i=>i!=s.esc):[...v,s.esc].slice(0,8);if(ui.buscag)limpaBusca();beber();foco(`#cartas [data-esc="${s.esc}"]`)}
 else if(s.esc=='gelo_sab')entra(b,()=>location.hash=hashAgora(ui.ag.r.length)+'-sabor');
 else if(s.esc)entra(b,()=>responde($('anada').dataset.p=='sabor'?'gelo':$('anada').dataset.p,s.esc));
 else if(b.id=='anada')s.p=='sabor'?responde('gelo','gelo_sab'):responde(s.p,s.p=='base'?'zero':s.p=='gelo'?'semgelo':null);
 else if(s.avolta!=null)location.hash=ui.ag.abre?hashAgora(ui.ag.r.length):ui.ag.r.length?hashAgora(ui.ag.r.length-1):'inicio';
 else if(s.ag)location.hash=hashAgora(+s.ag);
 else if(s.tudo!=null){ui.ag.tudo=true;beber()}
 else if(s.r)entra(b,()=>abrir(acha(s.r)))});
// ---------- levar os dados para outro aparelho, e instalar o app ----------
const copiar=async t=>{try{await navigator.clipboard.writeText(t);return true}catch{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';(document.querySelector('dialog[open]')||document.body).append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok}};
const passa=(b,T)=>new Response(new Blob([b]).stream().pipeThrough(new T('gzip'))).arrayBuffer();
const paraCod=async o=>{const b=new Uint8Array(await passa(JSON.stringify(o),CompressionStream));let s='';for(const x of b)s+=String.fromCharCode(x);return'BAR1.'+btoa(s)};
// o código vem de fora: só entra registro conhecido, e nenhum texto leva marcação de página
const limpo=(v,n=0)=>typeof v=='string'?v.replace(/[<>`]/g,'').slice(0,400):typeof v=='number'||typeof v=='boolean'||v===null?v:n>6?null:Array.isArray(v)?v.slice(0,60).map(x=>limpo(x,n+1)):typeof v=='object'?Object.fromEntries(Object.entries(v).slice(0,40).map(([k,x])=>[limpo(k),limpo(x,n+1)])):null;
const COR=/^#[0-9a-f]{6}$/i,receitaOk=r=>r&&/^[\w-]+$/.test(r.id)&&typeof r.n=='string'&&r.g in COPO&&Array.isArray(r.c)&&r.c.every(c=>COR.test(c))&&Array.isArray(r.s)&&r.s.every(x=>typeof x=='string')&&Array.isArray(r.it)&&r.it.every(t=>t&&typeof t.q=='number'&&/^[\p{L} ]{1,24}$/u.test(t.u)&&Array.isArray(t.a)&&t.a.every(a=>/^[\w-]+$/.test(a)));
const deCod=async t=>{const b=/#b=([\w.-]+)/.exec(String(t));if(b)return deCurto(b[1]);const m=/(?:BAR1\.|levar=)([\w+/=\r\n-]+)/.exec(String(t));if(!m)return null;let o;try{o=JSON.parse(new TextDecoder().decode(await passa(Uint8Array.from(atob(m[1].replace(/\s/g,'').replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),DecompressionStream)))}catch{return null}
 const s={};for(const[k,v]of Object.entries(o||{}).slice(0,3000)){if(!v||typeof v!='object'||!/^([irfq]-[\w-]+|p-festa|p-copos)$/.test(k))continue;if(k[0]=='q'){if(FOTO.test(v.d)&&v.d.length<9e4)s[k]={k:'q',d:v.d}}else{const x=limpo(v);if(k.startsWith('r-')&&(!receitaOk(x.r)||k!='r-'+x.r.id))continue;s[k]=x}}return s};
// ---------- avisos: idade na primeira vez e a tela de avisos ----------
let maior=false;try{maior=localStorage.getItem('bar-18')=='1'}catch{}
const idade=nao=>{const d=$('didade');$('did-nao').hidden=$('did-sim').hidden=nao;$('did-volta').hidden=!nao;$('did-t').textContent=nao?'Volte quando fizer 18 anos':'Você tem 18 anos ou mais?';$('did-p').textContent=nao?'Este app é só para maiores de 18 anos.':'Aqui tem receita com bebida alcoólica, proibida para menores.';if(!d.open)d.showModal()};
$('did-sim').addEventListener('click',()=>{maior=true;try{localStorage.setItem('bar-18','1')}catch{}$('didade').close();entrada.vai()});$('did-nao').addEventListener('click',()=>idade(true));$('did-volta').addEventListener('click',()=>idade(false));
$('didade').addEventListener('cancel',e=>e.preventDefault());$('didade').addEventListener('close',()=>{if(!maior)idade(false)});if(!maior)idade(false);
$('abreavisos').addEventListener('click',()=>{$('v-dados').textContent=(noClaude?'O que você marca e cria fica salvo na sua conta do Claude.':'O que você marca e cria fica salvo só neste aparelho.')+' Não tem cadastro, propaganda nem rastreio.'+(noClaude?'':' O site fica no GitHub, que pode registrar os acessos, como toda hospedagem.');$('davisos').showModal();$('davisos').scrollTop=0});
// número do APK mais novo. Quem abre o site por um app mais antigo vê o aviso com o link
// VERSAO é a do site. O app tem a dele: APK_ATUAL 2 = app 1.1 (monta.sh confere com o manifesto)
const VERSAO='1.4',VDATA='29/12/2026',APK_ATUAL=2;
const meuApk=+(/OQueTemNoBar\/(\d+)/.exec(navigator.userAgent)||[])[1]||0;
$('versao').textContent='v'+VERSAO;$('versao2').textContent=`Versão ${VERSAO} do site, de ${VDATA}`+(meuApk?`. App 1.${meuApk-1}`:'');
if(meuApk&&meuApk<APK_ATUAL)$('novoapk').hidden=false;
const noClaude=!!window.claude,noApp=/OQueTemNoBar/.test(navigator.userAgent),noAndroid=/Android/.test(navigator.userAgent),noIphone=/iPhone|iPad/.test(navigator.userAgent),jaInstalado=noApp||matchMedia('(display-mode:standalone)').matches;let pedeInstalar=null;
const SITE='https://darkgamer110.github.io/o-que-tem-no-bar/';
// link curto: cada item ou favorita do site vira 3 letras, tiradas do próprio nome; o resto (receitas suas, itens seus) vai compactado no fim
const B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';let TRES=null;
const tres=()=>{if(TRES)return TRES;const faz=l=>{const de=new Map,p=new Map;for(const id of l){let h=2166136261;for(let i=0;i<id.length;i++)h=Math.imul(h^id.charCodeAt(i),16777619)>>>0;h^=h>>>18;const c=B64[h&63]+B64[h>>6&63]+B64[h>>12&63];de.has(c)?de.set(c,null):de.set(c,id);p.set(id,c)}return{de,p}};return TRES={i:faz(Object.keys(I)),f:faz(R.map(r=>r.id))}};
const linkDe=async o=>{const T=tres(),m=[],f=[],r={};for(const k in o){if(k=='p-festa')continue;const v=o[k],so=!Object.keys(v).some(x=>!/^[kt]$/.test(x)),t=k[0]=='i'?T.i:T.f,id=k.slice(2),c=t.p.get(id);if(so&&/^[if]-/.test(k)&&c&&t.de.get(c)==id)(k[0]=='i'?m:f).push(c);else r[k]=v}
 const z=Object.keys(r).length?(await paraCod(r)).slice(5).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''):'';return SITE+'#b='+[m.join(''),f.join(''),z].join('.').replace(/\.+$/,'')};
const deCurto=async x=>{const T=tres(),[m='',f='',z='']=x.split('.'),le=(s,t,p,k)=>(s.match(/.{3}/g)||[]).map(c=>t.de.get(c)).filter(Boolean).map((id,n)=>[p+id,k=='i'?{k,t:Date.now()+n}:{k}]);return{...(z?await deCod('levar='+z):{}),...Object.fromEntries([...le(m,T.i,'i-','i'),...le(f,T.f,'f-','f')])}};
const conta_=s=>{const n=l=>Object.keys(s).filter(k=>k.startsWith(l)).length,p=(q,a,b)=>q?q+' '+(q>1?b:a):'';return lj([p(n('i-'),'item','itens'),p(n('r-'),'receita sua','receitas suas'),p(n('f-'),'favorita','favoritas')].filter(Boolean))||'suas escolhas'};
let meuLink='',chega=null;
async function abreDados(){const d=$('ddados'),tem_=Object.keys(D).length;$('d-msg').textContent='';$('d-cod').value='';$('d-manda').hidden=!tem_;$('d-vazio').hidden=!!tem_;$('d-qr').innerHTML='';d.showModal();d.scrollTop=0;if(!tem_)return;
 const semF=Object.fromEntries(Object.entries(D).filter(([k])=>!k.startsWith('q-')));meuLink=await linkDe(semF);const q=qr(meuLink);$('d-qr').innerHTML=q||'';$('d-qrt').textContent=q?'Aponte a câmera do outro aparelho para este desenho.':'Você tem bastante coisa salva, então use o link.';$('d-onde').textContent=`Vai levar ${conta_(semF)}.${Object.keys(D).length>Object.keys(semF).length?' As fotos ficam só aqui.':''}`}
$('abremais').addEventListener('click',()=>{const m=$('ma-luz');if(!m.firstChild)m.innerHTML='<i></i><i></i><i></i>'+[['mart',['#e8607a','#f6a8b8'],'limao'],['high',['#a8d870','#d8f0b8'],'gelo','hortela'],['wine',['#8fd0ea','#d8f0fa'],'gelo','limao']].map(x=>`<span>${desenhoLivre(...x)}</span>`).join('');$('dmais').showModal()});$('v-porta').addEventListener('click',()=>{$('dmais').close();entrada.vai()});for(const i of['abredados','abreinst','abreavisos'])$(i).addEventListener('click',()=>$('dmais').close());
$('abredados').addEventListener('click',abreDados);
$('d-zap').addEventListener('click',async()=>{const t='Meu bar: '+meuLink;if(navigator.share)try{await navigator.share({title:'O que tem no bar',url:meuLink});return}catch(x){if(x.name=='AbortError')return}open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener')});
$('d-copia').addEventListener('click',async()=>{const ok=await copiar(meuLink);if(!ok){$('d-cod').value=meuLink;$('d-cod').select()}$('d-msg').textContent=ok?'Link copiado. Abra no outro aparelho.':'Copie o link que apareceu no campo de baixo.'});
// quem recebe vê o que está chegando e confirma
const pergunta=s=>{chega=s;$('tz-p').textContent=`Chegaram ${conta_(s)}.${Object.keys(D).length?' O que já está neste aparelho continua.':''}`;$('dtraz').showModal()};
$('tz-sim').addEventListener('click',()=>{$('dtraz').close();$('ddados').close();if(chega)mudar(chega);chega=null;location.hash='inicio'});
$('ddados').querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const s=await deCod($('d-cod').value);if(!s||!Object.keys(s).length){$('d-msg').textContent='Esse link não está completo. Copie de novo no outro aparelho.';return}pergunta(s)});
async function recebe(h){history.replaceState(null,'',location.pathname+location.search);const s=await deCod('#'+h);if(s&&Object.keys(s).length)pergunta(s)}
// instalar
$('abreinst').hidden=noClaude||jaInstalado;$('abreinst').addEventListener('click',()=>{$('d-apk').hidden=!noAndroid;$('d-inst').hidden=noAndroid||!pedeInstalar;$('d-como').textContent=noAndroid?'Abra o arquivo baixado e permita a instalação quando o celular perguntar. Depois disso o app se atualiza sozinho.':noIphone?'No iPhone: abra no Safari, toque em Compartilhar e em Adicionar à Tela de Início.':'No celular Android, abra este mesmo endereço para baixar o app.';$('dinst').showModal()});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();pedeInstalar=e});$('d-inst').addEventListener('click',()=>{pedeInstalar?.prompt();pedeInstalar=null;$('d-inst').hidden=true});
// letra maior
const letra=g=>{document.documentElement.dataset.letra=g?'g':'';$('letra').setAttribute('aria-pressed',g);$('letra').textContent=g?'Letra normal':'Letra maior'};let grande=false;try{grande=localStorage.getItem('bar-letra')=='1'}catch{}letra(grande);
$('letra').addEventListener('click',()=>{grande=!grande;try{localStorage.setItem('bar-letra',grande?'1':'')}catch{}letra(grande)});
if(!noClaude&&navigator.serviceWorker&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});

for(const d of document.querySelectorAll('dialog:not(#didade)'))d.addEventListener('click',e=>{if(e.target==d||e.target.closest('[data-fecha]'))d.close()});
let espera;const digita=(id,k,f)=>$(id).addEventListener('input',e=>{ui[k]=e.target.value;clearTimeout(espera);espera=setTimeout(f,90)});
digita('busca','busca',painel);digita('buscar','buscar',lista);digita('buscaf','buscaf',()=>{ui.fate=42;ui.flado='drinks';compras()});digita('buscag','buscag',beber);
$('buscag').addEventListener('keydown',e=>{if(e.key!='Enter')return;clearTimeout(espera);ui.buscag=e.target.value;beber();if(ui.buscag.trim())$('cartas').querySelector('[data-esc]')?.click()});
digita('pedido','pedido',()=>{});
$('busca').addEventListener('keydown',e=>{if(e.key=='Enter'){ui.busca=e.target.value;const i=achaIt(ui.busca);if(i&&!(i.id in BASE)){if(!marcado(i.id))alterna(i.id)}else if(ui.busca.trim())item(null,ui.busca.trim())}});

// ---------- inventar com o Claude ----------
let sample=null;
$('dia').querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const m=meus(),msg=$('iamsg'),bt=$('criaia');
 if(!m.length){msg.textContent='Marque pelo menos um item primeiro.';return}
 bt.disabled=true;msg.textContent='Inventando...';
 try{const j=await sample.json(`Crie UMA receita de bebida em português do Brasil usando só itens desta lista (não precisa usar todos): ${JSON.stringify(m.map(i=>i.tipo?`${i.n} (${I[i.tipo].n})`:i.n))}. Gelo, água, açúcar e sal estão liberados.
Pedido da pessoa: ${JSON.stringify(ui.pedido||'algo gostoso')}.
Regras: a bebida tem que ser saborosa e segura; no máximo 60 ml de destilado por porção; nada de item que não seja alimento; não misture energético com álcool, a não ser que o pedido fale disso; não repita um clássico conhecido.
Responda só JSON: {"nome":string,"copo":${Object.keys(COPO).map(k=>JSON.stringify(k)).join('|')},"cores":[hex de baixo, hex de cima],"alcool":boolean,"itens":[{"nome":string,"quantidade":number,"unidade":"ml"|"un"|"colher de chá"|"colher de sopa"|"folha"|"fatia"|"copo"|"pitada"|"cubo"|"bola","enfeite":boolean}],"passos":[2 a 5 frases curtas],"dica":string}`,{cache:false});
  const hex=(j.cores||[]).filter(c=>/^#[0-9a-f]{6}$/i.test(c)),ach=n=>{const i=achaIt(String(n).replace(/ \(.*/,''));return i&&(i.tipo||i.id)};
  const r={ia:true,id:'ia-'+Date.now(),n:String(j.nome).slice(0,60),g:COPO[j.copo]?j.copo:'high',c:hex.length?hex:['#ff8a5c','#ffd0a8'],alc:!!j.alcool,it:j.itens.map(t=>({n:String(t.nome).replace(/ \(.*/,''),a:[ach(t.nome)||'x'],q:+t.quantidade||1,u:String(t.unidade||'un'),op:!!t.enfeite,en:!!t.enfeite})),s:j.passos.map(String),d:String(j.dica||'')};
  msg.textContent='';$('dia').close();abrir(r)}
 catch(x){if(x?.code=='not_granted')$('abreia').hidden=true;msg.textContent=x?.code=='rate_limited'?'Muitos pedidos agora. Espere um pouco e tente de novo.':'Não consegui inventar desta vez. Tente de novo.'}
 bt.disabled=false});

// ---------- rotas e início ----------
const TELAS={inicio(){arteMenu('inicio')},receitas:lista,bar:painel,agora:beber,compras,prato(){if(aberta){aberta=acha(aberta.id)||aberta;ficha()}},criar(){}};
function desenhar(){contas();TELAS[vista()]()}
const ROLA={receitas:'lista',bar:'itens'};
function rota(){const v=location.hash.slice(1),de=vista();para();if(!v.startsWith('r-'))pia={};if(/^(b|levar)=/.test(v)){recebe(v);tela.dataset.v='inicio';return desenhar()}
 if(v.startsWith('r-')){const id=v.slice(2),r=acha(id)||(aberta?.id==id?aberta:null);if(r){if(!['prato','criar'].includes(de)){volta=de=='bar'?'bebidas':de=='agora'?hashAgora(ui.ag.r.length-1):de;if(ROLA[de])rolagem[de]=$(ROLA[de]).scrollTop}$('dvolta').textContent={receitas:'← Receitas',inicio:'← Menu'}[volta]||'← Voltar';tela.dataset.v='prato';mostra(r);return}}
 const n=/^agora(?:-(\d+))?(-sabor)?$/.exec(v),cr=/^criar(?:-([234]))?$/.exec(v);
 // voltar para a criação depois de salvar mostraria um formulário vazio
 if(cr&&!ui.cr&&salvou){location.replace('#receitas');return}
 const alvo=n?'agora':cr?'criar':{receitas:'receitas',bebidas:'bar',complementos:'bar',compras:'compras'}[v]||'inicio';
 if(v=='complementos')ui.cat='Complementos';if(n){ui.ag.r.length=Math.min(ui.ag.r.length,+n[1]||0);ui.ag.vs=[];ui.ag.tudo=false;ui.ag.abre=!!n[2]&&ui.ag.r.length>0;limpaBusca()}
 tela.dataset.v=alvo;if(cr)criar(+cr[1]||1);desenhar();if(ROLA[alvo]){const el=$(ROLA[alvo]),y=de=='prato'?rolagem[alvo]||0:0;if(y)el.ate?.(y);el.scrollTop=y}if(n&&de=='agora')$('aq').focus({preventScroll:true})}
const ar=desenhoLivre;
// o menu mostra primeiro os nomes; os desenhos entram logo depois da primeira pintura
const pinta={inicio(){$('a-r').innerHTML=ar('mart',['#e8607a','#f6a8b8'],'limao')+ar('high',['#a8d870','#d8f0b8'],'gelo','hortela','gas')+ar('rocks',['#d8303a','#f08070'],'gelo','laranja')+ar('wine',['#8fd0ea','#d8f0fa'],'gelo','limao')+ar('flute',['#f2d060','#fbeeb8'],'espumante')+ar('mug',['#f0b030','#fbdc90'],'cerveja')+ar('coupe',['#b080d8','#e0c8f0'],'cereja')+ar('furacao',['#ffb030','#ffe08a'],'gelo','abacaxi');
  $('a-m').innerHTML=BAR();$('a-g').innerHTML=artes.whisky()+artes.lata()+monta(arteDe(I.limao))+ar('high',['#f08a30','#ffd090'],'gelo','limao','gas');$('a-c').innerHTML=artes.sacola()+artes.bloco()}};
const arteMenu=v=>{const f=pinta[v];if(f){delete pinta[v];requestAnimationFrame(()=>setTimeout(f))}};
addEventListener('hashchange',rota);
new ResizeObserver(()=>{if(vista()=='prato'&&cabeEm!=$('ficha').clientWidth+'x'+$('ficha').clientHeight)marcaAba()}).observe($('ficha'));document.fonts?.ready.then(()=>vista()=='prato'&&marcaAba());
document.addEventListener('visibilitychange',()=>document.body.classList.toggle('parado',document.hidden));
// ---------- arrastar com o dedo para o lado troca de aba ----------
// tela: [a fileira de abas, o que acompanha o dedo]. Dentro de um tipo, arrastar para a direita volta
const ARR={receitas:['modos',['lista']],bar:['cats',['itens']],compras:['f-cats',['f-lista']],prato:['dabas',['ping','pprep','pdica']],criar:['c-nav',['c-form']],agora:[null,['cartas']]};
function vizinha(v,d){const id=ARR[v][0];if(v=='compras'&&ui.flado=='lista'&&estreita.matches)return d<0?$('f-vai'):null;if(!id)return d<0&&(ui.ag.r.length||ui.ag.abre)?document.querySelector('[data-avolta]'):null;
 const n=$(id);if(n.className=='dentro')return d<0?n.querySelector('.volta'):null;const l=[...n.querySelectorAll('button')].filter(b=>b.offsetParent),i=l.findIndex(b=>b.getAttribute('aria-pressed')=='true'),b=i<0?null:l[i+d];return b&&!b.disabled?b:null}
{let g=null;const move=(x,o,t)=>g.el.forEach(e=>{e.style.transition=t?'transform .2s ease-out,opacity .2s':'';e.style.transform=x?`translateX(${x}px)`:'';e.style.opacity=o==1?'':o}),
 rolaLado=(e,ate)=>{for(;e&&e!=ate;e=e.parentElement)if(e.scrollWidth>e.clientWidth+4&&/auto|scroll/.test(getComputedStyle(e).overflowX))return true;return false};
 tela.addEventListener('touchstart',e=>{if(g){move(0,1);g=null}const t=e.touches[0],v=vista(),a=ARR[v];if(e.touches.length>1||!a||t.clientX<24||t.clientX>innerWidth-24||e.target.closest('input,select,textarea,.passo')||rolaLado(e.target,tela))return;g={v,x:t.clientX,y:t.clientY,t:e.timeStamp,dx:0,el:(v=='compras'&&ui.flado=='lista'?['f-dir']:a[1]).map($),ok:0}},{passive:true});
 tela.addEventListener('touchmove',e=>{if(!g)return;const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;if(!g.ok){if(Math.hypot(dx,dy)<10)return;if(Math.abs(dx)<Math.abs(dy)*1.3){g=null;return}g.ok=1}
  g.dx=dx;const tem=vizinha(g.v,dx<0?1:-1);g.b=tem;const x=tem?dx:dx*.18;if(!calmo.matches)move(x,tem?Math.max(.25,1-Math.abs(dx)/innerWidth*.9):1)},{passive:true});
 const solta=e=>{if(!g)return;const{ok,dx,b,t,v}=g,vai=ok&&b&&e.type=='touchend'&&(Math.abs(dx)>Math.min(110,innerWidth*.24)||Math.abs(dx)>30&&Math.abs(dx)/(e.timeStamp-t)>.35);if(!vai){if(ok)move(0,1,true);g=null;return}
  const els=g.el;move(0,1);g=null;b.click();const n=ARR[v][0]&&$(ARR[v][0]).querySelector('[aria-pressed=true]');n?.scrollIntoView({block:'nearest',inline:'center',behavior:calmo.matches?'auto':'smooth'});
  // em Receitas a própria lista já entra deslizando; nas outras, a parte inteira entra do lado certo
  if(v!='receitas'&&!calmo.matches)for(const e of els)e.animate([{opacity:.2,transform:`translateX(${dx<0?70:-70}px)`},{opacity:1,transform:'none'}],{duration:240,easing:'cubic-bezier(.2,.8,.3,1)'})};
 for(const n of['touchend','touchcancel'])tela.addEventListener(n,solta,{passive:true})}
// parado por 9 segundos, os desenhos descansam (poupa bateria e placa de vídeo); qualquer toque acorda. Na receita não: a pessoa está seguindo os passos
let sono;const acorda=()=>{clearTimeout(sono);tela.classList.remove('descansa');sono=setTimeout(()=>tela.classList.contains('oculta')||document.querySelector('#entrada')?acorda():tela.classList.add('descansa'),9000)};
for(const e of['pointerdown','pointermove','keydown','scroll','hashchange'])addEventListener(e,acorda,{passive:true,capture:true});acorda();
const hot=window.claude?.hot;hot?.snapshot?.(()=>ui);
const inicio=d=>{Object.assign(ui,d||{});if(!Array.isArray(ui.ag?.r)||!Array.isArray(ui.ag.l))ui.ag={r:[],l:[],k:0};for(const i of['busca','buscar','buscaf','buscag','pedido'])$(i).value=ui[i]||''};
inicio(hot?.data?.cat?hot.data:null);rota();if(maior&&!hot?.data)entrada.vai();hot?.ready?.(d=>{if(d?.cat){inicio(d);rota()}});
(async()=>{const c=window.claude;if(!c?.use)return;
 c.use('sample').then(s=>{sample=s;$('abreia').hidden=!s}).catch(()=>{});
 try{const[db,user]=await Promise.all([c.use('db'),c.use('user')]);const id=db&&user&&await user.id();if(!id)return;
  const cl=db.collection('data/users/'+id);
  cl.onSnapshot(s=>{if(s.metadata?.fromCache)return;if(!gravando){base={};s.docs.forEach(d=>base[d.id]=d.data());guarda()}
   if(JSON.stringify(docs())!=JSON.stringify(D)){ler();if(vista()=='criar')contas();else desenhar()}if(!col){col=cl;enviar()}},()=>{})}catch{}})();
