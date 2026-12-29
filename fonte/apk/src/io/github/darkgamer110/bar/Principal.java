package io.github.darkgamer110.bar;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;

/** Abre o site. Quando o site é atualizado, o app mostra a versão nova sozinho, sem instalar nada de novo. */
public class Principal extends Activity {
    static final String SITE = "https://darkgamer110.github.io/o-que-tem-no-bar/";
    static final int FOTO = 7;
    private WebView web;
    private ValueCallback<Uri[]> esperaFoto;
    private boolean reserva;

    @Override protected void onCreate(Bundle salvo) {
        super.onCreate(salvo);
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.fundo));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setTextZoom(Math.min(115, s.getTextZoom()));
        s.setUserAgentString(s.getUserAgentString() + " OQueTemNoBar/2");
        // com o app escondido, o celular pode tirar a força da página
        web.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, true);
        web.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        web.setWebViewClient(new Cliente());
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (esperaFoto != null) esperaFoto.onReceiveValue(null);
                esperaFoto = cb;
                try { startActivityForResult(p.createIntent(), FOTO); return true; }
                catch (ActivityNotFoundException e) { esperaFoto = null; return false; }
            }
        });
        setContentView(web);
        if (salvo == null || web.restoreState(salvo) == null) web.loadUrl(SITE);
    }

    private class Cliente extends WebViewClient {
        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            if (r.getUrl().toString().startsWith(SITE)) return false;
            try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (ActivityNotFoundException e) { /* sem app para abrir */ }
            return true;
        }
        @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) { if (r.isForMainFrame()) usaReserva(); }
        @Override public void onReceivedHttpError(WebView v, WebResourceRequest r, WebResourceResponse p) { if (r.isForMainFrame()) usaReserva(); }
        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { recreate(); return true; }
    }

    /** Sem internet na primeira abertura: usa a cópia que vem dentro do app, no mesmo endereço, para os dados serem os mesmos. */
    private void usaReserva() {
        if (reserva) return;
        reserva = true;
        web.post(new Runnable() { @Override public void run() {
            try (InputStream i = getAssets().open("sem-internet.html")) {
                ByteArrayOutputStream o = new ByteArrayOutputStream();
                byte[] b = new byte[16384];
                for (int n; (n = i.read(b)) > 0; ) o.write(b, 0, n);
                web.loadDataWithBaseURL(SITE, o.toString("UTF-8"), "text/html", "UTF-8", SITE);
            } catch (java.io.IOException e) { finish(); }
        } });
    }

    @Override protected void onActivityResult(int pedido, int resultado, Intent dados) {
        super.onActivityResult(pedido, resultado, dados);
        if (pedido != FOTO || esperaFoto == null) return;
        esperaFoto.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(resultado, dados));
        esperaFoto = null;
    }

    /** Voltar: fecha a janelinha aberta, depois volta uma tela e, no menu, sai do app. */
    @Override public void onBackPressed() {
        web.evaluateJavascript("(()=>{const d=document.querySelector('dialog[open]');if(d){d.close();return 1}return document.querySelector('main').dataset.v=='inicio'?2:0})()", new ValueCallback<String>() { @Override public void onReceiveValue(String r) {
            if ("1".equals(r)) return;
            if ("0".equals(r) && web.canGoBack()) web.goBack();
            else if ("0".equals(r)) web.evaluateJavascript("location.hash='inicio'", null);
            else moveTaskToBack(true);
        } });
    }

    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); if (!reserva) web.saveState(b); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onPause() { web.onPause(); super.onPause(); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
