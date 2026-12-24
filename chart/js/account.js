// Google sign-in (Firebase Authentication) and the visitor's birth data kept in their account
// (Firestore users/{uid}), so it follows them to any device.
// Firebase is downloaded only when the visitor taps sign-in, or when they signed in before on this
// device; pages never wait for it. Firestore is used through its REST API (no extra SDK download).
//
// The header button .acct-btn opens the account panel (sign in, or the signed-in account with sign out
// and delete); the site shows no other sign-in prompts. Any element with data-acct="signin" starts sign-in. Events on window: 'emy-acct' when the signed-in state
// changes (detail: {user}), 'emy-me' (from me.js) when the saved birth data changes.
import { firebaseConfig } from './firebase-config.js';
import { getMe, setMe, clearMe } from './me.js';

const SDK = 'https://www.gstatic.com/firebasejs/13.4.0/';
const FLAG = 'emy-signed';          // {name, email, photo} of the account signed in on this device
const LANG = document.documentElement.lang || 'ar';
const DOC = (uid) => `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/users/${uid}`;

const TEXTS = {
  ar: {
    account: 'الحساب', title: 'تسجيل الدخول', google: 'المتابعة باستخدام Google', privacy: 'سياسة الخصوصية',
    signOut: 'تسجيل الخروج', delete: 'حذف الحساب',
    confirmDelete: 'هل تريد حذف حسابك وجميع بياناتك نهائياً؟',
    deleted: 'تم حذف الحساب.', signedOut: 'تم تسجيل الخروج.', welcome: 'تم تسجيل الدخول.',
    error: 'تعذّر تسجيل الدخول. حاول مرة أخرى.',
    popup: 'منع المتصفح نافذة تسجيل الدخول. اسمح بالنوافذ المنبثقة ثم حاول مرة أخرى.',
    again: 'اضغط «المتابعة باستخدام Google» مرة أخرى.',
    offline: 'تعذّر الاتصال. تحقق من الإنترنت ثم حاول مرة أخرى.',
    inApp: 'تسجيل الدخول باستخدام Google غير متاح داخل متصفح تيك توك وإنستغرام. افتح الصفحة في Safari أو Chrome.',
    copy: 'نسخ الرابط', copied: 'تم نسخ الرابط.', loading: 'جارٍ التحميل…',
  },
  en: {
    account: 'Account', title: 'Sign in', google: 'Continue with Google', privacy: 'Privacy policy',
    signOut: 'Sign out', delete: 'Delete account',
    confirmDelete: 'Delete your account and all your data permanently?',
    deleted: 'Your account was deleted.', signedOut: 'You are signed out.', welcome: 'You are signed in.',
    error: 'Sign-in failed. Please try again.',
    popup: 'Your browser blocked the sign-in window. Allow pop-ups and try again.',
    again: 'Tap “Continue with Google” again.',
    offline: 'Connection failed. Check your internet and try again.',
    inApp: 'Google sign-in is not available in the TikTok or Instagram browser. Open this page in Safari or Chrome.',
    copy: 'Copy link', copied: 'Link copied.', loading: 'Loading…',
  },
  es: {
    account: 'Cuenta', title: 'Iniciar sesión', google: 'Continuar con Google', privacy: 'Política de privacidad',
    signOut: 'Cerrar sesión', delete: 'Eliminar cuenta',
    confirmDelete: '¿Eliminar tu cuenta y todos tus datos de forma permanente?',
    deleted: 'Se eliminó tu cuenta.', signedOut: 'Has cerrado sesión.', welcome: 'Has iniciado sesión.',
    error: 'No se pudo iniciar sesión. Inténtalo de nuevo.',
    popup: 'Tu navegador bloqueó la ventana de inicio de sesión. Permite las ventanas emergentes e inténtalo de nuevo.',
    again: 'Toca «Continuar con Google» otra vez.',
    offline: 'No hay conexión. Revisa tu internet e inténtalo de nuevo.',
    inApp: 'El inicio de sesión con Google no está disponible en el navegador de TikTok o Instagram. Abre esta página en Safari o Chrome.',
    copy: 'Copiar enlace', copied: 'Enlace copiado.', loading: 'Cargando…',
  },
  fr: {
    account: 'Compte', title: 'Connexion', google: 'Continuer avec Google', privacy: 'Politique de confidentialité',
    signOut: 'Se déconnecter', delete: 'Supprimer le compte',
    confirmDelete: 'Supprimer définitivement votre compte et toutes vos données\u00a0?',
    deleted: 'Votre compte a été supprimé.', signedOut: 'Vous êtes déconnecté.', welcome: 'Vous êtes connecté.',
    error: 'La connexion a échoué. Réessayez.',
    popup: 'Votre navigateur a bloqué la fenêtre de connexion. Autorisez les fenêtres pop-up et réessayez.',
    again: 'Touchez «\u00a0Continuer avec Google\u00a0» à nouveau.',
    offline: 'Échec de la connexion. Vérifiez internet et réessayez.',
    inApp: 'La connexion Google n’est pas disponible dans le navigateur de TikTok ou d’Instagram. Ouvrez cette page dans Safari ou Chrome.',
    copy: 'Copier le lien', copied: 'Lien copié.', loading: 'Chargement…',
  },
  pt: {
    account: 'Minha conta', title: 'Entrar', google: 'Continuar com o Google', privacy: 'Política de privacidade',
    signOut: 'Sair', delete: 'Excluir a conta',
    confirmDelete: 'Excluir de vez a sua conta e todos os seus dados?',
    deleted: 'A sua conta foi excluída.', signedOut: 'Você saiu da conta.', welcome: 'Você entrou na conta.',
    error: 'Não foi possível entrar. Tente de novo.',
    popup: 'O navegador bloqueou a janela de login. Permita pop-ups e tente de novo.',
    again: 'Toque em “Continuar com o Google” de novo.',
    offline: 'Falha na conexão. Verifique a internet e tente de novo.',
    inApp: 'O login com o Google não está disponível no navegador do TikTok ou do Instagram. Abra esta página no Safari ou no Chrome.',
    copy: 'Copiar o link', copied: 'Link copiado.', loading: 'Carregando…',
  },
  de: {
    account: 'Mein Konto', title: 'Anmelden', google: 'Weiter mit Google', privacy: 'Datenschutzerklärung',
    signOut: 'Abmelden', delete: 'Konto löschen',
    confirmDelete: 'Dein Konto und alle deine Daten endgültig löschen?',
    deleted: 'Dein Konto wurde gelöscht.', signedOut: 'Du bist abgemeldet.', welcome: 'Du bist angemeldet.',
    error: 'Die Anmeldung ist fehlgeschlagen. Versuch es noch einmal.',
    popup: 'Dein Browser hat das Anmeldefenster blockiert. Erlaube Pop-ups und versuch es noch einmal.',
    again: 'Tippe noch einmal auf „Weiter mit Google“.',
    offline: 'Keine Verbindung. Prüfe dein Internet und versuch es noch einmal.',
    inApp: 'Die Anmeldung mit Google ist im Browser von TikTok oder Instagram nicht möglich. Öffne diese Seite in Safari oder Chrome.',
    copy: 'Link kopieren', copied: 'Link kopiert.', loading: 'Wird geladen…',
  },
  tr: {
    account: 'Hesabım', title: 'Giriş yap', google: 'Google ile devam et', privacy: 'Gizlilik politikası',
    signOut: 'Çıkış yap', delete: 'Hesabı sil',
    confirmDelete: 'Hesabın ve tüm verilerin kalıcı olarak silinsin mi?',
    deleted: 'Hesabın silindi.', signedOut: 'Çıkış yaptın.', welcome: 'Giriş yaptın.',
    error: 'Giriş yapılamadı. Tekrar dene.',
    popup: 'Tarayıcın giriş penceresini engelledi. Açılır pencerelere izin verip tekrar dene.',
    again: '“Google ile devam et” düğmesine tekrar dokun.',
    offline: 'Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.',
    inApp: 'Google ile giriş TikTok veya Instagram tarayıcısında kullanılamıyor. Bu sayfayı Safari veya Chrome’da aç.',
    copy: 'Bağlantıyı kopyala', copied: 'Bağlantı kopyalandı.', loading: 'Yükleniyor…',
  },
  it: {
    account: 'Account', title: 'Accedi', google: 'Continua con Google', privacy: 'Informativa sulla privacy',
    signOut: 'Esci', delete: 'Elimina l’account',
    confirmDelete: 'Eliminare definitivamente il tuo account e tutti i tuoi dati?',
    deleted: 'Il tuo account è stato eliminato.', signedOut: 'Sei uscito dall’account.', welcome: 'Accesso effettuato.',
    error: 'Accesso non riuscito. Riprova.',
    popup: 'Il browser ha bloccato la finestra di accesso. Consenti i pop-up e riprova.',
    again: 'Tocca di nuovo “Continua con Google”.',
    offline: 'Connessione non riuscita. Controlla internet e riprova.',
    inApp: 'L’accesso con Google non è disponibile nel browser di TikTok o Instagram. Apri questa pagina in Safari o Chrome.',
    copy: 'Copia il link', copied: 'Link copiato.', loading: 'Caricamento…',
  },
  id: {
    account: 'Akunku', title: 'Masuk', google: 'Lanjutkan dengan Google', privacy: 'Kebijakan privasi',
    signOut: 'Keluar', delete: 'Hapus akun',
    confirmDelete: 'Hapus akun dan semua datamu secara permanen?',
    deleted: 'Akunmu sudah dihapus.', signedOut: 'Kamu sudah keluar.', welcome: 'Kamu sudah masuk.',
    error: 'Gagal masuk. Coba lagi.',
    popup: 'Browser memblokir jendela masuk. Izinkan pop-up lalu coba lagi.',
    again: 'Ketuk “Lanjutkan dengan Google” sekali lagi.',
    offline: 'Koneksi gagal. Periksa internetmu lalu coba lagi.',
    inApp: 'Masuk dengan Google tidak tersedia di browser TikTok atau Instagram. Buka halaman ini di Safari atau Chrome.',
    copy: 'Salin tautan', copied: 'Tautan disalin.', loading: 'Memuat…',
  },
  ru: {
    account: 'Аккаунт', title: 'Вход', google: 'Продолжить с Google', privacy: 'Политика конфиденциальности',
    signOut: 'Выйти', delete: 'Удалить аккаунт',
    confirmDelete: 'Удалить ваш аккаунт и все ваши данные навсегда?',
    deleted: 'Ваш аккаунт удалён.', signedOut: 'Вы вышли из аккаунта.', welcome: 'Вы вошли в аккаунт.',
    error: 'Не удалось войти. Попробуйте ещё раз.',
    popup: 'Браузер заблокировал окно входа. Разрешите всплывающие окна и попробуйте снова.',
    again: 'Нажмите «Продолжить с Google» ещё раз.',
    offline: 'Нет соединения. Проверьте интернет и попробуйте снова.',
    inApp: 'Вход через Google недоступен в браузере TikTok и Instagram. Откройте эту страницу в Safari или Chrome.',
    copy: 'Копировать ссылку', copied: 'Ссылка скопирована.', loading: 'Загрузка…',
  },
  zh: {
    account: '我的账户', title: '登录', google: '使用 Google 继续', privacy: '隐私政策',
    signOut: '退出登录', delete: '删除账户',
    confirmDelete: '确定要永久删除你的账户和所有数据吗？',
    deleted: '你的账户已删除。', signedOut: '你已退出登录。', welcome: '你已登录。',
    error: '登录失败，请重试。',
    popup: '浏览器拦截了登录窗口。请允许弹出窗口后重试。',
    again: '请再点一次“使用 Google 继续”。',
    offline: '连接失败。请检查网络后重试。',
    inApp: 'TikTok 和 Instagram 的内置浏览器不支持 Google 登录。请在 Safari 或 Chrome 中打开此页面。',
    copy: '复制链接', copied: '链接已复制。', loading: '加载中…',
  },
  ja: {
    account: 'マイページ', title: 'ログイン', google: 'Google で続ける', privacy: 'プライバシーポリシー',
    signOut: 'ログアウト', delete: 'アカウントを削除',
    confirmDelete: 'アカウントとすべてのデータを完全に削除しますか？',
    deleted: 'アカウントを削除しました。', signedOut: 'ログアウトしました。', welcome: 'ログインしました。',
    error: 'ログインできませんでした。もう一度お試しください。',
    popup: 'ブラウザがログイン画面をブロックしました。ポップアップを許可して、もう一度お試しください。',
    again: '「Google で続ける」をもう一度タップしてください。',
    offline: '接続できませんでした。インターネット接続を確認して、もう一度お試しください。',
    inApp: 'TikTok や Instagram のブラウザでは Google でログインできません。このページを Safari か Chrome で開いてください。',
    copy: 'リンクをコピー', copied: 'リンクをコピーしました。', loading: '読み込み中…',
  },
  hi: {
    account: 'मेरा खाता', title: 'साइन इन करें', google: 'Google के साथ जारी रखें', privacy: 'गोपनीयता नीति',
    signOut: 'साइन आउट करें', delete: 'खाता हटाएँ',
    confirmDelete: 'क्या आप अपना खाता और अपना सारा डेटा हमेशा के लिए हटाना चाहते हैं?',
    deleted: 'आपका खाता हटा दिया गया है।', signedOut: 'आप साइन आउट हो गए हैं।', welcome: 'आप साइन इन हो गए हैं।',
    error: 'साइन इन नहीं हो सका। फिर से कोशिश करें।',
    popup: 'ब्राउज़र ने साइन इन विंडो रोक दी। पॉप-अप की अनुमति दें और फिर से कोशिश करें।',
    again: '“Google के साथ जारी रखें” पर फिर से टैप करें।',
    offline: 'कनेक्शन नहीं हो सका। इंटरनेट जाँचें और फिर से कोशिश करें।',
    inApp: 'TikTok या Instagram के ब्राउज़र में Google से साइन इन उपलब्ध नहीं है। यह पेज Safari या Chrome में खोलें।',
    copy: 'लिंक कॉपी करें', copied: 'लिंक कॉपी हो गया।', loading: 'लोड हो रहा है…',
  },
  ko: {
    account: '계정', title: '로그인', google: 'Google로 계속하기', privacy: '개인정보 처리방침',
    signOut: '로그아웃', delete: '계정 삭제',
    confirmDelete: '계정과 모든 데이터를 영구 삭제할까요?',
    deleted: '계정이 삭제되었습니다.', signedOut: '로그아웃했습니다.', welcome: '로그인했습니다.',
    error: '로그인에 실패했습니다. 다시 시도해 주세요.',
    popup: '브라우저가 로그인 창을 차단했습니다. 팝업을 허용하고 다시 시도해 주세요.',
    again: '“Google로 계속하기”를 다시 눌러 주세요.',
    offline: '연결에 실패했습니다. 인터넷을 확인하고 다시 시도해 주세요.',
    inApp: 'TikTok이나 Instagram 브라우저에서는 Google 로그인을 사용할 수 없습니다. Safari나 Chrome에서 이 페이지를 열어 주세요.',
    copy: '링크 복사', copied: '링크를 복사했습니다.', loading: '불러오는 중…',
  },
  pl: {
    account: 'Konto', title: 'Logowanie', google: 'Kontynuuj przez Google', privacy: 'Polityka prywatności',
    signOut: 'Wyloguj się', delete: 'Usuń konto',
    confirmDelete: 'Usunąć na stałe konto i wszystkie dane?',
    deleted: 'Konto zostało usunięte.', signedOut: 'Wylogowano.', welcome: 'Zalogowano.',
    error: 'Logowanie nie powiodło się. Spróbuj ponownie.',
    popup: 'Przeglądarka zablokowała okno logowania. Zezwól na wyskakujące okna i spróbuj ponownie.',
    again: 'Dotknij ponownie „Kontynuuj przez Google”.',
    offline: 'Brak połączenia. Sprawdź internet i spróbuj ponownie.',
    inApp: 'Logowanie Google nie działa w przeglądarce TikToka ani Instagrama. Otwórz tę stronę w Safari lub Chrome.',
    copy: 'Kopiuj link', copied: 'Link skopiowany.', loading: 'Wczytywanie…',
  },
  vi: {
    account: 'Tài khoản', title: 'Đăng nhập', google: 'Tiếp tục với Google', privacy: 'Chính sách quyền riêng tư',
    signOut: 'Đăng xuất', delete: 'Xóa tài khoản',
    confirmDelete: 'Xóa vĩnh viễn tài khoản và toàn bộ dữ liệu?',
    deleted: 'Đã xóa tài khoản.', signedOut: 'Đã đăng xuất.', welcome: 'Đã đăng nhập.',
    error: 'Đăng nhập không thành công. Vui lòng thử lại.',
    popup: 'Trình duyệt đã chặn cửa sổ đăng nhập. Hãy cho phép cửa sổ bật lên rồi thử lại.',
    again: 'Chạm lại “Tiếp tục với Google”.',
    offline: 'Không có kết nối. Hãy kiểm tra mạng rồi thử lại.',
    inApp: 'Đăng nhập Google không hoạt động trong trình duyệt của TikTok hay Instagram. Hãy mở trang bằng Safari hoặc Chrome.',
    copy: 'Chép liên kết', copied: 'Đã chép liên kết.', loading: 'Đang tải…',
  },
};
const T = TEXTS[LANG] || TEXTS.en;
const up = /\/(en|es|fr|pt|de|tr|it|id|ru|zh|ja|hi|ko|pl|vi)\//.test(location.pathname) ? '../' : '';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const readFlag = () => { try { return JSON.parse(localStorage.getItem(FLAG)); } catch { return null; } };
const writeFlag = (v) => { try { v ? localStorage.setItem(FLAG, JSON.stringify(v)) : localStorage.removeItem(FLAG); } catch { /* private mode */ } };

