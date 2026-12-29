package app.dustup.game;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Rect;
import android.media.AudioManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Vibrator;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.lang.reflect.InvocationHandler;
import java.lang.reflect.Method;
import java.lang.reflect.Proxy;
import java.util.Collections;
import java.util.List;

/** Dust-Up on a phone: one full-screen web view with the game in it, a save file, a buzz, and the clipboard.
    Built against an old android.jar, so anything newer than Android 6 is reached by name. */
public class MainActivity extends Activity {
    private static final String HOME = "file:///android_asset/";
    private WebView web;
    private volatile boolean playing;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        setVolumeControlStream(AudioManager.STREAM_MUSIC);
        drawUnderCamera();
        web = new WebView(this);
        web.setBackgroundColor(0xFF2B1230);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setHapticFeedbackEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setSupportZoom(false);
        s.setUseWideViewPort(true);
        s.setGeolocationEnabled(false);
        web.addJavascriptInterface(new Bridge(), "DustApp");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, String url) { return !url.startsWith(HOME); }
            /* called on Android 8 and later when the page's own process dies: start the page again */
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) { recreate(); return true; }
        });
        web.addOnLayoutChangeListener(new View.OnLayoutChangeListener() {
            @Override public void onLayoutChange(View v, int l, int t, int r, int b, int ol, int ot, int or, int ob) { guardEdge(); }
        });
        setContentView(web);
        listenForBack();
        web.loadUrl(HOME + "index.html");
    }

    @Override protected void onResume() {
        super.onResume();
        web.onResume();
        web.evaluateJavascript("window.dustShow && dustShow()", null);
        hideBars();
    }

    @Override protected void onPause() {
        web.evaluateJavascript("window.dustHide && dustHide()", null);
        web.onPause();
        super.onPause();
    }

    @Override protected void onDestroy() {
        if (web != null) web.destroy();
        super.onDestroy();
    }

    @Override public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if (focus) hideBars();
    }

    /* ---------- the back gesture: the game decides, and only the title screen lets go ---------- */
    @Override public void onBackPressed() { back(); }

    private void back() {
        web.evaluateJavascript("!!(window.dustBack && dustBack())", new ValueCallback<String>() {
            @Override public void onReceiveValue(String handled) { if (!"true".equals(handled)) moveTaskToBack(true); }
        });
    }

    /* Android 13 and later */
    private void listenForBack() {
        if (Build.VERSION.SDK_INT < 33) return;
        try {
            Class<?> callback = Class.forName("android.window.OnBackInvokedCallback");
            Object listener = Proxy.newProxyInstance(callback.getClassLoader(), new Class<?>[] { callback }, new InvocationHandler() {
                @Override public Object invoke(Object self, Method m, Object[] args) {
                    String name = m.getName();
                    if (name.equals("onBackInvoked")) back();
                    if (name.equals("hashCode")) return System.identityHashCode(self);
                    if (name.equals("equals")) return args != null && args.length == 1 && self == args[0];
                    if (name.equals("toString")) return "DustUpBack";
                    return null;
                }
            });
            Object dispatcher = Activity.class.getMethod("getOnBackInvokedDispatcher").invoke(this);
            Class.forName("android.window.OnBackInvokedDispatcher").getMethod("registerOnBackInvokedCallback", int.class, callback).invoke(dispatcher, 0, listener);
        } catch (Exception e) { /* then onBackPressed is used */ }
    }

    /* ---------- the whole screen ---------- */
    private void drawUnderCamera() {
        if (Build.VERSION.SDK_INT < 28) return;
        try {
            WindowManager.LayoutParams p = getWindow().getAttributes();
            WindowManager.LayoutParams.class.getField("layoutInDisplayCutoutMode").setInt(p, 1);
            getWindow().setAttributes(p);
        } catch (Exception e) { /* black bars beside the camera, nothing worse */ }
    }

    private void hideBars() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
        if (Build.VERSION.SDK_INT < 30) return;
        try {
            Object c = Window.class.getMethod("getInsetsController").invoke(getWindow());
            if (c == null) return;
            Class<?> k = Class.forName("android.view.WindowInsetsController");
            int bars = (Integer) Class.forName("android.view.WindowInsets$Type").getMethod("systemBars").invoke(null);
            k.getMethod("setSystemBarsBehavior", int.class).invoke(c, 2);
            k.getMethod("hide", int.class).invoke(c, bars);
        } catch (Exception e) { /* the older flags above still count */ }
    }

    /* While somebody is aiming, a pull that starts near the left edge belongs to the slingshot and not to the back gesture. */
    private void guardEdge() {
        if (Build.VERSION.SDK_INT < 29 || web == null) return;
        try {
            List<Rect> keep = playing ? Collections.singletonList(new Rect(0, 0, Math.round(web.getWidth() * 0.4f), web.getHeight())) : Collections.<Rect>emptyList();
            View.class.getMethod("setSystemGestureExclusionRects", List.class).invoke(web, keep);
        } catch (Exception e) { /* the gesture stays as it is */ }
    }

    /* ---------- what the page can ask for ---------- */
    private final class Bridge {
        /* one small file in the app's own private folder; nothing in the app itself ever holds progress */
        private final SharedPreferences store = getSharedPreferences("dustup", MODE_PRIVATE);

        @JavascriptInterface public String load() { return store.getString("save", ""); }
        @JavascriptInterface public void save(String s) { store.edit().putString("save", s).apply(); }
        /* the last save that was read without trouble, in case the other one is ever damaged */
        @JavascriptInterface public String loadSpare() { return store.getString("spare", ""); }
        @JavascriptInterface public void saveSpare(String s) { store.edit().putString("spare", s).apply(); }

        @JavascriptInterface public void playing(boolean on) {
            playing = on;
            runOnUiThread(new Runnable() { @Override public void run() { guardEdge(); } });
        }

        /* 8.4: this shell lets the page make sound without a touch first (setMediaPlaybackRequiresUserGesture(false), above), so the page starts the theme song with the title */
        @JavascriptInterface public boolean loud() { return true; }

        /* keeps the screen lit while a game is going on */
        @JavascriptInterface public void awake(final boolean on) {
            runOnUiThread(new Runnable() { @Override public void run() { if (web != null) web.setKeepScreenOn(on); } });
        }

        @JavascriptInterface public void buzz(String times) {
            Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
            if (v == null || !v.hasVibrator()) return;
            String[] t = times.split(",");
            if (t.length == 1) { v.vibrate(Math.max(1, Math.round(Float.parseFloat(t[0])))); return; }
            long[] p = new long[t.length + 1];
            for (int i = 0; i < t.length; i++) p[i + 1] = Math.max(1, Math.round(Float.parseFloat(t[i])));
            v.vibrate(p, -1);
        }

        @JavascriptInterface public boolean copy(String text) {
            try { ((ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newPlainText("Dust-Up", text)); return true; } catch (Exception e) { return false; }
        }

        @JavascriptInterface public String paste() {
            try {
                ClipData c = ((ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE)).getPrimaryClip();
                CharSequence t = c == null || c.getItemCount() == 0 ? null : c.getItemAt(0).coerceToText(MainActivity.this);
                return t == null ? "" : t.toString();
            } catch (Exception e) { return ""; }
        }
    }
}
