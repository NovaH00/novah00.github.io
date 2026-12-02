/* ==========================================================================
   Nova i18n — shared English / Vietnamese language state.
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'nova-lang';
  var LANGUAGES = ['en', 'vi'];

  var COMMON = {
    en: {
      allTools: 'All tools',
      portfolio: 'Portfolio',
      toolNavigation: 'Tool navigation',
      switchToVietnamese: 'Switch to Vietnamese',
      switchToEnglish: 'Switch to English'
    },
    vi: {
      allTools: 'Tất cả công cụ',
      portfolio: 'Trang chủ',
      toolNavigation: 'Điều hướng công cụ',
      switchToVietnamese: 'Chuyển sang tiếng Việt',
      switchToEnglish: 'Chuyển sang tiếng Anh'
    }
  };

  var dictionaries = {
    en: Object.assign({}, COMMON.en),
    vi: Object.assign({}, COMMON.vi)
  };

  var listeners = [];
  var language = readLanguage();

  function readLanguage() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      if (LANGUAGES.indexOf(stored) !== -1) return stored;
    } catch (error) {
      // Storage is unavailable.
    }

    var documentLanguage = document.documentElement.getAttribute('lang');
    return LANGUAGES.indexOf(documentLanguage) !== -1 ? documentLanguage : 'en';
  }

  function lookup(key) {
    var dictionary = dictionaries[language] || {};
    if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
      return dictionary[key];
    }
    if (Object.prototype.hasOwnProperty.call(dictionaries.en, key)) {
      return dictionaries.en[key];
    }
    return null;
  }

  function format(value, variables) {
    if (!variables) return value;
    Object.keys(variables).forEach(function (name) {
      value = value.replace(
        new RegExp('\\{' + name + '\\}', 'g'),
        function () { return String(variables[name]); }
      );
    });
    return value;
  }

  function t(key, variables) {
    var value = lookup(key);
    if (value === null) return key;
    return format(value, variables);
  }

  function merge(dictionarySet) {
    if (!dictionarySet) return;
    LANGUAGES.forEach(function (code) {
      if (dictionarySet[code]) {
        Object.assign(dictionaries[code], dictionarySet[code]);
      }
    });
  }

  function apply(root) {
    var scope = root || document;

    scope.querySelectorAll('[data-i18n]').forEach(function (element) {
      var value = lookup(element.getAttribute('data-i18n'));
      if (value !== null) element.textContent = value;
    });

    scope.querySelectorAll('[data-i18n-html]').forEach(function (element) {
      var value = lookup(element.getAttribute('data-i18n-html'));
      if (value !== null) element.innerHTML = value;
    });

    scope.querySelectorAll('[data-i18n-aria]').forEach(function (element) {
      var value = lookup(element.getAttribute('data-i18n-aria'));
      if (value !== null) element.setAttribute('aria-label', value);
    });

    scope.querySelectorAll('[data-i18n-title]').forEach(function (element) {
      var value = lookup(element.getAttribute('data-i18n-title'));
      if (value !== null) element.setAttribute('title', value);
    });

    scope.querySelectorAll('[data-i18n-placeholder]').forEach(function (element) {
      var value = lookup(element.getAttribute('data-i18n-placeholder'));
      if (value !== null) element.setAttribute('placeholder', value);
    });
  }

  function updateToggles() {
    var next = language === 'en' ? 'vi' : 'en';
    var label = t(next === 'vi' ? 'switchToVietnamese' : 'switchToEnglish');

    document.querySelectorAll('[data-lang-toggle]').forEach(function (button) {
      button.textContent = next === 'vi' ? 'VI' : 'EN';
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
    });
  }

  function notify() {
    listeners.slice().forEach(function (listener) {
      listener(language);
    });
    document.dispatchEvent(new CustomEvent('nova:langchange', {
      detail: { lang: language }
    }));
  }

  function setLanguage(next, silent) {
    if (LANGUAGES.indexOf(next) === -1) return language;
    var changed = next !== language;
    language = next;

    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch (error) {
      // Storage is unavailable.
    }

    document.documentElement.lang = language;
    updateToggles();
    apply(document);
    if (changed && !silent) notify();
    return language;
  }

  function toggle() {
    return setLanguage(language === 'en' ? 'vi' : 'en');
  }

  function onChange(listener) {
    if (typeof listener !== 'function') return function () {};
    listeners.push(listener);
    return function () {
      listeners = listeners.filter(function (item) {
        return item !== listener;
      });
    };
  }

  function init(options) {
    var settings = options || {};
    if (settings.dictionaries) merge(settings.dictionaries);
    if (settings.onChange) onChange(settings.onChange);

    document.querySelectorAll('[data-lang-toggle]').forEach(function (button) {
      if (button.getAttribute('data-lang-bound') === 'true') return;
      button.setAttribute('data-lang-bound', 'true');
      button.addEventListener('click', toggle);
    });

    document.documentElement.lang = language;
    updateToggles();
    apply(document);
    return language;
  }

  window.NovaI18n = {
    init: init,
    getLang: function () { return language; },
    setLang: setLanguage,
    toggle: toggle,
    t: t,
    apply: apply,
    merge: merge,
    onChange: onChange
  };
})();
