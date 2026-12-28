// Confere as receitas antes de publicar. Se algo estiver errado, diz a linha e o que arrumar, e nada vai para o ar.
import fs from 'fs';import vm from 'vm';
const s=fs.readFileSync(new URL('./site/dados.js',import.meta.url),'utf8'),erros=[],avisos=[];
const ini=s.indexOf('const R=(`')+10,fim=s.indexOf('`',ini),l0=s.slice(0,ini).split('\n').length,COPOS='rocks high mart wine flute mug shot coupe cobre copao'.split(' ');
const err=(n,t)=>erros.push([n,t]);
let I,BASE;try{const c=vm.createContext({document:{getElementById(){}}});vm.runInContext(s.slice(0,ini)+s.slice(fim)+';var _I=I,_B=BASE',c);I=c._I;BASE=c._B}catch(e){try{const c=vm.createContext({document:{getElementById(){}}});vm.runInContext(s+';var _I=I,_B=BASE',c);I=c._I;BASE=c._B}catch(e){err(1,'O arquivo não abre: '+e.message)}}
if(I){const perto=a=>Object.keys(I).filter(i=>!I[i].tipo&&(i.includes(a)||a.includes(i)&&i.length>3||String(I[i].n).toLowerCase().includes(a))).slice(0,4).join(', '),nomes=new Map;
 s.slice(ini,fim).split('\n').forEach((l,k)=>{if(!l.trim())return;const n=l0+k,p=l.split('|');if(p.length<5)return err(n,'faltam partes. O formato é nome|copo|#cor1,#cor2|ingredientes|passos|dica');
  const nome=p[0].trim(),its=p.slice(3).join('|').match(/[a-z0-9_|]+=[^,|]+/g)||[];
  if(nomes.has(nome.toLowerCase()))err(n,`"${nome}" já existe na linha ${nomes.get(nome.toLowerCase())}`);nomes.set(nome.toLowerCase(),n);
  if(!COPOS.includes(p[1]))err(n,`"${nome}": copo "${p[1]}" não existe. Use um destes: ${COPOS.join(', ')}`);
  if(!/^#[0-9a-f]{6},#[0-9a-f]{6}$/i.test(p[2]))err(n,`"${nome}": as cores devem ser duas, como #f0c040,#fcecb0`);
  if(!its.length)err(n,`"${nome}": nenhum ingrediente no formato vodka=50 ml`);
  for(const t of its){const[a,q]=t.split('=');for(const i of a.split('|'))if(i&&!I[i]&&!(i in BASE))err(n,`"${nome}": ingrediente "${i}" não existe.${perto(i)?' Seria: '+perto(i)+'?':''}`);if(!/^\d+(\.\d+)? [a-zà-ú]/i.test(q))err(n,`"${nome}": quantidade "${q}" deve ser como "50 ml" ou "1 un"`)}})}
const gh=process.env.GITHUB_ACTIONS;for(const[n,t]of erros)console.log(gh?`::error file=fonte/site/dados.js,line=${n}::${t}`:`linha ${n}: ${t}`);
if(gh&&process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,erros.length?'## Nada foi publicado\n\n'+erros.map(([n,t])=>`- linha ${n}: ${t}`).join('\n')+'\n':'## Receitas conferidas, tudo certo\n');
if(erros.length)process.exit(1);console.log('receitas conferidas');
