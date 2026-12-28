# O que tem no bar

Marque as bebidas que você tem em casa e veja o que dá para fazer, com o passo a passo.

- **Site:** https://darkgamer110.github.io/o-que-tem-no-bar/
- **App para Android:** https://darkgamer110.github.io/o-que-tem-no-bar/app/o-que-tem-no-bar.apk
- **iPhone e computador:** abra o site e use "Adicionar à Tela de Início" ou "Instalar".

## Como atualizar

O app abre o próprio site, então basta atualizar o site: o celular recebe a versão nova na próxima vez que abrir com internet. Não precisa instalar o APK de novo.

1. Mude os arquivos em `fonte/site/`. As receitas ficam em `dados.js`, uma por linha: `nome|copo|#cor1,#cor2|ingrediente=quantidade unidade,...|passo;passo|dica`. `?` marca opcional e `*` marca enfeite.
2. Rode `node build.mjs`, que junta tudo em `web/`.
3. Envie o conteúdo de `web/` para a raiz deste repositório. O GitHub publica em um ou dois minutos.

O APK só precisa ser refeito para mudar nome, ícone ou o que é do Android (`fonte/apk/`). A chave de assinatura não fica aqui: sem ela, uma versão nova do APK não instala por cima da antiga.

## O que fica salvo

O que cada pessoa marca e cria fica só no aparelho dela. Em "Levar meus dados" dá para copiar um código e colar em outro aparelho.

Bebidas com álcool são só para maiores de 18 anos. Se beber, não dirija.

Letra: Archivo, licença OFL (`archivo-LICENCA.txt`).
