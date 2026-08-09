package com.techserenia.orbitbills;

import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onBackPressed() {
        // If the WebView has page history (e.g. navigated between
        // signin/billing/admin pages), go back within the app first.
        // Only exit the app when there's nowhere left to go back to.
        WebView webView = this.getBridge().getWebView();
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
