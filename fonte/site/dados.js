// Catálogo de bebidas e complementos, receitas e leitura do preparo
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const norm=s=>{s=String(s).toLowerCase().trim();return/[^\x00-\x7f]/.test(s)?s.normalize('NFD').replace(/[\u0300-\u036f]/g,''):s};
const slug=s=>norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
// "# Categoria"; depois: id | nome do tipo | cor | desenho | teor | marcas "Nome#cor do rótulo". Quem não tem marcas aparece só pelo nome.
const BEB=`# Whisky
whisky|Whisky|#b8641f|q|40|Red Label#d3202c,Black Label#1c1c22,Double Black#3a3a42,Gold Label#e0b040,Jack Daniel's#17171a,Jim Beam#f3ead2,Ballantine's#e6d9a8,Chivas Regal#b9a36a,Old Parr#8a4b22,Buchanan's#2f5a3a,White Horse#f7f7f2,Jameson#2f7a4a,Passport#3c8a4a,Teacher's#e8a72c,Grant's#c9d3dd,Natu Nobilis#b03a2a,Bell's#e9dfc0,Maker's Mark#c02222,Bulleit#f08a2c,Wild Turkey#d9b26a,Glenfiddich#3f6b4f,Macallan#efe6d0,Blue Label,Green Label,Johnnie Walker Blonde,Gentleman Jack,Old Eight,Old Star,Drury's,Wall Street,Dewar's,J&B,Cutty Sark,The Famous Grouse,Monkey Shoulder,The Glenlivet,Royal Salute,Woodford Reserve,Four Roses,Union,Lamas,Old Cesar 88,Blend Seven,Canadian Club,Crown Royal,Tullamore Dew,Bushmills,Suntory Toki,Laphroaig,Talisker,Lagavulin,The Singleton,Aberfeldy,Black & White,VAT 69,Mansion House
whiskymel|Whisky com mel ou sabor|#d98a1f|q|35|Jack Daniel's Honey#f2b632,Jack Daniel's Fire#d8321e,Jack Daniel's Apple#5aa83a,Jim Beam Honey#f4c95a,Ballantine's Brasil#7cc142,Fireball#e2401f,Old Star Mel,Old Star Maçã Verde,Passport Honey,Ballantine's Passion,Jim Beam Apple,Jim Beam Peach,Jack Daniel's Blackberry
# Vodka
vodka|Vodka|#bfe0ee|b|40|Smirnoff#d3202c,Absolut#2f62c8,Orloff#c8382c,Skyy#1f58c8,Grey Goose#8fb4d8,Cîroc#3a62c0,Ketel One#1f2a44,Belvedere#e7eef5,Stolichnaya#d8262c,Natasha#e05a7a,Balalaika#c02a3a,Askov#e8472c,Kovak#3a4a9a,Eristoff#22222a,Tito's,Wyborowa,Finlandia,Crystal Head,Intencion Vodka,Leonoff,Roskoff,Raiska,Slova,Absolut Vanilia,Absolut Citron,Absolut Mango,Barkov,Skarloff,Perestroika,Kriskof,Pastoff,Bols Vodka,Smirnoff Black,Cristal Vodka,Nemiroff,Zubrowka,Three Olives,Elyx
# Gin
gin|Gin|#8fd0c4|q|42|Tanqueray#d3202c,Tanqueray Sevilla#ff8a2a,Bombay Sapphire#2a7ad0,Beefeater#d8262c,Beefeater Pink#f48aa8,Gordon's#f2d22c,Gordon's Pink#f58aac,Hendrick's#26262c,Seagers#2f9a6a,Rock's#3a6ad0,Eternity#7a4ab0,Theros#c9a04a,Intencion#e85a8a,Bulldog#1c1c22,Amázzoni,BEG,Arapuru,O'Gin,HYPE,Apogee,YVY,Virga,Bosford,Bosford Rose,Larios,Roku,The Botanist,Monkey 47,Nordés,Plymouth,Gintudo,Becosa,Ondina,Star of Bombay,Seagram's,Malfy,Aviation Gin,Queen Royale,Gin Mare,Bombay Bramble
steinhager|Steinhäger|#e6ecec|b|38|Becosa Steinhäger,Schlichte,Kosten,Schuss
genebra|Genebra|#ece8d0|q|38|Zora Genebra,Bols Genever
ginsem|Gin sem álcool|#d8ece6|q|0|Tanqueray 0.0,Gordon's 0.0
# Cachaça
cachaca|Cachaça|#e9d28a|b|40|51#d3202c,Velho Barreiro#c89a3a,Ypióca#f0c838,Pitú#d8302a,Sagatiba#2f7ad0,Salinas#b8802a,Seleta#c22a2a,Leblon#3a8a5a,Caninha 61#2a5ab0,São Francisco#d8a23a,Corote#4ab0e0,Weber Haus,Espírito de Minas,Saliníssima,Nega Fulô,Santo Grau,Princesa Isabel,Yaguara,Cabaré,Meu Garoto (jambu),Germana,Boazinha,Vale Verde,Claudionor,Magnífica,Companheira,Bylaardt,Anísio Santiago,Serra Limpa,Matuta,Coqueiro,Sapupara,Jamel,Tatuzinho,Oncinha,Praianinha,Pedra 90,Caninha 29,Três Fazendas,Castelhana,Cana Boa,São Jorge,Terra Brazilis,Merlet,Marumby,Janaína,Havana de Salinas,Vila Velha,Chora Rita,51 Reserva,Pirassununga,Da Quinta,Gouveia Brasil,Maria Izabel,Engenho São Luiz,Avuá,Novo Fogo,Kariri,Kariri Ouro
# Do Brasil
cach_sab|Cachaça com mel ou sabor|#d8a040|b|25|Busca Vida,Xiboquinha,Baianinha,Santa Dose,51 Assinatura Jambu
tiquira|Tiquira|#ece6f4|b|40|Guaaja
fogop|Licor Fogo Paulista|#c8782a|q|35|
raizes|Raízes amargas|#5a3418|q|38|Brasilberg,Paratudo,Boonekamp,Raiz Amarga
catuaba|Catuaba|#8b1f3f|b|14|Catuaba Selvagem#e8b030
jurubeba|Vinho de jurubeba|#5a1a20|b|15|Jurubeba Leão do Norte
jurupinga|Vinho licoroso|#e0b860|b|16|Jurupinga
jabu_l|Licor de jabuticaba|#3a1230|b|18|
jenip_l|Licor de jenipapo|#8a5a2a|b|18|
pequi_l|Licor de pequi|#e8c030|b|20|
docel_l|Licor de doce de leite|#c08a58|q|16|Stock Gold Doce de Leite,Gran Arthurium Doce de Leite
banana_l|Licor de banana|#f0d870|b|17|Bananazinha,Bols Banana
chopv|Chope de vinho|#7a1a3a|b|5|
hidromel|Hidromel|#e8b840|b|12|
# Rum
rum|Rum branco|#dfe9ee|b|38|Bacardi Carta Blanca#1c1c22,Montilla Carta Cristal#9ac4dc,Havana Club 3 Años#e8d8a0,Bacardi Superior,Havana Club Blanco,Rum Intencion,Porto Santo,Flor de Caña Blanco,Plantation 3 Stars,Ron Barceló Blanco
rumouro|Rum ouro|#c9822f|q|38|Bacardi Carta Oro#e8b23a,Montilla Carta Ouro#d8a02a,Havana Club 7 Años#8a2a22,Captain Morgan#c22a2a,Bacardi Reserva Ocho,Appleton Estate,Mount Gay,Flor de Caña,Ron Barceló,Cacique,Brugal,Sailor Jerry,Bacardi Spiced
rumescuro|Rum escuro|#5a2a12|q|40|Kraken,Zacapa,Myers's,Goslings,Diplomático,Angostura Rum,Bumbu,Matusalem,Havana Club Selección
coco_l|Rum de coco|#f4f1ea|b|21|Malibu#e2632c
# Tequila
tequila|Tequila|#e6c04f|q|38|Jose Cuervo Ouro#e8b030,Jose Cuervo Prata#c8d4dc,Sauza#d8302a,1800#8a6a3a,Patrón#4aa05a,Don Julio#efe6d0,El Jimador#c8382c,Olmeca,Espolòn,Herradura,Casamigos,Camino Real,Cazadores,El Charro,Tezón,Milagro,Clase Azul,Corralejo
mezcal|Mezcal|#ece4cc|q|42|400 Conejos,Montelobos,Del Maguey
pisco|Pisco|#eef0e0|b|40|Capel,Alto del Carmen,BarSol
# Conhaque
conhaque|Conhaque e brandy|#94431a|q|38|Dreher#d3202c,Domecq#c89a3a,Presidente#e0b040,São João da Barra#2f7a4a,Hennessy#efe0c0,Rémy Martin#3a5a3a,Macieira#c8382c,Palhinha,Martell,Courvoisier,Osborne,Commel,Chanceler,Democrata,Fundador,Carlos I,Camus,St-Rémy,Torres
# Saquê e soju
sake|Saquê|#d6e6da|b|15|Jun Daiti#d3202c,Azuma Kirin#3a6ad0,Thikará#22222a,Hakushika#e8d8a0,Gekkeikan,Sho Chiku Bai,Fuji,Ozeki,Thikará Gold,Daiginjo Hakutsuru
soju|Soju|#7cc48a|b|14|Jinro#3a9a5a,Chum Churum#5ab0d0,Good Day#f48aa8,Chamisul,Saero
shochu|Shochu|#eef2ec|b|25|iichiko
umeshu|Vinho de ameixa (umeshu)|#e0b870|q|12|Choya
baijiu|Baijiu|#eef0ea|b|52|
makg|Makgeolli|#f4ecd4|b|6|
# Licores
laranjal|Licor de laranja|#f2a33a|q|38|Cointreau#e8622a,Grand Marnier#c22a2a,Triple Sec Stock#f0a83a,Bols Triple Sec,Curaçau Laranja Stock,Combier
cafe_l|Licor de café|#4a2413|b|20|Kahlúa#e8b030,Tia Maria#c8382c,Stock Café,Bols Coffee,Mr Black
irlandes|Licor cremoso|#b98d68|q|17|Baileys#5a7a3a,Amarula#e8a72c,Ballena#e85a8a,Sheridan's,Carolans,Mozart Chocolate,Stock Gold,Licor 43 Chocolate
amaretto|Amaretto|#a4521b|q|28|Disaronno#e8d0a0,Amaretto Dell'Orso#8a2a22
l43|Licor 43|#f2c230|q|31|
jager|Licor de ervas|#2f5a35|q|35|Jägermeister#e8822a
cacau_l|Licor de cacau|#5a2f1a|b|20|Bols Cacao,Stock Cacau
blue|Curaçau azul|#1f7fe0|b|24|Curaçau Stock#f2f2f2,Bols Blue#2a5ac8
pessegol|Licor de pêssego|#f7b06a|b|20|Bols Peach,Stock Pêssego,Peachtree
menta_l|Licor de menta|#23a565|b|24|Bols Menta,Stock Menta,Palhinha Menta
cassis|Licor de cassis|#5e1440|b|15|Bols Cassis
amora_l|Licor de amora|#4a1238|b|18|
limoncello|Limoncello|#f4e04a|b|27|Villa Massa
flor_s|Licor de flor de sabugueiro|#eef0c0|q|20|St-Germain
maras|Licor maraschino|#f2f0ea|b|32|Luxardo Maraschino
avela_l|Licor de avelã|#a8703a|b|20|Frangelico,Nocello
drambuie|Licor de whisky e mel|#c8862a|q|40|Drambuie
galliano|Licor de anis e baunilha|#f0d020|b|42|Galliano
absinto|Absinto|#9cc070|b|60|Père Kermann's,Absinto Lautrec
chartreuse|Chartreuse|#a8c048|b|55|
benedictine|Licor Bénédictine|#c88830|b|40|
melao_l|Licor de melão|#8ad840|b|20|Midori#4ab030
damasco_l|Licor de damasco|#e8983c|b|24|
cereja_l|Licor de cereja|#8a1428|b|24|Cherry Heering
fram_l|Licor de framboesa|#7a1238|b|16.5|Chambord,Bols Raspberry
mor_l|Licor de morango|#e03850|b|18|Fragoli,Stock Morango
maca_l|Licor de maçã verde|#8cd040|b|18|Stock Maçã Verde,Bols Sour Apple
marac_l|Licor de maracujá|#f0a821|q|20|
lichia_l|Licor de lichia|#f4d8d8|q|20|
choc_l|Licor de chocolate|#4a2414|q|18|
geng_l|Licor de gengibre|#d8b070|q|25|
violeta|Licor de violeta|#8a6ac8|b|20|
becher|Becherovka|#d8c060|q|38|
kirsch|Kirsch (aguardente de cereja)|#eef0ec|b|40|
slivo|Aguardente de ameixa|#e8d8a0|q|42|Rakija,Slivovitz
beirao|Licor Beirão|#c88030|q|22|
ginja|Ginja|#6a1020|q|20|
licovo|Licor de ovos (advocaat)|#f4cc50|b|15|
pimdram|Licor de pimenta-da-jamaica|#5a2c14|q|22|
falernum|Falernum|#e8dca0|b|11|
# Vermutes e amargos
aperol|Aperol|#ff7a1f|b|11|
campari|Campari|#d0142c|b|25|
fiero|Aperitivo de laranja|#f0502a|b|15|Martini Fiero,Select,Aperitivo 1953
cynar|Cynar|#7a3a1a|b|16|
fernet|Fernet|#3a2a1a|b|39|Fernet-Branca#2a5a9a
rosso|Vermute tinto|#7c1a26|b|15|Martini Rosso#d3202c,Cinzano Rosso#2a4aa0,Contini Tinto#c8a03a,Carpano Classico,Punt e Mes,Martini Riserva,Gancia Rosso
bianco|Vermute branco doce|#ece6b8|b|15|Martini Bianco#3a8ac0,Cinzano Bianco#d3202c,Contini Branco#e0c860
seco|Vermute seco|#d9dfa8|b|18|Martini Extra Dry#4a9a5a,Noilly Prat#e8d8a0
lillet|Aperitivo de vinho branco|#efe6b0|b|17|Lillet Blanc
bitter|Bitter aromático|#6d3216|b|44|Angostura#f2c838
# Do mundo
amaro|Amaro italiano|#5a2a14|q|29|Averna,Montenegro,Ramazzotti,Amaro Nonino
sambuca|Sambuca|#f2f2ee|b|38|Molinari
grappa|Grappa|#eef0e6|b|40|Grappa Nonino,Grappa Nardini
pastis|Pastis e licor de anis|#e8e0a0|b|45|Ricard,Pernod,Anis del Mono
arak|Arak e ouzo|#f0f2ee|b|45|Ksarak,Ouzo 12
calvados|Calvados|#d8a050|q|40|Boulard,Père Magloire
aquavit|Aquavit|#f0eccc|b|42|Linie,Aalborg
pimms|Pimm's|#a83a20|q|25|
southern|Licor de whiskey com pêssego|#c87830|q|35|Southern Comfort
genc|Licor de genciana|#e8d838|q|20|Suze
# Vinho e espumante
tinto|Vinho tinto|#6d1030|b|13|Pérgola#c8a03a,Quinta do Morgado#d3202c,Sangue de Boi#e8d8a0,Chapinha#c22a5a,Casillero del Diablo#1c1c22,Concha y Toro Reservado#efe6d0,Santa Helena#c89a3a,Country Wine,Santa Carolina,Gato Negro,Miolo Seleção,Aurora,Periquita,Cantina da Serra,Almadén,Miolo Reserva,Salton Classic,Mioranza,Campo Largo,Canção,Galiotto,Dom Bosco,Marcus James
branco|Vinho branco|#e5dc8c|b|12|Liebfraumilch#3a6ad0,Pérgola Branco#e8d8a0,Casillero Branco#1c1c22,Casal Garcia,Santa Carolina Branco,Aurora Branco,Almadén Branco,Miolo Branco,Galiotto Branco
rose|Vinho rosé|#f4a0a0|b|12|
espumante|Espumante|#efd98a|b|11.5|Chandon#c89a3a,Salton#2a5a4a,Aurora Moscatel#e8b8a0,Freixenet#1c1c22,Veuve Clicquot#f0a020,Garibaldi,Miolo Cuvée,Casa Valduga,Rio Sol,Peterlongo,Moët & Chandon,Mumm,Georges Aubert,Terranova,Cordon Negro,Zonin Prosecco,Lambrusco
sidra|Sidra|#e8c860|b|5|Sidra Cereser#3a8a4a
porto|Vinho do Porto|#6a1428|b|19.5|
xerez|Xerez|#e0b860|b|15|Tio Pepe#c8a040
madeira|Vinho Madeira|#b06830|b|19|
espsem|Espumante sem álcool|#efe0a0|b|0|
# Cerveja
cerveja|Cerveja|#f0b429|b|5|Heineken#2f8a3a,Skol#f2c22c,Brahma#d3202c,Antarctica#2a5ac0,Original#e8d088,Budweiser#d8262c,Corona#efe0a0,Stella Artois#c22a2a,Amstel#d83a2a,Spaten#3a7a4a,Itaipava#e84a2a,Eisenbahn#1c1c22,Devassa#e8822a,Sol,Estrella Galicia,Bohemia,Império,Petra,Tiger,Beck's,Blue Moon,Michelob Ultra,Kaiser,Crystal,Skol Puro Malte,Brahma Duplo Malte,Coronita,Heineken Silver,Lokal,Glacial,Nova Schin,Cabaré Cerveja,Baden Baden,Patagonia,Colorado,Peroni,Praya,Therezópolis,Serramalte,Polar,Nortenha,Cerpa,Tijuca
cervpreta|Cerveja preta|#2a140c|b|5|Guinness,Caracu,Malzbier Brahma,Xingu,Baden Baden Stout,Murphy's,Malzbier Therezópolis
cervtrigo|Cerveja de trigo|#f0d080|b|5|Hoegaarden,Paulaner,Erdinger,Franziskaner,Eisenbahn Weizenbier
cervipa|Cerveja IPA|#d88a30|b|6|Colorado Indica,Lagunitas,Goose Island IPA,Eisenbahn IPA
cervsem|Cerveja sem álcool|#f0c04a|b|0|Heineken 0.0,Brahma 0.0,Budweiser Zero,Corona Cero,Estrella Galicia 0.0,Itaipava 0.0,Skol Zero
kvass|Kvass|#8a4c20|b|1|
# Ice e prontas
ice|Bebida ice|#dfeef2|b|5|Smirnoff Ice#d3202c,51 Ice#3a9ad0,Cabaré Ice#c22a5a,Skol Beats Senses#2a5ad0,Skol Beats GT#4ac0a0,Xeque Mate#e8b030,Mike's,Askov Ice,Beats Red Mix,Isla Hard Seltzer,Balada Ice,Balalaika Ice,Contini Ice,Syn Ice,Leonoff Ice,Mike's Hard Lemonade,Beats Tropical,Beats Green Mix,Askov Mix,Schweppes Mixed Gin Tônica,Schweppes Mixed Gin Tônica Pink,Schweppes Mixed Spritz,Schweppes Mixed Vodka Citrus,Schweppes Mixed Caipivodka Maracujá,Crystal Ice Caju,Smirnoff Ultra,Vanfall Aura Maçã Verde,Verace Gimbrado
pronto|Coquetel pronto de sabor|#f0a0c0|b|13|Corote Tutti-frutti,Corote Morango,Corote Blueberry,Corote Menta,Corote Limão,Corote Combo Gin Melancia,Corote Combo Gin Tropical,Corote Combo Whisky,Corote Combo Vodka,Corote Combo Rum Piña,Corote Combo Rum Cherry,Invictus Gin Melancia,Invictus Gin Morango e Pêssego`;
const COM=`# Energéticos
energetico|Energético|#3d7bf0|e|0|Red Bull#2a4ab8,Red Bull sem açúcar#7ab8e0,Red Bull Tropical#f2c22c,Red Bull Melancia#e83a4a,Red Bull Coco e Açaí#f0f0ee,Monster#2a2a30,Monster Mango Loco#3aa0d8,Monster Ultra#eceff2,Monster Melancia#e84a5a,Baly Tradicional#2a62d0,Baly Melancia#e8384a,Baly Maçã Verde#7cc142,Baly Tropical#f2a22c,Baly Coco e Açaí#8a4ab0,Baly Morango e Pêssego#f58a8a,TNT#d3202c,Fusion#e8622a,Vibe#4ab04a,Extra Power#f2d22c,Red Bull Zero,Red Bull Pitaya,Red Bull Maçã,Red Bull Amora,Red Bull Pomelo,Red Bull Nectarina,Red Bull Melão,Red Bull Cereja e Baunilha,Monster Pacific Punch,Monster Ultra Violet,Monster Absolutely Zero,Baly Amora e Hortelã,Baly Bergamota,Baly Chá-mate com Limão,Baly Zero,TNT Tropical,TNT Pêssego,TNT Focus Berry,Flying Horse,Flying Horse Manga,Burn,Celsius,Monster Khaos,Red Bull Frutas Vermelhas,Red Bull Cereja e Frutas Silvestres,Baly Limão,Baly Jabuticaba,Baly Frutas Vermelhas,TNT Juice Tropical Vibes,TNT Melancia,Monster Pipeline Punch,Monster Pêssego,Furioso Tangerina e Limão,Raize
# Refrigerantes
cola|Refrigerante de cola|#5a1a16|l|0|Coca-Cola#d3202c,Coca-Cola Zero#22222a,Pepsi#2a4ac0,Pepsi Black#1c1c22,Pepsi Twist,IT! Cola,Ice Cola,Coca-Cola Café,Bioleve Zero Cola
guarana|Guaraná|#2f9e58|l|0|Guaraná Antarctica#2f9e48,Kuat#4ab04a,Guaraná Dolly#7cc142,Guaraná Zero,Guaraná Jesus,Fanta Guaraná,Guaraná Fruki,Guaraná Mineiro,Baré,Cotuba,Mate Couro,Mineirinho,Guaraná Taí,Goianinho,Guaraná Pureza,Marajá,Dydyo,Guaraná Zero Dolly,Guaraná Antarctica com Fibras
soda|Refrigerante de limão|#9ad04a|l|0|Sprite#3aa04a,Soda Antarctica#a8d84a,H2OH! Limão#c8e87a,7UP,Fys Limão,H2OH! Limoneto,Sprite Zero,Soda Limonada
fanta|Refrigerante de laranja|#ff8f1f|l|0|Fanta Laranja#ff8a1f,Sukita#f8a02a,Fanta Laranja Zero,Crush,Fanta Maracujá
fantauva|Refrigerante de uva|#7a3a9a|l|0|Fanta Uva#7a3a9a,Sukita Uva#9a4ab0,Grapette,Fanta Uva Zero
citrus|Refrigerante cítrico|#f2d24a|l|0|Schweppes Citrus#f2d24a,Bioleve Zero Citrus,Fys Pomelo
tubaina|Tubaína|#c8622a|l|0|Itubaína#c8322a,Turbaína Ferráspari,Tubaína Funada,Tubaína Conquista
cajuina|Cajuína|#e0b050|l|0|Cajuína São Geraldo
guaranat|Guaraná natural|#b87838|c|0|Guaraviton,Guaravita,Guaracamp
# Tônica, água e gás
tonica|Água tônica|#e3d54c|l|0|Schweppes Tônica#f2d83a,Antarctica Tônica#2a7ac0,Tônica zero#c8d4dc,Fever-Tree Tônica,Schweppes Tônica Zero,FYS Tônica,Schweppes Tônica Pink,Schweppes Tônica Rosé#f2a0b0,Schweppes Tônica Limão com Sal,Schweppes Gold Zero,St. Pierre Pink Lemonade,St. Pierre Tônica,Riverside Tônica,Riverside Ginger,Wewi Tônica Rosé,FYS Tônica Limão-siciliano,Vittal Tônica Limão
gingerale|Ginger ale|#d9a441|l|0|Schweppes Ginger Ale#b8862a
gingerbeer|Ginger beer sem álcool|#d8b060|l|0|Fever-Tree Ginger Beer,Gengibirra Cini,Schweppes Ginger Beer
kombucha|Kombucha|#e0a050|b|0|
gas|Água com gás|#a9d6ee|l|0|Crystal com Gás,São Lourenço com Gás,Perrier,Crystal Sparkling Limão,Crystal Sparkling Tangerina,Blub Limão,Blub Tangerina,Blub Frutas Vermelhas,HHO
aguacoco|Água de coco|#cfe8d4|c|0|
# Gelos
gelo_coco|Gelo de coco|#f4f7f2|u|0|
gelo_sab|Gelo saborizado|#f2a0b0|u|0|Gelo de maracujá#f6b52e,Gelo de melancia#f0566a,Gelo de morango#ea3a52,Gelo de maçã verde#8ccf4a,Gelo de limão#c6e070,Gelo de abacaxi#f7dc5a,Gelo de frutas vermelhas#a82a5a,Gelo de laranja,Gelo de uva,Gelo de pêssego,Gelo de pitaya,Gelo de tangerina,Gelo de manga,Gelo de kiwi,Gelo de cereja,Gelo de blueberry,Gelo de framboesa,Gelo de açaí,Gelo de goiaba,Gelo de caju,Gelo de acerola,Gelo de limão com sal,Gelo de hortelã,Gelo de gengibre,Gelo de hibisco,Gelo de guaraná,Gelo de tutti-frutti,Gelo de café,Gelo tropical,Gelo de lichia,Gelo de jabuticaba,Gelo de cajá,Gelo de graviola,Gelo de pink lemonade,Gelo de limão-siciliano,Gelo de cranberry,Gelo de chocolate,Gelo de romã,Gelo de melão
# Frutas
limao|Limão|#7cc142|r|0|
siciliano|Limão-siciliano|#f8dc3a|r|0|
laranja|Laranja|#ff9a1f|r|0|
tangerina|Tangerina|#ff7f1a|r|0|
toranja|Toranja|#f77a62|r|0|
maracuja|Maracujá|#f0a821|r|0|
morango|Morango|#e8293d|f|0|
abacaxi|Abacaxi|#f2c230|f|0|
melancia|Melancia|#ee4458|r|0|
melao|Melão|#cfe08a|f|0|
mamao|Mamão|#f88a38|f|0|
abacate|Abacate|#6a9a38|f|0|
kiwi|Kiwi|#84b63a|r|0|
uva|Uva|#6f2a80|f|0|
manga|Manga|#ffb02e|f|0|
maca|Maçã|#d62f35|f|0|
macav|Maçã verde|#8cc63f|f|0|
pera|Pera|#c3cf4a|f|0|
pessego|Pêssego|#f9a35f|f|0|
caju|Caju|#f4702a|f|0|
banana|Banana|#f7d749|f|0|
goiaba|Goiaba|#ee7a7a|f|0|
acerola|Acerola|#d8262c|f|0|
amora|Amora|#4a1a4a|f|0|
framboesa|Framboesa|#d82a5a|f|0|
mirtilo|Mirtilo|#3a4a9a|f|0|
cereja|Cereja|#b0142a|f|0|
lichia|Lichia|#e06a7a|f|0|
jabuticaba|Jabuticaba|#2a1430|f|0|
pitaya|Pitaya|#e02a8a|f|0|
graviola|Graviola|#6a9a4a|f|0|
caja|Cajá|#f0b020|f|0|
coco|Coco|#8a5a3a|f|0|
ameixa|Ameixa|#5a1a40|f|0|
figo|Figo|#5a3060|f|0|
roma|Romã|#c02038|f|0|
carambola|Carambola|#e8d040|f|0|
pitanga|Pitanga|#e03020|f|0|
cupuacu|Cupuaçu|#e8dcc0|f|0|
tamarindo|Tamarindo|#8a5030|f|0|
seriguela|Seriguela|#e07020|f|0|
umbu|Umbu|#b8c860|f|0|
limacravo|Limão-cravo|#f08a28|r|0|
mangaba|Mangaba|#e8d060|f|0|
bacuri|Bacuri|#e8c850|f|0|
jambo|Jambo|#c8204a|f|0|
physalis|Physalis|#f0a020|f|0|
acai|Açaí|#4a1a50|j|0|
pepino|Pepino|#5aa04a|r|0|
# Polpas congeladas
p_morango|Polpa de morango|#e8293d|j|0|
p_maracuja|Polpa de maracujá|#f0a821|j|0|
p_abacaxi|Polpa de abacaxi|#f2c230|j|0|
p_manga|Polpa de manga|#ffb02e|j|0|
p_acerola|Polpa de acerola|#d8262c|j|0|
p_goiaba|Polpa de goiaba|#ee7a7a|j|0|
p_caju|Polpa de caju|#f4a04a|j|0|
p_caja|Polpa de cajá|#f0b020|j|0|
p_cupuacu|Polpa de cupuaçu|#e8dcc0|j|0|
p_graviola|Polpa de graviola|#f2f0e0|j|0|
p_fv|Polpa de frutas vermelhas|#b82048|j|0|
p_yuzu|Purê de yuzu|#f4e060|j|0|
# Sucos e chás
s_laranja|Suco de laranja|#ffa51f|c|0|
s_abacaxi|Suco de abacaxi|#f7d23e|c|0|
s_cranberry|Suco de cranberry|#c81f3c|c|0|
s_uva|Suco de uva|#5d2170|c|0|
s_tomate|Suco de tomate|#d93a22|c|0|
s_pessego|Suco de pêssego|#f9b266|c|0|
s_maca|Suco de maçã|#e0b84a|c|0|
s_caju|Suco de caju|#f0b860|c|0|
s_maracuja|Suco de maracujá|#f4b030|c|0|
s_tangerina|Suco de tangerina|#ff8a28|c|0|
s_toranja|Suco de toranja|#f48a78|c|0|
s_manga|Suco de manga|#ffb838|c|0|
s_goiaba|Suco de goiaba|#ee8080|c|0|
s_acerola|Suco de acerola|#e84a30|c|0|
s_graviola|Suco de graviola|#f4f2e4|c|0|
s_limao|Suco de limão pronto|#d8e890|c|0|
s_melancia|Suco de melancia|#f0566a|c|0|
s_fv|Suco de frutas vermelhas|#b82048|c|0|
s_pera|Suco de pera|#e0dc98|c|0|
s_roma|Suco de romã|#b01838|c|0|
s_caja|Suco de cajá|#f4b030|c|0|
s_uvab|Suco de uva branca|#dce0a0|c|0|
caldo|Caldo de cana|#c0c058|c|0|
s_po|Suco em pó|#ff9a4a|j|0|Tang#ff8a1f,Clight#4ab0e0,Mid#f2c22c
gelatina|Gelatina em pó|#f04868|j|0|
cha|Chá preto|#a5551f|j|0|
mate|Chá mate|#8a6a2a|c|0|Matte Leão#e8822a
hibisco|Chá de hibisco|#b01a4a|j|0|
cha_v|Chá verde|#b8c060|j|0|
chag_l|Chá gelado de limão|#c88a3a|c|0|Leão Limão,Lipton Limão
chag_p|Chá gelado de pêssego|#d8924a|c|0|Leão Pêssego,Lipton Pêssego
camomila|Chá de camomila|#e8d070|j|0|
matcha|Matcha|#90b040|j|0|
ervam|Erva-mate|#6a8a3a|j|0|
cafe|Café pronto|#4b2716|j|0|
cafesol|Café solúvel|#4a2816|j|0|
# Xaropes e doces
grenadine|Xarope de groselha|#d3173d|b|0|Groselha Milani#d3202c,Monin Grenadine#8a1a2a,Groselha Asteca
x_maca|Xarope de maçã verde|#8ccf3a|b|0|
x_morango|Xarope de morango|#e83a52|b|0|
x_gengibre|Xarope de gengibre|#d9ac68|b|0|
x_blue|Xarope de curaçau azul|#2a86e0|b|0|
x_fv|Xarope de frutas vermelhas|#c02048|b|0|
x_maracuja|Xarope de maracujá|#f4b030|b|0|
x_coco|Xarope de coco|#f2f0ea|b|0|
x_capim|Xarope de capim-limão|#c8d870|b|0|
x_baunilha|Xarope de baunilha|#e8d8a8|b|0|
x_orgeat|Xarope de amêndoas (orgeat)|#efe4d0|b|0|
x_caramelo|Xarope de caramelo|#b86a28|b|0|
x_pessego|Xarope de pêssego|#f8a860|b|0|
x_tanger|Xarope de tangerina|#ff8a28|b|0|
x_canela|Xarope de canela|#a85a28|b|0|
x_rosas|Xarope de rosas|#f07898|b|0|
x_lichia|Xarope de lichia|#f4c8cc|b|0|
x_melancia|Xarope de melancia|#f0465a|b|0|
x_sicil|Xarope de limão-siciliano|#f8e04a|b|0|
x_frambo|Xarope de framboesa|#d82a5a|b|0|
x_cereja|Xarope de cereja (amarena)|#8a1428|b|0|
x_cranb|Xarope de cranberry|#c81f3c|b|0|
x_manga|Xarope de manga|#ffb02e|b|0|
x_abac|Xarope de abacaxi|#f2d23e|b|0|
x_pitaya|Xarope de pitaya|#e02a8a|b|0|
x_jabu|Xarope de jabuticaba|#4a1a40|b|0|
x_uva|Xarope de uva|#6f2a80|b|0|
x_banana|Xarope de banana|#f7d749|b|0|
x_menta|Xarope de menta|#2aa868|b|0|
x_lavanda|Xarope de lavanda|#a890d8|b|0|
x_pinkl|Xarope de pink lemonade|#f490a8|b|0|
x_salgado|Xarope de caramelo salgado|#c07a30|b|0|
x_avela|Xarope de avelã|#a8703a|b|0|
x_choc|Xarope de chocolate|#5a2f1a|b|0|
x_brig|Xarope de brigadeiro|#4a2414|b|0|
x_pemol|Xarope de pé de moleque|#b87838|b|0|
x_docel|Xarope de doce de leite|#c08a58|b|0|
x_melao|Xarope de melão|#7cd060|b|0|
x_alfar|Xarope de alfarroba (algarrobina)|#4a2414|b|0|
agave|Xarope de agave|#d8a040|b|0|
baunilha|Extrato de baunilha|#4a2a18|b|0|
condensado|Leite condensado|#f3e3bd|l|0|Moça#7ab8e0,Italac#d3202c,Piracanjuba,Itambé
mel|Mel|#eaa31c|j|0|
geleia|Geleia de morango|#c82840|j|0|
geleia_l|Geleia de laranja|#f09030|j|0|
chocolate|Chocolate em pó|#6b3a20|j|0|Nescau#e8b030,Toddy#8a4a22,Ovomaltine,Chocolate em pó Dois Frades
achoc|Achocolatado pronto|#7a4a30|c|0|Toddynho,Nescau Prontinho
avela|Creme de avelã|#7a4422|j|0|Nutella#d3202c
pacoca|Paçoca|#d8a45a|j|0|
amendoim|Amendoim|#c89858|j|0|
docel|Doce de leite|#b8703a|j|0|
rapadura|Rapadura|#8a5024|j|0|
goiabada|Goiabada|#a02828|j|0|
tapioca|Bolinhas de tapioca|#2a1a14|j|0|
arroz|Arroz|#f4f0e4|j|0|
milhoroxo|Milho-roxo|#4a1a50|j|0|
passas|Uva-passa|#4a2430|j|0|
espuma|Espuma de gengibre pronta|#f4ead0|l|0|
cocoral|Coco ralado|#f4f2ec|j|0|
cereja_c|Cereja em calda|#b0142a|j|0|
halls|Bala de menta forte|#22222a|j|0|Halls preto#22222a
bala|Bala de goma|#f06a9a|j|0|Fini#f06a9a,7 Belo
bombom|Bombom|#6a3a24|j|0|Sonho de Valsa,Ouro Branco,Serenata de Amor
algodaod|Algodão-doce|#f8b8d0|j|0|
marshm|Marshmallow|#fbf2f0|j|0|
jujuba|Balinha de minhoca|#f07040|j|0|
granulado|Chocolate granulado|#4a2414|j|0|
glitter|Glitter comestível|#e8d070|j|0|
# Leites e cremes
leite|Leite|#f5f2ec|c|0|
ninho|Leite em pó|#f2dc7a|j|0|Leite Ninho#f2c83a
manteiga|Manteiga|#f8e08a|j|0|
creme|Creme de leite|#f6eedd|c|0|
iogurte|Iogurte natural|#f6f2ea|c|0|
leitecoco|Leite de coco|#eef0ea|b|0|
sorvete|Sorvete de creme|#fbeecb|j|0|
chantilly|Chantilly|#fdf8ee|j|0|
yakult|Leite fermentado|#f0c8a0|c|0|Yakult#d3202c
ovo|Clara pasteurizada|#fbf3da|j|0|
ovoi|Ovo|#f4e0c0|j|0|
# Ervas e especiarias
hortela|Hortelã|#3fa85b|h|0|
manjericao|Manjericão|#2f8f45|h|0|
alecrim|Alecrim|#5b8a5a|h|0|
tomilho|Tomilho|#7a9a5a|h|0|
capim|Capim-limão|#a8c04a|h|0|
curcuma|Cúrcuma em pó|#f0a820|j|0|
gengibre|Gengibre|#d9ac68|f|0|
canela|Canela|#a65a2a|j|0|
jambu|Flor de jambu|#e8c820|h|0|
cumaru|Cumaru|#3a2418|j|0|
graoc|Grãos de café|#3a2010|j|0|
cravo|Cravo|#5a3420|j|0|
anis|Anis-estrelado|#7a4a2a|j|0|
zimbro|Zimbro|#3a3a6a|j|0|
cardamomo|Cardamomo|#9ab06a|j|0|
prosa|Pimenta-rosa|#e85a6a|j|0|
hibflor|Hibisco seco|#8a1a3a|j|0|
noz|Noz-moscada|#8a5a38|j|0|
pimr|Pimenta-do-reino|#3a3030|j|0|
pimentad|Pimenta dedo-de-moça|#d82818|f|0|
salsao|Salsão|#9ac860|h|0|
guarana_po|Guaraná em pó|#9a5a2a|j|0|
florc|Flor comestível|#c890e0|j|0|
# Salgados e molhos
ingles|Molho inglês|#4a2114|b|0|
pimenta|Molho de pimenta|#d8281c|b|0|Tabasco#d8281c
azeitona|Azeitona|#8c9a3c|j|0|
salmoura|Água da azeitona|#c8cc90|j|0|
cebolinha|Cebolinha em conserva|#f0eee0|j|0|
chili|Sal com pimenta e limão|#d84a2a|j|0|Tajín#d3202c`;
const I={},CATS={b:{},c:{}};
for(const[p,txt]of[['b',BEB],['c',COM]]){let cat;for(const l of txt.split('\n')){if(l[0]=='#'){cat=l.slice(2);CATS[p][cat]=[];continue}
 const[id,n,cor,d,a,m]=l.split('|');const t=I[id]={id,n,cor,d,a:+a,p,c:cat,nt:n};CATS[p][cat].push(id);
 if(m){t.gen=1;t.nt=n+', outra marca';if(id=='gelo_sab')t.nt='Gelo de outro sabor';for(const x of m.split(',')){const[mn,rot='999999']=x.split('#'),mid='m-'+slug(mn);I[mid]={id:mid,n:mn,nt:mn,tipo:id,cor:'elu'.includes(d)?'#'+rot:cor,rot:'#'+rot,d,a:+a,p,c:cat};CATS[p][cat].splice(-1,0,mid)}}}}
const BASE={gelo:'Gelo',agua:'Água',acucar:'Açúcar',sal:'Sal'};
// nome | copo | cores (baixo, cima) | ingredientes | passos | dica
const Q={morango:'5 un',tangerina:'1 un',toranja:'0.5 un',melancia:'1 fatia',melao:'1 fatia',uva:'8 un',manga:'0.5 un',maca:'0.5 un',macav:'0.5 un',pera:'0.5 un',pessego:'1 un',goiaba:'0.5 un',acerola:'6 un',amora:'6 un',framboesa:'8 un',mirtilo:'15 un',cereja:'6 un',lichia:'5 un',jabuticaba:'10 un',pitaya:'0.5 un',graviola:'80 ml de polpa',caja:'80 ml de polpa',laranja:'0.5 un',abacaxi:'2 fatia',maracuja:'0.5 un',kiwi:'1 un',caju:'1 un',coco:'80 ml de polpa',banana:'1 un',ameixa:'1 un',figo:'1 un',roma:'3 colher de sopa',carambola:'0.5 un',pitanga:'10 un',cupuacu:'80 ml de polpa',tamarindo:'80 ml de polpa',seriguela:'80 ml de polpa',umbu:'80 ml de polpa',limacravo:'1 un',mangaba:'5 un',bacuri:'80 ml de polpa',jambo:'1 un',physalis:'8 un'};
// receitas montadas por fruta, para toda fruta da lista render alguma coisa
// a cor é a da polpa, não a da casca; em cima, um tom mais claro da mesma fruta
const POLPA={maca:'#ecd08c',pera:'#e2e094',lichia:'#f2d4d0',graviola:'#f2eee0',coco:'#f6f2e6',bacuri:'#f4e8c0',mangaba:'#f0e2b8',jambo:'#f0a0b0',figo:'#c85c78',mirtilo:'#5c3c98',ameixa:'#b03858',banana:'#f4e4a8'};
const clareia=(c,p,q=[255,255,255])=>'#'+[1,3,5].map((i,k)=>Math.round(parseInt(c.slice(i,i+2),16)*(1-p)+q[k]*p).toString(16).padStart(2,'0')).join('');
const FR=Object.keys(Q).flatMap(f=>{const n=norm(I[f].n)==I[f].n?I[f].n:I[f].n[0].toLowerCase()+I[f].n.slice(1),c=POLPA[f]||I[f].cor,q=Q[f],l=[],cr=/polpa/.test(q)||f=='banana';
 if(!cr&&!'morango maracuja kiwi caju abacaxi laranja'.split(' ').includes(f))l.push(`Caipifruta de ${n}|rocks|${c},${clareia(c,.5)}|cachaca|vodka|sake=60 ml,${f}=${q},limao=0.5 un?,acucar=2 colher de chá,gelo=1 copo|Lave e pique a fruta, sem caroço.;Amasse de leve com o açúcar no copo.;Complete com gelo e a bebida e mexa.|`);
 if(!cr&&f!='morango')l.push(`Gin tônica com ${n}|wine|${clareia(c,.12)},${clareia(c,.74)}|gin=50 ml,tonica=150 ml,${f}=${q},gelo=1 copo|Pique a fruta, sem caroço, e ponha na taça com gelo.;Junte o gin.;Complete com a tônica gelada e mexa uma vez.|`);
 if(cr||['morango','manga','goiaba','pessego','abacaxi'].includes(f))l.push(`Batida de ${f=='coco'?'coco fresco':n}|high|${clareia(c,.18,[255,244,224])},${clareia(c,.6,[255,244,224])}|cachaca|vodka=50 ml,${f}=${q},condensado=40 ml,gelo=1 copo|Pique a fruta, sem caroço.;Bata tudo no liquidificador até ficar cremoso.;Sirva na hora.|`);
 if(!cr)l.push(`Soda de ${n}|high|${c},${clareia(c,.62)}|${f}=${q},gas|soda=180 ml,acucar=1 colher de chá?,limao=0.5 un?,gelo=1 copo|Amasse a fruta, sem caroço, com o açúcar no fundo do copo.;Junte gelo e o limão, se tiver.;Complete com o gás e mexa.|`);
 return l});
// RECEITAS: cole a sua em uma linha nova logo abaixo desta
// nomes trocados pelo original: o id continua o antigo, para não perder favoritos e listas (novo=antigo)
const IDV=Object.fromEntries(`de-la-louisiane=a-la-louisiane|ranch-water=agua-de-rancho|toasted-almond=amendoa-tostada|paper-plane=aviao-de-papel|dirty-banana=banana-suja|widow-s-kiss=beijo-da-viuva|satan-s-whiskers=bigodes-de-sata|melon-ball=bola-de-melao|snowball=bola-de-neve|chocolate-cake-shot=bolo-de-chocolate|sea-breeze=brisa-do-mar|wsciek-y-pies=cachorro-louco|casino=cassino|boilermaker=cerveja-com-whisky|berliner-weisse-com-framboesa=cerveja-de-berlim-com-framboesa|diesel=cerveja-diesel|cameron-s-kick=chute-do-cameron|roy-rogers=cola-com-groselha|french-connection=conexao-francesa|dirty-mother=conhaque-com-licor-de-cafe|champagne-cocktail=coquetel-de-champanhe|japanese-cocktail=coquetel-japones|corpse-reviver-n-2=corpse-reviver|corpse-reviver-n-1=ressuscitador-numero-1|fog-cutter=corta-neblina|frozen-daiquiri=daiquiri-congelado|hemingway-special=daiquiri-do-hemingway|nuclear-daiquiri=daiquiri-nuclear|dark-n-stormy=dark-and-stormy|don-pedro=dom-pedro|between-the-sheets=entre-lencois|havana-special=especial-de-havana|army-and-navy=exercito-e-marinha|pharisaer=fariseu|orange-blossom=flor-de-laranjeira|improved-holland-gin=genebra-a-moda-antiga|gin-basil-smash=gin-com-manjericao|navy-grog=grogue-da-marinha|blue-hawaiian=havaiano-azul|blue-hawaiian-sem-alcool=havaiano-azul-sem-alcool|royal-bermuda-yacht-club=iate-clube-das-bermudas|kir-breton=kir-bretao|leche-de-pantera=leite-de-pantera|golden-milk=leite-dourado|nom-yen=leite-rosa-tailandes|remember-the-maine=lembre-do-maine|jagerbomb=licor-de-ervas-com-energetico|lemon-lime-and-bitters=limao-lima-e-bitter|blue-moon=lua-azul|perfect-manhattan=manhattan-perfeito|breakfast-martini=martini-do-cafe-da-manha|virgin-mary=mary-sem-alcool|medias-de-seda=meias-de-seda-mexicanas|melon-con-vino=melao-com-vinho|million-dollar=milhao-de-dolares|corn-n-oil=milho-com-oleo|death-in-the-afternoon=morte-a-tarde|mauresque=mourisca|nordic-mule=mula-nordica|white-negroni=negroni-branco|naked-and-famous=nu-e-famoso|perroquet=papagaio|paradise=paraiso|fluffy-duck=pato-fofinho|mexican-firing-squad=pelotao-mexicano|penicillin=penicillin-simples|horse-s-neck=pescoco-de-cavalo|test-pilot=piloto-de-testes|russian-spring-punch=ponche-da-primavera|bourbon-milk-punch=ponche-de-leite-com-bourbon|pisco-punch=ponche-de-pisco|planter-s-punch=ponche-do-fazendeiro|presbyterian=presbiteriano|missionary-s-downfall=queda-do-missionario|rose=rose-de-paris|angel-face=rosto-de-anjo|hot-buttered-rum=rum-quente-com-manteiga|bermuda-rum-swizzle=rum-swizzle-das-bermudas|saturn=saturno|twentieth-century=seculo-vinte|dirty-shirley=shirley-maluca|division-bell=sino-da-divisao|slivovitz-sour=sour-de-ameixa-dos-balcas|chartreuse-swizzle=swizzle-de-chartreuse|szarlotka=torta-de-maca-polonesa|transfusion=transfusao|three-dots-and-a-dash=tres-pontos-e-um-traco|last-word=ultima-palavra|black-velvet=veludo-negro|ve-n-to=vento|gancia-batido=vermute-batido-argentino|spicy-fifty=vodka-com-sabugueiro-e-pimenta|somaek=soju-com-cerveja|bubble-tea=cha-com-leite-e-bolinhas|zombie=zumbi`.split('|').map(x=>x.split('=')));
const R=(`Kariri com mel|rocks|#dca03c,#f6dca4|cachaca=50 ml,mel=1 colher de sopa,limao=1 fatia*,gelo=3 cubo?|Misture a cachaça com o mel no copo até dissolver.;Junte o gelo, se quiser gelado, e mexa.|Se o mel estiver duro, amoleça o pote em água morna. Com o suco de 1 limão, vira a Meladinha.
Meladinha de Kariri|rocks|#e8b848,#faeabc|cachaca=50 ml,limao=1 un,mel=1 colher de sopa,gelo=1 copo|Misture o suco do limão com o mel no copo até dissolver.;Junte a cachaça e mexa.;Encha de gelo.|O mel não dissolve bem no gelado: misture com o limão antes do gelo.
Kariri com K e hibisco|high|#c02850,#f4a8b8|cachaca=45 ml,hibisco=130 ml,limao=15 ml de suco,acucar=2 colher de chá,gelo=1 copo|Mexa a cachaça, o suco do limão e o açúcar no copo.;Encha de gelo e complete com o chá de hibisco frio.|Faça o chá forte e deixe gelar antes.
Raspadinha de Kariri com melancia|wine|#f45c68,#fcc4c8|cachaca=45 ml,melancia=2 fatia,limao=15 ml de suco,acucar=2 colher de chá,gelo=1.5 copo|Tire as sementes da melancia.;Bata tudo no liquidificador até virar raspadinha.;Sirva na hora.|Congele a melancia em cubos e use menos gelo: fica com mais gosto.
Raspadinha de Kariri com uva|wine|#6a2a78,#c8a0d0|cachaca=45 ml,uva=12 un,s_uva=40 ml,limao=10 ml de suco,acucar=1 colher de chá,gelo=1.5 copo|Bata tudo no liquidificador até virar raspadinha.;Sirva na hora.|Uva sem semente evita o amargo.
Raspadinha de Kariri com manga|wine|#f8a828,#fde0a4|cachaca=45 ml,manga=0.5 un,limao=20 ml de suco,acucar=1 colher de chá,gelo=1.5 copo|Bata tudo no liquidificador até virar raspadinha.;Sirva na hora.|Com manga bem madura nem precisa de açúcar.
Raspadinha de Kariri com morango|wine|#ec3c50,#fbb8c0|cachaca=45 ml,morango=6 un,limao=15 ml de suco,acucar=1 colher de sopa,gelo=1.5 copo|Bata tudo no liquidificador até virar raspadinha.;Sirva na hora.|Morango congelado também serve.
Cariri|rocks|#8a4824,#d8ac88|cachaca=50 ml,cynar=30 ml,bitter=2 gota,laranja=1 fatia*,gelo=4 cubo|Ponha cachaça, Cynar e Angostura no copo com gelo.;Mexa por 20 segundos.|Fica bom com cachaça ouro. O nome é o da região do Nordeste.
Kariri com melão e hortelã|rocks|#c8e498,#f0f8dc|cachaca=50 ml,melao=1 fatia,hortela=6 folha,limao=15 ml de suco,acucar=2 colher de chá,gelo=1 copo|Amasse o melão com o açúcar no copo, com o socador.;Aperte a hortelã de leve.;Junte o suco do limão, a cachaça e o gelo e mexa.|Amasse o melão bem maduro e gelado.
Kariri com cajá e gengibre|high|#f4a82c,#fce0a8|cachaca=45 ml,p_caja|s_caja=60 ml,gengibre=2 fatia,acucar=1 colher de sopa,gas=80 ml,gelo=1 copo|Amasse o gengibre com o açúcar na coqueteleira.;Junte a cachaça, a polpa de cajá e o gelo e bata por 10 segundos.;Coe para um copo com gelo.;Complete com água com gás.|A polpa congelada precisa amolecer antes.
Kariri com rapadura e limão|rocks|#c88c44,#f0d4a4|cachaca=50 ml,limao=1 un,rapadura=1 colher de sopa,gelo=1 copo|Corte o limão em pedaços e amasse com a rapadura raspada no copo.;Encha de gelo, junte a cachaça e mexa.|Raspe a rapadura bem fina para dissolver.
Kariri com seriguela|rocks|#f07c3c,#fcd0b0|cachaca=50 ml,seriguela=4 un,acucar=1 colher de sopa,limao=10 ml de suco,gelo=1 copo|Tire o caroço da seriguela.;Amasse a fruta com o açúcar no copo, com o socador.;Junte o suco do limão, a cachaça e o gelo e mexa.|Também dá certo com umbu.
Kariri tropical|high|#f4c84c,#fcecb4|cachaca=45 ml,s_abacaxi|abacaxi=80 ml,aguacoco=60 ml,limao=10 ml de suco,acucar=1 colher de chá,gelo=1 copo|Bata a cachaça, o suco de abacaxi, o suco do limão e o açúcar com gelo na coqueteleira.;Coe para um copo com gelo.;Complete com água de coco.|Água de coco bem gelada segura o gelo por mais tempo.
Mule de Kariri|cobre|#ecd08c,#faf0d0|cachaca=50 ml,limao=15 ml de suco,gingerbeer|gingerale=120 ml,limao=1 fatia*,gelo=1 copo|Encha a caneca de gelo.;Junte a cachaça e o suco do limão.;Complete com ginger beer e mexa uma vez.|Se usar ginger ale, ponha uma fatia de gengibre.
Batida de Kariri com graviola|high|#f0f0dc,#fcfcf4|cachaca=45 ml,p_graviola|graviola=80 ml de polpa,condensado=30 ml,leite=50 ml,gelo=1 copo|Bata tudo no liquidificador até ficar cremoso.;Sirva no copo.|Tire as sementes se usar a fruta fresca.
Steinhäger sour|coupe|#f0ecc4,#fbfaea|steinhager=50 ml,limao=20 ml de suco,acucar=2 colher de chá,ovo=15 ml?,gelo=1 copo|Bata o Steinhäger, o suco do limão, o açúcar e a clara com gelo na coqueteleira, com força.;Coe para a taça gelada.|A clara é opcional: só deixa mais cremoso.
Steinhäger com maçã e canela|high|#e4cc70,#f8f0c4|steinhager=45 ml,s_maca=130 ml,limao=10 ml de suco,canela=1 un*,gelo=1 copo|Encha o copo de gelo e junte o Steinhäger e o suco do limão.;Complete com suco de maçã e mexa.|Combina com comida de boteco.
Steinhäger tônica com zimbro|wine|#d8e8d8,#f4faf4|steinhager=50 ml,tonica=140 ml,zimbro=4 un*,limao=1 fatia*,gelo=1 copo|Encha a taça de gelo e junte o Steinhäger.;Complete com água tônica e mexa uma vez.|O Steinhäger já é feito de zimbro, como o gin.
Genebra com mel e siciliano|coupe|#ecd078,#f9f0c8|genebra=50 ml,siciliano|limao=20 ml de suco,mel=1 colher de sopa,gelo=1 copo|Bata a genebra, o suco do limão e o mel com gelo na coqueteleira.;Coe para a taça gelada.|Se o mel estiver duro, amoleça com uma colher de água quente.
Improved Holland gin|rocks|#e4c890,#f8ecd0|genebra=55 ml,maras=5 ml,acucar=1 colher de chá,bitter=2 gota,absinto=1 ml,siciliano=1 fatia*,gelo=4 cubo|Mexa o açúcar com a Angostura e a genebra no copo até dissolver.;Junte o licor maraschino, o absinto e o gelo.;Mexa por 20 segundos.|É do século 19, quando a genebra era mais comum que o gin.@Estados Unidos
Jurubeba sour|rocks|#7a2830,#d49c9c|jurubeba=80 ml,limao=20 ml de suco,mel=1 colher de sopa,gelo=1 copo|Bata a jurubeba, o suco do limão e o mel com gelo na coqueteleira.;Coe para um copo com gelo.|O limão corta o amargo da jurubeba.
Jurubeba com laranja e gás|high|#c05038,#f0b8a0|jurubeba=70 ml,s_laranja|laranja=60 ml,gas=80 ml,gelo=1 copo|Encha o copo de gelo.;Junte a jurubeba e o suco de laranja.;Complete com água com gás.|
Hidromel com limão e alecrim|wine|#ecc85c,#faecb8|hidromel=120 ml,siciliano|limao=15 ml de suco,gas=60 ml,alecrim=1 ramo*,gelo=1 copo|Encha a taça de gelo e junte o hidromel e o suco do limão.;Complete com água com gás e mexa uma vez.|
Hidromel quente com maçã|mug|#d8a040,#f4dca4|hidromel=120 ml,s_maca=80 ml,canela=1 un,cravo=2 un|Esquente o suco de maçã com a canela e o cravo na panela por 5 minutos.;Junte o hidromel e esquente sem ferver.;Coe na caneca.|
Umeshu com whisky e gás|high|#e8cc80,#f8f0c8|umeshu=45 ml,whisky=20 ml,gas=100 ml,siciliano=1 fatia*,gelo=1 copo|Encha o copo de gelo.;Junte o vinho de ameixa e o whisky.;Complete com água com gás e mexa uma vez.|@Japão
Umeshu tônica|wine|#ecd088,#faf0cc|umeshu=60 ml,tonica=120 ml,limao=1 fatia*,gelo=1 copo|Encha a taça de gelo e junte o vinho de ameixa.;Complete com água tônica.|@Japão
Shochu com umeshu e limão|rocks|#ecd48c,#faf2d0|shochu=40 ml,umeshu=30 ml,limao=10 ml de suco,gelo=1 copo|Ponha shochu, vinho de ameixa e suco do limão no copo com gelo.;Mexa por 10 segundos.|@Japão
Soju com maçã verde|high|#c4e47c,#f0f8d4|soju=60 ml,x_maca=20 ml,limao=10 ml de suco,gas=100 ml,gelo=1 copo|Encha o copo de gelo.;Junte soju, xarope de maçã verde e suco do limão.;Complete com água com gás.|@Coreia do Sul
Soju com melancia|copao|#f4646c,#fcccd0|soju=90 ml,melancia=3 fatia,soda=100 ml,gelo=1 copo|Bata a melancia sem sementes no liquidificador e coe.;Encha o copo de gelo e junte o suco e o soju.;Complete com refrigerante de limão.|Na Coreia é servido dentro da melancia.@Coreia do Sul
Baijiu sour|coupe|#f0ecc8,#fbfaec|baijiu=45 ml,limao=20 ml de suco,acucar=1 colher de sopa,gelo=1 copo|Bata baijiu, suco do limão e açúcar com gelo na coqueteleira.;Coe para a taça gelada.|O baijiu tem cheiro forte e passa de 50% de álcool: meça.@China
Baijiu com abacaxi e manjericão|rocks|#f0dc68,#faf4c0|baijiu=40 ml,s_abacaxi|abacaxi=25 ml,limao=20 ml de suco,acucar=2 colher de chá,manjericao=5 folha,gas=30 ml,gelo=1 copo|Bata baijiu, os sucos de abacaxi e limão, o açúcar e o manjericão com gelo na coqueteleira.;Coe para um copo com gelo.;Complete com água com gás.|O abacaxi combina com o aroma do baijiu.@China
Baijiu com lichia e chá|high|#ecdcb0,#faf4e0|baijiu=35 ml,lichia_l|x_lichia=30 ml,cha=80 ml,siciliano|limao=15 ml de suco,gelo=1 copo|Encha o copo de gelo.;Junte baijiu, licor de lichia e suco do limão.;Complete com o chá preto frio e mexa.|@China
Beton|high|#ece4a8,#faf8e0|becher=40 ml,tonica=100 ml,siciliano=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte a Becherovka.;Complete com água tônica e mexa uma vez.|O nome junta Becherovka e tônica, e quer dizer concreto em tcheco.@Tchéquia
Becherovka sour|rocks|#ecdc88,#faf4cc|becher=50 ml,siciliano|limao=20 ml de suco,mel=2 colher de chá,gelo=1 copo|Bata a Becherovka, o suco do limão e o mel com gelo na coqueteleira.;Coe para um copo com gelo.|@Tchéquia
Becherovka com maçã quente|mug|#dcb050,#f4e0a8|becher=40 ml,s_maca=160 ml,canela=1 un*|Esquente o suco de maçã na panela, sem ferver.;Desligue o fogo, junte a Becherovka e sirva na caneca.|@Tchéquia
Slivovitz sour|coupe|#e8d49c,#f8f0d4|slivo=50 ml,siciliano|limao=20 ml de suco,acucar=1 colher de sopa,ameixa=1 fatia*,gelo=1 copo|Bata a aguardente de ameixa, o suco do limão e o açúcar com gelo na coqueteleira.;Coe para a taça gelada.|@Sérvia
Rakija quente|mug|#e4b45c,#f6e0ac|slivo=60 ml,agua=60 ml,acucar=1 colher de sopa,cravo=2 un,canela=1 un|Derreta o açúcar na panela até dourar.;Junte a água com cuidado, porque respinga, com o cravo e a canela.;Desligue o fogo, junte a aguardente de ameixa longe da chama e coe na caneca.|Bebida forte pega fogo: junte só com o fogo apagado.@Sérvia
Rose|coupe|#ec8090,#fbd4d8|seco=60 ml,kirsch=20 ml,x_morango|x_frambo=10 ml,cereja_c=1 un*,gelo=1 copo|Mexa vermute seco, kirsch e xarope com gelo por 30 segundos.;Coe para a taça gelada.|É dos cafés dos anos 1920.@França
Floresta negra|coupe|#4a2018,#e8d0c4|kirsch=25 ml,cacau_l=25 ml,creme=30 ml,x_cereja|grenadine=10 ml,cereja_c=1 un*,gelo=1 copo|Bata kirsch, licor de cacau, creme de leite e xarope com gelo na coqueteleira.;Coe para a taça gelada.|Tem os sabores do bolo Floresta Negra.@Alemanha
Spritz de kirsch com cereja|wine|#e04058,#f8b8c0|kirsch=30 ml,cereja=5 un,acucar=1 colher de chá,espumante=90 ml,gelo=0.5 copo|Tire o caroço da cereja e amasse com o açúcar na taça.;Junte o kirsch e o gelo.;Complete com espumante.|@Suíça
Madeira cobbler|wine|#c07838,#f0cca0|madeira=90 ml,laranja=2 fatia,acucar=2 colher de chá,morango=1 un*,gelo=1.5 copo|Amasse a laranja com o açúcar na coqueteleira.;Junte o vinho Madeira e o gelo e bata por 10 segundos.;Coe para a taça com gelo picado.|@Estados Unidos
Bosom caresser|coupe|#b86440,#ecc4ac|conhaque=30 ml,madeira=30 ml,laranjal=10 ml,grenadine=5 ml,ovoi=1 un,gelo=1 copo|Separe a gema do ovo.;Bata conhaque, vinho Madeira, licor de laranja, groselha e a gema do ovo com gelo na coqueteleira, com força.;Coe para a taça gelada.|Use só a gema, bem fresca ou pasteurizada.@Inglaterra
Madeira tônica|wine|#d8a05c,#f6e0bc|madeira=60 ml,tonica=120 ml,laranja=1 fatia*,gelo=1 copo|Encha a taça de gelo e junte o vinho Madeira.;Complete com água tônica.|@Portugal
Mule de kvass|cobre|#a86830,#e4c08c|vodka=45 ml,kvass=130 ml,limao=15 ml de suco,gengibre=2 fatia,gelo=1 copo|Amasse o gengibre com o suco do limão na caneca.;Encha de gelo e junte a vodka.;Complete com kvass e mexa uma vez.|Kvass é uma bebida leve de pão fermentado.@Rússia
Kvass com hortelã e mel|high|#b07030,#e8c490|kvass=220 ml,mel=2 colher de chá,limao=10 ml de suco,hortela=5 folha,gelo=1 copo|Mexa o mel com o suco do limão no copo.;Junte a hortelã e o gelo.;Complete com kvass devagar.|O kvass quase não tem álcool, mas pode ter um pouco.@Rússia
Godfather de avelã|rocks|#a86428,#e8bc88|whisky=45 ml,avela_l=20 ml,gelo=4 cubo|Ponha whisky e licor de avelã no copo com gelo.;Mexa por 15 segundos.|
Chocolate cake shot|shot|#c89a60,#f0dcc0|avela_l=20 ml,vodka=20 ml,siciliano=1 fatia*,acucar=1 pitada*,gelo=1 copo|Bata o licor de avelã e a vodka com gelo na coqueteleira.;Coe para o copinho.;Morda o limão com açúcar depois do gole.|Junto do limão, lembra bolo de chocolate.@Estados Unidos
Avelã com leite gelado|rocks|#d0a878,#f2e4d0|avela_l=40 ml,leite=100 ml,chocolate=1 colher de chá,gelo=1 copo|Bata o licor de avelã, o leite e o chocolate com gelo na coqueteleira.;Coe para um copo com gelo.|
Drambuie collins|high|#ecc870,#f9ecc0|drambuie=45 ml,siciliano|limao=25 ml de suco,gas=120 ml,gelo=1 copo|Encha o copo de gelo.;Junte o licor de whisky e mel e o suco do limão e mexa.;Complete com água com gás.|O licor já é doce: não precisa de açúcar.@Escócia
Licor de gengibre com whisky|rocks|#d09848,#f2d8a4|whisky=40 ml,geng_l=20 ml,siciliano|limao=15 ml de suco,gelo=1 copo|Bata whisky, licor de gengibre e suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.|
Espumante com licor de gengibre|flute|#f0dc98,#fcf6dc|geng_l=20 ml,espumante=110 ml|Ponha o licor de gengibre na taça.;Complete com espumante gelado.|
Lion's tail|coupe|#c07038,#f0c8a0|whisky=50 ml,pimdram=15 ml,limao=15 ml de suco,acucar=1 colher de chá,bitter=1 gota,gelo=1 copo|Bata whisky, licor de pimenta-da-jamaica, suco do limão, açúcar e Angostura com gelo na coqueteleira.;Coe para a taça gelada.|@Inglaterra
Cerveja preta com café|copao|#2c1810,#c8a888|cervpreta=250 ml,cafe=40 ml,cafe_l=20 ml|Ponha o café frio e o licor de café no copo.;Complete com a cerveja preta devagar, com o copo inclinado.|
Cerveja preta com chocolate|copao|#30180f,#d8b898|cervpreta=250 ml,choc_l|cacau_l=30 ml|Ponha o licor de chocolate no copo.;Complete com a cerveja preta devagar.|
Cerveja preta batida com ovo|mug|#5a3420,#e8d4b8|cervpreta=200 ml,ovoi=1 un,condensado=30 ml|Bata o ovo e o leite condensado no liquidificador por 1 minuto.;Junte a cerveja aos poucos e bata só até misturar.;Sirva na caneca.|Faz muita espuma. Use ovo pasteurizado.
Ervas com laranja|high|#c86c2c,#f4c898|jager=40 ml,s_laranja|laranja=100 ml,gas=50 ml,gelo=1 copo|Encha o copo de gelo.;Junte o licor de ervas e o suco de laranja.;Complete com água com gás.|
Mule de ervas|cobre|#a87838,#e8cc98|jager=45 ml,limao=15 ml de suco,gingerbeer|gingerale=120 ml,pepino=2 fatia*,gelo=1 copo|Encha a caneca de gelo.;Junte o licor de ervas e o suco do limão.;Complete com ginger beer e mexa uma vez.|@Alemanha
Melão com abacaxi e coco|furacao|#a4dc5c,#e4f6c8|melao_l=40 ml,coco_l=20 ml,s_abacaxi|abacaxi=100 ml,limao=10 ml de suco,gelo=1 copo|Bata o licor de melão, o rum de coco e os sucos de abacaxi e limão com gelo na coqueteleira.;Coe para a taça com gelo.|
Melon ball|high|#c8dc58,#f0f6c4|melao_l=30 ml,vodka=20 ml,s_laranja|laranja=120 ml,gelo=1 copo|Encha o copo de gelo.;Junte o licor de melão e a vodka.;Complete com suco de laranja.|É dos anos 1980.@Estados Unidos
Maracujá com licor e espumante|flute|#f4b844,#fde8b8|marac_l=25 ml,espumante=110 ml|Ponha o licor de maracujá na taça.;Complete com espumante gelado.|
Cachaça com licor de maracujá e coco|high|#f4c468,#fce8c0|cachaca=35 ml,marac_l=20 ml,leitecoco=60 ml,limao=10 ml de suco,gelo=1 copo|Bata cachaça, licor de maracujá, leite de coco e suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.|
Lichia sour|coupe|#f4d8dc,#fdf4f5|lichia_l=30 ml,gin=30 ml,limao=20 ml de suco,lichia=1 un*,gelo=1 copo|Bata licor de lichia, gin e suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|
Chocolate martini|mart|#4a2818,#c8a488|choc_l=30 ml,vodka=35 ml,creme=20 ml,granulado=1 colher de chá*,gelo=1 copo|Bata licor de chocolate, vodka e creme de leite com gelo na coqueteleira.;Coe para a taça gelada.|@Estados Unidos
Chocolate quente com licor de laranja|mug|#5a3020,#dcb898|leite=180 ml,chocolate=2 colher de sopa,laranjal=30 ml|Esquente o leite com o chocolate na panela, mexendo sempre.;Desligue o fogo e junte o licor de laranja.;Sirva na caneca.|
Suze sour|coupe|#ecdc50,#faf4b8|genc=45 ml,siciliano|limao=20 ml de suco,acucar=2 colher de chá,gelo=1 copo|Bata licor de genciana, suco do limão e açúcar com gelo na coqueteleira.;Coe para a taça gelada.|É amargo: prove antes de tirar o açúcar.@França
Southern sour|rocks|#e8a858,#fae0b8|southern=50 ml,siciliano|limao=20 ml de suco,acucar=1 colher de chá?,gelo=1 copo|Bata o licor de pêssego com whiskey, o suco do limão e o açúcar com gelo na coqueteleira.;Coe para um copo com gelo.|@Estados Unidos
Southern com limonada|high|#ecb870,#fae8c8|southern=45 ml,soda=140 ml,limao=10 ml de suco,gelo=1 copo|Encha o copo de gelo.;Junte o licor de pêssego com whiskey e o suco do limão.;Complete com refrigerante de limão.|@Estados Unidos
Pequi com abacaxi|rocks|#f0cc40,#faf0b0|pequi_l=40 ml,s_abacaxi|abacaxi=70 ml,limao=10 ml de suco,gelo=1 copo|Bata licor de pequi, suco de abacaxi e suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.|
Jenipapo sour|rocks|#a86c38,#e8c8a0|jenip_l=50 ml,cachaca=15 ml,limao=20 ml de suco,acucar=1 colher de chá,gelo=1 copo|Bata licor de jenipapo, cachaça, suco do limão e açúcar com gelo na coqueteleira.;Coe para um copo com gelo.|
IPA com maracujá|copao|#f0a030,#fce0a0|cervipa=300 ml,s_maracuja|maracuja=40 ml|Ponha o suco de maracujá no copo.;Complete com a cerveja devagar.|O amargo do lúpulo combina com o azedo da fruta.
Chope de vinho com laranja|copao|#a02848,#eca0a8|chopv=250 ml,s_laranja|laranja=50 ml,gelo=0.5 copo|Ponha o gelo e o suco de laranja no copo.;Complete com o chope de vinho.|
Aquavit sour|coupe|#f0eccc,#fbfaee|aquavit=45 ml,siciliano|limao=20 ml de suco,acucar=1 colher de sopa,gelo=1 copo|Bata aquavit, suco do limão e açúcar com gelo na coqueteleira.;Coe para a taça gelada.|@Dinamarca
Sambuca com café gelado|rocks|#4a2c1c,#c8a890|sambuca=25 ml,cafe=60 ml,creme=20 ml,gelo=1 copo|Ponha o gelo, o café frio e a sambuca no copo e mexa.;Despeje o creme de leite devagar por cima.|@Itália
Tiquira sour|coupe|#e8dcf4,#f8f4fc|tiquira=45 ml,limao=20 ml de suco,acucar=1 colher de sopa,gelo=1 copo|Bata tiquira, suco do limão e açúcar com gelo na coqueteleira.;Coe para a taça gelada.|A tiquira é uma aguardente de mandioca do Maranhão, bem forte.
Porto flip|coupe|#b05a58,#ecc8b8|porto=45 ml,conhaque=15 ml,ovoi=1 un,noz=1 pitada*,gelo=1 copo|Separe a gema do ovo.;Bata vinho do Porto, conhaque e a gema do ovo com gelo na coqueteleira, com força, por 15 segundos.;Coe para a taça gelada e rale noz-moscada por cima.|Use só a gema, bem fresca ou pasteurizada.@Portugal
Yellow bird|coupe|#f0d458,#fbf2b8|rum=30 ml,galliano=15 ml,laranjal=15 ml,limao=15 ml de suco,gelo=1 copo|Bata rum, licor de anis e baunilha, licor de laranja e suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|@Caribe
Three dots and a dash|rocks|#c8782c,#f0c890|rumouro=45 ml,rumescuro=15 ml,falernum=7 ml,pimdram=7 ml,limao=15 ml de suco,s_laranja|laranja=15 ml,mel=2 colher de chá,bitter=2 gota,cereja_c=3 un*,abacaxi=1 fatia*,gelo=1.5 copo|Bata o rum ouro, o rum escuro, o falernum, o licor de pimenta-da-jamaica, os sucos de limão e laranja, o mel e a Angostura com gelo na coqueteleira.;Despeje tudo no copo, com o gelo.;Espete as cerejas e o abacaxi por cima.|As três cerejas e o abacaxi formam a letra V em código morse, de vitória.@Estados Unidos
Bronx|coupe|#f0a048,#fcdcb0|gin=30 ml,rosso=15 ml,seco=15 ml,s_laranja|laranja=15 ml,gelo=1 copo|Bata gin, vermute tinto, vermute seco e suco de laranja com gelo na coqueteleira.;Coe para a taça gelada.|@Estados Unidos
Satan's whiskers|coupe|#e88a3c,#fad0a0|gin=20 ml,rosso=20 ml,seco=20 ml,s_laranja|laranja=20 ml,laranjal=10 ml,bitter=1 gota,gelo=1 copo|Bata gin, os dois vermutes, suco de laranja, licor de laranja e Angostura com gelo na coqueteleira.;Coe para a taça gelada.|@Inglaterra
Bijou|coupe|#b8923c,#ecd89c|gin=30 ml,rosso=30 ml,chartreuse=20 ml,bitter=1 gota,cereja_c=1 un*,gelo=1 copo|Mexa gin, vermute, Chartreuse e Angostura com gelo por 30 segundos.;Coe para a taça gelada.|O nome quer dizer joia: gin é o diamante, vermute o rubi e Chartreuse a esmeralda.@França
Corpse reviver nº 1|coupe|#a8481c,#e4b080|conhaque=30 ml,calvados=20 ml,rosso=20 ml,gelo=1 copo|Mexa conhaque, Calvados e vermute com gelo por 30 segundos.;Coe para a taça gelada.|@Inglaterra
Army and navy|coupe|#f0e4b8,#fcf8e6|gin=50 ml,siciliano|limao=20 ml de suco,x_orgeat=15 ml,bitter=2 gota,gelo=1 copo|Bata gin, suco do limão, xarope de amêndoas e Angostura com gelo na coqueteleira.;Coe para a taça gelada.|@Estados Unidos
Twentieth century|coupe|#f0e8c8,#fcfaee|gin=45 ml,lillet=20 ml,cacau_l=15 ml,siciliano|limao=20 ml de suco,gelo=1 copo|Bata gin, aperitivo de vinho branco, licor de cacau e suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|Fica melhor com licor de cacau claro. O escuro muda a cor, não o gosto.@Inglaterra
Widow's kiss|coupe|#c8a040,#f0dca0|calvados=40 ml,chartreuse=15 ml,benedictine=15 ml,bitter=2 gota,gelo=1 copo|Mexa Calvados, Chartreuse, Bénédictine e Angostura com gelo por 30 segundos.;Coe para a taça gelada.|@Estados Unidos
Monte Carlo|rocks|#b8641c,#e8b878|whisky=50 ml,benedictine=15 ml,bitter=2 gota,siciliano=1 fatia*,gelo=4 cubo|Ponha whisky, Bénédictine e Angostura no copo com gelo.;Mexa por 20 segundos.|@Estados Unidos
Brooklyn|coupe|#b86a30,#ecc49c|whisky=50 ml,seco=20 ml,maras=5 ml,amaro=5 ml,cereja_c=1 un*,gelo=1 copo|Mexa whisky, vermute seco, licor maraschino e amaro com gelo por 30 segundos.;Coe para a taça gelada.|@Estados Unidos
De la Louisiane|coupe|#9a3820,#dc9c80|whisky=45 ml,rosso=20 ml,benedictine=15 ml,absinto=2 ml,bitter=3 gota,cereja_c=1 un*,gelo=1 copo|Mexa whisky, vermute, Bénédictine, absinto e Angostura com gelo por 30 segundos.;Coe para a taça gelada.|@Estados Unidos
Ward eight|coupe|#e07038,#f8c8a0|whisky=50 ml,siciliano|limao=15 ml de suco,s_laranja|laranja=15 ml,grenadine=7 ml,gelo=1 copo|Bata whisky, suco do limão, suco de laranja e groselha com gelo na coqueteleira.;Coe para a taça gelada.|@Estados Unidos
Scofflaw|coupe|#e07050,#f8c8b4|whisky=45 ml,seco=30 ml,siciliano|limao=20 ml de suco,grenadine=15 ml,gelo=1 copo|Bata whisky, vermute seco, suco do limão e groselha com gelo na coqueteleira.;Coe para a taça gelada.|Nasceu em Paris durante a lei seca americana.@França
Algonquin|coupe|#e8c060,#faecc0|whisky=45 ml,seco=20 ml,s_abacaxi|abacaxi=25 ml,gelo=1 copo|Bata whisky, vermute seco e suco de abacaxi com gelo na coqueteleira.;Coe para a taça gelada.|@Estados Unidos
Brown Derby|coupe|#e88c50,#fad0ac|whisky=45 ml,s_toranja|toranja=30 ml,mel=2 colher de chá,gelo=1 copo|Bata whisky, suco de toranja e mel com gelo na coqueteleira.;Coe para a taça gelada.|@Estados Unidos
Presbyterian|high|#dca858,#f6e2b8|whisky=50 ml,gingerale=80 ml,gas=80 ml,siciliano|limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o whisky.;Complete com ginger ale e água com gás e mexa uma vez.|@Estados Unidos
Kentucky buck|high|#ec6850,#fac4b0|whisky=50 ml,morango=2 un,limao=15 ml de suco,acucar=1 colher de chá,bitter=2 gota,gingerbeer|gingerale=90 ml,gelo=1 copo|Amasse o morango com o açúcar na coqueteleira.;Junte whisky, suco do limão, Angostura e gelo e bata por 10 segundos.;Coe para um copo com gelo.;Complete com ginger beer.|@Estados Unidos
Champs-Élysées|coupe|#d8b448,#f4e4a8|conhaque=45 ml,chartreuse=15 ml,siciliano|limao=20 ml de suco,acucar=1 colher de chá,bitter=1 gota,gelo=1 copo|Bata conhaque, Chartreuse, suco do limão, açúcar e Angostura com gelo na coqueteleira.;Coe para a taça gelada.|@França
Japanese cocktail|coupe|#c88848,#f0d4ac|conhaque=60 ml,x_orgeat=15 ml,bitter=3 gota,siciliano=1 fatia*,gelo=1 copo|Mexa conhaque, xarope de amêndoas e Angostura com gelo por 30 segundos.;Coe para a taça gelada.|Apesar do nome, é americano, de 1862.@Estados Unidos
Saratoga|coupe|#a04018,#e0a47c|conhaque=30 ml,whisky=30 ml,rosso=30 ml,bitter=2 gota,siciliano=1 fatia*,gelo=1 copo|Mexa conhaque, whisky, vermute e Angostura com gelo por 30 segundos.;Coe para a taça gelada.|@Estados Unidos
Fog cutter|copao|#eca048,#fbdcac|rum=40 ml,conhaque=15 ml,gin=10 ml,s_laranja|laranja=60 ml,siciliano|limao=30 ml de suco,x_orgeat=15 ml,xerez=10 ml,gelo=1.5 copo|Bata rum, conhaque, gin, os sucos de laranja e limão e o xarope de amêndoas com gelo na coqueteleira.;Despeje tudo no copo, com o gelo.;Despeje o xerez por cima, sem mexer.|Nasceu nos bares de tema havaiano.@Estados Unidos
Navy grog|rocks|#e0a850,#f8e0b4|rum=25 ml,rumouro=25 ml,s_toranja|toranja=25 ml,limao=20 ml de suco,mel=2 colher de chá,gas=30 ml,gelo=1 copo|Bata o rum branco, o rum ouro, os sucos de toranja e limão e o mel com gelo na coqueteleira.;Coe para um copo com gelo.;Complete com água com gás.|@Estados Unidos
Saturn|high|#f0b848,#fce6b0|gin=45 ml,siciliano|limao=15 ml de suco,s_maracuja|maracuja=15 ml,x_orgeat=10 ml,falernum=10 ml,cereja_c=1 un*,gelo=1.5 copo|Bata gin, suco do limão, suco de maracujá, xarope de amêndoas, falernum e gelo no liquidificador.;Sirva no copo com a cereja.|Ganhou o campeonato mundial de bartenders de 1967.@Estados Unidos
Test pilot|rocks|#c87838,#f0c898|rumescuro=35 ml,rum=15 ml,limao=15 ml de suco,laranjal=10 ml,falernum=10 ml,absinto=1 ml,bitter=1 gota,gelo=1 copo|Bata o rum escuro, o rum branco, o suco do limão, o licor de laranja, o falernum, o absinto e a Angostura com gelo na coqueteleira.;Coe para um copo com gelo.|@Estados Unidos
Royal Bermuda Yacht Club|coupe|#ecd490,#fbf2d4|rumouro=50 ml,limao=20 ml de suco,falernum=10 ml,laranjal=7 ml,gelo=1 copo|Bata rum, suco do limão, falernum e licor de laranja com gelo na coqueteleira.;Coe para a taça gelada.|@Bermudas
Corn 'n' oil|rocks|#6a3418,#c08858|rumescuro=50 ml,falernum=15 ml,limao=5 ml de suco,bitter=3 gota,gelo=1 copo|Ponha o falernum, o suco do limão e a Angostura no copo com gelo.;Junte o rum e mexa por 10 segundos.|Não leva milho nem óleo.@Barbados
Bermuda rum swizzle|high|#eca03c,#fbdca4|rumescuro=25 ml,rumouro=25 ml,s_abacaxi|abacaxi=60 ml,s_laranja|laranja=60 ml,falernum=15 ml,bitter=2 gota,gelo=1 copo|Encha o copo de gelo picado.;Junte o rum escuro, o rum ouro, os sucos de abacaxi e laranja, o falernum e a Angostura.;Mexa rápido com uma colher comprida até o copo suar.|Sem falernum, use groselha.@Bermudas
Goombay smash|high|#f4b44c,#fde4b4|rumescuro=30 ml,coco_l=30 ml,damasco_l=10 ml,s_abacaxi|abacaxi=90 ml,s_laranja|laranja=30 ml,limao=10 ml de suco,gelo=1 copo|Bata o rum escuro, o rum de coco, o licor de damasco e os sucos de abacaxi, laranja e limão com gelo na coqueteleira.;Coe para um copo com gelo.|@Bahamas
Dirty banana|furacao|#c8a478,#f0e2cc|rumescuro=30 ml,cafe_l=30 ml,banana=1 un,leite=60 ml,creme=30 ml,gelo=1 copo|Bata rum, licor de café, banana, leite, creme de leite e gelo no liquidificador.;Sirva na taça.|@Jamaica
Rum runner|furacao|#e0482c,#f8b898|rum=30 ml,amora_l=20 ml,banana_l=20 ml,s_abacaxi|abacaxi=60 ml,limao=15 ml de suco,grenadine=10 ml,gelo=1 copo|Bata rum, licor de amora, licor de banana, os sucos de abacaxi e limão e a groselha com gelo na coqueteleira.;Coe para a taça com gelo.|@Estados Unidos
Coquito|rocks|#f4ecd8,#fdfaf2|rum=45 ml,leitecoco=70 ml,condensado=30 ml,baunilha=2 gota?,canela=1 pitada,noz=1 pitada*|Bata rum, leite de coco, leite condensado, baunilha e canela no liquidificador.;Deixe na geladeira por 2 horas e mexa antes de servir.|É a bebida de Natal de Porto Rico.@Porto Rico
Cubanito|high|#d83c28,#f4a890|rum=45 ml,s_tomate=120 ml,limao=15 ml de suco,ingles=3 gota,pimenta=2 gota,sal=1 pitada,gelo=1 copo|Encha o copo de gelo.;Junte rum, suco de tomate, suco do limão, molho inglês, molho de pimenta e sal.;Mexa bem.|É o bloody mary cubano.@Cuba
Havana special|high|#f4dc78,#fcf4cc|rum=45 ml,s_abacaxi|abacaxi=90 ml,maras=10 ml,gelo=1 copo|Bata rum, suco de abacaxi e licor maraschino com gelo na coqueteleira.;Coe para um copo com gelo.|@Cuba
Nuclear daiquiri|coupe|#c8d870,#f0f6cc|rum=30 ml,chartreuse=20 ml,limao=25 ml de suco,falernum=10 ml,gelo=1 copo|Bata rum, Chartreuse, suco do limão e falernum com gelo na coqueteleira.;Coe para a taça gelada.|@Inglaterra
Rosita|rocks|#d84c28,#f4b090|tequila=45 ml,campari=15 ml,rosso=15 ml,seco=15 ml,bitter=1 gota,laranja=1 fatia*,gelo=4 cubo|Ponha tequila, Campari, os dois vermutes e Angostura no copo com gelo.;Mexa por 20 segundos.|@México
Matador|high|#f4dc70,#fcf4c8|tequila=45 ml,s_abacaxi|abacaxi=90 ml,limao=15 ml de suco,gelo=1 copo|Bata tequila, suco de abacaxi e suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.|@México
Toreador|coupe|#f0b458,#fce4bc|tequila=45 ml,damasco_l=20 ml,limao=20 ml de suco,gelo=1 copo|Bata tequila, licor de damasco e suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|@Inglaterra
Siesta|coupe|#ec6850,#fac4b0|tequila=45 ml,campari=10 ml,s_toranja|toranja=20 ml,limao=15 ml de suco,acucar=2 colher de chá,gelo=1 copo|Bata tequila, Campari, suco de toranja, suco do limão e açúcar com gelo na coqueteleira.;Coe para a taça gelada.|@Estados Unidos
Division bell|coupe|#f0885c,#fcd4bc|mezcal=30 ml,aperol=20 ml,maras=15 ml,limao=20 ml de suco,gelo=1 copo|Bata mezcal, Aperol, licor maraschino e suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|@Estados Unidos
Mexican firing squad|high|#f06058,#fcc4bc|tequila=50 ml,limao=20 ml de suco,grenadine=15 ml,bitter=3 gota,gas=80 ml,gelo=1 copo|Encha o copo de gelo.;Junte tequila, suco do limão, groselha e Angostura e mexa.;Complete com água com gás.|Dos anos 1930.@México
Infante|rocks|#f0e8c8,#fcfaee|tequila=50 ml,limao=20 ml de suco,x_orgeat=20 ml,noz=1 pitada*,gelo=1 copo|Bata tequila, suco do limão e xarope de amêndoas com gelo na coqueteleira.;Coe para um copo com gelo.|@Estados Unidos
Medias de seda|coupe|#f4b8b8,#fdeaea|tequila=40 ml,cacau_l=20 ml,creme=40 ml,grenadine=7 ml,canela=1 pitada*,gelo=1 copo|Bata tequila, licor de cacau, creme de leite e groselha com gelo na coqueteleira.;Coe para a taça gelada.|@México
Ranch water|high|#eef2dc,#fbfcf4|tequila=50 ml,limao=25 ml de suco,gas=150 ml,gelo=1 copo|Encha o copo de gelo.;Junte a tequila e o suco do limão.;Complete com água com gás bem gelada.|Do Texas. Não leva açúcar.@Estados Unidos
Capitán|coupe|#a03028,#e0988c|pisco=45 ml,rosso=45 ml,bitter=2 gota,gelo=1 copo|Mexa pisco, vermute e Angostura com gelo por 30 segundos.;Coe para a taça gelada.|@Peru
Algarrobina|wine|#b08050,#e8d4b8|pisco=45 ml,x_alfar=15 ml,leite=40 ml,condensado=20 ml,ovoi=1 un?,canela=1 pitada*,gelo=0.5 copo|Bata pisco, xarope de alfarroba, leite, leite condensado, a gema do ovo, se quiser, e o gelo no liquidificador.;Sirva na taça com canela por cima.|No Peru usam leite evaporado. O ovo é opcional: use só a gema, pasteurizada.@Peru
Maracuyá sour|coupe|#f4b43c,#fce4b0|pisco=50 ml,s_maracuja|maracuja=30 ml,limao=10 ml de suco,acucar=2 colher de chá,ovo=15 ml?,gelo=1 copo|Bata pisco, suco de maracujá, suco do limão, açúcar e a clara com gelo na coqueteleira, com força.;Coe para a taça gelada.|@Peru
Chicha morada|high|#5a1c50,#b888b4|milhoroxo=1 un,agua=250 ml,abacaxi=1 fatia,maca=0.25 un,canela=1 un,cravo=2 un,acucar=1 colher de sopa,limao=15 ml de suco,gelo=1 copo|Pique o abacaxi e a maçã.;Ferva o milho-roxo, a água, as frutas, a canela e o cravo na panela por 30 minutos.;Coe, adoce com o açúcar e deixe esfriar.;Junte o suco do limão e sirva no copo com gelo.|Pode aproveitar a casca do abacaxi no lugar da polpa.@Peru
Pichuncho|rocks|#b03c30,#e8a498|pisco=45 ml,rosso|bianco=45 ml,limao=1 fatia*,gelo=1 copo|Ponha pisco e vermute no copo com gelo.;Mexa por 10 segundos.|@Chile
Borgoña|wine|#b02040,#ec98a4|tinto=150 ml,morango=5 un,acucar=2 colher de chá,gelo=0.5 copo|Pique os morangos e misture com o açúcar na taça.;Espere 5 minutos.;Junte o gelo e o vinho e mexa.|@Chile
Melón con vino|wine|#dce49c,#f6f8dc|branco=150 ml,melao=2 fatia,acucar=1 colher de chá,gelo=0.5 copo|Pique o melão e misture com o açúcar na taça.;Junte o vinho branco e o gelo e mexa.|No Chile é servido dentro do próprio melão.@Chile
Cola de mono|rocks|#c09870,#ecdcc8|pisco|cachaca=40 ml,leite=120 ml,cafe=30 ml,acucar=1 colher de sopa,canela=1 un,cravo=1 un,gelo=0.5 copo|Esquente o leite com açúcar, canela e cravo na panela, sem ferver.;Junte o café, coe e deixe esfriar.;Junte o pisco e sirva no copo com gelo.|É a bebida do Natal chileno.@Chile
Vaina|coupe|#a87850,#e4ccb4|xerez|porto=60 ml,conhaque=15 ml,cacau_l=15 ml,ovoi=1 un,canela=1 pitada*,gelo=1 copo|Separe a gema do ovo.;Bata xerez, conhaque, licor de cacau e a gema do ovo com gelo na coqueteleira, com força.;Coe para a taça e polvilhe canela.|Use só a gema, bem fresca ou pasteurizada.@Chile
Julep de Cynar|high|#a8683c,#e4c4a4|cynar=60 ml,s_toranja|toranja=50 ml,limao=10 ml de suco,acucar=1 colher de chá,hortela=8 folha,gas=60 ml,gelo=1 copo|Aperte a hortelã com o açúcar no copo.;Encha de gelo e junte Cynar, suco de toranja e suco do limão.;Complete com água com gás e mexa.|@Argentina
Gancia batido|rocks|#f0ecc4,#fcfaec|bianco=80 ml,limao=20 ml de suco,acucar=1 colher de chá,gelo=1 copo|Bata vermute branco, suco do limão e açúcar com gelo na coqueteleira.;Despeje tudo no copo, com o gelo.|@Argentina
Medio y medio|flute|#f0e4a4,#fcf8dc|branco=80 ml,espumante=80 ml|Ponha o vinho branco gelado na taça.;Complete com espumante doce.|Nasceu no porto de Montevidéu.@Uruguai
Grapamiel|rocks|#e8b850,#faeabc|grappa=50 ml,mel=2 colher de chá,gelo=2 cubo|Mexa a grappa com o mel no copo até dissolver.;Junte o gelo.|@Uruguai
Cocido quemado|mug|#a87840,#e4cca4|ervam=1 colher de sopa,acucar=1 colher de sopa,agua=150 ml,leite=60 ml|Misture a erva-mate com o açúcar na panela e mexa em fogo baixo até caramelizar.;Junte a água com cuidado, porque respinga, e ferva por 2 minutos.;Coe na caneca e junte o leite quente.|@Paraguai
Refajo|mug|#e8a848,#fae0b0|cerveja=200 ml,guarana=150 ml|Ponha a cerveja gelada na caneca.;Complete com guaraná.|Na Colômbia usam um refrigerante de maçã parecido com guaraná.@Colômbia
Canelazo|mug|#c88040,#f0cca0|cachaca=40 ml,agua=120 ml,s_laranja|laranja=40 ml,rapadura=1 colher de sopa,canela=1 un,cravo=2 un|Ferva a água com rapadura, canela e cravo na panela por 10 minutos.;Junte o suco de laranja e esquente mais um pouco.;Desligue o fogo, junte a cachaça e coe na caneca.|Nos Andes usam uma fruta azeda chamada naranjilla.@Equador
Guarapita|high|#f4b03c,#fce0a8|cachaca|rum=50 ml,s_maracuja|maracuja=100 ml,acucar=1 colher de sopa,grenadine=1 colher de chá?,gelo=1 copo|Bata a cachaça, o suco de maracujá e o açúcar com gelo na coqueteleira.;Coe para um copo com gelo.;Pingue a groselha por cima, se tiver.|@Venezuela
Chicha de arroz|high|#f4ecd8,#fdfaf2|arroz=4 colher de sopa,leite=150 ml,condensado=30 ml,baunilha=2 gota?,canela=1 pitada,gelo=0.5 copo|Bata o arroz cozido, o leite, o leite condensado, a baunilha e o gelo no liquidificador até ficar liso.;Sirva no copo com canela por cima.|Use arroz já cozido, sem sal nem tempero.@Venezuela
Horchata mexicana|high|#f0e8d8,#fcf9f2|arroz=4 colher de sopa,agua=150 ml,leite=60 ml,acucar=1 colher de sopa,canela=1 un,gelo=1 copo|Deixe o arroz cru de molho na água com a canela por 4 horas.;Bata tudo no liquidificador com o açúcar.;Coe bem para um copo com gelo e junte o leite.|Deixe de molho na geladeira.@México
Água de tamarindo|high|#b07038,#e8c8a0|tamarindo=80 ml de polpa,agua=200 ml,acucar=1 colher de sopa,gelo=1 copo|Bata a polpa de tamarindo, a água e o açúcar no liquidificador.;Coe para um copo com gelo.|@México
Leche de pantera|rocks|#f6e8dc,#fdf8f2|gin=40 ml,condensado=30 ml,leite=80 ml,canela=1 pitada*,gelo=1 copo|Bata gin, leite condensado e leite com gelo na coqueteleira.;Coe para um copo com gelo e polvilhe canela.|@Espanha
Marianito|rocks|#a83020,#e49884|rosso=60 ml,gin=10 ml,campari=10 ml,bitter=2 gota,laranja=1 fatia*,azeitona=1 un*,gelo=4 cubo|Ponha vermute, gin, Campari e Angostura no copo com gelo.;Mexa por 20 segundos.|É o aperitivo de Bilbao, no País Basco.@Espanha
Café asiático|mug|#6a3c20,#e8d4b4|condensado=30 ml,conhaque=20 ml,l43=10 ml,cafe=60 ml,leite=40 ml,canela=1 pitada*|Ponha o leite condensado no fundo da caneca.;Junte o conhaque e o Licor 43.;Despeje o café quente devagar.;Cubra com o leite quente e espumado.|Apesar do nome, é de Cartagena, na Espanha.@Espanha
Caipirão|rocks|#c88838,#f0d098|beirao=60 ml,limao=1 un,gelo=1 copo|Corte o limão em pedaços e amasse no copo.;Encha de gelo, junte o licor Beirão e mexa.|O licor já é doce: não precisa de açúcar.@Portugal
Beirão tônica|wine|#e8c890,#faf0d8|beirao=50 ml,tonica=140 ml,laranja=1 fatia*,gelo=1 copo|Encha a taça de gelo e junte o licor Beirão.;Complete com água tônica e mexa uma vez.|@Portugal
Poncha da Madeira|rocks|#f0b444,#fce2b0|cachaca|rum=50 ml,siciliano|limao=25 ml de suco,s_laranja|laranja=25 ml,mel=1 colher de sopa|Mexa o mel com os sucos de limão e laranja no copo até dissolver.;Junte a cachaça e mexa bem com um batedor.|A original leva aguardente de cana da ilha e não leva gelo.@Portugal
Ginja com chocolate|shot|#5a1420,#a83848|ginja=40 ml,choc_l=5 ml|Ponha o licor de chocolate no fundo do copinho.;Complete com a ginja.|Em Óbidos a ginja é servida em um copinho de chocolate.@Portugal
Ginja tônica|wine|#b82840,#f0a0a8|ginja=50 ml,tonica=140 ml,limao=1 fatia*,gelo=1 copo|Encha a taça de gelo e junte a ginja.;Complete com água tônica e mexa uma vez.|@Portugal
Mazagran|high|#6a4024,#c8a480|cafe=120 ml,limao=20 ml de suco,acucar=1 colher de sopa,agua=60 ml,gelo=1 copo|Dissolva o açúcar no café quente e deixe esfriar.;Encha o copo de gelo e junte o suco do limão e a água.;Despeje o café e mexa.|@Portugal
Angelo azzurro|coupe|#2c84dc,#a8d4f4|gin=35 ml,laranjal=20 ml,blue=10 ml,siciliano|limao=10 ml de suco,gelo=1 copo|Bata gin, licor de laranja, curaçau azul e suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|@Itália
Cynar spritz|wine|#a85c30,#e8c4a0|cynar=60 ml,espumante=90 ml,gas=30 ml,laranja=1 fatia*,gelo=1 copo|Encha a taça de gelo e junte o Cynar.;Complete com espumante e água com gás e mexa uma vez.|@Itália
Bombardino|mug|#f4cc58,#fcf0c4|licovo=80 ml,conhaque=40 ml,chantilly=2 colher de sopa*,canela=1 pitada*|Esquente o licor de ovos na panela em fogo baixo, sem ferver.;Desligue o fogo e junte o conhaque.;Sirva na caneca.|É a bebida quente das estações de esqui da Itália.@Itália
Snowball|high|#f8e078,#fdf6cc|licovo=50 ml,limao=10 ml de suco,soda=120 ml,cereja_c=1 un*,gelo=1 copo|Encha o copo de gelo.;Junte o licor de ovos e o suco do limão.;Complete com refrigerante de limão devagar, porque faz espuma.|É a bebida do Natal inglês.@Inglaterra
Fluffy duck|high|#f8dc90,#fdf6dc|rum=25 ml,licovo=30 ml,s_laranja|laranja=40 ml,creme=20 ml,soda=80 ml,gelo=1 copo|Bata rum, licor de ovos, suco de laranja e creme de leite com gelo na coqueteleira.;Coe para um copo com gelo.;Complete com refrigerante de limão.|@Austrália
Bicerin|mug|#3a1c10,#5a3420,#f6eee0|cafe=50 ml,chocolate=1 colher de sopa,leite=80 ml,acucar=1 colher de chá,creme=30 ml|Esquente o leite com o chocolate e o açúcar na panela até engrossar um pouco.;Ponha o chocolate na caneca e despeje o café devagar.;Cubra com o creme de leite, nas costas de uma colher, sem misturar.|É de Turim, de 1700 e pouco.@Itália
Diabolo menthe|high|#4cc088,#c4ecd8|x_menta=30 ml,soda=200 ml,gelo=1 copo|Encha o copo de gelo e junte o xarope de menta.;Complete com refrigerante de limão e mexa de leve.|@França
Mauresque|high|#ece4b8,#faf8e6|pastis=30 ml,x_orgeat=15 ml,agua=140 ml,gelo=3 cubo|Ponha o pastis e o xarope de amêndoas no copo.;Complete com água gelada e só então junte o gelo.|Do sul da França.@França
Perroquet|high|#a0d890,#e4f6dc|pastis=30 ml,x_menta=15 ml,agua=140 ml,gelo=3 cubo|Ponha o pastis e o xarope de menta no copo.;Complete com água gelada e só então junte o gelo.|Do sul da França.@França
Serendipiti|flute|#e8d078,#faf2cc|calvados=15 ml,s_maca=40 ml,espumante=80 ml,hortela=3 folha|Aperte a hortelã de leve com o Calvados na taça.;Junte o suco de maçã.;Complete com espumante.|Do bar do hotel Ritz, em Paris.@França
Café liégeois|high|#5a3420,#f0e0cc|cafe=100 ml,acucar=1 colher de chá,sorvete=2 bola,chantilly=2 colher de sopa*|Adoce o café e deixe gelar.;Ponha o sorvete no copo.;Despeje o café gelado por cima.|@França
Apfelschorle|high|#ecd078,#faf2cc|s_maca=130 ml,gas=130 ml,gelo=0.5 copo|Ponha o gelo e o suco de maçã no copo.;Complete com água com gás.|@Alemanha
Spezi|high|#8a4420,#e0a060|cola=125 ml,fanta=125 ml,limao=1 fatia*,gelo=0.5 copo|Ponha o gelo no copo.;Junte o refrigerante de cola e o de laranja.|@Alemanha
Diesel|mug|#6a3414,#c88850|cerveja=200 ml,cola=150 ml|Ponha a cerveja gelada na caneca.;Complete com refrigerante de cola, devagar.|@Alemanha
Berliner Weisse com framboesa|copao|#e8586c,#fac0c4|cervtrigo=300 ml,x_frambo=25 ml|Ponha o xarope de framboesa no copo.;Complete com a cerveja de trigo devagar.|A verde leva xarope de ervas.@Alemanha
Lumumba|mug|#6a4028,#d0b098|leite=180 ml,chocolate=2 colher de sopa,rumescuro|conhaque=40 ml,chantilly=1 colher de sopa*|Esquente o leite com o chocolate na panela, sem ferver.;Desligue o fogo e junte o rum.;Sirva na caneca.|@Alemanha
Pharisäer|mug|#3a2014,#f0e4d4|cafe=140 ml,rumescuro=40 ml,acucar=2 colher de chá,chantilly=2 colher de sopa|Dissolva o açúcar no café quente, na caneca.;Junte o rum.;Cubra com o chantilly e beba sem mexer.|A nata escondia o cheiro do rum em uma festa de batizado.@Alemanha
Jagertee|mug|#a84428,#e4a888|cha=120 ml,rumescuro=40 ml,tinto=60 ml,s_laranja|laranja=30 ml,acucar=2 colher de chá,cravo=2 un,canela=1 un|Esquente o chá pronto, o vinho, o suco de laranja, o açúcar, o cravo e a canela na panela, sem ferver.;Desligue o fogo e junte o rum.;Coe na caneca.|É o chá do caçador, dos Alpes.@Áustria
Treacle|rocks|#6a3414,#c08c58|rumescuro=50 ml,s_maca=15 ml,acucar=1 colher de chá,bitter=2 gota,gelo=4 cubo|Mexa o açúcar com a Angostura e um pouco do rum no copo.;Junte o gelo e o resto do rum e mexa por 20 segundos.;Junte o suco de maçã por cima.|@Inglaterra
Breakfast martini|coupe|#f0a040,#fcdcac|gin=45 ml,laranjal=15 ml,siciliano|limao=15 ml de suco,geleia_l=1 colher de chá,gelo=1 copo|Mexa a geleia de laranja com o gin na coqueteleira até soltar.;Junte o licor de laranja, o suco do limão e o gelo e bata com força.;Coe para a taça gelada.|De Londres.@Inglaterra
Cameron's kick|coupe|#e0c088,#f8ecd0|whisky=50 ml,siciliano|limao=15 ml de suco,x_orgeat=15 ml,gelo=1 copo|Bata whisky, suco do limão e xarope de amêndoas com gelo na coqueteleira.;Coe para a taça gelada.|O original mistura whisky escocês e irlandês.@Inglaterra
Glögg|mug|#8a1828,#d47c80|tinto=150 ml,conhaque|vodka=20 ml,passas=1 colher de sopa,cardamomo=2 un,canela=1 un,cravo=3 un,acucar=1 colher de sopa|Esquente o vinho com o cardamomo, a canela, o cravo e o açúcar na panela por 10 minutos, sem ferver.;Desligue o fogo e junte o conhaque.;Coe na caneca e ponha a uva-passa.|É o vinho quente do Natal sueco.@Suécia
Café karsk|mug|#3a2014,#8a6040|cafe=150 ml,vodka|aquavit=30 ml,acucar=2 colher de chá|Dissolva o açúcar no café quente, na caneca.;Junte a vodka e mexa.|@Noruega
Lonkero|high|#f0e8c0,#fbf8e8|gin=45 ml,s_toranja|toranja=60 ml,soda=120 ml,gelo=1 copo|Encha o copo de gelo.;Junte o gin e o suco de toranja.;Complete com refrigerante de limão.|Foi criado para as Olimpíadas de Helsinque, em 1952.@Finlândia
Sbiten|mug|#b86a28,#ecc490|agua=220 ml,mel=2 colher de sopa,gengibre=3 fatia,canela=1 un,cravo=3 un|Ferva a água com gengibre, canela e cravo na panela por 10 minutos.;Desligue o fogo, junte o mel e mexa.;Coe na caneca.|@Rússia
Café raf|mug|#c8a080,#f0e2d0|cafe=40 ml,creme=80 ml,leite=60 ml,acucar=2 colher de chá,baunilha=2 gota|Esquente o creme de leite, o leite, o açúcar e a baunilha na panela, sem ferver.;Junte o café.;Bata com um batedor até espumar e sirva na caneca.|@Rússia
Szarlotka|high|#e4c868,#f8eec4|vodka=50 ml,s_maca=150 ml,canela=1 pitada*,maca=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte a vodka.;Complete com suco de maçã e mexa.|@Polônia
Wściekły pies|shot|#c81830,#f0b0a8,#eef2f2|x_frambo|grenadine=10 ml,vodka=30 ml,pimenta=3 gota|Ponha o xarope no fundo do copinho.;Despeje a vodka devagar, nas costas de uma colher.;Pingue o molho de pimenta.|@Polônia
Fröccs|wine|#eee8b4,#fbf9e4|branco|rose=120 ml,gas=120 ml|Ponha o vinho bem gelado na taça.;Complete com água com gás gelada.|@Hungria
Rakomelo|shot|#d89838,#f4d498|arak|grappa=35 ml,mel=1 colher de chá,agua=1 colher de sopa,canela=1 un,cravo=1 un|Esquente o mel com a canela, o cravo e a água na panela até soltar cheiro.;Desligue o fogo e só então junte o arak.;Coe no copinho e beba morno.|Bebida forte pega fogo: junte longe da chama.@Grécia
Frappé grego|high|#8a5c38,#e8d8c4|cafesol=2 colher de chá,acucar=2 colher de chá,agua=150 ml,leite=40 ml?,gelo=1 copo|Bata o café solúvel, o açúcar e um pouco da água na coqueteleira até virar espuma.;Despeje no copo com gelo.;Complete com o resto da água e o leite.|@Grécia
Limonana|high|#a8d070,#e8f4d0|limao=1.5 un,hortela=15 folha,acucar=2 colher de sopa,agua=180 ml,gelo=1 copo|Bata o suco do limão, a hortelã, o açúcar, a água e o gelo no liquidificador.;Sirva na hora.|@Líbano
Chá de menta marroquino|mug|#b8b050,#e8e4b0|cha_v=200 ml,hortela=10 folha,acucar=1 colher de sopa|Faça o chá verde com a água quente, a hortelã e o açúcar e espere 4 minutos.;Coe na caneca, despejando do alto para espumar.|@Marrocos
Chá karak|mug|#c08448,#ecd0a8|cha=120 ml,leite=100 ml,condensado=20 ml,cardamomo=3 un,gengibre=1 fatia|Ferva o chá com o cardamomo e o gengibre na panela por 5 minutos.;Junte o leite e o leite condensado e esquente até subir.;Coe na caneca.|@Emirados Árabes
Dawa|rocks|#ecdc98,#faf4d8|vodka=50 ml,limao=1 un,mel=1 colher de sopa,gelo=1 copo|Corte o limão em pedaços e amasse com o mel no copo.;Encha de gelo, junte a vodka e mexa.|O nome quer dizer remédio, mas não cura nada.@Quênia
Springbokkie|shot|#1c9458,#ecd8bc|menta_l=25 ml,irlandes=20 ml|Ponha o licor de menta no fundo do copinho.;Despeje o licor cremoso devagar, nas costas de uma colher, para ficar em camadas.|Leva as cores da camisa do time de rúgbi do país.@África do Sul
Don Pedro|high|#c8a078,#f4e8d8|sorvete=2 bola,whisky|cafe_l=40 ml,creme=50 ml,granulado=1 colher de chá*|Bata o sorvete, o whisky e o creme de leite no liquidificador só até misturar.;Sirva no copo.|É a sobremesa de beber dos restaurantes de lá.@África do Sul
Rock shandy|high|#f0c890,#fbeed8|soda=110 ml,gas=110 ml,bitter=4 gota,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo.;Junte o refrigerante de limão e a água com gás.;Pingue a Angostura e mexa uma vez.|A Angostura tem álcool, mas aqui são só gotas.@África do Sul
Chapman|copao|#f06038,#fcc4a0|fanta=150 ml,soda=150 ml,grenadine=20 ml,bitter=3 gota,limao=10 ml de suco,pepino=3 fatia*,laranja=1 fatia*,gelo=1 copo|Encha o copo de gelo.;Junte a groselha, o suco do limão e a Angostura.;Complete com os refrigerantes de laranja e de limão e mexa de leve.|É o drink das festas da Nigéria.@Nigéria
Bissap|high|#a01838,#e890a0|hibflor=1 colher de sopa,agua=250 ml,hortela=5 folha,gengibre=2 fatia,acucar=1 colher de sopa,baunilha=2 gota?,gelo=1 copo|Ferva a água com o hibisco seco e o gengibre na panela por 5 minutos.;Desligue o fogo, junte a hortelã, o açúcar e a baunilha e deixe esfriar.;Coe para um copo com gelo.|@Senegal
Gnamakoudji|high|#e8cc70,#f8f0c8|gengibre=5 fatia,s_abacaxi|abacaxi=80 ml,limao=20 ml de suco,acucar=1 colher de sopa,agua=130 ml,gelo=1 copo|Bata o gengibre, o suco de abacaxi, o suco do limão, o açúcar e a água no liquidificador.;Coe para um copo com gelo.|É forte de gengibre: comece com menos se não estiver acostumado.@Costa do Marfim
Café touba|mug|#3a2010,#8a6844|cafe=180 ml,cravo=2 un,pimr=1 pitada,acucar=2 colher de chá|Esquente o café com o cravo e a pimenta-do-reino na panela por 3 minutos.;Coe na caneca e adoce com o açúcar.|O original leva uma pimenta africana chamada djar.@Senegal
Limonada indiana|high|#e4ec9c,#f8fae0|limao=1 un,acucar=1 colher de sopa,sal=1 pitada,pimr=1 pitada?,gas=200 ml,gelo=1 copo|Mexa o suco do limão com o açúcar, o sal e a pimenta-do-reino no copo.;Encha de gelo e complete com água com gás.|É doce e salgada ao mesmo tempo.@Índia
Lassi de rosas|high|#f4b0c0,#fdeaee|iogurte=150 ml,leite=60 ml,x_rosas=25 ml,gelo=0.5 copo|Bata o iogurte, o leite, o xarope de rosas e o gelo no liquidificador.;Sirva na hora.|@Índia
Golden milk|mug|#ecb840,#fae4a4|leite=220 ml,curcuma=1 colher de chá,gengibre=2 fatia,canela=1 pitada,pimr=1 pitada,mel=2 colher de chá|Esquente o leite com a cúrcuma, o gengibre, a canela e a pimenta-do-reino na panela por 5 minutos, em fogo baixo.;Coe na caneca e adoce com o mel.|Cuidado: a cúrcuma mancha roupa e bancada.@Índia
Sabai sabai|high|#e4c060,#f8ecc0|rumouro=45 ml,limao=25 ml de suco,acucar=1 colher de sopa,manjericao=6 folha,gas=80 ml,gelo=1 copo|Aperte o manjericão de leve com o açúcar e o suco do limão no copo.;Encha de gelo, junte o rum e mexa.;Complete com água com gás.|Quer dizer relaxe. Lá usam manjericão tailandês.@Tailândia
Siam sunray|high|#ecf0c0,#fbfcec|vodka=30 ml,coco_l=30 ml,limao=15 ml de suco,acucar=1 colher de chá,pimentad=1 fatia,capim=2 folha,gengibre=1 fatia,gas=80 ml,gelo=1 copo|Amasse a pimenta, o capim-limão e o gengibre com o açúcar na coqueteleira.;Junte vodka, rum de coco, suco do limão e gelo e bata por 10 segundos.;Coe para um copo com gelo.;Complete com água com gás.|@Tailândia
Nom yen|high|#f490a8,#fdd8e0|leite=200 ml,grenadine=25 ml,condensado=1 colher de sopa?,gelo=1 copo|Mexa a groselha com o leite condensado no copo.;Encha de gelo e complete com o leite.|O original usa xarope de uma fruta chamada salak.@Tailândia
Café vietnamita com ovo|mug|#4a2814,#f8e0a0|cafe=80 ml,ovoi=1 un,condensado=30 ml|Separe a gema do ovo.;Bata a gema do ovo com o leite condensado e um batedor até virar um creme claro.;Ponha o café bem quente na caneca e cubra com o creme.|Use gema pasteurizada ou bem fresca. Nasceu em Hanói, em 1946, quando faltava leite.@Vietnã
Café com sal|high|#5a3420,#f4ead8|cafe=80 ml,condensado=25 ml,creme=40 ml,sal=1 pitada,gelo=1 copo|Ponha o leite condensado e o café no copo e mexa.;Encha de gelo.;Bata o creme de leite com o sal e um batedor até engrossar e ponha por cima.|É da cidade de Hue.@Vietnã
Teh tarik|mug|#c08040,#ecd0a4|cha=200 ml,condensado=40 ml|Misture o chá preto bem forte e quente com o leite condensado em um copo grande.;Passe de um copo para o outro, do alto, umas 6 vezes, até espumar.;Sirva na caneca.|Faça em cima da pia: o chá está quente.@Malásia
Bandung|high|#f49cb4,#fddce6|x_rosas=30 ml,leite=150 ml,condensado=1 colher de sopa,gelo=1 copo|Mexa o xarope de rosas com o leite condensado no copo.;Encha de gelo e complete com o leite.|@Malásia
Yuenyeung|mug|#8a5430,#dcc0a0|cha=120 ml,cafe=60 ml,condensado=30 ml|Misture o chá preto quente e forte com o café na caneca.;Junte o leite condensado e mexa.|Mistura de café com chá: tem bastante cafeína.@Hong Kong
Sago't gulaman|high|#b8783c,#e8c898|rapadura=2 colher de sopa,agua=200 ml,baunilha=2 gota,tapioca=3 colher de sopa,gelo=1 copo|Ferva a rapadura com a água na panela até dissolver e deixe esfriar.;Junte a baunilha.;Ponha as bolinhas de tapioca cozidas e o gelo no copo e complete com a calda.|@Filipinas
Jamu de cúrcuma|high|#f0a828,#fcdc94|curcuma=2 colher de chá,gengibre=4 fatia,limao=20 ml de suco,mel=1 colher de sopa,agua=200 ml,gelo=0.5 copo|Ferva a água com a cúrcuma e o gengibre na panela por 10 minutos.;Desligue o fogo, junte o mel e deixe esfriar.;Coe para um copo com gelo e junte o suco do limão.|Cuidado: a cúrcuma mancha.@Indonésia
Makgeolli com mel|rocks|#f4ecd0,#fdfaee|makg=180 ml,mel=2 colher de chá,canela=1 pitada*|Agite a garrafa de makgeolli de leve antes de abrir.;Mexa o mel com um pouco da bebida no copo.;Complete com o resto.|Makgeolli é uma bebida de arroz fermentado, branca e leve.@Coreia do Sul
Makgeolli com morango|high|#f49cac,#fde0e4|makg=150 ml,morango=5 un,acucar=2 colher de chá,soda=50 ml,gelo=0.5 copo|Bata o makgeolli, os morangos e o açúcar no liquidificador.;Sirva no copo com gelo e complete com refrigerante de limão.|@Coreia do Sul
Dalgona|high|#c08c54,#f4ece0|cafesol=2 colher de sopa,acucar=2 colher de sopa,agua=30 ml,leite=200 ml,gelo=1 copo|Bata o café solúvel, o açúcar e a água quente com um batedor até virar um creme firme.;Encha o copo de gelo e junte o leite.;Ponha o creme de café por cima.|Tem bastante cafeína.@Coreia do Sul
Leite de banana coreano|high|#f8ecb0,#fefae4|banana=1 un,leite=200 ml,acucar=2 colher de chá,baunilha=2 gota,gelo=0.5 copo|Bata a banana, o leite, o açúcar, a baunilha e o gelo no liquidificador.;Coe, se quiser bem liso, e sirva no copo.|@Coreia do Sul
Leite de morango coreano|high|#e83850,#fdf2f0|morango=6 un,acucar=1 colher de sopa,leite=180 ml,gelo=0.5 copo|Pique os morangos e amasse com o açúcar no copo.;Espere 10 minutos.;Junte o gelo e despeje o leite devagar, sem mexer, para ficar em camadas.|@Coreia do Sul
Hwachae de melancia|copao|#f4707c,#fcd4d4|melancia=2 fatia,morango=3 un,leite=100 ml,soda=150 ml,condensado=1 colher de sopa?,gelo=1 copo|Corte a melancia e o morango em cubos, sem semente.;Ponha as frutas e o gelo no copo.;Junte o leite, o leite condensado e o refrigerante de limão e mexa de leve.|Coma as frutas com colher.@Coreia do Sul
Soda de melão com sorvete|high|#5cc860,#d8f4d0|x_melao=30 ml,gas=150 ml,sorvete=1 bola,cereja_c=1 un*,gelo=1 copo|Encha o copo de gelo e junte o xarope de melão.;Complete com água com gás.;Ponha o sorvete por cima.|É dos cafés japoneses.@Japão
Tamagozake|mug|#f0dc90,#fbf4d4|sake=120 ml,ovoi=1 un,mel=1 colher de sopa|Bata o ovo com o mel e um batedor em uma tigela.;Esquente o saquê na panela em fogo baixo, sem ferver.;Despeje o saquê aos poucos no ovo, mexendo sempre, e sirva na caneca.|O ovo fica pouco cozido: use ovo pasteurizado.@Japão
Cassis com laranja|high|#8a1c48,#f8a850|cassis=45 ml,s_laranja|laranja=130 ml,gelo=1 copo|Encha o copo de gelo e ponha o licor de cassis.;Complete com suco de laranja devagar.|É dos mais pedidos nos bares do Japão.@Japão
Chuhai de toranja|high|#f8b0a0,#fde4dc|shochu=45 ml,s_toranja|toranja=70 ml,gas=110 ml,gelo=1 copo|Encha o copo de gelo.;Junte o shochu e o suco de toranja e mexa.;Complete com água com gás.|@Japão
Million dollar|coupe|#f0a8a0,#fde4e0|gin=40 ml,rosso=15 ml,s_abacaxi|abacaxi=20 ml,grenadine=1 colher de chá,ovo=15 ml?,gelo=1 copo|Bata gin, vermute, suco de abacaxi, groselha e a clara com gelo na coqueteleira, com força.;Coe para a taça gelada.|Nasceu em um hotel de Yokohama.@Japão
Saketini|mart|#eef2e4,#fbfcf8|gin=45 ml,sake=20 ml,pepino=1 fatia*,gelo=1 copo|Mexa gin e saquê com gelo por 30 segundos.;Coe para a taça gelada.|@Japão
Lemon, lime and bitters|high|#f4b880,#fdeedc|soda=200 ml,limao=15 ml de suco,bitter=5 gota,gelo=1 copo|Molhe o copo por dentro com a Angostura.;Encha de gelo e junte o suco do limão.;Complete com refrigerante de limão.|A Angostura tem álcool, mas são só gotas.@Austrália
Café gelado australiano|high|#8a5c3c,#f0e0cc|cafe=60 ml,leite=150 ml,sorvete=1 bola,acucar=1 colher de chá?,chantilly=1 colher de sopa*,gelo=0.5 copo|Ponha o gelo, o café frio e o leite no copo e mexa.;Ponha o sorvete por cima.|@Austrália
Bourbon milk punch|rocks|#f0e0c4,#fcf8ee|whisky=45 ml,leite=80 ml,creme=20 ml,acucar=2 colher de chá,baunilha=2 gota,noz=1 pitada*,gelo=1 copo|Bata whisky, leite, creme de leite, açúcar e baunilha com gelo na coqueteleira.;Coe para um copo com gelo.|De Nova Orleans.@Estados Unidos
Dirty Shirley|high|#e83c50,#fbb4b4|vodka=45 ml,gingerale|soda=150 ml,grenadine=15 ml,cereja_c=1 un*,gelo=1 copo|Encha o copo de gelo.;Junte a vodka e a groselha.;Complete com ginger ale e mexa de leve.|@Estados Unidos
Transfusion|high|#6a2c70,#c8a0cc|vodka=45 ml,s_uva=50 ml,gingerale=100 ml,limao=10 ml de suco,gelo=1 copo|Encha o copo de gelo.;Junte a vodka, o suco de uva e o suco do limão.;Complete com ginger ale.|É o drink dos campos de golfe.@Estados Unidos
Hot buttered rum|mug|#c88438,#f4dca8|rumescuro=45 ml,manteiga=1 colher de chá,acucar=2 colher de chá,canela=1 pitada,noz=1 pitada*,agua=150 ml|Misture a manteiga com o açúcar e a canela no fundo da caneca.;Junte o rum.;Complete com água quente e mexa até derreter.|@Estados Unidos
Orange blossom|coupe|#f8b04c,#fde4b8|gin=45 ml,s_laranja|laranja=45 ml,rosso=10 ml?,gelo=1 copo|Bata gin, suco de laranja e vermute com gelo na coqueteleira.;Coe para a taça gelada.|@Estados Unidos
Lava flow|furacao|#e83c48,#fbf0c8|morango=5 un,rum=25 ml,coco_l=25 ml,banana=0.5 un,s_abacaxi|abacaxi=60 ml,leitecoco=50 ml,gelo=1 copo|Bata os morangos com o rum branco e o rum de coco no liquidificador e ponha no fundo da taça.;Lave o copo do liquidificador e bata a banana, o suco de abacaxi, o leite de coco e o gelo.;Despeje devagar: o vermelho sobe pela borda.|@Havaí
Egg cream|high|#8a5c3c,#f2e6d8|x_choc=30 ml,leite=60 ml,gas=150 ml|Ponha o xarope de chocolate e o leite bem gelado no copo.;Despeje a água com gás com força, mexendo rápido, até fazer espuma.|De Nova York. Não leva ovo nem creme.@Estados Unidos
Cajuína sour|rocks|#e8b860,#f8e4b8|cachaca=50 ml,cajuina=50 ml,limao=20 ml de suco,acucar=1 colher de chá,gelo=1 copo|Bata cachaça, suco do limão e açúcar com gelo na coqueteleira.;Despeje tudo no copo, com o gelo.;Complete com cajuína.|
Caju com gengibre e cachaça|high|#f0b860,#fae4b8|cachaca=50 ml,s_caju=100 ml,gingerbeer|gingerale=80 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo.;Junte a cachaça e o suco de caju.;Complete com ginger beer e mexa de leve.|
Cachaça com pitanga|rocks|#e03828,#f8b8a8|cachaca=60 ml,pitanga=8 un,acucar=2 colher de chá,gelo=1 copo|Tire o caroço da pitanga e amasse com o açúcar no copo.;Encha de gelo, junte a cachaça e mexa.|
Cachaça com capim-limão|high|#d8e08c,#f4f6d8|cachaca=50 ml,x_capim=20 ml,limao=20 ml de suco,gas=100 ml,gelo=1 copo|Bata cachaça, xarope de capim-limão e suco do limão com gelo na coqueteleira.;Despeje tudo no copo, com o gelo.;Complete com água com gás.|
Cachaça com cumaru e mel|rocks|#d8a050,#f4dcb0|cachaca=50 ml,mel=1 colher de sopa,limao=20 ml de suco,cumaru=1 un*,gelo=1 copo|Bata cachaça, mel e suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.;Rale um pouquinho de cumaru por cima.|Use só um pouquinho de cumaru, porque ele é forte.
Cachaça com cacau|mart|#6a4028,#c8a890|cachaca=45 ml,cacau_l=25 ml,creme=25 ml,gelo=1 copo|Bata cachaça, licor de cacau e creme de leite com gelo na coqueteleira.;Coe para a taça gelada.|
Cachaça com umbu e mel|rocks|#c0cc70,#eef0cc|cachaca=60 ml,umbu=4 un,mel=1 colher de sopa,gelo=1 copo|Tire o caroço do umbu e amasse com o mel no copo.;Encha de gelo, junte a cachaça e mexa.|
Cachaça com seriguela|rocks|#e88030,#f8d0a0|cachaca=60 ml,seriguela=5 un,acucar=2 colher de chá,gelo=1 copo|Tire o caroço da seriguela e amasse com o açúcar no copo.;Encha de gelo, junte a cachaça e mexa.|
Cachaça com rapadura e limão-cravo|rocks|#d08038,#f0cc98|cachaca=60 ml,limacravo=30 ml de suco,rapadura=1 colher de sopa,gelo=1 copo|Rale a rapadura e mexa com o suco do limão-cravo no copo até dissolver.;Junte a cachaça e o gelo e mexa.|
Mule de caju|cobre|#f0b860,#fae4b8|cachaca|vodka=50 ml,s_caju=60 ml,limao=15 ml de suco,gingerbeer|gingerale=100 ml,gelo=1 copo|Encha a caneca de gelo.;Junte a cachaça, o suco de caju e o suco do limão.;Complete com ginger beer.|
Spritz brasileiro|wine|#f08a40,#fcd8b0|cachaca=30 ml,aperol=40 ml,espumante=90 ml,laranja=1 fatia*,gelo=1 copo|Encha a taça de gelo.;Junte a cachaça e o Aperol.;Complete com espumante e mexa uma vez.|
Bombeirinho com limão e gás|high|#e84a60,#f8c0c8|cachaca=50 ml,grenadine=20 ml,limao=20 ml de suco,gas=120 ml,gelo=1 copo|Encha o copo de gelo.;Junte a cachaça, o xarope de groselha e o suco do limão e mexa.;Complete com água com gás.|
Rabo de galo defumado de café|americano|#6a3020,#c89080|cachaca=50 ml,rosso=20 ml,cafe_l=10 ml,laranja=1 fatia*,gelo=3 cubo|Ponha o gelo no copo com a cachaça, o vermute e o licor de café.;Mexa por 20 segundos.|
Quentão de vinho branco|mug|#ecd890,#faf2cc|branco=200 ml,gengibre=3 fatia,canela=1 un,cravo=4 un,acucar=2 colher de sopa,maca=0.5 un|Pique a maçã.;Ferva o gengibre, a canela, o cravo e o açúcar com um pouco de água por 10 minutos, em fogo baixo.;Junte o vinho branco e a maçã e esquente sem ferver.;Coe e sirva quente na caneca.|
Quentão de laranja|mug|#e8983a,#f8d8a0|cachaca=60 ml,s_laranja=150 ml,gengibre=3 fatia,canela=1 un,cravo=3 un,acucar=1 colher de sopa|Esquente o suco de laranja com gengibre, canela, cravo e açúcar em fogo baixo por 10 minutos.;Desligue o fogo e junte a cachaça.;Coe e sirva quente na caneca.|
Batida de milho-verde|high|#f4dc78,#fcf2c8|cachaca=50 ml,leitecoco=60 ml,condensado=40 ml,canela=1 pitada*,gelo=1 copo|Bata a cachaça, o leite de coco, o leite condensado e o gelo no liquidificador.;Sirva com canela por cima.|Se tiver, bata junto 3 colheres de sopa de milho-verde cozido.
Batida de coco com abacaxi|high|#f8ecc0,#fdf8e4|cachaca|vodka=50 ml,leitecoco=50 ml,abacaxi=2 fatia,condensado=30 ml,gelo=1 copo|Pique o abacaxi.;Bata tudo no liquidificador até ficar cremoso.;Sirva na hora.|
Batida de cajá com coco|high|#f0b850,#fce8c0|cachaca|vodka=50 ml,caja=80 g,leitecoco=50 ml,condensado=30 ml,gelo=1 copo|Tire o caroço do cajá.;Bata a cachaça, o cajá, o leite de coco, o leite condensado e o gelo no liquidificador.;Sirva na hora.|
Batida de goiabada com queijo|high|#e08078,#f8d4d0|cachaca|vodka=50 ml,goiabada=2 fatia,creme=50 ml,leite=60 ml,gelo=1 copo|Pique a goiabada.;Bata a cachaça, a goiabada, o creme de leite, o leite e o gelo no liquidificador.;Sirva na hora.|
Caipirinha de caju com mel|rocks|#f4b858,#fce8c0|cachaca=60 ml,caju=1 un,mel=1 colher de sopa,limao=0.5 un,gelo=1 copo|Pique o caju e o limão.;Amasse com o mel no copo.;Encha de gelo, junte a cachaça e mexa.|
Caipirinha de carambola|rocks|#e8d850,#f8f2c0|cachaca=60 ml,carambola=0.5 un,acucar=2 colher de chá,gelo=1 copo|Fatie a carambola e amasse com o açúcar no copo.;Encha de gelo, junte a cachaça e mexa.|
Caipirinha de limão com gengibre|rocks|#dce498,#f6f8dc|cachaca=60 ml,limao=1 un,gengibre=2 fatia,acucar=2 colher de chá,gelo=1 copo|Corte o limão em pedaços e tire o miolo branco.;Amasse o limão, o gengibre e o açúcar no copo.;Encha de gelo, junte a cachaça e mexa.|
Caipirinha de três limões|rocks|#e0e880,#f8fad8|cachaca=60 ml,limao=0.5 un,siciliano=0.5 un,limacravo=0.5 un,acucar=2 colher de chá,gelo=1 copo|Corte os limões em pedaços e tire o miolo branco.;Amasse limão, limão-siciliano e limão-cravo com o açúcar no copo.;Encha de gelo, junte a cachaça e mexa.|
Caipiroska de caju com limão|rocks|#f0b860,#fae8c8|vodka=60 ml,caju=1 un,limao=0.5 un,acucar=2 colher de chá,gelo=1 copo|Pique o caju e o limão.;Amasse com o açúcar no copo.;Encha de gelo, junte a vodka e mexa.|
Copão de vodka com melancia|copao|#f05870,#fbc8d0|vodka=50 ml,energetico=250 ml,x_melancia=20 ml,gelo_sab=1 copo|Encha o copão de gelo saborizado.;Junte a vodka e o xarope de melancia.;Complete com energético e mexa de leve.|
Copão de whisky com maracujá|copao|#f0a838,#fce0a8|whisky=50 ml,x_maracuja=20 ml,energetico=250 ml,gelo_coco=1 copo|Encha o copão de gelo de coco.;Junte o whisky e o xarope de maracujá.;Complete com energético e mexa de leve.|
Copão de cachaça com guaraná|copao|#d89848,#f4dcb0|cachaca=50 ml,guarana=300 ml,limao=1 un,gelo=1 copo|Encha o copão de gelo.;Junte a cachaça e o suco do limão.;Complete com guaraná.|
Copão sem álcool de morango|copao|#f05068,#fbc4cc|x_morango=30 ml,soda=300 ml,morango=2 un*,gelo=1 copo|Encha o copão de gelo e junte o xarope de morango.;Complete com refrigerante de limão e mexa de leve.|
Guaraná com açaí e limão|high|#5a2858,#c0a0c0|acai=100 g,guarana=160 ml,limao=0.5 un,gelo=1 copo|Bata o açaí com o suco do limão e metade do guaraná no liquidificador.;Sirva com gelo e complete com o resto do guaraná.|
Tereré de hortelã com laranja|copao|#b0c070,#e4eac8|ervam=3 colher de sopa,s_laranja=200 ml,hortela=6 folha,gelo=1 copo|Ponha a erva-mate e a hortelã no copo.;Junte o gelo e o suco de laranja bem gelado.;Espere 2 minutos e beba com bomba.|
Suco de caju com hortelã|high|#f4c070,#fcead0|s_caju=200 ml,hortela=5 folha,limao=0.5 un,gelo=1 copo|Bata o suco de caju, a hortelã e o suco do limão no liquidificador.;Sirva com gelo.|
Refresco de caju e maracujá|high|#f4b850,#fce4b0|s_caju=100 ml,s_maracuja=100 ml,gas=50 ml,gelo=1 copo|Encha o copo de gelo.;Junte o suco de caju e o suco de maracujá e mexa.;Complete com água com gás.|
Limonada de rapadura com gengibre|high|#d0a058,#f0dcb0|limao=1 un,rapadura=1 colher de sopa,gengibre=2 fatia,agua=200 ml,gelo=1 copo|Bata o suco do limão, a rapadura, o gengibre e a água no liquidificador.;Coe para um copo com gelo.|
Cupuaçu com coco|high|#f4ecd4,#fdfaf0|p_cupuacu|cupuacu=100 g,leitecoco=50 ml,condensado=30 ml,agua=100 ml,gelo=1 copo|Bata o cupuaçu, o leite de coco, o leite condensado, a água e o gelo no liquidificador.;Sirva na hora.|
Licor de café caseiro|shot|#4a2814,#b09078|cachaca=300 ml,cafe=200 ml,acucar=12 colher de sopa,baunilha=1 colher de chá?|Mexa o café quente com o açúcar até dissolver e deixe esfriar.;Junte a cachaça e a baunilha em um pote com tampa.;Deixe descansar na geladeira por 24 horas.;Sirva gelado no copinho.|É um pote inteiro. Guarde na geladeira e escreva a data nele.
Cachaça curtida no abacaxi|shot|#f0d050,#faf0c0|cachaca=300 ml,abacaxi=4 fatia,canela=1 un|Pique o abacaxi.;Ponha a cachaça, o abacaxi e a canela em um pote com tampa.;Deixe descansar na geladeira por 48 horas.;Coe e sirva no copinho.|É um pote inteiro. Quanto mais descansa, mais gosto pega.
Vodka curtida no morango|shot|#e83850,#f8b8c0|vodka=300 ml,morango=10 un,acucar=2 colher de sopa|Pique o morango.;Ponha a vodka, o morango e o açúcar em um pote com tampa.;Deixe descansar na geladeira por 24 horas.;Coe e sirva no copinho ou em outro drink.|É um pote inteiro. Quanto mais descansa, mais gosto pega.
Gin tônica de hibisco curtido|wine|#c83868,#f4b0c8|gin=50 ml,hibisco=1 colher de chá,tonica=150 ml,gelo=1 copo|Ponha o gin e o chá de hibisco (seco) em um pote com tampa.;Deixe descansar na geladeira por 2 horas.;Coe para a taça com gelo.;Complete com água tônica e mexa uma vez.|O gin fica rosa e com gosto de fruta.
Jarra de sangria tropical|jarra|#d84050,#f4a8a0|tinto=750 ml,s_laranja=300 ml,abacaxi=2 fatia,maracuja=1 un,laranja=1 un,soda=350 ml,gelo=2 copo|Pique o abacaxi e corte a laranja em rodelas.;Ponha as frutas, o vinho e o suco de laranja na jarra.;Deixe na geladeira por 1 hora.;Junte o gelo e o refrigerante de limão, mexa de leve e sirva.|Uma garrafa de vinho de 750 ml dá uma jarra.
Jarra de clericot de verão|jarra|#f0e090,#fbf6d4|branco=750 ml,morango=8 un,uva=12 un,pessego=1 un,gas=300 ml,gelo=2 copo|Pique o morango, a uva e o pêssego.;Ponha as frutas e o vinho na jarra e deixe na geladeira por 1 hora.;Junte o gelo e a água com gás, mexa de leve e sirva.|Uma garrafa de vinho de 750 ml dá uma jarra.
Jarra de caipirinha|jarra|#dce498,#f6f8dc|cachaca=300 ml,limao=5 un,acucar=5 colher de sopa,gelo=5 copo|Corte os limões em pedaços e tire o miolo branco.;Amasse o limão com o açúcar no fundo da jarra, com o socador.;Junte a cachaça e o gelo e mexa bem.;Sirva nos copos com o gelo.|Se os limões forem grandes, 4 bastam. Prove o açúcar antes de pôr o gelo.
Jarra de chá gelado com frutas|jarra|#d89048,#f4d8b0|cha=5 colher de chá,agua=1000 ml,mel=3 colher de sopa,pessego=1 un,limao=1 un,gelo=2 copo|Faça o chá preto com a água quente e o mel e deixe esfriar.;Pique o pêssego e corte o limão em rodelas.;Ponha tudo na jarra com o gelo, mexa e sirva.|Se for usar chá de saquinho, 4 saquinhos dão 1 litro.
Jarra de limonada rosa|jarra|#f490a0,#fcd4dc|limao=5 un,morango=10 un,acucar=6 colher de sopa,agua=1000 ml,gelo=2 copo|Bata o morango, o suco do limão, o açúcar e a água no liquidificador.;Coe para a jarra com o gelo e sirva.|Se o liquidificador for pequeno, bata com metade da água e junte o resto na jarra.
Shot brasileirinho|shot|#3aa860,#f4c840,#f6f0dc|menta_l=15 ml,marac_l=15 ml,cachaca=15 ml|Ponha o licor de menta no fundo do copinho.;Despeje o licor de maracujá devagar, nas costas de uma colher.;Despeje a cachaça do mesmo jeito, por último.|
Bandeira doce|shot|#d83040,#f0dcc0,#eaf2f4|grenadine=15 ml,irlandes=15 ml,vodka=15 ml|Ponha o xarope de groselha no fundo do copinho.;Despeje o licor cremoso devagar, nas costas de uma colher.;Despeje a vodka do mesmo jeito.|
Café em camadas|mug|#f0dca8,#f6eee0,#5a3018|condensado=30 ml,leite=100 ml,cafe=80 ml|Ponha o leite condensado no fundo da caneca.;Despeje o leite quente devagar.;Despeje o café devagar, nas costas de uma colher, para ficar em camadas.|
Pôr do sol sem álcool|high|#e83848,#ffc860|s_laranja=150 ml,s_abacaxi=50 ml,grenadine=15 ml,gelo=1 copo|Encha o copo de gelo e junte os sucos de laranja e de abacaxi.;Despeje o xarope de groselha devagar, nas costas de uma colher, e não mexa.|
Oceano em camadas|high|#2a80e0,#f8e898|blue=20 ml,vodka=40 ml,s_abacaxi=100 ml,gelo=1 copo|Encha o copo de gelo e junte o suco de abacaxi.;Mexa a vodka com o curaçau azul em outro copo.;Despeje devagar, nas costas de uma colher, para ficar em camadas.|
Bloody Mary passado|high|#d83828,#f4a898|vodka=50 ml,s_tomate=150 ml,limao=15 ml de suco,ingles=3 gota,pimenta=3 gota,sal=1 pitada,gelo=1 copo|Ponha tudo com gelo em um copo grande.;Passe de um copo para o outro, do alto, umas 6 vezes.;Coe para um copo com gelo novo.|Assim gela sem virar espuma.
Sour de cachaça com espuma|rocks|#e8d8a0,#faf6e4|cachaca=50 ml,limao=25 ml de suco,acucar=2 colher de chá,ovo=1 un,bitter=2 gota*,gelo=1 copo|Bata cachaça, suco do limão, açúcar e clara sem gelo na coqueteleira por 15 segundos.;Junte o gelo e bata de novo por 15 segundos.;Coe para um copo com gelo.|Bater primeiro sem gelo deixa a espuma mais alta.
Maracujá sour com espuma|coupe|#f4b840,#fce8b8|vodka|cachaca=50 ml,s_maracuja=40 ml,acucar=2 colher de chá,ovo=1 un,gelo=1 copo|Bata a vodka, o suco de maracujá, o açúcar e a clara sem gelo na coqueteleira por 15 segundos.;Junte o gelo e bata de novo por 15 segundos.;Coe para a taça.|
Gin fizz de morango|high|#f06078,#fbccd4|gin=50 ml,x_morango=20 ml,limao=25 ml de suco,gas=80 ml,gelo=1 copo|Bata gin, xarope de morango e suco do limão com gelo na coqueteleira.;Despeje tudo no copo, com o gelo.;Complete com água com gás.|
Margarita rústica|rocks|#dce890,#f6fad8|tequila=50 ml,laranjal=20 ml,limao=25 ml de suco,sal=1 pitada*,gelo=1 copo|Passe limão na borda do copo e encoste no sal.;Bata tequila, licor de laranja e suco do limão com gelo na coqueteleira.;Despeje tudo no copo, com o gelo.|
Tequila com goiaba|rocks|#ee8080,#f8d0cc|tequila=50 ml,s_goiaba=60 ml,limao=15 ml de suco,gelo=1 copo|Bata tequila, suco de goiaba e suco do limão com gelo na coqueteleira.;Despeje tudo no copo, com o gelo.|
Rum com caju|high|#f0b860,#fae4b8|rum=50 ml,s_caju=120 ml,limao=15 ml de suco,gelo=1 copo|Bata rum, suco de caju e suco do limão com gelo na coqueteleira.;Despeje tudo no copo, com o gelo.|
Whisky com melancia|rocks|#e85060,#f8c0c4|whisky=50 ml,s_melancia=60 ml,limao=15 ml de suco,gelo=1 copo|Bata whisky, suco de melancia e suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.|
Vodka com lichia e limão|coupe|#f4d8dc,#fdf4f4|vodka=50 ml,lichia_l|x_lichia=20 ml,limao=20 ml de suco,gelo=1 copo|Bata vodka, licor de lichia e suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|
Espumante com caju|flute|#f4d090,#fcf0d8|espumante=120 ml,s_caju=30 ml|Ponha o suco de caju na taça.;Complete com espumante bem gelado.|
Espumante com pitaya|flute|#e85aa0,#f8c4dc|espumante=120 ml,x_pitaya=15 ml|Ponha o xarope de pitaya na taça.;Complete com espumante bem gelado.|
Cerveja com maracujá e pimenta|mug|#f0b838,#fce4a4|cerveja=300 ml,s_maracuja=60 ml,pimenta=3 gota,chili|sal=1 pitada*|Passe suco na borda da caneca e encoste no sal.;Ponha o suco de maracujá e o molho de pimenta na caneca.;Complete com cerveja gelada.|
Spritz de lichia|wine|#f8d8d8,#fcf0ee|espumante=120 ml,lichia_l=30 ml,gas=30 ml,gelo=1 copo|Encha a taça de gelo.;Junte o licor de lichia e o espumante.;Complete com água com gás e mexa uma vez.|
Gin tônica de lichia|wine|#f8dcdc,#fbf4f2|gin=50 ml,x_lichia=20 ml,tonica=150 ml,limao=1 fatia*,gelo=1 copo|Encha a taça de gelo.;Junte o gin e o xarope de lichia e mexa.;Complete com água tônica.|
Soda italiana de lichia|high|#f8d0d4,#fcf2f0|x_lichia=30 ml,gas=200 ml,limao=0.5 un?,gelo=1 copo|Encha o copo de gelo e junte o xarope de lichia.;Complete com água com gás e mexa de leve.|
Soda italiana de melancia|high|#f0566a,#fbd0d4|x_melancia=30 ml,gas=200 ml,limao=0.5 un?,gelo=1 copo|Encha o copo de gelo e junte o xarope de melancia.;Complete com água com gás e mexa de leve.|
Vodka com melancia e limão|high|#f0566a,#fbd8d0|vodka=50 ml,x_melancia=20 ml,limao=20 ml de suco,gas=120 ml,gelo=1 copo|Encha o copo de gelo.;Junte a vodka, o xarope de melancia e o suco do limão e mexa.;Complete com água com gás.|
Limonada siciliana rápida|high|#f8e87a,#fdf8d8|x_sicil=30 ml,gas=200 ml,siciliano=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o xarope de limão-siciliano.;Complete com água com gás e mexa de leve.|
Gin siciliano com framboesa|rocks|#e04a70,#f8c0c8|gin=50 ml,x_frambo=20 ml,siciliano=20 ml de suco,gelo=1 copo|Bata gin, xarope de framboesa e suco do limão-siciliano com gelo na coqueteleira.;Coe para um copo com gelo.|
Sour de amarena|rocks|#8a1428,#d88090|whisky=50 ml,x_cereja=20 ml,limao=25 ml de suco,gelo=1 copo|Bata whisky, xarope de cereja e suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.|
Soda de cereja com cola|high|#4a1418,#a84a50|x_cereja=25 ml,cola=200 ml,cereja_c=1 un*,gelo=1 copo|Encha o copo de gelo e junte o xarope de cereja.;Complete com refrigerante de cola e mexa de leve.|
Cranberry com gin e tônica|wine|#d83a54,#f8c8cc|gin=50 ml,x_cranb=20 ml,tonica=150 ml,gelo=1 copo|Encha a taça de gelo.;Junte o gin e o xarope de cranberry.;Complete com água tônica e mexa uma vez.|
Mango mule|cobre|#ffb84a,#fde4b0|vodka=50 ml,x_manga=20 ml,limao=15 ml de suco,gingerbeer|gingerale=120 ml,gelo=1 copo|Encha a caneca de gelo.;Junte a vodka, o xarope de manga e o suco do limão.;Complete com ginger beer e mexa de leve.|
Rum com abacaxi e soda|high|#f4dc5a,#fcf4c8|rum=50 ml,x_abac=20 ml,limao=15 ml de suco,gas=130 ml,gelo=1 copo|Encha o copo de gelo.;Junte o rum, o xarope de abacaxi e o suco do limão e mexa.;Complete com água com gás.|
Pitaya mule|cobre|#e04a9a,#f8c0dc|vodka=50 ml,x_pitaya=20 ml,limao=15 ml de suco,gingerbeer|gingerale=120 ml,gelo=1 copo|Encha a caneca de gelo.;Junte a vodka, o xarope de pitaya e o suco do limão.;Complete com ginger beer e mexa de leve.|
Cachaça sour de jabuticaba|rocks|#5a2050,#b888a8|cachaca=50 ml,x_jabu=20 ml,limao=25 ml de suco,gelo=1 copo|Bata cachaça, xarope de jabuticaba e suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.|
Uva com limão e gás|high|#7a3a9a,#d0b0e0|x_uva=30 ml,limao=0.5 un,gas=200 ml,gelo=1 copo|Encha o copo de gelo.;Junte o xarope de uva e o suco do limão.;Complete com água com gás e mexa.|
Banana split drink|high|#f4dc90,#fdf6dc|x_banana=20 ml,sorvete=2 bola,leite=150 ml,x_choc=1 colher de sopa*|Bata o xarope de banana, o sorvete e o leite no liquidificador.;Sirva no copo com o xarope de chocolate por cima.|
Café gelado com menta|high|#4a3020,#b8a088|cafe=120 ml,x_menta=15 ml,leite=60 ml,gelo=1 copo|Encha o copo de gelo.;Junte o café frio e o xarope de menta e mexa.;Complete com o leite.|
Gin com lavanda e limão|coupe|#c8b8e8,#f2ecfa|gin=50 ml,x_lavanda=15 ml,siciliano=25 ml de suco,florc=1 un*,gelo=1 copo|Bata gin, xarope de lavanda e suco do limão-siciliano com gelo na coqueteleira.;Coe para a taça gelada.|
Limonada de lavanda|high|#d8c8f0,#f8f4fc|x_lavanda=20 ml,limao=1 un,gas=200 ml,gelo=1 copo|Esprema o limão no copo e junte o xarope de lavanda.;Encha de gelo e complete com água com gás.|
Pink lemonade com vodka|high|#f490a8,#fcdce4|vodka=50 ml,x_pinkl=25 ml,gas=150 ml,siciliano=1 fatia*,gelo=1 copo|Encha o copo de gelo.;Junte a vodka e o xarope de pink lemonade e mexa.;Complete com água com gás.|
Café caramelo salgado|mug|#a87848,#ecd8bc|cafe=150 ml,x_salgado=20 ml,leite=80 ml,chantilly=1 colher de sopa?|Esquente o leite e misture com o café quente na caneca.;Junte o xarope de caramelo salgado e mexa.;Ponha chantilly por cima, se tiver.|
Whisky com caramelo salgado|rocks|#c88a40,#f0d8b0|whisky=50 ml,x_salgado=15 ml,bitter=2 gota?,gelo=4 cubo|Ponha o gelo no copo com o whisky e o xarope de caramelo salgado.;Pingue o bitter, se tiver, e mexa por 20 segundos.|
Café gelado com avelã|high|#8a5a38,#e0c8a8|cafe=120 ml,x_avela=20 ml,leite=80 ml,gelo=1 copo|Encha o copo de gelo.;Junte o café frio e o xarope de avelã e mexa.;Complete com o leite.|
Leite de brigadeiro|high|#5a3420,#c8a890|leite=200 ml,x_brig=30 ml,granulado=1 colher de chá*,gelo=4 cubo|Ponha o gelo no copo com o leite.;Junte o xarope de brigadeiro e mexa bem.|
Brigadeiro com cachaça|rocks|#4a2818,#b89880|cachaca=40 ml,x_brig=25 ml,creme=30 ml,granulado=1 colher de chá*,gelo=1 copo|Bata cachaça, xarope de brigadeiro e creme de leite com gelo na coqueteleira.;Coe para um copo com gelo.|
Pé de moleque sour|rocks|#c08848,#f0dcb8|cachaca=50 ml,x_pemol=20 ml,limao=20 ml de suco,gelo=1 copo|Bata cachaça, xarope de pé de moleque e suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.|Leva sabor de amendoim: cuidado com alergia.
Latte de doce de leite|mug|#c89868,#f0e0c8|cafe=100 ml,x_docel=20 ml,leite=150 ml|Esquente o leite na panela, sem ferver.;Junte o café e o xarope de doce de leite na caneca.;Despeje o leite e mexa.|
Batida de polpa de maracujá|high|#f4b84a,#fdeac0|cachaca|vodka=50 ml,p_maracuja=100 g,condensado=40 ml,gelo=1 copo|Tire a polpa de maracujá do congelador 5 minutos antes.;Bata a polpa, a cachaça, o leite condensado e o gelo no liquidificador.;Sirva na hora.|
Frozen de morango com polpa|coupe|#e8405a,#f8b8c0|vodka|rum=50 ml,p_morango=100 g,limao=20 ml de suco,acucar=2 colher de chá,gelo=1 copo|Bata a polpa de morango, a vodka, o suco do limão, o açúcar e o gelo no liquidificador.;Sirva na taça.|
Batida de cupuaçu com polpa|high|#f0e8d0,#fdf8ec|cachaca|vodka=50 ml,p_cupuacu=100 g,condensado=40 ml,gelo=1 copo|Bata a polpa de cupuaçu, a cachaça, o leite condensado e o gelo no liquidificador.;Sirva na hora.|
Caipirinha de cajá com polpa|rocks|#f4b838,#fce4a8|cachaca=60 ml,p_caja=50 g,acucar=2 colher de chá,gelo=1 copo|Amasse a polpa de cajá com o açúcar no copo.;Encha de gelo, junte a cachaça e mexa.|
Refresco de acerola com laranja|high|#e84a30,#fcc8a8|p_acerola=100 g,s_laranja|laranja=150 ml,gelo=1 copo|Bata a polpa de acerola e o suco de laranja no liquidificador.;Sirva no copo com gelo.|
Smoothie de frutas vermelhas|high|#b83058,#ecb8c8|p_fv=100 g,iogurte=100 ml,leite=100 ml,mel=1 colher de sopa?|Bata a polpa de frutas vermelhas, o iogurte e o leite no liquidificador.;Adoce com mel, se quiser.|
Goiaba com gin|rocks|#ee8080,#f8d0cc|gin=50 ml,p_goiaba=50 g,limao=20 ml de suco,acucar=1 colher de chá,gelo=1 copo|Bata gin, polpa de goiaba, suco do limão e açúcar com gelo na coqueteleira.;Coe para um copo com gelo.|
Batida de graviola com polpa|high|#f4f2e8,#fdfcf8|cachaca|vodka=50 ml,p_graviola=100 g,condensado=40 ml,gelo=1 copo|Bata a polpa de graviola, a cachaça, o leite condensado e o gelo no liquidificador.;Sirva na hora.|
Yuzu highball|high|#f8f0a0,#fdfae0|whisky=50 ml,p_yuzu=1 colher de sopa,gas=150 ml,gelo=1 copo|Encha o copo de gelo.;Junte o whisky e o purê de yuzu e mexa.;Complete com água com gás.|
Saquê com yuzu|coupe|#f8f0b0,#fdfbe8|sake=60 ml,p_yuzu=1 colher de sopa,mel=1 colher de chá,gelo=1 copo|Bata saquê, purê de yuzu e mel com gelo na coqueteleira.;Coe para a taça gelada.|
Chá gelado com whisky|high|#c88a4a,#f0d8b0|whisky=50 ml,chag_p|chag_l=200 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o whisky.;Complete com o chá gelado e mexa.|
Chá gelado de pêssego com gin|high|#d89a5a,#f8e4c8|gin=50 ml,chag_p=150 ml,limao=15 ml de suco,gelo=1 copo|Encha o copo de gelo.;Junte o gin e o suco do limão.;Complete com chá gelado de pêssego e mexa.|
Vodka com chá de limão|high|#d0984a,#f4e0b8|vodka=50 ml,chag_l=200 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte a vodka.;Complete com chá gelado de limão e mexa.|
Espumante com romã|flute|#c83050,#f4b8c0|espumante=120 ml,s_roma=30 ml|Ponha o suco de romã na taça.;Complete com espumante bem gelado.|
Refresco de melancia com hortelã|high|#f0566a,#fbc8cc|s_melancia=200 ml,hortela=5 folha,limao=0.5 un?,gelo=1 copo|Encha o copo de gelo com a hortelã.;Complete com o suco de melancia e mexa.|
Vodka com frutas vermelhas|high|#b83058,#f0b0c0|vodka=50 ml,s_fv=150 ml,limao=15 ml de suco,gelo=1 copo|Encha o copo de gelo.;Junte a vodka e o suco do limão.;Complete com suco de frutas vermelhas e mexa.|
Gin com pera|coupe|#e8e4a8,#fbfae8|gin=50 ml,s_pera=50 ml,limao=15 ml de suco,acucar=1 colher de chá,gelo=1 copo|Bata gin, suco de pera, suco do limão e açúcar com gelo na coqueteleira.;Coe para a taça gelada.|
Uva branca com gás|flute|#e4e8b0,#fafbe8|s_uvab=100 ml,gas=60 ml|Ponha o suco de uva branca gelado na taça.;Complete com água com gás.|Bom para brindar sem álcool.
Maracujá sour com licor|rocks|#f0a830,#fce0a0|cachaca|vodka=40 ml,marac_l=25 ml,limao=20 ml de suco,gelo=1 copo|Bata a cachaça, o licor de maracujá e o suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.|
Chocolate com vodka|mart|#5a3420,#c0a088|vodka=40 ml,choc_l=30 ml,creme=20 ml,gelo=1 copo|Bata vodka, licor de chocolate e creme de leite com gelo na coqueteleira.;Coe para a taça gelada.|
Mule com licor de gengibre|cobre|#e0c080,#f8ecd0|vodka=40 ml,geng_l=20 ml,limao=15 ml de suco,gas=120 ml,gelo=1 copo|Encha a caneca de gelo.;Junte a vodka, o licor de gengibre e o suco do limão.;Complete com água com gás e mexa.|
Nuvem doce|coupe|#f8b8d0,#fdeef4|espumante=120 ml,x_frambo=10 ml,algodaod=1 un|Ponha o xarope de framboesa na taça e o algodão-doce por cima.;Despeje o espumante gelado devagar: o algodão-doce derrete na hora.|
Chocolate quente com marshmallow|mug|#6a3c24,#d8b898|leite=200 ml,chocolate=2 colher de sopa,marshm=3 un*|Esquente o leite na panela com o chocolate em pó, mexendo.;Sirva na caneca quando engrossar um pouco.|
Copão da galáxia|copao|#4a60c8,#b8c0f0|gin=50 ml,x_blue=20 ml,soda=200 ml,glitter=1 pitada*,gelo=1 copo|Encha o copão de gelo.;Junte o gin e o xarope de curaçau azul.;Complete com refrigerante de limão e mexa de leve.|
Copão de minhoca|copao|#8ad05a,#e0f4c8|soda=300 ml,x_maca=30 ml,jujuba=4 un*,gelo=1 copo|Encha o copão de gelo e junte o xarope de maçã verde.;Complete com refrigerante de limão e mexa de leve.|
Tiquira com limão e mel|rocks|#e8c870,#f8ecc4|tiquira=50 ml,limao=20 ml de suco,mel=1 colher de sopa,gelo=1 copo|Bata tiquira, suco do limão e mel com gelo na coqueteleira.;Coe para um copo com gelo.|A tiquira é um destilado de mandioca, típico do Maranhão.
Tiquira com guaraná|high|#e0a848,#f8e4b8|tiquira=50 ml,guarana=150 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte a tiquira e o suco do limão.;Complete com guaraná e mexa uma vez.|Com guaraná rosa, fica bem maranhense.
Tiquira tônica|high|#eef0e0,#fbfcf4|tiquira=50 ml,tonica=150 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte a tiquira.;Complete com água tônica e mexa uma vez.|
Caipirinha de tiquira com caju|rocks|#f4a850,#fce0b0|tiquira=50 ml,caju=1 un,acucar=2 colher de chá,gelo=1 copo|Corte o caju em rodelas e amasse com o açúcar no copo.;Encha de gelo, junte a tiquira e mexa.|
Caipirinha com jambu|rocks|#d8e08a,#f0f4c4|cachaca=50 ml,limao=1 un,jambu=1 un,acucar=2 colher de chá,gelo=1 copo|Corte o limão em pedaços e amasse com o açúcar e a flor de jambu no copo.;Encha de gelo, junte a cachaça e mexa.|O jambu deixa a boca formigando. Comece com pouco.
Fitzgerald com jambu|rocks|#f4d888,#fcf0c8|gin=50 ml,siciliano|limao=25 ml de suco,acucar=2 colher de chá,bitter=2 gota,jambu=1 un,gelo=1 copo|Amasse de leve a flor de jambu na coqueteleira.;Junte gin, suco do limão, açúcar, Angostura e gelo e bata.;Coe para um copo com gelo.|
Cupuaçu com jambu|rocks|#f4ecd0,#fcf8e8|cachaca=50 ml,cupuacu=60 ml de polpa,condensado=30 ml,jambu=1 un*,gelo=1 copo|Bata cachaça, polpa de cupuaçu, leite condensado e gelo no liquidificador.;Sirva no copo e enfeite com a flor de jambu.|
Cachaça de mel com limonada|high|#ecc060,#fbeec0|cach_sab=50 ml,limao=30 ml de suco,acucar=1 colher de chá?,gas=120 ml,gelo=1 copo|Encha o copo de gelo.;Junte a cachaça com mel, o suco do limão e o açúcar e mexa.;Complete com água com gás.|
Cachaça de mel com gengibre|high|#d8a040,#f4dca0|cach_sab=50 ml,gingerale|gingerbeer=120 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte a cachaça com mel.;Complete com ginger ale e mexa uma vez.|
Sour de cachaça com mel|rocks|#e8b850,#faecc0|cach_sab=60 ml,limao=25 ml de suco,ovo=15 ml?,gelo=1 copo|Bata a cachaça com mel, o suco do limão e a clara com gelo na coqueteleira.;Coe para um copo com gelo.|Já vem doce, então não precisa de açúcar.
Shot de cachaça com mel e canela|shot|#c88830,#ecc478|cach_sab=35 ml,limao=10 ml de suco,canela=1 pitada|Ponha a cachaça com mel e o suco do limão no copinho.;Polvilhe a canela.|
Licor paulista com limão|americano|#b87030,#e8b878|fogop=40 ml,limao=15 ml de suco,gelo=3 cubo|Ponha o licor e o suco do limão no copo com gelo.;Mexa por 10 segundos.|O Fogo Paulista é um licor de ervas, canela e mel.
Licor paulista com laranja|high|#f09830,#fcd898|fogop=50 ml,s_laranja|laranja=100 ml,gas=50 ml,gelo=1 copo|Encha o copo de gelo.;Junte o licor e o suco de laranja e mexa.;Complete com água com gás.|
Licor paulista com tônica|high|#d89850,#f4dcb0|fogop=40 ml,tonica=140 ml,laranja=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o licor.;Complete com água tônica e mexa uma vez.|
Chocolate quente paulista|mug|#5a3018,#a87850|fogop=30 ml,leite=200 ml,chocolate=1 colher de sopa,acucar=1 colher de chá|Esquente o leite com o chocolate e o açúcar em fogo baixo, sem ferver.;Desligue o fogo e junte o licor.;Sirva na caneca.|
Raízes com cola|high|#3a1a10,#a87048|raizes=40 ml,cola=150 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte as raízes amargas.;Complete com o refrigerante e mexa uma vez.|
Raízes com tônica e laranja|high|#8a5028,#e0b888|raizes=30 ml,tonica=140 ml,laranja=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte as raízes amargas.;Complete com água tônica e mexa uma vez.|
Cachaça com raízes amargas|americano|#6a3818,#b88858|cachaca=40 ml,raizes=15 ml,gelo=2 cubo|Ponha a cachaça e as raízes amargas no copo com gelo.;Mexa por 10 segundos.|Dose de boteco: é forte, tome devagar.
Spritz de jabuticaba|wine|#6a2048,#d898b8|jabu_l=40 ml,espumante=90 ml,gas=30 ml,jabuticaba=3 un?,gelo=1 copo|Encha a taça de gelo e junte o licor.;Complete com espumante e água com gás e mexa uma vez.;Enfeite com as jabuticabas, se tiver.|
Negroni de jabuticaba|rocks|#7a1430,#c85868|gin=30 ml,campari=30 ml,jabu_l=30 ml,laranja=1 fatia*,gelo=4 cubo|Ponha gin, Campari e licor no copo com gelo.;Mexa por 20 segundos.|
Jabuticaba dupla|rocks|#4a1838,#b87098|cachaca=40 ml,jabu_l=20 ml,jabuticaba=8 un,acucar=1 colher de chá,gelo=1 copo|Amasse as jabuticabas com o açúcar no copo.;Encha de gelo, junte a cachaça e o licor e mexa.|
Jenipapo com coco|rocks|#d8c0a0,#f4ead8|jenip_l=40 ml,leitecoco=40 ml,condensado=15 ml,gelo=1 copo|Bata o licor, o leite de coco, o leite condensado e o gelo no liquidificador.;Sirva no copo.|Licor de jenipapo é tradição nas festas juninas do Nordeste.
Jenipapo com limão e gás|high|#a87848,#e8d0b0|jenip_l=50 ml,limao=15 ml de suco,gas=120 ml,gelo=1 copo|Encha o copo de gelo.;Junte o licor e o suco do limão.;Complete com água com gás e mexa uma vez.|
Sour de pequi|rocks|#ecc838,#fbf0b0|pequi_l=30 ml,cachaca=30 ml,limao=25 ml de suco,acucar=1 colher de chá,gelo=1 copo|Bata o licor de pequi, a cachaça, o suco do limão e o açúcar com gelo na coqueteleira.;Coe para um copo com gelo.|
Pequi com tônica|high|#f0dc70,#fcf6d0|pequi_l=40 ml,tonica=130 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o licor de pequi.;Complete com água tônica e mexa uma vez.|
Espresso martini de doce de leite|coupe|#6a4020,#d8b088|vodka=40 ml,docel_l=30 ml,cafe=40 ml,graoc=3 un*,gelo=1 copo|Bata a vodka, o licor e o café com gelo na coqueteleira, com força, até espumar.;Coe para a taça gelada.;Enfeite com os grãos de café.|
Café gelado com doce de leite e licor|high|#a87848,#ecd4b4|docel_l=50 ml,cafe=60 ml,leite=60 ml,gelo=1 copo|Encha o copo de gelo e junte o licor e o leite.;Despeje o café por cima, devagar.|
Banoffee de beber|wine|#e0c088,#f8ecd0|docel_l=40 ml,banana=0.5 un,leite=60 ml,sorvete=1 bola,canela=1 pitada*,gelo=0.5 copo|Bata o licor, a banana, o leite, o sorvete e o gelo no liquidificador.;Sirva na taça e polvilhe a canela.|
Daiquiri de banana|coupe|#f4e8a0,#fcf8dc|rum=45 ml,banana_l=20 ml,limao=20 ml de suco,acucar=1 colher de chá,gelo=1 copo|Bata rum, licor de banana, suco do limão e açúcar com gelo na coqueteleira.;Coe para a taça gelada.|
Licor de banana com leite|rocks|#f0e4c0,#fbf6e4|banana_l=50 ml,leite=80 ml,canela=1 pitada*,gelo=1 copo|Encha o copo de gelo.;Junte o licor e o leite e mexa.;Polvilhe a canela.|
Chope de vinho com limão|mug|#7a1838,#d08098|chopv=300 ml,limao=1 fatia*|Incline a caneca e despeje o chope de vinho bem gelado, devagar.;Enfeite com o limão.|
Chope de vinho com morango|high|#a02040,#e898a8|chopv=200 ml,morango=3 un,acucar=1 colher de chá,gelo=1 copo|Amasse os morangos com o açúcar no copo.;Junte gelo e complete com o chope de vinho.|
Hidromel com gengibre|rocks|#ecc058,#faeab8|hidromel=100 ml,limao=10 ml de suco,gengibre=2 fatia,gelo=1 copo|Amasse o gengibre no copo.;Junte gelo, hidromel e suco do limão e mexa.|Hidromel é um fermentado de mel.
Spritz de hidromel|wine|#f0cc70,#fcf2cc|hidromel=100 ml,gas=60 ml,laranja=1 fatia*,gelo=1 copo|Encha a taça de gelo e junte o hidromel.;Complete com água com gás e mexa uma vez.|
Collins de genebra|high|#f0ecc8,#fcfaec|genebra=50 ml,siciliano|limao=25 ml de suco,acucar=2 colher de chá,gas=80 ml,gelo=1 copo|Encha o copo de gelo.;Junte a genebra, o suco do limão e o açúcar e mexa.;Complete com água com gás.|A genebra é a avó holandesa do gin.
Old fashioned de genebra|rocks|#e8cc90,#f8ecd0|genebra=60 ml,maras=5 ml?,acucar=1 colher de chá,bitter=2 gota,gelo=4 cubo|Misture o açúcar com a Angostura no copo.;Junte a genebra, o maraschino e o gelo.;Mexa por 20 segundos.|
Gin tônica sem álcool|wine|#eef4ec,#fbfdfa|ginsem=50 ml,tonica=150 ml,siciliano|limao=1 fatia*,zimbro=4 un*,gelo=1 copo|Encha a taça de gelo e junte o gin sem álcool.;Complete com a tônica gelada e mexa uma vez.;Enfeite com o limão e o zimbro.|
Manjericão com limão sem álcool|rocks|#c8dc90,#eef6d0|ginsem=50 ml,manjericao=8 folha,siciliano|limao=25 ml de suco,acucar=2 colher de chá,gelo=1 copo|Amasse o manjericão com o açúcar na coqueteleira.;Junte gin sem álcool, suco do limão e gelo e bata.;Coe para um copo com gelo.|
Aperitivo de laranja com tônica|wine|#f06838,#fcc8a8|fiero=75 ml,tonica=75 ml,laranja=1 fatia*,gelo=1 copo|Encha a taça de gelo e junte o aperitivo.;Complete com água tônica e mexa uma vez.|Meio a meio, como se serve o Martini Fiero.
Select spritz|wine|#e84830,#f8b098|fiero=60 ml,espumante=90 ml,gas=30 ml,azeitona=1 un*,gelo=1 copo|Encha a taça de gelo e junte o aperitivo.;Complete com espumante e água com gás.;Enfeite com a azeitona.|É o spritz de Veneza, com azeitona verde.
Pimm's cup|high|#b85830,#f0c090|pimms=50 ml,soda|gingerale=150 ml,pepino=2 fatia,laranja=1 fatia*,morango=1 un,hortela=4 folha*,gelo=1 copo|Encha o copo de gelo e junte o Pimm's.;Ponha o pepino e o morango cortado.;Complete com o refrigerante e mexa de leve.;Enfeite com a laranja e a hortelã.|É a bebida oficial das tardes de verão inglesas.
Pimm's com espumante|wine|#c86840,#f8d0a8|pimms=40 ml,espumante=110 ml,morango=2 un,gelo=0.5 copo|Ponha o gelo e o morango cortado na taça.;Junte o Pimm's e complete com o espumante.|
Alabama slammer|high|#f07028,#fcc888|southern=25 ml,amaretto=25 ml,vodka|gin=25 ml,s_laranja|laranja=60 ml,grenadine=5 ml?,gelo=1 copo|Bata o licor de whiskey, o amaretto, a vodka, o suco de laranja e a groselha com gelo na coqueteleira.;Coe para o copo com gelo.|
Scarlett O'Hara|coupe|#d83848,#f8a8a8|southern=45 ml,s_cranberry=45 ml,limao=15 ml de suco,gelo=1 copo|Bata o licor de whiskey, o suco de cranberry e o suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|
Whiskey de pêssego com chá|high|#c07830,#f0c890|southern=50 ml,cha=150 ml,siciliano|limao=10 ml de suco,gelo=1 copo|Faça o chá e deixe gelar.;Encha o copo de gelo e junte o licor e o suco do limão.;Complete com o chá e mexa.|
Black Manhattan|coupe|#4a1c10,#a86040|whisky=60 ml,amaro=30 ml,bitter=2 gota,cereja_c=1 un*,gelo=1 copo|Mexa whisky, amaro e Angostura com bastante gelo por 20 segundos.;Coe para a taça gelada.|O amaro entra no lugar do vermute.
Spritz de amaro|wine|#a85028,#ecb088|amaro=50 ml,espumante=80 ml,gas=30 ml,laranja=1 fatia*,gelo=1 copo|Encha a taça de gelo e junte o amaro.;Complete com espumante e água com gás e mexa uma vez.|
Amaro com ginger ale|high|#a86838,#ecc898|amaro=50 ml,gingerale|gingerbeer=130 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o amaro.;Complete com ginger ale e mexa uma vez.|
Sambuca com grãos de café|shot|#f4f4ee,#fdfdfa|sambuca=40 ml,graoc=3 un*|Ponha a sambuca no copinho.;Ponha os três grãos de café por cima.|Os italianos chamam de "com la mosca". Os grãos são para dar sorte.
Sour de sambuca|rocks|#f0ecc8,#fcfae8|sambuca=45 ml,siciliano|limao=25 ml de suco,acucar=1 colher de chá,ovo=15 ml?,gelo=1 copo|Bata a sambuca, o suco do limão, o açúcar e a clara com gelo na coqueteleira.;Coe para um copo com gelo.|
Café corretto|mug|#2a140a,#8a5838|cafe=1 xícara,grappa|sambuca=15 ml,acucar=1 colher de chá?|Faça o café na hora, bem forte, e ponha na caneca.;Junte a grappa ou a sambuca, adoce se quiser e mexa.|
Pastis à francesa|high|#f0ecb8,#fcfae4|pastis=30 ml,agua=150 ml,gelo=3 cubo|Ponha o pastis no copo.;Complete com água bem gelada, devagar.;Ponha o gelo por último.|Fica leitoso quando a água entra. É assim mesmo.
Pastis com groselha|high|#e88878,#f8ccc0|pastis=30 ml,grenadine=10 ml,agua=150 ml,gelo=3 cubo|Ponha o pastis e a groselha no copo.;Complete com água bem gelada e mexa.;Ponha o gelo por último.|Na França se chama Tomate, por causa da cor.
Arak com hortelã|high|#f2f4ec,#fdfdfa|arak=40 ml,agua=80 ml,hortela=4 folha,gelo=4 cubo|Aperte a hortelã no copo.;Junte o arak e a água gelada.;Ponha o gelo por último.|Fica branco quando encontra a água.
Arak com toranja|high|#f8a890,#fde0d4|arak=40 ml,s_toranja|toranja=120 ml,hortela=4 folha*,gelo=1 copo|Encha o copo de gelo e junte o arak.;Complete com o suco de toranja e mexa.;Enfeite com a hortelã.|
Arak com limonada|high|#eef0c8,#fbfce8|arak=40 ml,limao=30 ml de suco,acucar=1 colher de sopa,agua=120 ml,hortela=5 folha,gelo=1 copo|Bata arak, suco do limão, açúcar, água, hortelã e gelo no liquidificador.;Sirva no copo.|
Ve.n.to|rocks|#f0dc90,#fcf4d0|grappa=45 ml,siciliano|limao=20 ml de suco,mel=2 colher de chá,camomila=30 ml,ovo=10 ml?,gelo=1 copo|Faça um chá de camomila bem forte e deixe esfriar.;Bata grappa, suco do limão, mel, chá e clara com gelo na coqueteleira.;Coe para um copo com gelo.|
Jack Rose|coupe|#e04850,#f8b0a8|calvados=50 ml,limao=20 ml de suco,grenadine=15 ml,gelo=1 copo|Bata calvados, suco do limão e groselha com gelo na coqueteleira.;Coe para a taça gelada.|Calvados é um destilado de maçã da França.
Calvados com tônica|high|#ecd8a0,#fbf4dc|calvados=50 ml,tonica=140 ml,maca=2 fatia*,gelo=1 copo|Encha o copo de gelo e junte o calvados.;Complete com água tônica e mexa uma vez.;Enfeite com a maçã.|
Nordic mule|cobre|#ecdca8,#faf4dc|aquavit=45 ml,limao=15 ml de suco,gingerbeer|gingerale=120 ml,gelo=1 copo|Encha a caneca de gelo.;Junte o aquavit e o suco do limão.;Complete com ginger beer e mexa uma vez.|
Trident|coupe|#9a4a20,#dca070|aquavit=30 ml,cynar=30 ml,xerez=30 ml,bitter=2 gota,gelo=1 copo|Mexa aquavit, Cynar, xerez e Angostura com bastante gelo por 20 segundos.;Coe para a taça gelada.|
Highball de umeshu|high|#ecc880,#faf0d0|umeshu=60 ml,gas=120 ml,gelo=1 copo|Encha o copo de gelo e junte o vinho de ameixa.;Complete com água com gás e mexa uma vez.|
Umeshu com chá verde|high|#c8b860,#ecE4b0|umeshu=60 ml,cha_v=120 ml,gelo=1 copo|Faça o chá verde e deixe gelar.;Encha o copo de gelo e junte o vinho de ameixa.;Complete com o chá e mexa.|
Sour de umeshu|rocks|#e8b868,#f8e8c0|umeshu=60 ml,gin|shochu=20 ml,siciliano|limao=20 ml de suco,gelo=1 copo|Bata o vinho de ameixa, o gin e o suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.|
Chuhai de limão|high|#f0f0c0,#fcfce4|shochu=50 ml,siciliano|limao=25 ml de suco,acucar=1 colher de chá?,gas=120 ml,gelo=1 copo|Encha o copo de gelo.;Junte o shochu, o suco do limão e o açúcar e mexa.;Complete com água com gás.|É o drink de lata mais popular do Japão.
Shochu com chá gelado|high|#a87038,#e4c090|shochu=50 ml,cha|cha_v=150 ml,gelo=1 copo|Faça o chá e deixe gelar.;Encha o copo de gelo e junte o shochu.;Complete com o chá e mexa.|
White negroni|rocks|#f0e498,#fcf8dc|gin=30 ml,genc=30 ml,lillet|bianco=30 ml,siciliano=1 fatia*,gelo=4 cubo|Ponha gin, licor de genciana e o aperitivo de vinho no copo com gelo.;Mexa por 20 segundos.|
Genciana com tônica|wine|#f0e060,#fcf8c8|genc=50 ml,tonica=130 ml,limao=1 fatia*,gelo=1 copo|Encha a taça de gelo e junte o licor de genciana.;Complete com água tônica e mexa uma vez.|É amargo e floral.
Royal de framboesa|flute|#c02858,#f4a0b8|fram_l=15 ml,espumante=120 ml|Ponha o licor de framboesa na taça.;Complete com o espumante gelado, devagar.|
Vodka com framboesa e limonada|high|#e04870,#f8b8c8|vodka=40 ml,fram_l=20 ml,limao=20 ml de suco,acucar=1 colher de chá,gas=100 ml,gelo=1 copo|Encha o copo de gelo.;Junte vodka, licor, suco do limão e açúcar e mexa.;Complete com água com gás.|
Blue moon|coupe|#b8b0e0,#e8e4f8|gin=50 ml,violeta=15 ml,siciliano|limao=15 ml de suco,gelo=1 copo|Bata gin, licor de violeta e suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|
Gin fizz de violeta|high|#c8c0ec,#f0ecfc|gin=45 ml,violeta=15 ml,limao=20 ml de suco,acucar=1 colher de chá,gas=80 ml,gelo=1 copo|Bata gin, licor de violeta, suco do limão e açúcar com gelo na coqueteleira.;Coe para o copo com gelo.;Complete com água com gás.|
Espumante com licor de morango|flute|#f05068,#fcb8c0|mor_l=20 ml,espumante=110 ml|Ponha o licor de morango na taça.;Complete com o espumante gelado, devagar.|
Licor de morango com leite|rocks|#f8c0c8,#fdeaec|mor_l=50 ml,leite=80 ml,gelo=1 copo|Encha o copo de gelo.;Junte o licor e o leite e mexa.|
Licor de maçã verde com soda|high|#a8d860,#e4f6c4|maca_l=50 ml,soda=150 ml,macav=2 fatia*,gelo=1 copo|Encha o copo de gelo e junte o licor.;Complete com o refrigerante de limão e mexa uma vez.;Enfeite com a maçã.|
Copão de maçã verde com licor|copao|#90cc50,#daf2b8|vodka=40 ml,maca_l=30 ml,energetico=200 ml,gelo_sab=1 copo|Ponha o gelo saborizado no copão.;Junte a vodka e o licor.;Complete com o energético e mexa uma vez.|Com gelo de maçã verde, fica mais forte no sabor.
Cerveja de trigo com limonada|mug|#f0d878,#fbf4cc|cervtrigo=200 ml,soda=150 ml,limao=1 fatia*|Ponha o refrigerante de limão gelado na caneca.;Complete com a cerveja de trigo, devagar.|Na Baviera, na Alemanha, se chama Russ.
Cerveja de trigo com banana|mug|#f0dc90,#fbf4d8|cervtrigo=270 ml,banana=0.5 un,agua=60 ml|Bata a banana com a água no liquidificador.;Ponha na caneca e complete com a cerveja de trigo, devagar.|
IPA com toranja|high|#f09048,#fcd4ac|cervipa=250 ml,s_toranja|toranja=80 ml|Ponha o suco de toranja gelado no copo.;Complete com a cerveja, devagar.|O amargor das duas combina.
Gin com IPA|high|#e8b058,#faE4b0|gin=30 ml,limao=15 ml de suco,acucar=2 colher de chá,cervipa=180 ml,gelo=0.5 copo|Ponha gelo, gin, suco do limão e açúcar no copo e mexa.;Complete com a cerveja, devagar.|
Cachaça com guaraná natural|high|#b87838,#ecc898|cachaca=50 ml,guaranat=180 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte a cachaça.;Complete com o guaraná natural e mexa.|
Guaraná natural com gengibre|high|#c08840,#f0d0a0|guaranat=200 ml,limao=15 ml de suco,gengibre=2 fatia,gelo=1 copo|Amasse o gengibre no copo.;Encha de gelo e junte o suco do limão.;Complete com o guaraná natural e mexa.|
Acerola com laranja e mel|high|#e84028,#fca868|s_acerola|acerola=120 ml,s_laranja|laranja=80 ml,mel=1 colher de chá,gelo=1 copo|Bata os sucos de acerola e laranja, o mel e o gelo no liquidificador.;Sirva no copo.|
Vodka com acerola|high|#e84838,#f8a898|vodka|cachaca=45 ml,s_acerola|acerola=150 ml,limao=10 ml de suco,gelo=1 copo|Encha o copo de gelo.;Junte a vodka e o suco do limão.;Complete com o suco de acerola e mexa.|
Rum com graviola|high|#f6f4e8,#fdfcf6|rum=45 ml,s_graviola|graviola=130 ml,limao=10 ml de suco,gelo=1 copo|Bata rum, suco de graviola, suco do limão e gelo na coqueteleira.;Coe para o copo com gelo.|
Graviola com hortelã|high|#eef2dc,#fafcf2|s_graviola|graviola=200 ml,hortela=6 folha,limao=10 ml de suco,acucar=1 colher de chá?,gelo=1 copo|Bata o suco de graviola, a hortelã, o suco do limão, o açúcar e o gelo no liquidificador.;Sirva no copo.|
Caldo de cana com limão|high|#c8c860,#ecf0b8|caldo=250 ml,limao=20 ml de suco,gelo=1 copo|Encha o copo de gelo e junte o suco do limão.;Complete com o caldo de cana bem fresco e mexa.|
Cachaça com caldo de cana|high|#c0c058,#e8ecb0|cachaca=50 ml,caldo=180 ml,limao=20 ml de suco,gelo=1 copo|Encha o copo de gelo.;Junte a cachaça e o suco do limão.;Complete com o caldo de cana e mexa.|O caldo já é doce, então não precisa de açúcar.
Caldo de cana com abacaxi e hortelã|high|#d8d868,#f4f4c0|caldo=200 ml,abacaxi=2 fatia,hortela=5 folha,gelo=1 copo|Bata o caldo de cana, o abacaxi, a hortelã e o gelo no liquidificador.;Sirva no copo.|
Matcha latte gelado|high|#a8c070,#f0f4dc|matcha=1 colher de chá,agua=40 ml,leite=180 ml,mel=1 colher de chá?,gelo=1 copo|Misture o matcha com a água morna até não ter bolinhas.;Encha o copo de gelo e junte o leite e o mel.;Despeje o matcha por cima, devagar.|
Limonada de matcha|high|#98b850,#dcecac|matcha=1 colher de chá,limao=25 ml de suco,acucar=1 colher de sopa,agua=50 ml,gas=150 ml,gelo=1 copo|Misture o matcha com a água até não ter bolinhas.;Encha o copo de gelo e junte o suco do limão e o açúcar.;Complete com água com gás e despeje o matcha por cima.|
Gin com matcha|rocks|#a8c460,#e4f0bc|gin=45 ml,matcha=1 colher de chá,limao=20 ml de suco,acucar=2 colher de chá,gelo=1 copo|Bata gin, matcha, suco do limão e açúcar com gelo na coqueteleira.;Coe para um copo com gelo.|
Tereré com limão e hortelã|copao|#8aa048,#d0dca0|ervam=3 colher de sopa,agua=350 ml,limao=0.5 un,hortela=5 folha,gelo=1 copo|Ponha a erva-mate e a hortelã no copo ou na cuia.;Misture a água com o suco do limão e bastante gelo.;Despeje aos poucos sobre a erva e tome com a bomba.|É o mate gelado do Mato Grosso do Sul e do Paraguai.
Tereré com abacaxi|copao|#a8a848,#e4e0a0|ervam=3 colher de sopa,s_abacaxi|abacaxi=150 ml,agua=200 ml,gelo=1 copo|Ponha a erva-mate no copo ou na cuia.;Misture a água com o suco de abacaxi e bastante gelo.;Despeje aos poucos sobre a erva e tome com a bomba.|
Soda italiana de pêssego|high|#f8b070,#fde4c8|x_pessego=30 ml,gas=200 ml,gelo=1 copo|Encha o copo de gelo e ponha o xarope.;Complete com água com gás e mexa.|
Whisky sour de pêssego|rocks|#e8a048,#f8dcac|whisky=50 ml,x_pessego=20 ml,siciliano|limao=25 ml de suco,gelo=1 copo|Bata whisky, xarope de pêssego e suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.|
Soda italiana de tangerina|high|#ff9838,#ffd8a8|x_tanger=30 ml,gas=200 ml,gelo=1 copo|Encha o copo de gelo e ponha o xarope.;Complete com água com gás e mexa.|
Gin tônica de tangerina e alecrim|wine|#f8b870,#fdecd4|gin=50 ml,x_tanger=15 ml,tonica=150 ml,alecrim=1 ramo*,gelo=1 copo|Encha a taça de gelo.;Junte o gin e o xarope de tangerina.;Complete com a tônica e mexa uma vez.;Enfeite com o alecrim.|
Old fashioned de canela|rocks|#a85820,#e0a870|whisky=60 ml,x_canela=10 ml,bitter=2 gota,laranja=1 fatia*,gelo=4 cubo|Ponha whisky, xarope de canela e Angostura no copo com gelo.;Mexa por 20 segundos.|
Café gelado com canela|high|#8a5830,#e4c8a4|cafe=80 ml,x_canela=15 ml,leite=120 ml,gelo=1 copo|Encha o copo de gelo e ponha o xarope e o leite.;Despeje o café por cima, devagar.|
Espumante com rosas|flute|#f8a8c0,#fde0e8|x_rosas=10 ml,gin=15 ml?,espumante=110 ml|Ponha o xarope de rosas e o gin na taça.;Complete com o espumante gelado, devagar.|
Soda de rosas com limão|high|#f8b0c8,#fde6ee|x_rosas=20 ml,limao=20 ml de suco,gas=180 ml,gelo=1 copo|Encha o copo de gelo.;Junte o xarope de rosas e o suco do limão.;Complete com água com gás e mexa.|
Tequila com hibisco e agave|rocks|#c02850,#f090a8|tequila=50 ml,hibisco=60 ml,agave|mel=15 ml,limao=20 ml de suco,gelo=1 copo|Faça um chá de hibisco forte e deixe gelar.;Bata tequila, chá, agave e suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.|
Mezcal com abacaxi e agave|rocks|#f0d060,#fbf0b8|mezcal=45 ml,s_abacaxi|abacaxi=60 ml,limao=20 ml de suco,agave|mel=10 ml,gelo=1 copo|Bata mezcal, suco de abacaxi, suco do limão e agave com gelo na coqueteleira.;Coe para um copo com gelo.|
Moscow mule com espuma pronta|cobre|#f0e4b8,#fcf8e8|vodka=50 ml,limao=20 ml de suco,acucar=2 colher de chá,gas=100 ml,espuma=4 colher de sopa,gelo=1 copo|Encha a caneca de gelo.;Junte vodka, suco do limão e açúcar e mexa.;Complete com água com gás.;Cubra com a espuma de gengibre.|
Mula de maracujá com espuma|cobre|#f0b838,#fce8a8|cachaca|vodka=50 ml,maracuja|s_maracuja=0.5 un,acucar=2 colher de chá,gas=80 ml,espuma=4 colher de sopa,gelo=1 copo|Encha a caneca de gelo.;Junte a cachaça, a polpa do maracujá e o açúcar e mexa.;Complete com água com gás.;Cubra com a espuma de gengibre.|
Limonada com espuma de gengibre|cobre|#e8f0b8,#fbfde8|limao=30 ml de suco,acucar=1 colher de sopa,gas=180 ml,espuma=4 colher de sopa,gelo=1 copo|Encha a caneca de gelo.;Junte o suco do limão e o açúcar e mexa.;Complete com água com gás.;Cubra com a espuma de gengibre.|
Bubble tea|copao|#b88858,#ecd4b4|cha=250 ml,leite|condensado=80 ml,acucar=1 colher de sopa,tapioca=4 colher de sopa,gelo=1 copo|Cozinhe as bolinhas de tapioca como manda o pacote e escorra.;Faça o chá bem forte e deixe esfriar.;Ponha as bolinhas no copo e junte gelo, leite, açúcar e o chá.;Mexa e tome com canudo grosso.|
Chá verde com morango e bolinhas|copao|#f08898,#fcd4d8|cha_v=250 ml,x_morango|morango=40 ml,tapioca=4 colher de sopa,gelo=1 copo|Cozinhe as bolinhas de tapioca como manda o pacote e escorra.;Faça o chá e deixe esfriar.;Ponha as bolinhas no copo com o xarope de morango e o gelo.;Complete com o chá e mexa.|
Romeu e Julieta de beber|coupe|#c84850,#f4d0c8|cachaca|vodka=40 ml,goiabada=2 colher de sopa,creme=40 ml,leite=40 ml,gelo=0.5 copo|Bata cachaça, goiabada, creme de leite, leite e gelo no liquidificador até ficar cremoso.;Sirva na taça.|
Caipirinha de goiabada|rocks|#c03840,#f0a098|cachaca=50 ml,goiabada=1 fatia,limao=0.5 un,gelo=1 copo|Amasse a goiabada com o suco do limão no copo.;Encha de gelo, junte a cachaça e mexa.|
Caipirinha com rapadura|rocks|#a86830,#e4bc88|cachaca=50 ml,limao=1 un,rapadura=1 colher de sopa,gelo=1 copo|Corte o limão em pedaços e amasse com a rapadura raspada no copo.;Encha de gelo, junte a cachaça e mexa.|
Café com rapadura e cachaça|mug|#3a1c0c,#9a6840|cafe=150 ml,rapadura=1 colher de sopa,cachaca=20 ml|Faça o café na hora e ponha na caneca.;Junte a rapadura raspada e mexa até derreter.;Junte a cachaça.|
Limonada com rapadura|high|#c89850,#f0dcac|limao=30 ml de suco,rapadura=2 colher de sopa,agua=200 ml,gelo=1 copo|Dissolva a rapadura raspada em um pouco de água morna.;Encha o copo de gelo e junte o suco do limão.;Complete com o resto da água e mexa.|
Sour de cumaru|rocks|#e8c078,#faeccc|cachaca|whisky=50 ml,siciliano|limao=25 ml de suco,acucar=2 colher de chá,cumaru=1 pitada,ovo=15 ml?,gelo=1 copo|Bata cachaça, suco do limão, açúcar, cumaru ralado e clara com gelo na coqueteleira.;Coe para um copo com gelo.|O cumaru lembra baunilha. Use só uma pitada: em excesso faz mal.
Old fashioned de cachaça|rocks|#c88838,#ecc888|cachaca=60 ml,acucar=1 colher de chá,bitter=2 gota,cumaru=1 pitada*,laranja=1 fatia*,gelo=4 cubo|Misture o açúcar com a Angostura no copo.;Junte a cachaça e o gelo.;Mexa por 20 segundos.;Enfeite com a laranja e rale um pouco de cumaru.|Fica melhor com cachaça envelhecida.
Dirty martini de vodka|mart|#dce0b8,#f4f6e4|vodka=60 ml,seco=10 ml,salmoura=15 ml,azeitona=2 un*,gelo=1 copo|Mexa vodka, vermute e a água da azeitona com bastante gelo por 20 segundos.;Coe para a taça gelada.;Enfeite com as azeitonas.|
Cerveja com azeitona|mug|#ecc848,#f8ecb0|cerveja=330 ml,salmoura=15 ml,limao=1 fatia*,azeitona=2 un*|Ponha a água da azeitona na caneca gelada.;Complete com a cerveja, devagar.;Enfeite com as azeitonas e o limão.|Nos Estados Unidos chamam de Dirty beer.
Gibson|mart|#eef0e4,#fbfcf8|gin=60 ml,seco=10 ml,cebolinha=2 un*,gelo=1 copo|Mexa gin e vermute com bastante gelo por 20 segundos.;Coe para a taça gelada.;Enfeite com as cebolinhas.|É o Dry martini com cebolinha no lugar da azeitona.
Batida de mangaba|high|#f4ecc8,#fdfaec|cachaca|vodka=50 ml,mangaba=6 un,condensado=40 ml,leite=50 ml?,gelo=1 copo|Tire a casca e o caroço das mangabas.;Bata tudo no liquidificador até ficar cremoso.;Sirva no copo.|
Sour de bacuri|rocks|#f6f0d8,#fdfbf0|cachaca|vodka=50 ml,bacuri=60 ml de polpa,limao=15 ml de suco,acucar=2 colher de chá,gelo=1 copo|Bata cachaça, polpa de bacuri, suco do limão e açúcar com gelo na coqueteleira.;Coe para um copo com gelo.|
Espumante com physalis|flute|#f4c048,#fcecb8|physalis=4 un,acucar=1 colher de chá,espumante=110 ml|Amasse a physalis com o açúcar no fundo da taça.;Complete com o espumante gelado, devagar.|
Gin com jambo e limão|rocks|#e8607c,#fac4d0|gin=50 ml,jambo=1 un,limao=20 ml de suco,acucar=2 colher de chá,gelo=1 copo|Amasse o jambo com o açúcar no copo.;Encha de gelo, junte o gin e o suco do limão e mexa.|
Gengibirra do Amapá|high|#c89040,#f0d4a0|cachaca=40 ml,gengibre=4 fatia,acucar=1 colher de sopa,cravo=2 un,agua=200 ml,gelo=1 copo|Ferva a água com o gengibre, o açúcar e o cravo por 10 minutos.;Coe e deixe esfriar.;Encha o copo de gelo, junte a cachaça e complete com o chá de gengibre.|É servida nas rodas de marabaixo e batuque.
Caipirinha de tangerina com pimenta|rocks|#ff8a30,#ffd0a0|cachaca|vodka=50 ml,tangerina=1 un,pimentad=1 fatia,acucar=2 colher de chá,gelo=1 copo|Amasse os gomos de tangerina com a pimenta e o açúcar no copo.;Encha de gelo, junte a cachaça e mexa.|Tire as sementes da pimenta para arder menos.
Negroni de cachaça|rocks|#a02418,#d86848|cachaca=30 ml,campari=30 ml,rosso=30 ml,laranja=1 fatia*,gelo=4 cubo|Ponha cachaça, Campari e vermute no copo com gelo.;Mexa por 20 segundos.|
Açaí energético|copao|#4a1a50,#a878a8|acai=100 ml,energetico=200 ml,banana=0.5 un,gelo=1 copo|Bata o açaí, a banana, o gelo e metade do energético no liquidificador.;Ponha no copão e complete com o resto do energético.|
Whisky, energético e gelo saborizado|copao|#c88838,#f0cc90|whisky=50 ml,energetico=200 ml,gelo_sab=1 copo|Ponha o gelo saborizado no copão.;Junte o whisky.;Complete com o energético e mexa uma vez.|Maracujá e maçã verde são os sabores que mais combinam.
Cachaça, energético e gelo saborizado|copao|#d8c068,#f4ecbc|cachaca|cach_sab=50 ml,energetico=200 ml,gelo_sab=1 copo|Ponha o gelo saborizado no copão.;Junte a cachaça.;Complete com o energético e mexa uma vez.|
Rum com cola e gelo saborizado|copao|#5a2814,#b88058|rum|rumouro=50 ml,cola=200 ml,gelo_sab=1 copo|Ponha o gelo saborizado no copão.;Junte o rum.;Complete com o refrigerante e mexa uma vez.|Com gelo de limão, vira uma Cuba libre.
Grand Margarita|rocks|#f0c870,#fcf0cc|tequila=50 ml,laranjal=30 ml,limao=25 ml de suco,sal=1 pitada*,gelo=1 copo|Bata tequila, licor de laranja e suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.|Leva mais licor de laranja que a Margarita comum.
Pegu Club|coupe|#f0b060,#fce0b4|gin=60 ml,laranjal=20 ml,limao=15 ml de suco,bitter=2 gota,gelo=1 copo|Bata gin, licor de laranja, suco do limão e Angostura com gelo na coqueteleira.;Coe para a taça gelada.|
Kingston negroni|rocks|#701c10,#b85838|rumescuro|rumouro=30 ml,campari=30 ml,rosso=30 ml,laranja=1 fatia*,gelo=4 cubo|Ponha rum, Campari e vermute no copo com gelo.;Mexa por 20 segundos.|
Enzoni|rocks|#d03848,#f49890|gin=30 ml,campari=30 ml,siciliano|limao=20 ml de suco,uva=5 un,acucar=2 colher de chá,gelo=1 copo|Amasse as uvas na coqueteleira.;Junte gin, Campari, suco do limão, açúcar e gelo e bata.;Coe para um copo com gelo.|
Sherry cobbler|wine|#e0b060,#f8e4b4|xerez=90 ml,laranja=2 fatia,acucar=2 colher de chá,gelo=1 copo|Amasse a laranja com o açúcar na coqueteleira.;Junte o xerez e gelo e bata.;Coe para a taça com gelo.|
Cantarito|high|#f89040,#fcd8a0|tequila=50 ml,s_laranja|laranja=30 ml,s_toranja|toranja=30 ml,limao=15 ml de suco,citrus|soda=100 ml,sal=1 pitada,gelo=1 copo|Umedeça a borda do copo e encoste no sal.;Ponha o gelo, a tequila e os sucos de laranja, toranja e limão e mexa.;Complete com o refrigerante.|No México é servido em um potinho de barro.
Terremoto|copao|#f07880,#fbe4c0|branco=200 ml,sorvete=2 bola,grenadine|fernet=10 ml|Ponha o vinho branco gelado no copão.;Junte o sorvete.;Despeje a groselha por cima.|É do Chile. O original usa sorvete de abacaxi.
Lynchburg lemonade|high|#e8c058,#faecb8|whisky=40 ml,laranjal=20 ml,siciliano|limao=25 ml de suco,soda=120 ml,gelo=1 copo|Encha o copo de gelo.;Junte whisky, licor de laranja e suco do limão e mexa.;Complete com o refrigerante de limão.|
Queen's Park swizzle|high|#b8a848,#ecE8b0|rumouro|rumescuro=60 ml,limao=25 ml de suco,acucar=2 colher de chá,hortela=8 folha,bitter=3 gota,gelo=1 copo|Aperte a hortelã com o açúcar no copo.;Junte o rum, o suco do limão e bastante gelo picado e mexa até o copo suar.;Pingue a Angostura por cima.|É de Trinidad.
Bushwacker|furacao|#a87850,#ecd8bc|rumescuro|rumouro=30 ml,cafe_l=30 ml,cacau_l=30 ml,leitecoco=40 ml,leite=40 ml,gelo=1 copo|Bata rum, licor de café, licor de cacau, leite de coco, leite e gelo no liquidificador.;Sirva na taça.|
Snakebite|mug|#b84868,#f0b0a0|cerveja=180 ml,sidra=180 ml,cassis|grenadine=10 ml?|Ponha a sidra gelada na caneca, com o licor se quiser.;Complete com a cerveja, devagar.|
Kir breton|flute|#c03858,#f4b0b8|cassis=15 ml,sidra=130 ml|Ponha o licor de cassis na taça.;Complete com a sidra gelada, devagar.|
Puccini|flute|#ff9c40,#ffdca8|s_tangerina|tangerina=40 ml,espumante=90 ml|Ponha o suco de tangerina coado na taça.;Complete com o espumante gelado, devagar.|
Barraquito|mug|#f0dca8,#5a3018,#f4e8d8|cafe=60 ml,l43=20 ml,condensado=20 ml,leite=40 ml,canela=1 pitada*,siciliano=1 fatia*|Ponha o leite condensado no fundo da caneca.;Junte o Licor 43 e depois o café quente, devagar, para ficar em camadas.;Cubra com o leite quente e polvilhe a canela.|É das Ilhas Canárias.
Café shakerato|coupe|#4a2814,#c89868|cafe=60 ml,acucar=1 colher de chá,gelo=1 copo|Bata o café quente com o açúcar e bastante gelo na coqueteleira até espumar.;Coe para a taça gelada.|
Café vietnamita|high|#4a2814,#e8d0a8|cafe=80 ml,condensado=30 ml,gelo=1 copo|Ponha o leite condensado no fundo do copo.;Junte o café bem forte e mexa.;Encha de gelo.|
Café de olla|mug|#3a1c0c,#9a6438|cafe=200 ml,rapadura=1 colher de sopa,canela=1 un,cravo=1 un|Esquente o café com a rapadura, a canela e o cravo em fogo baixo por 5 minutos.;Coe para a caneca.|É o café de panela do México.
Chá tailandês|high|#e07830,#f8d0a0|cha=180 ml,condensado=30 ml,leite=40 ml,anis=1 un,gelo=1 copo|Faça o chá bem forte com o anis e deixe esfriar.;Encha o copo de gelo e junte o chá e o leite condensado e mexa.;Despeje o leite por cima, devagar.|
Ayran|high|#f8f8f2,#fefefc|iogurte=150 ml,agua=120 ml,sal=1 pitada,hortela=4 folha*,gelo=0.5 copo|Bata o iogurte, a água, o sal e o gelo no liquidificador até espumar.;Sirva no copo e enfeite com a hortelã.|É salgado e muito tomado na Turquia.
Gimlet|coupe|#dcecb0,#f6fae4|gin=60 ml,limao=20 ml de suco,acucar=2 colher de chá,gelo=1 copo|Bata gin, suco do limão e açúcar com gelo na coqueteleira.;Coe para a taça gelada.|
Bamboo|coupe|#e8d088,#f8f0cc|xerez=45 ml,seco=45 ml,bitter=2 gota,laranja=1 fatia*,gelo=1 copo|Mexa xerez, vermute e Angostura com bastante gelo por 20 segundos.;Coe para a taça gelada.|É leve em álcool e bem seco.
Vieux Carré|rocks|#9a4020,#d88850|whisky=30 ml,conhaque=30 ml,rosso=30 ml,benedictine=5 ml,bitter=3 gota,gelo=4 cubo|Ponha whisky, conhaque, vermute, Bénédictine e Angostura no copo com gelo.;Mexa por 20 segundos.|
Margarita de mezcal|rocks|#e0e4a8,#f8fae0|mezcal=50 ml,laranjal=20 ml,limao=20 ml de suco,sal=1 pitada*,gelo=1 copo|Bata mezcal, licor de laranja e suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.|
Milano Torino|rocks|#8a1818,#d05040|campari=45 ml,rosso=45 ml,laranja=1 fatia*,gelo=4 cubo|Ponha Campari e vermute no copo com gelo.;Mexa por 15 segundos.|É o avô do Negroni e do Americano.
East 8 hold-up|coupe|#f49858,#fcdcb8|vodka=40 ml,aperol=15 ml,s_abacaxi|abacaxi=25 ml,limao=20 ml de suco,maracuja|s_maracuja=0.5 un,acucar=2 colher de chá,gelo=1 copo|Bata vodka, Aperol, suco de abacaxi, limão, a polpa do maracujá e o açúcar com gelo na coqueteleira.;Coe para a taça gelada.|
Hurricane|furacao|#f05030,#fcc070|rum=40 ml,rumescuro|rumouro=40 ml,s_maracuja|maracuja=30 ml,s_laranja|laranja=30 ml,limao=15 ml de suco,grenadine=10 ml,gelo=1 copo|Bata os dois tipos de rum, o maracujá, o suco de laranja, o limão e a groselha com gelo na coqueteleira.;Coe para a taça com gelo.|
Painkiller|high|#f8d880,#fef4d4|rumescuro|rumouro=60 ml,s_abacaxi|abacaxi=100 ml,s_laranja|laranja=30 ml,leitecoco=30 ml,acucar=1 colher de chá,noz=1 pitada*,gelo=1 copo|Bata rum, os sucos de abacaxi e laranja, leite de coco e açúcar com gelo na coqueteleira.;Coe para o copo alto com gelo.|
Bahama Mama|high|#f07838,#fcd090|rum|rumescuro=30 ml,coco_l=30 ml,s_abacaxi|abacaxi=60 ml,s_laranja|laranja=60 ml,grenadine=10 ml,gelo=1 copo|Bata os dois tipos de rum, os sucos de abacaxi e laranja e a groselha com gelo na coqueteleira.;Coe para o copo com gelo.|
Chi chi|furacao|#f8f0d0,#fffcf0|vodka=50 ml,s_abacaxi|abacaxi=100 ml,leitecoco=40 ml,acucar=2 colher de chá,gelo=1 copo|Bata vodka, suco de abacaxi, leite de coco, açúcar e gelo no liquidificador.;Sirva na taça.|É a Piña colada feita com vodka.
Miami Vice|high|#f05068,#fcf0d8|rum=50 ml,morango=4 un,s_abacaxi|abacaxi=80 ml,leitecoco=40 ml,acucar=1 colher de sopa,gelo=1.5 copo|Bata os morangos com metade do rum, do açúcar e do gelo no liquidificador e ponha no copo.;Lave o liquidificador e bata o suco de abacaxi, o leite de coco e o resto do rum, do açúcar e do gelo.;Despeje por cima, devagar, para ficar em camadas.|
Margarita azul|rocks|#2890d8,#b0e0f4|tequila=50 ml,blue=20 ml,limao=20 ml de suco,sal=1 pitada*,gelo=1 copo|Bata tequila, curaçau e suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.|
Frozen margarita|coupe|#dcecb4,#f8fcec|tequila=50 ml,laranjal=20 ml,limao=30 ml de suco,acucar=1 colher de sopa,sal=1 pitada*,gelo=1.5 copo|Bata tequila, licor de laranja, limão, açúcar e gelo no liquidificador até virar raspadinha.;Sirva na taça.|
Margarita de morango|coupe|#f05068,#fcc0c4|tequila=50 ml,laranjal=15 ml,morango=5 un,limao=20 ml de suco,acucar=2 colher de chá,sal=1 pitada*,gelo=1 copo|Bata tequila, licor de laranja, morangos, limão, açúcar e gelo no liquidificador.;Sirva na taça.|
Margarita de manga|rocks|#ffb030,#ffe4a8|tequila=50 ml,laranjal=15 ml,manga|s_manga=0.5 un,limao=20 ml de suco,sal=1 pitada*,gelo=1 copo|Bata tequila, licor de laranja, manga, limão e gelo no liquidificador.;Sirva no copo.|
Margarita picante|rocks|#d8e090,#f6f8d8|tequila=50 ml,laranjal=20 ml,limao=20 ml de suco,pimentad=2 fatia,sal=1 pitada*,gelo=1 copo|Amasse de leve a pimenta na coqueteleira.;Junte tequila, licor de laranja, limão e gelo e bata.;Coe para um copo com gelo.|Tire as sementes da pimenta para arder menos.
Frozen daiquiri|coupe|#e8f0d0,#fafcf0|rum=60 ml,limao=30 ml de suco,acucar=1 colher de sopa,gelo=1.5 copo|Bata rum, limão, açúcar e gelo no liquidificador até virar raspadinha.;Sirva na taça.|
John Collins|high|#e8c870,#f8f0cc|whisky=45 ml,siciliano|limao=30 ml de suco,acucar=2 colher de chá,gas=60 ml,gelo=1 copo|Encha o copo de gelo.;Junte whisky, suco do limão e açúcar e mexa.;Complete com água com gás.|
Vodka Collins|high|#eef4d8,#fbfdf4|vodka=45 ml,siciliano|limao=30 ml de suco,acucar=2 colher de chá,gas=80 ml,gelo=1 copo|Encha o copo de gelo.;Junte vodka, suco do limão e açúcar e mexa.;Complete com água com gás.|
Gin rickey|high|#e4f0cc,#f8fcf0|gin=50 ml,limao=0.5 un,gas=120 ml,gelo=1 copo|Encha o copo de gelo.;Junte o gin e o suco do limão.;Complete com água com gás.|Não leva açúcar.
Salty dog|high|#f8b8a0,#fde4d8|vodka|gin=50 ml,s_toranja|toranja=120 ml,sal=1 pitada,gelo=1 copo|Passe o suco na borda do copo e encoste no sal.;Encha de gelo e junte a bebida.;Complete com o suco de toranja.|
Madras|high|#e85048,#fcb080|vodka=40 ml,s_cranberry=90 ml,s_laranja|laranja=30 ml,gelo=1 copo|Encha o copo de gelo e junte a vodka e o suco de cranberry.;Despeje o suco de laranja por cima.|
Bay breeze|high|#e85060,#fcd080|vodka=40 ml,s_cranberry=90 ml,s_abacaxi|abacaxi=40 ml,gelo=1 copo|Encha o copo de gelo e junte a vodka e o suco de cranberry.;Despeje o suco de abacaxi por cima.|
Woo woo|high|#e84068,#fab8c4|vodka=40 ml,pessegol=20 ml,s_cranberry=100 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo.;Junte vodka, licor de pêssego e suco de cranberry e mexa.|
Appletini|mart|#b8dc70,#e8f6c8|vodka=45 ml,maca_l|x_maca=15 ml,s_maca=30 ml,limao=10 ml de suco,gelo=1 copo|Bata vodka, licor ou xarope de maçã, suco de maçã e limão com gelo na coqueteleira.;Coe para a taça gelada.|
Martini de lichia|mart|#f4e0e4,#fdf6f8|vodka=50 ml,lichia=4 un,limao=10 ml de suco,acucar=1 colher de chá,gelo=1 copo|Amasse as lichias sem caroço na coqueteleira.;Junte vodka, limão, açúcar e gelo e bata.;Coe para a taça gelada.|
Baby Guinness|shot|#1c0c06,#1c0c06,#f4e8d4|cafe_l=30 ml,irlandes=10 ml|Ponha o licor de café no copinho.;Despeje o licor cremoso devagar, nas costas de uma colher, para ficar por cima.|
Harvey Wallbanger|high|#ffb838,#ffe498|vodka=45 ml,s_laranja|laranja=90 ml,galliano=15 ml,gelo=1 copo|Encha o copo de gelo e junte a vodka e o suco de laranja.;Despeje o licor Galliano por cima, devagar.|
Shot green tea|shot|#c8d870,#ecf4c4|whisky=15 ml,pessegol=15 ml,limao=15 ml de suco,soda=5 ml?,gelo=0.5 copo|Bata whisky, licor de pêssego e limão com gelo na coqueteleira.;Coe para o copinho de dose e complete com o refrigerante.|Não leva chá: o nome vem da cor.
Tequila com sal e limão|shot|#f0e0a8,#faf4d8|tequila=40 ml,sal=1 pitada,limao=0.25 un|Ponha o sal nas costas da mão e deixe um pedaço de limão por perto.;Lamba o sal, beba a tequila e morda o limão.|
Jelly shot|shot|#f04868,#f8a0b0|gelatina=1 colher de chá,agua=30 ml,vodka=15 ml|Ferva a água e dissolva a gelatina.;Deixe esfriar e misture a vodka.;Ponha no copinho e leve à geladeira por 3 horas, até firmar.|Aumente a quantidade para fazer uma bandeja. Deixe longe das crianças: parece gelatina comum.
Adiós|high|#2070d0,#90d0f0|vodka=15 ml,gin=15 ml,rum=15 ml,tequila=15 ml,blue=15 ml,limao=25 ml de suco,soda=80 ml,gelo=1 copo|Encha o copo de gelo e junte vodka, gin, rum, tequila, curaçau e limão.;Mexa bem.;Complete com o refrigerante de limão.|É primo do Long island. Um já vale por dois drinks comuns.
Golden dream|coupe|#f8c040,#fdeeb4|galliano=20 ml,laranjal=20 ml,s_laranja|laranja=20 ml,creme=10 ml,gelo=1 copo|Bata Galliano, licor de laranja, suco de laranja e creme com gelo na coqueteleira.;Coe para a taça gelada.|
Golden Cadillac|coupe|#f4e098,#fdf8dc|galliano=30 ml,cacau_l=30 ml,creme=30 ml,gelo=1 copo|Bata Galliano, licor de cacau e creme com gelo na coqueteleira.;Coe para a taça gelada.|
Pink lady|coupe|#f490a8,#fcdce4|gin=45 ml,grenadine=10 ml,siciliano|limao=15 ml de suco,ovo=15 ml?,gelo=1 copo|Bata gin, groselha, limão e a clara com gelo na coqueteleira.;Coe para a taça gelada.|
Pink gin|mart|#f4c0b0,#fdeae4|gin=60 ml,bitter=4 gota,siciliano|limao=1 fatia*,gelo=1 copo|Mexa gin e Angostura com bastante gelo por 20 segundos.;Coe para a taça gelada.|
Alexander|coupe|#d8b890,#f8ecdc|gin=30 ml,cacau_l=30 ml,creme=30 ml,noz=1 pitada*,gelo=1 copo|Bata gin, licor de cacau e creme com gelo na coqueteleira.;Coe para a taça gelada.|É a versão com gin que veio antes do Brandy Alexander.
Meia de seda|coupe|#e8d0b0,#fcf4e4|gin=40 ml,cacau_l=20 ml,condensado=20 ml,creme=30 ml,canela=1 pitada*,gelo=1 copo|Bata gin, licor de cacau, leite condensado, creme e gelo no liquidificador.;Sirva na taça.|
Gin sour|rocks|#f0f0c8,#fbfbec|gin=50 ml,siciliano|limao=25 ml de suco,acucar=2 colher de chá,ovo=15 ml?,gelo=1 copo|Bata gin, suco do limão, açúcar e a clara com gelo na coqueteleira.;Coe para um copo com gelo.|
Gin com ginger ale|high|#e4c070,#f8ecc8|gin=50 ml,gingerale|gingerbeer=120 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte o gin e o suco do limão.;Complete com ginger ale.|
Gin gin mule|high|#d8e0a0,#f4f8dc|gin=50 ml,hortela=6 folha,limao=20 ml de suco,acucar=2 colher de chá,gingerbeer|gingerale=70 ml,gelo=1 copo|Aperte a hortelã com o açúcar e o suco do limão na coqueteleira.;Junte gin e gelo e bata.;Coe para o copo com gelo e complete com ginger beer.|É a mistura de Mojito com Moscow mule.
Red snapper|high|#c83020,#f09070|gin=45 ml,s_tomate=90 ml,limao=15 ml de suco,ingles=3 gota,pimenta=2 gota,sal=1 pitada,salsao=1 un*,gelo=1 copo|Junte gin, suco de tomate, limão, os molhos e o sal no copo com gelo.;Mexa devagar.|É o Bloody mary feito com gin.
Tequila sour|rocks|#ecdc90,#faf4d0|tequila=50 ml,limao=25 ml de suco,acucar=2 colher de chá,ovo=15 ml?,gelo=1 copo|Bata tequila, suco do limão, açúcar e a clara com gelo na coqueteleira.;Coe para um copo com gelo.|
Vampiro|high|#d84028,#f8a070|tequila=50 ml,s_tomate=70 ml,s_laranja|laranja=30 ml,limao=15 ml de suco,pimenta=2 gota,sal=1 pitada,gelo=1 copo|Junte tequila, suco de tomate, suco de laranja, limão, molho de pimenta e sal no copo com gelo.;Mexa bem.|
Brave bull|rocks|#3a1c0c,#8a5030|tequila=45 ml,cafe_l=22 ml,gelo=4 cubo|Ponha a tequila e o licor de café no copo com gelo.;Mexa por 15 segundos.|
Oaxaca old fashioned|rocks|#d89038,#f4d08c|tequila=45 ml,mezcal=15 ml,mel=1 colher de chá,bitter=2 gota,laranja=1 fatia*,gelo=2 cubo|Misture o mel com a Angostura e um pouco da tequila no copo.;Junte o gelo, o resto da tequila e o mezcal e mexa por 20 segundos.|
Dirty mother|rocks|#4a2410,#9a6038|conhaque=40 ml,cafe_l=20 ml,gelo=4 cubo|Ponha o conhaque e o licor de café no copo com gelo.;Mexa por 15 segundos.|
Colorado bulldog|high|#8a5838,#e4c8a8|vodka=40 ml,cafe_l=20 ml,leite|creme=50 ml,cola=60 ml,gelo=1 copo|Encha o copo de gelo e junte vodka, licor de café e leite.;Complete com a cola, devagar.|
Toasted almond|rocks|#c89868,#f4e0c4|amaretto=30 ml,cafe_l=30 ml,creme|leite=40 ml,gelo=1 copo|Bata amaretto, licor de café e creme com gelo na coqueteleira.;Coe para um copo com gelo.|
El Presidente|coupe|#e07830,#f8c890|rum|rumouro=45 ml,seco|bianco=25 ml,laranjal=10 ml,grenadine=1 colher de chá,gelo=1 copo|Mexa rum, vermute, licor de laranja e groselha com gelo por 20 segundos.;Coe para a taça gelada.|
Air mail|flute|#f0d070,#fcf4cc|rumouro|rum=40 ml,limao=15 ml de suco,mel=2 colher de chá,espumante=60 ml,gelo=1 copo|Dissolva o mel no suco do limão.;Bata com o rum e gelo na coqueteleira.;Coe para a taça e complete com o espumante.|
Hotel Nacional|coupe|#f4c050,#fcecb8|rumouro|rum=45 ml,s_abacaxi|abacaxi=30 ml,limao=15 ml de suco,damasco_l=10 ml,gelo=1 copo|Bata rum, suco de abacaxi, limão e licor de damasco com gelo na coqueteleira.;Coe para a taça gelada.|
Cable car|coupe|#e8a848,#f8e0ac|rumouro|rum=45 ml,laranjal=20 ml,siciliano|limao=20 ml de suco,canela=1 pitada*,gelo=1 copo|Bata rum, licor de laranja e suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|
Ti' punch|rocks|#ecf0c8,#fafbec|rum|cachaca=50 ml,limao=0.25 un,acucar=1 colher de chá|Ponha o açúcar no copo e esprema o limão por cima.;Junte o rum e mexa até dissolver.|Na Martinica é servido sem gelo e com rum de cana, parecido com cachaça.
Grogue|mug|#c07828,#ecc080|rumescuro|rumouro=50 ml,agua=120 ml,limao=15 ml de suco,acucar=2 colher de chá,canela=1 pitada*|Esquente a água sem deixar ferver.;Misture o açúcar e o suco do limão na caneca.;Desligue o fogo e junte o rum.|
Eggnog|mug|#f4e4b8,#fefaec|rumescuro|conhaque=40 ml,leite=120 ml,creme=30 ml,ovoi=1 un,acucar=1 colher de sopa,noz=1 pitada*|Bata o ovo com o açúcar numa tigela, com um batedor.;Esquente o leite com o creme e despeje aos poucos no ovo, mexendo sempre.;Volte ao fogo baixo e mexa por 5 minutos, até engrossar, sem ferver.;Desligue o fogo, junte o rum e sirva na caneca.|É a bebida de Natal americana. Cozinhar o ovo deixa mais seguro.
Hot toddy|mug|#c88030,#f0c888|whisky=45 ml,agua=150 ml,mel=1 colher de sopa,siciliano|limao=15 ml de suco,cravo=2 un*,canela=1 pitada*|Esquente a água sem deixar ferver.;Dissolva o mel e o suco do limão na caneca.;Desligue o fogo e junte o whisky.|
Death in the afternoon|flute|#d8ecb0,#f6fbe8|absinto=15 ml,espumante=120 ml|Ponha o absinto na taça.;Complete com o espumante bem gelado, devagar.|
Sgroppino|coupe|#f4f6e8,#ffffff|sorvete=1 bola,vodka=20 ml,espumante=80 ml|Ponha o sorvete, a vodka e um pouco do espumante numa tigela e misture com um batedor.;Sirva na taça e complete com o resto do espumante.|O original leva sorvete de limão. Vai bem como sobremesa.
Adonis|coupe|#a84820,#e09860|xerez=45 ml,rosso=45 ml,bitter=2 gota,laranja=1 fatia*,gelo=1 copo|Mexa xerez, vermute e Angostura com gelo por 20 segundos.;Coe para a taça gelada.|
Rebujito|wine|#ecf0c0,#fafbe8|xerez=60 ml,soda=120 ml,hortela=5 folha,gelo=1 copo|Aperte a hortelã no fundo da taça e encha de gelo.;Junte o xerez.;Complete com o refrigerante de limão.|É a bebida das festas de Sevilha.
Bicicletta|wine|#e04030,#f8b098|campari=45 ml,branco=60 ml,gas=60 ml,laranja=1 fatia*,gelo=1 copo|Encha a taça de gelo e junte Campari e vinho branco.;Complete com água com gás e mexa uma vez.|
Negroski|rocks|#c02818,#e86850|vodka=30 ml,campari=30 ml,rosso=30 ml,laranja=1 fatia*,gelo=4 cubo|Ponha vodka, Campari e vermute no copo com gelo.;Mexa por 20 segundos.|É o Negroni feito com vodka.
Perfect Manhattan|coupe|#a84820,#e09860|whisky=50 ml,rosso=12 ml,seco=12 ml,bitter=2 gota,cereja_c=1 un*,gelo=1 copo|Mexa whisky, os dois vermutes e Angostura com gelo por 30 segundos.;Coe para a taça gelada.|
Bobby Burns|coupe|#8a3418,#c87848|whisky=45 ml,rosso=45 ml,benedictine=7 ml,siciliano|limao=1 fatia*,gelo=1 copo|Mexa whisky, vermute e Bénédictine com gelo por 20 segundos.;Coe para a taça gelada.|
Toronto|rocks|#5a2810,#a86838|whisky=60 ml,fernet=7 ml,acucar=1 colher de chá,bitter=2 gota,laranja=1 fatia*,gelo=2 cubo|Dissolva o açúcar com a Angostura no copo.;Junte whisky, fernet e gelo e mexa por 20 segundos.|
Whiskey smash|rocks|#dcb048,#f6e8b4|whisky=60 ml,siciliano=0.5 un,hortela=6 folha,acucar=2 colher de chá,gelo=1 copo|Amasse o limão com o açúcar na coqueteleira e junte a hortelã.;Ponha whisky e gelo e bata.;Coe para um copo com gelo.|
Revolver|coupe|#4a1c0c,#985030|whisky=60 ml,cafe_l=15 ml,bitter=2 gota,laranja=1 fatia*,gelo=1 copo|Mexa whisky, licor de café e Angostura com gelo por 20 segundos.;Coe para a taça gelada.|
Blood and sand|coupe|#c85028,#f0a870|whisky=22 ml,rosso=22 ml,cereja_l=22 ml,s_laranja|laranja=22 ml,gelo=1 copo|Bata whisky, vermute, licor de cereja e suco de laranja com gelo na coqueteleira.;Coe para a taça gelada.|
Midori sour|rocks|#90d840,#d8f4a8|melao_l=45 ml,siciliano|limao=25 ml de suco,acucar=1 colher de chá,gas=40 ml?,gelo=1 copo|Bata o licor de melão, o suco do limão e o açúcar com gelo na coqueteleira.;Coe para um copo com gelo.;Complete com água com gás.|
Japanese slipper|coupe|#a0d850,#e0f4b0|melao_l=30 ml,laranjal=30 ml,siciliano|limao=30 ml de suco,gelo=1 copo|Bata os licores de melão e de laranja com o suco do limão e gelo na coqueteleira.;Coe para a taça gelada.|
Aperol sour|rocks|#f87840,#fdc8a4|aperol=45 ml,gin=20 ml?,siciliano|limao=25 ml de suco,acucar=2 colher de chá,ovo=15 ml?,gelo=1 copo|Bata Aperol, gin, suco do limão, açúcar e a clara com gelo na coqueteleira.;Coe para um copo com gelo.|
Agua de Valencia|wine|#ffb440,#ffe4a4|espumante=100 ml,s_laranja|laranja=80 ml,vodka=10 ml,gin=10 ml,gelo=0.5 copo|Ponha o suco de laranja, a vodka, o gin e o gelo na taça.;Complete com o espumante e mexa uma vez.|
Mojito de morango|high|#e85068,#f8c8cc|rum=50 ml,morango=4 un,limao=0.5 un,hortela=8 folha,acucar=2 colher de chá,gas=80 ml,gelo=1 copo|Amasse os morangos com o açúcar no copo.;Junte o suco do limão e a hortelã e aperte de leve.;Encha de gelo, ponha o rum e mexa.;Complete com água com gás.|
Mojito de maracujá|high|#f0b838,#fcecb0|rum=50 ml,maracuja|s_maracuja=0.5 un,limao=0.5 un,hortela=8 folha,acucar=1 colher de sopa,gas=80 ml,gelo=1 copo|Aperte a hortelã com o açúcar e o suco do limão no copo.;Junte a polpa do maracujá e o rum.;Encha de gelo e complete com água com gás.|
Moscow mule com espuma de gengibre|cobre|#e8e0b0,#fffcf0|vodka=50 ml,limao=20 ml de suco,x_gengibre=20 ml,gas|gingerale=80 ml,chantilly=2 colher de sopa,gelo=1 copo|Encha a caneca de gelo e junte vodka, limão e metade do xarope de gengibre.;Complete com água com gás.;Misture o resto do xarope ao chantilly e ponha por cima.|É o jeito brasileiro. Nos bares a espuma costuma levar clara de ovo e sai de um sifão.
Jorge Amado|rocks|#f0a830,#fcdc98|cachaca=60 ml,maracuja|s_maracuja=1 un,limao=0.5 un,acucar=1 colher de sopa,cravo=2 un,canela=1 pitada,gelo=1 copo|Amasse o cravo com o açúcar e o suco do limão na coqueteleira.;Junte a polpa do maracujá, a canela, a cachaça e gelo e bata.;Coe para um copo com gelo.|O original leva cachaça Gabriela, que já vem com cravo e canela.
Gummy|high|#e85078,#fac0d0|vodka=50 ml,s_po=1 colher de sopa,soda=180 ml,limao=1 fatia*,gelo=1 copo|Dissolva o suco em pó na vodka, no próprio copo.;Encha de gelo.;Complete com o refrigerante de limão e mexa de leve.|
Batida de caju|high|#f0a850,#fce0b4|cachaca|vodka=50 ml,caju|s_caju=1 un,condensado=40 ml,gelo=1 copo|Bata o caju, a bebida, o leite condensado e o gelo no liquidificador.;Coe se quiser e sirva.|
Coquetel de frutas|high|#f87850,#fcd098|vodka|espumante=50 ml,s_abacaxi|abacaxi=60 ml,s_pessego|s_manga=60 ml,s_laranja|laranja=40 ml,grenadine=10 ml,condensado=1 colher de sopa?,gelo=1 copo|Bata os sucos de abacaxi, pêssego e laranja com a bebida, o leite condensado e gelo no liquidificador.;Ponha a groselha no copo e despeje o coquetel por cima.|
Coquetel de frutas sem álcool|high|#f88858,#fcd8a4|s_abacaxi|abacaxi=80 ml,s_pessego|s_manga=70 ml,s_laranja|laranja=50 ml,grenadine=10 ml,condensado=1 colher de sopa,gelo=1 copo|Bata os sucos de abacaxi, pêssego e laranja com o leite condensado e gelo no liquidificador.;Ponha a groselha no copo e despeje o coquetel por cima.|
Limonada|high|#ecf4c0,#fafce8|limao=2 un,acucar=1 colher de sopa,agua=220 ml,gelo=1 copo|Esprema os limões e misture com o açúcar no copo.;Junte a água e o gelo e mexa.|
Limonada siciliana|high|#f8f0a0,#fdfad8|siciliano=1 un,acucar=1 colher de sopa,gas|agua=200 ml,hortela=3 folha*,gelo=1 copo|Esprema o limão-siciliano e misture com o açúcar no copo.;Encha de gelo e complete com água com gás.|
Chocolate quente|mug|#5a3420,#b08868|leite=200 ml,chocolate=2 colher de sopa,acucar=1 colher de sopa,creme=20 ml?,canela=1 pitada*|Dissolva o chocolate e o açúcar em um pouco do leite.;Junte o resto do leite e o creme e leve ao fogo baixo por 5 minutos, mexendo, até engrossar.;Sirva na caneca.|
Cappuccino|mug|#a87850,#f4e4d0|cafe=60 ml,leite=130 ml,chocolate=1 colher de chá,acucar=1 colher de chá?,canela=1 pitada*|Esquente o leite em fogo baixo e mexa com um batedor até espumar.;Ponha o café quente na caneca, adoce e junte o leite.;Polvilhe o chocolate por cima.|
Mocaccino|mug|#6a4028,#d8b898|cafe=60 ml,leite=130 ml,chocolate=1 colher de sopa,chantilly=2 colher de sopa*|Misture o chocolate com o café quente na caneca.;Esquente o leite, mexendo com um batedor até espumar, e junte.|
Affogato|coupe|#f4e8d0,#5a3018|sorvete=2 bola,cafe=40 ml|Ponha o sorvete na taça.;Despeje o café bem quente por cima e sirva na hora.|Use sorvete de creme ou baunilha.
Chai latte|mug|#c89868,#f0dcc0|cha=100 ml,leite=120 ml,gengibre=2 fatia,canela=1 pitada,cravo=2 un,cardamomo=2 un?,acucar=1 colher de sopa|Ferva o chá com o gengibre, a canela, o cravo e o cardamomo por 5 minutos.;Junte o leite e o açúcar e esquente sem ferver.;Coe na caneca.|
Lassi de manga|high|#ffc850,#fff0c4|manga|s_manga=0.5 un,iogurte=120 ml,leite=50 ml,mel=1 colher de sopa,cardamomo=1 un?,gelo=0.5 copo|Bata a manga, o iogurte, o leite, o mel, o cardamomo e o gelo no liquidificador.;Sirva bem gelado.|
Vitamina de abacate|high|#b8d078,#e8f0c8|abacate=0.5 un,leite=200 ml,acucar=1 colher de sopa,limao=5 ml de suco?,gelo=0.5 copo|Bata o abacate, o leite, o açúcar, o limão e o gelo no liquidificador.;Sirva na hora.|
Vitamina de mamão com laranja|high|#f88840,#fccc9c|mamao=0.5 un,s_laranja|laranja=180 ml,banana=0.5 un?,mel=1 colher de chá?,gelo=0.5 copo|Bata o mamão sem sementes, o suco de laranja, a banana, o mel e o gelo no liquidificador.;Sirva na hora.|
Milk-shake de chocolate|high|#6a4028,#d0b090|sorvete=3 bola,leite=100 ml,chocolate|achoc=2 colher de sopa,chantilly=2 colher de sopa*|Bata o leite e o chocolate no liquidificador.;Junte o sorvete e bata só até misturar.|
Milk-shake de baunilha|high|#f8f0d8,#fffdf6|sorvete=3 bola,leite=100 ml,baunilha=3 gota?,chantilly=2 colher de sopa*|Ponha o leite, a baunilha e o sorvete no liquidificador.;Bata só até misturar.|
Milk-shake de avelã|high|#7a4c30,#dcbc9c|sorvete=3 bola,leite=100 ml,avela=2 colher de sopa,chantilly=2 colher de sopa*|Bata o leite e o creme de avelã no liquidificador.;Junte o sorvete e bata só até misturar.|
Frapê de coco|high|#f8f6f0,#ffffff|sorvete=2 bola,leitecoco=60 ml,leite=80 ml,condensado=20 ml,cocoral=1 colher de chá*,gelo=0.5 copo|Bata o leite de coco, o leite, o leite condensado e o gelo no liquidificador.;Junte o sorvete e bata só até misturar.|
Suco de melancia com limão|high|#f05868,#fcc4c8|melancia=3 fatia,limao=0.5 un,hortela=4 folha?,gelo=0.5 copo|Bata a melancia sem sementes, o suco do limão, a hortelã e o gelo no liquidificador.;Sirva na hora.|
Macunaíma|rocks|#a86a30,#e8c48c|cachaca=50 ml,limao=20 ml de suco,acucar=2.5 colher de chá,fernet=7 ml,gelo=1 copo|Dissolva o açúcar no suco do limão.;Bata com a cachaça, o fernet e gelo na coqueteleira.;Coe para um copo baixo, sem gelo.|Uma cachaça de madeira clara, como bálsamo, combina com o amargo do fernet.
Fitzgerald|rocks|#f0dcae,#faf2dc|gin=60 ml,siciliano|limao=30 ml de suco,acucar=2 colher de chá,bitter=4 gota,gelo=1 copo|Bata gin, suco do limão, açúcar e a Angostura com gelo na coqueteleira.;Coe para um copo com gelo novo.|
Caju amigo|rocks|#f0b860,#fae0b0|cachaca|vodka=50 ml,s_caju=100 ml,caju=0.5 un*,acucar=1 colher de chá?,gelo=1 copo|Encha o copo de gelo.;Junte a bebida, o suco de caju e o açúcar e mexa.|
Caipirinha de saquê|rocks|#dce8b0,#f0f5dc|sake=80 ml,limao=1 un,acucar=2 colher de chá,gelo=1 copo|Corte o limão em pedaços e tire o miolo branco.;Amasse com o açúcar no copo.;Complete com gelo e o saquê e mexa.|
Caipirinha de dois limões|rocks|#e0e48a,#f4f4cc|cachaca|vodka=60 ml,limao=0.5 un,siciliano|limacravo=0.5 un,acucar=2 colher de chá,gelo=1 copo|Corte os limões em pedaços, sem o miolo branco.;Amasse com o açúcar no copo.;Complete com gelo e a bebida e mexa.|
Cachaça tônica|wine|#eef0dc,#fafaf0|cachaca=50 ml,tonica=130 ml,limao=1 fatia*,gelo=1 copo|Encha a taça de gelo e junte a cachaça.;Complete com a tônica gelada e mexa uma vez.|
Mula brasileira|cobre|#e0cc90,#faf4e0|cachaca=50 ml,gingerbeer|gingerale=120 ml,limao=0.5 un,hortela=3 folha*,gelo=1 copo|Encha a caneca de gelo.;Junte a cachaça e o suco do limão.;Complete com ginger beer ou ginger ale e mexa de leve.|
Rabo de galo com amargo|rocks|#6a2414,#b0602c|cachaca=50 ml,rosso=15 ml,cynar=15 ml,laranja=1 fatia*,gelo=3 cubo|Ponha cachaça, vermute e Cynar no copo com gelo.;Mexa por 20 segundos.|
Copão de maçã verde|copao|#a8cc50,#eef4c0|whiskymel|whisky=60 ml,x_maca=25 ml,gelo_coco=6 cubo,energetico=250 ml|Encha o copão com o gelo de coco.;Junte o whisky e o xarope e misture.;Complete com o energético gelado, despejando pela lateral.|O gelo de coco é água de coco congelada na forminha.
Copão de gin tropical|copao|#f4a040,#fce0a0|gin=60 ml,energetico=250 ml,gelo_sab|gelo_coco=6 cubo,laranja=1 fatia*|Encha o copão com o gelo de sabor.;Junte o gin.;Complete com o energético gelado, devagar, para não perder o gás.|Gelo de maracujá com energético tropical é a combinação mais pedida nas adegas.
Copão de rum de coco|copao|#f0ece0,#ffffff|coco_l=60 ml,energetico=250 ml,gelo_coco|gelo_sab=6 cubo|Encha o copão com o gelo de coco.;Junte o rum de coco e complete com o energético gelado.|
Copão de Licor 43|copao|#f0c040,#fae8a0|l43=60 ml,energetico=250 ml,gelo_sab|gelo_coco=6 cubo|Encha o copão com o gelo de sabor.;Junte o licor.;Complete com o energético gelado.|
Copão rosa|copao|#f4a0c0,#fcdce8|pronto=150 ml,soda=200 ml,limao=1 fatia*,bala=2 un*,gelo=1.5 copo|Encha o copão de gelo e ponha o coquetel pronto.;Complete com o refrigerante de limão e mexa de leve.|
Surfistinha|copao|#d8304a,#f8b8a0|vodka=60 ml,grenadine=20 ml,aguacoco=150 ml,s_laranja|laranja=80 ml,gelo=1 copo|Encha o copo de gelo.;Junte vodka, água de coco e suco de laranja e mexa.;Despeje a groselha devagar, para ela descer.|
Batida de vinho|copao|#8a1a3a,#e0a0b0|tinto=200 ml,condensado=40 ml,gelo=1 copo|Bata o vinho e o leite condensado no liquidificador.;Sirva no copo cheio de gelo.|
Chocomenta|high|#6a4a34,#c8b098|menta_l=40 ml,achoc=150 ml,condensado=1 colher de sopa?,gelo=1 copo|Bata o licor, o achocolatado e o leite condensado com gelo na coqueteleira.;Coe para o copo alto com gelo.|
Gin com laranja e energético|high|#ffa028,#ffd890|gin=50 ml,s_laranja|laranja=60 ml,energetico=150 ml,laranja=1 fatia*,gelo=1 copo|Encha o copo de gelo.;Junte o gin e o suco de laranja e mexa.;Complete com o energético gelado.|
Whisky com laranja e canela|rocks|#b8641f,#e8a850|whisky=50 ml,laranjal=20 ml,canela=1 pitada*,laranja=1 fatia*,gelo=1 copo|Mexa o whisky e o licor com gelo por alguns segundos.;Coe para um copo baixo com gelo novo.|
Aviation|coupe|#b0a0e0,#e0d8f8|gin=45 ml,maras=15 ml,siciliano|limao=15 ml de suco,violeta=5 ml?,cereja_c=1 un*,gelo=1 copo|Bata gin, maraschino, suco do limão e, se tiver, o licor de violeta com gelo na coqueteleira.;Coe para a taça gelada.|O licor de violeta é o que dá a cor azulada.
Between the sheets|coupe|#e0b870,#f4e0b8|rum=30 ml,conhaque=30 ml,laranjal=30 ml,limao=20 ml de suco,gelo=1 copo|Bata rum, conhaque, licor e suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|É o Between the Sheets, clássico dos anos 1920.
Champagne cocktail|flute|#f0d080,#fbeec0|espumante=90 ml,conhaque=10 ml,acucar=1 colher de chá,bitter=2 gota,laranja=1 fatia*|Pingue a Angostura no açúcar, dentro da taça.;Junte o conhaque.;Complete com o espumante gelado, devagar.|
Corpse reviver nº 2|coupe|#f0ecc8,#fbfaec|gin=30 ml,laranjal=30 ml,lillet=30 ml,siciliano|limao=30 ml de suco,absinto=1 gota?,gelo=1 copo|Bata gin, licor, aperitivo de vinho, suco do limão e absinto com gelo na coqueteleira.;Coe para a taça gelada.|
Barracuda|coupe|#f4c850,#fcecb0|rumouro=45 ml,galliano=15 ml,s_abacaxi|abacaxi=60 ml,limao=5 ml de suco,espumante=50 ml,gelo=1 copo|Bata rum, licor, suco de abacaxi e limão com gelo na coqueteleira.;Coe para a taça.;Complete com o espumante.|
Bee's knees|coupe|#f0c860,#faeabc|gin=50 ml,mel=2 colher de chá,siciliano|limao=20 ml de suco,s_laranja|laranja=20 ml,gelo=1 copo|Dissolva o mel no suco do limão e no suco de laranja.;Junte o gin e bata com gelo na coqueteleira.;Coe para a taça gelada.|
Bramble|rocks|#6a1a48,#e8d0d8|gin=50 ml,siciliano|limao=25 ml de suco,acucar=2 colher de chá,amora_l|cassis=15 ml,amora=2 un*,gelo=1 copo|Bata gin, suco do limão e açúcar com gelo na coqueteleira.;Coe para um copo cheio de gelo picado.;Despeje o licor por cima, sem mexer.|
Canchánchara|rocks|#e0a848,#f6e4b4|rum|cachaca=60 ml,limao=15 ml de suco,mel=1 colher de sopa,agua=50 ml,gelo=1 copo|Misture o mel com a água e o suco do limão até dissolver.;Junte gelo e a bebida e mexa.|
Dark 'n' stormy|high|#e0bc70,#e0bc70,#5a2c14|rumescuro|rumouro=60 ml,gingerbeer|gingerale=100 ml,limao=1 fatia*,gelo=1 copo|Encha o copo alto de gelo e ponha a ginger beer.;Despeje o rum por cima, bem devagar, para fazer a camada.|
French 75|flute|#f2e0a0,#fbf4d8|gin=30 ml,siciliano|limao=15 ml de suco,acucar=1 colher de chá,espumante=60 ml,gelo=1 copo|Bata gin, suco do limão e açúcar com gelo na coqueteleira.;Coe para a taça.;Complete com o espumante gelado.|
Gin fizz|high|#f0f0d0,#fbfbee|gin=45 ml,siciliano|limao=30 ml de suco,acucar=2 colher de chá,gas=80 ml,gelo=1 copo|Bata gin, suco do limão e açúcar com gelo na coqueteleira.;Coe para um copo alto sem gelo.;Complete com água com gás.|
Clover club|coupe|#e86080,#f8c8d0|gin=45 ml,framboesa|morango=5 un,siciliano|limao=15 ml de suco,acucar=1 colher de chá,ovo=15 ml?,gelo=1 copo|Amasse a fruta com o açúcar na coqueteleira.;Junte gin, suco do limão, a clara e gelo e bata forte.;Coe para a taça.|
Hemingway special|coupe|#f4b8a0,#fce4d8|rum=60 ml,s_toranja|toranja=40 ml,maras=15 ml,limao=15 ml de suco,gelo=1 copo|Bata rum, toranja, maraschino e suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|Quase não leva açúcar: é seco e bem cítrico.
Mai tai|rocks|#b86020,#f0c070|rumouro=30 ml,rumescuro=30 ml,laranjal=15 ml,x_orgeat=15 ml,limao=30 ml de suco,hortela=3 folha*,gelo=1 copo|Bata os dois tipos de rum, o licor, o xarope e o suco do limão com gelo na coqueteleira.;Coe para um copo baixo com gelo picado.|
Planter's punch|high|#c85a28,#f4b860|rumescuro|rumouro=45 ml,s_laranja|laranja=35 ml,s_abacaxi|abacaxi=35 ml,limao=20 ml de suco,grenadine=10 ml,bitter=2 gota?,gelo=1 copo|Bata rum, sucos, limão, groselha e Angostura com gelo na coqueteleira.;Coe para um copo alto com gelo.|É o Planter's punch, da Jamaica.
Stinger|coupe|#a8a060,#dce0b0|conhaque=50 ml,menta_l=20 ml,gelo=1 copo|Mexa o conhaque e o licor com bastante gelo por 20 segundos.;Coe para a taça gelada.|
White lady|coupe|#f0ecd0,#fbfaf0|gin=40 ml,laranjal=30 ml,siciliano|limao=20 ml de suco,gelo=1 copo|Bata gin, licor e suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|
Grasshopper|coupe|#a8d8b0,#e4f4e4|menta_l=20 ml,cacau_l=20 ml,creme=20 ml,gelo=1 copo|Bata os licores e o creme com gelo na coqueteleira.;Coe para a taça gelada.|Tem gosto de bala de menta com chocolate.
Rusty nail|rocks|#b86a20,#e8b060|whisky=45 ml,drambuie=25 ml,gelo=3 cubo|Ponha o whisky e o licor no copo com gelo.;Mexa por 15 segundos.|
Gold rush|rocks|#e0a030,#f8e0a0|whisky=60 ml,siciliano|limao=22 ml de suco,mel=1 colher de sopa,gelo=1 copo|Dissolva o mel no suco do limão.;Bata com o whisky e gelo na coqueteleira.;Coe para um copo baixo com gelo.|
New York sour|rocks|#e0a848,#7a1830|whisky=60 ml,siciliano|limao=30 ml de suco,acucar=2 colher de chá,tinto=15 ml,gelo=1 copo|Bata whisky, suco do limão e açúcar com gelo na coqueteleira.;Coe para um copo baixo com gelo.;Despeje o vinho por cima, encostado na colher.|
Mint julep|rocks|#c88840,#f0d8a0|whisky=60 ml,hortela=6 folha,acucar=1 colher de chá,agua=1 colher de chá,gelo=1 copo|Aperte a hortelã com o açúcar e a água no copo.;Encha de gelo picado, junte o whisky e mexa até o copo suar.|
Sazerac|rocks|#c07030,#e8b878|conhaque|whisky=50 ml,absinto=5 ml,acucar=1 colher de chá,bitter=2 gota,siciliano|limao=1 fatia*,gelo=1 copo|Molhe o copo por dentro com o absinto e jogue o excesso fora.;Mexa a bebida com açúcar, Angostura e gelo por 20 segundos em outro copo.;Coe para o copo com absinto, sem gelo.|
Tommy's margarita|rocks|#e0dc90,#f6f4d0|tequila=60 ml,limao=30 ml de suco,agave|mel=1 colher de sopa,sal=1 pitada*,gelo=1 copo|Dissolva o agave ou o mel no suco do limão.;Bata com a tequila e gelo na coqueteleira.;Coe para um copo baixo com gelo.|A original usa agave. Com mel também fica boa.
Vesper|mart|#eef0dc,#fafaf2|gin=45 ml,vodka=15 ml,lillet=7 ml,siciliano|limao=1 fatia*,gelo=1 copo|Bata gin, vodka e aperitivo de vinho com gelo na coqueteleira.;Coe para a taça gelada.|
Dirty martini|mart|#d8dcb0,#f0f2dc|vodka|gin=60 ml,seco=10 ml,salmoura=10 ml,azeitona=1 un*,gelo=1 copo|Mexa a bebida, o vermute e a salmoura da azeitona com gelo por 30 segundos.;Coe para a taça gelada.|
French martini|coupe|#c86a80,#f4c8c8|vodka=45 ml,fram_l|cassis|amora_l=15 ml,s_abacaxi|abacaxi=15 ml,gelo=1 copo|Bata vodka, licor e suco de abacaxi com gelo na coqueteleira, com força.;Coe para a taça: a espuma vem do abacaxi.|
Lemon drop|coupe|#f4e880,#fcf8d0|vodka=30 ml,laranjal=20 ml,siciliano|limao=15 ml de suco,acucar=1 colher de chá,gelo=1 copo|Passe limão na borda da taça e encoste no açúcar.;Bata vodka, licor e suco do limão com gelo na coqueteleira.;Coe para a taça.|
Kamikaze|coupe|#e4eccc,#f8faee|vodka=30 ml,laranjal=30 ml,limao=30 ml de suco,gelo=1 copo|Bata vodka, licor e suco do limão com gelo na coqueteleira.;Coe para a taça ou para copinhos de dose.|
Hugo spritz|wine|#e8f0c8,#f8fce8|flor_s=40 ml,espumante=60 ml,gas=60 ml,hortela=5 folha,limao=1 fatia*,gelo=1 copo|Ponha a hortelã na taça e aperte de leve.;Encha de gelo e junte o licor.;Complete com o espumante e a água com gás.|
Limoncello spritz|wine|#f4e458,#fbf6b8|limoncello=60 ml,espumante=90 ml,gas=30 ml,siciliano|limao=1 fatia*,gelo=1 copo|Encha a taça de gelo e ponha o limoncello.;Junte o espumante e a água com gás e mexa uma vez.|
Campari spritz|wine|#d83038,#f48a70|campari=60 ml,espumante=90 ml,gas=30 ml,laranja=1 fatia*,gelo=1 copo|Encha a taça de gelo.;Junte o espumante e o Campari.;Complete com água com gás e mexa uma vez.|
Negroni sbagliato|rocks|#c02838,#f07858|campari=30 ml,rosso=30 ml,espumante=30 ml,laranja=1 fatia*,gelo=4 cubo|Ponha Campari e vermute no copo com gelo e mexa.;Complete com o espumante.|É o negroni com espumante no lugar do gin.
Jungle bird|rocks|#b83028,#f0a050|rumescuro|rumouro=45 ml,campari=20 ml,s_abacaxi|abacaxi=45 ml,limao=15 ml de suco,acucar=1 colher de chá,gelo=1 copo|Bata rum, Campari, suco de abacaxi, limão e açúcar com gelo na coqueteleira.;Coe para um copo baixo com gelo.|
Mezcal mule|cobre|#d8dc9c,#f6f6dc|mezcal|tequila=45 ml,limao=0.5 un,gingerbeer|gingerale=120 ml,pepino=2 fatia*,gelo=1 copo|Encha a caneca de gelo.;Junte a bebida e o suco do limão.;Complete com ginger beer ou ginger ale.|
Pisco sour|coupe|#eef0cc,#fdfdf4|pisco=60 ml,limao=30 ml de suco,acucar=2 colher de chá,ovo=20 ml?,bitter=3 gota*,gelo=1 copo|Bata pisco, suco do limão, açúcar e a clara com gelo na coqueteleira, com força.;Coe para a taça.|
Piscola|high|#3a140c,#8a4a2c|pisco=50 ml,cola=150 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o pisco.;Complete com a cola gelada.|
Chilcano|high|#e8d090,#faf2d4|pisco=50 ml,gingerale|gingerbeer=130 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte o pisco e o suco do limão.;Complete com ginger ale.|
Porto tônico|wine|#c08898,#f0dce0|porto=60 ml,tonica=120 ml,laranja=1 fatia*,gelo=1 copo|Encha a taça de gelo e ponha o vinho do Porto.;Complete com a tônica e mexa uma vez.|
Batanga|high|#3a140c,#9a5a34|tequila=50 ml,cola=120 ml,limao=0.5 un,sal=1 pitada*,gelo=1 copo|Encha o copo de gelo e esprema o limão.;Junte a tequila e complete com a cola.|
El diablo|high|#8a2050,#f0c090|tequila=45 ml,cassis|amora_l=15 ml,limao=15 ml de suco,gingerale|gingerbeer=90 ml,gelo=1 copo|Encha o copo de gelo e junte tequila e suco do limão.;Complete com ginger ale.;Despeje o licor por cima, para descer aos poucos.|
Tinto de verano|wine|#7a1a34,#d86a78|tinto=150 ml,soda|gas=150 ml,siciliano|limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e ponha o vinho.;Complete com o refrigerante de limão e mexa de leve.|
Black velvet|flute|#2a140c,#6a4a30|cervpreta=80 ml,espumante=80 ml|Encha metade da taça com a cerveja preta.;Complete com o espumante, bem devagar.|
Submarino|mug|#e8b440,#faeab0|cerveja=300 ml,steinhager=40 ml|Sirva a cerveja gelada na caneca.;Mergulhe o copinho cheio de Steinhäger dentro dela.|Beba devagar e cuidado com o copinho solto na caneca.
Boilermaker|mug|#e0a030,#f8e0a0|cerveja=300 ml,whisky=40 ml|Sirva a cerveja gelada na caneca.;Junte o whisky, ou beba a dose separada, alternando.|
Vaca preta|mug|#4a1c10,#e8d0b8|cola=250 ml,sorvete=2 bola|Ponha o sorvete na caneca.;Despeje a cola gelada devagar: a espuma sobe rápido.|
Vaca roxa|mug|#6a2a88,#e0c8ec|fantauva=250 ml,sorvete=2 bola|Ponha o sorvete na caneca.;Complete com o refrigerante de uva, devagar.|
Gin basil smash|rocks|#a8c870,#e4f0c8|gin=60 ml,manjericao=10 folha,siciliano|limao=25 ml de suco,acucar=2 colher de chá,gelo=1 copo|Amasse o manjericão com o suco do limão na coqueteleira.;Junte gin, açúcar e gelo e bata forte.;Coe para um copo com gelo.|É o Basil smash.
Southside|coupe|#d4e8b8,#f2f8e8|gin=60 ml,limao=30 ml de suco,hortela=6 folha,acucar=2 colher de chá,gelo=1 copo|Bata gin, suco do limão, hortelã e açúcar com gelo na coqueteleira.;Coe para a taça gelada.|
Gin com tangerina e manjericão|wine|#ff9a40,#ffdcb0|gin=50 ml,s_tangerina|tangerina=60 ml,manjericao=4 folha,tonica=100 ml,gelo=1 copo|Encha a taça de gelo.;Junte gin, tangerina e manjericão e mexa.;Complete com a tônica.|
Aperol com laranja|high|#ff7a28,#ffc078|aperol=50 ml,s_laranja|laranja=110 ml,gelo=1 copo|Encha o copo de gelo.;Junte o Aperol e o suco de laranja e mexa.|
Mudslide|rocks|#6a4028,#d8c0a4|vodka=30 ml,cafe_l=30 ml,irlandes=30 ml,chocolate=1 pitada*,gelo=1 copo|Bata vodka, licor de café e licor irlandês com gelo na coqueteleira.;Coe para um copo baixo com gelo.|
Martini de chocolate|mart|#4a2818,#b89070|vodka=40 ml,cacau_l=30 ml,irlandes=20 ml,chocolate=1 pitada*,gelo=1 copo|Bata vodka, licor de cacau e licor irlandês com gelo na coqueteleira.;Coe para a taça gelada.|
Chocolate quente com conhaque|mug|#5a3018,#a87850|leite=200 ml,chocolate=2 colher de sopa,conhaque=30 ml,chantilly=2 colher de sopa*|Esquente o leite com o chocolate em fogo baixo, mexendo.;Desligue o fogo e junte o conhaque.;Sirva na caneca.|
Quentão de uva sem álcool|mug|#5a1a58,#a05a98|s_uva=250 ml,gengibre=2 fatia,cravo=3 un,canela=1 pitada,maca=0.25 un?|Leve o suco de uva ao fogo baixo com gengibre, cravo, canela e a maçã picada.;Esquente por 10 minutos, sem ferver forte.;Coe e sirva quente na caneca.|
Virgin Mary|high|#c83020,#ec6a48|s_tomate=150 ml,limao|siciliano=15 ml de suco,ingles=3 gota,pimenta=2 gota?,sal=1 pitada,salsao=1 ramo*,gelo=1 copo|Encha o copo de gelo.;Junte suco de tomate, suco do limão, os molhos e o sal.;Mexa devagar e prove.|
Mula sem álcool|cobre|#e0cc90,#faf4e0|gingerbeer|gingerale=180 ml,limao=0.5 un,hortela=5 folha,gelo=1 copo|Aperte a hortelã no fundo da caneca.;Encha de gelo e esprema o limão.;Complete com ginger beer ou ginger ale.|
Mimosa sem álcool|flute|#ffb02e,#ffd987|s_laranja|laranja=75 ml,espsem|gas=75 ml|Ponha o suco de laranja gelado na taça.;Complete com o espumante sem álcool ou com água com gás.|
Mimosa de café|high|#4a2414,#ff9a40|cafe=30 ml,s_tangerina|tangerina|s_laranja=60 ml,acucar=2 colher de chá,gas=100 ml,laranja=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte a tangerina com o açúcar.;Complete com água com gás.;Despeje o café por cima, devagar.|
Coco livre|high|#eef2e4,#fbfdf6|aguacoco=75 ml,baunilha=5 ml,acucar=2 colher de chá,siciliano|limao=15 ml de suco,gas=80 ml,gelo=1 copo|Mexa a água de coco com a baunilha, o açúcar e o suco do limão no copo.;Encha de gelo e complete com água com gás.|
Soda de capim-limão|high|#d8e480,#f4f8d4|x_capim=25 ml,limao=10 ml de suco,gas=180 ml,gelo=1 copo|Ponha o xarope e o suco do limão no copo com gelo.;Complete com água com gás e mexa.|
Soda italiana de frutas vermelhas|high|#c82850,#f8c0cc|x_fv|x_morango=25 ml,gas|soda=200 ml,gelo=1 copo|Ponha o xarope no fundo do copo.;Encha de gelo e complete com o gás.|
Soda italiana de maracujá|high|#f4b030,#fce8b0|x_maracuja|s_maracuja=30 ml,gas|soda=200 ml,limao=1 fatia*,gelo=1 copo|Ponha o xarope ou o suco no fundo do copo.;Encha de gelo e complete com o gás.|
Limonada de coco|high|#f0f4e0,#fdfef8|limao=1 un,leitecoco=60 ml,condensado=2 colher de sopa,agua=150 ml,gelo=1 copo|Bata o suco do limão, o leite de coco, o leite condensado, a água e o gelo no liquidificador.;Sirva na hora.|
Mate com pêssego|high|#b87a30,#f0cc90|mate=150 ml,s_pessego=80 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo.;Junte o mate e o suco de pêssego e mexa.|
Refresco de maracujá|high|#f4b838,#fce8a8|maracuja=1 un,agua=200 ml,acucar=2 colher de chá,gelo=1 copo|Bata a polpa do maracujá com água e açúcar só por 5 segundos no liquidificador.;Coe e sirva com gelo.|
Vitamina de morango|high|#f08090,#fbd0d4|morango=8 un,leite=200 ml,mel|acucar=1 colher de sopa|Bata tudo no liquidificador até ficar lisinho.;Sirva gelada.|
Smoothie de manga|high|#ffb83c,#ffe4ac|manga=1 un,iogurte=150 ml,mel=1 colher de chá,gelo=0.5 copo|Bata a manga, o iogurte, o mel e o gelo no liquidificador.;Sirva na hora.|
Açaí batido|high|#4a1a50,#8a5a94|acai=150 ml,banana=1 un,guarana=60 ml,gelo=0.5 copo|Bata o açaí, a banana, o guaraná e o gelo no liquidificador.;Sirva na hora.|
Arnold Palmer|high|#c88038,#f4dc98|cha=150 ml,limao|siciliano=30 ml de suco,acucar=2 colher de chá,agua=80 ml,gelo=1 copo|Misture o suco do limão com a água e o açúcar no copo.;Encha de gelo e despeje o chá por cima.|Metade chá, metade limonada.
Nascer do sol sem álcool|high|#e02a3f,#ffb02e|s_laranja|laranja=180 ml,grenadine=15 ml,gelo=1 copo|Encha o copo de gelo e ponha o suco de laranja.;Despeje a groselha devagar, encostada na borda.|
Cinderela|high|#f07048,#ffd070|s_laranja|laranja=60 ml,s_abacaxi|abacaxi=60 ml,limao=15 ml de suco,gingerale|gas=60 ml,grenadine=1 colher de chá?,gelo=1 copo|Bata os sucos de laranja, abacaxi e limão com a groselha e gelo na coqueteleira.;Coe para um copo com gelo.;Complete com o ginger ale ou a água com gás.|
Roy Rogers|high|#4a100c,#a03028|cola=220 ml,grenadine=15 ml,cereja_c=1 un*,gelo=1 copo|Encha o copo de gelo e ponha a groselha.;Complete com a cola e mexa de leve.|É o Roy Rogers.
Água aromatizada de pepino|high|#e4f0dc,#fafdf6|agua|gas=230 ml,pepino=4 fatia,limao=2 fatia,hortela=5 folha,gelo=1 copo|Ponha pepino, limão e hortelã no copo com gelo.;Junte a água e espere 5 minutos antes de beber.|
Hibisco com morango|high|#b81a48,#f4889c|hibisco=200 ml,morango=3 un,mel|acucar=2 colher de chá,gelo=1 copo|Adoce o chá de hibisco ainda quente e deixe esfriar.;Amasse os morangos no copo.;Encha de gelo e complete com o chá.|
Café com laranja|high|#ffa030,#ffa030,#3a1a0c|s_laranja|laranja=120 ml,cafe=50 ml,gelo=1 copo|Encha o copo de gelo e ponha o suco de laranja.;Despeje o café por cima, devagar, para fazer a camada.|
Café gelado com coco|high|#5a3420,#e8d8c4|cafe=60 ml,leitecoco=50 ml,leite=80 ml,acucar=2 colher de chá,gelo=1 copo|Adoce o café ainda quente.;Encha o copo de gelo e junte o leite e o leite de coco.;Despeje o café por cima.|
Michelada sem álcool|mug|#d9852a,#f3c04a|cervsem=330 ml,limao=1 un,ingles=3 gota?,pimenta=3 gota?,sal=1 pitada*,gelo=0.5 copo|Ponha gelo, suco do limão e os molhos na caneca.;Complete com a cerveja sem álcool, bem gelada.|
Cajuína com limão e hortelã|high|#e8b860,#fae8bc|cajuina=220 ml,limao=0.5 un,hortela=5 folha,gelo=1 copo|Aperte a hortelã no fundo do copo.;Encha de gelo e esprema o limão.;Complete com a cajuína gelada.|
Kombucha com frutas|wine|#e8a850,#f8e0b0|kombucha=180 ml,morango|framboesa=3 un,laranja=1 fatia*,gelo=0.5 copo|Fatie a fruta e ponha na taça com gelo.;Complete com a kombucha gelada, devagar.|
Brigadeiro de beber|rocks|#4a2818,#a87c60|vodka|cachaca=40 ml,condensado=40 ml,chocolate=1 colher de sopa,leite=60 ml,gelo=0.5 copo|Bata a bebida, o leite condensado, o chocolate, o leite e o gelo no liquidificador.;Sirva bem gelado.|
Batida de doce de leite|rocks|#b8784a,#ecd4b8|cachaca|vodka=40 ml,docel=2 colher de sopa,leite=80 ml,canela=1 pitada*,gelo=0.5 copo|Bata a bebida, o doce de leite, o leite e o gelo no liquidificador.;Sirva na hora.|
Cachaça com mel e limão|shot|#e8b848,#f8e8b0|cachaca=35 ml,mel=1 colher de chá,limao=10 ml de suco|Dissolva o mel no suco do limão.;Junte a cachaça e mexa.|
Vodka com cranberry|high|#c81f3c,#f07a88|vodka=50 ml,s_cranberry=120 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo.;Junte a vodka e o suco de cranberry e mexa.|É o Cape Codder.
Greyhound|high|#f48a78,#fcd0c4|vodka|gin=50 ml,s_toranja|toranja=120 ml,sal=1 pitada*,gelo=1 copo|Encha o copo de gelo.;Junte a bebida e o suco de toranja e mexa.|Com sal na borda ele vira o Salty dog.
Vodka com goiaba|high|#ee8080,#fbd0cc|vodka|cachaca=50 ml,s_goiaba=120 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte a bebida, o suco de goiaba e o limão espremido e mexa.|
Soju com pêssego|high|#f8b888,#fde8d4|soju=60 ml,s_pessego=60 ml,gas|soda=80 ml,gelo=1 copo|Encha o copo de gelo.;Junte o soju e o suco de pêssego.;Complete com o gás.|
Vinho quente com frutas|mug|#6a0f2a,#a83a50|tinto=200 ml,s_laranja|laranja=50 ml,cravo=3 un,anis=1 un?,canela=1 pitada,acucar=1 colher de sopa|Leve o vinho, o suco de laranja, o açúcar, o cravo, o anis e a canela ao fogo baixo.;Esquente por 10 minutos sem deixar ferver.;Coe e sirva quente na caneca.|
Café com licor de avelã|mug|#5a3420,#c8a078|cafe=120 ml,avela_l=30 ml,chantilly=2 colher de sopa*|Passe o café e ponha na caneca.;Junte o licor de avelã e mexa.|
Jurubeba com limão|high|#6a2028,#d8a080|jurubeba=60 ml,soda|gas=120 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte o vinho de jurubeba e o suco do limão.;Complete com o refrigerante de limão.|
Tubaína com cachaça|high|#c8622a,#f0b080|cachaca|vodka=50 ml,tubaina|guarana=150 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte a bebida.;Complete com a tubaína gelada.|
Gin com manga|wine|#ffb838,#ffe2a8|gin|vodka=50 ml,s_manga|manga=100 ml,tonica|gas=80 ml,gelo=1 copo|Encha a taça de gelo.;Junte a bebida e o suco de manga e mexa.;Complete com a tônica ou a água com gás.|
Refresco com gás|high|#ff9a4a,#ffd8b0|s_po=1 colher de sopa,gas=250 ml,gelo=1 copo|Dissolva o suco em pó em um dedo de água com gás.;Encha o copo de gelo e complete com o resto do gás.|
Raspadinha com vodka|coupe|#f06a4a,#fcc8b4|vodka|cachaca=50 ml,s_po=1 colher de sopa,limao=0.5 un,gelo=2 copo|Bata a bebida, o suco em pó, o limão espremido e o gelo no liquidificador.;Sirva na taça, com colher.|
Soda de coco|high|#f0f0ea,#fdfdfa|x_coco=25 ml,gas|soda=180 ml,limao=0.5 un,gelo=1 copo|Ponha o xarope e o suco do limão no copo com gelo.;Complete com o gás e mexa.|
Café gelado de baunilha|high|#6a4228,#ecdcc4|cafe=60 ml,leite=150 ml,x_baunilha|x_caramelo=20 ml,gelo=1 copo|Misture o xarope com o café.;Encha o copo de gelo e ponha o leite.;Despeje o café por cima, devagar.|
Gin com limão e tomilho|rocks|#f0e8a8,#fbf8e0|gin=50 ml,siciliano|limao=25 ml de suco,mel=2 colher de chá,gas=60 ml,tomilho=1 ramo*,gelo=1 copo|Dissolva o mel no suco do limão, no copo.;Junte gelo e o gin e mexa.;Complete com água com gás.|
Gin tônica com especiarias|wine|#e4ecec,#fafcfc|gin=50 ml,tonica=150 ml,zimbro=5 un,cardamomo=2 un,laranja=1 fatia*,gelo=1 copo|Amasse de leve o zimbro e o cardamomo e ponha na taça.;Encha de gelo e junte o gin.;Complete com a tônica e mexa uma vez.|
Chá gelado de capim-limão|high|#d8dc88,#f4f6d4|capim=5 folha,agua=250 ml,mel|acucar=2 colher de chá,limao=1 fatia*,gelo=1 copo|Ferva a água com o capim-limão por 5 minutos em fogo baixo.;Adoce e deixe esfriar.;Coe e sirva no copo com gelo.|
Hibisco gelado com canela|high|#b01a4a,#e87898|hibflor=1 colher de sopa,agua=250 ml,canela=1 pitada,acucar=2 colher de chá,gelo=1 copo|Ferva a água com a canela e desligue o fogo.;Junte o hibisco seco e o açúcar e tampe por 5 minutos.;Coe, deixe esfriar e sirva no copo com gelo.|
Angel face|coupe|#e8b060,#f8e0b0|gin=30 ml,damasco_l=30 ml,calvados|conhaque=30 ml,gelo=1 copo|Bata gin, licor de damasco e calvados ou conhaque com gelo na coqueteleira.;Coe para a taça gelada.|É o Angel face. Calvados é um destilado de maçã.
Brandy crusta|coupe|#d89038,#f4d090|conhaque=50 ml,maras=7 ml,laranjal=7 ml,siciliano|limao=15 ml de suco,acucar=1 colher de chá,bitter=2 gota,gelo=1 copo|Passe limão na borda da taça e encoste no açúcar.;Bata conhaque, maraschino, licor de laranja, suco do limão e Angostura com gelo na coqueteleira.;Coe para a taça.|
Casino|coupe|#f0ecd0,#fbfaee|gin=40 ml,maras=10 ml,siciliano|limao=10 ml de suco,bitter=2 gota,cereja_c=1 un*,gelo=1 copo|Bata gin, maraschino, suco do limão e Angostura com gelo na coqueteleira.;Coe para a taça gelada.|
Hanky panky|coupe|#6a2018,#b05a38|gin=45 ml,rosso=45 ml,fernet=7 ml,laranja=1 fatia*,gelo=1 copo|Mexa gin, vermute e fernet com bastante gelo por 20 segundos.;Coe para a taça gelada.|
Last word|coupe|#c8d880,#eef4cc|gin=22 ml,chartreuse=22 ml,maras=22 ml,limao=22 ml de suco,gelo=1 copo|Bata gin, Chartreuse, maraschino e suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|É o Last word: quatro partes iguais.
Martinez|coupe|#8a3020,#c87048|gin=45 ml,rosso=45 ml,maras=5 ml,bitter=2 gota,laranja=1 fatia*,gelo=1 copo|Mexa gin, vermute, maraschino e Angostura com gelo por 20 segundos.;Coe para a taça gelada.|
Mary Pickford|coupe|#e87058,#f8c8b0|rum=45 ml,s_abacaxi|abacaxi=45 ml,maras=7 ml,grenadine=1 colher de chá,gelo=1 copo|Bata rum, suco de abacaxi, maraschino e groselha com gelo na coqueteleira.;Coe para a taça gelada.|
Monkey gland|coupe|#f08040,#fcc890|gin=45 ml,s_laranja|laranja=45 ml,absinto=2 ml,grenadine=1 colher de chá,gelo=1 copo|Bata gin, suco de laranja, absinto e groselha com gelo na coqueteleira.;Coe para a taça gelada.|
Paradise|coupe|#f4a048,#fcd8a0|gin=30 ml,damasco_l=20 ml,s_laranja|laranja=15 ml,gelo=1 copo|Bata gin, licor de damasco e suco de laranja com gelo na coqueteleira.;Coe para a taça gelada.|
Ramos gin fizz|high|#f4f0e4,#ffffff|gin=45 ml,limao=15 ml de suco,siciliano=15 ml de suco,acucar=1 colher de sopa,creme=50 ml,ovo=20 ml?,gas=60 ml,gelo=1 copo|Bata gin, os dois limões, açúcar, creme e a clara com gelo na coqueteleira por 1 minuto.;Coe para um copo alto sem gelo.;Complete com água com gás, devagar, para a espuma subir.|
Remember the Maine|coupe|#7a2418,#b85a38|whisky=60 ml,rosso=22 ml,cereja_l=10 ml,absinto=2 ml,gelo=1 copo|Mexa whisky, vermute, licor de cereja e absinto com bastante gelo por 20 segundos.;Coe para a taça gelada.|
Tuxedo|mart|#eeeed8,#fafaf0|gin=30 ml,seco=30 ml,maras=3 ml,absinto=1 ml,bitter=3 gota,siciliano|limao=1 fatia*,gelo=1 copo|Mexa gin, vermute, maraschino, absinto e Angostura com gelo por 30 segundos.;Coe para a taça gelada.|
Cardinale|coupe|#c83830,#f09080|gin=40 ml,seco=20 ml,campari=10 ml,siciliano|limao=1 fatia*,gelo=1 copo|Mexa gin, vermute e Campari com gelo por 20 segundos.;Coe para a taça gelada.|
French connection|rocks|#a4501a,#d88a40|conhaque=35 ml,amaretto=35 ml,gelo=4 cubo|Ponha o conhaque e o amaretto no copo com gelo.;Mexa por 15 segundos.|
Horse's neck|high|#d89a48,#f4dca8|conhaque|whisky=40 ml,gingerale=120 ml,bitter=2 gota?,siciliano|limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o conhaque.;Complete com ginger ale e pingue a Angostura.|É o Horse's neck.
Kir|wine|#b04868,#e8b0b8|branco=90 ml,cassis=10 ml|Ponha o licor no fundo da taça.;Complete com o vinho branco gelado.|
Sea breeze|high|#e04a58,#f8a8a0|vodka=40 ml,s_cranberry=120 ml,s_toranja|toranja=30 ml,gelo=1 copo|Encha o copo de gelo e junte a vodka e o suco de cranberry.;Despeje o suco de toranja por cima.|É o Sea breeze.
Zombie|copao|#c85028,#f4b060|rum|rumouro=30 ml,rumescuro=30 ml,s_abacaxi|abacaxi=60 ml,s_maracuja|maracuja=20 ml,limao=20 ml de suco,grenadine=1 colher de chá,hortela=3 folha*,gelo=1.5 copo|Bata os dois tipos de rum, o suco de abacaxi, o de maracujá, o limão e a groselha com gelo na coqueteleira.;Coe para o copão cheio de gelo.|A versão de bar leva bem mais rum. Aqui ficou em 60 ml.
Chartreuse swizzle|high|#b8d068,#e8f0b8|chartreuse=45 ml,s_abacaxi|abacaxi=30 ml,limao=20 ml de suco,x_orgeat=10 ml,hortela=3 folha*,gelo=1.5 copo|Ponha Chartreuse, suco de abacaxi, limão e o xarope no copo alto.;Encha de gelo picado e mexa até o copo suar.|
Daiquiri de maracujá com mel|coupe|#f0a838,#fce0a0|rumouro|rum=45 ml,s_maracuja|maracuja=15 ml,limao=15 ml de suco,mel=2 colher de chá,gelo=1 copo|Dissolva o mel no suco do limão e no maracujá.;Bata com o rum e gelo na coqueteleira.;Coe para a taça gelada.|
Missionary's downfall|coupe|#a8d078,#e4f0c8|rum=40 ml,pessegol=15 ml,limao=15 ml de suco,mel=1 colher de sopa,hortela=8 folha,abacaxi=2 fatia,gelo=1 copo|Bata rum, licor de pêssego, limão, mel, hortelã, abacaxi e gelo no liquidificador.;Sirva na taça.|
Naked and famous|coupe|#f0a048,#fce0b0|mezcal|tequila=22 ml,chartreuse=22 ml,aperol=22 ml,limao=22 ml de suco,gelo=1 copo|Bata mezcal, Chartreuse, Aperol e suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|
Old Cuban|coupe|#d8c878,#f8f0cc|rumouro|rum=45 ml,limao=22 ml de suco,hortela=6 folha,acucar=2 colher de chá,bitter=2 gota?,espumante=60 ml,gelo=1 copo|Bata rum, limão, hortelã, açúcar e Angostura com gelo na coqueteleira.;Coe para a taça.;Complete com o espumante.|É um mojito com espumante.
Paper plane|coupe|#e07038,#f8c090|whisky=30 ml,aperol=30 ml,amaro|cynar=30 ml,siciliano|limao=30 ml de suco,gelo=1 copo|Bata whisky, Aperol, amaro ou Cynar e suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|É o Paper plane.
Pisco punch|wine|#f4d070,#fcf0c4|pisco=50 ml,s_abacaxi|abacaxi=30 ml,siciliano|limao=20 ml de suco,acucar=2 colher de chá,branco=30 ml,gelo=1 copo|Bata pisco, suco de abacaxi, limão, açúcar e vinho branco com gelo na coqueteleira.;Coe para a taça com gelo novo.|
Martini de maracujá|coupe|#f0a030,#fcdc98|vodka=50 ml,maracuja|s_maracuja=1 un,x_baunilha=10 ml,limao=10 ml de suco,espumante=50 ml?,gelo=1 copo|Bata a vodka, a polpa do maracujá, o xarope e o limão com gelo na coqueteleira.;Coe para a taça.;Sirva o espumante em um copinho ao lado.|
Russian spring punch|high|#c04068,#f4c0c8|vodka=25 ml,cassis|amora_l=15 ml,siciliano|limao=25 ml de suco,acucar=2 colher de chá,espumante=60 ml,gelo=1 copo|Bata vodka, licor, limão e açúcar com gelo na coqueteleira.;Coe para o copo com gelo novo.;Complete com o espumante.|É o Russian spring punch.
Spicy fifty|coupe|#f0f0c8,#fbfbec|vodka=50 ml,flor_s=15 ml,limao=15 ml de suco,mel=2 colher de chá,pimentad=2 fatia,gelo=1 copo|Amasse de leve a pimenta com o mel e o limão na coqueteleira.;Junte vodka, licor e gelo e bata.;Coe para a taça gelada.|É o Spicy fifty. Tire as sementes da pimenta para arder menos.
Suffering bastard|high|#d8a048,#f4e0b0|gin=30 ml,conhaque=30 ml,limao=15 ml de suco,bitter=2 gota?,gingerale|gingerbeer=100 ml,hortela=3 folha*,gelo=1 copo|Encha o copo de gelo.;Junte gin, conhaque, limão e Angostura e mexa.;Complete com ginger ale.|
Tipperary|coupe|#8a3a18,#c08048|whisky=50 ml,rosso=25 ml,chartreuse=15 ml,bitter=2 gota,gelo=1 copo|Mexa whisky, vermute, Chartreuse e Angostura com gelo por 20 segundos.;Coe para a taça gelada.|
Trinidad sour|coupe|#8a2c14,#d08050|bitter=45 ml,x_orgeat=30 ml,siciliano|limao=22 ml de suco,whisky=15 ml,gelo=1 copo|Bata a Angostura, o xarope, o suco do limão e o whisky com gelo na coqueteleira.;Coe para a taça gelada.|Aqui a Angostura é a base mesmo, não só umas gotas.
Singapore sling|high|#e85848,#f8c088|gin=30 ml,cereja_l=15 ml,laranjal=7 ml,benedictine=7 ml?,s_abacaxi|abacaxi=120 ml,limao=15 ml de suco,grenadine=10 ml,bitter=1 gota?,cereja_c=1 un*,gelo=1 copo|Bata gin, licor de cereja, licor de laranja, Bénédictine, suco de abacaxi, limão, groselha e Angostura com gelo na coqueteleira.;Coe para o copo alto com gelo.|
Vodka martini|mart|#e8ece0,#f8faf4|vodka=60 ml,seco=10 ml,azeitona=1 un*,gelo=1 copo|Mexa vodka e vermute com bastante gelo por 30 segundos.;Coe para a taça gelada.;Ponha a azeitona.|
Obituary|mart|#e0ecc8,#f4f8e8|gin=60 ml,seco=10 ml,absinto=5 ml,gelo=1 copo|Mexa gin, vermute e absinto com gelo por 30 segundos.;Coe para a taça gelada.|
Rob Roy|coupe|#7a2818,#b86038|whisky=50 ml,rosso=25 ml,bitter=2 gota,cereja_c=1 un*,gelo=1 copo|Mexa whisky, vermute e Angostura com gelo por 30 segundos.;Coe para a taça gelada.|É o Manhattan feito com whisky escocês.
Cavalheiro negro|rocks|#4a2010,#8a4a28|whisky=50 ml,cynar=30 ml,fernet=5 ml,laranja=1 fatia*,gelo=1 copo|Mexa whisky, Cynar e fernet com gelo por 20 segundos.;Coe para um copo baixo, sem gelo.|
Boulevardier de café|rocks|#4a1810,#a04028|whisky=40 ml,campari=20 ml,rosso=20 ml,cafe=10 ml,laranja=1 fatia*,gelo=4 cubo|Ponha whisky, Campari, vermute e o café frio no copo com gelo.;Mexa por 20 segundos.|
Whisky com maracujá e laranja|wine|#f0a030,#fcd890|whisky=60 ml,maracuja|s_maracuja=1 un,laranjal=30 ml,limao=20 ml de suco,canela=1 pitada*,gelo=1 copo|Bata whisky, a polpa do maracujá, o licor de laranja e o limão com gelo na coqueteleira.;Coe para a taça com gelo novo.|
Whisky com caju|rocks|#e8a850,#f8dcb0|whisky=50 ml,caju|s_caju=0.5 un,bianco=20 ml,limao=15 ml de suco,mel=1 colher de sopa,gelo=1 copo|Amasse o caju com o mel e o limão na coqueteleira.;Junte whisky, vermute e gelo e bata.;Coe para um copo baixo com gelo.|
Mark Twain|rocks|#e0b050,#f8e8b8|whisky=60 ml,siciliano|limao=22 ml de suco,acucar=2 colher de chá,bitter=2 gota,gelo=1 copo|Bata whisky, suco do limão, açúcar e Angostura com gelo na coqueteleira.;Coe para um copo com gelo.|
Kentucky mule|cobre|#d8a850,#f4e4bc|whisky=50 ml,limao=30 ml de suco,gingerbeer|gingerale=120 ml,hortela=3 folha*,gelo=1 copo|Encha a caneca de gelo.;Junte o whisky e o suco do limão.;Complete com ginger beer ou ginger ale.|
Raspadinha de morango com whisky|coupe|#e84858,#f8b8b8|whisky=50 ml,morango=5 un,acucar=1 colher de sopa,gelo=2 copo|Bata whisky, morangos, açúcar e gelo no liquidificador até virar raspadinha.;Sirva na taça.|
Whisky com chá verde|high|#c8b858,#f0ecc0|whisky=50 ml,cha_v=150 ml,mel=1 colher de chá?,gelo=1 copo|Adoce o chá com o mel e deixe gelar.;Encha o copo de gelo, junte o whisky e complete com o chá.|
Whisky com mate|high|#a86a28,#e4c080|whisky=50 ml,mate=150 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte o whisky e o suco do limão.;Complete com o mate gelado.|
Whisky com abacaxi|high|#f0b838,#fae4a0|whisky=50 ml,s_abacaxi|abacaxi=100 ml,limao=0.5 un,gelo=1 copo|Bata whisky, suco de abacaxi e limão com gelo na coqueteleira.;Coe para o copo alto com gelo.|
Whisky sour com gengibre|rocks|#e0a840,#f8e4b0|whisky=50 ml,siciliano|limao=25 ml de suco,gengibre=3 fatia,acucar=2 colher de chá,gelo=1 copo|Amasse o gengibre com o açúcar na coqueteleira.;Junte whisky, suco do limão e gelo e bata.;Coe para um copo com gelo.|
Whisky com maçã e canela|high|#d8a040,#f4dca0|whiskymel|whisky=50 ml,s_maca=130 ml,canela=1 pitada*,gelo=1 copo|Encha o copo de gelo e junte o whisky.;Complete com o suco de maçã e mexa.|
Whisky com mel e chá gelado|high|#b86a28,#e8b878|whiskymel=50 ml,cha=150 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte o whisky e o suco do limão.;Complete com o chá gelado.|
Tequila com gengibre e mel|rocks|#e8c060,#f8ecc0|tequila=50 ml,mel=1 colher de sopa,limao=25 ml de suco,gengibre=3 fatia,hortela=3 folha*,gelo=1 copo|Amasse o gengibre com o mel na coqueteleira.;Junte tequila, suco do limão e gelo e bata.;Coe para um copo com gelo.|
Tequila com Aperol|rocks|#f07838,#fcc8a0|tequila=60 ml,aperol=20 ml,limao=20 ml de suco,acucar=2 colher de chá,gelo=1 copo|Bata tequila, Aperol, suco do limão e açúcar com gelo na coqueteleira.;Coe para um copo com gelo.|
Tequila com pepino e pimenta|rocks|#b8d088,#eaf2d4|tequila=50 ml,mel=1 colher de sopa,limao=30 ml de suco,pepino=3 fatia,hortela=5 folha,pimentad=2 fatia?,gelo=1 copo|Amasse pepino, hortelã e pimenta com o mel na coqueteleira.;Junte tequila, suco do limão e gelo e bata.;Coe para um copo com gelo.|
Margarita de dois limões|rocks|#dce080,#f4f4cc|tequila=60 ml,limao=0.5 un,siciliano=0.5 un,acucar=2 colher de chá,sal=1 pitada*,gelo=1 copo|Amasse os dois limões com o açúcar na coqueteleira.;Junte a tequila e gelo e bata.;Coe para um copo com gelo.|
Tequila com sabugueiro|coupe|#eeeec0,#fbfbea|tequila=50 ml,flor_s=20 ml,seco=10 ml,pepino=2 fatia*,gelo=1 copo|Mexa tequila, licor e vermute com gelo por 20 segundos.;Coe para a taça gelada.|
Mezcalito|rocks|#7a2418,#c05838|tequila|mezcal=45 ml,whisky=15 ml,campari=20 ml,cafe_l=15 ml,amaretto=7 ml,gelo=4 cubo|Ponha tequila, whisky, Campari, licor de café e amaretto no copo com gelo.;Mexa por 20 segundos.|
Tequila old fashioned|rocks|#d89838,#f4d490|tequila|mezcal=60 ml,mel=1 colher de chá,bitter=3 gota,laranja=1 fatia*,gelo=2 cubo|Misture o mel com a Angostura no copo.;Junte o gelo e a tequila e mexa por 20 segundos.|
Mexican mule|cobre|#dce0a0,#f8f8e0|tequila=50 ml,limao=0.5 un,gingerbeer|gingerale=120 ml,gelo=1 copo|Encha a caneca de gelo.;Junte a tequila e o suco do limão.;Complete com ginger beer ou ginger ale.|
Tequila com chá verde|high|#c0c868,#ecf0c4|tequila=50 ml,cha_v=130 ml,limao=0.5 un,gengibre=1 fatia?,mel=1 colher de chá,gelo=1 copo|Adoce o chá com o mel, junte o gengibre e deixe gelar.;Encha o copo de gelo e junte a tequila e o suco do limão.;Complete com o chá.|
Tequila tropical|high|#f8a838,#fcdca0|tequila=25 ml,rum=25 ml,s_abacaxi|abacaxi=60 ml,s_laranja|laranja=60 ml,limao=1 fatia*,gelo=1 copo|Bata tequila, rum, suco de abacaxi e suco de laranja com gelo na coqueteleira.;Coe para o copo com gelo.|
Tequila com melancia|rocks|#ec5060,#f8b8b8|tequila=50 ml,melancia=2 fatia,limao=20 ml de suco,acucar=2 colher de chá,gelo=1 copo|Amasse a melancia com o açúcar na coqueteleira.;Junte tequila, suco do limão e gelo e bata.;Coe para um copo com gelo.|
Margarita de laranja|rocks|#ffa030,#ffd898|tequila=50 ml,s_laranja|laranja=60 ml,x_gengibre=15 ml,limao=15 ml de suco,sal=1 pitada*,gelo=1 copo|Bata tequila, suco de laranja, xarope de gengibre e limão com gelo na coqueteleira.;Coe para um copo com gelo.|
Cerveja com tequila|mug|#f0c040,#fcecb0|cerveja=300 ml,tequila=40 ml,limao=0.5 un|Sirva a cerveja gelada na caneca.;Junte a tequila e o suco do limão.|
Blue Hawaiian|high|#2080e0,#a8d8f4|rum|coco_l=40 ml,blue=20 ml,s_abacaxi|abacaxi=80 ml,leitecoco=20 ml?,gelo=1 copo|Bata rum, curaçau, suco de abacaxi e leite de coco com gelo na coqueteleira.;Coe para o copo alto com gelo.|
Mojito de cerveja|high|#d8d080,#f8f4d0|rum=40 ml,cerveja=150 ml,hortela=8 folha,limao=0.5 un,acucar=2 colher de chá,gelo=1 copo|Aperte a hortelã com o açúcar e o suco do limão no copo.;Encha de gelo e junte o rum.;Complete com a cerveja gelada.|
Rum com guaraná e limão|high|#b86a28,#e8b870|rum|rumouro=50 ml,guarana=150 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte o rum e o suco do limão.;Complete com o guaraná.|
Rum com abacaxi|high|#f4c840,#fcecb0|rum|rumouro=50 ml,s_abacaxi|abacaxi=130 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o rum.;Complete com o suco de abacaxi e mexa.|
Drink Bahia|high|#f8e8a8,#fffae4|rum=50 ml,s_abacaxi|abacaxi=100 ml,leitecoco=40 ml,acucar=1 colher de chá?,gelo=1 copo|Bata rum, suco de abacaxi, leite de coco e açúcar com gelo na coqueteleira.;Coe para o copo com gelo.|
Rum quente com mel|mug|#d89838,#f4d898|rum|rumouro=50 ml,mel=1 colher de sopa,limao=0.5 un,agua=100 ml|Esquente a água sem deixar ferver.;Dissolva o mel e junte o suco do limão.;Desligue o fogo e misture o rum na caneca.|
Rum de coco com chá gelado|high|#d8a048,#f4dca8|coco_l=50 ml,cha=100 ml,s_abacaxi|abacaxi=50 ml,hortela=3 folha*,gelo=1 copo|Encha o copo de gelo e junte o rum de coco.;Complete com o chá gelado e o suco de abacaxi.|
Rum de coco com maracujá|high|#f4b038,#fce4a4|coco_l=50 ml,s_maracuja|maracuja=60 ml,gas|soda=80 ml,gelo=1 copo|Encha o copo de gelo.;Junte o rum de coco e o maracujá e mexa.;Complete com o gás.|
Gin tônica com Aperol|wine|#ff8a48,#ffdcc0|gin=40 ml,aperol=20 ml,tonica=150 ml,laranja=1 fatia*,prosa=1 pitada*,gelo=1 copo|Encha a taça de gelo e junte gin e Aperol.;Complete com a tônica gelada e mexa uma vez.|
Gin com frutas vermelhas e anis|wine|#d03858,#f8c0c8|gin=50 ml,x_fv|framboesa|amora=15 ml,tonica=150 ml,anis=1 un*,gelo=1 copo|Encha a taça de gelo e junte gin e as frutas vermelhas.;Complete com a tônica.|
Gin tônica com groselha|wine|#e84060,#fcc8d0|gin=50 ml,grenadine=15 ml,tonica=150 ml,limao=1 fatia*,gelo=1 copo|Encha a taça de gelo, junte o gin e complete com a tônica.;Despeje a groselha devagar, para ela descer.|
Gin tônica com baunilha|wine|#f0e4c0,#fbf8ec|gin=50 ml,x_baunilha=15 ml,tonica=150 ml,siciliano|limao=1 fatia*,gelo=1 copo|Encha a taça de gelo e junte gin e xarope.;Complete com a tônica e mexa uma vez.|
Gin tônica com mel e canela|wine|#e8c070,#f8ecc8|gin=50 ml,mel=2 colher de chá,tonica=150 ml,canela=1 pitada*,alecrim=1 ramo*,gelo=1 copo|Misture o mel com o gin na taça.;Encha de gelo e complete com a tônica.|
Gin com geleia de morango|rocks|#e04058,#f8b8c0|gin=50 ml,geleia=1 colher de sopa,siciliano|limao=20 ml de suco,gas=60 ml,gelo=1 copo|Bata gin, geleia e suco do limão com gelo na coqueteleira.;Coe para um copo com gelo.;Complete com água com gás.|
Gin tônica com maracujá e gengibre|wine|#f4b040,#fce8b4|gin=50 ml,maracuja|s_maracuja=0.5 un,gengibre=2 fatia,tonica=150 ml,gelo=1 copo|Ponha a polpa do maracujá e o gengibre na taça.;Encha de gelo e junte o gin.;Complete com a tônica.|
Batida de gin com coco|high|#f4f2ea,#ffffff|gin=40 ml,leitecoco=60 ml,condensado=30 ml,canela=1 pitada*,gelo=1 copo|Bata o gin, o leite de coco, o leite condensado e o gelo no liquidificador.;Sirva na hora.|
Gin com maracujá e coco|wine|#f8d070,#fdf2cc|gin=50 ml,maracuja|s_maracuja=0.5 un,leitecoco=30 ml,siciliano|limao=15 ml de suco,acucar=2 colher de chá,alecrim=1 ramo*,gelo=1 copo|Bata gin, polpa do maracujá, leite de coco, limão e açúcar com gelo na coqueteleira.;Coe para a taça com gelo.|
Sangria branca com gin|wine|#e8e090,#f8f6d0|branco=120 ml,gin=30 ml,soda|gas=60 ml,maca|macav=0.25 un,laranja=1 fatia,gelo=0.5 copo|Pique as frutas e ponha na taça.;Junte o vinho branco, o gin e gelo.;Complete com o refrigerante de limão.|
Limoncello collins|high|#f4e870,#fcf8c8|gin=40 ml,limoncello=20 ml,siciliano|limao=20 ml de suco,gas=80 ml,gelo=1 copo|Encha o copo de gelo.;Junte gin, limoncello e suco do limão e mexa.;Complete com água com gás.|
Martini de pepino|mart|#d0e4b8,#f0f6e8|gin=60 ml,seco=10 ml,pepino=4 fatia,gelo=1 copo|Amasse o pepino na coqueteleira.;Junte gin, vermute e gelo e bata.;Coe para a taça gelada.|
Ice com gin e laranja|high|#ffb040,#ffe0a8|ice=200 ml,gin=20 ml,s_laranja|laranja=60 ml,gelo=1 copo|Encha o copo de gelo e junte o gin e o suco de laranja.;Complete com a bebida ice.|
Ice azul|high|#3088e0,#b0dcf6|ice=200 ml,blue=15 ml,gin|vodka=20 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o gin e o curaçau.;Complete com a bebida ice.|
Ice com vodka e morango|high|#e84a60,#f8c0c4|ice=200 ml,vodka=20 ml,morango=4 un,canela=1 pitada*,gelo=1 copo|Amasse os morangos no copo.;Encha de gelo e junte a vodka.;Complete com a bebida ice.|
Negroni de hibisco|rocks|#a01838,#d85058|gin=30 ml,campari=30 ml,rosso=20 ml,hibisco=30 ml,amora=2 un*,gelo=4 cubo|Ponha gin, Campari, vermute e o chá de hibisco frio no copo com gelo.;Mexa por 20 segundos.|
Gin com cappuccino|rocks|#7a5238,#dcc4a8|gin=40 ml,cafe=60 ml,leite=60 ml,chocolate=1 colher de chá,acucar=1 colher de chá,gelo=1 copo|Dissolva o chocolate e o açúcar no café quente e deixe esfriar.;Bata com o gin, o leite e gelo na coqueteleira.;Coe para um copo com gelo.|
Gin com chá verde|high|#c8d078,#f0f4cc|gin=50 ml,cha_v=130 ml,limao=0.5 un,mel=1 colher de chá,gelo=1 copo|Adoce o chá com o mel e deixe gelar.;Encha o copo de gelo e junte o gin e o suco do limão.;Complete com o chá.|
Gin com água de coco|wine|#eef4e4,#fcfef8|gin=50 ml,aguacoco=150 ml,limao=0.5 un,gelo=1 copo|Encha a taça de gelo e junte o gin e o suco do limão.;Complete com a água de coco.|
Gin com limonada|high|#e8f0b0,#f8fae0|gin=50 ml,soda=150 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte o gin e o suco do limão.;Complete com o refrigerante de limão.|
Caipiroska de morango com manjericão|rocks|#e83850,#f49aa4|vodka=60 ml,morango=5 un,manjericao=4 folha,acucar=2 colher de chá,gelo=1 copo|Amasse os morangos com o açúcar no copo.;Junte o manjericão e aperte de leve.;Complete com gelo e a vodka e mexa.|
Caipiroska cremosa de morango|rocks|#f07888,#fbd0d4|vodka=60 ml,morango=5 un,condensado=30 ml,gelo=1 copo|Amasse os morangos no copo.;Junte o leite condensado e a vodka e mexa.;Complete com gelo.|
Caipiroska de leite fermentado|rocks|#f0dcb8,#fdf6e8|vodka=50 ml,yakult=80 ml,limao=0.5 un,gelo=1 copo|Esprema o limão no copo.;Encha de gelo, junte a vodka e o leite fermentado e mexa.|
Caipiroska de uva com manjericão|rocks|#6a2a80,#c090cc|vodka=60 ml,uva=8 un,manjericao=4 folha,acucar=2 colher de chá,gelo=1 copo|Amasse as uvas com o açúcar no copo.;Junte o manjericão, o gelo e a vodka e mexa.|
Caipirinha de siciliano, gengibre e mel|rocks|#f0dc70,#faf4c8|cachaca|vodka=60 ml,siciliano=1 un,gengibre=2 fatia,mel=1 colher de sopa,gelo=1 copo|Corte o limão em pedaços e tire o miolo branco.;Amasse com o gengibre e o mel no copo.;Complete com gelo e a bebida e mexa.|
Caipiroska de morango com gengibre|rocks|#e84058,#f8a8ac|vodka=60 ml,morango=5 un,gengibre=2 fatia,acucar=2 colher de chá,gelo=1 copo|Amasse os morangos, o gengibre e o açúcar no copo.;Complete com gelo e a vodka e mexa.|
Caipiroska de pitaya com abacaxi|rocks|#e04890,#f8c0d8|vodka=60 ml,pitaya=0.5 un,abacaxi=2 fatia,acucar=2 colher de chá,gelo=1 copo|Pique a pitaya e o abacaxi.;Amasse as frutas com o açúcar no copo.;Complete com gelo e a vodka e mexa.|
Caipiroska de caju com morango|rocks|#f06848,#fcc8b0|vodka|cachaca=60 ml,caju=1 un,morango=3 un,acucar=2 colher de chá,gelo=1 copo|Amasse o caju e os morangos com o açúcar no copo.;Complete com gelo e a bebida e mexa.|
Caipirinha de limão com maracujá|rocks|#e8c848,#f8ecb4|cachaca|vodka=60 ml,limao=0.5 un,maracuja=0.5 un,acucar=2 colher de chá,gelo=1 copo|Amasse o limão com o açúcar no copo.;Junte a polpa do maracujá.;Complete com gelo e a bebida e mexa.|
Caipirinha de frutas vermelhas|rocks|#b82850,#e88ca0|cachaca|vodka=60 ml,morango=3 un,framboesa|amora|mirtilo=5 un,acucar=2 colher de chá,gelo=1 copo|Amasse as frutas com o açúcar no copo.;Complete com gelo e a bebida e mexa.|
Caipirinha de vinho|rocks|#7a1838,#c05870|tinto=100 ml,limao=1 un,acucar=1 colher de sopa,gelo=1 copo|Corte o limão em pedaços e amasse com o açúcar no copo.;Encha de gelo, junte o vinho e mexa.|
Caipirinha de banana com canela|rocks|#f0d480,#fcf2d0|cachaca=60 ml,banana=1 un,limao=0.5 un,acucar=2 colher de chá,canela=1 pitada,gelo=1 copo|Amasse a banana com o açúcar, a canela e o suco do limão no copo.;Complete com gelo e a cachaça e mexa.|
Caipirinha com leite condensado|rocks|#ecf0cc,#fafbf0|cachaca|vodka=60 ml,limao=1 un,condensado=30 ml,gelo=1 copo|Esprema o limão no copo e misture com o leite condensado.;Complete com gelo e a bebida e mexa.|
Caipirinha de abacaxi com hortelã|rocks|#f0d048,#faeca0|cachaca|vodka=60 ml,abacaxi=3 fatia,hortela=6 folha,acucar=2 colher de chá,gelo=1 copo|Amasse o abacaxi com o açúcar no copo.;Junte a hortelã apertada entre as mãos.;Complete com gelo e a bebida e mexa.|
Caipirinha de café|rocks|#4a2814,#a87850|vodka|cachaca=50 ml,cafe=40 ml,limao=0.5 un,acucar=1 colher de sopa,gelo=1 copo|Amasse o limão com o açúcar no copo.;Junte o café frio, o gelo e a bebida e mexa.|
Caipirinha de cerveja|rocks|#f0d060,#faf0b8|cerveja=150 ml,cachaca|vodka=30 ml,limao=1 un,acucar=1 colher de sopa,gelo=1 copo|Corte o limão em pedaços e amasse com o açúcar no copo.;Encha de gelo e junte a cachaça.;Complete com a cerveja gelada.|
Caipirinha sem álcool|rocks|#d8e498,#f0f6d4|limao=1 un,acucar=2 colher de chá,soda|gas=120 ml,gelo=1 copo|Corte o limão em pedaços e tire o miolo branco.;Amasse com o açúcar no copo.;Encha de gelo e complete com o gás.|
Caipirinha de Jurupinga|rocks|#e8c878,#f8ecc8|jurupinga=100 ml,limao=1 un,gelo=1 copo|Corte o limão em pedaços e amasse de leve no copo.;Encha de gelo, junte a Jurupinga e mexa.|Já é doce, então não precisa de açúcar.
Jurupinga com morango|rocks|#e86058,#f8c0b0|jurupinga=100 ml,morango=5 un,gelo=1 copo|Amasse os morangos no copo.;Encha de gelo, junte a Jurupinga e mexa.|
Jurupinga espanhola|high|#f0d888,#fcf4d4|jurupinga=100 ml,abacaxi=3 fatia,condensado=40 ml,gelo=1 copo|Bata a Jurupinga, o abacaxi, o leite condensado e o gelo no liquidificador.;Sirva bem gelada.|
Batida de Jurupinga com maracujá|high|#f4c050,#fce8b0|jurupinga=100 ml,maracuja|s_maracuja=1 un,condensado=30 ml,gelo=1 copo|Bata a Jurupinga, a polpa do maracujá, o leite condensado e o gelo no liquidificador.;Coe se quiser e sirva.|
Batida de uva|high|#6a2a80,#b888c8|vodka|cachaca=50 ml,s_uva=120 ml,condensado=40 ml,gelo=1 copo|Bata a bebida, o suco de uva, o leite condensado e o gelo no liquidificador.;Sirva na hora.|
Batida de limão|rocks|#e4ecb8,#f8faec|cachaca|vodka=50 ml,limao=40 ml de suco,condensado=50 ml,gelo=1 copo|Bata a bebida, o suco do limão, o leite condensado e o gelo no liquidificador.;Sirva bem gelada.|
Batida de acerola|high|#e04a3a,#f8b8a8|vodka|cachaca=50 ml,acerola=8 un,condensado=40 ml,gelo=1 copo|Bata as acerolas sem caroço com o leite condensado no liquidificador e coe.;Volte com a bebida e o gelo, bata e sirva.|
Batida de melancia|high|#f05868,#fbc0c4|vodka|cachaca=50 ml,melancia=2 fatia,condensado=30 ml,gelo=1 copo|Bata a melancia sem sementes, a bebida, o leite condensado e o gelo no liquidificador.;Sirva na hora.|
Batida de pitanga|high|#e04028,#f8b4a0|cachaca|vodka=50 ml,pitanga=15 un,condensado=40 ml,limao=10 ml de suco,gelo=1 copo|Tire os caroços da pitanga.;Bata a pitanga, a bebida, o leite condensado, o limão e o gelo no liquidificador.;Sirva na hora.|
Batida de amendoim|high|#c89858,#f0dcb8|cachaca|vodka=50 ml,amendoim=2 colher de sopa,condensado=40 ml,leite=60 ml,canela=1 pitada*,gelo=0.5 copo|Bata o amendoim com o leite no liquidificador.;Junte a bebida, o leite condensado e o gelo, bata e sirva.|
Batida de kiwi|high|#8ab840,#d4e8a8|vodka|cachaca=50 ml,kiwi=2 un,condensado=40 ml,gelo=1 copo|Descasque o kiwi.;Bata o kiwi, a bebida, o leite condensado e o gelo no liquidificador, só até misturar.;Sirva na hora.|
Batida de abacaxi com cereja|high|#f08868,#fcd8c0|vodka=50 ml,abacaxi=3 fatia,cereja_c=4 un,condensado=30 ml,gelo=1 copo|Bata o abacaxi, as cerejas, a vodka, o leite condensado e o gelo no liquidificador.;Sirva na hora.|
Batida de bombom|rocks|#6a3a24,#d0a890|vodka|cachaca=40 ml,bombom=2 un,condensado=20 ml,leite=80 ml,gelo=0.5 copo|Bata os bombons, a bebida, o leite condensado, o leite e o gelo no liquidificador.;Sirva bem gelada.|
Vinho com bombom|wine|#6a1830,#c08890|tinto=150 ml,bombom=2 un,condensado=20 ml?,chantilly=2 colher de sopa*,gelo=0.5 copo|Bata o vinho, os bombons, o leite condensado e o gelo no liquidificador.;Sirva na taça.|
Batida de vinho com chocolate|wine|#5a1828,#a87078|tinto=150 ml,chocolate=2 colher de sopa,condensado=40 ml,gelo=0.5 copo|Bata o vinho, o chocolate, o leite condensado e o gelo no liquidificador.;Sirva na taça.|
Batida de vinho com maracujá|wine|#b04838,#f0b080|tinto|branco=150 ml,maracuja|s_maracuja=1 un,condensado=40 ml,gelo=1 copo|Bata o vinho, a polpa do maracujá, o leite condensado e o gelo no liquidificador.;Coe se quiser e sirva.|
Batida de vinho branco com pêssego|wine|#f8b880,#fde4cc|branco=150 ml,pessego|s_pessego=1 un,condensado=40 ml,gelo=1 copo|Bata o vinho branco, o pêssego sem caroço, o leite condensado e o gelo no liquidificador.;Sirva na taça.|
Xixi de anjo|high|#ffc058,#ffecc0|cachaca|vodka=50 ml,s_laranja|laranja=120 ml,condensado=40 ml,gelo=1 copo|Bata a bebida, o suco de laranja, o leite condensado e o gelo no liquidificador.;Sirva na hora.|
Vodka tônica com framboesa|wine|#e04870,#fcccd8|vodka=50 ml,x_fv|framboesa=15 ml,tonica=150 ml,gelo=1 copo|Encha a taça de gelo e junte a vodka e as frutas vermelhas.;Complete com a tônica.|
Campari com vodka|high|#d83038,#f8a898|campari=30 ml,vodka=30 ml,limao=15 ml de suco,gas=100 ml,laranja=1 fatia*,gelo=1 copo|Encha o copo de gelo.;Junte Campari, vodka e suco do limão e mexa.;Complete com água com gás.|
Leite de leoa|high|#f0d8a8,#fdf6e4|vodka=50 ml,yakult=80 ml,guarana=150 ml,gelo=1 copo|Encha o copo de gelo e junte a vodka e o leite fermentado.;Complete com o guaraná e mexa de leve.|
Laranja azul|high|#3088d0,#ffb850|vodka=40 ml,blue=15 ml,s_laranja|laranja=60 ml,tonica=80 ml,gelo=1 copo|Encha o copo de gelo e junte a vodka e o suco de laranja.;Complete com a tônica.;Despeje o curaçau devagar, para ele descer.|
Vodka com manga e pimenta|rocks|#ffb030,#ffe0a0|vodka=50 ml,manga|s_manga=0.5 un,pimentad=1 fatia,limao=0.5 un,acucar=1 colher de chá,gelo=1 copo|Amasse a manga com a pimenta e o açúcar no copo.;Junte o suco do limão, a vodka e gelo e mexa.|
Red velvet|coupe|#b82040,#f0a0ac|vodka=50 ml,morango|framboesa=4 un,cereja_l|cassis=15 ml,acucar=1 colher de chá,chantilly=1 colher de sopa*,gelo=1 copo|Amasse a fruta com o açúcar na coqueteleira.;Junte vodka, licor e gelo e bata.;Coe para a taça.|
Vodka com energético e melancia|high|#f05060,#fcc0c0|vodka=50 ml,energetico=150 ml,melancia=1 fatia,gelo=1 copo|Amasse a melancia sem sementes no copo.;Encha de gelo e junte a vodka.;Complete com o energético gelado.|
Martini de limoncello|mart|#f8ec78,#fdfad0|vodka=40 ml,limoncello=30 ml,siciliano|limao=15 ml de suco,gelo=1 copo|Bata vodka, limoncello e suco do limão com gelo na coqueteleira.;Coe para a taça gelada.|
Vodka com laranja e mate|high|#d88830,#f8d090|vodka=50 ml,s_laranja|laranja=80 ml,mate=80 ml,gelo=1 copo|Encha o copo de gelo.;Junte a vodka e o suco de laranja e mexa.;Complete com o mate gelado.|
Mojito com vodka|high|#cfe6b0,#eef7e0|vodka=50 ml,limao=1 un,hortela=8 folha,acucar=2 colher de chá,gas=80 ml,gelo=1 copo|Junte açúcar, suco do limão e hortelã no copo.;Aperte a hortelã de leve.;Encha de gelo, junte a vodka e mexa.;Complete com água com gás.|
Bloody beer|mug|#d04828,#f0a058|cerveja=200 ml,s_tomate=100 ml,vodka=30 ml?,limao=15 ml de suco,ingles=3 gota,pimenta=2 gota?,sal=1 pitada,gelo=0.5 copo|Ponha gelo, suco de tomate, limão, vodka, os molhos e o sal na caneca e mexa.;Complete com a cerveja.|
Vodka com guaraná|high|#c87830,#f0c488|vodka=50 ml,guarana=150 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo.;Junte a vodka e complete com o guaraná.|
Vodka com limonada|high|#e4f0b8,#f8fbe8|vodka=50 ml,soda=150 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte a vodka e o suco do limão.;Complete com o refrigerante de limão.|
Vodka com abacaxi|high|#f4d048,#fcf0b4|vodka=50 ml,s_abacaxi|abacaxi=130 ml,hortela=3 folha*,gelo=1 copo|Encha o copo de gelo e junte a vodka.;Complete com o suco de abacaxi e mexa.|
Vodka com água de coco|high|#eef4e8,#fdfefa|vodka=50 ml,aguacoco=150 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo e junte a vodka e o suco do limão.;Complete com a água de coco.|
Vodka com pêssego e chá|high|#d88848,#f8d0a8|vodka=50 ml,cha=100 ml,s_pessego=80 ml,gelo=1 copo|Encha o copo de gelo e junte a vodka.;Complete com o chá gelado e o suco de pêssego e mexa.|
Vodka com maracujá|high|#f4b038,#fce4a0|vodka=50 ml,s_maracuja|maracuja=120 ml,acucar=2 colher de chá,gelo=1 copo|Misture o maracujá com o açúcar no copo.;Encha de gelo, junte a vodka e mexa.|
Vodka com tônica|high|#eef2ec,#fcfdfb|vodka=50 ml,tonica=150 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte a vodka.;Complete com a tônica gelada.|
Vodka com uva e limão|high|#5a2070,#b080c0|vodka=50 ml,s_uva=120 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte a vodka, o suco de uva e o limão espremido e mexa.|
Vodka sour|rocks|#f0ecb8,#fbfae8|vodka=50 ml,siciliano|limao=25 ml de suco,acucar=2 colher de chá,ovo=15 ml?,gelo=1 copo|Bata vodka, suco do limão, açúcar e a clara com gelo na coqueteleira.;Coe para um copo com gelo.|
Mimosa com morango|flute|#ff9048,#ffd0a0|espumante=100 ml,s_laranja|laranja=50 ml,morango=2 un|Amasse os morangos e ponha na taça.;Junte o suco de laranja.;Complete com o espumante gelado.|
Ponche de espumante|wine|#d84860,#f8c0b8|espumante=120 ml,tinto=40 ml,s_laranja|laranja=40 ml,maca|abacaxi=0.25 un,gelo=0.5 copo|Pique a fruta e ponha na taça com gelo.;Junte o vinho tinto e o suco de laranja.;Complete com o espumante.|
Spritz de mate com groselha|wine|#c85838,#f0b888|espumante=90 ml,mate=60 ml,grenadine=15 ml,gelo=1 copo|Encha a taça de gelo e junte o mate e a groselha.;Complete com o espumante e mexa uma vez.|
Espumante com morango|flute|#f05870,#fcc8cc|espumante=120 ml,morango=2 un,acucar=1 colher de chá?|Amasse os morangos com o açúcar e ponha na taça.;Complete com o espumante, devagar.|
Veludo dourado|flute|#f4c840,#fcecac|cerveja=80 ml,espumante=80 ml,s_abacaxi|abacaxi=30 ml|Ponha o suco de abacaxi na taça.;Junte a cerveja e o espumante gelados, devagar.|
Espumante com frutas|wine|#f4d888,#fcf4d8|espumante=150 ml,uva=5 un,morango=2 un,laranja=2 fatia,hortela=3 folha*,gelo=0.5 copo|Pique uva, morango e laranja e ponha na taça com gelo.;Complete com o espumante gelado.|
Espumante com pêssego|flute|#f8b078,#fddcc0|espumante=120 ml,pessegol=20 ml|Ponha o licor de pêssego na taça.;Complete com o espumante gelado.|
Raspadinha de vinho rosé|wine|#f07888,#fcd0d4|rose=150 ml,morango=5 un,acucar=2 colher de chá,gelo=1.5 copo|Bata o vinho rosé, os morangos, o açúcar e o gelo no liquidificador.;Sirva na taça.|
Spritz de rosé|wine|#f49088,#fcdcd4|rose=120 ml,gas|soda=60 ml,laranja=1 fatia*,gelo=1 copo|Encha a taça de gelo e ponha o vinho rosé.;Complete com o gás e mexa uma vez.|
Spritz de vinho branco|wine|#f0683c,#fcc8a0|branco=100 ml,campari|aperol=30 ml,s_laranja|laranja=50 ml,gas=60 ml,gelo=1 copo|Encha a taça de gelo e junte vinho branco, Campari e suco de laranja.;Complete com água com gás e mexa uma vez.|
Sangria branca|wine|#f0d880,#fcf4d0|branco=150 ml,laranjal=15 ml,conhaque=15 ml?,soda|gas=60 ml,maca|pessego=0.25 un,gelo=0.5 copo|Pique a fruta e ponha na taça.;Junte o vinho branco, o licor de laranja e o conhaque.;Complete com gelo e o gás.|
Clericot com abacaxi|wine|#f0dc70,#fcf6c8|branco=150 ml,tonica=80 ml,abacaxi=2 fatia,hortela=3 folha*,gelo=0.5 copo|Pique o abacaxi e ponha na taça com gelo.;Junte o vinho branco.;Complete com a tônica.|
Vinho com laranja e guaraná|wine|#8a2838,#d88868|tinto=120 ml,s_laranja|laranja=40 ml,guarana=80 ml,gelo=1 copo|Encha a taça de gelo e junte o vinho e o suco de laranja.;Complete com o guaraná.|
Sangria de catuaba|wine|#a02840,#e89078|catuaba=150 ml,laranjal=10 ml?,s_laranja|laranja=30 ml,soda=60 ml,gelo=1 copo|Encha a taça de gelo e junte a catuaba, o licor e o suco de laranja.;Complete com o refrigerante de limão.|
Catuaba com abacaxi|high|#c04850,#f0b898|catuaba=100 ml,abacaxi|s_abacaxi=3 fatia,condensado=30 ml,gelo=1 copo|Bata a catuaba, o abacaxi, o leite condensado e o gelo no liquidificador.;Sirva na hora.|
Catuaba com energético|high|#9a2848,#e8a058|catuaba=100 ml,energetico=150 ml,gelo_coco|gelo_sab|gelo=4 cubo|Ponha o gelo no copo e junte a catuaba.;Complete com o energético gelado.|
Canelinha com maçã|mug|#c07030,#e8b880|cachaca=60 ml,maca=0.5 un,canela=1 pitada,gengibre=2 fatia,agua=100 ml,acucar=1 colher de sopa|Ferva a água com a maçã picada, a canela, o gengibre e o açúcar por 10 minutos.;Desligue o fogo e só então junte a cachaça.;Coe e sirva quente na caneca.|
Chocolate quente com licor|mug|#6a4028,#c8a484|leite=200 ml,chocolate=2 colher de sopa,irlandes=30 ml,chantilly=2 colher de sopa*|Esquente o leite com o chocolate em fogo baixo.;Desligue o fogo e junte o licor.;Sirva na caneca.|
Shot de crème brûlée|shot|#d8b080,#f4e4c8|vodka=15 ml,x_baunilha=5 ml,irlandes=25 ml,canela=1 pitada*,gelo=0.5 copo|Bata vodka, xarope e licor com gelo na coqueteleira.;Coe para o copinho de dose.|
Absinto com menta|high|#a8d890,#e4f4d8|absinto=20 ml,menta_l=15 ml,soda=150 ml,gelo=1 copo|Encha o copo de gelo e junte o absinto e o licor de menta.;Complete com o refrigerante de limão.|
Chá quente com whisky|mug|#b06a30,#e0b080|whisky=40 ml,cha=150 ml,mel=1 colher de sopa,maca=2 fatia?,canela=1 pitada*|Prepare o chá e adoce com o mel ainda quente.;Junte o whisky e a maçã na caneca e mexa.|
Conhaque com cola|high|#4a180c,#a04a24|conhaque=50 ml,cola=150 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o conhaque.;Complete com a cola gelada.|
Conhaque com guaraná|high|#a85820,#e0a860|conhaque=50 ml,guarana=150 ml,laranja=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o conhaque.;Complete com o guaraná.|
Conhaque com leite|rocks|#d0a878,#f4e8d8|conhaque=40 ml,leite=100 ml,condensado=1 colher de sopa,canela=1 pitada*,gelo=0.5 copo|Bata o conhaque, o leite e o leite condensado com gelo na coqueteleira.;Coe para o copo.|
Amaretto com cola|high|#5a2010,#a85a30|amaretto=50 ml,cola=150 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o amaretto.;Complete com a cola.|
Amaretto com laranja|high|#e88830,#fcc888|amaretto=50 ml,s_laranja|laranja=130 ml,gelo=1 copo|Encha o copo de gelo.;Junte o amaretto e o suco de laranja e mexa.|
Licor 43 com laranja|high|#f8b038,#fde0a0|l43=50 ml,s_laranja|laranja=130 ml,gelo=1 copo|Encha o copo de gelo.;Junte o licor e o suco de laranja e mexa.|
Licor de menta com leite|rocks|#98d8b0,#e4f6ea|menta_l=40 ml,leite=120 ml,gelo=1 copo|Encha o copo de gelo e ponha o leite.;Junte o licor devagar e mexa.|
Licor de cacau com leite|rocks|#8a5a3c,#e0ccb8|cacau_l=40 ml,leite=120 ml,gelo=1 copo|Encha o copo de gelo e ponha o leite.;Junte o licor e mexa.|
Licor de café com cola|high|#2c1008,#6a3820|cafe_l=50 ml,cola=130 ml,gelo=1 copo|Encha o copo de gelo e junte o licor de café.;Complete com a cola devagar, porque espuma.|
Vermute com laranja|high|#a83828,#f09848|rosso=60 ml,s_laranja|laranja=100 ml,gelo=1 copo|Encha o copo de gelo e junte o vermute.;Complete com o suco de laranja.|
Porto com limonada|wine|#a03048,#f0c0b0|porto=60 ml,soda=120 ml,limao=1 fatia*,gelo=1 copo|Encha a taça de gelo e ponha o vinho do Porto.;Complete com o refrigerante de limão.|
Saquê tônica|wine|#eef2ea,#fcfdfa|sake=80 ml,tonica=120 ml,pepino=2 fatia*,gelo=1 copo|Encha a taça de gelo e junte o saquê.;Complete com a tônica.|
Saquê com lichia|coupe|#f4e4e4,#fdf8f8|sake=60 ml,vodka=15 ml?,lichia=4 un,limao=10 ml de suco,acucar=1 colher de chá,gelo=1 copo|Amasse as lichias sem caroço na coqueteleira.;Junte saquê, vodka, limão, açúcar e gelo e bata.;Coe para a taça.|
Saquê com morango e leite fermentado|high|#f08898,#fcd8dc|sake=60 ml,morango=4 un,yakult=80 ml,gelo=1 copo|Amasse os morangos no copo.;Encha de gelo, junte o saquê e o leite fermentado e mexa.|
Soju com limonada|high|#dcecb8,#f6fae8|soju=60 ml,soda=140 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte o soju e o suco do limão.;Complete com o refrigerante de limão.|
Somaek|mug|#f0c850,#fcecb8|cerveja=250 ml,soju=40 ml|Ponha o soju na caneca.;Complete com a cerveja gelada.|É o Somaek, comum na Coreia.
Chelada|mug|#ecc850,#f8ecb4|cerveja=330 ml,limao=1 un,sal=1 pitada*,gelo=0.5 copo|Esprema o limão na caneca com gelo.;Complete com a cerveja gelada.|
Cerveja com limonada e groselha|mug|#e86048,#f8c098|cerveja=150 ml,soda=150 ml,grenadine=15 ml|Ponha a groselha na caneca.;Junte o refrigerante de limão e complete com a cerveja.|
Cachaça com guaraná|high|#b87030,#ecc080|cachaca=50 ml,guarana=150 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte a cachaça e o suco do limão.;Complete com o guaraná.|
Cachaça com cajuína|high|#e0a848,#f8e0a8|cachaca=50 ml,cajuina=150 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte a cachaça.;Complete com a cajuína gelada.|
Cachaça com tangerina e mel|rocks|#ff9038,#ffd4a4|cachaca=50 ml,tangerina|s_tangerina=1 un,mel=2 colher de chá,gelo=1 copo|Esprema a tangerina no copo e misture com o mel.;Encha de gelo, junte a cachaça e mexa.|
Cachaça com cola|high|#4a180c,#a05028|cachaca=50 ml,cola=150 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte a cachaça e o suco do limão.;Complete com a cola.|
Cachaça com limonada|high|#dcecb0,#f6fae4|cachaca=50 ml,soda=150 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte a cachaça e o suco do limão.;Complete com o refrigerante de limão.|
Colada de cupuaçu sem álcool|high|#f4ecd4,#fefcf4|cupuacu=60 ml de polpa,abacaxi|s_abacaxi=1 fatia,aguacoco=80 ml,mel=1 colher de sopa,gelo=1 copo|Bata a polpa do cupuaçu, o abacaxi, a água de coco, o mel e o gelo no liquidificador.;Sirva na hora.|
Tropicália sem álcool|high|#f8b038,#fce4a8|s_maracuja|maracuja=40 ml,s_manga|manga=40 ml,s_pessego=30 ml,gas=80 ml,gelo=1 copo|Bata os sucos de maracujá, manga e pêssego com gelo na coqueteleira.;Coe para o copo com gelo.;Complete com água com gás.|
Refresco de melão com hortelã|high|#d4e8a0,#f4fae0|melao=2 fatia,siciliano|limao=15 ml de suco,hortela=4 folha,gas=100 ml,gelo=1 copo|Amasse o melão com a hortelã no copo.;Junte o suco do limão e gelo.;Complete com água com gás.|
Hibisco com abacaxi|high|#d03858,#f8a888|hibisco=120 ml,s_abacaxi|abacaxi=60 ml,x_fv|grenadine=20 ml,gelo=1 copo|Deixe o chá de hibisco esfriar.;Encha o copo de gelo e junte o suco de abacaxi e o xarope.;Complete com o chá.|
Coco de roda|rocks|#f2f4ee,#ffffff|aguacoco=60 ml,leitecoco=30 ml,x_coco=15 ml,limao=15 ml de suco,gelo=1 copo|Bata a água de coco, o leite de coco, o xarope e o limão com gelo na coqueteleira.;Coe para um copo com gelo.|
Mate com gengibre e mel|high|#b87830,#ecc888|mate=100 ml,mel=1 colher de sopa,gengibre=2 fatia,limao=20 ml de suco,gas=80 ml,manjericao=2 folha*,gelo=1 copo|Amasse o gengibre com o mel e o suco do limão no copo.;Encha de gelo e junte o mate.;Complete com água com gás.|
Abacaxi com capim-limão|high|#f0dc70,#fcf6c8|s_abacaxi|abacaxi=80 ml,x_capim=20 ml,gas=120 ml,gelo=1 copo|Encha o copo de gelo e junte o suco de abacaxi e o xarope.;Complete com água com gás.|
Blue Hawaiian sem álcool|high|#2888e0,#b8e0f4|x_blue=15 ml,s_abacaxi|abacaxi=150 ml,leitecoco=30 ml,gelo=1 copo|Bata o xarope, o suco de abacaxi e o leite de coco com gelo na coqueteleira.;Coe para o copo com gelo.|
Manhã cítrica|high|#f8b848,#fce8b0|cha_v=150 ml,s_laranja|laranja=80 ml,gengibre=1 fatia?,mel=2 colher de chá,gelo=1 copo|Adoce o chá com o mel, junte o gengibre e deixe esfriar.;Encha o copo de gelo e junte o suco de laranja.;Complete com o chá.|
Maracujá com camomila|high|#f4c858,#fcf0c0|camomila=150 ml,maracuja|s_maracuja=0.5 un,mel=2 colher de chá,gelo=1 copo|Adoce o chá de camomila com o mel e deixe esfriar.;Junte a polpa do maracujá e o gelo no copo.;Complete com o chá.|
Kombucha com hibisco|wine|#c83850,#f4a898|kombucha=120 ml,hibisco=80 ml,canela=1 pitada*,gelo=1 copo|Encha a taça de gelo e ponha o chá de hibisco frio.;Complete com a kombucha, devagar.|
Guaraná com morango|high|#e06038,#f8c0a0|guarana=200 ml,morango=4 un,gelo=1 copo|Amasse os morangos no copo.;Encha de gelo e complete com o guaraná.|
Guaraná com laranja|high|#f09030,#fcd498|guarana=120 ml,s_laranja|laranja=120 ml,gelo=1 copo|Encha o copo de gelo e ponha o suco de laranja.;Complete com o guaraná.|
Guaraná com manga|high|#f8a830,#fcdc9c|guarana=180 ml,manga|s_manga=0.5 un,condensado=1 colher de sopa?,gelo=1 copo|Bata a manga com um pouco do guaraná, o leite condensado e o gelo no liquidificador.;Sirva e complete com o resto do guaraná.|
Mojito de frutas vermelhas sem álcool|high|#c83058,#f4b8c4|framboesa|morango|amora=6 un,limao=0.5 un,hortela=8 folha,acucar=2 colher de chá,gas=180 ml,gelo=1 copo|Amasse as frutas com o açúcar no copo.;Junte o suco do limão e a hortelã e aperte de leve.;Encha de gelo e complete com água com gás.|
Mojito de gengibre sem álcool|high|#dce4a0,#f6f8dc|gengibre=3 fatia,limao=1 un,hortela=8 folha,acucar=2 colher de chá,gas=180 ml,gelo=1 copo|Amasse o gengibre com o açúcar e o suco do limão no copo.;Junte a hortelã e aperte de leve.;Encha de gelo e complete com água com gás.|
Mojito de manga sem álcool|high|#ffc048,#ffecb8|manga|s_manga=0.5 un,limao=0.5 un,hortela=8 folha,gas=160 ml,gelo=1 copo|Amasse a manga com a hortelã e o suco do limão no copo.;Encha de gelo e complete com água com gás.|
Milk-shake de abacaxi com morango|high|#f49878,#fcdcc8|abacaxi=2 fatia,morango=4 un,sorvete=2 bola,leite=80 ml|Bata o abacaxi, os morangos e o leite no liquidificador.;Junte o sorvete e bata só até misturar.|
Mate com abacaxi e hortelã|high|#c89038,#f4dc98|mate=130 ml,s_abacaxi|abacaxi=100 ml,hortela=5 folha,gelo=1 copo|Aperte a hortelã no fundo do copo.;Encha de gelo e junte o suco de abacaxi.;Complete com o mate.|
Mate com groselha|high|#b83830,#e8a878|mate=180 ml,grenadine=15 ml,condensado=1 colher de sopa?,gelo=1 copo|Misture a groselha e o leite condensado no fundo do copo.;Encha de gelo, junte o mate e mexa.|
Sangria sem álcool|wine|#6a2050,#c07898|s_uva=120 ml,maca|abacaxi=0.25 un,laranja=2 fatia,gas=100 ml,gelo=0.5 copo|Pique as frutas e ponha na taça com gelo.;Junte o suco de uva.;Complete com água com gás.|
Quentão de gengibre sem álcool|mug|#c88838,#ecc890|agua=250 ml,gengibre=4 fatia,canela=1 pitada,cravo=3 un,acucar=2 colher de sopa,limao=1 fatia?|Ferva a água com gengibre, canela, cravo, açúcar e o limão por 10 minutos.;Coe e sirva quente na caneca.|
Tônica com frutas|wine|#f4a898,#fce4dc|tonica=200 ml,morango=2 un,laranja=2 fatia,alecrim=1 ramo*,gelo=1 copo|Pique o morango e a laranja e ponha na taça.;Encha de gelo e complete com a tônica.|
Chá com maçã e manjericão|high|#c88838,#f0d090|cha=130 ml,s_maca=100 ml,manjericao=4 folha,gelo=1 copo|Aperte o manjericão no fundo do copo.;Encha de gelo e junte o suco de maçã.;Complete com o chá gelado.|
Toranja com chá e frutas vermelhas|high|#e05058,#f8c0b0|cha=100 ml,s_toranja|toranja=80 ml,x_fv=15 ml,gelo=1 copo|Encha o copo de gelo e junte o suco de toranja e o xarope.;Complete com o chá gelado.|
Morango com manga e laranja|high|#f88848,#fcd0a8|morango=4 un,manga=0.5 un,s_laranja|laranja=100 ml,mel=1 colher de chá,gelo=0.5 copo|Bata os morangos, a manga, o suco de laranja, o mel e o gelo no liquidificador.;Sirva na hora.|
Chá gelado de três limões|high|#d8b040,#f4e8a8|cha=180 ml,limao=0.5 un,siciliano|limacravo=0.5 un,mel|acucar=2 colher de chá,cravo=2 un*,gelo=1 copo|Adoce o chá ainda quente e deixe esfriar.;Esprema os limões no copo com gelo.;Complete com o chá.|
Limonada com gengibre e anis|high|#e4ecac,#f8fae4|limao=1 un,gengibre=2 fatia,acucar=1 colher de sopa,gas=200 ml,anis=1 un*,gelo=1 copo|Amasse o gengibre com o açúcar e o suco do limão no copo.;Encha de gelo e complete com água com gás.|
Ponche de guaraná com frutas|wine|#e8a040,#f8dca4|guarana=200 ml,maca|abacaxi=0.25 un,uva=5 un,laranja=2 fatia,gelo=0.5 copo|Pique as frutas e ponha na taça com gelo.;Complete com o guaraná gelado.|
Energético com laranja|high|#ffa830,#ffdc9c|energetico=200 ml,s_laranja|laranja=60 ml,gelo=1 copo|Encha o copo de gelo e ponha o suco de laranja.;Complete com o energético gelado.|
Energético com morango|high|#f05868,#fcc4b8|energetico=220 ml,morango=4 un,gelo=1 copo|Amasse os morangos no copo.;Encha de gelo e complete com o energético.|
Rum com energético|high|#e0b040,#f8e8a8|rum|rumouro=50 ml,energetico=150 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o rum.;Complete com o energético gelado.|
Tequila com energético|high|#e8c040,#fbeea4|tequila=50 ml,energetico=150 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte a tequila.;Complete com o energético gelado.|
Cachaça com energético|high|#e4b838,#faeaa0|cachaca=50 ml,energetico=150 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte a cachaça.;Complete com o energético gelado.|
Soju com energético|high|#d8d868,#f6f6c0|soju=60 ml,energetico=150 ml,gelo=1 copo|Encha o copo de gelo e junte o soju.;Complete com o energético gelado.|
Gin com guaraná|high|#d09040,#f4d8a0|gin=50 ml,guarana=150 ml,laranja=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o gin.;Complete com o guaraná.|
Gin com cola|high|#4a180c,#a05028|gin=50 ml,cola=150 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte o gin e o suco do limão.;Complete com a cola.|
Gin com laranja|high|#ffa830,#ffdca0|gin=50 ml,s_laranja|laranja=130 ml,gelo=1 copo|Encha o copo de gelo.;Junte o gin e o suco de laranja e mexa.|
Gin com cranberry|high|#d83050,#f8a8b0|gin=50 ml,s_cranberry=100 ml,limao=15 ml de suco,gelo=1 copo|Encha o copo de gelo.;Junte o gin, o suco de cranberry e o limão e mexa.|
Vodka com cola|high|#4a180c,#a05028|vodka=50 ml,cola=150 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte a vodka.;Complete com a cola gelada.|
Whisky com refrigerante de limão|high|#d8b850,#f6ecb8|whisky=50 ml,soda=150 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o whisky.;Complete com o refrigerante de limão.|
Whisky com ginger ale|high|#d8a048,#f6e0ac|whisky=50 ml,gingerale=150 ml,limao=1 fatia*,gelo=1 copo|Encha o copo de gelo e junte o whisky.;Complete com o ginger ale.|
Whisky com laranja|high|#f0a038,#fcd8a0|whisky=50 ml,s_laranja|laranja=120 ml,gelo=1 copo|Encha o copo de gelo.;Junte o whisky e o suco de laranja e mexa.|
Tequila com refrigerante de limão|high|#dce498,#f8fae0|tequila=50 ml,soda=150 ml,limao=0.5 un,sal=1 pitada*,gelo=1 copo|Encha o copo de gelo.;Junte a tequila e o suco do limão.;Complete com o refrigerante de limão.|
Whisky com cola|high|#3a120a,#9a4a20|whisky|whiskymel=50 ml,cola=150 ml,limao=1 fatia?,gelo=1 copo|Encha o copo de gelo e junte o whisky.;Complete com o refrigerante gelado e mexa uma vez.|
Whisky, energético e gelo de coco|copao|#e2b04a,#fbf3d8|whisky|whiskymel=50 ml,energetico=200 ml,gelo_coco=4 cubo|Encha o copo alto com o gelo de coco.;Junte o whisky.;Complete com o energético gelado.|
Gin, energético e gelo saborizado|copao|#f0566a,#fbd37a|gin=50 ml,energetico=200 ml,gelo_sab=4 cubo,limao=1 fatia?|Encha o copo com o gelo de sabor.;Junte o gin.;Complete com o energético gelado.|Combine o sabor do gelo com o do energético.
Vodka, energético e gelo saborizado|copao|#8ccf4a,#f2f0a0|vodka=50 ml,energetico=200 ml,gelo_sab|gelo_coco=4 cubo|Encha o copo com o gelo de sabor.;Junte a vodka e complete com o energético.|
Whisky com mel e limonada|high|#e0a030,#f8e8a8|whiskymel=50 ml,limao|siciliano=1 un,gas|soda=120 ml,gelo=1 copo|Esprema o limão no copo com gelo.;Junte o whisky.;Complete com o gás e mexa.|
Whisky com maçã verde|high|#a8c84a,#eef2b8|whisky|whiskymel=50 ml,x_maca=15 ml,soda|gas=130 ml,gelo=1 copo|Ponha gelo, whisky e xarope no copo.;Mexa e complete com o gás.|
Boulevardier|rocks|#8a1a1a,#d0502a|whisky=45 ml,campari=30 ml,rosso=30 ml,laranja=1 fatia?,gelo=3 cubo|Ponha tudo no copo com gelo.;Mexa por 20 segundos e finalize com a laranja.|
Hi-fi|high|#ff8f1f,#ffc070|vodka=50 ml,fanta=150 ml,gelo=1 copo|Encha o copo de gelo.;Junte a vodka e complete com o refrigerante de laranja.|
Vodka com refrigerante de uva|high|#5a2078,#b07ad0|vodka=50 ml,fantauva=150 ml,limao=0.5 un?,gelo=1 copo|Encha o copo de gelo.;Junte a vodka e o limão.;Complete com o refrigerante.|
Vodka com menta forte|high|#cfe6e4,#f2faf8|vodka=50 ml,halls=2 un,soda=150 ml,gelo=1 copo|Deixe as balas na vodka por 30 minutos, mexendo às vezes.;Ponha no copo com gelo.;Complete com o refrigerante de limão.|
Capeta|high|#b87a3a,#efd9b0|vodka=50 ml,condensado=40 ml,guarana_po=1 colher de chá,canela=1 pitada,gelo=1 copo|Bata tudo no liquidificador até ficar cremoso.;Sirva na hora.|O guaraná em pó tem cafeína; não exagere na dose.
Bombeirinho|shot|#d0182e,#f07a6a|cachaca=30 ml,grenadine=10 ml,limao=10 ml de suco|Misture a cachaça com a groselha.;Junte o suco do limão e sirva gelado.|
Porradinha|americano|#e4eeb8,#f8fbe8|cachaca|tequila=40 ml,soda=50 ml|Ponha as duas no copo.;Tampe com a mão, bata uma vez na mesa sobre um pano e beba enquanto espuma.|Use copo grosso e cheio só até a metade.
Leite de onça|rocks|#efe0c4,#fffaf0|cachaca=40 ml,leite=60 ml,condensado=30 ml,cacau_l=20 ml?,canela=1 pitada?,gelo=0.5 copo|Bata tudo no liquidificador.;Sirva bem gelado com canela por cima.|
Maria mole|americano|#b0642a,#e8c080|conhaque=40 ml,bianco=40 ml,gelo=3 cubo|Ponha as duas bebidas no copo com gelo.;Mexa e sirva.|
Conhaque com mel e limão|mug|#c8742a,#f0c878|conhaque=40 ml,mel=1 colher de sopa,limao=0.5 un,agua=100 ml|Esquente a água sem ferver.;Dissolva o mel e junte o limão.;Tire do fogo e misture o conhaque.|
Espanhola|high|#8a1a3a,#f0b0b0|tinto=100 ml,abacaxi=3 fatia,condensado=40 ml,gelo=1 copo|Bata o abacaxi com o vinho e o leite condensado no liquidificador.;Junte o gelo, bata de novo e sirva.|
Mate com rum e guaraná|high|#a8742a,#e8cf8a|rum|rumouro=40 ml,mate=120 ml,guarana=60 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte rum, mate e suco do limão.;Complete com o guaraná.|
Long Island iced tea|high|#7a3a1a,#e0b070|vodka=15 ml,gin=15 ml,rum=15 ml,tequila=15 ml,laranjal=15 ml,limao=25 ml de suco,cola=40 ml,gelo=1 copo|Ponha as bebidas e o limão num copo cheio de gelo.;Mexa bem.;Complete com a cola.|Parece fraco, mas soma cinco bebidas.
Jägerbomb|rocks|#4a3a1a,#e0b84a|jager=40 ml,energetico=100 ml|Ponha o energético gelado no copo.;Junte o licor bem gelado, de uma vez.|
Licor 43 com leite|rocks|#f2dc9a,#fffaf0|l43=45 ml,leite=100 ml,canela=1 pitada?,gelo=4 cubo|Ponha gelo e leite no copo.;Junte o licor devagar.;Polvilhe canela.|
Carajillo|rocks|#3a1a0c,#c8964a|l43=45 ml,cafe=50 ml,gelo=1 copo|Encha o copo de gelo e ponha o licor.;Despeje o café por cima e mexa.|
Fernet com cola|high|#2a140c,#7a4a2a|fernet=50 ml,cola=150 ml,gelo=1 copo|Encha o copo de gelo e junte o fernet.;Complete com a cola devagar, porque espuma bastante.|
Cynar com tônica|high|#7a3a1a,#d8a86a|cynar=50 ml,tonica|soda=130 ml,laranja=1 fatia?,gelo=1 copo|Encha o copo de gelo.;Junte o Cynar e complete com o gás.|
Vermute branco com tônica|wine|#e8e0a0,#f8f6dc|bianco=60 ml,tonica|gas=100 ml,limao|siciliano=1 fatia?,gelo=1 copo|Encha a taça de gelo.;Junte o vermute e complete com o gás.|
Paloma com refrigerante cítrico|high|#f0b060,#fbe8b0|tequila=50 ml,citrus=130 ml,limao=0.5 un,chili|sal=1 pitada?,gelo=1 copo|Passe limão na borda e encoste no sal.;Ponha gelo, tequila e limão.;Complete com o refrigerante.|
Soju com leite fermentado|high|#f0d0a8,#fdf4e4|soju=60 ml,yakult=80 ml,soda=80 ml,gelo=1 copo|Encha o copo de gelo.;Junte soju e leite fermentado e mexa.;Complete com o refrigerante.|
Ice com morango e hortelã|copao|#ea4a60,#fbd8dc|ice=275 ml,morango=4 un,hortela=5 folha?,gelo=1 copo|Amasse os morangos no copo.;Junte gelo e hortelã.;Complete com a bebida ice.|
Ice com limão e gelo saborizado|high|#c6e070,#f4f8d8|ice=275 ml,limao=0.5 un,gelo_sab|gelo_coco=3 cubo|Ponha o gelo no copo e esprema o limão.;Complete com a bebida ice.|
Sidra com maçã e canela|wine|#e0b040,#f8e8b0|sidra=180 ml,maca|macav=0.25 un,canela=1 pitada?,gelo=0.5 copo|Fatie a maçã na taça com gelo.;Complete com a sidra e finalize com canela.|
Gin com pepino|wine|#b8d8a0,#f0f8e8|gin=50 ml,tonica=150 ml,pepino=4 fatia,prosa=1 pitada?,gelo=1 copo|Ponha gelo e pepino na taça.;Junte o gin e complete com tônica.|
Gin com hibisco|wine|#c0204a,#f4a0b0|gin=50 ml,hibisco=50 ml,tonica=120 ml,limao=1 fatia?,gelo=1 copo|Deixe o chá esfriar.;Ponha gelo, gin e chá na taça.;Complete com tônica.|
Gin com espuma de gengibre|mug|#e0c88a,#fffaf0|gin|vodka=50 ml,limao=0.5 un,x_gengibre=20 ml,gas=80 ml,chantilly=2 colher de sopa?,gelo=1 copo|Ponha gelo, bebida, limão e metade do xarope na caneca.;Complete com água com gás.;Misture o resto do xarope ao chantilly e ponha por cima.|
Batida de paçoca|high|#d8a45a,#f6e4c0|cachaca|vodka=40 ml,pacoca=2 un,condensado=30 ml,leite=60 ml,gelo=0.5 copo|Bata tudo no liquidificador até ficar cremoso.;Sirva com paçoca esfarelada por cima.|
Batida de leite em pó com avelã|high|#8a5230,#f3e4c4|vodka|cachaca=40 ml,ninho=2 colher de sopa,avela=1 colher de sopa,leite=100 ml,gelo=0.5 copo|Bata tudo no liquidificador.;Sirva em copo gelado.|
Licor cremoso com avelã|rocks|#7a4a2a,#e8d0b0|irlandes=60 ml,avela=1 colher de chá,sorvete=1 bola?,gelo=3 cubo|Bata o licor com o creme de avelã na coqueteleira.;Sirva sobre o gelo ou o sorvete.|
Açaí com vodka|high|#4a1a50,#9a5aa0|vodka=40 ml,acai=100 ml,guarana=60 ml,banana=0.5 un?,gelo=0.5 copo|Bata açaí, guaraná, banana e gelo no liquidificador.;Junte a vodka e bata só até misturar.|
Energético com gelo de coco|copao|#f2e6a0,#fdfbea|energetico=250 ml,gelo_coco|gelo_sab=4 cubo,limao=1 fatia?|Encha o copo com o gelo de coco.;Complete com o energético gelado.|
Mate com limão|high|#9a6a2a,#e0c27a|mate=250 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte o mate e o suco do limão e mexa.|
Soda azul|high|#1f7fe0,#a8d8f8|x_blue=20 ml,soda|gas=200 ml,limao=1 fatia?,gelo=1 copo|Ponha o xarope no fundo do copo com gelo.;Complete com o gás devagar.|
Soda italiana de maçã verde|high|#8ccf3a,#e8f6c0|x_maca=20 ml,gas|soda=200 ml,macav|maca=2 fatia?,gelo=1 copo|Ponha o xarope no copo com gelo.;Complete com o gás e mexa.|
Hibisco com maçã|high|#b01a4a,#f0a070|hibisco=120 ml,s_maca=100 ml,gengibre=1 fatia?,gelo=1 copo|Deixe o chá esfriar.;Misture com o suco e o gengibre e sirva com gelo.|
Caipirinha|rocks|#cfe08a,#e9f0c4|cachaca=60 ml,limao=1 un,acucar=2 colher de chá,gelo=1 copo|Corte o limão em pedaços e tire o miolo branco.;Amasse o limão com o açúcar no copo, sem exagerar para não amargar.;Encha de gelo, junte a cachaça e mexa bem.|Tirar o miolo branco é o que evita o amargor.
Caipiroska de limão|rocks|#d8e8a6,#eef5d6|vodka=60 ml,limao=1 un,acucar=2 colher de chá,gelo=1 copo|Corte o limão em pedaços e tire o miolo branco.;Amasse com o açúcar no copo.;Complete com gelo, junte a vodka e mexa.|
Caipiroska de morango|rocks|#e8344a,#f7909a|vodka=60 ml,morango=5 un,limao=0.5 un?,acucar=2 colher de chá,gelo=1 copo|Amasse os morangos com o açúcar no copo.;Junte o limão espremido, se tiver.;Encha de gelo, coloque a vodka e mexa de baixo para cima.|
Caipirinha de maracujá|rocks|#f3a51e,#f9d267|cachaca|vodka=60 ml,maracuja=1 un,acucar=2 colher de chá,gelo=1 copo|Ponha a polpa do maracujá e o açúcar no copo.;Mexa até o açúcar sumir.;Junte gelo e a bebida e misture.|Não bata a semente no liquidificador: ela amarga.
Caipirinha de caju|rocks|#f7b04a,#fbd89a|cachaca|vodka=60 ml,caju=1 un,limao=0.5 un?,acucar=2 colher de chá,gelo=1 copo|Corte o caju em cubos, sem a castanha.;Amasse de leve com o açúcar.;Junte limão, gelo e a bebida e mexa.|
Caipifruta de kiwi|rocks|#8fbb3b,#cfe08f|vodka|cachaca|sake=60 ml,kiwi=1 un,acucar=2 colher de chá,gelo=1 copo|Descasque e pique o kiwi.;Amasse com o açúcar no copo.;Complete com gelo e a bebida e mexa.|
Caipisaquê de abacaxi com hortelã|rocks|#f3d24e,#f9eaa0|sake=80 ml,abacaxi=3 fatia,hortela=6 folha?,acucar=1 colher de chá,gelo=1 copo|Pique o abacaxi e amasse com o açúcar.;Junte a hortelã apertada entre as mãos.;Complete com gelo e saquê e mexa.|
Batida de coco|high|#f6f3ea,#ffffff|cachaca|vodka=50 ml,leitecoco=60 ml,condensado=30 ml,cocoral=1 pitada*,gelo=1 copo|Bata a bebida, o leite de coco, o leite condensado e o gelo no liquidificador até ficar cremoso.;Sirva na hora, bem gelada.|
Batida de maracujá|high|#f5b93c,#fbe19a|cachaca|vodka=50 ml,maracuja=1 un,condensado=40 ml,gelo=1 copo|Peneire a polpa do maracujá.;Bata a polpa com o resto no liquidificador.;Sirva em copo gelado.|
Rabo de galo|americano|#7a2414,#b85a2a|cachaca=50 ml,rosso=25 ml,bitter=2 gota?,gelo=3 cubo|Ponha tudo num copo com gelo.;Mexa por uns 20 segundos e sirva.|
Mojito|high|#cfe6b0,#eef7e0|rum=45 ml,limao=1 un,hortela=8 folha,acucar=2 colher de chá,gas=60 ml,gelo=1 copo|Junte açúcar, suco do limão e hortelã no copo.;Aperte a hortelã de leve, sem rasgar.;Encha de gelo, junte o rum e mexa.;Complete com água com gás.|
Cuba libre|high|#3a100c,#7a2a1a|rum|rumouro=50 ml,cola=120 ml,limao=0.5 un,gelo=1 copo|Encha um copo alto de gelo.;Junte o rum e o suco do limão.;Complete com o refrigerante e mexa uma vez.|
Daiquiri|coupe|#e6eec0,#f4f8e0|rum=60 ml,limao=1 un,acucar=2 colher de chá,gelo=1 copo|Dissolva o açúcar no suco do limão.;Bata com rum e gelo na coqueteleira por 12 segundos.;Coe para uma taça gelada.|Um pote com tampa que feche bem faz as vezes de coqueteleira.
Daiquiri de morango|coupe|#e62f48,#f77f8d|rum=60 ml,morango=6 un,limao=0.5 un,acucar=2 colher de chá,gelo=1 copo|Ponha tudo no liquidificador.;Bata até virar um creme gelado.;Sirva na taça.|
Piña colada|furacao|#fbeeb0,#fff9e2|rum=50 ml,s_abacaxi|abacaxi=90 ml,leitecoco=40 ml,acucar=1 colher de chá?,gelo=1 copo|Bata tudo no liquidificador.;Quando ficar liso, sirva na taça.;Enfeite com abacaxi, se tiver.|
Margarita|mart|#d9e59a,#eff5cf|tequila=50 ml,laranjal=20 ml,limao=0.5 un,sal=1 pitada?,gelo=1 copo|Passe limão na borda da taça e encoste no sal.;Bata tequila, licor, suco do limão e gelo na coqueteleira.;Coe para a taça.|
Tequila sunrise|high|#e02a3f,#ffb02e|tequila=45 ml,s_laranja|laranja=90 ml,grenadine=15 ml,gelo=1 copo|Encha o copo de gelo e junte tequila e suco.;Despeje a groselha devagar, encostada na borda.;Não mexa: ela desce e faz o degradê.|
Paloma|high|#f6a08e,#fcd7c9|tequila=50 ml,s_toranja|toranja=60 ml,gas=70 ml,acucar=1 colher de chá,limao=0.5 un,sal=1 pitada?,gelo=1 copo|Passe limão na borda do copo e encoste no sal.;Mexa no copo a tequila, o suco do limão, o suco de toranja e o açúcar.;Encha de gelo.;Complete com água com gás e mexa de leve.|No México usam refrigerante de toranja no lugar do suco com gás.
Gin tônica|wine|#cfe6ea,#f0f8f9|gin=50 ml,tonica=150 ml,limao|siciliano=1 fatia,alecrim=1 ramo?,gelo=1 copo|Encha a taça de gelo até a boca.;Junte o gin e a fatia de limão.;Despeje a tônica devagar e mexa só uma vez.|Tônica bem gelada segura o gás por mais tempo.
Gin tônica de morango e manjericão|wine|#f08a94,#fbd9da|gin=50 ml,tonica=150 ml,morango=3 un,manjericao=4 folha,gelo=1 copo|Fatie os morangos e ponha na taça com gelo.;Bata o manjericão entre as mãos e junte.;Coloque o gin e complete com tônica.|
Tom Collins|high|#edf0c0,#fafbe8|gin=45 ml,siciliano|limao=30 ml de suco,acucar=2 colher de chá,gas=60 ml,gelo=1 copo|Dissolva o açúcar no suco do limão, no próprio copo.;Junte gelo e gin e mexa.;Complete com água com gás.|
Negroni|rocks|#b3142a,#e2492f|gin=30 ml,campari=30 ml,rosso=30 ml,laranja=1 fatia?,gelo=4 cubo|Ponha as três bebidas num copo com gelo.;Mexa por 20 segundos.;Finalize com a fatia de laranja.|
Dry martini|mart|#e4e8cf,#f7f8ee|gin=60 ml,seco=10 ml,azeitona=1 un?,gelo=1 copo|Mexa gin e vermute com bastante gelo por 30 segundos.;Coe para a taça gelada.;Ponha a azeitona.|
Gim de cassis|high|#7a1b52,#d9809f|gin=45 ml,cassis=15 ml,siciliano|limao=20 ml de suco,gas=80 ml,gelo=1 copo|Junte gin, suco do limão e gelo e mexa.;Complete com água com gás.;Despeje o licor por cima, devagar.|
Moscow mule|cobre|#e6d59a,#fbf6e4|vodka=50 ml,gingerbeer|gingerale=120 ml,limao=0.5 un,gengibre=1 fatia?,gelo=1 copo|Encha a caneca de gelo.;Junte vodka e suco do limão.;Complete com ginger beer ou ginger ale e mexa de leve.|Com ginger beer fica mais picante.
Cosmopolitan|mart|#d43a58,#f08aa0|vodka=40 ml,laranjal=15 ml,s_cranberry=30 ml,limao=15 ml de suco,gelo=1 copo|Ponha tudo na coqueteleira com gelo.;Bata por 12 segundos.;Coe para a taça gelada.|
Sex on the beach|high|#e33d3d,#ffb13d|vodka=40 ml,pessegol=20 ml,s_laranja|laranja=40 ml,s_cranberry=40 ml,gelo=1 copo|Encha o copo de gelo.;Junte vodka, licor e suco de laranja e mexa.;Finalize com o cranberry por cima.|
Screwdriver|high|#ffa31a,#ffc55e|vodka=50 ml,s_laranja|laranja=100 ml,gelo=1 copo|Encha o copo de gelo.;Junte a vodka e o suco de laranja.;Mexa e sirva.|
Bloody Mary|high|#c42a18,#e8583a|vodka=45 ml,s_tomate=90 ml,siciliano|limao=15 ml de suco,ingles=2 gota,pimenta=2 gota?,sal=1 pitada,pimr=1 pitada?,salsao=1 ramo*,gelo=1 copo|Encha o copo de gelo e junte vodka, suco de tomate, suco do limão e os molhos.;Tempere com sal e pimenta-do-reino, mexa devagar e prove.|
Lagoa azul|high|#1c78dd,#8cc9f5|vodka=40 ml,blue=20 ml,soda=120 ml,limao=1 fatia?,gelo=1 copo|Encha o copo de gelo.;Junte vodka e curaçau.;Complete com o refrigerante de limão.|
Espresso martini|mart|#2f150b,#a8794f|vodka=50 ml,cafe_l=30 ml,cafe=30 ml,acucar=1 colher de chá?,gelo=1 copo|Prepare um café forte e deixe esfriar um pouco.;Bata tudo com gelo na coqueteleira, com força, por 15 segundos.;Coe para a taça: a espuma se forma sozinha.|
Black Russian|rocks|#24100a,#59301c|vodka=50 ml,cafe_l=20 ml,gelo=4 cubo|Ponha gelo no copo.;Junte as duas bebidas e mexa.|
White Russian|rocks|#3b1c10,#f3e6d2|vodka=50 ml,cafe_l=20 ml,creme|leite=30 ml,gelo=4 cubo|Mexa vodka e licor com gelo no copo.;Despeje o creme por cima, com a ajuda de uma colher.|
Whisky sour|rocks|#e8a23a,#f9e6b8|whisky=50 ml,siciliano|limao=25 ml de suco,acucar=2 colher de chá,ovo=20 ml?,gelo=1 copo|Dissolva o açúcar no suco do limão.;Bata tudo, com a clara se for usar, com gelo na coqueteleira por 15 segundos.;Coe para um copo com gelo novo.|A clara só dá espuma. Use a pasteurizada, de caixinha.
Old fashioned|rocks|#a6521a,#d88a3c|whisky=50 ml,acucar=1 colher de chá,bitter=2 gota,agua=1 colher de chá,laranja=1 fatia?,gelo=2 cubo|Dissolva o açúcar com a Angostura e a água.;Junte o gelo e o whisky e mexa por 20 segundos.;Finalize com a laranja.|
Manhattan|mart|#7c1f14,#b9502a|whisky=50 ml,rosso=20 ml,bitter=2 gota,gelo=1 copo|Mexa tudo com bastante gelo por 30 segundos.;Coe para a taça gelada.|
Highball de whisky|high|#e3a94c,#f7e3b4|whisky=50 ml,gas=150 ml,limao|siciliano=1 fatia?,gelo=1 copo|Encha o copo alto de gelo.;Junte o whisky e mexa.;Complete com água com gás bem gelada.|
Whisky com guaraná|high|#b8681c,#e8ae55|whisky=50 ml,guarana=150 ml,laranja=1 fatia?,gelo=1 copo|Encha o copo de gelo.;Junte o whisky e complete com guaraná.|
Whisky com água de coco|rocks|#dfc48a,#f4ead0|whisky=50 ml,aguacoco=100 ml,gelo=1 copo|Ponha gelo no copo.;Junte o whisky e a água de coco e mexa.|Congele a água de coco em cubos para não aguar.
Penicillin|rocks|#dc9b34,#f4d890|whisky=60 ml,siciliano|limao=20 ml de suco,mel=1 colher de sopa,gengibre=2 fatia,gelo=1 copo|Amasse o gengibre com o mel e o suco do limão na coqueteleira.;Junte whisky e gelo e bata bem.;Coe para um copo com gelo.|
Godfather|rocks|#a4501a,#d98a3a|whisky=45 ml,amaretto=20 ml,gelo=3 cubo|Ponha gelo no copo.;Junte as duas bebidas e mexa por 15 segundos.|
Amaretto sour|rocks|#e09034,#f8dfa8|amaretto=50 ml,siciliano|limao=25 ml de suco,ovo=20 ml?,gelo=1 copo|Bata tudo, com a clara se for usar, com gelo na coqueteleira por 15 segundos.;Coe para um copo com gelo novo.|
Sidecar|coupe|#d98a2c,#f3c879|conhaque=50 ml,laranjal=20 ml,siciliano|limao=20 ml de suco,gelo=1 copo|Bata tudo com gelo na coqueteleira por 12 segundos.;Coe para a taça gelada.|
Brandy Alexander|coupe|#8a5a3a,#e8cfb0|conhaque=30 ml,cacau_l|cafe_l=30 ml,creme=30 ml,noz|canela=1 pitada*,gelo=1 copo|Bata o conhaque, o licor e o creme com gelo na coqueteleira.;Coe para a taça gelada.;Polvilhe noz-moscada ou canela por cima.|O clássico leva licor de cacau. Com o de café também fica bom.
Aperol spritz|wine|#ff6f1a,#ffa84f|aperol=60 ml,espumante=90 ml,gas=30 ml,laranja=1 fatia?,gelo=1 copo|Encha a taça de gelo.;Junte o espumante e depois o Aperol.;Complete com água com gás e mexa uma vez.|
Americano|high|#b51c2b,#ec6a4a|campari=30 ml,rosso=30 ml,gas=60 ml,laranja=1 fatia?,gelo=1 copo|Ponha gelo, Campari e vermute no copo.;Complete com água com gás.|
Campari com laranja|high|#d3202c,#ff9f2e|campari=45 ml,s_laranja|laranja=110 ml,gelo=1 copo|Encha o copo de gelo e junte o Campari.;Despeje o suco devagar para manter as camadas.|
Mimosa|flute|#ffb02e,#ffd987|espumante=75 ml,s_laranja|laranja=75 ml|Ponha o suco bem gelado na taça.;Complete com o espumante, com a taça inclinada.|
Bellini|flute|#f8a878,#fcd9b4|espumante=100 ml,s_pessego=50 ml|Ponha o suco na taça.;Complete devagar com o espumante e mexa uma vez.|
Kir royal|flute|#7a1746,#d9708e|espumante=90 ml,cassis=10 ml|Ponha o licor no fundo da taça.;Complete com espumante gelado.|
Sangria|wine|#6d1030,#b32a48|tinto=150 ml,laranja=2 fatia,maca=0.25 un?,s_laranja=30 ml?,acucar=1 colher de chá,gas|soda=40 ml,gelo=0.5 copo|Pique as frutas e misture com açúcar, vinho e o suco de laranja.;Deixe na geladeira por 1 hora, se puder.;Junte gelo e o gás na hora de servir.|
Clericot|wine|#e8e08c,#f7f4cc|branco=150 ml,morango=3 un,uva=5 un?,kiwi=0.5 un?,laranja=1 fatia?,gas|soda=50 ml,gelo=0.5 copo|Pique as frutas e ponha na taça com gelo.;Junte o vinho branco gelado.;Complete com o gás.|
Kalimotxo|high|#4a0d18,#7f2230|tinto=120 ml,cola=120 ml,limao=1 fatia?,gelo=1 copo|Encha o copo de gelo.;Junte partes iguais de vinho e refrigerante.|
Quentão de vinho|mug|#6a0f2a,#9c2a40|tinto=200 ml,acucar=1 colher de sopa,canela=1 pitada,gengibre=2 fatia,laranja=1 fatia?|Leve tudo ao fogo baixo.;Esquente sem deixar ferver por uns 10 minutos.;Coe e sirva quente na caneca.|
Quentão|mug|#c77a2c,#e9b873|cachaca=80 ml,agua=80 ml,acucar=2 colher de sopa,gengibre=3 fatia,canela=1 pitada,limao=1 fatia?|Ferva a água com açúcar, gengibre, canela e limão por 10 minutos.;Desligue o fogo e só então junte a cachaça.;Coe e sirva quente na caneca.|Vapor de álcool pega fogo: junte a cachaça longe da chama.
Michelada|mug|#d9852a,#f3c04a|cerveja=350 ml,limao=1 un,sal=1 pitada,ingles=3 gota?,pimenta=3 gota?,gelo=0.5 copo|Passe limão na borda da caneca e encoste no sal.;Junte gelo, suco do limão e os molhos.;Complete com cerveja bem gelada.|
Panaché|mug|#f2c13a,#fbe9a8|cerveja=175 ml,soda=175 ml|Ponha o refrigerante gelado na caneca.;Complete com a cerveja, devagar.|
Irish coffee|mug|#2c140b,#f6ecd9|whisky=45 ml,cafe=120 ml,acucar=2 colher de chá,creme=30 ml|Dissolva o açúcar no café quente, na caneca.;Junte o whisky.;Despeje o creme por cima com uma colher, sem misturar.|
Café com licor irlandês|mug|#5b341f,#caa27c|cafe=120 ml,irlandes=40 ml|Passe o café e ponha na caneca.;Junte o licor e mexa.|
B-52|shot|#2c130a,#dcb888,#f2a33a|cafe_l=15 ml,irlandes=15 ml,laranjal=15 ml|Ponha o licor de café no copinho.;Com as costas de uma colher, despeje o irlandês por cima.;Repita com o de laranja para fazer três camadas.|
Milk-shake adulto|high|#c9a07a,#f3e2cc|irlandes=40 ml,sorvete=2 bola,leite=80 ml|Bata tudo no liquidificador até ficar cremoso.;Sirva na hora.|
Coco tropical|high|#f7cf46,#fdf0b4|coco_l=50 ml,s_abacaxi|abacaxi=120 ml,limao=0.5 un?,gelo=1 copo|Encha o copo de gelo.;Junte o rum de coco e o suco.;Finalize com limão e mexa.|
Fuzzy navel|high|#ffa733,#ffd18a|pessegol=50 ml,s_laranja|laranja=120 ml,gelo=1 copo|Encha o copo de gelo.;Junte o licor e o suco e mexa.|
Catuaba com guaraná|high|#7a1838,#c4577a|catuaba=100 ml,guarana=120 ml,limao=0.5 un?,gelo=1 copo|Encha o copo de gelo.;Junte a catuaba e o limão.;Complete com guaraná.|
Catuaba com maracujá|rocks|#a02a3a,#f0a030|catuaba=100 ml,maracuja=1 un,acucar=1 colher de chá,gelo=1 copo|Misture a polpa do maracujá com o açúcar no copo.;Junte gelo e catuaba e mexa.|
Gelo de menta|rocks|#1f9c5f,#a5dfc0|menta_l=30 ml,vodka=30 ml,soda=80 ml,gelo=1 copo|Ponha gelo no copo.;Junte vodka e licor e complete com o refrigerante.|
Licor de ervas com ginger ale|high|#6d5a24,#d9b45c|jager=40 ml,gingerale=140 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte o licor e o suco do limão.;Complete com ginger ale.|
Vodka com energético|high|#e0b52c,#f7e48c|vodka=50 ml,energetico=150 ml,limao=1 fatia?,gelo=1 copo|Encha o copo alto de gelo.;Junte a vodka.;Complete com o energético gelado e mexa uma vez.|
Gin tropical|wine|#f59a2a,#fcd583|gin=50 ml,energetico=150 ml,manga|maracuja=0.25 un,alecrim=1 ramo?,gelo=1 copo|Pique a fruta e ponha na taça com gelo.;Junte o gin.;Complete com energético e finalize com o alecrim.|
Whisky com energético|high|#c9862a,#f0c868|whisky=50 ml,energetico=150 ml,gelo=1 copo|Encha o copo de gelo e junte o whisky.;Complete com energético gelado.|Energético de coco ou melancia combina bem.
Energético com maracujá|high|#f2a41e,#f9dc7a|energetico=250 ml,maracuja=0.5 un,limao=0.5 un?,gelo=1 copo|Ponha a polpa do maracujá no copo com gelo.;Esprema o limão, se tiver.;Complete com o energético.|
Energético com melancia e hortelã|high|#ec4058,#f9a3a6|energetico=250 ml,melancia=1 fatia,hortela=5 folha?,gelo=1 copo|Amasse a melancia sem sementes no copo.;Junte gelo e hortelã.;Complete com o energético.|
Mojito sem álcool|high|#cbe5a8,#f0f8e2|limao=1 un,hortela=10 folha,acucar=2 colher de chá,gas|soda=180 ml,gelo=1 copo|Dissolva o açúcar no suco do limão.;Junte a hortelã e aperte de leve.;Encha de gelo e complete com o gás.|
Limonada suíça|high|#dfeaa6,#f8faea|limao=1 un,condensado=2 colher de sopa,agua=200 ml,gelo=1 copo|Corte o limão em quatro, com casca, sem o miolo.;Bata com água por 10 segundos, não mais.;Coe, volte ao liquidificador com o leite condensado e o gelo e bata.|
Pink lemonade|high|#e83a55,#f9aab2|siciliano|limao=1 un,morango=4 un,acucar=2 colher de chá,gas|agua=200 ml,gelo=1 copo|Amasse os morangos com o açúcar.;Junte o suco do limão e o gelo.;Complete com a água e mexa.|
Soda italiana de groselha|high|#d3173d,#f8b0b8|grenadine=30 ml,gas=200 ml,limao=1 fatia?,gelo=1 copo|Ponha a groselha no fundo do copo.;Encha de gelo.;Complete com água com gás e mexa ao beber.|
Shirley Temple|high|#d8243f,#f5d79a|gingerale|soda=200 ml,grenadine=15 ml,limao=0.5 un?,gelo=1 copo|Encha o copo de gelo e ponha o refrigerante.;Despeje a groselha devagar.|
Piña colada sem álcool|wine|#fbeba4,#fffbe9|s_abacaxi|abacaxi=150 ml,leitecoco=50 ml,condensado=1 colher de sopa?,gelo=1 copo|Bata tudo no liquidificador até ficar liso.;Sirva na taça.|
Suco de abacaxi com hortelã|high|#f3d548,#fbf0a8|abacaxi=3 fatia,hortela=8 folha,agua=150 ml,acucar=1 colher de chá?,gelo=1 copo|Bata o abacaxi com água, hortelã e açúcar no liquidificador.;Coe se quiser e sirva com gelo.|
Chá gelado de pêssego|high|#c9702a,#f2b970|cha=150 ml,s_pessego=80 ml,limao=1 fatia?,gelo=1 copo|Deixe o chá esfriar.;Misture com o suco de pêssego.;Sirva com bastante gelo.|
Chá gelado de limão|high|#b05e20,#e6ab5a|cha=220 ml,limao|siciliano=0.5 un,acucar|mel=2 colher de chá,gelo=1 copo|Adoce o chá ainda quente.;Espere esfriar e junte o limão.;Sirva com gelo.|
Café tônica|high|#2c130a,#ecd98c|cafe=50 ml,tonica=150 ml,laranja=1 fatia?,gelo=1 copo|Encha o copo de gelo e ponha a tônica.;Despeje o café devagar por cima.|
Café gelado cremoso|high|#6b3d22,#e6cba6|cafe=100 ml,leite=100 ml,condensado=2 colher de sopa,gelo=1 copo|Bata tudo no liquidificador por 20 segundos.;Sirva em copo alto.|
Vitamina de banana com mel|high|#f5dc8a,#fdf3cd|banana=1 un,leite=200 ml,mel=1 colher de sopa,canela=1 pitada?|Bata tudo no liquidificador.;Sirva gelada.|
Milk-shake de morango|high|#f0677a,#fbc6cc|morango=6 un,sorvete=2 bola,leite=100 ml|Bata o morango e o leite no liquidificador.;Junte o sorvete e bata só até misturar.|
Chocolate gelado|high|#5b3019,#b98a66|chocolate=2 colher de sopa,leite=200 ml,sorvete=1 bola?,acucar=1 colher de chá?,gelo=0.5 copo|Bata tudo no liquidificador.;Sirva na hora.|
Refresco de uva com limão|high|#4f1a62,#a65fb0|s_uva=120 ml,soda|gas=100 ml,limao=0.5 un,gelo=1 copo|Encha o copo de gelo.;Junte o suco de uva e o limão.;Complete com o gás.|
Água de coco com manga|high|#fbb63a,#fde6b0|aguacoco=200 ml,manga=0.5 un,hortela=4 folha?,gelo=1 copo|Bata a manga com a água de coco no liquidificador.;Sirva com gelo e hortelã.|
Laranja com gengibre e mel|high|#ff9d1c,#ffcf7a|s_laranja|laranja=200 ml,gengibre=1 fatia,mel=1 colher de chá,gelo=1 copo|Rale o gengibre e misture com o mel.;Junte o suco e o gelo e mexa.|
`+FR.join('\n')).trim().split('\n').map(l=>{
 // ingredientes usam "|" entre alternativas; por isso os campos são achados pelos passos
 const p=l.split('|'),n=p[0],g=p[1],c=p[2].split(','),[d,pais='']=p.pop().split('@'),s=p.pop().split(';');
 const it=p.slice(3).join('|').split(',').map(x=>{const[a,q]=x.split('='),en=q.endsWith('*'),op=en||q.endsWith('?'),[,k,u]=q.replace(/[?*]$/,'').match(/^([\d.]+) (.+)$/);return{a:a.split('|'),q:+k,u,op,en}});
 const i0=norm(n).replace(/[^a-z0-9]+/g,'-');return{id:IDV[i0]||i0,n,g,c,it,s,d,pais}});

// ---------- leitura do preparo: liga cada ingrediente ao passo em que ele entra ----------
// estrela: os 50 clássicos mais vendidos do mundo (Drinks International, 2026) e os mais conhecidos no Brasil
const FAMA=new Set(`caipirinha mojito gin-tonica negroni margarita moscow-mule caipiroska-de-limao aperol-spritz cuba-libre pina-colada sex-on-the-beach whisky-com-energetico vodka-com-energetico cosmopolitan espresso-martini negroni margarita old-fashioned dry-martini espresso-martini daiquiri aperol-spritz paloma whisky-sour manhattan amaretto-sour mojito gimlet bloody-mary americano moscow-mule bamboo zumbi boulevardier penicillin-simples pisco-sour clover-club french-75 mai-tai gin-fizz martini-de-maracuja gin-com-manjericao vodka-martini bee-s-knees vesper ultima-palavra aviao-de-papel caipirinha margarita-de-mezcal aviation negroni-sbagliato brandy-crusta milano-torino bramble campari-com-laranja coquetel-de-champanhe cuba-libre pina-colada east-8-hold-up vieux-carre bellini sidecar southside nu-e-famoso caipiroska-de-limao caipiroska-de-morango caipirinha-de-saque caipirinha-de-maracuja gin-tonica gin-tropical sex-on-the-beach cosmopolitan tequila-sunrise lagoa-azul long-island-iced-tea black-russian white-russian hi-fi irish-coffee b-52 mimosa kir-royal sangria clericot quentao quentao-de-vinho rabo-de-galo batida-de-coco batida-de-maracuja batida-de-morango vodka-com-energetico whisky-com-energetico whisky-com-cola tom-collins singapore-sling sazerac mint-julep dark-and-stormy hurricane frozen-margarita jorge-amado bombeirinho macunaima fitzgerald meia-de-seda caju-amigo maria-mole michelada espanhola capeta licor-de-ervas-com-energetico gummy cachaca-com-cola leite-de-onca tequila-com-sal-e-limao jelly-shot moscow-mule-com-espuma-de-gengibre hugo-spritz coquetel-de-frutas limonada-suica pink-lemonade vaca-preta mojito-sem-alcool pina-colada-sem-alcool shirley-temple arnold-palmer coquetel-de-frutas-sem-alcool chocolate-quente cappuccino milk-shake-de-morango milk-shake-de-chocolate soda-italiana-de-maca-verde quentao-de-uva-sem-alcool pimm-s-cup gibson negroni-branco jack-rose caipirinha-com-jambu pegu-club`.split(' '));
// de onde vem: as receitas novas dizem no fim da dica, depois de @; as antigas ficam aqui
for(const l of `México=margarita paloma michelada cantarito vampiro cafe-de-olla batanga tequila-sunrise brave-bull paloma-com-refrigerante-citrico chelada carajillo|Cuba=mojito daiquiri cuba-libre canchanchara hotel-nacional el-presidente mary-pickford daiquiri-do-hemingway|Porto Rico=pina-colada|Peru=pisco-sour chilcano|Chile=piscola terremoto|Argentina=fernet-com-cola|Itália=negroni americano aperol-spritz bellini negroni-sbagliato campari-com-laranja cardinale hugo-spritz limoncello-spritz milano-torino sgroppino affogato cappuccino cafe-shakerato cafe-corretto vento campari-spritz bicicletta select-spritz|Espanha=sangria tinto-de-verano agua-de-valencia rebujito kalimotxo barraquito|França=kir kir-royal french-75 sidecar boulevardier mimosa rosto-de-anjo pastis-a-francesa morte-a-tarde kir-bretao|Portugal=porto-tonico|Inglaterra=gin-tonica espresso-martini bramble vesper white-lady pimm-s-cup martini-de-maracuja pink-gin vesper hanky-panky|Irlanda=irish-coffee tipperary baby-guinness|Alemanha=gin-com-manjericao cerveja-de-trigo-com-limonada cerveja-de-trigo-com-banana submarino|Estados Unidos=old-fashioned manhattan mint-julep sazerac cosmopolitan whisky-sour tom-collins dry-martini mai-tai zumbi long-island-iced-tea moscow-mule vieux-carre hurricane penicillin-simples aviao-de-papel eggnog arnold-palmer shirley-temple gold-rush|Barbados=ponche-do-fazendeiro|Bahamas=bahama-mama|Bermudas=dark-and-stormy|Ilhas Virgens=painkiller|Malásia=jungle-bird|Martinica=ti-punch|Trinidad e Tobago=queen-s-park-swizzle trinidad-sour|Singapura=singapore-sling|Japão=highball-de-whisky highball-de-umeshu chuhai-de-limao japanese-slipper yuzu-highball matcha-latte-gelado bamboo|Coreia do Sul=soju-com-cerveja soju-com-leite-fermentado|Vietnã=cafe-vietnamita|Tailândia=cha-tailandes|Taiwan=cha-com-leite-e-bolinhas|Índia=lassi-de-manga chai-latte|Turquia=ayran|Líbano=arak-com-limonada|Bélgica=black-russian`.split('|')){const[p,x]=l.split('=');for(const i of x.split(' ')){const r=R.find(r=>r.id==i);if(r&&!r.pais)r.pais=p}}
const FO=new Map([...FAMA].map((x,i)=>[x,i]));
// outros nomes do mesmo drink: aparecem na receita e valem na busca
// só para a busca: o nome ao pé da letra, em português, sem mostrar na tela
const LIT=Object.fromEntries(`licor-de-ervas-com-energetico=jegerbomb iegerbomb yegerbomb|whisky-sour=whisky sauer uisque sour|old-fashioned=à moda antiga antiquado|moscow-mule=mula de moscou mosco|sex-on-the-beach=sexo na praia|bloody-mary=maria sangrenta|white-lady=dama branca|pink-lady=dama rosa|godfather=poderoso chefao padrinho|dark-and-stormy=escuro e tempestuoso|white-russian=russo branco|black-russian=russo preto negro|tequila-sunrise=nascer do sol|long-island-iced-tea=cha gelado de long island|irish-coffee=cafe irlandes|mint-julep=julep de menta hortela|gold-rush=corrida do ouro|painkiller=analgesico|blood-and-sand=sangue e areia|bee-s-knees=joelhos da abelha|hurricane=furacao|jungle-bird=passaro da selva|yellow-bird=passaro amarelo|screwdriver=chave de fenda|rusty-nail=prego enferrujado|lemon-drop=gota de limao|grasshopper=gafanhoto|stinger=ferrao|aviation=aviacao|bramble=amoreira espinheiro|sidecar=carona carrinho|mudslide=deslizamento de lama|snakebite=picada de cobra|salty-dog=cachorro salgado|greyhound=galgo|monkey-gland=glandula do macaco|golden-dream=sonho dourado|golden-cadillac=cadillac dourado|french-martini=martini frances|french-75=frances 75|fuzzy-navel=umbigo peludo|cable-car=bondinho|bay-breeze=brisa da baia|air-mail=correio aereo|red-velvet=veludo vermelho|suffering-bastard=bastardo sofredor|lion-s-tail=rabo de leao|hot-toddy=whisky quente com limao e mel|pimm-s-cup=copo de pimms|pegu-club=clube pegu|brave-bull=touro bravo|baby-guinness=mini guinness|new-york-sour=sour de nova york|whiskey-smash=whisky com limao e hortela|lava-flow=fluxo de lava|bosom-caresser=caricia|fitzgerald=gin sour com angostura|alabama-slammer=alabama|miami-vice=daiquiri com pina colada|eggnog=gemada|hanky-panky=travessura|ward-eight=distrito oito|siam-sunray=raio de sol do siao|milk-shake-adulto=milk shake com alcool|scofflaw=fora da lei|kentucky-buck=whisky com morango e gengibre|treacle=melaco|beton=concreto becherovka tonica|meladinha-de-kariri=kariri com mel e limao meladinha`.split('|').map(x=>x.split('=')));
const TB=Object.fromEntries(`meladinha-de-kariri=Kariri mel e limão|rose-de-paris=Rose de Paris|bolo-de-chocolate=Bolo de chocolate|bola-de-melao=Bola de melão|genebra-a-moda-antiga=Genebra à moda antiga|rakija-quente=Šumadija tea|sour-de-ameixa-dos-balcas=Sour de ameixa dos Bálcãs|tres-pontos-e-um-traco=Três pontos e um traço|bigodes-de-sata=Bigodes de satã|ressuscitador-numero-1=Ressuscitador número 1|exercito-e-marinha=Exército e marinha|seculo-vinte=Século vinte|beijo-da-viuva=Beijo da viúva|a-la-louisiane=À la Louisiane|presbiteriano=Presbiteriano|coquetel-japones=Coquetel japonês|corta-neblina=Corta-neblina|grogue-da-marinha=Grogue da marinha|saturno=Saturno|piloto-de-testes=Piloto de testes|iate-clube-das-bermudas=Iate clube das Bermudas|milho-com-oleo=Milho com óleo|rum-swizzle-das-bermudas=Rum swizzle das Bermudas|banana-suja=Banana suja|especial-de-havana=Especial de Havana|daiquiri-nuclear=Daiquiri nuclear|sino-da-divisao=Sino da divisão|pelotao-mexicano=Pelotão mexicano|meias-de-seda-mexicanas=Meias de seda mexicanas|agua-de-rancho=Água de rancho|leite-de-pantera=Leite de pantera|mourisca=Mourisca|papagaio=Papagaio|bola-de-neve=Bola de neve|pato-fofinho=Pato fofinho|fariseu=Fariseu|martini-do-cafe-da-manha=Martini do café da manhã|chute-do-cameron=Chute do Cameron|torta-de-maca-polonesa=Torta de maçã polonesa|cachorro-louco=Cachorro louco|leite-rosa-tailandes=Leite rosa tailandês|ponche-de-leite-com-bourbon=Ponche de leite com bourbon|shirley-maluca=Shirley maluca|flor-de-laranjeira=Flor de laranjeira|limao-lima-e-bitter=Limão, lima e bitter|cerveja-de-berlim-com-framboesa=Cerveja de Berlim com framboesa|limonada-indiana=Fresh lime soda e nimbu pani|soda-de-melao-com-sorvete=Melon cream soda|cassis-com-laranja=Cassis orange|chuhai-de-toranja=Grapefruit sour japonês|milhao-de-dolares=Milhão de dólares|dom-pedro=Dom Pedro|cafe-gelado-australiano=Iced coffee|transfusao=Transfusão|rum-quente-com-manteiga=Rum quente com manteiga|cafe-com-sal=Cà phê muối|cafe-vietnamita-com-ovo=Cà phê trứng|leite-dourado=Leite dourado|cha-de-menta-marroquino=Atay|melao-com-vinho=Melão com vinho|agua-de-tamarindo=Agua de tamarindo|vermute-batido-argentino=Vermute batido argentino|zumbi=Zumbi|penicillin-simples=Penicilina|martini-de-maracuja=Pornstar martini|gin-com-manjericao=Gin com manjericão|ultima-palavra=Última palavra|aviao-de-papel=Avião de papel|campari-com-laranja=Garibaldi|coquetel-de-champanhe=Coquetel de champanhe|nu-e-famoso=Nu e famoso|whisky-sour=Whiskey sour e Scotch sour|rosto-de-anjo=Rosto de anjo|cassino=Cassino|paraiso=Paraíso|lembre-do-maine=Lembre do Maine|conexao-francesa=Conexão francesa|pescoco-de-cavalo=Pescoço de cavalo|brisa-do-mar=Brisa do mar|havaiano-azul=Havaiano azul|lagoa-azul=Blue lagoon|ponche-do-fazendeiro=Ponche do fazendeiro|entre-lencois=Entre lençóis|cachaca-com-cola=Samba em Berlim|chelada=Cozumel|cola-com-groselha=Cola com groselha|cerveja-com-whisky=Cerveja com whisky|licor-de-ervas-com-energetico=Licor de ervas com energético|espumante-com-morango=Rossini|nascer-do-sol-sem-alcool=Virgin sunrise|vodka-com-cranberry=Cape Codder|chocolate-quente-com-conhaque=Choconhaque|gin-com-ginger-ale=Gin buck|amendoa-tostada=Amêndoa tostada|morte-a-tarde=Morte à tarde|quentao-de-vinho=Vinho quente|queda-do-missionario=Queda do missionário|ponche-da-primavera=Ponche da primavera|vodka-com-sabugueiro-e-pimenta=Vodka com sabugueiro e pimenta|kalimotxo=Calimocho, vinho com cola|panache=Shandy, cerveja com limonada|veludo-negro=Veludo negro|veludo-dourado=Black velvet com abacaxi|vaca-preta=Cola com sorvete|caipirinha-de-saque=Sakerinha|caipiroska-de-limao=Caipivodka|highball-de-whisky=Whisky com água com gás|soju-com-cerveja=Soju com cerveja|mary-sem-alcool=Mary sem álcool|pina-colada-sem-alcool=Virgin colada|mojito-sem-alcool=Virgin mojito|daiquiri-congelado=Daiquiri congelado|margarita-picante=Spicy margarita|margarita-azul=Blue margarita|conhaque-com-licor-de-cafe=Conhaque com licor de café|shot-green-tea=Green tea shot|martini-de-lichia=Lychee martini|ponche-de-pisco=Ponche de pisco|daiquiri-do-hemingway=Daiquiri do Hemingway|porto-tonico=Portonic|agua-de-valencia=Agua de Valencia|manhattan-perfeito=Manhattan perfeito|swizzle-de-chartreuse=Swizzle de Chartreuse|screwdriver=Vodka com laranja|cafe-com-laranja=Bumble coffee|licor-de-cafe-com-cola=Kahlúa com cola|jelly-shot=Shot de gelatina|dirty-martini=Martini sujo|submarino=Cerveja com Steinhäger|negroni-branco=Negroni branco|lua-azul=Lua azul|vento=Vento|pastis-com-groselha=Tomate|cerveja-de-trigo-com-limonada=Russ|cerveja-de-trigo-com-banana=Bananenweizen|cerveja-com-azeitona=Dirty beer|cha-com-leite-e-bolinhas=Boba, chá com leite e bolinhas|cha-verde-com-morango-e-bolinhas=Bubble tea de morango|umeshu-com-cha-verde=Umeshu com chá japonês|cafe-vietnamita=Cà phê sữa đá|cha-tailandes=Thai iced tea|highball-de-umeshu=Umeshu com gás|chuhai-de-limao=Lemon sour japonês|mula-nordica=Mula nórdica|kir-bretao=Kir bretão|sambuca-com-graos-de-cafe=Sambuca con la mosca|terere-com-limao-e-hortela=Tereré, mate gelado|gin-tonica-sem-alcool=GT zero|daiquiri-de-banana=Banana daiquiri|cafe-corretto=Caffè corretto|cerveja-diesel=Cerveja diesel|corpse-reviver=Ressuscitador número 2|dark-and-stormy=Dark and stormy|havaiano-azul-sem-alcool=Havaiano azul sem álcool`.split('|').map(x=>x.split('=')));
const CH={becher:'becherovka',kirsch:'kirsch',slivo:'aguardente',baijiu:'baijiu',madeira:'madeira',kvass:'kvass',beirao:'beirao|licor',ginja:'\\bginja',licovo:'licor de ovos|licor',pimdram:'licor',falernum:'falernum',makg:'makgeolli|bebida',x_melao:'xarope',x_alfar:'xarope',geleia_l:'geleia',cafesol:'soluvel',milhoroxo:'milho',passas:'passa',curcuma:'curcuma',marac_l:'licor',lichia_l:'licor',choc_l:'licor',geng_l:'licor',chag_l:'cha gelado',chag_p:'cha gelado',algodaod:'algodao',florc:'flor',jujuba:'minhoca',x_sicil:'xarope',x_cereja:'xarope',x_pemol:'xarope',x_docel:'xarope',x_salgado:'xarope',cach_sab:'cachaca',fogop:'licor',umeshu:'vinho de ameixa',pastis:'pastis',arak:'arak',southern:'licor',ginsem:'\\bgin\\b',fiero:'aperitivo',cervtrigo:'cerveja',cervipa:'cerveja',chopv:'chope',ervam:'\\berva',graoc:'graos',salmoura:'agua da azeitona|salmoura',cebolinha:'cebolinha',jambu:'jambu',agave:'agave',x_tanger:'xarope',tapioca:'bolinhas',guaranat:'guarana',s_acerola:'acerola',s_graviola:'graviola',caldo:'caldo',espuma:'espuma',benedictine:'benedictine',melao_l:'licor',xerez:'xerez',mamao:'mamao',abacate:'abacate',gelatina:'gelatina',ovoi:'\\bovo\\b',limao:'limao|limoes',siciliano:'limao',gelo:'gelo|cubos',gelo_coco:'gelo',gelo_sab:'gelo',acucar:'acucar|adoce',sal:'\\bsal\\b',agua:'agua(?! com gas| de coco)',gas:'agua com gas|o gas|com gas',soda:'refrigerante|o gas|soda',cola:'refrigerante|cola',fanta:'refrigerante',fantauva:'refrigerante',citrus:'refrigerante',tonica:'tonica',gingerale:'ginger|refrigerante',guarana:'guarana(?! em po)',tubaina:'refrigerante',s_laranja:'suco(?! do limao)|laranja',laranja:'laranja|suco(?! do limao)',s_abacaxi:'suco|abacaxi',s_cranberry:'cranberry',s_uva:'suco de uva',s_tomate:'tomate',s_pessego:'suco',s_maca:'suco',whisky:'whisky',whiskymel:'whisky',laranjal:'licor|laranja por cima|de laranja para',cafe_l:'licor de cafe|licor',irlandes:'licor|irlandes',pessegol:'licor',menta_l:'licor',cassis:'licor',jager:'licor',l43:'licor',cacau_l:'licor',amaretto:'amaretto',blue:'curacau',coco_l:'rum',rumouro:'rum',rosso:'vermute',bianco:'vermute',seco:'vermute',bitter:'angostura',tinto:'vinho',branco:'vinho',grenadine:'groselha',x_maca:'xarope',x_blue:'xarope',x_gengibre:'xarope',x_morango:'xarope',condensado:'leite condensado|condensado',leite:'leite(?! condensado| de\\b| em\\b)',creme:'creme',leitecoco:'leite de coco',cha:'\\bcha\\b',mate:'mate',hibisco:'\\bcha\\b',ovo:'\\bclara\\b',ingles:'molho',pimenta:'molho',ice:'bebida ice|\\bice\\b',yakult:'fermentado',ninho:'leite em po',avela:'avela',halls:'balas',acai:'acai',chili:'\\bsal\\b',prosa:'pimenta-rosa',guarana_po:'guarana em po',hortela:'hortela',cafe:'cafe',rumescuro:'rum',mezcal:'mezcal',pisco:'pisco',steinhager:'steinhager',amora_l:'licor',limoncello:'limoncello',flor_s:'licor',maras:'maraschino',avela_l:'licor',drambuie:'licor',galliano:'licor',absinto:'absinto',lillet:'aperitivo',porto:'porto',cervpreta:'cerveja',cervsem:'cerveja',espsem:'espumante',pronto:'coquetel pronto',gingerbeer:'ginger',cajuina:'cajuina',s_caju:'suco de caju',s_maracuja:'suco',s_tangerina:'tangerina',tangerina:'tangerina',s_toranja:'toranja',s_manga:'suco',s_goiaba:'suco',x_fv:'xarope',x_maracuja:'xarope',x_coco:'xarope',x_capim:'xarope',x_baunilha:'xarope',x_orgeat:'xarope',x_caramelo:'xarope',baunilha:'baunilha',achoc:'achocolatado',docel:'doce de leite',cereja_c:'cereja',noz:'noz-moscada',pimr:'pimenta-do-reino',cocoral:'coco ralado',anis:'anis',siciliano:'lim(ao|oes)',jurubeba:'jurubeba',tubaina:'tubaina',chartreuse:'chartreuse',damasco_l:'licor',cereja_l:'licor',jurupinga:'jurupinga',rose:'vinho rose',cha_v:'\\bcha\\b',camomila:'camomila',bombom:'bombo',amendoim:'amendoim',geleia:'geleia',pimentad:'pimenta(?!-)',s_po:'suco em po',chocolate:'chocolate',salsao:'salsao',limacravo:'lim(ao|oes)'};
const BEBE='vodka cachaca gin rum rumouro tequila whisky whiskymel conhaque sake soju pisco mezcal rumescuro tiquira cach_sab genebra shochu'.split(' '),FRUTA=new Set(CATS.c.Frutas);
const RX={},rx=i=>RX[i]??=new RegExp(CH[i]||norm(I[i]?.n||i).split(' ')[0]);
const casa=(t,x)=>(t.a||[]).some(i=>{if(rx(i).test(x))return true;return BEBE.includes(i)&&/\ba bebida\b/.test(x)||FRUTA.has(i)&&/\bfrutas?\b/.test(x)})||(t.n&&x.includes(norm(t.n).split(' ')[0]));
const etapas=r=>{if(Array.isArray(r.pk)&&r.pk.length==r.it.length)return{q:r.s.map((x,k)=>r.it.filter((t,i)=>r.pk[i]==k)),sobra:[]};
 const xs=r.s.map(x=>norm(x).replace(/sem gelo/g,'')),q=xs.map(()=>[]),sobra=[],nome=(t,x)=>(t.a||[]).some(i=>{const n=norm(I[i]?.n||'');return n.includes(' ')&&x.includes(n)});
 for(const t of r.it){let k=xs.findIndex(x=>nome(t,x));if(k<0)k=xs.findIndex(x=>casa(t,x));const g=xs.findIndex(x=>/\btudo\b|as (duas|tres)( bebidas)?|partes iguais|as bebidas|o resto|os dois/.test(x));if(k<0)k=g;if(k<0)sobra.push(t);else q[k].push(t)}
 return{q,sobra}};
// ---------- enfeite: o que é só para ficar bonito não conta na hora de dizer se dá para fazer ----------
const CITR=new Set('limao siciliano laranja tangerina toranja limacravo maca macav'.split(' '));
const marcaEnfeite=r=>{const xs=r.s.map(norm);if(/fogo|ferva/.test(xs.join(' ')))return r;const{sobra}=etapas(r);
 for(const t of r.it){const a=t.a[0],x=xs.find(x=>casa(t,x)),citro=CITR.has(a);
  if(/^(alecrim|tomilho|salsao)$/.test(a)&&t.u=='ramo'||a=='azeitona'&&t.u=='un'||t.u=='fatia'&&t.q<=1&&citro&&!/amasse/.test(x||'')
   ||t.op&&!(t.u=='un'&&citro)&&(sobra.includes(t)?!/^(ml|un|colher)/.test(t.u):x&&/finalize|enfeite|polvilhe|decore|borda|sirva com gelo e hortela/.test(x)))t.en=t.op=true}return r};
R.forEach(marcaEnfeite);
