// Liga a app web às funções do iPhone. A app usa-as através de window.SobraNativo.
import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { LocalNotifications } from '@capacitor/local-notifications';
import { BiometricAuth } from '@aparajita/capacitor-biometric-auth';

const FILE = 'sobra-dados.json';
let pending, timer;

if (Capacitor.isNativePlatform()) window.SobraNativo = {
  // cópia em ficheiro, incluída na cópia de segurança do iPhone
  backup(json) {
    pending = json; clearTimeout(timer);
    timer = setTimeout(() => Filesystem.writeFile({ path: FILE, data: pending, directory: Directory.Library, encoding: Encoding.UTF8 }).catch(() => {}), 400);
  },
  async restore() {
    try { return (await Filesystem.readFile({ path: FILE, directory: Directory.Library, encoding: Encoding.UTF8 })).data; } catch { return null; }
  },
  async share(name, text) {
    const { uri } = await Filesystem.writeFile({ path: name, data: text, directory: Directory.Cache, encoding: Encoding.UTF8 });
    try { await Share.share({ files: [uri] }); } finally { Filesystem.deleteFile({ path: name, directory: Directory.Cache }).catch(() => {}); }
  },
  bars(dark) { SystemBars.setStyle({ style: dark ? SystemBarsStyle.Dark : SystemBarsStyle.Light }).catch(() => {}); },
  // strict: ao ligar a opção, o iPhone tem mesmo de ter código definido
  async auth(reason, cancelTitle, strict) {
    try {
      if (!strict && !(await BiometricAuth.checkBiometry()).deviceIsSecure) return true; // o código do iPhone foi retirado
      await BiometricAuth.authenticate({ reason, cancelTitle, allowDeviceCredential: true });
      return true;
    } catch { return false; }
  },
  onPause(f) { App.addListener('pause', f); },
  onResume(f) { App.addListener('resume', f); },
  async askNotify() {
    try { return (await LocalNotifications.requestPermissions()).display === 'granted'; } catch { return false; }
  },
  async remind(list) {
    try {
      const { notifications } = await LocalNotifications.getPending();
      if (notifications.length) await LocalNotifications.cancel({ notifications: notifications.map(({ id }) => ({ id })) });
      if (list.length) await LocalNotifications.schedule({ notifications: list.map((n, i) => ({ id: i + 1, title: 'Sobra', body: n.body, schedule: { at: n.at } })) });
    } catch {}
  },
};
