'use strict';
/* gate.js — the catalog data ships encrypted (catalog-data.enc.js). This asks for the access code,
   decrypts the data in the browser, then loads the normal site scripts. Nothing is sent anywhere. */
(() => {
const E = window.CATALOG_ENC, STORE = 'acrubber-access';
const gate = document.getElementById('gate'), form = document.getElementById('gate-form');
const input = document.getElementById('gate-input'), button = document.getElementById('gate-submit'), status = document.getElementById('gate-status');
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const clean = v => String(v || '').replace(/\s+/g, '').toUpperCase();
const say = (text, bad = false) => { status.textContent = text; status.classList.toggle('bad', bad); };
const busy = on => { button.disabled = input.disabled = on; };

async function decrypt(code) {
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: bytes(E.salt), iterations: E.iter, hash: 'SHA-256' }, material, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  const zipped = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(E.iv) }, key, bytes(E.data));
  const text = await new Response(new Blob([zipped]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  return JSON.parse(text);
}
const load = src => new Promise((ok, fail) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => fail(new Error(src)); document.head.append(s); });

async function open(code, remembered = false) {
  busy(true); say('正在開啟型錄 · Opening the catalog…');
  let data;
  try { data = await decrypt(code); }
  catch {
    try { localStorage.removeItem(STORE); } catch {}
    busy(false); say(remembered ? '' : '密碼不正確，請再試一次。 Incorrect code — please try again.', !remembered);
    if (!remembered) { input.select(); } input.focus();
    return;
  }
  try { localStorage.setItem(STORE, code); } catch {}
  window.CATALOG_DATA = data;
  try { for (const src of ['i18n.js', 'app.js', 'experience.js', 'motion.js']) await load(src); }
  catch { busy(false); say('型錄載入失敗，請重新整理頁面。 Loading failed — please refresh.', true); return; }
  gate.remove();
}

if (!E || !window.crypto?.subtle || typeof DecompressionStream === 'undefined') {
  busy(true); say('此瀏覽器版本過舊，請改用最新版 Chrome、Edge 或 Safari。 Please use an up-to-date browser.', true); return;
}
form.addEventListener('submit', e => { e.preventDefault(); const code = clean(input.value); if (code) open(code); });
let saved = ''; try { saved = localStorage.getItem(STORE) || ''; } catch {}
if (saved) open(saved, true); else input.focus();
})();
