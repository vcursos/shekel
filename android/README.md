# Shekel — app Android (Capacitor + AdMob)

Projeto Android do Shekel, sem alterar o PWA da raiz do repositório.

- `www/` — cópia do app web (Chart.js embutido, sem CDN; sem service worker)
- `www/admob.js` — banner embaixo + intersticial ocasional, com IDs de **teste** do Google
- `capacitor.config.json` — appId `com.vcursos.shekel` (não muda depois de publicado)
- `scripts/patch-android.mjs` — injeta o APPLICATION_ID do AdMob e gera os ícones do `icon.svg`

O build roda no GitHub Actions (`.github/workflows/android.yml`): gera APK de teste
instalável e AAB, publicados como Release `android-teste-v1`.

Próximo passo: conta AdMob do Luís e troca dos IDs de teste pelos reais.
