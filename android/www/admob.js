// Anúncios AdMob — IDs de TESTE oficiais do Google.
// No passo 2, trocar pelos IDs reais da conta AdMob do Luís.
(function () {
  var TEST_BANNER = 'ca-app-pub-3940256099942544/6300978111';
  var TEST_INTERSTITIAL = 'ca-app-pub-3940256099942544/1033173712';
  var MIN_INTERVAL_MS = 3 * 60 * 1000; // no máximo 1 intersticial a cada 3 min
  var MIN_TAB_SWITCHES = 4;            // e só depois de várias trocas de aba
  var lastShown = 0;
  var switches = 0;
  var AdMob = null;

  function plugin() {
    if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob) {
      return window.Capacitor.Plugins.AdMob;
    }
    return null;
  }

  async function prepareInterstitial() {
    try {
      await AdMob.prepareInterstitial({ adId: TEST_INTERSTITIAL, isTesting: true });
    } catch (e) { /* sem anúncio agora, segue o app */ }
  }

  async function init() {
    AdMob = plugin();
    if (!AdMob) return; // rodando no navegador/PWA: sem anúncios
    try {
      await AdMob.initialize({ initializeForTesting: true });
      await AdMob.showBanner({
        adId: TEST_BANNER,
        adSize: 'BANNER',
        position: 'BOTTOM_CENTER',
        margin: 0,
        isTesting: true
      });
      await prepareInterstitial();
    } catch (e) { /* anúncio nunca pode travar o app */ }
  }

  document.addEventListener('click', async function (ev) {
    var tab = ev.target.closest ? ev.target.closest('.nav-tab') : null;
    if (!tab || !AdMob) return;
    switches++;
    var now = Date.now();
    if (switches >= MIN_TAB_SWITCHES && now - lastShown >= MIN_INTERVAL_MS) {
      switches = 0;
      lastShown = now;
      try {
        await AdMob.showInterstitial();
        await prepareInterstitial();
      } catch (e) { /* segue sem anúncio */ }
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
