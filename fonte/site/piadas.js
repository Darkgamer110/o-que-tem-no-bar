// Piadinhas com aviso, aprovadas pelo dono. Cada grupo diz em que drink ela faz sentido; sai uma por vez, sorteada ao abrir a receita
const temI=(r,re)=>r.it.some(t=>!t.en&&t.a?.some(a=>re.test(tipoDe(a)))),forteDe=r=>r.it.filter(t=>!t.op&&t.a?.some(a=>inf(a)?.a>=15)).length;
const PIADAS=[
[r=>temI(r,/^energetico$/),`O energético te deixa acordado, não sóbrio. Vá devagar e beba água.
Ele dá asas, mas não dá juízo. Um copo d'água entre um e outro.
A cafeína esconde a embriaguez, mas a ressaca te acha. Não repita várias vezes.
Seu coração já tem ritmo, não precisa de remix. Vá com calma.
Bateria em 100%, juízo em 20%. Recarregue com água.
Você não está sóbrio, está só acordado. Vá devagar.
Energético não anula o álcool, só tira o aviso. Não repita várias vezes.
Turbo ligado, freio também. Beba água.`],
[r=>r.g=='copao',`O copo é grande para caber gelo, não pressa.
Copão se divide. A ressaca, não.`],
[r=>temI(r,/^cachaca$/)&&temI(r,/^limao$/),`Quem amassa é o limão. Você não precisa acabar amassado.
O limão já está espremido. Não esprema a noite toda.`],
[r=>/caipirinha/i.test(r.n),`Caipirinha boa se aprecia. Se virar corrida, quem perde é você.
Uma caipirinha abre o apetite. Quatro abrem o grupo da família às 3 da manhã.`],
[r=>temI(r,/^(cachaca|cach_sab)$/),`A cachaça descansou anos no barril. Descanse uns minutos entre um copo e outro.
Pinga é de pingar, não de despejar.`],
[r=>temI(r,/^gin$/)&&temI(r,/^tonica$/),`Gin tônica tem água no nome, mas não conta como água.`],
[r=>r.g=='wine'&&!temI(r,/^sorvete$/),`Taça grande, gole pequeno.`],
[r=>/pepino/.test(textoDe(r))&&/limao/.test(textoDe(r)),`Tem pepino, tem limão, mas não é salada. Vá com calma.`],
[r=>temI(r,/^gin$/),`O gin é chique. Cair da cadeira, não.`],
[r=>temI(r,/^vodka$/),`Vodka parece água. Seu fígado sabe a diferença.
Ela não tem cheiro nem cor, mas tem consequência.
Se a vodka parecer água, está na hora de beber água.`],
[r=>temI(r,/^whisky$/),`O whisky esperou 12 anos. Você consegue esperar 12 minutos.
Whisky se conversa, não se engole.
“Só mais um” também envelhece mal.`],
[r=>temI(r,/^whisky$/)&&temI(r,/^gelo/),`O gelo não tem pressa. Copie o gelo.`],
[r=>temI(r,/^rum/),`O pirata bebia rum e perdeu o navio. Vá de carona.`],
[r=>/mojito/i.test(r.n)&&temI(r,/^hortela$/),`Mojito tem hortelã, mas não vale como salada do dia.`],
[r=>temI(r,/^tequila$/),`Sal, limão e bom senso.
Tequila faz você dançar bem só na sua cabeça. Beba água.
Uma tequila, um amigo. Cinco tequilas, um áudio de sete minutos.`],
[r=>temI(r,/^(tinto|branco|rose)$/),`O vinho respira antes de servir. Respire você também entre as taças.
Vinho combina com queijo, massa e um copo d'água.`],
[r=>temI(r,/^(espumante|sidra)$/),`Brinde bastante, beba pouco.
As bolhas sobem rápido. O álcool também.`],
[r=>temI(r,/^cerv/),`Entre uma gelada e outra, a mais gelada é a água.
A cerveja pode ter colarinho. Você não precisa perder o seu.`],
[r=>temI(r,/^(condensado|creme|sorvete|chocolate|docel|irlandes|docel_l|cacau_l|choc_l|x_brig|x_docel)$/),`Parece sobremesa, mas não é. Vá devagar.`],
[r=>temI(r,/^condensado$/),`O leite condensado esconde o álcool, mas ele está aí.`],
[r=>r.g=='furacao'||r.g=='high'&&r.it.some(t=>t.a?.some(a=>FRUTA.has(a)&&!/^(limao|siciliano)$/.test(a))),`Tem canudo, tem fruta e tem álcool. Não é suco.`],
[r=>numeros(r).a>=1.6,`Este aqui chega de mansinho e fecha o bar. Um já está ótimo.`],
[r=>r.g=='shot'||r.g=='mart'&&numeros(r).ab>=20,`Pequeno no copo, grande na manhã seguinte.`],
[r=>forteDe(r)>=4,`Se a receita leva quatro bebidas, uma dose de paciência também.`],
[r=>temI(r,/^cafe$/),`O café acorda, mas não deixa sóbrio.`]].map(([f,t])=>[f,t.split('\n')]);
const PQUALQUER=`Quem bebe água hoje agradece amanhã.
O melhor drink da noite é o que você lembra no dia seguinte.
Se for beber, o volante é de outra pessoa.
Mensagem para ex: só depois de três copos d'água.
Comer antes é parte da receita.
Seu eu de amanhã mandou lembranças e um copo d'água.
Amigo bom faz o drink. Amigo ótimo chama o carro.`.split('\n'),PZERO=`Ressaca: zero. Memória da festa: 100%.
Este você pode repetir sem pedir desculpa amanhã.
O motorista da rodada merece o copo mais bonito.`.split('\n');
let ultimaP='';
const piada=r=>{const um=l=>{const v=l.filter(x=>x!=ultimaP);return ultimaP=(v.length?v:l)[Math.random()*(v.length||l.length)|0]};if(!comAlc(r))return um(PZERO);if(PIADAS[0][0](r))return um(PIADAS[0][1]);const l=PIADAS.slice(1).filter(([f])=>f(r)).flatMap(x=>x[1]);return um(l.length&&Math.random()<.75?l:PQUALQUER)};
