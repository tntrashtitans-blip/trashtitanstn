/* Trash Titans cookie consent.
   Strict opt-in: /js/ga4.js loads only after Accept (or a saved Accept).
   Decline or ignoring the banner loads no analytics.
   Homepage Google Maps stays gated until Accept or Load map. */
(function () {
  var STORAGE_KEY = 'ttCookieConsent';
  var GA_SRC = '/js/ga4.js';
  var MAP_TITLE = 'Map of the Trash Titans service area';
  var MAPS_LINK =
    'https://www.google.com/maps/place/Trash+Titans/@35.9277969,-86.2991721,17z/data=!3m1!4b1!4m6!3m5!1s0x65543b4ffe424819:0xf04d58c0cd2ab83d!8m2!3d35.9277969!4d-86.2991721!16s%2Fg%2F11z304_ydp';

  function readChoice() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function saveChoice(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {}
  }

  function loadGa4() {
    if (document.querySelector('script[src="' + GA_SRC + '"]')) return;
    var script = document.createElement('script');
    script.src = GA_SRC;
    script.async = false;
    (document.head || document.documentElement).appendChild(script);
  }

  function injectStyles() {
    if (document.getElementById('tt-consent-styles')) return;
    var style = document.createElement('style');
    style.id = 'tt-consent-styles';
    style.textContent =
      '#tt-cookie-banner{position:fixed;left:0;right:0;bottom:0;z-index:10000;background:#0d0d0d;color:#f7f7f3;border-top:3px solid #2a6e2a;box-shadow:0 -8px 28px rgba(0,0,0,.28);padding:1.1rem 1.25rem 1.2rem;font-family:Barlow,sans-serif;}' +
      '#tt-cookie-banner[hidden]{display:none!important;}' +
      '#tt-cookie-banner .tt-cookie-inner{max-width:1100px;margin:0 auto;display:flex;gap:1.25rem;align-items:center;justify-content:space-between;flex-wrap:wrap;}' +
      '#tt-cookie-banner h2{font-family:"Bebas Neue",sans-serif;font-size:1.55rem;letter-spacing:.04em;margin:0 0 .35rem;color:#f7f7f3;}' +
      '#tt-cookie-banner p{margin:0;font-size:.95rem;line-height:1.55;color:#f7f7f3;max-width:42rem;}' +
      '#tt-cookie-banner a{color:#f0c040;font-weight:700;text-decoration:underline;}' +
      '#tt-cookie-banner a:focus{outline:3px solid #f0c040;outline-offset:2px;}' +
      '#tt-cookie-banner .tt-cookie-actions{display:flex;gap:.7rem;flex-wrap:wrap;}' +
      '#tt-cookie-banner button{min-width:8.5rem;padding:.75rem 1.2rem;border-radius:5px;font-family:Barlow,sans-serif;font-weight:700;font-size:.92rem;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;}' +
      '#tt-cookie-banner .tt-cookie-accept{background:#2a6e2a;color:#fff;border:2px solid #2a6e2a;}' +
      '#tt-cookie-banner .tt-cookie-decline{background:transparent;color:#f7f7f3;border:2px solid #f7f7f3;}' +
      '#tt-cookie-banner button:focus{outline:3px solid #f0c040;outline-offset:2px;}' +
      '.cookie-settings-btn{background:none;border:0;padding:0;margin:0;cursor:pointer;color:inherit;font:inherit;font-weight:700;letter-spacing:.08em;text-transform:uppercase;}' +
      '.cookie-settings-btn:hover{color:#3a9e3a;}' +
      '.cookie-settings-btn:focus{outline:3px solid #f0c040;outline-offset:2px;}' +
      '.map-gate{min-height:320px;}' +
      '.map-placeholder{min-height:320px;border-radius:10px;background:#eaf5ea;border:1.5px solid #2a6e2a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.9rem;padding:1.5rem;text-align:center;}' +
      '.map-placeholder p{margin:0;color:#333;font-size:.95rem;line-height:1.55;max-width:22rem;}' +
      '.map-placeholder-actions{display:flex;gap:.75rem;flex-wrap:wrap;justify-content:center;align-items:center;}' +
      '.map-load-btn{background:#2a6e2a;color:#fff;border:2px solid #2a6e2a;border-radius:6px;padding:.65rem 1.2rem;font-family:Barlow,sans-serif;font-weight:700;font-size:.8rem;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;}' +
      '.map-load-btn:focus{outline:3px solid #0d0d0d;outline-offset:2px;}' +
      '.map-placeholder a{color:#2a6e2a;font-weight:700;text-decoration:underline;}' +
      '@media(max-width:768px){#tt-cookie-banner{bottom:68px;padding:1rem .9rem;}#tt-cookie-banner .tt-cookie-inner{align-items:stretch;}#tt-cookie-banner .tt-cookie-actions{width:100%;}#tt-cookie-banner button{flex:1 1 8.5rem;}}';
    (document.head || document.documentElement).appendChild(style);
  }

  function mapGate() {
    return document.getElementById('service-area-map');
  }

  function renderMapPlaceholder(gate) {
    gate.removeAttribute('data-loaded');
    gate.innerHTML =
      '<div class="map-placeholder" role="region" aria-label="' +
      MAP_TITLE +
      '">' +
      '<p>This map is provided by Google. Load it to see the service area, or open it in Google Maps.</p>' +
      '<div class="map-placeholder-actions">' +
      '<button type="button" class="map-load-btn" data-load-map>Load map</button>' +
      '<a href="' +
      MAPS_LINK +
      '" target="_blank" rel="noopener">Open in Google Maps</a>' +
      '</div></div>';
    var btn = gate.querySelector('[data-load-map]');
    if (btn) {
      btn.addEventListener('click', function () {
        loadMap('click');
      });
    }
  }

  function loadMap(reason) {
    var gate = mapGate();
    if (!gate) return;
    if (gate.getAttribute('data-loaded') === '1') return;
    var src = gate.getAttribute('data-map-src');
    if (!src) return;
    var iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = MAP_TITLE;
    iframe.width = '100%';
    iframe.height = '320';
    iframe.style.cssText = 'border:0;border-radius:10px;display:block;';
    iframe.setAttribute('allowfullscreen', '');
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    gate.innerHTML = '';
    gate.appendChild(iframe);
    gate.setAttribute('data-loaded', '1');
    gate.setAttribute('data-loaded-by', reason || 'consent');
  }

  function bannerEl() {
    return document.getElementById('tt-cookie-banner');
  }

  function hideBanner() {
    var banner = bannerEl();
    if (banner) banner.hidden = true;
  }

  function showBanner(focusBanner) {
    injectStyles();
    var banner = bannerEl();
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'tt-cookie-banner';
      banner.setAttribute('role', 'dialog');
      banner.setAttribute('aria-labelledby', 'tt-cookie-banner-title');
      banner.setAttribute('aria-describedby', 'tt-cookie-banner-text');
      banner.setAttribute('aria-modal', 'false');
      banner.innerHTML =
        '<div class="tt-cookie-inner">' +
        '<div>' +
        '<h2 id="tt-cookie-banner-title">Cookies on this site</h2>' +
        '<p id="tt-cookie-banner-text">I use Google Analytics cookies to see how people use this site. They aren\'t needed to request a quote. <a href="/privacy">Privacy Policy</a></p>' +
        '</div>' +
        '<div class="tt-cookie-actions">' +
        '<button type="button" class="tt-cookie-accept">Accept</button>' +
        '<button type="button" class="tt-cookie-decline">Decline</button>' +
        '</div></div>';
      document.body.appendChild(banner);
      banner.querySelector('.tt-cookie-accept').addEventListener('click', onAccept);
      banner.querySelector('.tt-cookie-decline').addEventListener('click', onDecline);
    }
    banner.hidden = false;
    if (focusBanner) {
      var acceptBtn = banner.querySelector('.tt-cookie-accept');
      if (acceptBtn) acceptBtn.focus();
    }
  }

  function onAccept() {
    saveChoice('accepted');
    hideBanner();
    loadGa4();
    loadMap('consent');
  }

  function onDecline() {
    saveChoice('declined');
    hideBanner();
    var gate = mapGate();
    if (gate && gate.getAttribute('data-loaded-by') === 'consent') {
      renderMapPlaceholder(gate);
    }
  }

  function matchFooterLinkStyle(btn) {
    var sample = btn.parentNode && btn.parentNode.querySelector('a[href="/accessibility"]');
    if (!sample) return;
    var cs = window.getComputedStyle(sample);
    btn.style.color = cs.color;
    btn.style.fontSize = cs.fontSize;
    btn.style.fontWeight = cs.fontWeight;
    btn.style.letterSpacing = cs.letterSpacing;
    btn.style.textTransform = cs.textTransform;
    btn.style.fontFamily = cs.fontFamily;
    btn.style.textDecoration = 'none';
  }

  function bindCookieSettings() {
    var buttons = document.querySelectorAll('[data-cookie-settings]');
    for (var i = 0; i < buttons.length; i++) {
      matchFooterLinkStyle(buttons[i]);
      buttons[i].addEventListener('click', function (e) {
        e.preventDefault();
        showBanner(true);
      });
    }
  }

  function ensureFooterControl() {
    if (document.querySelector('[data-cookie-settings]')) return;
    var footer = document.querySelector('footer');
    if (!footer) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cookie-settings-btn';
    btn.setAttribute('data-cookie-settings', '');
    btn.textContent = 'Cookie settings';
    var legal = footer.querySelector('a[href="/accessibility"]');
    if (legal && legal.parentNode) {
      legal.parentNode.insertBefore(document.createTextNode(' '), legal.nextSibling);
      legal.parentNode.insertBefore(btn, legal.nextSibling);
    } else {
      footer.appendChild(btn);
    }
  }

  function initMap() {
    var gate = mapGate();
    if (!gate) return;
    if (readChoice() === 'accepted') {
      loadMap('consent');
      return;
    }
    if (gate.getAttribute('data-loaded') === '1') return;
    if (!gate.querySelector('[data-load-map]')) renderMapPlaceholder(gate);
    else {
      var btn = gate.querySelector('[data-load-map]');
      if (btn && !btn.getAttribute('data-bound')) {
        btn.setAttribute('data-bound', '1');
        btn.addEventListener('click', function () {
          loadMap('click');
        });
      }
    }
  }

  injectStyles();
  if (readChoice() === 'accepted') loadGa4();

  function onReady() {
    ensureFooterControl();
    bindCookieSettings();
    initMap();
    if (!readChoice()) showBanner(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady);
  } else {
    onReady();
  }
})();
