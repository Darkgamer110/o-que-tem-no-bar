mkdir -p saida; P=io.github.darkgamer110.bar; T(){ adb exec-out screencap -p > "saida/$1.png"; adb shell dumpsys window | grep -m1 mCurrentFocus > "saida/$1-foco.txt"; }
tela(){ S=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); W=${S%x*}; H=${S#*x}; }
rede(){ adb shell svc wifi $1; adb shell svc data $1; }
# a pergunta de idade aparece na primeira abertura: toca em "Sim, tenho" pela posição (com desenho mexendo, o uiautomator não acha o botão) e espera a entrada animada
# o Android recém-ligado às vezes puxa a tela inicial por cima: se o app não estiver na frente, abre de novo
frente(){ for i in 1 2 3; do adb shell dumpsys window | grep mCurrentFocus | grep -q $P && return 0; echo "reabriu $1" >> saida/reabriu.txt; adb shell am start -W -n $P/.Principal; sleep 10; done; }
idade(){ adb shell input tap $((W*356/1000)) $((H*623/1000)); sleep 12; }
adb wait-for-device; adb shell settings put global hide_error_dialogs 1; sleep 40; adb logcat -c; tela
# 1) primeira abertura sem internet: usa a cópia de dentro do app
rede disable; sleep 6; adb install -r app/o-que-tem-no-bar.apk > saida/instala.txt 2>&1
adb shell am start -W -n $P/.Principal > saida/abre.txt; sleep 20; frente 1; T 0-idade; idade; T 1-sem-internet
adb shell input tap $((W/6)) $((H*3/4)); sleep 5; T 2-meu-bar-sem-internet
adb shell input tap $((W/2)) $((H*38/100)); sleep 3; T 3-marcou
# 2) com internet, o que foi marcado tem que continuar
rede enable; sleep 15; adb shell am force-stop $P; adb shell am start -W -n $P/.Principal; sleep 25; frente 2; T 4-com-internet
adb shell input tap $((W/2)) $((H/4)); sleep 5; T 5-receitas
adb shell input swipe $((W*3/4)) $((H*2/3)) $((W/6)) $((H*2/3)) 250; sleep 3; T 5b-arrastou
adb shell input keyevent 4; sleep 4; T 6-voltou-ao-menu
adb shell input keyevent 4; sleep 4; T 7-saiu-do-app
# 3) sem internet de novo, tema escuro e deitado
rede disable; sleep 5; adb shell am force-stop $P; adb shell cmd uimode night yes; adb shell am start -W -n $P/.Principal; sleep 15; T 8-sem-internet-escuro
adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 1; sleep 6; T 9-deitado
adb logcat -d | grep -E "FATAL|AndroidRuntime: |CONSOLE" | tail -30 > saida/erros.txt; adb shell dumpsys package com.google.android.webview | grep -m1 versionName > saida/webview.txt
exit 0
