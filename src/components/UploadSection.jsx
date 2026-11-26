import { useState } from "react";
import { Loader2, Upload } from "lucide-react";
import { FILE_TYPES } from "../config.js";

export default function UploadSection({
  t,
  sources,
  counts,
  loading,
  addFiles,
  addUploads,
  uploadInputRef,
  followersInputRef,
  followingInputRef,
}) {
  const [dragDepth, setDragDepth] = useState(0);
  const isDragging = dragDepth > 0;
  const isBusy = loading.upload || loading.zip;
  const inputRefs = {
    followers: followersInputRef,
    following: followingInputRef,
  };

  function handleDrop(event) {
    event.preventDefault();
    setDragDepth(0);
    addUploads(event.dataTransfer.files);
  }

  return (
    <section className="upload-section" id="upload" aria-labelledby="upload-title">
      <div className="upload-card">
        <div className="upload-head">
          <h2 className="section-title" id="upload-title">
            {t("upload.title")}
          </h2>
          <p className="upload-subtitle">{t("upload.subtitle")}</p>
        </div>

        <label
          className={`upload-drop ${isDragging ? "dragging" : ""}`}
          htmlFor="upload-any"
          aria-busy={isBusy}
          onDragEnter={(event) => {
            event.preventDefault();
            setDragDepth((depth) => depth + 1);
          }}
          onDragLeave={(event) => {
            event.preventDefault();
            setDragDepth((depth) => Math.max(0, depth - 1));
          }}
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
        >
          <input
            ref={uploadInputRef}
            id="upload-any"
            name="instagram-export"
            className="sr-only"
            type="file"
            accept=".zip,.json,application/zip,application/json"
            multiple
            autoComplete="off"
            onChange={(event) => {
              addUploads(event.target.files);
              event.target.value = "";
            }}
          />
          <span className="upload-drop-icon">
            <Upload size={20} aria-hidden="true" />
          </span>
          <span className="upload-drop-copy">
            <strong>{t("upload.dropTitle")}</strong>
            <small>{t("upload.dropHint")}</small>
          </span>
          <span className="upload-drop-action">
            {isBusy ? (
              <>
                <Loader2 size={16} aria-hidden="true" />
                {t("upload.processing")}
              </>
            ) : (
              t("upload.pickFile")
            )}
          </span>
        </label>

        <ul className="upload-sources" aria-label={t("upload.sources")}>
          {Object.entries(FILE_TYPES).map(([type, config]) => {
            const Icon = config.icon;
            const files = sources[type];
            const isFilled = files.length > 0;
            const busy = loading[type];
            const fileLabel = files.map((file) => file.name).join(", ");

            return (
              <li
                key={type}
                className={`upload-source ${isFilled ? "is-filled" : ""}`}
              >
                <span className="source-icon">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="source-copy">
                  <strong>{t(config.labelKey)}</strong>
                  <small title={isFilled ? fileLabel : undefined}>
                    {isFilled
                      ? `${fileLabel} · ${t("upload.accounts", { count: counts[type] })}`
                      : t(config.filenameKey)}
                  </small>
                </span>
                <label
                  className="source-action"
                  htmlFor={`${type}-upload`}
                  aria-busy={busy}
                >
                  {busy && <Loader2 size={15} aria-hidden="true" />}
                  {isFilled ? t("upload.replace") : t("upload.choose")}
                  <input
                    ref={inputRefs[type]}
                    id={`${type}-upload`}
                    name={`${type}-json`}
                    className="sr-only"
                    type="file"
                    accept=".json,application/json"
                    multiple
                    autoComplete="off"
                    onChange={(event) => {
                      addFiles(type, event.target.files);
                      event.target.value = "";
                    }}
                  />
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
