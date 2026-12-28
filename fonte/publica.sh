#!/bin/sh
# Atualiza o site no ar: sh publica.sh "o que mudou"
set -e; cd "$(dirname "$0")"; R=/home/claude/o-que-tem-no-bar
node build.mjs; mkdir -p web/app
cp -R web/. "$R"/; mkdir -p "$R/fonte/site" "$R/fonte/web_extra" "$R/fonte/apk"
cp site/* "$R/fonte/site/"; cp web_extra/* "$R/fonte/web_extra/"; cp build.mjs publica.sh LEIA-ME.md "$R/fonte/"; cp LEIA-ME.md "$R/README.md"
cp -R apk/AndroidManifest.xml apk/monta.sh apk/res apk/src "$R/fonte/apk/"
cd "$R"; if git ls-files -o -c | grep -iE 'chave|senha|\.jks'; then echo "tem chave no meio, parei"; exit 1; fi
git add -A; git commit -qm "${1:-Atualiza o site}"; git push -u origin HEAD:main 2>&1 | tail -2
