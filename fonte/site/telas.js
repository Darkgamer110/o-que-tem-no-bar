// Telas: desenha cada parte e responde aos toques
const tela=$('tela'),vista=()=>tela.dataset.v;
let maisLista=null,aberta=null,porc=1,toca=null,volta='receitas',rolagem={},etp=null,desfaz=null,passoAt=-1;
const FOTO=/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
const foto=id=>{const q=D['q-'+id]?.d;return typeof q=='string'&&FOTO.test(q)?q:null};
const arteVer=i=>{const f=foto(i.id);return f?`<img src="${f}" alt="">`:monta(arteDe(i))};
const slot=id=>`<i class="ar" data-a="${esc(id)}"></i>`,mini=id=>`<i class="mini" data-m="${esc(id)}"></i>`;
// desenho só é montado quando chega perto da tela
const vis=new IntersectionObserver(es=>{let mapa;for(const e of es)if(e.isIntersecting){const x=e.target;vis.unobserve(x);if(x.firstChild)continue;
  if(x.dataset.a){const i=inf(x.dataset.a);if(i)x.innerHTML=arteVer(i)}else{mapa??=new Map(todasR().map(r=>[r.id,r]));const r=mapa.get(x.dataset.m);if(r)x.innerHTML=drink(r)}}},{rootMargin:'250px'});