// Google refuses sign-in inside apps' built-in browsers (TikTok, Instagram, Facebook, Snapchat, Android web views)
export const inAppBrowser = () => /musical_ly|Bytedance|TikTok|Instagram|FBAN|FBAV|FB_IAB|Snapchat|Line\/|; wv\)/i.test(navigator.userAgent);

const G_LOGO = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.9 6.2C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C1 16.5 0 20.1 0 24s1 7.5 2.6 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.2 1.5-5 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>';
export const googleButton = (label = T.google) =>
  `<button type="button" class="g-btn" data-acct="signin">${G_LOGO}<span>${esc(label)}</span></button>`;

// ---------------------------------------------------------------- Firebase

let fb = null;          // {auth, A} once loaded
let user = null;        // the signed-in Firebase user
let loading = null;

function loadFirebase() {
  if (!loading) {
    loading = Promise.all([import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js')]).then(([appMod, A]) => {
      const app = appMod.initializeApp(firebaseConfig);
      const auth = A.getAuth(app);
      auth.languageCode = LANG;
      fb = { auth, A };
      A.onAuthStateChanged(auth, (u) => { user = u; changed(u); });
      return fb;
    }).catch((err) => { loading = null; throw err; });
  }
  return loading;
}

async function firestore(method, body) {
  const token = await user.getIdToken();
  const res = await fetch(DOC(user.uid), {
    method,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`firestore ${method} ${res.status}`);
  return method === 'GET' ? res.json() : true;
}

async function push() {
  if (!user) return;
  const me = getMe();
  if (!me) return firestore('DELETE').catch(() => {});
  return firestore('PATCH', { fields: { me: { stringValue: JSON.stringify(me) }, lang: { stringValue: LANG },
    updated: { timestampValue: new Date().toISOString() } } }).catch((e) => console.warn(e));
}

// first sign-in on this device: the newer of the account's copy and this device's copy wins
async function pull() {
  const doc = await firestore('GET').catch(() => undefined);
  if (doc === undefined) return;
  let remote = null;
  try { remote = doc && JSON.parse(doc.fields.me.stringValue); } catch { remote = null; }
  const local = getMe();
  if (remote && (!local || (remote.at || 0) >= (local.at || 0))) setMe(remote, { from: 'account', at: remote.at });
  else if (local) await push();
}

function changed(u) {
  if (u) {
    writeFlag({ name: u.displayName || '', email: u.email || '', photo: u.photoURL || '' });
    pull();             // also on later visits: picks up changes made on another device
  } else {
    writeFlag(null);
  }
  paintButton();
  paintSheets();
  if (panel && !panel.hidden) paintPanel();
  window.dispatchEvent(new CustomEvent('emy-acct', { detail: { user: u } }));
}

export async function signIn() {
  if (inAppBrowser()) {
    const sheet = document.querySelector('.acct-box');
    if (sheet) paintSheets('inapp'); else openPanel('inapp');
    return;
  }
  // Safari opens the Google window only straight from the tap, so Google's code must already be here;
  // it is fetched when the panel opens or the invitation comes into view. If it is not, fetch it now
  // and, should the browser block the window, ask for a second tap.
  const cold = !fb;
  if (cold) toast(T.loading);
  try {
    const { auth, A } = fb || await loadFirebase();
    await A.signInWithPopup(auth, new A.GoogleAuthProvider());
    toast(T.welcome);
  } catch (err) {
    const code = err && err.code || '';
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') { toast(''); return; }
    if (code === 'auth/popup-blocked') toast(cold ? T.again : T.popup);
    else toast(code === 'auth/network-request-failed' || !code ? T.offline : T.error);
    console.warn(err);
  }
}

async function signOut() {
  const { auth, A } = await loadFirebase();
  await A.signOut(auth);
  toast(T.signedOut);
}

async function deleteAccount() {
  if (!confirm(T.confirmDelete)) return;
  try {
    const { auth, A } = await loadFirebase();
    await firestore('DELETE');
    try {
      await A.deleteUser(auth.currentUser);
    } catch (err) {
      if (err.code !== 'auth/requires-recent-login') throw err;
      await A.reauthenticateWithPopup(auth.currentUser, new A.GoogleAuthProvider());
      await A.deleteUser(auth.currentUser);
    }
    clearMe();
    writeFlag(null);
    paintButton();
    paintSheets();
    toast(T.deleted);
  } catch (err) {
    console.warn(err);
    toast(T.error);
  }
}

// ---------------------------------------------------------------- header button and panel

let panel = null;

function paintButton() {
  const f = readFlag();
  for (const btn of document.querySelectorAll('.acct-btn')) {
    btn.classList.toggle('in', !!f);
    const img = btn.querySelector('img');
    if (f && f.photo) {
      if (!img) btn.insertAdjacentHTML('beforeend', `<img alt="" referrerpolicy="no-referrer" src="${esc(f.photo)}">`);
      else if (img.src !== f.photo) img.src = f.photo;
    } else if (img) img.remove();
  }
}

// the account part: signed out (Google button), signed in (name, email, sign out, delete), or the
// notice for apps' built-in browsers. withPrivacy adds the privacy link (the header panel has no other).
function accountHTML(mode, withPrivacy) {
  const f = readFlag();
  const privacy = withPrivacy ? `<a class="acct-privacy" href="${up}privacy.html">${esc(T.privacy)}</a>` : '';
  if (mode === 'inapp') {
    return `<p class="acct-title">${esc(T.title)}</p><p class="acct-note warn">${esc(T.inApp)}</p>` +
      `<button type="button" class="acct-act" data-acct="copy">${esc(T.copy)}</button>${privacy}`;
  }
  if (f) {
    return `<div class="acct-who">${f.photo ? `<img alt="" referrerpolicy="no-referrer" src="${esc(f.photo)}">` : ''}` +
      `<div><b>${esc(f.name)}</b><small>${esc(f.email)}</small></div></div>` +
      `<button type="button" class="acct-act" data-acct="signout">${esc(T.signOut)}</button>` +
      `<button type="button" class="acct-act danger" data-acct="delete">${esc(T.delete)}</button>${privacy}`;
  }
  return `<p class="acct-title">${esc(T.title)}</p>${googleButton()}${privacy}`;
}

function paintPanel(mode) {
  panel.innerHTML = accountHTML(mode, true);
}

// the account page (account.html, the phone tab bar's last tab): <div class="acct-box">
function paintSheets(mode) {
  for (const el of document.querySelectorAll('.acct-box')) el.innerHTML = accountHTML(mode, false);
}

function openPanel(mode) {
  const btn = document.querySelector('header .acct-btn');
  if (!btn) return;
  if (!panel) {
    panel = document.createElement('div');
    panel.className = 'acct-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', T.account);
    btn.parentNode.insertBefore(panel, btn.nextSibling);
  }
  paintPanel(mode);
  panel.hidden = false;
  // the little pointer on top of the panel points at the person icon it came from
  const b = btn.getBoundingClientRect(), r = panel.getBoundingClientRect();
  panel.style.setProperty('--tip', `${Math.round(b.left + b.width / 2 - r.left)}px`);
  if (!readFlag() && mode !== 'inapp' && !inAppBrowser()) loadFirebase().catch(() => {});
  btn.setAttribute('aria-expanded', 'true');
}

