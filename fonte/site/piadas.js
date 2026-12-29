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
// uma por drink com país (id=frase); reveza com as outras
const PPAIS=Object.fromEntries(`porto-flip=O Porto descansou anos no barril. Você pode esperar dez minutos entre um e outro.
caipirao=É a prima portuguesa da caipirinha. Fala “pá” e também derruba.
beirao-tonica=A receita do Beirão é segredo. A da ressaca todo mundo conhece.
poncha-da-madeira=Nasceu numa ilha: vá devagar, que não dá para voltar a pé.
ginja-com-chocolate=Em Óbidos se come até o copinho. Aqui não: o seu é de vidro.
ginja-tonica=A ginja é pequena, azeda e cheia de personalidade. Tipo aquela tia.
mazagran=Café com limão: parece engano, mas é Portugal.
porto-tonico=O Porto saiu da sobremesa e foi para a piscina.
yellow-bird=Passarinho amarelo que bebe demais não acha o ninho. Vá devagar.
tres-pontos-e-um-traco=É código morse. Tradução: beba água entre um e outro.
bronx=Tem suco de laranja, mas não conta como café da manhã.
exercito-e-marinha=Exército e marinha no mesmo copo: um foi por terra, o outro por mar e você vai de carona.
beijo-da-viuva=O nome quer dizer beijo da viúva. Beijo forte, de olho fechado: um só já dá história.
monte-carlo=O nome é de cassino. Não aposte que aguenta mais um.
brooklyn=O irmão menos famoso do Manhattan. Todo mundo tem um parente assim.
a-la-louisiane=Tem cinco bebidas e nenhuma é água. A água fica por sua conta.
ward-eight=Nasceu numa festa de eleição. Voto certo: um copo d'água.
algonquin=Era o drink da mesa dos escritores. Depois de três, ninguém acerta a vírgula.
brown-derby=Tem nome de chapéu. Tire o chapéu e tome com calma.
presbiteriano=Nome de quem vai cedo para casa. Siga o exemplo.
kentucky-buck=O morango foi amassado para você não acabar assim.
coquetel-japones=Chama japonês e nasceu nos Estados Unidos. Nem o drink sabe onde está.
saratoga=Lá a fama é das corridas de cavalo. Aqui não tem prêmio para quem termina primeiro.
corta-neblina=Corta a neblina e depois traz outra. Beba água.
grogue-da-marinha=O nome já avisa como você fica se repetir.
saturno=Um só, para não dar voltas em torno do próprio anel.
piloto-de-testes=O nome quer dizer piloto de testes. O piloto é o drink, você hoje é só passageiro.
rum-runner=É nome de contrabandista. Fugir da água é o único crime aqui.
siesta=Siesta quer dizer cochilo. É uma dica.
sino-da-divisao=Bell é sino. Quando ele tocar, é hora da água.
infante=Tem nome de criança, mas é só para maiores.
agua-de-rancho=Chama água e não é. O gado não caiu nessa.
ponche-de-leite-com-bourbon=Leite antes de dormir. O bourbon é que não deixa.
shirley-maluca=É a Shirley Temple depois dos 18. Mais solta, mas com carona marcada.
transfusao=Não é médico, não cura nada e o hospital de verdade é o 192.
rum-quente-com-manteiga=Manteiga no pão, manteiga no rum. Só o fígado estranhou.
flor-de-laranjeira=Flor no nome, gin no copo. Cheire primeiro, beba devagar.
egg-cream=Não tem ovo nem creme. É o drink que mais mente no currículo.
vieux-carre=Tem o nome de um bairro cheio de música. Dance mais, beba menos.
hurricane=É furacão no nome. Não deixe virar previsão do tempo.
eggnog=É gemada de Natal. Os parentes já embaralham os nomes sem ajuda.
mai-tai=Dizem que o nome significa “muito bom”. Não significa “mais três”.
gold-rush=Corrida do ouro, não corrida do copo.
mint-julep=É tradição em corrida de cavalos. O cavalo, sóbrio, ganha sempre.
sazerac=O absinto só passa pelo copo e vai embora. Aprenda com ele.
arnold-palmer=Metade chá, metade limonada e nota dez em juízo.
zumbi=Tem nome de quem acordou no dia seguinte sem beber água.
aviao-de-papel=Avião de papel sobe bonito e cai de bico. Um só basta.
long-island-iced-tea=Chama chá e não tem chá. A avó de ninguém serviria isso às cinco.
tom-collins=Em 1874, mandavam procurar um tal Tom Collins que não existia. Beba demais e procure as chaves.
dry-martini=Seco é o martini. Você, mantenha-se hidratado.
moscow-mule=Mula empaca na hora certa. Empaque você também.
cosmopolitan=Cor-de-rosa, chique e traiçoeiro. O salto alto que o diga.
whisky-sour=Azedo no copo, para não azedar o dia seguinte.
old-fashioned=É antiquado de propósito. Beba à moda antiga: sentado e devagar.
manhattan=Alto, elegante e forte. Suba um andar de cada vez.
penicillin-simples=Chama penicilina e não cura nem gripe. Remédio é com médico.
shirley-temple=Sem álcool desde sempre e com cereja em cima. Melhor que muito adulto.
bigodes-de-sata=Quer dizer bigodes de satã. Se aparecer um na foto, a culpa foi do segundo copo.
ressuscitador-numero-1=Chama ressuscitador, mas quem levanta você amanhã é água e sono.
seculo-vinte=Tem nome de trem. Embarque, mas não perca a estação.
daiquiri-nuclear=O nome não é decoração. Mantenha distância do segundo.
toreador=O touro é o copo. Não provoque.
bola-de-neve=Snowball é bola de neve: começa pequena e cresce. Pare na primeira.
treacle=O nome quer dizer melaço. Desce doce e sobe de surpresa.
martini-do-cafe-da-manha=Breakfast é café da manhã. Tem geleia, mas não conta: troque por pão.
chute-do-cameron=O chute é do Cameron. A queda seria sua.
pimm-s-cup=Tem pepino, fruta e hortelã. É quase salada, mas não conta.
pink-gin=Marinheiro tomava por causa do estômago. O seu prefere comida.
bramble=Bramble é espinheiro. Quem entra correndo sai arranhado.
white-lady=A dama de branco é fina. Não derrube nela nem em você.
vesper=É do James Bond. Ele tem dublê, você não.
hanky-panky=O nome quer dizer travessura. Que seja só no nome.
martini-de-maracuja=O maracujá acalma. O segundo martini desfaz o trabalho dele.
gin-tonica=Os ingleses tomavam contra a malária. Contra segunda-feira não funciona.
espresso-martini=O café manda ficar, o corpo manda dormir. Ouça o corpo.
bijou=Bijou é joia. Joia se usa uma de cada vez.
scofflaw=Quer dizer “quem não liga para a lei”. A do bafômetro vale mesmo assim.
champs-elysees=Avenida bonita se atravessa a pé, sem pressa e na faixa.
diabolo-menthe=Chama diabo e se comporta como anjo: zero álcool.
mourisca=Fica turva quando encontra água. Você fica melhor quando encontra água.
papagaio=Perroquet é papagaio, e papagaio repete tudo. Você não precisa repetir o drink.
serendipiti=O nome é achar algo bom sem procurar. Ache a água também.
cafe-liegeois=Café com sorvete: a reunião que podia ser uma sobremesa.
pastis-a-francesa=É metade conversa, metade água. Copie a parte da água.
kir-bretao=É o kir que foi morar perto da maçã. Mudou de ares e melhorou.
morte-a-tarde=O nome já é aviso suficiente. Um, e olhe lá.
french-75=Tem nome de canhão. O estrondo vem no segundo.
rosto-de-anjo=Rosto de anjo, três bebidas fortes. Não confie em carinha bonita.
kir=O cassis chegou de mansinho e deixou o vinho corado.
boulevardier=Quer dizer quem passeia pela avenida. Passear, não cambalear.
sidecar=Sidecar é o banquinho do carona. Fique nele hoje.
mimosa=Suco de laranja com espumante não vira café da manhã completo.
kir-royal=É o kir de coroa. Majestade não perde a compostura.
iate-clube-das-bermudas=Dispensa iate e dispensa bermuda. Só não dispensa água.
rum-swizzle-das-bermudas=No Triângulo das Bermudas somem navios. Aqui some a chave de casa.
dark-and-stormy=Escuro e tempestuoso. Leve carona no lugar do guarda-chuva.
milho-com-oleo=Não tem milho nem óleo. Tem rum, e disso ninguém avisou.
ponche-do-fazendeiro=O fazendeiro acorda às cinco. Você também acordaria, se tomasse só um.
goombay-smash=Desce como suco de férias. A conta chega como rum.
bahama-mama=Mãe é mãe: se ela mandar beber água, beba.
banana-suja=Sujou o liquidificador, a banana e a dieta.
coquito=É o Natal de Porto Rico com coco. Combina com rede e nenhuma pressa.
pina-colada=Abacaxi, coco e a impressão de que segunda-feira foi cancelada.
cubanito=Tem tomate, limão e pimenta. Vira salada se você tirar o rum.
especial-de-havana=Especial é um só. O quarto já é rotina.
el-presidente=Presidente que é bom sabe a hora de encerrar a reunião.
hotel-nacional=No hotel tem cama. Use antes do quarto copo.
canchanchara=Difícil de falar sóbrio. Se já não sai, pare.
daiquiri-do-hemingway=Ele escrevia livros. Você só precisa não escrever mensagem para ninguém.
mary-pickford=Homenagem a uma estrela do cinema mudo. Imite: menos áudio de madrugada.
mojito=A hortelã é só para o cheiro. Não conta como verdura.
cuba-libre=Livre é Cuba. Você está preso a um copo d'água entre um e outro.
daiquiri=Rum, limão e açúcar. Simples assim, até você complicar com o quinto.
rosita=Rosita é um Negroni que tirou férias no México.
matador=O abacaxi é doce e a tequila não. Olho no touro.
pelotao-mexicano=Firing squad é pelotão. Pelotão, alto! Hora da água.
meias-de-seda-mexicanas=Macia como seda e escorregadia como ela. Cuidado no degrau.
horchata-mexicana=O arroz cansou do feijão e virou bebida.
agua-de-tamarindo=Azedinha de fazer careta e zero álcool para fazer besteira.
cantarito=É servido em potinho de barro. O barro aguenta tombo, você nem tanto.
cafe-de-olla=Café com canela no barro: abraço de avó em forma de caneca.
vampiro=O vampiro some quando o sol nasce. Vá embora antes dele.
brave-bull=Touro bravo não se cutuca duas vezes.
batanga=É mexido com a faca do limão. Largue a faca antes do segundo.
chelada=Cerveja, limão e sal. O sal dá sede, e sede se mata com água.
carajillo=Café com licor: um te acorda e o outro te convence a ficar. Vá dormir.
paloma-com-refrigerante-citrico=Paloma é pomba. Ela volta para casa sozinha, você vai de carona.
margarita=O sal fica na borda. O escândalo, fora do bar.
tequila-sunrise=É o nascer do sol no copo. O de verdade é melhor ver descansado.
paloma=Leve como uma pomba, desde que você não tente voar.
michelada=Cerveja com pimenta: arde, refresca e não cura ressaca, apesar da fama.
capitan=O capitão comanda. Você já sabe a ordem: água.
algarrobina=Parece vitamina e tem pisco. Leia o rótulo da vitamina.
maracuya-sour=Maracujá peruano, espuma de nuvem. Volte para o chão com água.
chicha-morada=É de milho e é roxa. Pipoca nenhuma teve essa coragem.
pisco-sour=Pisco: se piscar, já foi. Beba devagar.
chilcano=Tem gengibre para esquentar e gelo para acalmar. Siga o gelo.
pichuncho=O nome dá vontade de rir antes do primeiro gole. Do quarto em diante não tem graça.
borgona=Tem morango no fundo. Se for só para pegar o morango, use garfo.
melao-com-vinho=No Chile o copo é o melão. Dá para comer a louça.
cola-de-mono=O nome é rabo de macaco. Macaco esperto não pula depois de beber.
vaina=Tem gema, vinho e conhaque. É gemada de gente grande.
terremoto=Se o chão mexer, não foi terremoto. Foi o segundo copo.
piscola=Pisco com cola. O nome já saiu pronto e o juízo vem à parte.
julep-de-cynar=É feito de alcachofra. Nunca uma verdura foi tão animada.
vermute-batido-argentino=Batido só na coqueteleira. O carro fica em casa.
fernet-com-cola=O primeiro gole assusta, o segundo explica. O quinto ninguém lembra.
medio-y-medio=Meio vinho, meio espumante. Complete com um inteiro de água.
grapamiel=O mel amacia a voz. Não use para ligar para ex.
cocido-quemado=É o único queimado da cozinha que foi de propósito.
refajo=Cerveja com guaraná: a festa de adulto na mesa das crianças. Só os adultos provam.
canelazo=Esquenta a montanha inteira. Você só precisa de uma caneca.
guarapita=Tem gosto de suco de maracujá. O maracujá não assume a culpa.
chicha-de-arroz=É arroz-doce que aprendeu a usar canudo.
leite-de-pantera=Ninguém ordenhou pantera nenhuma. E é bom não tentar.
marianito=É aperitivo: serve para abrir o apetite, não para jantar cinco.
cafe-asiatico=Chama asiático e é da Espanha. Tomou, errou o mapa.
barraquito=Tem tantas camadas que parece explicação de quem chegou tarde.
rebujito=É bebida de feira: muita dança, muito gelo e muita água.
agua-de-valencia=Tem água no nome e nenhuma no copo. Providencie.
tinto-de-verano=O vinho pôs chinelo e foi para a praia.
sangria=A fruta também bebeu. Comer a laranja conta.
kalimotxo=Vinho com refrigerante de cola. O sommelier saiu da sala, a festa ficou.
angelo-azzurro=Anjo azul no copo. O da guarda está fazendo hora extra.
cynar-spritz=Tem alcachofra. Diga para sua mãe que comeu verdura.
bombardino=É da estação de esqui. Quem repete desce a montanha sem o esqui.
bicerin=Café, chocolate e creme: três motivos e nenhuma ressaca.
select-spritz=É o spritz de Veneza. Lá a rua é água, siga a dica.
cafe-corretto=Quer dizer café corrigido. Correção demais rasura a noite.
vento=Leve como o vento. Rajada, só na sua conversa.
cafe-shakerato=Café que foi dançar e voltou com espuma.
milano-torino=Uma cidade de cada lado do copo. Viaje sem dirigir.
sgroppino=É sobremesa que bebe. Uma taça e o jantar acabou.
bicicletta=Quer dizer bicicleta. Depois dela, nem de bicicleta: vá a pé.
cappuccino=O bigode de espuma é cortesia da casa.
affogato=Quer dizer afogado. Foi o sorvete, e ele não reclamou.
hugo-spritz=O Hugo é leve, educado e vai embora cedo. Seja o Hugo.
limoncello-spritz=O limão siciliano se arrumou e saiu para o fim de tarde.
campari-spritz=Amargo e cheio de bolhas, igual a segunda-feira de férias.
negroni-sbagliato=Quer dizer Negroni errado. É o único erro da noite que merece elogio.
cardinale=O cardeal perdoa o primeiro. Pelo quarto, reze.
negroni=Três partes iguais. Faltou a quarta: água.
aperol-spritz=Laranja como o pôr do sol. Quando ele acabar, você também para.
americano=É italiano, mas se chama Americano. Documento em dia é tudo.
campari-com-laranja=O doce segura o amargo pela mão. Amizade boa é assim.
bellini=Pêssego de roupa de festa. Não passe da meia-noite com ele.
pato-fofinho=O nome é pato fofinho. Se você começar a andar feito pato, pare.
limao-lima-e-bitter=É refrescante até de falar. Tente rápido três vezes.
cafe-gelado-australiano=Lá o Natal é no calor. O café só acompanhou.
apfelschorle=Suco de maçã com gás: a maçã fez cócegas.
spezi=Não sabia se queria cola ou laranja. Pediu as duas e deu certo.
cerveja-diesel=Diesel é só o nome. No tanque não vai, e na direção muito menos.
cerveja-de-berlim-com-framboesa=A cerveja foi à feira e voltou com framboesa.
lumumba=Chocolate quente que cresceu. Sirva só para quem também cresceu.
fariseu=O chantilly escondia o rum do pastor. De você, o rum não se esconde: conte as doses.
cerveja-de-trigo-com-limonada=Metade limonada, dobro de juízo.
cerveja-de-trigo-com-banana=Cerveja com banana. Alguém errou de liquidificador e acertou na receita.
submarino=O copinho afunda. Você, continue na superfície.
gin-com-manjericao=O manjericão saiu da pizza e arranjou emprego no bar.
jagertee=Chá de caçador. Se você não caça nada, cace um copo d'água.
glogg=Esquenta o inverno sueco. No calor daqui, abra a janela antes.
cafe-karsk=O café acorda, a vodka discorda. Não deixe a briga ir longe.
lonkero=Foi feito para a Olimpíada de 1952. Beber rápido nunca virou modalidade.
sbiten=Mel e especiarias contra o frio. O casaco agradece a ajuda.
cafe-raf=Café tão cremoso que quase pede colher.
torta-de-maca-polonesa=Tem gosto de torta, mas não ponha vela em cima.
cachorro-louco=O nome é cachorro louco: late, morde e tem pimenta. Um só, e na coleira.
froccs=Metade vinho, metade água com gás. A Hungria já fez a conta por você.
rakomelo=Mel, canela e fogo longe. Beba morno e vá dormir quentinho.
frappe-grego=É espuma, café e uma tarde inteira para um copo só.
limonana=O nome já é a receita: limão com “nana”, hortelã em árabe. Falta só a sombra.
arak-com-limonada=Ficou branco de susto quando viu a água. Você, abrace a água.
cha-de-menta-marroquino=Servido do alto, com classe. Treine em cima da pia.
cha-karak=Chá com leite e cardamomo. Uma xícara e a conversa rende uma hora.
dawa=Quer dizer remédio, mas não tem receita médica nem bula. Vá com calma.
springbokkie=É da cor do time. A torcida pode gritar, o copo não precisa repetir.
dom-pedro=Não é o do grito. Independência aqui é escolher a hora de parar.
rock-shandy=Não toca rock, mas faz barulho de bolha.
chapman=Tem tanta coisa no copo que parece festa com lista de convidados.
bissap=Vermelho de flor. Cuidado: a camisa branca não acha graça.
cafe-touba=Café com pimenta: acorda você e o vizinho.
gnamakoudji=Se conseguiu falar o nome, já merece o copo. O gengibre faz o resto.
limonada-indiana=Doce, salgada e azeda. Indecisa, mas simpática.
lassi-de-rosas=Buquê que se bebe. Economiza o vaso.
leite-dourado=Vale ouro no copo e dá trabalho na toalha: cúrcuma mancha.
chai-latte=Chai já quer dizer chá. Você pediu chá e veio com perfume.
lassi-de-manga=Manga com iogurte. A avó que proibia manga com leite foi avisada.
sabai-sabai=Quer dizer relaxe. Não quer dizer desmaie.
siam-sunray=Raio de sol com pimenta. Refresca de um lado e queima do outro.
leite-rosa-tailandes=Rosa, doce e sem álcool: o aniversário cabe no copo.
cha-tailandes=Laranja de nascença. Não é filtro da foto.
cafe-vietnamita-com-ovo=Faltou leite, usaram ovo e virou sucesso. Improviso nota dez.
cafe-com-sal=Finalmente quem trocou o açúcar pelo sal acertou.
cafe-vietnamita=O leite condensado espera no fundo. Mexa, que ele é tímido.
teh-tarik=É chá que faz ginástica: seis puxadas e pronto.
bandung=Tão rosa que combina com qualquer festa e nenhuma ressaca.
jungle-bird=Pássaro da selva com rum. Se começar a piar, chame a carona.
yuenyeung=Não decidiu entre café e chá? Hong Kong também não.
sago-t-gulaman=É bebida que se mastiga. Avise os dentes.
jamu-de-curcuma=Amarelo que acorda até a língua. Guarde a camisa branca.
makgeolli-com-mel=É branquinho feito leite, mas não é leite. O gato já percebeu.
makgeolli-com-morango=Parece vitamina e não é. Trate como adulto.
dalgona=Bata até o braço cansar. O café e a academia vêm juntos.
leite-de-banana-coreano=Gosto de lancheira, para qualquer idade.
leite-de-morango-coreano=Bonito demais para mexer. Mexa mesmo assim.
hwachae-de-melancia=É salada de frutas que caiu no refrigerante e gostou.
soju-com-cerveja=O soju parece água. Não é: a água é a do outro copo.
soju-com-leite-fermentado=Gosto de infância, teor de adulto. Não se engane pelo potinho.
soda-de-melao-com-sorvete=Verde, com sorvete e cereja. Parece desenho e se bebe de verdade.
tamagozake=É saquê com ovo para noite fria. Gripe mesmo se resolve com cama e médico.
cassis-com-laranja=O cassis fica embaixo, quieto. Quando sobe, já é tarde: vá devagar.
chuhai-de-toranja=Leve, gelado e fácil demais. O fácil é o perigo.
milhao-de-dolares=O nome é milionário. A carona custa bem menos que a multa.
saketini=Saquê com gin: calma de um lado, pressa do outro. Fique com a calma.
yuzu-highball=O yuzu é um limão que estudou fora.
highball-de-umeshu=Ameixa com bolhas. Deixe as bolhas subirem e a voz não.
chuhai-de-limao=Limão, gelo e gás. Se parece limonada, conte como drink.
matcha-latte-gelado=Verde assim só gramado de estádio. E este não tem álcool nem juiz.
bamboo=O bambu verga e não quebra. Você, beba água para não vergar.
japanese-slipper=Slipper é chinelo. Quando não achar o par, é hora de dormir.
highball-de-whisky=Pouco whisky e muita bolha. A proporção já ensina.
lava-flow=A lava sobe pela borda. Você fica embaixo, na sombra.
cha-com-leite-e-bolinhas=O canudo é largo porque as bolinhas não aceitam aperto.
queen-s-park-swizzle=Copo suando, você descansando. Mantenha assim.
trinidad-sour=Usa como dose o que os outros usam em gotas. Coragem uma vez só.
ayran=Iogurte, água e sal. O churrasco pede e o estômago agradece.
painkiller=Chama analgésico e não é. Não misture bebida com remédio.
baby-guinness=Parece cerveja de boneca e é licor. O tamanho engana.
tipperary=Diz a música que é longe. Vá de carona.
irish-coffee=Café, whisky e creme: um acorda, outro derruba, o terceiro disfarça.
ti-punch=Ti é “pequeno” em crioulo. O punch, não.
singapore-sling=Tem oito coisas no copo e parece suco. Desconfie dos simpáticos.
black-russian=É russo no nome e nasceu na Bélgica. Viaje na história, não na dose.`.split('\n').map(l=>{const i=l.indexOf('=');return[l.slice(0,i),l.slice(i+1)]}));
let ultimaP='';
const piada=r=>{const um=l=>{const v=l.filter(x=>x!=ultimaP);return ultimaP=(v.length?v:l)[Math.random()*(v.length||l.length)|0]};const pp=PPAIS[(r.orig||r).id];if(pp&&pp!=ultimaP&&Math.random()<.6)return ultimaP=pp;if(!comAlc(r)){const z=PZEROI.filter(([f])=>f(r)).flatMap(x=>x[1]);return um(z.length&&Math.random()<.6?z:PZERO)}if(PIADAS[0][0](r))return um(PIADAS[0][1]);const l=PIADAS.slice(1).filter(([f])=>f(r)).flatMap(x=>x[1]);return um(l.length&&Math.random()<.75?l:PQUALQUER)};
