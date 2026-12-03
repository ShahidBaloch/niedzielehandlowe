// Google Analytics 4 – loads only on the live domain (never on localhost, workers.dev or preview URLs).
// Kept as a same-origin file so the CSP (script-src 'self' + googletagmanager.com) allows it without a hash.
if (location.hostname === 'niedzielehandlowe.com.pl' || location.hostname === 'www.niedzielehandlowe.com.pl') {
  var GA_ID = 'G-TQX4XGHH2C';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID);
  var ga = document.createElement('script');
  ga.async = true;
  ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(ga);
}
