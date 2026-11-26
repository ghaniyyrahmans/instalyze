import { HeartHandshake, UserCheck, UserMinus, Users } from "lucide-react";

function Metric({ icon: Icon, label, value, tone }) {
  return (
    <article className={`metric ${tone}`}>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <Icon size={22} aria-hidden="true" />
    </article>
  );
}

export default function SummaryGrid({ t, analysis, hasBothFiles }) {
  if (!hasBothFiles) return null;

  return (
    <section className="summary-grid" id="summary" aria-label={t("summary.label")}>
      <Metric
        icon={Users}
        label={t("summary.followers")}
        value={analysis.followers.length}
        tone="neutral"
      />
      <Metric
        icon={UserCheck}
        label={t("summary.following")}
        value={analysis.following.length}
        tone="neutral"
      />
      <Metric
        icon={HeartHandshake}
        label={t("summary.mutual")}
        value={analysis.mutuals.length}
        tone="accent"
      />
      <Metric
        icon={UserMinus}
        label={t("summary.notFollowingBack")}
        value={analysis.notFollowingBack.length}
        tone="warning"
      />
    </section>
  );
}
