import type { Site, SocialObjects } from "./types";

export const SITE: Site = {
  website: "https://hikimay.github.io/",
  author: "Yasunari Hikima",
  authorJa: "引間　泰成",
  authorJaHiragana: "ひきま　やすなり",
  desc: "Yasunari Hikima's webpage",
  title: "Yasunari Hikima",
  // ogImage: "ogimage.jpg", // the image should be in the public folder
  lightAndDarkMode: true,
  postPerPage: 7,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
};

export const LOCALE = {
  lang: "en", // html lang code. Set this empty and default will be "en"
  langTag: ["en-EN"], // BCP 47 Language Tags. Set this empty [] to use the environment default
} as const;

export const SOCIALS: SocialObjects = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/yasunari-hikima-850a271ba/",
    linkTitle: `${SITE.title} on LinkedIn`,
    active: true,
  },
];