const vigia=el=>el.querySelectorAll('.ar:empty,.mini:empty').forEach(e=>vis.observe(e));
const CAM='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 8h4l2-3h6l2 3h4v11H3Z"/><circle cx="12" cy="13" r="3.600"/></svg>';
const ic=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${d}</svg>`;
const ICU={coqueteleira:ic('<path d="M10 2h4v3h-4ZM8.500 5h7l1.500 5H7ZM6.500 10h11L16 22H8Z"/><path d="M13.500 13 13 19"/>'),liquidificador:ic('<path d="M6 3h11l-1.500 11h-8ZM17 5h3v5h-3.500M7.500 14h8l1.500 8H6Z"/><path d="M10 6.500v4M11.500 18.500h.1"/>'),panela:ic('<path d="M4 9h13v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3ZM17 11h5M8 6q-1.500-1.500 0-3M12.500 6q-1.500-1.500 0-3"/>'),outro:ic('<path d="M8 2h5v7q-2.500 2-5 0ZM10.500 10v12M16 2v20M16 2q4 4 0 8"/>')};
const ENF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9.500"/><circle cx="12" cy="12" r="7"/><path d="M12 5v14M5 12h14M7 7l10 10M17 7 7 17"/></svg>';

// ---------- números do menu e da barra ----------
const okAlc=r=>!ui.alc||(ui.alc=='com')==!!comAlc(r);
function contas(){const np=todasR().filter(r=>!falta(r).length&&!r.ia&&okAlc(r)).length,nb=meus('b').length,nc=meus('c').length,t=np?np+(np>1?' receitas prontas':' receita pronta'):'Nenhuma receita pronta ainda';
 $('n-r').textContent=$('conta').textContent=t;$('n-m').textContent=nb+nc?`${nb} ${nb==1?'bebida':'bebidas'} e ${nc} ${nc==1?'complemento':'complementos'}`:'Marque o que você tem';
 $('n-f').textContent='O que beber agora e quanto comprar';$('aba-b').textContent=`Bebidas (${nb})`;$('aba-c').textContent=`Complementos (${nc})`}

// ---------- meu bar ----------
const linha=i=>`<div class="li${i.meu?' meu':''}"><button data-i="${esc(i.id)}" aria-pressed="${marcado(i.id)}">${slot(i.id)}<span>${esc(i.nt||i.n)}</span></button><button class="ed" data-ed="${esc(i.id)}" aria-label="Foto e detalhes de ${esc(i.n)}" title="Foto e detalhes">${CAM}</button></div>`;
const proprios=p=>Object.values(X).filter(i=>i.p==p);
function grupo(p,cat){let h='',solto='';for(const id of CATS[p][cat].filter(i=>!I[i].tipo)){const ms=[...proprios(p).filter(i=>i.tipo==id),...CATS[p][cat].filter(i=>I[i].tipo==id).map(i=>I[i])];
 if(ms.length)h+=`<h2>${I[id].n}</h2>${ms.map(linha).join('')}${linha(I[id])}`;else solto+=linha(I[id])}
 return h+(solto?`<h2>${h?'Outros':cat}</h2>`+solto:'')}
function painel(){const p=ui.lado,m=meus(p),b=norm(ui.busca),cs=CATS[p],meu=proprios(p),ch=$('cats'),el=$('itens');let cat=ui['cat'+p];if(cat=='Meus'&&!meu.length)cat=ui['cat'+p]=Object.keys(cs)[0];
 for(const x of'bc')$('aba-'+x).toggleAttribute('aria-current',x==p);
 const sx=ch.scrollLeft,sy=ch.scrollTop;ch.innerHTML=[['Tenho',`Tenho (${m.length})`],...(meu.length?[['Meus','Adicionados por mim']]:[]),...Object.keys(cs).map(c=>[c,c])].map(([c,n])=>`<button data-cat="${c}" aria-pressed="${!b&&c==cat}">${n}</button>`).join('');ch.scrollLeft=sx;ch.scrollTop=sy;
 let h;if(b){const bate=i=>norm(i.n).includes(b)||i.tipo&&norm(I[i.tipo].n).includes(b)||norm(i.c||'').includes(b),tudo=[...Object.values(X),...Object.values(I)].filter(bate),aqui=tudo.filter(i=>i.p==p),la=tudo.filter(i=>i.p!=p);
  h=(tudo.some(i=>norm(i.n)==b)?'':`<p><button class="pill main" data-novo>+ Adicionar “${esc(ui.busca.trim())}”</button></p>`)+aqui.map(linha).join('')+(la.length?`<h2>Em ${p=='b'?'complementos':'bebidas'}</h2>${la.map(linha).join('')}`:'')}
 else if(cat=='Tenho')h=(desfaz?'<p><button class="pill" data-desf>Desfazer</button></p>':'')+(m.length?m.map(linha).join('')+'<p><button class="pill" data-limpa>Desmarcar tudo</button></p>':'<p>Nada marcado ainda. Escolha uma categoria e toque no que você tem.</p>');
 else if(cat=='Meus')h=meu.map(linha).join('')+'<p class="note">Toque no ícone da câmera para mudar o nome, pôr uma foto ou apagar.</p>';
 else h=grupo(p,cat)+(cat=='Gelos'?'<p class="note">Gelo comum, água, açúcar e sal já contam como itens que você tem.</p>':'');
 // se só mudou o que está marcado, não redesenha: a animação continua e a linha só inverte
 const sig=p+cat+h.replace(/aria-pressed="\w+"/g,'');if(el.sig==sig)el.querySelectorAll('[data-i]').forEach(e=>e.setAttribute('aria-pressed',marcado(e.dataset.i)));else{el.sig=sig;el.innerHTML=h;vigia(el)}}

// ---------- receitas ----------
const KITS={'Whisky e energético':['m-red-label','m-red-bull','gelo_coco','m-coca-cola'],'Churrasco':['m-51','m-smirnoff','m-heineken','limao','morango','m-guarana-antarctica','condensado'],'Sem álcool':['limao','hortela','gas','morango','abacaxi','leitecoco','leite','banana','mel']};
const kits=()=>`<div class="row">${Object.keys(KITS).map(k=>`<button class="pill" data-kit="${k}">${k}</button>`).join('')}</div>`;
const EST='<i class="fama" role="img" aria-label="Famosa">★</i>',est=r=>FAMA.has(r.id)?EST:'';
const resumo=r=>esc((TB[r.id]?TB[r.id]+'. ':'')+partes(r).map(nomeIt).join(', '))+(comAlc(r)?'':'. Sem álcool');
function lista(){const todas=todasR(),n1=r=>falta(r).length,ok=okAlc,prontas=todas.filter(r=>!n1(r)&&!r.ia||r.ia),umas=todas.filter(r=>n1(r)==1),minhas=criadas();
 const M={prontas:['Dá para fazer',prontas],falta1:['Falta 1 item',umas],favoritas:['Favoritas',todas.filter(fav)],famosas:['★ Famosas',todas.filter(r=>FAMA.has(r.id))],...(minhas.length?{minhas:['Minhas',minhas]}:{}),todas:['Todas',todas]};if(!M[ui.modo])ui.modo='prontas';
 const el=$('modos'),sx=el.scrollLeft;el.innerHTML=Object.keys(M).map(k=>`<button data-modo="${k}" aria-pressed="${k==ui.modo}">${M[k][0]} (${M[k][1].filter(ok).length})</button>`).join('');el.scrollLeft=sx;$('semalc').setAttribute('aria-pressed',ui.alc=='sem');$('comalc').setAttribute('aria-pressed',ui.alc=='com');
 const np=prontas.filter(ok).length;$('titulo').textContent=np?np+(np>1?' receitas para fazer agora':' receita para fazer agora'):'Receitas';$('sorteio').hidden=!np;
 const q=norm(ui.buscar);let l=M[ui.modo][1].filter(ok).filter(r=>!q||textoDe(r).includes(q));
 const n={};umas.filter(ok).forEach(r=>falta(r)[0].a.forEach(i=>n[i]=(n[i]||0)+1));const top=Object.entries(n).sort((a,b)=>b[1]-a[1]).slice(0,8),c=$('compra'),cx=c.scrollLeft;
 c.hidden=ui.modo!='falta1'||!top.length;c.innerHTML=top.map(([i,k])=>`<button data-compra="${esc(i)}" aria-pressed="${ui.compra==i}">Com ${esc(min(inf(i)?.n||''))}: +${k}</button>`).join('');c.scrollLeft=cx;
 if(ui.compra&&ui.modo=='falta1')l=l.filter(r=>falta(r)[0].a.includes(ui.compra));
 const tenho=new Map(l.map(r=>[r,r.it.filter(t=>!t.a?.some(i=>i in BASE)&&t.a?.some(tem)).length]));
 const fm=r=>-(FO.get(r.id)??999),vazioBar=!meus().length;if(/todas|famosas/.test(ui.modo))l=[...l].sort((a,b)=>(vazioBar?0:n1(a)-n1(b))||fm(b)-fm(a));if(ui.modo=='prontas')l.sort((a,b)=>tenho.get(b)-tenho.get(a)||fm(b)-fm(a));if(ui.modo=='falta1')l.sort((a,b)=>fm(b)-fm(a));
 if(q){const no=r=>{const n=norm(r.n+' '+(TB[r.id]||''));return n.startsWith(q)?0:n.includes(q)?1:2};l=l.map(r=>[r,no(r)]).sort((a,b)=>a[1]-b[1]).map(x=>x[0])}
 if(ui.modo=='prontas'&&l.length&&l.length<9&&!q)l=[...l,...umas.filter(ok).slice(0,12)];
 const vz=!l.length&&!q&&!meus().length,cartao=r=>{const f=falta(r);return`<button data-r="${esc(r.id)}">${mini(r.id)}<h3>${esc(r.n)}${est(r)}</h3><em class="${f.length?'':'ok'}">${f.length?(f.length==1?'Falta '+esc(nomeMin(f[0])):'Faltam '+f.length+' itens'):'Pronta'}</em><small>${resumo(r)}</small></button>`},
 nada0=l.length?'':`<div class="vazio"><p>${q?'Nenhuma receita com esse nome ou ingrediente nesta aba.':ui.modo=='favoritas'?'Abra uma receita e toque em Favoritar para guardar aqui.':vz?'Marque em Meu bar o que você tem e as receitas aparecem aqui. Para ver como funciona, comece por um exemplo:':'Nenhuma receita fecha só com o que está marcado. Veja a aba Falta 1 item ou marque mais coisas em Meu bar.'}</p>${vz?kits():''}<div class="row"><button class="pill main" data-ir="bebidas">Abrir Meu bar</button></div></div>`;
 const L=$('lista');let nada=nada0;if(vz&&ui.modo=='prontas'){l=todas.filter(r=>FAMA.has(r.id)&&ok(r)).sort((a,b)=>fm(b)-fm(a));nada+='<h2 class="tit">Enquanto isso, as mais famosas</h2>'}
 else if(!l.length&&!q&&ui.modo=='prontas'&&umas.some(ok)){l=umas.filter(ok).sort((a,b)=>fm(b)-fm(a));nada='<h2 class="tit">Nada pronto ainda. Nestas falta só 1 item:</h2>'}
 const sig=nada+ui.modo+l.map(r=>r.id+falta(r).length+(r.minha?JSON.stringify(r):'')).join()+Object.keys(HA);if(L.sig==sig)return;L.sig=sig;
 // monta 36 por vez, conforme a pessoa rola
 let feitas=0;const poe=()=>{const t=document.createElement('template');t.innerHTML=l.slice(feitas,feitas+=36).map(cartao).join('');fimLista.before(t.content);vigia(L);if(feitas>=l.length)maisLista.disconnect()};
 maisLista?.disconnect();L.innerHTML=nada+'<p class="pef note">Bebidas com álcool são só para maiores de 18 anos. Se beber, não dirija. A conta de álcool é aproximada: 1 dose = 14 g de álcool puro.</p>';
 const fimLista=L.lastChild;maisLista=new IntersectionObserver(e=>{if(!e.some(x=>x.isIntersecting))return;poe();if(feitas<l.length){maisLista.unobserve(fimLista);maisLista.observe(fimLista)}},{root:L,rootMargin:'900px'});L.ate=y=>{while(feitas<l.length&&L.scrollHeight<y+L.clientHeight)poe()};if(l.length){poe();if(feitas<l.length)maisLista.observe(fimLista)}}

// ---------- festa ----------
const SUG='caipirinha gin-tonica mojito cuba-libre vodka-com-energetico aperol-spritz moscow-mule limonada-suica pink-lemonade'.split(' ');
function compras(){const{F,l,pc,itens}=somar(),q=norm(ui.buscaf||'');$('f-n').textContent=F.n;$('f-por').textContent=F.por;
 const livre=r=>r&&!F.ids.includes(r.id);let cand=todasR().filter(r=>livre(r)&&(q?norm(r.n).includes(q):fav(r)||!falta(r).length)).slice(0,q?20:12);const sug=!q&&cand.length<3;if(sug)cand=[...new Set([...cand,...SUG.map(acha).filter(livre)])];const lin=r=>`<div class="li"><button data-fr="${esc(r.id)}" aria-pressed="${F.ids.includes(r.id)}">${mini(r.id)}<span>${esc(r.n)}</span></button></div>`;
 $('f-lista').innerHTML=l.map(lin).join('')+(cand.length?`<h3>${q?'Resultado da busca':sug?'Sugestões':'Prontas e favoritas'}</h3>${cand.map(lin).join('')}`:q?'<p class="note">Nenhuma outra receita com esse nome.</p>':l.length?'':'<p class="note">Procure um drink acima, ou marque o que você tem em Meu bar para ver sugestões aqui.</p>');vigia($('f-lista'));
 $('f-copia').hidden=!l.length;const ag=Math.ceil(F.n*F.por*2.5)/10;
 $('f-soma').innerHTML=l.length?`<p class="note">São ${pc*l.length} drinks: ${pc} de cada receita. As quantidades já somam tudo. Enfeites ficam de fora.</p>`+itens.map(x=>`<div><b>${esc(x.txt)}</b><span>${esc(x.n)}</span><em class="${x.tem?'':'x'}">${x.tem?'Você tem':'Comprar'}</em></div>`).join('')+`<div><b>${String(ag).replace('.',',')} ${ag<2?'litro':'litros'}</b><span>Água para beber, um copo por drink</span><em></em></div><p class="note">“Você tem” quer dizer que o item está marcado no seu bar. Confira se a quantidade dá. Se tiver álcool, combine antes quem não vai beber para dirigir.</p>`:'<p class="note">Escolha pelo menos um drink para ver a soma.</p>'}
const desenhoLivre=(g,c,...a)=>drink({g,c:[c],it:[{a}],s:a.includes('leite')?['liquidificador']:[]});
const PERG={base:['Qual bebida você tem?','Quero uma sem álcool'],liq:['O que você tem para completar?','Não tenho nenhum destes'],gelo:['Tem algum destes gelos?','Só gelo comum'],fruta:['Tem alguma destas frutas?','Sem fruta'],mais:['Tem mais alguma destas coisas?','Ver a receita mais próxima']};
const limpaBusca=()=>{ui.buscag=$('buscag').value=''};
const hashAgora=n=>n?'agora-'+n:'agora';
function beber(){const c=caminho(),rs=ui.ag.r,q=norm(ui.buscag||'');if(c.passo=='fim'){rs.length?rs.pop():0;return beber()}
 const[p,nada]=PERG[c.passo];const uma=c.seu.length+c.mais.length==1&&/gelo|fruta/.test(c.passo)&&[...c.seu,...c.mais][0];
 $('aq').textContent=uma?`Tem ${uma.tipo||uma.meu?uma.n:min(uma.n)}?`:c.passo=='liq'&&rs[0].id=='zero'?'O que você tem para começar?':p;$('anada').firstElementChild.textContent=c.pronta?'Só isso, ver a receita':uma&&c.passo=='fruta'?'Não tenho':nada;$('anada').dataset.p=c.passo;
 $('trilha').innerHTML=rs.map((x,k)=>x.id?`<button data-ag="${k}" aria-label="Trocar ${esc(x.id=='zero'?'sem álcool':inf(x.id)?.n||'')}">${x.id=='zero'?`<i class="ar">${desenhoLivre('high','#eeeeee','gelo','limao')}</i>`:slot(x.id)}<span>${esc(x.id=='zero'?'Sem álcool':inf(x.id)?.n||'')}</span></button>`:'').filter(Boolean).join('<i class="soma">+</i>');vigia($('trilha'));
 $('buscag').placeholder=c.passo=='base'?'Procurar bebida ou marca':'Procurar o que você tem';
 const cb=i=>`<button data-esc="${esc(i.id)}">${slot(i.id)}<span>${esc(i.n)}</span></button>`,corta=!ui.ag.tudo&&c.mais.length>14,mais=corta?c.mais.slice(0,12):c.mais;let ac=q&&buscaAgora(c,q);
 const h=q?(ac.l.length?`<div class="cartas">${ac.l.map(cb).join('')}</div>`:`<div class="vazio"><p>${ac.fora?(c.passo=='base'&&(ac.fora.p!='b'||!ac.fora.a)?`Primeiro escolha a bebida. ${esc(ac.fora.n)} entra nas próximas perguntas.`:`${esc(ac.fora.n)} não entra em nenhuma receita com o que você já escolheu.`):`Não achei “${esc(ui.buscag.trim())}”.`}</p>${ac.fora?'':`<div class="row"><button class="pill main" data-novoag>+ Adicionar “${esc(ui.buscag.trim())}”</button></div>`}</div>`):(c.seu.length?`<h2>No seu bar</h2><div class="cartas">${c.seu.map(cb).join('')}</div>${c.mais.length?'<h2>Outras opções</h2>':''}`:'')+(mais.length?`<div class="cartas">${mais.map(cb).join('')}</div>`:'')+(corta?`<p class="ver"><button class="pill" data-tudo>Mostrar mais ${c.mais.length-12}</button></p>`:''),el=$('cartas');el.classList.toggle('poucas',!q&&c.seu.length+c.mais.length<4&&!(c.seu.length&&c.mais.length));
 if(el.sig!=h){const so=ui.ag.tudo;el.sig=h;el.innerHTML=h;if(!so)el.scrollTop=0;vigia(el)}}
// cada toque responde uma pergunta; quando sobra a receita certa, ela abre sozinha
function responde(p,id){const rs=ui.ag.r,g=id&&id!='zero'&&!/base|mais/.test(p)?grupoDe(id):p;if(g!=p)p=rs.some(x=>x.p==g)?'mais':g;rs.push({p,id});ui.ag.tudo=false;limpaBusca();const c=caminho();if(c.passo=='fim'){ui.ag.l=c.l.map(r=>r.id);ui.ag.k=0;abrir(c.l[0],true)}else location.hash=hashAgora(rs.length)}
function outra(){const g=ui.ag;g.k=(g.k+1)%g.l.length;const r=acha(g.l[g.k]);if(!r)return;try{history.replaceState(null,'','#r-'+r.id);mostra(r)}catch{abrir(r,true)}}

// ---------- receita ----------
function abrir(r,guardaPref){if(!r)return;if(!guardaPref){pref={};aqui=new Set}aberta=r;const h='r-'+r.id;if(location.hash.slice(1)==h)mostra(r);else location.hash=h}
function mostra(r){r=aberta=noCopo(r);porc=1;para();etp=preparo(r);$('palco').innerHTML=drink(r)+(etp.bat?vaso(etp.m):'')+'<div class="cai"></div>';$('palco').className='zero';$('palco').style.setProperty('--b',((TA[r.g]||TA.high).p[0][0]+28)/2.62);$('ficha').dataset.aba='ing';ficha();requestAnimationFrame(()=>requestAnimationFrame(()=>cena(-1)))}
function cena(k){passoAt=k;const p=$('palco'),f=k<0||k>=etp.length-1,e=f?null:etp[k],antes=+p.style.getPropertyValue('--n')||0,n=f?1:e.n,ult=k<0?null:etp[k];
 p.style.setProperty('--n',n);p.className=(e?.vaso?'vaso ':'')+(f||e.gelo?'':'semgelo ')+(f?'':'semdec ');void p.offsetWidth;if(n>antes+.02&&!e?.vaso)p.classList.add('enche');
 p.querySelector('.cai').innerHTML=ult?ult.its.filter(t=>!t.a?.every(a=>a in BASE)).slice(0,3).map((t,j)=>{const i=inf(t.a.find(a=>aqui.has(a)))||inf(t.a.find(tem))||inf(t.a.find(a=>inf(a)));if(!i)return'';const m=[...aqui].map(inf).find(x=>x?.tipo==i.id)||(pref[i.id]?HA[i.id]?.find(x=>x.n==pref[i.id]):HA[i.id]?.[0]),v='bqlec'.includes(i.d);return`<i class="${v?'vira':''}" style="left:${v?[33,39,36][j]:[22,52,38][j]}%;--g:${j%2?-118:118}deg;animation-delay:${j*.45}s">${monta(arteDe(m||i))}</i>`}).join(''):'';
 document.querySelectorAll('#passos li').forEach((l,i)=>{l.classList.toggle('on',i==k);l.classList.toggle('ok',k>=0&&i<k)});if(k>=0)document.querySelector('#passos .on')?.scrollIntoView({block:'nearest'});
 $('pinfo').textContent=k<0?'Drink pronto':`Passo ${k+1} de ${etp.length}`}
function para(){clearInterval(toca);toca=null;$('play').textContent='Ver o preparo'}
function tocar(){if(toca)return para();$('ficha').dataset.aba='prep';marcaAba();let k=0;$('palco').className='zero';$('palco').style.setProperty('--n',0);cena(0);toca=setInterval(()=>{if(++k>=etp.length)return para();cena(k)},2900);$('play').textContent='Parar'}
const marcaAba=()=>{const a=$('ficha').dataset.aba;$('dabas').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.aba==a||a=='prep'&&b.dataset.aba=='ing'&&getComputedStyle($('dabas').children[1]).display=='none'));cabe()};
// encolhe a letra aos poucos até tudo caber sem rolar
function cabe(){const f=$('ficha');f.classList.remove('justa');const i=f.querySelector('.info');if(i.scrollHeight>i.clientHeight+1)f.classList.add('justa');
 for(const p of f.querySelectorAll('.pane')){if(!p.clientHeight)continue;const passa=()=>p.scrollHeight>p.clientHeight+1;let z=innerHeight<540?1:1.24;const poe=()=>p.style.setProperty('--z',z);p.classList.remove('n1','n2','n3');poe();
  while(passa()&&z>.84){z=+(z-.04).toFixed(2);poe()}if(p.id=='ping')for(const n of['n1','n2','n3'])if(passa())p.classList.add(n);while(passa()&&z>.74){z=+(z-.04).toFixed(2);poe()}}}
function ficha(){const r=aberta,p=porc,f=faltaA(r),fluxo=volta.startsWith('agora'),N=numeros(r),sb=sabores(r),en=comAlc(r)&&r.it.some(t=>t.a?.includes('energetico')||/energ/i.test(t.n||'')),G=COPO[r.g]?r.g:'high',q=t=>qtd(t,p),F=plano(),eu=!!D['r-'+r.id];
 $('dnome').innerHTML=esc(r.n)+est(r);$('dfrase').textContent=(r.copo?`Medidas para o seu copo de ${r.copo.ml} ml. `:'')+(TB[r.id]?`Também chamado de ${TB[r.id]}. `:'')+(fluxo&&f.length?`Também leva ${lj(f.map(nomeMin))}. `:'')+(sb.length?'Drink '+lj(sb)+'. ':'')+N.M[0]+'.';
 $('dfatos').innerHTML=[['Tempo',N.tm>=60?'1 hora ou mais':N.tm+' min'],['Dificuldade',N.M[2]],['Força',N.forca+(N.ab>=.5?`, ${Math.round(N.ab)}%`:'')],['Rende',N.v>20?`${Math.round(N.v/10)*10} ml`:'1 drink'],['Copo',r.copo?nomeCopo(r.copo):COPO[G]],['Álcool',N.a>.05?num(N.a*10)/10+'':'0']].map(([x,y])=>x=='Álcool'?[x,comAlc(r)?(N.a>.05?N.a.toFixed(1).replace('.',',')+(N.a<1.95?' dose':' doses'):'Não calculado'):'Nenhum']:[x,y]).map(([x,y])=>`<div><dt>${x}</dt><dd>${x=='Copo'?`<button data-copo>${esc(y)}<u>${r.copo?r.copo.ml+' ml':'Trocar'}</u></button>`:esc(y)}</dd></div>`).join('');
 const UT=utensilios(r),itens=r.it.filter(t=>!t.en),enf=r.it.filter(t=>t.en),st=t=>r.ia||t.a.some(i=>tem(i)||aqui.has(i))?'Você tem':t.op?'':fluxo?'Precisa':'Falta';
 $('ping').innerHTML=`<div class="linha"><h2>Ingredientes</h2>${f.length?'<button class="pill deitado" data-tenho>Já tenho o que falta</button>':''}<div class="passo"><button class="pill" data-p="-1" aria-label="Menos drinks">−</button><b>${p} ${p>1?'drinks':'drink'}</b><button class="pill" data-p="1" aria-label="Mais drinks">+</button></div></div>
 <ul class="ing">${UT.length?`<li class="uso">${ICU[UT.find(u=>ICU[u.n])?.n]||ICU.outro}<span><b>Precisa de ${esc(lj(UT.map(u=>u.n)))}</b>${UT.some(u=>u.s)?`<i>${esc(UT.filter(u=>u.s).slice(0,2).map((u,i)=>(i?'sem ':'Sem ')+u.n+', use '+u.s).join('; '))}.</i>`:''}</span></li>`:''}${itens.map(t=>{const s=st(t),c=caseira(t.q*p,t.u),tr=s!='Você tem'&&TROCA[t.a?.[0]];return`<li><b>${esc(q(t))}</b><span>${esc(nomeIt(t))}${t.op?'<i>opcional</i>':''}${c?`<i class="cs">${esc(c)}</i>`:''}${tr?`<i class="tr">Troque por ${esc(tr)}</i>`:''}</span><em class="${s=='Falta'||s=='Precisa'?'x':''}">${s}</em></li>`}).join('')}${enf.length?`<li class="enf">${ENF}<span>Só enfeite: ${esc(lj(enf.map(t=>q(t)+' de '+nomeMin(t))))}</span></li>`:''}</ul>${f.length?`<p class="em-pe" style="margin-top:.5em"><button class="pill" data-tenho>${f.length>1?'Já tenho esses itens':'Já tenho este item'}</button></p>`:''}`;
 $('pprep').innerHTML=`<h2>Modo de preparo</h2><ol id="passos">${etp.map((e,i)=>`<li><button data-passo="${i}"><b>${i+1}</b><span>${esc(e.s)}${e.its.length?`<i>${e.its.map(t=>esc(q(t)+' de '+nomeMin(t))).join(' · ')}</i>`:''}</span></button></li>`).join('')}</ol>${r.f>1.15&&N.a>=2?`<p class="aviso">Neste copo o drink leva ${N.a.toFixed(1).replace('.',',')} doses de álcool, ${num(r.f,1)} vezes a receita original. Beba devagar.</p>`:''}${en?'<p class="aviso">A cafeína do energético disfarça a embriaguez e o rótulo não recomenda a mistura com álcool. Vá devagar, beba água e não repita várias vezes.</p>':''}`;
 $('pdica').innerHTML=`<div class="dcol"><div><h2>Você vai usar</h2><p>${r.copo?nomeCopo(r.copo):COPO[G]}, medidor (ou colher de sopa, que tem 15 ml)${UT.length?', '+lj(UT.map(u=>u.n)):' e uma colher comprida'}.${r.copo?'':` Sem ${COPO[G].toLowerCase()}, serve ${SEMCOPO[G]}.<span class="dc"> Toque em Trocar para ajustar as medidas.</span>`}</p></div><div><h2>Para ficar melhor</h2><p>${esc(r.d?r.d+' ':'')}${DG[etp.m]}</p></div></div>${r.ia?'<p class="aviso">Receita inventada pelo Claude. Confira se faz sentido e prove um gole antes de fazer muito.</p>':''}<div class="par">${parecidas(r).map(x=>`<button data-par="${esc(x.id)}">${mini(x.id)}<span>${esc(x.n)}</span></button>`).join('')}</div>`;
 $('dacoes').innerHTML=(fluxo&&ui.ag.l.length>1&&ui.ag.l.includes(r.id)?'<button class="pill main" data-outra>Outra receita</button>':'')+(r.ia&&!eu?'<button class="pill main" data-salva>Guardar receita</button>':`${r.minha?'<button class="pill" data-muda>Mudar</button>':''}${r.ia?'<button class="pill" data-apaga>Apagar</button>':''}<button class="pill" data-fav aria-pressed="${fav(r)}">${fav(r)?'Favorita':'Favoritar'}</button><button class="pill" data-nafesta aria-pressed="${F.ids.includes(r.id)}">${F.ids.includes(r.id)?'Na festa':'Pôr na festa'}</button>`);
 document.querySelectorAll('#passos li').forEach((l,i)=>l.classList.toggle('on',i==passoAt));vigia($('pdica'));marcaAba()}
$('prato').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const r=aberta,s=b.dataset;
 if(b.id=='play')return tocar();if(s.volta!=null){location.hash=volta;return}if(s.outra!=null)return outra();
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
let kc=null;const LC=[...CASEIROS,...Object.keys(ML).map(g=>[COPO[g],g,ML[g]])];
function abreCopo(){const o=aberta.orig||aberta,g=copoG(o),c=copoDe(o);kc={o,g:c?.g||g,ml:c?.ml||ML[g],n:c?nomeCopo(c):COPO[g]};$('k-sempre').checked=!!D['p-copos']?.m?.[g]&&copoUma?.id!=o.id;$('k-sempret').textContent=`Usar sempre que a receita pedir ${COPO[g].toLowerCase()}`;$('k-volta').hidden=!c;
 $('k-copos').innerHTML=LC.map(([n,d,ml])=>`<button type="button" data-kc="${esc(n)}"><i class="mini">${desenhoLivre(d,'#aaaaaa')}</i><span>${esc(n)}</span><small>${n==COPO[g]?'da receita':ml+' ml'}</small></button>`).join('');previaCopo();$('dcopo').showModal();$('dcopo').scrollTop=0}
function previaCopo(){const{o,ml}=kc,f=ml/ML[copoG(o)],antes=copoUma;$('k-copos').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kc==kc.n));if(+$('k-ml').value!=ml)$('k-ml').value=ml;
 copoUma={id:o.id,...kc};const r=noCopo(o);copoUma=antes;const p=r.it.filter(t=>!t.op&&!t.a?.every(a=>a in BASE)).slice(0,3).map(t=>qtd(t,1)+' de '+nomeMin(t)),a=comAlc(o)&&!o.ia?numeros(r).a:0;
 $('k-previa').textContent=(Math.abs(f-1)<.02?'Medidas iguais às da receita: ':f>1?`Aumenta a receita ${num(f,1)} vezes: `:'Diminui a receita: ')+lj(p)+'.'+(a>=2&&f>1.15?` Vai levar ${a.toFixed(1).replace('.',',')} doses de álcool.`:'')}
$('k-copos').addEventListener('click',e=>{const b=e.target.closest('[data-kc]');if(!b)return;const[n,g,ml]=LC.find(x=>x[0]==b.dataset.kc);Object.assign(kc,{n,g,ml});previaCopo()});
const kml=v=>{kc.ml=Math.max(20,Math.min(2000,Math.round(v)||20));previaCopo()};
$('dcopo').addEventListener('click',e=>{const v=e.target.closest('[data-kml]')?.dataset.kml;if(v)kml(kc.ml+v*(kc.ml<100||kc.ml==100&&v<0?10:50))});$('k-ml').addEventListener('change',e=>kml(+e.target.value));
const fimCopo=m=>{const o=kc.o;$('dcopo').close();if(JSON.stringify(m)!=JSON.stringify(D['p-copos']?.m||{}))mudar({'p-copos':Object.keys(m).length?{k:'p',m}:null});mostra(o);document.querySelector('[data-copo]')?.focus({preventScroll:true})};
$('dcopo').querySelector('form').addEventListener('submit',e=>{e.preventDefault();kml(+$('k-ml').value);const{o,g,ml,n}=kc,og=copoG(o),m={...(D['p-copos']?.m||{})},c={g,ml,n};if($('k-sempre').checked){m[og]=c;copoUma=null}else{delete m[og];copoUma={id:o.id,...c}}fimCopo(m)});
$('k-volta').addEventListener('click',()=>{const m={...(D['p-copos']?.m||{})};delete m[copoG(kc.o)];copoUma=null;fimCopo(m)});

// ---------- criar receita ----------
const UNI=['ml','un','colher de sopa','colher de chá','copo','lata','xícara','fatia','cubo','folha','ramo','gota','pitada','bola'],TONS={Clara:'#efefe4',Dourada:'#d8b070','Média':'#a86a40',Escura:'#2a1410'};
const crNovo=()=>({id:null,n:'',g:'high',c:'Dourada',it:[{n:'',q:50,u:'ml',en:false},{n:'',q:1,u:'copo',en:false}],p:'',d:''});
const achaIt=n=>{const x=norm(n);return[...Object.values(X),...Object.values(I)].find(i=>norm(i.n)==x)||(k=>k&&{id:k,n:BASE[k]})(Object.keys(BASE).find(k=>norm(BASE[k])==x))};
const montaCr=()=>{const c=ui.cr,it=c.it.filter(t=>t.n.trim()).map(t=>{const i=achaIt(t.n);return{...(i&&!i.meu?{}:{n:t.n.trim().slice(0,40)}),a:[i?i.tipo&&!i.meu?i.tipo:i.id:'x-'+slug(t.n)],q:Math.max(.25,+t.q||1),u:t.u,op:!!t.en,en:!!t.en}});return{id:c.id||'minha-'+Date.now(),minha:true,n:c.n.trim().slice(0,50),g:c.g,c:[TONS[c.c],TONS[c.c]],it,s:c.p.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,10),d:c.d.trim()}};
function editar(r){ui.cr=r?{id:r.id,n:r.n,g:r.g,c:Object.keys(TONS).find(k=>TONS[k]==r.c[0])||'Média',it:r.it.map(t=>({n:t.n||BASE[t.a[0]]||inf(t.a[0])?.n||'',q:t.q,u:t.u,en:!!t.en})),p:r.s.join('\n'),d:r.d||''}:crNovo();location.hash='criar';if(vista()=='criar')criar()}
const previa=()=>{const c=ui.cr;$('c-previa').innerHTML=drink({...montaCr(),g:c.g})};
function linhasCr(){$('c-its').innerHTML=ui.cr.it.map((t,i)=>`<div class="cit" data-l="${i}"><input list="dl" id="ci-${i}" data-k="n" value="${esc(t.n)}" aria-label="Ingrediente ${i+1}" placeholder="Ingrediente ou marca" autocomplete="off"><input type="number" min="0" step="0.25" inputmode="decimal" data-k="q" value="${esc(t.q)}" aria-label="Quantidade"><select data-k="u" aria-label="Medida">${UNI.concat(UNI.includes(t.u)?[]:[t.u]).map(u=>`<option${u==t.u?' selected':''}>${esc(u)}</option>`).join('')}</select><label><input type="checkbox" data-k="en"${t.en?' checked':''}>enfeite</label><button type="button" data-tiral aria-label="Tirar ingrediente ${i+1}">×</button></div>`).join('')}
function criar(){ui.cr??=crNovo();const c=ui.cr;$('c-tit').textContent=c.id?'Mudar receita':'Criar receita';$('c-nome').value=c.n;$('c-passos').value=c.p;$('c-dica').value=c.d;$('c-apaga').hidden=!c.id;$('c-msg').textContent='';
 if(!$('dl').firstChild)$('dl').innerHTML=[...Object.values(BASE),...Object.values(I).map(i=>i.n)].map(n=>`<option value="${esc(n)}">`).join('');for(const i of Object.values(X))if(![...$('dl').options].some(o=>o.value==i.n))$('dl').append(new Option('',i.n));
 linhasCr();copoCr();previa()}
const copoCr=()=>{const c=ui.cr;$('c-copos').innerHTML=Object.keys(COPO).map(g=>`<button type="button" data-g="${g}" aria-pressed="${g==c.g}"><i class="mini">${desenhoLivre(g,'#aaaaaa')}</i>${COPO[g]}</button>`).join('');$('c-tons').innerHTML=Object.keys(TONS).map(t=>`<button type="button" class="pill" data-tom="${t}" aria-pressed="${t==c.c}">${t}</button>`).join('')};
const cf=$('c-form');
cf.addEventListener('submit',e=>e.preventDefault());
cf.addEventListener('input',e=>{const l=e.target.closest('[data-l]'),k=e.target.dataset.k,c=ui.cr;if(l)c.it[l.dataset.l][k]=k=='en'?e.target.checked:e.target.value;else if(e.target.id=='c-nome')c.n=e.target.value;else if(e.target.id=='c-passos')c.p=e.target.value;else if(e.target.id=='c-dica')c.d=e.target.value;if(l)previa()});
cf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=ui.cr,s=b.dataset;
 if(b.id=='c-mais'){c.it.push({n:'',q:1,u:'un',en:false});linhasCr();$('ci-'+(c.it.length-1)).focus()}
 else if(s.tiral!=null){c.it.splice(b.closest('[data-l]').dataset.l,1);linhasCr();previa()}
 else if(s.g){c.g=s.g;copoCr();previa();cf.querySelector(`[data-g="${s.g}"]`).focus({preventScroll:true})}
 else if(s.tom){c.c=s.tom;copoCr();previa();cf.querySelector(`[data-tom="${s.tom}"]`).focus({preventScroll:true})}
 else if(b.id=='c-apaga'){if(b.dataset.certo){const id=c.id;delete b.dataset.certo;ui.cr=null;mudar({['r-'+id]:null,['f-'+id]:null});location.hash='receitas'}else{b.dataset.certo=1;b.textContent='Toque de novo para apagar'}}});
$('c-salva').addEventListener('click',()=>{const r=montaCr(),m=$('c-msg');if(!r.n){m.textContent='Dê um nome ao drink para salvar.';$('c-nome').focus();return}if(!r.it.some(t=>!t.en)){m.textContent='Coloque pelo menos um ingrediente que não seja enfeite.';$('ci-0')?.focus();return}
 // ingrediente que o site não conhece entra também em Meu bar, para poder ser marcado
 const ops={['r-'+r.id]:{k:'r',r}};for(const t of r.it){const id=t.a[0];if(!inf(id)&&!(id in BASE))ops['i-'+id]={k:'i',n:t.n,p:'c',tipo:null,t:Date.now()}}
 ui.cr=null;mudar(ops);aberta=r;volta='receitas';location.hash='r-'+r.id});

// ---------- item: cadastrar, mudar e pôr foto ----------
let ed=null;
function item(id,nome=''){const i=id?inf(id):null,novo=!i,meu=novo||i.meu,p=i?.p||ui.lado;ed={id,foto:id?foto(id):null,p};$('ti').textContent=novo?'Adicionar item':i.n;$('t-campos').hidden=!meu;$('t-apaga').hidden=novo||!i.meu;$('t-msg').textContent='';
 $('t-nome').value=i?.n||nome;$('t-teor').value=i?.a&&!i.tipo?i.a:'';
 $('t-tipo').innerHTML=['b','c'].map(q=>`<optgroup label="${q=='b'?'Bebidas':'Complementos'}"><option value="*${q}">${q=='b'?'Outra bebida':'Outro complemento'}</option>${Object.keys(CATS[q]).flatMap(c=>CATS[q][c]).filter(t=>!I[t].tipo).map(t=>`<option value="${t}">${I[t].n}</option>`).join('')}</optgroup>`).join('');
 const chute=novo&&nome?null:null;$('t-tipo').value=i?.tipo||chute||(i?'*'+i.p:p=='b'&&CATS.b[ui.catb]?.find(t=>!I[t].tipo)||p=='c'&&CATS.c[ui.catc]?.find(t=>!I[t].tipo)||'*'+p);
 $('t-nota').textContent=meu?'O tipo diz em quais receitas ele entra. Um gin novo, por exemplo, vale em todas as receitas com gin.':'Ponha uma foto da sua garrafa e ela aparece no lugar do desenho.';artItem();$('ditem').showModal();if(novo)$('t-nome').focus()}
const tipoSel=()=>{const v=$('t-tipo').value;return v[0]=='*'?{tipo:null,p:v[1]}:{tipo:v,p:I[v].p}};
function artItem(){const{tipo,p}=tipoSel(),b=I[tipo],n=$('t-nome').value||'novo',i=ed.id&&!inf(ed.id)?.meu?inf(ed.id):{id:'~'+tipo+n,n,cor:b?.cor||'#b08060',d:b?.d||(p=='b'?'b':'j'),p,tipo,k:norm(n).length};$('t-teorl').hidden=!!tipo||p!='b';$('t-semfoto').hidden=!ed.foto;$('t-arte').innerHTML=ed.foto?`<span class="ar" style="display:block;height:100%"><img src="${ed.foto}" alt="Foto escolhida"></span>`:monta(arteDe(i))}
for(const x of['t-nome','t-tipo'])$(x).addEventListener('input',artItem);
$('t-foto').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const m=$('t-msg');m.textContent='Preparando a foto...';try{const u=URL.createObjectURL(f),im=new Image;im.src=u;await im.decode();const c=document.createElement('canvas'),W2=210,H2=294,z=Math.max(W2/im.width,H2/im.height);c.width=W2;c.height=H2;c.getContext('2d').drawImage(im,(W2-im.width*z)/2,(H2-im.height*z)/2,im.width*z,im.height*z);URL.revokeObjectURL(u);ed.foto=c.toDataURL('image/jpeg',.72);m.textContent='';artItem()}catch{m.textContent='Não consegui abrir essa imagem. Tente uma foto em JPG ou PNG.'}});
$('t-semfoto').addEventListener('click',()=>{ed.foto=null;artItem()});
$('ditem').querySelector('form').addEventListener('submit',e=>{e.preventDefault();const ops={};let id=ed.id;const i=id?inf(id):null;
 if(!i||i.meu){const n=$('t-nome').value.trim(),{tipo,p}=tipoSel();if(!n){$('t-msg').textContent='Escreva o nome do item.';$('t-nome').focus();return}
  if(!i){const ja=achaIt(n);if(ja&&!(ja.id in BASE)){id=ja.id;if(!marcado(id))Object.assign(ops,troca(id))}else{id='x-'+slug(n)+(D['i-x-'+slug(n)]?'-'+Date.now()%1e4:'')}}
  if(!inf(id)||inf(id).meu)ops['i-'+id]={k:'i',n:n.slice(0,40),p,tipo,teor:+$('t-teor').value||0,off:i?!!D['i-'+id]?.off:false,t:Date.now()};ui.lado=p;const alvo=tipo?I[tipo].c:'Meus';if(!i)ui['cat'+p]=inf(id)?inf(id).c||alvo:alvo}
 if(ed.foto!=foto(id))ops['q-'+id]=ed.foto?{k:'q',d:ed.foto}:null;
 $('ditem').close();ui.busca=$('busca').value='';$('itens').sig='';if(Object.keys(ops).length)mudar(ops);else desenhar()});
$('t-apaga').addEventListener('click',()=>{const id=ed.id;$('ditem').close();$('itens').sig='';desfaz=mudar({['i-'+id]:null,['q-'+id]:null})});

// ---------- cliques ----------
const semMouse=matchMedia('(hover:none)');
const entra=(b,f)=>{if(!semMouse.matches||!b.closest('.bl,#lista,.cartas'))return f();b.classList.add('toque');setTimeout(()=>{b.classList.remove('toque');f()},200)};
const surpresa=l=>abrir(l[Math.random()*l.length|0]);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.closest('dialog,#prato,#c-form'))return;const s=b.dataset,foco=q=>document.querySelector(q)?.focus({preventScroll:true});
 if(s.i){desfaz=marcado(s.i)?{['i-'+s.i]:D['i-'+s.i]}:null;alterna(s.i);foco(`#itens [data-i="${s.i}"]`)}
 else if(s.ed)item(s.ed);
 else if(b.id=='novoitem')item(null);
 else if(s.novoag!=null){ui.lado=$('anada').dataset.p=='base'?'b':'c';item(null,ui.buscag.trim())}
 else if(s.novo!=null)item(null,ui.busca.trim());
 else if(s.f){const F=plano(),v=Math.max(1,Math.min(s.f=='n'?200:6,F[s.f]+ +s.v));$('f-msg').textContent='';grava({[s.f]:v})}
 else if(s.fr){const F=plano();$('f-msg').textContent='';grava({ids:F.ids.includes(s.fr)?F.ids.filter(i=>i!=s.fr):[...F.ids,s.fr]});foco(`[data-fr="${s.fr}"]`)}
 else if(b.id=='f-copia'){const{F,l,itens}=somar(),c=itens.filter(x=>!x.tem),t=`Festa para ${F.n} pessoas: ${l.map(r=>r.n).join(', ')}\n\nComprar:\n${c.map(x=>'- '+x.n+': '+x.txt).join('\n')||'- nada, já tenho tudo'}\n\nConferir se tenho o bastante:\n${itens.filter(x=>x.tem).map(x=>'- '+x.n+': '+x.txt).join('\n')||'- nada'}`;
  copiar(t).then(ok=>$('f-msg').textContent=ok?'Lista copiada. É só colar no WhatsApp.':'Não consegui copiar aqui. Selecione a lista acima e copie.')}
 else if(s.limpa!=null){desfaz=mudar(Object.assign({},...meus(ui.lado).map(i=>troca(i.id))));desenhar()}
 else if(s.desf!=null){const v=desfaz;desfaz=null;mudar(v)}
 else if(s.kit){desfaz=null;mudar(Object.fromEntries(KITS[s.kit].map((i,n)=>['i-'+i,{k:'i',t:Date.now()+n}])))}
 else if(s.cat){ui['cat'+ui.lado]=s.cat;desfaz=null;ui.busca=$('busca').value='';painel();$('itens').scrollTop=0;foco(`[data-cat="${s.cat}"]`)}
 else if(s.ir=='criar'){ui.cr??=null;editar(null)}
 else if(s.ir)entra(b,()=>location.hash=s.ir);
 else if(s.modo){ui.modo=s.modo;ui.compra=null;lista();$('lista').scrollTop=0;foco(`[data-modo="${s.modo}"]`)}
 else if(s.compra){ui.compra=ui.compra==s.compra?null:s.compra;lista();$('lista').scrollTop=0;foco(`[data-compra="${s.compra}"]`)}
 else if(b.id=='semalc'||b.id=='comalc'){const a=b.id.slice(0,3);ui.alc=ui.alc==a?'':a;contas();lista();foco('#'+b.id)}
 else if(b.id=='abreia')$('dia').showModal();
 else if(b.id=='sorteio')surpresa(todasR().filter(r=>!falta(r).length&&okAlc(r)));
 else if(s.esc)entra(b,()=>responde($('anada').dataset.p,s.esc));
 else if(b.id=='anada')responde(s.p,s.p=='base'?'zero':null);
 else if(s.avolta!=null)location.hash=ui.ag.r.length?hashAgora(ui.ag.r.length-1):'festa';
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
const deCod=async t=>{const m=/BAR1\.([A-Za-z0-9+/=\r\n]+)/.exec(String(t));if(!m)return null;let o;try{o=JSON.parse(new TextDecoder().decode(await passa(Uint8Array.from(atob(m[1].replace(/\s/g,'')),c=>c.charCodeAt(0)),DecompressionStream)))}catch{return null}
 const s={};for(const[k,v]of Object.entries(o||{}).slice(0,3000)){if(!v||typeof v!='object'||!/^([irfq]-[\w-]+|p-festa|p-copos)$/.test(k))continue;if(k[0]=='q'){if(FOTO.test(v.d)&&v.d.length<9e4)s[k]={k:'q',d:v.d}}else{const x=limpo(v);if(k.startsWith('r-')&&(!receitaOk(x.r)||k!='r-'+x.r.id))continue;s[k]=x}}return s};
