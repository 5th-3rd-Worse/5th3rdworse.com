export default class {
  data() {
    return {
      eleventyExcludeFromCollections: true,
      permalink: ({ site }) => (site.adsense.client ? "/ads.txt" : false),
    };
  }
  render({ site }) {
    return `google.com, ${site.adsense.client.replace("ca-", "")}, DIRECT, f08c47fec0942fa0\n`;
  }
}
