# Para o Claude

- Fale com o dono em português simples. Ele quer tudo em preto e branco, desenhos detalhados e a receita cabendo na tela sem rolar.
- Edite só `fonte/`. A raiz (`index.html`, `app.js`, `sw.js`...) é montada pela ação `publica o site` a cada push em `main`. Para ver antes: `cd fonte && npm install && npm run monta` (saída em `fonte/web`).
- Não mude o nome de receita nem o id de item que já existe: as marcações e favoritos das pessoas usam esses nomes.
- Enfeite leva `*` e não conta para "dá para fazer". Se bate, amassa ou coa, o passo tem que citar o utensílio (coqueteleira, liquidificador, socador, coador).
- Não copie garrafa, rótulo ou logotipo de marca real nos desenhos.
- APK: `fonte/apk/monta.sh` precisa da chave do dono (`chave-do-app.zip`, que ele guardou). Nunca suba a chave. Não use lambda no Java: o conversor não entende e o app fecha sozinho. A ação `testa o app` instala o APK num Android e deixa as telas no ramo `teste-telas`.
- A mesma página também roda como artefato do Claude, com `fonte/pronto` (usa `window.claude`).
- Receita nova: os desenhos e a animação saem sozinhos (copo, cor, ingredientes, passos). Item novo ganha um desenho genérico pela letra do catálogo; o ideal é fazer um próprio em `desenhos.js` (`UN`, `F`, `FORMA`). Decida também se entra em `FAMA` (estrela) e `TB` (outros nomes).
- Mostre ao dono antes de publicar: qualquer push em `main` muda o site no ar. Para prévia, mande `fonte/apk/assets/sem-internet.html`, que é a página inteira em um arquivo.
- Criar receita fica em `criar.js`: a pessoa escolhe o preparo pelo desenho e `passosCr` escreve os passos (guarda `mp`, o jeito, e `pk`, o passo de cada item). A quantidade inicial sai do que as receitas do site mais usam.
- Avisos: a pergunta de idade grava `bar-18` no aparelho; nos testes, grave antes para ela não aparecer.
- Menu: Receitas grande em cima e três quadros embaixo (Meu bar, O que beber agora, Quanto comprar). O dono pediu assim; não junte de novo em “Festa”.
- Preparo: `preparo()` em `motor.js` lê o texto de cada passo e devolve `vaso` (coqueteleira, panela, tábua...), `gesto` (soca, mexe, coa, borda) e o ícone `ic`. O gesto é desenhado sobre o copo da receita por `GESTO`, em `desenhos.js`. Passo com verbo novo precisa entrar em `gestoDe`.
- Parecidos: `PARE` (em `motor.js`) diz o que serve no lugar de cada item, do mais parecido para o menos. `trocas(r)` alimenta a aba “Dá com troca”, a ficha e a lista de compras. Nunca põe álcool onde não tinha. Item novo pede uma linha em `PARE`.
- Busca: `procuraR` (receitas) e `procura` (itens) aceitam várias palavras e erro de digitação. Apelidos ficam em `APELIDO`; rótulo que se procura pelo nome da casa, em `OUTRO`.
- Gelo, água, açúcar e sal (`BASE`) já vêm marcados e só gravam registro quando a pessoa desmarca.