// número do APK mais novo. Quem abre o site por um app mais antigo vê o aviso com o link
const APK_ATUAL=1;
const meuApk=+(/OQueTemNoBar\/(\d+)/.exec(navigator.userAgent)||[])[1]||0;
if(meuApk&&meuApk<APK_ATUAL)$('novoapk').hidden=false;
const noClaude=!!window.claude,noApp=/OQueTemNoBar/.test(navigator.userAgent),noAndroid=/Android/.test(navigator.userAgent),noIphone=/iPhone|iPad/.test(navigator.userAgent),jaInstalado=noApp||matchMedia('(display-mode:standalone)').matches;let pedeInstalar=null;
const abreDados=()=>{const inst=!noClaude&&!jaInstalado;$('dd').textContent=inst?'Instalar e levar meus dados':'Levar meus dados';$('d-app').hidden=!inst;$('d-apk').hidden=!noAndroid;$('d-inst').hidden=noAndroid||!pedeInstalar;
 $('d-como').textContent=noAndroid?'Abra o arquivo baixado e permita a instalação quando o celular perguntar. Depois disso o app se atualiza sozinho.':noIphone?'No iPhone: abra no Safari, toque em Compartilhar e em Adicionar à Tela de Início.':'No celular Android, abra este mesmo endereço para baixar o app.';
 $('d-onde').textContent=(noClaude?'Aqui, o que você marcou e criou fica salvo na sua conta do Claude.':'O que você marcou e criou fica salvo só neste aparelho.')+' Para levar para outro, copie o código daqui e cole lá.';$('d-msg').textContent='';$('d-cod').value='';$('ddados').showModal()};
