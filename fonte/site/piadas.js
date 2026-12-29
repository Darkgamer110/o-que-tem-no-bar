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
Turbo ligado, freio também. Beba água.
Acelerado por fora, bêbado por dentro. Beba água.
O energético empresta energia. A ressaca cobra com juros.
Vontade de limpar a casa às 4 da manhã não é sobriedade. Vá devagar.
Sono é aviso, não defeito. Não repita várias vezes.
Seu coração não pediu batida eletrônica. Um copo d'água, por favor.
A lata tem cafeína, não tem juízo. Esse você traz de casa.
Se o coração acelerou, a noite precisa frear. Pare e beba água.
Energético com álcool não soma energia, soma arrependimento.
Acordado às 5 da manhã não é vitória. Vá dormir.`],
[r=>r.g=='copao',`O copo é grande para caber gelo, não pressa.
Copão se divide. A ressaca, não.
Copão cheio, pressa zero.
Um copão não é um gole grande.
Se o copão pede as duas mãos, a noite pede calma.`],
[r=>temI(r,/^cachaca$/)&&temI(r,/^limao$/),`Quem amassa é o limão. Você não precisa acabar amassado.
O limão já está espremido. Não esprema a noite toda.
Limão, açúcar, gelo e cachaça. O juízo é por sua conta.`],
[r=>/caipirinha/i.test(r.n),`Caipirinha boa se aprecia. Se virar corrida, quem perde é você.
Uma caipirinha abre o apetite. Quatro abrem o grupo da família às 3 da manhã.
A caipirinha é orgulho do Brasil. Faça o Brasil ter orgulho de você.`],
[r=>temI(r,/^(cachaca|cach_sab)$/),`A cachaça descansou anos no barril. Descanse uns minutos entre um copo e outro.
Pinga é de pingar, não de despejar.
A cachaça é da roça: acorda cedo e te derruba cedo.
Cachaça tem mil apelidos. Não deixe ela arranjar um para você.
A branquinha não é água. A água é a do copo ao lado.`],
[r=>temI(r,/^gin$/)&&temI(r,/^tonica$/),`Gin tônica tem água no nome, mas não conta como água.
A tônica é amarga. A segunda-feira pode ser mais.`],
[r=>r.g=='wine'&&!temI(r,/^sorvete$/),`Taça grande, gole pequeno.`],
[r=>/pepino/.test(textoDe(r))&&/limao/.test(textoDe(r)),`Tem pepino, tem limão, mas não é salada. Vá com calma.`],
[r=>temI(r,/^gin$/),`O gin é chique. Cair da cadeira, não.
Zimbro é planta, mas isso não faz do gin um chá.
A primeira taça rende foto boa. Na quinta, a foto sai tremida.`],
[r=>temI(r,/^vodka$/),`Vodka parece água. Seu fígado sabe a diferença.
Ela não tem cheiro nem cor, mas tem consequência.
Se a vodka parecer água, está na hora de beber água.
Vodka combina com tudo, menos com pressa.
Se perder a conta, a conta já passou.
Vodka não deixa cheiro, mas o áudio que você mandou deixa prova.`],
[r=>temI(r,/^whisky$/),`O whisky esperou 12 anos. Você consegue esperar 12 minutos.
Whisky se conversa, não se engole.
“Só mais um” também envelhece mal.
Whisky bom é o que você lembra do gosto.
Beba como quem lê: uma página por vez.
Whisky não tem botão de acelerar.`],
[r=>temI(r,/^whisky$/)&&temI(r,/^gelo/),`O gelo não tem pressa. Copie o gelo.
Com gelo, sem gelo, mas sempre com água do lado.`],
[r=>temI(r,/^rum/),`O pirata bebia rum e perdeu o navio. Vá de carona.
O rum é do Caribe. A dor de cabeça é de quem exagera.
Com rum e pressa, todo mundo vira náufrago.`],
[r=>/mojito/i.test(r.n)&&temI(r,/^hortela$/),`Mojito tem hortelã, mas não vale como salada do dia.`],
[r=>temI(r,/^tequila$/),`Sal, limão e bom senso.
Tequila faz você dançar bem só na sua cabeça. Beba água.
Uma tequila, um amigo. Cinco tequilas, um áudio de sete minutos.
Tequila não é corrida de 100 metros.
Depois da terceira, até o limão fica preocupado.
O verme da tequila é lenda. A ressaca, não.`],
[r=>temI(r,/^(tinto|branco|rose)$/),`O vinho respira antes de servir. Respire você também entre as taças.
Vinho combina com queijo, massa e um copo d'água.
Uma taça abre a conversa. Uma garrafa abre segredos.
Vinho mancha a roupa. O exagero mancha a história.
Gire a taça. Se você girar junto, pare.`],
[r=>temI(r,/^(espumante|sidra)$/),`Brinde bastante, beba pouco.
As bolhas sobem rápido. O álcool também.
O espumante estoura uma vez. Você não precisa.
Estoure a rolha, não o limite.`],
[r=>temI(r,/^cerv/),`Entre uma gelada e outra, a mais gelada é a água.
A cerveja pode ter colarinho. Você não precisa perder o seu.
Cerveja é quase só água, mas o “quase” faz diferença.
Deixe a espuma baixar e o ritmo também.
Litrão é para a mesa, não para o recordista.
Cada gole tem pouco álcool. O problema é parar de contar.`],
[r=>temI(r,/^(condensado|creme|sorvete|chocolate|docel|irlandes|docel_l|cacau_l|choc_l|x_brig|x_docel)$/),`Parece sobremesa, mas não é. Vá devagar.
Desce fácil, sobe rápido.
Se parece milk-shake, desconfie.
Doce no copo, amargo na manhã de quem exagera.`],
[r=>temI(r,/^condensado$/),`O leite condensado esconde o álcool, mas ele está aí.`],
[r=>r.g=='furacao'||r.g=='high'&&r.it.some(t=>t.a?.some(a=>FRUTA.has(a)&&!/^(limao|siciliano)$/.test(a))),`Tem canudo, tem fruta e tem álcool. Não é suco.`],
[r=>numeros(r).a>=1.6,`Este aqui chega de mansinho e fecha o bar. Um já está ótimo.
Este drink não tem pressa e tem boa memória.
Beba sentado e levante devagar.
Este pede cadeira, conversa e um copo d'água do lado.`],
[r=>r.g=='shot'||r.g=='mart'&&numeros(r).ab>=20,`Pequeno no copo, grande na manhã seguinte.
Copo pequeno não é corrida de revezamento.`],
[r=>forteDe(r)>=4,`Se a receita leva quatro bebidas, uma dose de paciência também.`],
[r=>temI(r,/^cafe$/),`O café acorda, mas não deixa sóbrio.
Café com álcool: acordado para ver a besteira.
Café com álcool não é café da manhã.`],
[r=>r.it.some(t=>t.a?.some(a=>FRUTA.has(a)&&!/^(limao|siciliano)$/.test(a))),`A fruta é saudável. A quinta batida não é salada de frutas.`],
[r=>temI(r,/^cachaca$/)&&temI(r,/^limao$/)&&temI(r,/^acucar$/),`O açúcar disfarça, o limão ajuda, e a cachaça não esquece.`],
[r=>metodo(r)=='pan',`Sopre antes de beber. E espere antes de repetir.
Esquenta por dentro, mas não substitui o casaco.`],
[r=>doBrasil(r),`O Brasil é grande. Não tente conhecer todos os drinks numa noite só.
Drink nosso, regra nossa: quem bebe não dirige.`],
[r=>metodo(r)=='camada',`As camadas ficam separadas. Você e o volante também.`],
[r=>metodo(r)=='shaker',`Quem precisa chacoalhar é a coqueteleira, não você.`],
[r=>metodo(r)=='jarra',`A jarra é da turma. Se a turma é só você, chame alguém.`],
[r=>metodo(r)=='infusa',`Este drink ficou horas descansando. Aprenda com ele.`],
[r=>metodo(r)=='blender',`O liquidificador já girou por você. Fique parado e aproveite.`]].map(([f,t])=>[f,t.split('\n')]);
const PQUALQUER=`Quem bebe água hoje agradece amanhã.
O melhor drink da noite é o que você lembra no dia seguinte.
Se for beber, o volante é de outra pessoa.
Mensagem para ex: só depois de três copos d'água.
Comer antes é parte da receita.
Seu eu de amanhã mandou lembranças e um copo d'água.
Amigo bom faz o drink. Amigo ótimo chama o carro.
Água é o drink que ninguém se arrepende de repetir.
Quem dança e bebe água dança até mais tarde.
Se começou a cantar alto, comece a beber água.
Celular na mão e copo na outra? Deixe a mensagem para amanhã.
Não aceite desafio de copo. Aceite petisco.
Barriga vazia não é boa companhia de bar.
O carro dorme aqui, você vai de carona.
Respeite o seu limite, que ele te leva para casa.
Festa boa tem saideira. Festa ótima tem saidágua.
Seu fígado trabalha sem hora extra. Dê uma folga.
Se o chão está se mexendo, pare o copo.
Três selfies iguais são sinal para beber água.
Ninguém se arrepende de voltar de carona.
Amigo de verdade também cuida da hora de parar.
A chave do carro fica com quem bebeu suco.`.split('\n'),PZERO=`Ressaca: zero. Memória da festa: 100%.
Este você pode repetir sem pedir desculpa amanhã.
O motorista da rodada merece o copo mais bonito.
Todo o sabor, nenhuma desculpa amanhã.
Com este, você pode dirigir, trabalhar e lembrar de tudo.
Zero álcool e 100% de chance de acordar bem.
Repita à vontade. Seu fígado mandou um abraço.
O bafômetro mandou parabéns.
Você vai lembrar o nome de todo mundo.
Hoje a chave do carro é sua, com todo o respeito.`.split('\n');
let ultimaP='';
const piada=r=>{const um=l=>{const v=l.filter(x=>x!=ultimaP);return ultimaP=(v.length?v:l)[Math.random()*(v.length||l.length)|0]};if(!comAlc(r))return um(PZERO);if(PIADAS[0][0](r))return um(PIADAS[0][1]);const l=PIADAS.slice(1).filter(([f])=>f(r)).flatMap(x=>x[1]);return um(l.length&&Math.random()<.75?l:PQUALQUER)};
