/* ============================================================
   PC-Doctor AI — Landing Page JavaScript
   Handles: bilingual toggle, modal, order generation,
            Telegram send, copy, FAQ accordion, scroll-reveal.
   ============================================================ */

'use strict';

/* ── Bilingual content dictionary ────────────────────────── */
const STRINGS = {
  /* navbar */
  'nav-features':  { am: 'ባህሪያት',       en: 'Features' },
  'nav-how':       { am: 'እንዴት ይሰራል',  en: 'How It Works' },
  'nav-pricing':   { am: 'ዋጋ',           en: 'Pricing' },
  'nav-faq':       { am: 'ጥያቄዎች',       en: 'FAQ' },
  'nav-download':  { am: '⬇ አውርድ',      en: '⬇ Download' },

  /* hero */
  'hero-badge':  { am: '🇪🇹 Made in Ethiopia · Windows 10/11 · AI-Powered',
                   en: '🇪🇹 Made in Ethiopia · Windows 10/11 · AI-Powered' },
  'hero-h1-1':   { am: 'በሰው ሰራሽ አስተውሎት የሚመራ',
                   en: 'AI-Powered PC Diagnostic' },
  'hero-h1-2':   { am: 'የኮምፒውተር ችግር መመርመሪያ',
                   en: '& Self-Healing Agent' },
  'hero-h1-3':   { am: 'እና ራስ-ሰር መጠገኛ',
                   en: 'for Windows' },
  'hero-sub':    { am: 'ያለ ቴክኒሺያን ፣ ያለ ኢንተርኔት — ኮምፒውተርዎን ይፈትሹ ፤ ችግሮቹን በራስ-ሰር ያስተካክሉ።',
                   en: 'No technician needed. No internet required. Scan, diagnose, and auto-fix your PC in minutes.' },
  'hero-dl-btn': { am: '⬇️ PC_Doctor_AI.exe አውርድ (ነፃ v1.0)',
                   en: '⬇️ Download PC_Doctor_AI.exe (Free v1.0)' },
  'hero-dl-note':{ am: 'Windows 10/11 · 47 MB · ምንም ምዝገባ አያስፈልግም',
                   en: 'Windows 10/11 · 47 MB · No registration required' },
  'hero-pro-btn':{ am: '🚀 PRO ይግዙ',  en: '🚀 Buy Pro Now' },
  'stat-1-num':  { am: '6',    en: '6' },
  'stat-1-lbl':  { am: 'ምርመራ ነጥቦች',  en: 'Scan Checkpoints' },
  'stat-2-num':  { am: '100%', en: '100%' },
  'stat-2-lbl':  { am: 'ያለ ምላሽ',      en: 'Zero-Prompt' },
  'stat-3-num':  { am: 'Offline', en: 'Offline' },
  'stat-3-lbl':  { am: 'ያለ ኢንተርኔት',  en: 'Works without internet' },

  /* features */
  'sec-features-lbl':  { am: 'ምን ያደርጋል',  en: 'What It Does' },
  'sec-features-title':{ am: 'ሁሉም በአንድ ቦታ — ሰፊ የሥርዓት ጤና ምርመራ',
                         en: 'All-in-One System Health Platform' },
  'sec-features-sub':  { am: 'ፍተሻ፣ ምርምር እና ማስተካከያ — ሁሉም ያለ ቴክኒሺያን ።',
                         en: 'Scan, diagnose, and heal — entirely autonomous.' },
  'feat-1-title':{ am: '6-ነጥብ ፍተሻ',      en: '6-Point System Scan' },
  'feat-1-desc': { am: 'RAM፣ TEMP ፋይሎች፣ C: Drive፣ S.M.A.R.T ዲስክ፣ Battery እና Firewall — ሁሉም በአንድ ጠቅ።',
                   en: 'RAM, Temp files, C: Drive space, Disk S.M.A.R.T, Battery & Firewall — all in one click.' },
  'feat-2-title':{ am: 'ሶፍትዌር vs ሃርድዌር ፍርድ',
                   en: 'Software vs Hardware Verdict' },
  'feat-2-desc': { am: 'እያንዳንዱ ችግር SOFTWARE፣ HARDWARE ወይም SECURITY ብሎ ይፈርጃል — ፈጣን የጥገና ምላሽ ያስችላል።',
                   en: 'Every finding is classified as SOFTWARE, HARDWARE, or SECURITY so you know exactly who fixes it.' },
  'feat-3-title':{ am: 'ቀጥታ ስርዓት ሞኒተር',  en: 'Live System Monitor' },
  'feat-3-desc': { am: 'CPU፣ RAM፣ ዲስክ ቦታ እና ኔትወርክ — ሁሉም በየ2.5 ሰኮንዱ ይዘምናሉ።',
                   en: 'CPU, RAM, Disk and Network status refresh every 2.5 seconds in the live dashboard.' },
  'feat-4-title':{ am: '1-ጠቅ ራስ-ሰር ማስተካከያ',  en: '1-Click Auto-Fix Engine' },
  'feat-4-desc': { am: 'TEMP ማጽዳት፣ DNS ማቀዝቀዝ፣ Firewall ማንቃት፣ SFC ጥገና እና App ማዘመን — ሁሉም ፈቃድ-ተጠናቀቅ ።',
                   en: 'Temp cleanup, DNS flush, Firewall restore, SFC system repair, app updates — all PRO-gated.' },
  'feat-5-title':{ am: 'Gemini AI ጥልቅ ምርምር',  en: 'Gemini AI Deep Diagnosis' },
  'feat-5-desc': { am: 'Google Gemini 2.5 Flash ፍተሻ ውጤቶቹን ተጠቅሞ ሥር ምክንያት ትንተና እና ማስተካከያ ደረጃ-በደረጃ ያቀርባል።',
                   en: 'Google Gemini 2.5 Flash analyses your scan results and provides root-cause analysis and step-by-step repair instructions.' },
  'feat-6-title':{ am: 'ያለ ሰርቨር ፈቃድ',    en: 'Offline Hardware License' },
  'feat-6-desc': { am: 'ፈቃዱ ከ Motherboard UUID ጋር ተቆልፏል — ምንም ሰርቨር፣ ምንም ምዝገባ አያስፈልግም።',
                   en: 'License is bound to your Motherboard UUID — no server ping, no online registration.' },

  /* how it works */
  'sec-how-lbl':   { am: 'ደረጃ-በደረጃ',       en: 'Step by Step' },
  'sec-how-title': { am: 'እንዴት ይሰራል?',     en: 'How It Works' },
  'sec-how-sub':   { am: '3 ደቂቃ ያህል ብቻ ።', en: 'As easy as 1-2-3 in about 3 minutes.' },
  'step-1-title':  { am: '⬇️ አውርድና ያለ ምዝገባ አሂድ',
                     en: '⬇️ Download & Run — No Setup Needed' },
  'step-1-desc':   { am: 'PC_Doctor_AI.exe አውርደው ሁለቴ ጠቅ ያድርጉ። ወዲያውኑ 6-ነጥብ ፍተሻ ይጀምራል (CPU/RAM፣ TEMP፣ ዲስክ፣ S.M.A.R.T፣ Battery፣ Firewall)።',
                     en: 'Download PC_Doctor_AI.exe and double-click. It instantly runs a 6-point health scan — RAM, Temp files, Disk space, S.M.A.R.T, Battery, and Firewall.' },
  'step-2-title':  { am: '🔑 Machine ID ቅዳ',
                     en: '🔑 Copy Your Machine ID' },
  'step-2-desc':   { am: '"Activate Pro" ትርን ክፈቱ። PCD-XXXX-XXXX የሚለውን Machine ID ቅዱ — ፈቃዱ ለዚህ ኮምፒውተር ብቻ ስለሚሰራ።',
                     en: 'Open the "Activate Pro" tab inside the app. Copy your unique PCD-XXXX-XXXX Machine ID — the license is locked to your hardware.' },
  'step-3-title':  { am: '💳 ክፈሉ → ቁልፉን ያድርሱ',
                     en: '💳 Pay → Receive Your Key' },
  'step-3-desc':   { am: 'ከዚህ ታች ያለውን "PRO ይግዙ" ይጫኑ። Machine ID ፣ ስምዎ እና Transaction Reference ያስቀምጡ። ቁልፉን ወዲያውኑ ይደርሳቸዎታል።',
                     en: 'Click "Buy Pro Now" below. Enter your Machine ID, name, and payment reference. Receive your 16-character activation key within minutes.' },

  /* pricing */
  'sec-pricing-lbl':   { am: 'ዋጋ',         en: 'Pricing' },
  'sec-pricing-title': { am: 'ምርጫዎ ይምረጡ',  en: 'Choose Your Plan' },
  'sec-pricing-sub':   { am: 'ፍተሻ ሁሌም ነፃ ። PRO ለሙሉ ራስ-ሰር ማስተካከያ።',
                         en: 'Scanning is always free. PRO unlocks full auto-healing.' },
  /* free */
  'plan-free-tier':  { am: 'ነፃ',         en: 'Free' },
  'plan-free-name':  { am: 'ነፃ',         en: 'Free' },
  'plan-free-amt':   { am: '0',          en: '0' },
  'plan-free-curr':  { am: ' ETB',       en: ' ETB' },
  'plan-free-desc':  { am: 'ሁሌም ነፃ — ምንም ምዝገባ አያስፈልግም።',
                       en: 'Forever free — no registration required.' },
  'plan-free-btn':   { am: '⬇️ አሁን አውርድ', en: '⬇️ Download Now' },
  /* pro */
  'plan-pro-tier':   { am: 'PRO',        en: 'PRO' },
  'plan-pro-name':   { am: 'Pro Personal', en: 'Pro Personal' },
  'plan-pro-amt':    { am: '499',        en: '499' },
  'plan-pro-curr':   { am: ' ETB/ዓ.ም',  en: ' ETB/yr' },
  'plan-pro-desc':   { am: 'ለ 1 ኮምፒውተር — 1 ዓመት ።',
                       en: 'For 1 PC — 1 year license.' },
  'plan-pro-btn':    { am: '🚀 PRO ይግዙ', en: '🚀 Buy Pro Now' },
  /* enterprise */
  'plan-ent-tier':   { am: 'ድርጅት',      en: 'Enterprise' },
  'plan-ent-name':   { am: 'Enterprise / Office', en: 'Enterprise / Office' },
  'plan-ent-amt':    { am: '2,999',      en: '2,999' },
  'plan-ent-curr':   { am: ' ETB/ዓ.ም',  en: ' ETB/yr' },
  'plan-ent-desc':   { am: 'እስከ 15 ኮምፒውተር — ትምህርት ቤቶች፣ ቢሮዎች፣ ሆቴሎች፣ ኢንተርኔት ካፌዎች።',
                       en: 'Up to 15 PCs — ideal for schools, offices, hotels, and internet cafes.' },
  'plan-ent-btn':    { am: '📞 ያነጋግሩን',  en: '📞 Contact Us' },

  /* payment */
  'sec-pay-lbl':     { am: 'ክፍያ',           en: 'Payment' },
  'sec-pay-title':   { am: 'እንዴት ይከፈላል?',  en: 'How to Pay' },
  'sec-pay-sub':     { am: 'Telebirr ወይም CBE — ቀላል፣ ፈጣን፣ ደህንነቱ የተጠበቀ።',
                       en: 'Telebirr or CBE — fast, simple, and secure.' },

  /* faq */
  'sec-faq-lbl':   { am: 'ጥያቄዎች',      en: 'FAQ' },
  'sec-faq-title': { am: 'ብዙ የሚጠየቁ ጥያቄዎች', en: 'Frequently Asked Questions' },
  'faq-1-q':  { am: 'ፍተሻ ያለ ፈቃድ ይሰራልን?',
                en: 'Does the scan work without a license?' },
  'faq-1-a':  { am: 'አዎ! 6-ነጥብ ፍተሻ፣ የቀጥታ ሞኒተር እና ሁሉም ምርመራ ውጤቶች ሁሌም ሙሉ ነፃ ናቸው። PRO ለ Auto-Fix እና AI ምርምር ብቻ ያስፈልጋል።',
                en: 'Yes! The full 6-point scan, live resource monitor, and all diagnostic findings are always free. PRO is only needed for Auto-Fix actions and AI Deep Diagnosis.' },
  'faq-2-q':  { am: 'ፈቃዱ ወዴት ሊሠራ ይችላል?',
                en: 'What happens if I move the license to another PC?' },
  'faq-2-a':  { am: 'ፈቃዱ ከ Motherboard UUID ጋር ተቆልፏል — ሌላ ኮምፒውተር ላይ ቢገባ FREE_TRIAL ሁነታ ወደ ያዛቸዋል። ኮምፒውተርዎ ሲቀየር ያነጋሩን — ቁልፉ ይዛወርለታል።',
                en: 'The license is bound to your Motherboard UUID. It will revert to FREE_TRIAL on a different PC. If you change hardware, contact us and we will transfer it.' },
  'faq-3-q':  { am: 'ያለ ኢንተርኔት ይሰራልን?',
                en: 'Does it work offline?' },
  'faq-3-a':  { am: 'አዎ። ሁሉም ፍተሻ፣ Auto-Fix እና ፈቃድ ምዝገባ ያለ ኢንተርኔት ይሰራሉ። Gemini AI ፊቸር ኢንተርኔት ካለ ያስፈልጋል፤ ያለ ኢንተርኔት ደግሞ ያሉ ሪፖርት ይሰጣል።',
                en: 'Yes. All scanning, Auto-Fix, and license activation work completely offline. The Gemini AI feature uses internet when available, and falls back to a local report when offline.' },
  'faq-4-q':  { am: 'Admin መብት ያስፈልጋልን?',
                en: 'Does it need Administrator rights?' },
  'faq-4-a':  { am: 'አዎ — DNS ማቀዝቀዝ፣ Firewall ማንቃት፣ SFC ጥገና እና አንዳንድ ምርመራዎች Admin መብት ያስፈልጋቸዋል። .exe ሁልጊዜ Administrator እንዲጀምር UAC manifest ተቀምጧል።',
                en: 'Yes — DNS flush, Firewall enable, SFC repair and some scans need elevation. The .exe has a UAC manifest so Windows prompts for Administrator automatically on launch.' },
  'faq-5-q':  { am: 'ኢንተርፊሱ ሁለት ቋንቋ አለው?',
                en: 'Is the app available in Amharic?' },
  'faq-5-a':  { am: 'አዎ! ሁሉም ምርመራ ውጤቶች፣ ራስ-ሰር ማስተካከያ ማስታወቂያዎች፣ AI ሪፖርቶች እና ፈቃድ ማሳወቂያዎች ሙሉ ሁለ-ቋንቋ ናቸው — አማርኛ ወይም English ।',
                en: 'Yes! All diagnostic findings, auto-fix notifications, AI reports, and license messages are fully bilingual — Amharic and English.' },

  /* modal */
  'modal-title':    { am: '🚀 PC-Doctor AI PRO ይዘዙ',
                      en: '🚀 Order PC-Doctor AI PRO' },
  'modal-sub':      { am: 'ከዚህ ታች ያስቀምጡ። ቁልፉ በ Telegram ወይም ስልክ ይደርስዎታል።',
                      en: 'Fill in the form below. Your activation key will arrive via Telegram or phone.' },
  'modal-plan-lbl': { am: 'ምርጫ',    en: 'Plan' },
  'modal-plan-pro': { am: 'Pro Personal — 499 ETB/ዓ.ም',
                      en: 'Pro Personal — 499 ETB/yr' },
  'modal-plan-ent': { am: 'Enterprise/Office — 2,999 ETB/ዓ.ም (እስከ 15 PC)',
                      en: 'Enterprise/Office — 2,999 ETB/yr (up to 15 PCs)' },
  'modal-name-lbl': { am: 'ሙሉ ስም',      en: 'Full Name' },
  'modal-name-ph':  { am: 'ለምሳሌ፦ አቤል ተስፋዬ', en: 'e.g. Abel Tesfaye' },
  'modal-phone-lbl':{ am: 'ስልክ / Telegram ስም',
                      en: 'Phone / Telegram Username' },
  'modal-phone-ph': { am: '+251 935 584 154 ወይም @username',
                      en: '+251 935 584 154 or @username' },
  'modal-mid-lbl':  { am: 'Machine ID (PCD-XXXX-XXXX)',
                      en: 'Machine ID (PCD-XXXX-XXXX)' },
  'modal-mid-ph':   { am: 'ከ app ውስጥ ቅዱ', en: 'Copy from the app' },
  'modal-ref-lbl':  { am: 'Transaction Reference (ከ Telebirr/CBE)',
                      en: 'Transaction Reference (from Telebirr/CBE)' },
  'modal-ref-ph':   { am: 'ለምሳሌ፦ TXN-123456',   en: 'e.g. TXN-123456' },
  'modal-submit':   { am: '📋 ትዕዛዙን አዘጋጅ',       en: '📋 Generate Order' },
  'modal-tg-btn':   { am: '📲 በ Telegram ላክ',     en: '📲 Send via Telegram' },
  'modal-copy-btn': { am: '📋 ዝርዝር ቅዳ',          en: '📋 Copy Order Details' },
  'toast-copied':   { am: '✅ ተቀድቷል!',           en: '✅ Copied!' },

  /* footer */
  'footer-desc': { am: 'ያለ ቴክኒሺያን — AI-powered ስርዓት ጤና ምርምር።',
                   en: 'AI-powered system health diagnostics for every Ethiopian PC.' },
  'footer-product': { am: 'ምርት',    en: 'Product' },
  'footer-dl':      { am: '⬇ አውርድ', en: '⬇ Download' },
  'footer-pricing': { am: 'ዋጋ',     en: 'Pricing' },
  'footer-how':     { am: 'እንዴት',   en: 'How It Works' },
  'footer-contact': { am: 'ያነጋግሩን', en: 'Contact' },
  'footer-support': { am: 'ድጋፍ',   en: 'Support' },
  'footer-faq':     { am: 'ጥያቄዎች',  en: 'FAQ' },
  'footer-tg':      { am: 'Telegram', en: 'Telegram' },
  'footer-copy':    { am: '© 2026 PC-Doctor AI — ሁሉም መብቶች የተጠበቁ ናቸው ።',
                      en: '© 2026 PC-Doctor AI — All rights reserved.' },
  'footer-made':    { am: '🇪🇹 Made in Ethiopia', en: '🇪🇹 Made in Ethiopia' },
};

