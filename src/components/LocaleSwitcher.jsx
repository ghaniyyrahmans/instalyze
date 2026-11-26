export default function LocaleSwitcher({ locale, setLocale, t }) {
  return (
    <div className="locale-switcher" role="group" aria-label={t("locale.label")}>
      {["id", "en"].map((code) => (
        <button
          key={code}
          type="button"
          className={locale === code ? "locale-option active" : "locale-option"}
          aria-pressed={locale === code}
          onClick={() => setLocale(code)}
        >
          {t(`locale.${code}`)}
        </button>
      ))}
    </div>
  );
}
