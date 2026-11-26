import { HeartHandshake, UserCheck, UserMinus, Users } from "lucide-react";

export const FILE_TYPES = {
  followers: {
    labelKey: "upload.followers",
    filenameKey: "upload.filename.followers",
    icon: Users,
  },
  following: {
    labelKey: "upload.following",
    filenameKey: "upload.filename.following",
    icon: UserCheck,
  },
};

export const RESULT_TABS = [
  {
    id: "notFollowingBack",
    labelKey: "results.tab.notFollowingBack",
    helperKey: "results.helper.notFollowingBack",
    icon: UserMinus,
  },
  {
    id: "youDontFollowBack",
    labelKey: "results.tab.youDontFollowBack",
    helperKey: "results.helper.youDontFollowBack",
    icon: UserCheck,
  },
  {
    id: "mutuals",
    labelKey: "results.tab.mutuals",
    helperKey: "results.helper.mutuals",
    icon: HeartHandshake,
  },
];

export const RESOURCE_LINKS = {
  accountsCenter: "https://accountscenter.instagram.com/info_and_permissions/dyi/",
  docs: {
    id: "/cara-download-data-instagram/",
    en: "/how-to-download-instagram-data/",
  },
  github: "https://github.com/ghaniyyrahmans/instalyze",
};