$('abredados').textContent=noClaude||jaInstalado?'Levar meus dados':'Instalar e levar meus dados';$('abredados').addEventListener('click',abreDados);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();pedeInstalar=e});$('d-inst').addEventListener('click',()=>{pedeInstalar?.prompt();pedeInstalar=null;$('d-inst').hidden=true});
$('d-copia').addEventListener('click',async()=>{if(!Object.keys(D).length){$('d-msg').textContent='Ainda não tem nada marcado aqui.';return}
 let t=await paraCod(D),semFoto=false;if(t.length>6e4){t=await paraCod(Object.fromEntries(Object.entries(D).filter(([k])=>!k.startsWith('q-'))));semFoto=true}
 const ok=await copiar(t);if(!ok){$('d-cod').value=t;$('d-cod').focus();$('d-cod').select()}$('d-msg').textContent=(ok?'Código copiado. Mande para o outro aparelho e cole lá.':'Copie o código que apareceu no campo.')+(semFoto?' As fotos ficaram de fora porque são grandes demais.':'')});
$('ddados').querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const s=await deCod($('d-cod').value),n=l=>Object.keys(s).filter(k=>k.startsWith(l)).length;if(!s||!Object.keys(s).length){$('d-msg').textContent='Esse código não está completo. Copie de novo no outro aparelho.';return}
 mudar(s);$('d-cod').value='';$('d-msg').textContent=`Pronto. Vieram ${n('i-')} itens, ${n('r-')} receitas suas e ${n('f-')} favoritas.`});
