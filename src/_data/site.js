export default {
  name: "5th 3rd Worse",
  url: "https://www.5th3rdworse.com",
  // false: temporary GitHub Pages hosting under /5th3rdworse.com/, hidden from
  // search engines. Set to true once the domain is registered and its DNS points
  // at the host: restores root links, CNAME, canonical URLs, sitemap and indexing.
  customDomain: true,
  published: "2026-12-27",
  updated: "2026-12-28",
  contact: "", // public email for corrections; shown on /about/ when set
  // Paste your AdSense publisher ID and ad unit IDs here, then `npm run build`.
  // Until a slot has an ID, nothing is rendered for it on the live site
  // (`npm run dev` shows labelled placeholders). ads.txt is generated too.
  adsense: {
    client: "", // "ca-pub-0000000000000000"
    slots: { top: "", middle: "", bottom: "" },
  },
};
