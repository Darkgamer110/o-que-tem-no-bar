# Para o Claude

- Fale com o dono em português simples. Ele quer tudo em preto e branco, desenhos detalhados e a receita cabendo na tela sem rolar.
- Edite só `fonte/`. A raiz (`index.html`, `app.js`, `sw.js`...) é montada pela ação `publica o site` a cada push em `main`. Para ver antes: `cd fonte && npm install && npm run monta` (saída em `fonte/web`).
- Não mude o nome de receita nem o id de item que já existe: as marcações e favoritos das pessoas usam esses nomes.
- Enfeite leva `*` e não conta para "dá para fazer". Se bate, amassa ou coa, o passo tem que citar o utensílio (coqueteleira, liquidificador, socador, coador).
- Não copie garrafa, rótulo ou logotipo de marca real nos desenhos.
- APK: `fonte/apk/monta.sh` precisa da chave do dono (`chave-do-app.zip`, que ele guardou). Nunca suba a chave. Não use lambda no Java: o conversor não entende e o app fecha sozinho. A ação `testa o app` instala o APK num Android e deixa as telas no ramo `teste-telas`.
- A mesma página também roda como artefato do Claude, com `fonte/pronto` (usa `window.claude`).
- Receita nova: os desenhos e a animação saem sozinhos (copo, cor, ingredientes, passos). Item novo ganha um desenho genérico pela letra do catálogo; o ideal é fazer um próprio em `desenhos.js` (`UN`, `F`, `FORMA`). Decida também se entra em `FAMA` (estrela) e `TB` (outros nomes).
