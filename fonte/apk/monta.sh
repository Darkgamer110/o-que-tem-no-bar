#!/bin/sh
# Monta o APK: sh monta.sh   (precisa de java, aapt2, dalvik-exchange, zipalign, apksigner, sdk/android-34.jar e chave/)
set -e; cd "$(dirname "$0")"; AAPT2=${AAPT2:-aapt2}; J=sdk/android-34.jar; rm -rf out; mkdir -p out/res out/gen out/cls
$AAPT2 compile --dir res -o out/res.zip
$AAPT2 link -o out/base.apk -I $J --manifest AndroidManifest.xml --java out/gen -A assets --auto-add-overlay out/res.zip
javac -nowarn --release 8 -cp $J -d out/cls $(find src out/gen -name '*.java') 2>&1 | grep -v -i "warning\|JAVA_TOOL\|^$" || true
# o conversor não entende lambda: se aparecer um, o app fecha sozinho no celular
if grep -rl LambdaMetafactory out/cls; then echo 'tem lambda no código'; exit 1; fi
dalvik-exchange --dex --min-sdk-version=26 --output=out/classes.dex out/cls 2>&1 | grep -v JAVA_TOOL || true
(cd out && zip -q base.apk classes.dex); zipalign -f -p 4 out/base.apk out/alinhado.apk
apksigner sign --ks chave/chave.jks --ks-key-alias bar --ks-pass file:chave/senha.txt --out out/o-que-tem-no-bar.apk out/alinhado.apk 2>&1 | grep -v JAVA_TOOL || true
apksigner verify -v out/o-que-tem-no-bar.apk 2>&1 | grep -E "Verif|v[123] " 
