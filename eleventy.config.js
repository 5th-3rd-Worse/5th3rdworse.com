import { HtmlBasePlugin } from "@11ty/eleventy";
import site from "./src/_data/site.js";

const serving = process.env.ELEVENTY_RUN_MODE === "serve";

export default function (cfg) {
  cfg.addPlugin(HtmlBasePlugin);
  cfg.addPassthroughCopy({ "src/assets": "assets" });
  cfg.addPassthroughCopy({
    "node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2": "assets/archivo.woff2",
  });
  cfg.addPassthroughCopy({ "src/nojekyll": ".nojekyll" });
  if (site.customDomain) cfg.addPassthroughCopy({ "src/CNAME": "CNAME" });

  cfg.addFilter("usd", (cents) =>
    (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" }));
  cfg.addFilter("day", (iso) =>
    new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
      month: "short", day: "numeric", timeZone: "UTC",
    }));
  cfg.addFilter("json", (v) => JSON.stringify(v).replace(/</g, "\\u003c"));

  return {
    pathPrefix: site.customDomain || serving ? "/" : "/5th3rdworse.com/",
    dir: { input: "src", output: "docs" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
