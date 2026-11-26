import { strFromU8, unzipSync } from "fflate";
import { DataError } from "./instagram.js";

const FOLLOWERS_PATTERN = /(^|\/)followers(?:[_-]\d+)?\.json$/i;
const FOLLOWING_PATTERN = /(^|\/)following(?:[_-]\d+)?\.json$/i;

function wantedEntries({ name, compression }) {
  const path = name.replace(/\\/g, "/");
  const supported = compression === 0 || compression === 8;

  return (
    supported &&
    !path.startsWith("__MACOSX/") &&
    (FOLLOWERS_PATTERN.test(path) || FOLLOWING_PATTERN.test(path))
  );
}

function canonicalFirst(a, b) {
  const aCanonical = /followers_and_following/i.test(a.name) ? 0 : 1;
  const bCanonical = /followers_and_following/i.test(b.name) ? 0 : 1;

  return aCanonical - bCanonical || a.name.localeCompare(b.name);
}

export function readInstagramZip(buffer) {
  let entries;

  try {
    entries = unzipSync(new Uint8Array(buffer), { filter: wantedEntries });
  } catch {
    throw new DataError("error.zipInvalid");
  }

  const followers = [];
  const following = [];

  for (const [name, bytes] of Object.entries(entries)) {
    const path = name.replace(/\\/g, "/");
    const entry = { name, text: strFromU8(bytes) };

    if (FOLLOWERS_PATTERN.test(path)) {
      followers.push(entry);
    } else if (FOLLOWING_PATTERN.test(path)) {
      following.push(entry);
    }
  }

  if (!followers.length && !following.length) {
    throw new DataError("error.zipNoJson");
  }
  if (!followers.length) {
    throw new DataError("error.zipMissingFollowers");
  }
  if (!following.length) {
    throw new DataError("error.zipMissingFollowing");
  }

  return {
    followers: followers.sort(canonicalFirst),
    following: following.sort(canonicalFirst),
  };
}
