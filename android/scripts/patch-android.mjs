// Ajustes no projeto Android gerado pelo Capacitor (rodado no CI):
// 1. APPLICATION_ID do AdMob (ID de TESTE oficial do Google) no AndroidManifest
// 2. Ícones do app gerados a partir do icon.svg do Shekel
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const TEST_APP_ID = 'ca-app-pub-3940256099942544~3347511713';

const manifestPath = join(root, 'android/app/src/main/AndroidManifest.xml');
let manifest = readFileSync(manifestPath, 'utf8');
if (!manifest.includes('com.google.android.gms.ads.APPLICATION_ID')) {
  manifest = manifest.replace(
    '</application>',
    `        <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="${TEST_APP_ID}"/>\n    </application>`
  );
  writeFileSync(manifestPath, manifest);
  console.log('AdMob APPLICATION_ID (teste) inserido no AndroidManifest');
}

const svg = readFileSync(join(root, 'icon.svg'));
const densities = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
for (const [density, size] of Object.entries(densities)) {
  const dir = join(root, `android/app/src/main/res/mipmap-${density}`);
  mkdirSync(dir, { recursive: true });
  for (const name of ['ic_launcher.png', 'ic_launcher_round.png', 'ic_launcher_foreground.png']) {
    await sharp(svg, { density: 300 }).resize(size, size).png().toFile(join(dir, name));
  }
}
console.log('Ícones gerados a partir do icon.svg');
