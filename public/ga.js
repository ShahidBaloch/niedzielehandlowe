// Consent Mode v2 defaults, then Google Analytics 4 and the AdSense tag helpers.
// Loads only on the live domain (never on localhost, workers.dev or preview URLs).
// Kept as a same-origin file so the CSP (script-src 'self' + Google hosts) allows it without a hash.
(function () {
  var host = location.hostname;
  if (host !== 'niedzielehandlowe.com.pl' && host !== 'www.niedzielehandlowe.com.pl') return;

  var GA_ID = 'G-TQX4XGHH2C';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };

  // Defaults stay denied until Google's certified CMP (Privacy & messaging) updates them.
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500
  });
  gtag('set', 'ads_data_redaction', true);
  gtag('js', new Date());
  gtag('config', GA_ID);

  var ga = document.createElement('script');
  ga.async = true;
  ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(ga);

  function wireConsentSettings() {
    var btn = document.getElementById('consent-settings');
    if (!btn) return;
    btn.addEventListener('click', function () {
      window.googlefc = window.googlefc || {};
      window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
      window.googlefc.callbackQueue.push(window.googlefc.showRevocationMessage);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireConsentSettings);
  else wireConsentSettings();
})();