/* Telegram bot / channel — replace with your handle */
const TELEGRAM_USERNAME = 'PCDoctorAI_ET'; // ← your Telegram @username

/* ── State ───────────────────────────────────────────────── */
let currentLang = localStorage.getItem('pcdoctor_lang') || 'am';

/* ── Init ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  applyLang(currentLang);
  bindLangToggle();
  bindModal();
  bindFAQ();
  bindScrollReveal();
  bindNavScroll();
});

/* ── Language ─────────────────────────────────────────────── */
function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('pcdoctor_lang', lang);

  document.documentElement.lang = (lang === 'am') ? 'am' : 'en';

  // Update every element with data-key
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.dataset.key;
    if (!STRINGS[key]) return;
    const val = STRINGS[key][lang];
    if (el.dataset.attr) {
      el.setAttribute(el.dataset.attr, val);
    } else {
      el.textContent = val;
    }
  });

  // Sync toggle buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

function bindLangToggle() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });
}

/* ── Navbar scroll effect ─────────────────────────────────── */
function bindNavScroll() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.style.borderBottomColor = window.scrollY > 20
      ? 'rgba(14,165,233,.3)'
      : 'var(--border)';
  }, { passive: true });
}

/* ── Modal ────────────────────────────────────────────────── */
function bindModal() {
  const overlay = document.getElementById('order-modal');
  const closeBtn = document.getElementById('modal-close');
  const form = document.getElementById('order-form');
  const orderPreview = document.getElementById('order-preview');
  const orderText = document.getElementById('order-text');
  const tgBtn = document.getElementById('send-telegram');
  const copyBtn = document.getElementById('copy-order');

  // Open
  document.querySelectorAll('.open-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      // Pre-fill plan from button data
      const plan = btn.dataset.plan || 'pro';
      const sel = document.getElementById('order-plan');
      if (sel) sel.value = plan;
      overlay.classList.add('open');
      orderPreview.style.display = 'none';
      form.reset();
    });
  });

  // Close
  closeBtn.addEventListener('click', () => overlay.classList.remove('open'));
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') overlay.classList.remove('open');
  });

  // Submit → generate order
  form.addEventListener('submit', e => {
    e.preventDefault();
    const plan   = document.getElementById('order-plan').value;
    const name   = document.getElementById('order-name').value.trim();
    const phone  = document.getElementById('order-phone').value.trim();
    const mid    = document.getElementById('order-mid').value.trim().toUpperCase();
    const ref    = document.getElementById('order-ref').value.trim();

    const planLabel = plan === 'enterprise'
      ? (currentLang === 'am' ? 'Enterprise/Office — 2,999 ETB' : 'Enterprise/Office — 2,999 ETB')
      : (currentLang === 'am' ? 'Pro Personal — 499 ETB'        : 'Pro Personal — 499 ETB');

    const isAm = currentLang === 'am';
    const msg = isAm
      ? `🩺 PC-Doctor AI PRO ትዕዛዝ\n──────────────────\nስም       : ${name}\nስልክ      : ${phone}\nMachine ID: ${mid}\nምርጫ      : ${planLabel}\nRef        : ${ref}\n──────────────────\nPlease send my activation key. ✅`
      : `🩺 PC-Doctor AI PRO Order\n──────────────────\nName      : ${name}\nPhone     : ${phone}\nMachine ID: ${mid}\nPlan      : ${planLabel}\nRef        : ${ref}\n──────────────────\nPlease send my activation key. ✅`;

    orderText.textContent = msg;
    orderPreview.style.display = 'block';
    orderPreview.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    tgBtn.onclick = () => {
      const url = `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank');
    };
    copyBtn.onclick = () => {
      navigator.clipboard.writeText(msg).then(() => showToast(STRINGS['toast-copied'][currentLang]));
    };
  });
}

/* ── FAQ Accordion ────────────────────────────────────────── */
function bindFAQ() {
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

/* ── Scroll-reveal ────────────────────────────────────────── */
function bindScrollReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ── Toast ────────────────────────────────────────────────── */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2600);
}

/* ── Payment number copy helper ──────────────────────────── */
function copyPayNum(number, spanId) {
  navigator.clipboard.writeText(number).then(() => {
    const span = document.getElementById(spanId);
    if (span) {
      const original = span.textContent;
      span.textContent = '✅ ተቀድቷል!';
      setTimeout(() => { span.textContent = original; }, 2000);
    }
    showToast(currentLang === 'am' ? '✅ ተቀድቷል!' : '✅ Copied!');
  }).catch(() => {
    /* Fallback for HTTP (non-HTTPS) environments like localhost */
    const ta = document.createElement('textarea');
    ta.value = number;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    const span = document.getElementById(spanId);
    if (span) {
      const original = span.textContent;
      span.textContent = '✅ ተቀድቷል!';
      setTimeout(() => { span.textContent = original; }, 2000);
    }
    showToast(currentLang === 'am' ? '✅ ተቀድቷል!' : '✅ Copied!');
  });
}
