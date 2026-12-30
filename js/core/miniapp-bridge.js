window.CFAMastery = window.CFAMastery || { DATA: { levels: {}, glossary: [], exams: {} }, Core: {}, Views: {} };

(function (App) {
  'use strict';

  var _backCallback = null;
  var _tgBackBound = false;
  var _initialized = false;

  function getTg() {
    return (window.Telegram && window.Telegram.WebApp) ? window.Telegram.WebApp : null;
  }

  function getPlatform() {
    var tg = getTg();
    if (tg && (tg.initData || (tg.platform && tg.platform !== 'unknown'))) {
      return 'telegram';
    }
    if (window.ZaloMiniApp || window.zmp || window.ZaloJavaScriptInterface || /Zalo/i.test(navigator.userAgent || '')) {
      return 'zalo';
    }
    var isStandalone = false;
    try {
      isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
        window.navigator.standalone === true;
    } catch (e) {}
    if (isStandalone) {
      return 'pwa';
    }
    return 'web';
  }

  function applyTelegramTheme(tg) {
    if (!tg || !tg.themeParams) return;
    var root = document.documentElement;
    var tp = tg.themeParams;
    if (tp.bg_color) root.style.setProperty('--tg-theme-bg-color', tp.bg_color);
    if (tp.text_color) root.style.setProperty('--tg-theme-text-color', tp.text_color);
    if (tp.hint_color) root.style.setProperty('--tg-theme-hint-color', tp.hint_color);
    if (tp.button_color) root.style.setProperty('--tg-theme-button-color', tp.button_color);

    // Only auto-align look on first launch when user has not explicitly persisted a look
    try {
      var saved = localStorage.getItem('cfa_mastery_state_v1');
      if (!saved && tg.colorScheme === 'dark') {
        root.setAttribute('data-look', 'terminal');
      }
    } catch (e) {}
  }

  function registerServiceWorker() {
    try {
      var isHttp = location.protocol === 'https:' ||
        (location.protocol === 'http:' && (location.hostname === 'localhost' || location.hostname === '127.0.0.1'));
      if (isHttp && 'serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js').catch(function () {});
      }
    } catch (e) {}
  }

  function init(onBack) {
    if (typeof onBack === 'function') {
      _backCallback = onBack;
    }

    var platform = getPlatform();
    document.documentElement.setAttribute('data-platform', platform);

    var tg = getTg();
    if (tg) {
      try {
        tg.ready();
        if (typeof tg.expand === 'function') tg.expand();
        applyTelegramTheme(tg);

        if (!_tgBackBound && tg.BackButton && typeof tg.BackButton.onClick === 'function') {
          tg.BackButton.onClick(function () {
            if (typeof _backCallback === 'function') _backCallback();
          });
          _tgBackBound = true;
        }

        if (!_initialized && typeof tg.onEvent === 'function') {
          tg.onEvent('themeChanged', function () {
            applyTelegramTheme(tg);
          });
        }
      } catch (e) {}
    }

    // Zalo Mini App lightweight hook (no build-time zmp-sdk dependency required)
    if (platform === 'zalo') {
      try {
        if (window.zmp && typeof window.zmp.ready === 'function') {
          window.zmp.ready();
        }
      } catch (e) {}
    }

    if (!_initialized) {
      registerServiceWorker();
      _initialized = true;
    }

    return platform;
  }

  function setBackButton(visible) {
    var tg = getTg();
    if (tg && tg.BackButton) {
      try {
        if (visible) tg.BackButton.show();
        else tg.BackButton.hide();
      } catch (e) {}
    }
  }

  function haptic(type) {
    var kind = type || 'light';
    var tg = getTg();
    if (tg && tg.HapticFeedback) {
      try {
        if (kind === 'success' || kind === 'warning' || kind === 'error') {
          tg.HapticFeedback.notificationOccurred(kind);
        } else if (kind === 'selection') {
          tg.HapticFeedback.selectionChanged();
        } else {
          tg.HapticFeedback.impactOccurred(kind === 'heavy' ? 'heavy' : (kind === 'medium' ? 'medium' : 'light'));
        }
        return;
      } catch (e) {}
    }

    try {
      if (navigator && typeof navigator.vibrate === 'function' &&
          navigator.userActivation && navigator.userActivation.isActive) {
        if (kind === 'error') navigator.vibrate([25, 35, 25]);
        else if (kind === 'success') navigator.vibrate(15);
        else navigator.vibrate(8);
      }
    } catch (e) {}
  }

  App.Core.Bridge = {
    init: init,
    haptic: haptic,
    setBackButton: setBackButton,
    getPlatform: getPlatform
  };
})(window.CFAMastery);
