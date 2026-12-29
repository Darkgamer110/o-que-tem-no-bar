mkdir -p saida; P=io.github.darkgamer110.bar
T(){ adb exec-out screencap -p > "saida/$1.png"; (adb shell dumpsys window | grep mCurrentFocus; adb shell pidof $P; adb shell dumpsys activity activities | grep -m3 "$P/") > "saida/$1-foco.txt"; }
adb wait-for-device; sleep 40
adb shell svc wifi disable; adb shell svc data disable; sleep 6
for v in v1 o-que-tem-no-bar; do
 adb uninstall $P > /dev/null 2>&1; adb install -r app/$v.apk > saida/$v-instala.txt 2>&1; sleep 3; adb logcat -c
 adb shell am start -W -n $P/.Principal > saida/$v-abre.txt; for s in 3 8 14 22; do sleep 5; T $v-$s; done
 adb logcat -d -v time | grep -iE "$P|chromium|cr_|WebView|ActivityManager|ActivityTaskManager|lowmemory|lmkd|FATAL|DEBUG  |ANR" | tail -250 > saida/$v-log.txt
 adb shell am start -W -n $P/.Principal > saida/$v-abre2.txt; sleep 15; T $v-segunda
done
adb shell cat /proc/meminfo | head -4 > saida/mem.txt; exit 0
