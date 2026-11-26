const en = {
  "meta.title": "instalyze - Check Instagram Unfollowers and Mutuals",
  "meta.description":
    "Check who does not follow you back on Instagram and find mutual followers from a JSON export. Processed in your browser, with no data upload.",
  "og.title": "instalyze - Check Instagram Unfollowers and Mutuals",
  "og.description":
    "Upload a ZIP or JSON files from your Instagram data export to check unfollowers, mutual followers, followers, and following locally in your browser.",
  "twitter.title": "instalyze - Check Instagram Unfollowers and Mutuals",
  "twitter.description":
    "Check who does not follow you back on Instagram and find mutual followers from a JSON export. Processed in your browser, no data upload.",

  "nav.skip": "Skip to results",
  "nav.main": "Main navigation",
  "nav.docs": "Data guide",
  "nav.github": "GitHub",
  "nav.menu": "Menu",
  "locale.label": "Language",
  "locale.id": "ID",
  "locale.en": "EN",
  "theme.light": "Light mode",
  "theme.dark": "Dark mode",

  "hero.title": "Analyze Instagram followers and following from JSON files.",
  "hero.summary":
    "See who does not follow you back, your mutual followers, your followers, and who you follow. Files are processed in your browser and never sent to a server.",
  "hero.guide": "How to get the JSON",

  "privacy.title": "Data stays in your browser",
  "privacy.desc":
    "The files you choose are not sent to a server and are not stored by this app.",

  "upload.title": "Upload Instagram data",
  "upload.subtitle":
    "One export ZIP or JSON files. The file type is detected automatically.",
  "upload.dropTitle": "Drop a ZIP or JSON here",
  "upload.dropHint":
    "We find followers_*.json and following.json inside the ZIP, or read the JSON files you choose.",
  "upload.pickFile": "Choose files",
  "upload.processing": "Processing…",
  "upload.sources": "File sources",
  "upload.followers": "Followers",
  "upload.following": "Following",
  "upload.filename.followers": "followers_1.json",
  "upload.filename.following": "following.json",
  "upload.accounts": "{count} accounts",
  "upload.pick": "Choose files",
  "upload.choose": "Choose",
  "upload.replace": "Replace",

  "notice.processing": "Processing {name}…",
  "notice.filesRead": "{label} read: {count} accounts from {files} files.",
  "notice.uploadedBoth":
    "Followers and following read: {followers} and {following} accounts.",
  "notice.zipRead":
    "ZIP read: {followers} followers and {following} following from {files} files.",
  "notice.cleared": "Data cleared.",

  "error.fileRead": "The file could not be read.",
  "error.invalidStructure": "The JSON structure does not match an Instagram export.",
  "error.noUsername":
    "The file was read, but no usernames were found. Use a JSON file from the Followers and following export.",
  "error.zipInvalid": "The ZIP is invalid, damaged, or password protected.",
  "error.zipNoJson":
    "No followers or following file was found in the ZIP. Look for the followers_and_following folder after extracting it.",
  "error.zipMissingFollowers": "No followers file was found in the ZIP.",
  "error.zipMissingFollowing": "No following file was found in the ZIP.",

  "summary.label": "Analysis summary",
  "summary.followers": "Followers",
  "summary.following": "Following",
  "summary.mutual": "Mutual",
  "summary.notFollowingBack": "Not following back",

  "insight.label": "Follow back rate",
  "insight.kicker": "Follow back rate",
  "insight.desc":
    "{mutual} of the {following} accounts you follow also follow you back.",

  "results.label": "Analysis results",
  "results.kicker": "Results",
  "results.sort": "Change result order",
  "results.sortAsc": "Sort A to Z",
  "results.sortDesc": "Sort Z to A",
  "results.copy": "Copy results",
  "results.csv": "Download CSV",
  "results.reset": "Reset all data",
  "results.search": "Search username",
  "results.searchPlaceholder": "Search username…",
  "results.clearSearch": "Clear search",
  "results.accounts": "{count} accounts",
  "results.tab.notFollowingBack": "Not Following Back",
  "results.tab.youDontFollowBack": "You Don't Follow",
  "results.tab.mutuals": "Mutual",
  "results.helper.notFollowingBack":
    "Accounts you follow that do not follow you back.",
  "results.helper.youDontFollowBack":
    "Accounts that follow you that you do not follow back.",
  "results.helper.mutuals": "Accounts that follow you and you follow back.",
  "results.empty.noFiles":
    "Upload followers_1.json and following.json, or one Instagram export ZIP.",
  "results.empty.noMatch": "No username matches this search.",
  "results.copySuccess": "Results copied to clipboard.",
  "results.copyError": "Could not copy the results. Use Download CSV instead.",
  "results.openProfile": "Open @{username} profile in a new tab",
  "results.open": "Open",

  disclaimer:
    "Profile links are built from usernames in the Instagram JSON files. If a page says 'Sorry, this page isn't available' or 'user not found', the account was deleted, deactivated, or is unavailable. This app does not check whether profiles still exist, so your data stays in your browser.",

  "guide.kicker": "Instagram data guide",
  "guide.title": "How to get the JSON files",
  "guide.close": "Close guide",
  "guide.openAccounts": "Open Accounts Center",
  "guide.openAccountsLabel": "Open Instagram Accounts Center in a new tab",
  "guide.optionManual": "From the Instagram app",
  "guide.or": "Or",
  "guide.optionDirect": "Go straight to Accounts Center",
  "guide.direct":
    "Open the link below, then choose the account information you want to export.",
  "guide.note":
    "Files are chosen in your browser and processed locally. This app does not upload JSON files to a server.",
  "guide.steps.0": "Open Instagram and go to Settings and privacy.",
  "guide.steps.1": "Select Accounts Center.",
  "guide.steps.2": "Open Your information and permissions.",
  "guide.steps.3": "Choose Download your information.",
  "guide.steps.4": "Create a new download request.",
  "guide.steps.5": "Choose Select types of information.",
  "guide.steps.6": "Select Followers and following only.",
  "guide.steps.7": "Set the format to JSON, then submit the request.",
  "guide.steps.8": "When the ZIP is ready, download and extract it.",
  "guide.steps.9":
    "Find the followers_and_following folder and use the JSON files inside it.",

  footer: "Built and maintained by ghaniyyrahmans as a portfolio project.",
  "footer.guides": "Related guides",
  "footer.guide.noLogin": "Check without login",
  "footer.guide.seeUnfollow": "See who unfollowed you",
  "footer.guide.download": "Download JSON data",
  "footer.guide.en": "Instagram unfollower checker",
};

export default en;
