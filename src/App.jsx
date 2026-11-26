import { useEffect, useState } from "react";
import {
  CircleHelp,
  FileJson,
  Github,
  Moon,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { RESOURCE_LINKS, RESULT_TABS } from "./config.js";
import { useInstagramData } from "./hooks/useInstagramData.js";
import { useLocale } from "./i18n/index.js";
import { downloadText, toCsv } from "./lib/export.js";
import GuideModal from "./components/GuideModal.jsx";
import InsightStrip from "./components/InsightStrip.jsx";
import LocaleSwitcher from "./components/LocaleSwitcher.jsx";
import Notice from "./components/Notice.jsx";
import ResultsPanel from "./components/ResultsPanel.jsx";
import SummaryGrid from "./components/SummaryGrid.jsx";
import UploadSection from "./components/UploadSection.jsx";

export default function App() {
  const { locale, setLocale, t } = useLocale();
  const store = useInstagramData(t);

  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    try {
      const saved = window.localStorage.getItem("instalyze.theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch {}
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("instalyze.theme", theme);
    } catch {}
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  const [activeTab, setActiveTab] = useState("notFollowingBack");
  const [query, setQuery] = useState("");
  const [sortDirection, setSortDirection] = useState("asc");
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get("tab");
    if (tab && RESULT_TABS.some((t) => t.id === tab)) setActiveTab(tab);
    const q = params.get("q");
    if (q !== null) setQuery(q);
    const sort = params.get("sort");
    if (sort === "asc" || sort === "desc") setSortDirection(sort);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    params.set("tab", activeTab);
    params.set("q", query);
    params.set("sort", sortDirection);
    history.replaceState(null, "", `${location.pathname}?${params.toString()}`);
  }, [activeTab, query, sortDirection]);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") setIsGuideOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  function handleReset() {
    store.resetAll();
    setQuery("");
    setActiveTab("notFollowingBack");
    setSortDirection("asc");
  }

  function handleExport(usernames, tab) {
    downloadText(
      `${tab}.csv`,
      toCsv(usernames),
      "text/csv;charset=utf-8",
    );
  }

  function focusFirstUpload() {
    document.getElementById("upload-any")?.focus();
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#results">
        {t("nav.skip")}
      </a>

      <header className="app-header workspace">
        <a className="wordmark" href="#page-title" translate="no">
          <img
            className="brand-mark"
            src="/logo/instalyze-lft.svg"
            alt=""
            width="44"
            height="24"
          />
          <span translate="no">instalyze</span>
        </a>
        <nav className="header-nav" aria-label={t("nav.main")}>
          <a className="header-link" href={RESOURCE_LINKS.docs[locale]}>
            <FileJson size={16} aria-hidden="true" />
            {t("nav.docs")}
          </a>
          <a
            className="header-link"
            href={RESOURCE_LINKS.github}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} aria-hidden="true" />
            {t("nav.github")}
          </a>
          <button
            type="button"
            className="theme-toggle icon-button"
            aria-pressed={theme === "dark"}
            aria-label={theme === "dark" ? t("theme.light") : t("theme.dark")}
            title={theme === "dark" ? t("theme.light") : t("theme.dark")}
            onClick={toggleTheme}
          >
            {theme === "dark" ? (
              <Sun size={16} aria-hidden="true" />
            ) : (
              <Moon size={16} aria-hidden="true" />
            )}
            <span className="sr-only">
              {theme === "dark" ? t("theme.light") : t("theme.dark")}
            </span>
          </button>
        </nav>
        <LocaleSwitcher locale={locale} setLocale={setLocale} t={t} />
      </header>

      <main className="workspace">
        <section className="hero" aria-labelledby="page-title">
          <div className="hero-copy">
            <h1 id="page-title">{t("hero.title")}</h1>
            <p className="hero-summary">{t("hero.summary")}</p>
            <button
              type="button"
              className="outline-button"
              onClick={() => setIsGuideOpen(true)}
            >
              <CircleHelp size={18} aria-hidden="true" />
              {t("hero.guide")}
            </button>
          </div>
        </section>

        <section className="privacy-bar" aria-label={t("privacy.title")}>
          <ShieldCheck size={22} aria-hidden="true" />
          <div>
            <strong>{t("privacy.title")}</strong>
            <span>{t("privacy.desc")}</span>
          </div>
        </section>

        <UploadSection
          t={t}
          sources={store.sources}
          counts={{
            followers: store.data.followers.length,
            following: store.data.following.length,
          }}
          loading={store.loading}
          addFiles={store.addFiles}
          addUploads={store.addUploads}
          uploadInputRef={store.uploadInputRef}
          followersInputRef={store.followersInputRef}
          followingInputRef={store.followingInputRef}
        />

        <Notice status={store.status} t={t} />

        <SummaryGrid
          t={t}
          analysis={store.analysis}
          hasBothFiles={store.hasBothFiles}
        />

        <InsightStrip
          t={t}
          hasBothFiles={store.hasBothFiles}
          followBackRate={store.followBackRate}
          analysis={store.analysis}
        />

        <ResultsPanel
          t={t}
          analysis={store.analysis}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          query={query}
          setQuery={setQuery}
          sortDirection={sortDirection}
          setSortDirection={setSortDirection}
          hasBothFiles={store.hasBothFiles}
          onCopy={store.copyResult}
          copyMessage={store.copyMessage}
          onExport={handleExport}
          onReset={handleReset}
          onOpenGuide={() => setIsGuideOpen(true)}
          onPickFiles={focusFirstUpload}
        />
      </main>

      <footer className="app-footer workspace">
        <nav className="footer-links" aria-label={t("footer.guides")}>
          <a href="/cek-unfollowers-instagram-tanpa-login/">
            {t("footer.guide.noLogin")}
          </a>
          <a href="/cara-melihat-siapa-yang-unfollow-akun-ig/">
            {t("footer.guide.seeUnfollow")}
          </a>
          <a href={RESOURCE_LINKS.docs.id}>{t("footer.guide.download")}</a>
          <a href="/instagram-unfollower-checker/">
            {t("footer.guide.en")}
          </a>
        </nav>
        <span>{t("footer")}</span>
      </footer>

      {isGuideOpen && (
        <GuideModal onClose={() => setIsGuideOpen(false)} t={t} />
      )}
    </div>
  );
}
