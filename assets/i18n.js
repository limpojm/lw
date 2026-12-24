/* Language support: opens the site in the visitor's browser language when a translation exists,
   with English as the fallback, and builds the language menu. English pages at the site root are the source. */
(function () {
  'use strict';
  var LANGS = [
    ['en', 'English'], ['fr', 'Français'], ['es', 'Español (España)'], ['es-mx', 'Español (México)'], ['es-ar', 'Español (Argentina)'], ['es-co', 'Español (Colombia)'], ['es-cl', 'Español (Chile)'], ['pt', 'Português (Portugal)'], ['pt-br', 'Português (Brasil)'], ['de', 'Deutsch'],
    ['it', 'Italiano'], ['ru', 'Русский'], ['uk', 'Українська'], ['kk', 'Қазақша'], ['uz', 'Oʻzbekcha'], ['ar', 'العربية'], ['fa', 'فارسی'], ['he', 'עברית'], ['tr', 'Türkçe'],
    ['hi', 'हिन्दी'], ['zh', '中文'], ['ja', '日本語'], ['ko', '한국어'], ['id', 'Bahasa Indonesia'],
    ['sv', 'Svenska'], ['no', 'Norsk'], ['da', 'Dansk'], ['hu', 'Magyar'], ['pl', 'Polski'],
    ['nl', 'Nederlands'], ['fi', 'Suomi'], ['is', 'Íslenska'], ['et', 'Eesti'], ['lv', 'Latviešu'], ['lt', 'Lietuvių'], ['cs', 'Čeština'], ['sk', 'Slovenčina'], ['sl', 'Slovenščina'], ['hr', 'Hrvatski'], ['sr', 'Српски'], ['mk', 'Македонски'], ['bg', 'Български'], ['ro', 'Română'], ['el', 'Ελληνικά'], ['sq', 'Shqip'], ['hy', 'Հայերեն'], ['vi', 'Tiếng Việt'], ['bn', 'বাংলা'], ['tg', 'Тоҷикӣ'], ['ky', 'Кыргызча'], ['mn', 'Монгол'], ['ka', 'ქართული'], ['az', 'Azərbaycanca'], ['ur', 'اردو'], ['th', 'ไทย'], ['ms', 'Bahasa Melayu'], ['sw', 'Kiswahili'], ['be', 'Беларуская'], ['bs', 'Bosanski'], ['cnr', 'Crnogorski'], ['ca', 'Català'], ['ga', 'Gaeilge'], ['lb', 'Lëtzebuergesch'], ['mt', 'Malti']
  ];
  var CODES = LANGS.map(function (l) { return l[0]; });
  var html = document.documentElement;
  var lang = html.getAttribute('lang') || 'en';
  var langCode = lang.toLowerCase();
  var root = html.getAttribute('data-root') || '';
  var KEY = 'lw-lang';
  var page = location.pathname.split('/').pop() || 'index.html';
  if (!/\.html$/.test(page)) page = 'index.html';

  function urlFor(code) {
    return root + (code === 'en' ? '' : code + '/') + page + location.search + location.hash;
  }
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function store(code) { try { localStorage.setItem(KEY, code); } catch (e) { /* storage unavailable */ } }

  // Editor view: add ?languages=all to any page address to list every language in the menu
  // in this browser (for checking translations); ?languages=off returns to the public view.
  var EDITOR_KEY = 'lw-all-languages';
  var editor = false;
  try {
    var flag = new URLSearchParams(location.search).get('languages');
    if (flag === 'all') localStorage.setItem(EDITOR_KEY, '1');
    if (flag === 'off') localStorage.removeItem(EDITOR_KEY);
    editor = localStorage.getItem(EDITOR_KEY) === '1';
  } catch (e) { editor = false; }

  // The first of the visitor's browser languages that the site has (English counts), or null.
  function browserChoice() {
    var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < prefs.length; i++) {
      var full = String(prefs[i]).toLowerCase();
      if (CODES.indexOf(full) > -1) return full;
      var base = full.split('-')[0];
      if (base === 'in') base = 'id';
      if (base === 'sr' && /-me$/.test(full)) base = 'cnr';
      if (base === 'nb' || base === 'nn') base = 'no';
      if (CODES.indexOf(base) > -1) return base;
    }
    return null;
  }

  // Open the visitor's language on their first visit to the English pages.
  if (langCode === 'en' && !/bot|crawl|spider|slurp|preview/i.test(navigator.userAgent)) {
    var choice = stored() || browserChoice();
    if (choice && choice !== 'en' && CODES.indexOf(choice) > -1) {
      location.replace(urlFor(choice));
      return;
    }
  }

  var strings = window.LW_STRINGS || {};
  var EAST_TIMOR = { en: 'East Timor', fr: 'Timor oriental', es: 'Timor Oriental', pt: 'Timor-Leste', de: 'Osttimor', it: 'Timor Est',
    ru: 'Восточный Тимор', uk: 'Східний Тимор', kk: 'Шығыс Тимор', uz: 'Sharqiy Timor', ar: 'تيمور الشرقية', fa: 'تیمور شرقی', he: 'מזרח טימור', tr: 'Doğu Timor', hi: 'पूर्वी तिमोर', zh: '东帝汶', ja: '東ティモール', ko: '동티모르', id: 'Timor Leste',
    sv: 'Östtimor', no: 'Øst-Timor', da: 'Østtimor', hu: 'Kelet-Timor', pl: 'Timor Wschodni',
    nl: 'Oost-Timor', fi: 'Itä-Timor', is: 'Austur-Tímor', et: 'Ida-Timor', lv: 'Austrumtimora', lt: 'Rytų Timoras', cs: 'Východní Timor', sk: 'Východný Timor', sl: 'Vzhodni Timor', hr: 'Istočni Timor', sr: 'Источни Тимор', mk: 'Источен Тимор', bg: 'Източен Тимор', ro: 'Timorul de Est', el: 'Ανατολικό Τιμόρ', sq: 'Timori Lindor', hy: 'Արևելյան Թիմոր', vi: 'Đông Timor', bn: 'পূর্ব তিমুর', tg: 'Тимори Шарқӣ', ky: 'Чыгыш Тимор', mn: 'Зүүн Тимор', ka: 'აღმოსავლეთ ტიმორი', az: 'Şərqi Timor', ur: 'مشرقی تیمور', th: 'ติมอร์ตะวันออก', ms: 'Timor Timur', sw: 'Timor ya Mashariki', be: 'Усходні Тымор', bs: 'Istočni Timor', cnr: 'Istočni Timor', ca: 'Timor Oriental', ga: 'Tíomór Thoir', lb: 'Osttimor', mt: 'Timor tal-Lvant' };
  var regionNames = null;
  try { if (lang !== 'en' && Intl.DisplayNames) regionNames = new Intl.DisplayNames([lang], { type: 'region' }); } catch (e) { regionNames = null; }

  window.LW = {
    lang: lang,
    root: root,
    t: function (s, vars) {
      var out = Object.prototype.hasOwnProperty.call(strings, s) ? strings[s] : s;
      return out.replace(/\{(\w+)\}/g, function (m, k) { return vars && k in vars ? vars[k] : m; });
    },
    country: function (code, english, slug) {
      if (lang === 'en') return english;
      if (slug === 'east-timor') return EAST_TIMOR[langCode] || EAST_TIMOR[langCode.split('-')[0]] || english;
      if (slug === 'taiwan') code = 'TW';
      if (slug && slug.indexOf('falkland') === 0) code = 'FK';
      if (window.LW_NAMES && window.LW_NAMES[code]) return window.LW_NAMES[code];
      if (!regionNames || !code) return english;
      var name;
      try { name = regionNames.of(code); } catch (e) { name = null; }
      if (!name || name === code) return english;
      return name;
    }
  };

  function buildMenu() {
    var style = document.createElement('style');
    style.textContent =
      '.lw-lang{position:relative;font-size:14px}' +
      '.lw-lang summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:6px;color:#E6E9EE;padding:10px 0}' +
      '.lw-lang summary::-webkit-details-marker{display:none}' +
      '.lw-lang summary:hover{color:#FFFFFF}' +
      '.lw-lang ul{position:absolute;inset-inline-start:0;top:100%;z-index:50;margin:6px 0 0;padding:8px 0;list-style:none;min-width:200px;max-height:70vh;overflow-y:auto;background:#0E1A2B;border:1px solid #2C3D58;box-shadow:0 12px 32px rgba(0,0,0,.35)}' +
      '.lw-lang:not([open]) ul{display:none}' +
      '@media (min-width:900px){.lw-lang ul{inset-inline-start:auto;inset-inline-end:0}}' +
      '.lw-lang li a{display:block;padding:8px 18px;color:#E6E9EE!important;text-decoration:none;border:0!important}' +
      '.lw-lang li a:hover,.lw-lang li a[aria-current]{background:#13223A;color:#DCCBA4!important}' +
      '.lw-lang-list a{color:inherit;text-decoration:none}.lw-lang-list a:hover{color:#DCCBA4}' +
      '.lw-eng-grid{grid-auto-columns:minmax(0,1fr)}.lw-eng-grid li,.lw-eng-grid li>*{min-width:0;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere}' +
      'html[lang=hy] h1{font-size:clamp(34px,4.6vw,64px)!important;line-height:1.22!important}html[lang=bn] h1,html[lang=vi] h1,html[lang=ka] h1{line-height:1.2!important}html[lang=th] h1,html[lang=ur] h1{line-height:1.35!important}html[lang=ka] h1{font-size:clamp(34px,4.6vw,64px)!important}' +
      '@media (max-width:600px){html:not([lang=en]) h1,html:not([lang=en]) h2,html:not([lang=en]) h3,html:not([lang=en]) section a span{overflow-wrap:anywhere}' +
      'html[lang=hy] h2{font-size:29px!important}html[lang=hy] [style*="repeat(3, minmax(0, 1fr))"],html[lang=bg] [style*="repeat(3, minmax(0, 1fr))"],html[lang=ga] [style*="repeat(3, minmax(0, 1fr))"],html[lang=ka] [style*="repeat(3, minmax(0, 1fr))"]{grid-template-columns:1fr!important}}' +
      '[dir=rtl] a svg,[dir=rtl] button svg{transform:scaleX(-1)}' +
      'html[lang=ar] *,html[lang=fa] *,html[lang=he] *,html[lang=hi] *,html[lang=bn] *,html[lang=ur] *,html[lang=th] *,html[lang=ka] *{letter-spacing:0!important}';
    document.head.appendChild(style);

    // The menus offer English (the root language) and the visitor's own language.
    // If the visitor's browser language is not one the site has, every language is listed.
    // Visitors whose browser language is English, or one the site does not have, see no menu on the English pages.
    var other = langCode !== 'en' ? langCode : browserChoice();
    var offered = editor ? LANGS : other && other !== 'en' ? LANGS.filter(function (l) { return l[0] === 'en' || l[0] === other; }) : [];

    var nav = document.querySelector('nav[aria-label]');
    if (nav && offered.length) {
      var details = document.createElement('details');
      details.className = 'lw-lang';
      details.setAttribute('translate', 'no');
      var current = LANGS.filter(function (l) { return l[0] === langCode; })[0] || LANGS[0];
      details.innerHTML = '<summary aria-label="' + window.LW.t('Language') + '"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9s1.3-6.3 3.8-9z"></path></svg><span>' + current[1] + '</span></summary>';
      var list = document.createElement('ul');
      offered.forEach(function (l) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = urlFor(l[0]);
        a.lang = l[0];
        a.hreflang = l[0];
        a.textContent = l[0] === 'en' ? 'English (root language)' : l[1];
        if (l[0] === langCode) a.setAttribute('aria-current', 'true');
        a.addEventListener('click', function () { if (!editor) store(l[0]); });
        li.appendChild(a);
        list.appendChild(li);
      });
      details.appendChild(list);
      var links = nav.querySelectorAll('a');
      var cta = links[links.length - 1];
      nav.insertBefore(details, cta && /contact/.test(cta.getAttribute('href') || '') ? cta : null);
      // Keep the open menu inside narrow screens.
      var fit = function () {
        list.style.transform = '';
        var box = list.getBoundingClientRect();
        var shift = box.right > window.innerWidth - 12 ? window.innerWidth - 12 - box.right : box.left < 12 ? 12 - box.left : 0;
        if (shift) list.style.transform = 'translateX(' + Math.round(shift) + 'px)';
      };
      details.addEventListener('toggle', fit);
      window.addEventListener('resize', fit);
      document.addEventListener('click', function (e) { if (!details.contains(e.target)) details.open = false; });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') details.open = false; });
    }

    Array.prototype.forEach.call(document.querySelectorAll('.lw-lang-list'), function (el) {
      el.innerHTML = '';
      if (!offered.length) { el.style.display = 'none'; return; }
      offered.forEach(function (l, i) {
        if (i) el.appendChild(document.createTextNode(' · '));
        var a = document.createElement('a');
        a.href = urlFor(l[0]);
        a.lang = l[0];
        a.textContent = l[1];
        a.addEventListener('click', function () { if (!editor) store(l[0]); });
        el.appendChild(a);
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildMenu);
  else buildMenu();
})();
