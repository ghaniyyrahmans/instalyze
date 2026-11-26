import { useEffect, useRef, useState } from "react";
import {
  CircleHelp,
  FileJson,
  Github,
  Menu,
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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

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
    const params = new URLSearchParams();
    if (activeTab !== "notFollowingBack") params.set("tab", activeTab);
    if (query) params.set("q", query);
    if (sortDirection !== "asc") params.set("sort", sortDirection);
    const search = params.toString();
    history.replaceState(
      null,
      "",
      `${location.pathname}${search ? `?${search}` : ""}`,
    );
  }, [activeTab, query, sortDirection]);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") setIsGuideOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    function closeMenuOnEscape(event) {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    }
    window.addEventListener("keydown", closeMenuOnEscape);
    return () => window.removeEventListener("keydown", closeMenuOnEscape);
  }, [isMenuOpen]);

  function handleReset() {
    store.resetAll();
    setQuery("");
    setActiveTab("notFollowingBack");
    setSortDirection("asc");
  }

  function handleBrandClick() {
    setQuery("");
    setActiveTab("notFollowingBack");
    setSortDirection("asc");
    history.replaceState(null, "", location.pathname);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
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
        <nav className="header-nav" aria-label={t("nav.main")}>
          <button
            type="button"
            className="wordmark"
            onClick={handleBrandClick}
            translate="no"
          >
            <img
              className="brand-mark"
              src="/logo/instalyze-lft.svg"
              alt=""
              width="44"
              height="24"
            />
            <span translate="no">instalyze</span>
          </button>
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle"
            aria-expanded={isMenuOpen}
            aria-controls="header-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <Menu size={18} aria-hidden="true" />
            {t("nav.menu")}
          </button>
          <div
            id="header-menu"
            className={`header-menu${isMenuOpen ? " open" : ""}`}
          >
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
            <div className="menu-utilities">
              <LocaleSwitcher locale={locale} setLocale={setLocale} t={t} />
              <button
                type="button"
                className="theme-toggle icon-button"
                aria-pressed={theme === "dark"}
                aria-label={
                  theme === "dark" ? t("theme.light") : t("theme.dark")
                }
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
            </div>
          </div>
        </nav>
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
        <nav className="footer-guides" aria-labelledby="footer-guides-label">
          <span className="footer-guides-label" id="footer-guides-label">
            {t("footer.guides")}
          </span>
          <ul className="footer-guide-list">
            <li>
              <a href="/cek-unfollowers-instagram-tanpa-login/">
                {t("footer.guide.noLogin")}
              </a>
            </li>
            <li>
              <a href="/cara-melihat-siapa-yang-unfollow-akun-ig/">
                {t("footer.guide.seeUnfollow")}
              </a>
            </li>
            <li>
              <a href={RESOURCE_LINKS.docs.id}>{t("footer.guide.download")}</a>
            </li>
            <li>
              <a href="/instagram-unfollower-checker/">
                {t("footer.guide.en")}
              </a>
            </li>
          </ul>
        </nav>
        <span className="footer-note">{t("footer")}</span>
      </footer>

      {isGuideOpen && (
        <GuideModal onClose={() => setIsGuideOpen(false)} t={t} />
      )}
    </div>
  );
}
