export default function (cfg) {
  cfg.addPassthroughCopy({ "src/assets": "assets" });
  cfg.addPassthroughCopy({
    "node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2": "assets/archivo.woff2",
  });
  cfg.addPassthroughCopy({ "src/CNAME": "CNAME", "src/nojekyll": ".nojekyll" });

  cfg.addFilter("usd", (cents) =>
    (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" }));
  cfg.addFilter("day", (iso) =>
    new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
      month: "short", day: "numeric", timeZone: "UTC",
    }));
  cfg.addFilter("json", (v) => JSON.stringify(v).replace(/</g, "\\u003c"));

  return {
    dir: { input: "src", output: "docs" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
