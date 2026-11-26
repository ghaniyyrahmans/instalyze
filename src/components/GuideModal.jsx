import { useEffect, useRef } from "react";
import { ExternalLink, ShieldCheck, X } from "lucide-react";
import { RESOURCE_LINKS } from "../config.js";

const STEP_COUNT = 10;

export default function GuideModal({ onClose, t }) {
  const dialogRef = useRef(null);
  const previouslyFocusedRef = useRef(null);

  useEffect(() => {
    previouslyFocusedRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = dialogRef.current;
    const selector =
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const getItems = () => Array.from(dialog?.querySelectorAll(selector) ?? []);

    const items = getItems();
    if (items.length) items[0].focus();
    else dialog?.focus();

    function trapFocus(event) {
      if (event.key !== "Tab" || !dialog) return;
      const items = getItems();
      if (!items.length) return;

      const first = items[0];
      const last = items[items.length - 1];

      if (!dialog.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", trapFocus);
    return () => {
      document.removeEventListener("keydown", trapFocus);
      document.body.style.overflow = previousOverflow;
      previouslyFocusedRef.current?.focus?.();
    };
  }, []);

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        ref={dialogRef}
        className="guide-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-title"
        tabIndex={-1}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-head">
          <div>
            <span className="section-kicker">{t("guide.kicker")}</span>
            <h2 id="guide-title">{t("guide.title")}</h2>
          </div>
          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            title={t("guide.close")}
            aria-label={t("guide.close")}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="guide-options">
          <div className="guide-option">
            <strong>{t("guide.optionManual")}</strong>
            <ol className="guide-steps">
              {Array.from({ length: STEP_COUNT }, (_, index) => (
                <li key={index}>{t(`guide.steps.${index}`)}</li>
              ))}
            </ol>
          </div>

          <p className="guide-or">{t("guide.or")}</p>

          <div className="guide-option">
            <strong>{t("guide.optionDirect")}</strong>
            <p className="guide-direct-hint">{t("guide.direct")}</p>
            <a
              className="primary-button guide-link"
              href={RESOURCE_LINKS.accountsCenter}
              target="_blank"
              rel="noreferrer"
              aria-label={t("guide.openAccountsLabel")}
            >
              <ExternalLink size={18} aria-hidden="true" />
              {t("guide.openAccounts")}
            </a>
          </div>
        </div>

        <div className="modal-note">
          <ShieldCheck size={18} aria-hidden="true" />
          <p>{t("guide.note")}</p>
        </div>
      </section>
    </div>
  );
}
