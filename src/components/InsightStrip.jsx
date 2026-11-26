import { ShieldCheck } from "lucide-react";

export default function InsightStrip({ t, hasBothFiles, followBackRate, analysis }) {
  if (!hasBothFiles) return null;

  return (
    <section className="insight-strip" aria-label={t("insight.label")}>
      <div className="insight-heading">
        <div>
          <span className="section-kicker">{t("insight.kicker")}</span>
          <strong>{followBackRate}%</strong>
        </div>
        <ShieldCheck size={22} aria-hidden="true" />
      </div>
      <div
        className="progress-track"
        role="meter"
        aria-valuenow={followBackRate}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={t("insight.label")}
      >
        <div className="progress-fill" style={{ width: `${followBackRate}%` }} />
      </div>
      <p>
        {t("insight.desc", {
          mutual: analysis.mutuals.length,
          following: analysis.following.length,
        })}
      </p>
    </section>
  );
}
