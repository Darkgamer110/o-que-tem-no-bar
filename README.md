# O que tem no bar

Marque as bebidas que você tem em casa e veja o que dá para fazer, com o passo a passo.

- **Site:** https://darkgamer110.github.io/o-que-tem-no-bar/
- **App para Android:** https://darkgamer110.github.io/o-que-tem-no-bar/app/o-que-tem-no-bar.apk
- **iPhone e computador:** abra o site e use "Adicionar à Tela de Início" ou "Instalar".

## Como atualizar

O app abre o próprio site. Mudou o site, mudou o app: não precisa instalar o APK de novo.

**Jeito mais fácil:** peça ao Claude, em qualquer conversa com o GitHub conectado: "atualiza o repositório o-que-tem-no-bar: ...".

**À mão, pelo navegador:**

1. Abra [`fonte/site/dados.js`](https://github.com/Darkgamer110/o-que-tem-no-bar/edit/main/fonte/site/dados.js).
2. Procure por `RECEITAS: cole` e cole a receita nova em uma linha só dela, logo abaixo de `const R=(`:

   ```
   Meu drink|high|#f0c040,#fcecb0|vodka=50 ml,limao=1 un,gelo=1 copo,hortela=3 folha*|Encha o copo de gelo.;Junte a vodka e o suco do limão e mexa.|Dica, se quiser.
   ```

   - Ordem: nome, copo, duas cores, ingredientes, passos (separados por `;`) e dica.
   - Copos: `rocks` baixo, `high` alto, `mart` taça de coquetel, `wine` taça grande, `flute` espumante, `mug` caneca, `shot` dose, `coupe`, `cobre`, `copao`.
   - `?` depois da quantidade é opcional e `*` é só enfeite. Os nomes aceitos estão em [`fonte/INGREDIENTES.md`](fonte/INGREDIENTES.md).
3. Toque em **Commit changes**. Em uns 2 minutos o site e o app estão atualizados.

O desenho do drink, a animação do preparo, o tempo, a força, o rendimento, os utensílios e a troca de copo saem sozinhos da receita. Para ficar certo, cite cada ingrediente nos passos e diga onde bater ("na coqueteleira", "no liquidificador").

**Ingrediente que ainda não existe:** no mesmo arquivo, ache a categoria (linhas com `# Frutas`, `# Refrigerantes`...) e ponha uma linha `nome_curto|Nome que aparece|#cor|letra|teor de álcool|`. A letra escolhe o desenho: `b` garrafa, `l` lata, `c` caixa, `f` fruta, `h` erva, `j` pote. Exemplo: `gengibirra|Gengibirra|#d8a850|l|0|`.

**Estrela de famosa e outros nomes do drink** são listas à parte no mesmo arquivo (`FAMA` e `TB`).

Se algo estiver escrito errado, nada vai para o ar: a aba **Actions** mostra a linha e o que arrumar.

## Quando o APK muda

Só para trocar nome, ícone ou algo do Android (`fonte/apk/`). Aumente o número da versão em `AndroidManifest.xml`, em `Principal.java` (`OQueTemNoBar/N`) e em `telas.js` (`APK_ATUAL`), monte com `fonte/apk/monta.sh` usando a chave de assinatura, que não fica aqui, e troque o arquivo em `app/`. Quem tem o app antigo vê no menu "Tem versão nova do app: baixar".

## O que fica salvo

O que cada pessoa marca e cria fica só no aparelho dela. Em "Levar meus dados" dá para copiar um código e colar em outro aparelho. Atualizar o site não apaga nada.

Bebidas com álcool são só para maiores de 18 anos. Se beber, não dirija.

Letra: Archivo, licença OFL (`archivo-LICENCA.txt`).