function closePanel() {
  if (!panel || panel.hidden) return;
  panel.hidden = true;
  document.querySelector('header .acct-btn')?.setAttribute('aria-expanded', 'false');
}

let toastTimer = 0;
function toast(msg) {
  let el = document.querySelector('.acct-toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'acct-toast';
    el.setAttribute('role', 'status');
    document.body.appendChild(el);
  }
  clearTimeout(toastTimer);
  el.textContent = msg;
  el.hidden = !msg;
  if (msg) toastTimer = setTimeout(() => { el.hidden = true; }, 4500);
}

window.emyAcct = { signIn };

function init() {
  for (const btn of document.querySelectorAll('.acct-btn')) btn.setAttribute('aria-label', T.account);
  paintButton();
  paintSheets();
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.acct-btn');
    if (btn) { panel && !panel.hidden ? closePanel() : openPanel(); return; }
    const act = e.target.closest('[data-acct]');
    if (act) {
      const a = act.dataset.acct;
      if (a === 'signin') signIn();
      else if (a === 'signout') { closePanel(); signOut(); }
      else if (a === 'delete') { closePanel(); deleteAccount(); }
      else if (a === 'copy') {
        navigator.clipboard?.writeText(location.href).then(() => toast(T.copied), () => {});
      }
      return;
    }
    if (panel && !panel.hidden && !panel.contains(e.target)) closePanel();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePanel(); });
  // keep the account's copy up to date when the visitor saves or deletes their birth data
  window.addEventListener('emy-me', (e) => { if (user && e.detail?.from !== 'account') push(); });
  // signed in before on this device: restore the session quietly once the page is idle
  // signed in before on this device, or on the account page with the sign-in button: get Google's code
  // ready once the page is idle (restores the session; makes the first tap open Google's window at once)
  if (readFlag() || (document.querySelector('.acct-box') && !inAppBrowser())) {
    (window.requestIdleCallback || setTimeout)(() => loadFirebase().catch(() => {}), { timeout: 3000 });
  }
}

init();
