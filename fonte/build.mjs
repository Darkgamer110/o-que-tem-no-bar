// Junta e encolhe o site: npm run monta  (lê site/, grava web/ para o site e pronto/ para a versão do Claude)
import fs from 'fs';import vm from 'vm';import {createRequire} from 'module';
const {transformSync}=createRequire(import.meta.url)('esbuild');
const S=new URL('./site/',import.meta.url),D=new URL('./pronto/',import.meta.url),le=f=>fs.readFileSync(new URL(f,S),'utf8');
let dados=le('dados.js');
// marca os enfeites aqui, uma vez, para o celular não ter que refazer essa conta toda vez que abre
const c=vm.createContext({document:{getElementById(){}}});vm.runInContext(dados+';var _R=R',c);
const en=new Map(c._R.map(r=>[r.n,r]));let n=0;
const i=dados.indexOf('const R=(`')+10,j=dados.indexOf('`',i);
const linhas=dados.slice(i,j).split('\n').map(l=>{if(!l.includes('|'))return l;const nome=l.slice(0,l.indexOf('|')),r=en.get(nome);if(!r)throw Error('sem receita '+l);
 // os campos do meio têm "|" entre alternativas: acha os ingredientes pela posição na linha original
 let k=0;return l.replace(/=[^,|]*?(\?|\*)?(?=,|\|)/g,(m,s)=>{const t=r.it[k++];if(!t)throw Error('sobrou '+l);n+=t.en&&s!='*';return t.en?m.replace(/[?*]$/,'')+'*':m})}).join('\n');
dados=dados.slice(0,i)+linhas+dados.slice(j);
if(!dados.includes('R.forEach(marcaEnfeite);'))throw Error('marcaEnfeite');
const novo=dados.replace('R.forEach(marcaEnfeite);','');
const c2=vm.createContext({document:{getElementById(){}}});vm.runInContext(novo+';var _R=R',c2);
if(JSON.stringify(c._R)!=JSON.stringify(c2._R)){const a=c._R,b=c2._R;for(let x=0;x<a.length;x++)if(JSON.stringify(a[x])!=JSON.stringify(b[x])){console.log(JSON.stringify(a[x]),'\n',JSON.stringify(b[x]));break}throw Error('dados diferentes')}
const js=transformSync('(()=>{'+[novo,...['desenhos.js','motor.js','criar.js','qr.js','piadas.js','entrada.js','telas.js'].map(le)].join('\n')+'})()',{minify:true,target:'es2021',charset:'utf8'}).code,css=transformSync(le('estilo.css'),{loader:'css',minify:true,charset:'utf8',target:['chrome111','safari16.4','firefox121']}).code;
let h=le('index.html').replace('<link rel="stylesheet" href="estilo.css">',()=>'<style>'+css+'</style>').replace(/<script src="[^"]+"><\/script>\s*/g,'').replace('</head>','<script src="app.js" defer></script>\n</head>');
fs.mkdirSync(D,{recursive:true});fs.writeFileSync(new URL('index.html',D),h);fs.writeFileSync(new URL('app.js',D),js);
console.log('enfeites marcados',n,'app',js.length,'html',h.length);
// ---------- versão para o site próprio (GitHub Pages) e para o app: grava web/ ----------
import {createHash} from 'crypto';
const W=new URL('./web/',import.meta.url),X=new URL('./web_extra/',import.meta.url),lx=f=>fs.readFileSync(new URL(f,X));
const fonte='@font-face{font-family:Archivo;src:url(archivo.woff2) format("woff2");font-weight:100 900;font-display:swap}';
const desc='Marque as bebidas que você tem em casa e veja o que dá para fazer, com o passo a passo. São 580 receitas, com e sem álcool.'.replace('580',c._R.length);
let w=h.replace(/<link[^>]*(googleapis|gstatic)[^>]*>\s*/g,'').replace(/<meta name="claude:search"[^>]*>/,()=>`<meta name="description" content="${desc}">
<meta property="og:title" content="O que tem no bar"><meta property="og:description" content="${desc}"><meta property="og:image" content="https://darkgamer110.github.io/o-que-tem-no-bar/icone-512.png">
<meta name="theme-color" media="(prefers-color-scheme:light)" content="#ffffff"><meta name="theme-color" media="(prefers-color-scheme:dark)" content="#000000">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icone-192.png"><link rel="apple-touch-icon" href="icone-180.png"><link rel="preload" href="archivo.woff2" as="font" type="font/woff2" crossorigin>`).replace('<style>',()=>'<style>'+fonte);
if(/googleapis|gstatic|claude:/.test(w))throw Error('sobrou coisa do Claude');
const v=createHash('sha256').update(js+w+lx('sw.js')).digest('hex').slice(0,10);w=w.replace('src="app.js"',`src="app.js?v=${v}"`);
fs.mkdirSync(W,{recursive:true});for(const f of fs.readdirSync(X))fs.copyFileSync(new URL(f,X),new URL(f,W));
fs.writeFileSync(new URL('index.html',W),w);fs.writeFileSync(new URL('app.js',W),js);fs.writeFileSync(new URL('sw.js',W),String(lx('sw.js')).replaceAll('__V__',v));fs.writeFileSync(new URL('.nojekyll',W),'');
// página única que vai dentro do app, para a primeira abertura sem internet
fs.mkdirSync(new URL('./apk/assets/',import.meta.url),{recursive:true});
fs.writeFileSync(new URL('./apk/assets/sem-internet.html',import.meta.url),w.replace(/<link rel="(manifest|icon|apple-touch-icon|preload)"[^>]*>/g,'').replace('url(archivo.woff2)',()=>'url(data:font/woff2;base64,'+lx('archivo.woff2').toString('base64')+')').replace(/<script src="app\.js[^"]*" defer><\/script>\n/,'').replace('</body>',()=>'<script>'+js.replace(/<\/script/g,'<\\/script')+'</script></body>'));
console.log('versão web',v);
// lista dos nomes de ingrediente aceitos nas receitas, para quem edita à mão
const c3=vm.createContext({document:{getElementById(){}}});vm.runInContext(dados+';var _I=I,_C=CATS,_B=BASE',c3);
let md='# Nomes de ingrediente para usar nas receitas\n\nEscreva o nome da esquerda em `fonte/site/dados.js`. Este arquivo é feito sozinho.\n\n**Sempre à mão:** '+Object.entries(c3._B).map(([k,n])=>`\`${k}\` ${n}`).join(', ')+'\n';
for(const p of'bc')for(const[k,ids]of Object.entries(c3._C[p]))md+=`\n**${k}:** `+ids.filter(i=>!c3._I[i].tipo).map(i=>`\`${i}\` ${c3._I[i].n}`).join(', ')+'\n';
fs.writeFileSync(new URL('./INGREDIENTES.md',import.meta.url),md);