if(!noClaude&&navigator.serviceWorker&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});

for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{if(e.target==d||e.target.closest('[data-fecha]'))d.close()});
let espera;const digita=(id,k,f)=>$(id).addEventListener('input',e=>{ui[k]=e.target.value;clearTimeout(espera);espera=setTimeout(f,90)});
digita('busca','busca',painel);digita('buscar','buscar',lista);digita('buscaf','buscaf',compras);digita('buscag','buscag',beber);
$('buscag').addEventListener('keydown',e=>{if(e.key!='Enter')return;clearTimeout(espera);ui.buscag=e.target.value;beber();if(ui.buscag.trim())$('cartas').querySelector('[data-esc]')?.click()});
digita('pedido','pedido',()=>{});
$('busca').addEventListener('keydown',e=>{if(e.key=='Enter'){const i=achaIt(ui.busca);if(i&&!(i.id in BASE)){if(!marcado(i.id))alterna(i.id)}else if(ui.busca.trim())item(null,ui.busca.trim())}});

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
const TELAS={inicio(){arteMenu('inicio')},receitas:lista,bar:painel,festa(){arteMenu('festa')},agora:beber,compras,prato(){if(aberta){aberta=acha(aberta.id)||aberta;ficha()}},criar(){}};
function desenhar(){contas();TELAS[vista()]()}
const ROLA={receitas:'lista',bar:'itens'};
function rota(){const v=location.hash.slice(1),de=vista();para();
 if(v.startsWith('r-')){const id=v.slice(2),r=acha(id)||(aberta?.id==id?aberta:null);if(r){if(!['prato','criar'].includes(de)){volta=de=='bar'?'bebidas':de=='agora'?hashAgora(ui.ag.r.length-1):de;if(ROLA[de])rolagem[de]=$(ROLA[de]).scrollTop}$('dvolta').textContent={receitas:'← Receitas',inicio:'← Menu'}[volta]||'← Voltar';tela.dataset.v='prato';mostra(r);return}}
 const n=/^agora(?:-(\d+))?$/.exec(v),alvo=n?'agora':{receitas:'receitas',bebidas:'bar',complementos:'bar',festa:'festa',compras:'compras',criar:'criar'}[v]||'inicio';
 if(alvo=='bar')ui.lado=v=='complementos'?'c':'b';if(n){ui.ag.r.length=Math.min(ui.ag.r.length,+n[1]||0);ui.ag.tudo=false;limpaBusca()}
 tela.dataset.v=alvo;if(alvo=='criar')criar();desenhar();if(ROLA[alvo]){const el=$(ROLA[alvo]),y=de=='prato'?rolagem[alvo]||0:0;if(y)el.ate?.(y);el.scrollTop=y}if(n&&de=='agora')$('aq').focus({preventScroll:true})}
