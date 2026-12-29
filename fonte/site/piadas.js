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
Acordado às 5 da manhã não é vitória. Vá dormir.
Às 4 da manhã, ex está dormindo. Você é que tomou energético. Beba água.
Energético dá asas. Não pouse na casa de ex. Beba água.
Energético e álcool: o corpo pede cama e a cabeça pede bis. Ouça o corpo.
Coração disparado não é paixão. Pare de beber e, se não passar, peça ajuda.`],
[r=>r.g=='copao',`O copo é grande para caber gelo, não pressa.
Copão se divide. A ressaca, não.
Copão cheio, pressa zero.
Um copão não é um gole grande.
Se o copão pede as duas mãos, a noite pede calma.
No copão cabe muito gelo e nenhuma recaída por ex.
Copão: o único balde que combina com roupa de festa.
Segurar um copão é quase musculação.
Copão cheio pode ter mais de uma dose. Faça a conta certa.`],
[r=>temI(r,/^cachaca$/)&&temI(r,/^limao$/),`Quem amassa é o limão. Você não precisa acabar amassado.
O limão já está espremido. Não esprema a noite toda.
Limão, açúcar, gelo e cachaça. O juízo é por sua conta.
O limão chorou para você sorrir.`],
[r=>/caipirinha/i.test(r.n),`Caipirinha boa se aprecia. Se virar corrida, quem perde é você.
Uma caipirinha abre o apetite. Quatro abrem o grupo da família às 3 da manhã.
A caipirinha é orgulho do Brasil. Faça o Brasil ter orgulho de você.
Caipirinha já tem limão. Não precisa de ex para azedar a noite.
Semana espremida? Deixe isso só para o limão.`],
[r=>temI(r,/^(cachaca|cach_sab)$/),`A cachaça descansou anos no barril. Descanse uns minutos entre um copo e outro.
Pinga é de pingar, não de despejar.
A cachaça é da roça: acorda cedo e te derruba cedo.
Cachaça tem mil apelidos. Não deixe ela arranjar um para você.
A branquinha não é água. A água é a do copo ao lado.
Cachaça esquenta o peito, mas não reaquece ex.
Cachaça envelhecida é boa. Assunto com ex é só velho.
Veio da cana e nunca foi presa.
Cachaça: brasileira até no sotaque.
Cachaça pede gole pequeno e barriga forrada.`],
[r=>temI(r,/^gin$/)&&temI(r,/^tonica$/),`Gin tônica tem água no nome, mas não conta como água.
A tônica é amarga. A segunda-feira pode ser mais.
Gin tônica é amarga na medida. Olhar o perfil de ex passa do ponto.
Gin e tônica: o casal que nunca precisou de terapia.
Gin tônica mata a vontade, não a sede. A água continua na lista.`],
[r=>r.g=='wine'&&!temI(r,/^sorvete$/),`Taça grande, gole pequeno.`],
[r=>/pepino/.test(textoDe(r))&&/limao/.test(textoDe(r)),`Tem pepino, tem limão, mas não é salada. Vá com calma.`],
[r=>temI(r,/^gin$/),`O gin é chique. Cair da cadeira, não.
Zimbro é planta, mas isso não faz do gin um chá.
A primeira taça rende foto boa. Na quinta, a foto sai tremida.
O gin leva zimbro, casca e raiz. De ex, corte até a raiz.
Gin: a planta que fez intercâmbio em Londres.
Perto do gin, até rodela de pepino se acha importante.`],
[r=>temI(r,/^vodka$/),`Vodka parece água. Seu fígado sabe a diferença.
Ela não tem cheiro nem cor, mas tem consequência.
Se a vodka parecer água, está na hora de beber água.
Vodka combina com tudo, menos com pressa.
Se perder a conta, a conta já passou.
Vodka não deixa cheiro, mas o áudio que você mandou deixa prova.
Vodka não deixa cheiro. Mensagem para ex deixa, e é de arrependimento.
Vodka é transparente. Ex, nem sempre foi.
Vodka é visita discreta: chega sem gosto e muda a conversa.
Nome russo, sotaque de churrasco.
Vodka não avisa quando sobe. Conte os copos por ela.`],
[r=>temI(r,/^whisky$/),`O whisky esperou 12 anos. Você consegue esperar 12 minutos.
Whisky se conversa, não se engole.
“Só mais um” também envelhece mal.
Whisky bom é o que você lembra do gosto.
Beba como quem lê: uma página por vez.
Whisky não tem botão de acelerar.
Whisky melhora com os anos. Ex, nem sempre.
Whisky descansa no barril. Deixe ex descansar no passado.
Whisky faz todo mundo falar devagar e parecer inteligente.
Não entende de whisky? Olhe para o copo e diga “hum”.`],
[r=>temI(r,/^whisky$/)&&temI(r,/^gelo/),`O gelo não tem pressa. Copie o gelo.
Com gelo, sem gelo, mas sempre com água do lado.
Gelo no copo e gelo em ex.
O gelo faz “tlim” e você já se sente em um filme.
Gelo no copo, água ao lado e nenhuma pressa.`],
[r=>temI(r,/^rum/),`O pirata bebia rum e perdeu o navio. Vá de carona.
O rum é do Caribe. A dor de cabeça é de quem exagera.
Com rum e pressa, todo mundo vira náufrago.
Ex é tesouro enterrado. Nem pirata cava de novo.
O navio partiu e ex foi junto. Não nade atrás.
Rum: férias no Caribe sem perder a mala.
Papagaio no ombro é opcional.
Rum docinho engana. Espere um bom tempo antes de pedir outro.`],
[r=>/mojito/i.test(r.n)&&temI(r,/^hortela$/),`Mojito tem hortelã, mas não vale como salada do dia.`],
[r=>temI(r,/^tequila$/),`Sal, limão e bom senso.
Tequila faz você dançar bem só na sua cabeça. Beba água.
Uma tequila, um amigo. Cinco tequilas, um áudio de sete minutos.
Tequila não é corrida de 100 metros.
Depois da terceira, até o limão fica preocupado.
O verme da tequila é lenda. A ressaca, não.
Tequila pede sal e limão. Ex pede distância.
Tequila com limão dá careta. Foto antiga com ex dá pior.
O México inteiro coube neste copo.
Sal na borda, novela mexicana no coração.
Tequila é para sentir o gosto. Virar tudo só apressa o tombo.`],
[r=>temI(r,/^(tinto|branco|rose)$/),`O vinho respira antes de servir. Respire você também entre as taças.
Vinho combina com queijo, massa e um copo d'água.
Uma taça abre a conversa. Uma garrafa abre segredos.
Vinho mancha a roupa. O exagero mancha a história.
Gire a taça. Se você girar junto, pare.
Vinho mancha a camisa. Um “oi, sumido” para ex mancha a semana.
Vinho guardado melhora. Conversa guardada com ex, não.
Diga “notas de madeira” e ninguém discute.
Vinho é suco de uva que fez faculdade.
Taça de vinho também conta no bafômetro.`],
[r=>temI(r,/^(espumante|sidra)$/),`Brinde bastante, beba pouco.
As bolhas sobem rápido. O álcool também.
O espumante estoura uma vez. Você não precisa.
Estoure a rolha, não o limite.
Estoure a rolha, não a caixa de mensagens de ex.
Brinde: hoje faz um dia inteiro sem olhar o perfil de ex.
Abriu o espumante? O motivo a gente inventa depois.
Faz “poc” e todo mundo olha.
Com bolhas, o álcool sobe mais depressa. Petisque antes.`],
[r=>temI(r,/^cerv/),`Entre uma gelada e outra, a mais gelada é a água.
A cerveja pode ter colarinho. Você não precisa perder o seu.
Cerveja é quase só água, mas o “quase” faz diferença.
Deixe a espuma baixar e o ritmo também.
Litrão é para a mesa, não para o recordista.
Cada gole tem pouco álcool. O problema é parar de contar.
Cerveja vem gelada. Resposta de ex também.
Cerveja quente e papo com ex: ninguém merece.
Colarinho na cerveja, gravata só na segunda.
Cerveja gelada é o ar-condicionado do churrasco.
Cerveja também é álcool. Para dirigir, uma já é demais.`],
[r=>temI(r,/^(condensado|creme|sorvete|chocolate|docel|irlandes|docel_l|cacau_l|choc_l|x_brig|x_docel)$/),`Parece sobremesa, mas não é. Vá devagar.
Desce fácil, sobe rápido.
Se parece milk-shake, desconfie.
Doce no copo, amargo na manhã de quem exagera.
Doce assim parece começo de namoro. Lembre do final.
Quer doce? Está no copo. Ex nem era tão doce assim.
Sobremesa e drink no mesmo copo: metade da louça.
O brigadeiro olhou para este copo e ficou com inveja.
Docinho não tem menos álcool, só disfarça melhor.`],
[r=>temI(r,/^condensado$/),`O leite condensado esconde o álcool, mas ele está aí.`],
[r=>r.g=='furacao'||r.g=='high'&&r.it.some(t=>t.a?.some(a=>FRUTA.has(a)&&!/^(limao|siciliano)$/.test(a))),`Tem canudo, tem fruta e tem álcool. Não é suco.`],
[r=>numeros(r).a>=1.6,`Este aqui chega de mansinho e fecha o bar. Um já está ótimo.
Este drink não tem pressa e tem boa memória.
Beba sentado e levante devagar.
Este pede cadeira, conversa e um copo d'água do lado.
Este drink é forte. Seja mais forte que a vontade de ligar para ex.
Este tem álcool de sobra. Fique só nele.`],
[r=>r.g=='shot'||r.g=='mart'&&numeros(r).ab>=20,`Pequeno no copo, grande na manhã seguinte.
Copo pequeno não é corrida de revezamento.
Um copinho dá coragem. Nenhum dá razão para ligar para ex.
Copo pequeno, careta grande.
Um por vez e com intervalo. Fila de copinho não é brincadeira.`],
[r=>forteDe(r)>=4,`Se a receita leva quatro bebidas, uma dose de paciência também.
Tanta bebida junta que já dá para marcar reunião.
Muita bebida em um copo só: dê tempo para o corpo entender.`],
[r=>temI(r,/^cafe$/),`O café acorda, mas não deixa sóbrio.
Café com álcool: acordado para ver a besteira.
Café com álcool não é café da manhã.
Café abre os olhos. Aproveite e lembre por que virou ex.
Café e drink: a reunião que podia ser um copo.
Café não corta o álcool. Só o tempo corta.`],
[r=>r.it.some(t=>t.a?.some(a=>FRUTA.has(a)&&!/^(limao|siciliano)$/.test(a))),`A fruta é saudável. A quinta batida não é salada de frutas.
Se a fruta veio da feira, a festa já começou lá.
Guarda-chuvinha no copo não protege da chuva.`],
[r=>temI(r,/^cachaca$/)&&temI(r,/^limao$/)&&temI(r,/^acucar$/),`O açúcar disfarça, o limão ajuda, e a cachaça não esquece.`],
[r=>metodo(r)=='pan',`Sopre antes de beber. E espere antes de repetir.
Esquenta por dentro, mas não substitui o casaco.
Bebida quente se requenta. Namoro antigo, melhor não.
Cheiro bom na panela vale por um convite.
Quente desce fácil. Sopre, sente e vá aos poucos.`],
[r=>metodo(r)=='soca',`Amasse a fruta, não o orgulho. Nada de mensagem para ex.
Socador na mão: a terapia mais barata da casa.`],
[r=>metodo(r)=='mix',`Mexa devagar. Ninguém está cronometrando o seu charme.`],
[r=>doBrasil(r),`O Brasil é grande. Não tente conhecer todos os drinks numa noite só.
Drink nosso, regra nossa: quem bebe não dirige.
Receita nossa, com gosto de feriado.
Gringo chama de exótico. A gente chama de sábado.`],
[r=>metodo(r)=='camada',`As camadas ficam separadas. Você e o volante também.
Cada um na sua camada: você aqui, ex bem longe.
As camadas ficaram certinhas? Tire foto. Misturou? Diga que é arte.`],
[r=>metodo(r)=='shaker',`Quem precisa chacoalhar é a coqueteleira, não você.
Aqui quem agita é a coqueteleira. Ex já agitou o bastante.
Chacoalhe com vontade. É o único barulho que o vizinho perdoa.
Bata por 12 segundos e faça cara de profissional.`],
[r=>metodo(r)=='jarra',`A jarra é da turma. Se a turma é só você, chame alguém.
A jarra é da turma. Ex não está na lista.
Jarra cheia faz amigo aparecer do nada.
Na jarra é fácil perder a conta. Sirva em copo pequeno.`],
[r=>metodo(r)=='infusa',`Este drink ficou horas descansando. Aprenda com ele.
Deixe curtir só a fruta no pote. Foto de ex, não curta.
Paciência também é ingrediente.
Descansou horas no pote e não perdeu a força. Sirva pouco.`],
[r=>metodo(r)=='blender',`O liquidificador já girou por você. Fique parado e aproveite.
No liquidificador, tudo misturado fica bom. Com ex, vira confusão.
O liquidificador acorda a casa e junta a turma.`]].map(([f,t])=>[f,t.split('\n')]);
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
A chave do carro fica com quem bebeu suco.
Saudade de ex às 2 da manhã costuma ser sede. Beba água.
Deu vontade de ligar para ex? Ligue para o carro de aplicativo.
Entregue o celular a um amigo antes do segundo copo. Ex agradece.
Ex é igual a ressaca: a gente jura que foi a última vez.
Antes do “tá acordado?” para ex, um copo d'água e um cochilo.
Brinde a quem ficou, não a quem foi.
O enfeite caiu? Chame de receita da casa.
Gelo suficiente é sempre um pouco mais do que você pôs.
Drink feito em casa não cobra couvert.
Música boa é a que faz o vizinho cantar junto.
Quem faz o drink não lava a louça. Regra da casa.
Enfeite torto também tem charme.
Faça cara de bartender e ninguém percebe o improviso.
O melhor banco de bar é o da sua cozinha.
Banho frio não cura bebedeira. Só deixa você bêbado e com frio.
Remédio e álcool não se dão. Leia a bula antes do brinde.
Não largue seu copo sozinho em festa. Perdeu de vista, faça outro.
Amigo que apagou fica de lado e com companhia. Não acorda? Ligue 192.
Um drink, um copo d'água. Repita a parte da água.
Carona, aplicativo ou sofá: três jeitos de terminar bem a noite.
Insistir para alguém beber não é brinde, é chatice.
“Hoje não vou beber” é resposta completa. Sirva um sem álcool.
Piscina e drink não combinam. Primeiro o mergulho, depois o brinde.
Beber mais não cura ressaca, só adia.
Volte para casa, não para ex.
Três copos e ex ficou interessante? Troque o próximo por água.
Bloquear ex é de graça e não dá ressaca.
Áudio de sete minutos para ex não é amor, é sede. Beba água.
Depois do segundo copo o dedo escorrega. Esconda a conversa com ex.`.split('\n'),PZERO=`Ressaca: zero. Memória da festa: 100%.
Este você pode repetir sem pedir desculpa amanhã.
O motorista da rodada merece o copo mais bonito.
Todo o sabor, nenhuma desculpa amanhã.
Com este, você pode dirigir, trabalhar e lembrar de tudo.
Zero álcool e 100% de chance de acordar bem.
Repita à vontade. Seu fígado mandou um abraço.
O bafômetro mandou parabéns.
Você vai lembrar o nome de todo mundo.
Hoje a chave do carro é sua, com todo o respeito.
Este drink não manda mensagem para ex.
Amanhã você acorda cedo e ainda acha graça.
Sem álcool, mas com muito assunto.
Dança igual, tropeça menos.
Brinde com este: o copo tilinta do mesmo jeito.
Zero álcool, zero “quem me trouxe para casa?”.
Quem pergunta “mas é sem álcool?” vai pedir um gole.
Combina com churrasco, aniversário e reunião às 8 da manhã.
O garçom aprovou e o fígado aplaudiu.
Sóbrio também dança. E no ritmo.
Você no dia seguinte: descansado e com a carteira no bolso.`.split('\n');
// sem álcool: as que combinam com o que vai no copo
const PZEROI=[
[r=>temI(r,/^energetico$/),`Sem álcool, mas ainda é energético. Um já basta, e a cama agradece.`],
[r=>temI(r,/^cafe$/),`Café puro de intenção: só quer te manter de pé.
Este acorda você e não o prédio inteiro.`],
[r=>temI(r,/^(limao|siciliano|limacravo)$/),`O limão veio sozinho e se comportou.
Azedo aqui, só o limão.`],
[r=>temI(r,/^(leite|condensado|creme|sorvete|chocolate|achoc|ninho)$/),`Parece sobremesa porque é quase uma.
Se ficar bigode de leite, faz parte do charme.`],
[r=>metodo(r)!='pan'&&r.it.some(t=>!t.en&&t.a?.some(a=>FRUTA.has(a)&&!/^(limao|siciliano|limacravo)$/.test(a))),`Tem canudo, tem fruta e, desta vez, é suco mesmo.
Aqui o único que fica torto é o canudo.
A fruta trabalhou e você ficou com o sabor.`],
[r=>temI(r,/^(leitecoco|coco|aguacoco|x_coco)$/),`Coco gelado: praia sem areia no pé.`],
[r=>temI(r,/^(gas|tonica|soda|gingerale|gingerbeer|cola)$/),`As bolhas sobem e você não cai.`],
[r=>temI(r,/^hortela$/),`Hortelã fresca e cabeça mais ainda.`],
[r=>temI(r,/^(guarana|guaranat)$/),`Guaraná: gosto de festa de aniversário, sem estourar balão.`],
[r=>temI(r,/^(cha|mate|hibisco|ervam|chag_l|chag_p)$/),`Este mata a sede, e só a sede.`],
[r=>temI(r,/^(cervsem|espsem|ginsem)$/),`Cara de sexta à noite, juízo de segunda de manhã.`],
[r=>metodo(r)=='pan'&&!temI(r,/^gelo/)&&!/gelad/i.test(r.n+r.s.join(' ')),`Esquenta a mão, o peito e a conversa.`],
[r=>metodo(r)=='jarra',`A jarra é da turma, e ninguém vai precisar de carona.`]].map(([f,t])=>[f,t.split('\n')]);
let ultimaP='';
const piada=r=>{const um=l=>{const v=l.filter(x=>x!=ultimaP);return ultimaP=(v.length?v:l)[Math.random()*(v.length||l.length)|0]};if(!comAlc(r)){const z=PZEROI.filter(([f])=>f(r)).flatMap(x=>x[1]);return um(z.length&&Math.random()<.6?z:PZERO)}if(PIADAS[0][0](r))return um(PIADAS[0][1]);const l=PIADAS.slice(1).filter(([f])=>f(r)).flatMap(x=>x[1]);return um(l.length&&Math.random()<.75?l:PQUALQUER)};
