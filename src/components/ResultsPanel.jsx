import { useMemo } from "react";
import {
  AlertTriangle,
  ArrowDownAZ,
  ArrowUpAZ,
  BarChart3,
  Check,
  Clipboard,
  Download,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { RESULT_TABS } from "../config.js";

function UserList({ users, emptyKey, t, onAction, actionLabel, onSecondary, secondaryLabel }) {
  if (!users.length) {
    return (
      <div className="empty-state">
        <BarChart3 size={28} aria-hidden="true" />
        <p>{t(emptyKey)}</p>
        <div className="empty-actions">
          <button type="button" className="primary-button" onClick={onAction}>
            {actionLabel}
          </button>
          {secondaryLabel && (
            <button type="button" className="text-button" onClick={onSecondary}>
              {secondaryLabel}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <ul className="user-list">
      {users.map((username) => (
        <li key={username}>
          <span className="user-avatar" aria-hidden="true">
            @{username.slice(0, 1)}
          </span>
          <span className="user-name">@{username}</span>
          <a
            href={`https://www.instagram.com/${username}/`}
            target="_blank"
            rel="noreferrer"
            aria-label={t("results.openProfile", { username })}
          >
            {t("results.open")}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function ResultsPanel({
  t,
  analysis,
  activeTab,
  setActiveTab,
  query,
  setQuery,
  sortDirection,
  setSortDirection,
  hasBothFiles,
  onCopy,
  copyMessage,
  onExport,
  onReset,
  onOpenGuide,
  onPickFiles,
}) {
  const activeResult = analysis[activeTab] ?? [];

  const filteredResult = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const result = normalizedQuery
      ? activeResult.filter((username) =>
          username.toLowerCase().includes(normalizedQuery),
        )
      : activeResult;

    return [...result].sort((a, b) => {
      const compared = a.localeCompare(b);
      return sortDirection === "asc" ? compared : -compared;
    });
  }, [activeResult, query, sortDirection]);

  const activeTabConfig = RESULT_TABS.find((tab) => tab.id === activeTab);

  function handleTabKeyDown(event) {
    const currentIndex = RESULT_TABS.findIndex((tab) => tab.id === activeTab);
    let nextIndex = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % RESULT_TABS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + RESULT_TABS.length) % RESULT_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = RESULT_TABS.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const nextId = RESULT_TABS[nextIndex].id;
    setActiveTab(nextId);
    document.getElementById(`tab-${nextId}`)?.focus();
  }

  const emptyKey = hasBothFiles
    ? "results.empty.noMatch"
    : "results.empty.noFiles";

  return (
    <section className="results-panel" id="results" aria-label={t("results.label")}>
      <div className="panel-head">
        <div>
          <span className="section-kicker">{t("results.kicker")}</span>
          <h2>{t(activeTabConfig.labelKey)}</h2>
        </div>
        <div className="actions">
          <button
            type="button"
            className="action-button"
            onClick={() =>
              setSortDirection(sortDirection === "asc" ? "desc" : "asc")
            }
            title={t("results.sort")}
            aria-label={
              sortDirection === "asc"
                ? `${t("results.sortAsc")} (A-Z)`
                : `${t("results.sortDesc")} (Z-A)`
            }
          >
            {sortDirection === "asc" ? (
              <ArrowDownAZ size={18} aria-hidden="true" />
            ) : (
              <ArrowUpAZ size={18} aria-hidden="true" />
            )}
            <span className="action-label">
              {sortDirection === "asc" ? "A-Z" : "Z-A"}
            </span>
          </button>
          <button
            type="button"
            className="action-button"
            onClick={() => onCopy(filteredResult)}
            disabled={!filteredResult.length}
            title={t("results.copy")}
            aria-label={t("results.copy")}
          >
            {copyMessage ? (
              <Check size={18} aria-hidden="true" />
            ) : (
              <Clipboard size={18} aria-hidden="true" />
            )}
            <span className="action-label">{t("results.copy")}</span>
          </button>
          <button
            type="button"
            className="action-button"
            onClick={() => onExport(filteredResult, activeTab)}
            disabled={!filteredResult.length}
            title={t("results.csv")}
            aria-label={t("results.csv")}
          >
            <Download size={18} aria-hidden="true" />
            <span className="action-label">{t("results.csv")}</span>
          </button>
          <button
            type="button"
            className="action-button danger"
            onClick={onReset}
            title={t("results.reset")}
            aria-label={t("results.reset")}
          >
            <RotateCcw size={18} aria-hidden="true" />
            <span className="action-label">{t("results.reset")}</span>
          </button>
        </div>
      </div>

      <div className="tabs" role="tablist" aria-label={t("results.label")}>
        {RESULT_TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              className={activeTab === tab.id ? "tab active" : "tab"}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={handleTabKeyDown}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls="results-panel-content"
              tabIndex={activeTab === tab.id ? 0 : -1}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{t(tab.labelKey)}</span>
              <strong>{analysis[tab.id].length}</strong>
            </button>
          );
        })}
      </div>

      <div
        id="results-panel-content"
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        tabIndex={0}
      >
        <div className="search-row">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            name="username-query"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("results.searchPlaceholder")}
            aria-label={t("results.search")}
            autoComplete="off"
            spellCheck={false}
          />
          {query && (
            <button
              type="button"
              className="search-clear"
              onClick={() => {
                setQuery("");
                document.querySelector('input[name="username-query"]')?.focus();
              }}
              aria-label={t("results.clearSearch")}
              title={t("results.clearSearch")}
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="result-meta">
          <p>{t(activeTabConfig.helperKey)}</p>
          <span>{t("results.accounts", { count: filteredResult.length })}</span>
        </div>

        <UserList
          users={filteredResult}
          emptyKey={emptyKey}
          t={t}
          onAction={
            hasBothFiles ? () => setQuery("") : onPickFiles
          }
          actionLabel={
            hasBothFiles ? t("results.clearSearch") : t("upload.pick")
          }
          onSecondary={onOpenGuide}
          secondaryLabel={hasBothFiles ? undefined : t("hero.guide")}
        />

        <aside className="disclaimer-bar" aria-label={t("results.label")}>
          <AlertTriangle size={16} className="disclaimer-icon" aria-hidden="true" />
          <span className="disclaimer-text">{t("disclaimer")}</span>
        </aside>
      </div>
      <span className="sr-only" role="status" aria-live="polite">
        {copyMessage ? t(copyMessage) : ""}
      </span>
    </section>
  );
}
