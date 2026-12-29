// Confere as receitas antes de publicar. Se algo estiver errado, diz a linha e o que arrumar, e nada vai para o ar.
import fs from 'fs';import vm from 'vm';
const s=fs.readFileSync(new URL('./site/dados.js',import.meta.url),'utf8'),erros=[],avisos=[];
const ini=s.indexOf('const R=(`')+10,fim=s.indexOf('`',ini),l0=s.slice(0,ini).split('\n').length,COPOS='rocks high mart wine flute mug shot coupe cobre copao furacao americano jarra'.split(' ');
const err=(n,t)=>erros.push([n,t]);
let I,BASE;try{const c=vm.createContext({document:{getElementById(){}}});vm.runInContext(s.slice(0,ini)+s.slice(fim)+';var _I=I,_B=BASE',c);I=c._I;BASE=c._B}catch(e){try{const c=vm.createContext({document:{getElementById(){}}});vm.runInContext(s+';var _I=I,_B=BASE',c);I=c._I;BASE=c._B}catch(e){err(1,'O arquivo não abre: '+e.message)}}
if(I){const perto=a=>Object.keys(I).filter(i=>!I[i].tipo&&(i.includes(a)||a.includes(i)&&i.length>3||String(I[i].n).toLowerCase().includes(a))).slice(0,4).join(', '),nomes=new Map;
 s.slice(ini,fim).split('\n').forEach((l,k)=>{if(!l.trim())return;const n=l0+k,p=l.split('|');if((l.match(/#[0-9a-f]{6},#[0-9a-f]{6}/gi)||[]).length>1)return err(n,'duas receitas na mesma linha. Cada uma precisa da sua');if(p.length<5)return err(n,'faltam partes. O formato é nome|copo|#cor1,#cor2|ingredientes|passos|dica');
  const nome=p[0].trim(),its=p.slice(3).join('|').match(/[a-z0-9_|]+=[^,|]+/g)||[];
  if(nomes.has(nome.toLowerCase()))err(n,`"${nome}" já existe na linha ${nomes.get(nome.toLowerCase())}`);nomes.set(nome.toLowerCase(),n);
  if(!COPOS.includes(p[1]))err(n,`"${nome}": copo "${p[1]}" não existe. Use um destes: ${COPOS.join(', ')}`);
  if(!/^#[0-9a-f]{6}(,#[0-9a-f]{6}){1,2}$/i.test(p[2]))err(n,`"${nome}": as cores devem ser duas (baixo e cima) ou três, se tiver camadas, como #f0c040,#fcecb0`);
  if(!its.length)err(n,`"${nome}": nenhum ingrediente no formato vodka=50 ml`);
  for(const t of its){const[a,q]=t.split('=');for(const i of a.split('|'))if(i&&!I[i]&&!(i in BASE))err(n,`"${nome}": ingrediente "${i}" não existe.${perto(i)?' Seria: '+perto(i)+'?':''}`);if(!/^\d+(\.\d+)? [a-zà-ú]/i.test(q))err(n,`"${nome}": quantidade "${q}" deve ser como "50 ml" ou "1 un"`)}})}
// avisos: publica do mesmo jeito, mas dá para melhorar
if(!erros.length)try{const c=vm.createContext({document:{getElementById(){}}});vm.runInContext(s+';var _R=R,_e=etapas',c);const n0=s.slice(0,ini).split('\n').length,lin=new Map(s.slice(ini,fim).split('\n').map((l,k)=>[l.split('|')[0].trim(),n0+k]));
 for(const r of c._R){const f=c._e(r).sobra.filter(t=>!t.op);if(f.length)avisos.push([lin.get(r.n)||1,`"${r.n}": o preparo não cita ${f.map(t=>(I[t.a[0]]||{n:BASE[t.a[0]]}).n).join(', ')}. O site vai pôr um passo a mais no fim`]);
  const x=r.s.join(' ').toLowerCase();if(/\bbata\b/.test(x)&&!/coqueteleira|liquidificador|batedor|bata (o|a) \S+ entre as mãos|bata uma vez/.test(x))avisos.push([lin.get(r.n)||1,`"${r.n}": manda bater, mas não diz se é na coqueteleira ou no liquidificador`])}}catch(e){erros.push([1,'O arquivo não abre: '+e.message])}
const gh=process.env.GITHUB_ACTIONS;for(const[n,t]of avisos)console.log(gh?`::warning file=fonte/site/dados.js,line=${n}::${t}`:`aviso, linha ${n}: ${t}`);for(const[n,t]of erros)console.log(gh?`::error file=fonte/site/dados.js,line=${n}::${t}`:`linha ${n}: ${t}`);
if(gh&&process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,erros.length?'## Nada foi publicado\n\n'+erros.map(([n,t])=>`- linha ${n}: ${t}`).join('\n')+'\n':'## Receitas conferidas, tudo certo\n'+avisos.map(([n,t])=>`- aviso, linha ${n}: ${t}`).join('\n'));
if(erros.length)process.exit(1);console.log('receitas conferidas');
