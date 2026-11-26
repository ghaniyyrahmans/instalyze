export class DataError extends Error {
  constructor(code, vars = {}) {
    super(code);
    this.name = "DataError";
    this.code = code;
    this.vars = vars;
  }
}

function extractUsername(item) {
  const stringListUsername = item?.string_list_data?.find(
    (entry) => entry?.value,
  )?.value;

  return (
    stringListUsername || item?.title || item?.value || item?.username || null
  );
}

export function uniqueSortedUsernames(values) {
  return [
    ...new Set(
      values.map((name) =>
        String(name ?? "")
          .trim()
          .toLowerCase(),
      ),
    ),
  ]
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b));
}

export function mergeUsernameLists(lists) {
  return uniqueSortedUsernames(lists.flat());
}

export function parseInstagramUsernames(rawData, type) {
  const data = typeof rawData === "string" ? JSON.parse(rawData) : rawData;
  const list =
    type === "following"
      ? (data.relationships_following ?? data)
      : (data.relationships_followers ?? data);

  if (!Array.isArray(list)) {
    throw new DataError("error.invalidStructure");
  }

  const usernames = uniqueSortedUsernames(list.map(extractUsername));

  if (!usernames.length) {
    throw new DataError("error.noUsername");
  }

  return usernames;
}

export function analyzeConnections(followers, following) {
  const followersSet = new Set(followers);
  const followingSet = new Set(following);

  return {
    followers,
    following,
    mutuals: followers.filter((username) => followingSet.has(username)),
    notFollowingBack: following.filter(
      (username) => !followersSet.has(username),
    ),
    youDontFollowBack: followers.filter(
      (username) => !followingSet.has(username),
    ),
  };
}

export function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new DataError("error.fileRead"));
    reader.readAsText(file);
  });
}

export function readFileAsArrayBuffer(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new DataError("error.fileRead"));
    reader.readAsArrayBuffer(file);
  });
}
