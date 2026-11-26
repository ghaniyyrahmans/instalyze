import { useCallback, useEffect, useState } from "react";
import en from "./en.js";
import id from "./id.js";

const dictionaries = { id, en };
const STORAGE_KEY = "instalyze.locale";

function isLocale(value) {
  return value === "id" || value === "en";
}

function resolveLocale() {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (isLocale(fromUrl)) return fromUrl;

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    // Storage can be unavailable in private browsing.
  }

  return "id";
}

function translate(locale, key, vars = {}) {
  const template = dictionaries[locale][key] ?? dictionaries.en[key] ?? key;

  return template.replace(/\{(\w+)\}/g, (match, name) => {
    if (!Object.hasOwn(vars, name)) return match;
    const value = vars[name];
    return typeof value === "number"
      ? new Intl.NumberFormat(locale).format(value)
      : String(value);
  });
}

export function useLocale() {
  const [locale, setLocaleState] = useState(resolveLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = translate(locale, "meta.title");

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content = translate(locale, "meta.description");
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.content = translate(locale, "og.title");
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.content = translate(locale, "og.description");
    }

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) {
      ogLocale.content = locale === "id" ? "id_ID" : "en_US";
    }

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) {
      twitterTitle.content = translate(locale, "twitter.title");
    }

    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) {
      twitterDesc.content = translate(locale, "twitter.description");
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Persistence is optional; the URL still carries the choice.
    }
  }, [locale]);

  const t = useCallback(
    (key, vars) => translate(locale, key, vars),
    [locale],
  );

  const setLocale = useCallback((next) => {
    if (!isLocale(next)) return;
    setLocaleState(next);

    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState(null, "", url);
  }, []);

  return { locale, setLocale, t };
}

export const formatNumber = (value, locale) =>
  new Intl.NumberFormat(locale).format(value);