const ar=desenhoLivre;
// o menu mostra primeiro os nomes; os desenhos entram logo depois da primeira pintura
const pinta={inicio(){$('a-r').innerHTML=ar('mart','#aaaaaa','limao')+ar('high','#eeeeee','gelo','hortela','gas')+ar('rocks','#222222','gelo','laranja')+ar('wine','#aaaaaa','gelo','limao')+ar('flute','#eeeeee','espumante')+ar('mug','#aaaaaa','cerveja')+ar('coupe','#cc8866','cereja')+ar('copao','#aaaaaa','gelo','gas','laranja');
  $('a-m').innerHTML=BAR();$('a-f').innerHTML=ar('rocks','#eeeeee','gelo','limao')+ar('high','#222222','gelo','cola')+ar('mart','#eeeeee','azeitona')+ar('wine','#777777','gelo','morango')},
 festa(){$('a-g').innerHTML=artes.whisky()+artes.lata()+monta(arteDe(I.limao))+ar('high','#222222','gelo','limao','gas');$('a-c').innerHTML=ar('copao','#aaaaaa','gelo','laranja')+artes.gin()+ar('high','#eeeeee','gelo','hortela','gas')+ar('rocks','#222222','gelo','limao')}};
const arteMenu=v=>{const f=pinta[v];if(f){delete pinta[v];requestAnimationFrame(()=>setTimeout(f))}};
addEventListener('hashchange',rota);
new ResizeObserver(()=>{if(vista()=='prato')marcaAba()}).observe($('ficha'));document.fonts?.ready.then(()=>vista()=='prato'&&marcaAba());
document.addEventListener('visibilitychange',()=>document.body.classList.toggle('parado',document.hidden));
const hot=window.claude?.hot;hot?.snapshot?.(()=>ui);
const inicio=d=>{Object.assign(ui,d||{});if(!Array.isArray(ui.ag?.r)||!Array.isArray(ui.ag.l))ui.ag={r:[],l:[],k:0};for(const p of'bc')if(!['Tenho','Meus'].includes(ui['cat'+p])&&!CATS[p][ui['cat'+p]])ui['cat'+p]=Object.keys(CATS[p])[0];for(const i of['busca','buscar','buscaf','buscag','pedido'])$(i).value=ui[i]||''};
inicio(hot?.data?.catb?hot.data:null);rota();hot?.ready?.(d=>{if(d?.catb){inicio(d);rota()}});
(async()=>{const c=window.claude;if(!c?.use)return;
 c.use('sample').then(s=>{sample=s;$('abreia').hidden=!s}).catch(()=>{});
 try{const[db,user]=await Promise.all([c.use('db'),c.use('user')]);const id=db&&user&&await user.id();if(!id)return;
  const cl=db.collection('data/users/'+id);
  cl.onSnapshot(s=>{if(s.metadata?.fromCache)return;if(!gravando){base={};s.docs.forEach(d=>base[d.id]=d.data());guarda()}
   if(JSON.stringify(docs())!=JSON.stringify(D)){ler();if(vista()=='criar')contas();else desenhar()}if(!col){col=cl;enviar()}},()=>{})}catch{}})();
