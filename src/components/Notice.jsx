import { Check, X } from "lucide-react";

export default function Notice({ status, t }) {
  if (!status.key) return null;

  const Icon = status.type === "error" ? X : Check;

  return (
    <div
      className={`notice ${status.type}`}
      role={status.type === "error" ? "alert" : "status"}
      aria-live={status.type === "error" ? "assertive" : "polite"}
    >
      <Icon size={18} aria-hidden="true" />
      <span>{t(status.key, status.vars)}</span>
    </div>
  );
}
