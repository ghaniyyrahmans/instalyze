import { useEffect, useMemo, useRef, useState } from "react";
import {
  DataError,
  analyzeConnections,
  mergeUsernameLists,
  parseInstagramUsernames,
  readFileAsArrayBuffer,
  readFileAsText,
} from "../lib/instagram.js";
import { readInstagramZip } from "../lib/zip.js";
import { FILE_TYPES } from "../config.js";

function toError(error) {
  if (error instanceof DataError) {
    return { type: "error", key: error.code, vars: error.vars };
  }
  if (error instanceof SyntaxError) {
    return { type: "error", key: "error.invalidStructure", vars: {} };
  }
  return { type: "error", key: "error.fileRead", vars: {} };
}

function detectJsonType(file, text) {
  const name = file.name.toLowerCase();

  if (name.includes("following")) return "following";
  if (name.includes("followers")) return "followers";

  try {
    const parsed = JSON.parse(text);

    if (
      parsed &&
      !Array.isArray(parsed) &&
      Array.isArray(parsed.relationships_following)
    ) {
      return "following";
    }

    if (Array.isArray(parsed) || Array.isArray(parsed?.relationships_followers)) {
      return "followers";
    }
  } catch {
    return null;
  }

  return null;
}

export function useInstagramData(t) {
  const [data, setData] = useState({ followers: [], following: [] });
  const [sources, setSources] = useState({ followers: [], following: [] });
  const [status, setStatus] = useState({ type: "idle", key: "", vars: {} });
  const [loading, setLoading] = useState({
    followers: false,
    following: false,
    zip: false,
    upload: false,
  });
  const [copyMessage, setCopyMessage] = useState("");
  const copyTimer = useRef(null);
  const userLoadedRef = useRef(false);

  const uploadInputRef = useRef(null);
  const followersInputRef = useRef(null);
  const followingInputRef = useRef(null);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  useEffect(() => {
    if (!import.meta.env.DEV) return;

    async function autoLoadLocalFolder() {
      if (userLoadedRef.current) return;

      try {
        const manifestResponse = await fetch("/data/", { cache: "no-store" });
        if (!manifestResponse.ok) return;

        const entries = await manifestResponse.json();
        if (!Array.isArray(entries) || !entries.length || userLoadedRef.current) {
          return;
        }

        const zip = entries.find((entry) => /\.zip$/i.test(entry.name));

        if (zip) {
          const response = await fetch(zip.url, { cache: "no-store" });
          if (!response.ok || userLoadedRef.current) return;
          const blob = await response.blob();
          if (userLoadedRef.current) return;
          await handleZip(new File([blob], zip.name, { type: "application/zip" }));
          return;
        }

        const jsonEntries = entries.filter((entry) => /\.json$/i.test(entry.name));
        if (!jsonEntries.length) return;

        const files = await Promise.all(
          jsonEntries.map(async (entry) => {
            const response = await fetch(entry.url, { cache: "no-store" });
            const text = await response.text();
            return new File([text], entry.name, { type: "application/json" });
          }),
        );

        if (userLoadedRef.current) return;
        await addUploads(files);
      } catch {
        // The local folder is optional: missing or invalid fixtures stay silent.
      }
    }

    autoLoadLocalFolder();
  }, []);

  const hasBothFiles = data.followers.length > 0 && data.following.length > 0;

  const analysis = useMemo(
    () => analyzeConnections(data.followers, data.following),
    [data.followers, data.following],
  );

  const followBackRate = analysis.following.length
    ? Math.round((analysis.mutuals.length / analysis.following.length) * 100)
    : 0;

  async function addFiles(type, fileList) {
    const files = Array.from(fileList ?? []).filter((file) =>
      /\.json$/i.test(file.name),
    );

    if (!files.length) {
      setStatus(toError(new DataError("error.fileRead")));
      return;
    }

    try {
      setLoading((current) => ({ ...current, [type]: true }));
      setStatus({
        type: "idle",
        key: "notice.processing",
        vars: { name: files.map((file) => file.name).join(", ") },
      });

      const texts = await Promise.all(files.map(readFileAsText));
      const lists = texts.map((text) => parseInstagramUsernames(text, type));
      const merged = mergeUsernameLists(lists);

      setData((current) => ({ ...current, [type]: merged }));
      setSources((current) => ({
        ...current,
        [type]: files.map((file) => ({ name: file.name })),
      }));
      userLoadedRef.current = true;
      setStatus({
        type: "success",
        key: "notice.filesRead",
        vars: {
          label: t(FILE_TYPES[type].labelKey),
          count: merged.length,
          files: files.length,
        },
      });
    } catch (error) {
      setStatus(toError(error));
    } finally {
      setLoading((current) => ({ ...current, [type]: false }));
    }
  }

  async function handleZip(file) {
    if (!file) return;

    try {
      setLoading((current) => ({ ...current, zip: true }));
      setStatus({
        type: "idle",
        key: "notice.processing",
        vars: { name: file.name },
      });

      const buffer = await readFileAsArrayBuffer(file);
      const entries = readInstagramZip(buffer);

      const followerLists = entries.followers.map((entry) =>
        parseInstagramUsernames(entry.text, "followers"),
      );
      const followingLists = entries.following.map((entry) =>
        parseInstagramUsernames(entry.text, "following"),
      );
      const followers = mergeUsernameLists(followerLists);
      const following = mergeUsernameLists(followingLists);

      setData({ followers, following });
      setSources({
        followers: entries.followers.map((entry) => ({
          name: entry.name.split("/").pop(),
        })),
        following: entries.following.map((entry) => ({
          name: entry.name.split("/").pop(),
        })),
      });
      userLoadedRef.current = true;
      setStatus({
        type: "success",
        key: "notice.zipRead",
        vars: {
          followers: followers.length,
          following: following.length,
          files: entries.followers.length + entries.following.length,
        },
      });
    } catch (error) {
      setStatus(toError(error));
    } finally {
      setLoading((current) => ({ ...current, zip: false }));
    }
  }

  async function addUploads(fileList) {
    const files = Array.from(fileList ?? []);
    if (!files.length) return;

    const zip = files.find((file) => /\.zip$/i.test(file.name));
    if (zip) {
      await handleZip(zip);
      return;
    }

    const jsonFiles = files.filter((file) => /\.json$/i.test(file.name));
    if (!jsonFiles.length) {
      setStatus(toError(new DataError("error.fileRead")));
      return;
    }

    try {
      setLoading((current) => ({ ...current, upload: true }));
      setStatus({
        type: "idle",
        key: "notice.processing",
        vars: { name: jsonFiles.map((file) => file.name).join(", ") },
      });

      const entries = await Promise.all(
        jsonFiles.map(async (file) => ({
          file,
          text: await readFileAsText(file),
        })),
      );

      const groups = { followers: [], following: [] };

      for (const entry of entries) {
        const type = detectJsonType(entry.file, entry.text);

        if (!type) throw new DataError("error.invalidStructure");
        groups[type].push(entry);
      }

      const next = {};

      for (const type of Object.keys(groups)) {
        if (!groups[type].length) continue;

        next[type] = {
          usernames: mergeUsernameLists(
            groups[type].map((entry) =>
              parseInstagramUsernames(entry.text, type),
            ),
          ),
          sources: groups[type].map((entry) => ({ name: entry.file.name })),
        };
      }

      setData((current) => ({
        followers: next.followers?.usernames ?? current.followers,
        following: next.following?.usernames ?? current.following,
      }));
      setSources((current) => ({
        followers: next.followers?.sources ?? current.followers,
        following: next.following?.sources ?? current.following,
      }));
      userLoadedRef.current = true;

      if (next.followers && next.following) {
        setStatus({
          type: "success",
          key: "notice.uploadedBoth",
          vars: {
            followers: next.followers.usernames.length,
            following: next.following.usernames.length,
          },
        });
        return;
      }

      const type = next.followers ? "followers" : "following";

      setStatus({
        type: "success",
        key: "notice.filesRead",
        vars: {
          label: t(FILE_TYPES[type].labelKey),
          count: next[type].usernames.length,
          files: next[type].sources.length,
        },
      });
    } catch (error) {
      setStatus(toError(error));
    } finally {
      setLoading((current) => ({ ...current, upload: false }));
    }
  }

  function resetAll() {
    window.clearTimeout(copyTimer.current);
    setData({ followers: [], following: [] });
    setSources({ followers: [], following: [] });
    setStatus({ type: "success", key: "notice.cleared", vars: {} });
    setCopyMessage("");

    if (uploadInputRef.current) uploadInputRef.current.value = "";
    if (followersInputRef.current) followersInputRef.current.value = "";
    if (followingInputRef.current) followingInputRef.current.value = "";
  }

  async function copyResult(usernames) {
    try {
      await navigator.clipboard.writeText(usernames.join("\n"));
      setCopyMessage("results.copySuccess");
    } catch {
      setCopyMessage("results.copyError");
    }

    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyMessage(""), 1600);
  }

  return {
    data,
    sources,
    status,
    loading,
    copyMessage,
    hasBothFiles,
    analysis,
    followBackRate,
    uploadInputRef,
    followersInputRef,
    followingInputRef,
    addFiles,
    addUploads,
    handleZip,
    resetAll,
    copyResult,
  };
}
