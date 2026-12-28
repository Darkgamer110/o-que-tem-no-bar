mkdir -p saida; P=io.github.darkgamer110.bar; T(){ adb exec-out screencap -p > "saida/$1.png"; }
R(){ adb logcat -d | grep -E "AndroidRuntime|chromium.*CONSOLE|FATAL" | tail -20 > "saida/$1.txt"; }
adb wait-for-device; adb logcat -c
# 1) primeira abertura sem internet: tem que usar a cópia de dentro do app
adb shell svc wifi disable; adb shell svc data disable; sleep 6
adb install -r app/o-que-tem-no-bar.apk | tee saida/instala.txt
adb shell am start -W -n $P/.Principal | tee saida/abre.txt; sleep 15; T 1-sem-internet; R 1
# 2) com internet
adb shell svc wifi enable; adb shell svc data enable; sleep 15; adb shell am force-stop $P; adb shell am start -W -n $P/.Principal; sleep 15; T 2-com-internet
S=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); W=${S%x*}; H=${S#*x}
adb shell input tap $((W/2)) $((H/4)); sleep 4; T 3-receitas
adb shell input keyevent 4; sleep 3; T 4-voltar
# 3) sem internet de novo: agora abre o que o site guardou
adb shell svc wifi disable; adb shell svc data disable; sleep 5; adb shell am force-stop $P; adb shell am start -W -n $P/.Principal; sleep 12; T 5-sem-internet-depois
adb shell cmd uimode night yes; sleep 5; T 6-escuro
adb shell input keyevent 4; sleep 3; adb shell dumpsys activity activities | grep -m1 mResumedActivity > saida/apos-voltar.txt; T 7-saiu
adb shell dumpsys package $P | grep -E "versionName|targetSdk" > saida/pacote.txt; adb shell dumpsys package com.google.android.webview | grep -m1 versionName > saida/webview.txt; R fim
exit 0
