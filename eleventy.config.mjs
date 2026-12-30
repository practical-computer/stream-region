import { RenderPlugin } from "@11ty/eleventy";
import eleventyNavigationPlugin from "@11ty/eleventy-navigation";
import { rolldown } from "rolldown"
import { outdent } from "outdent";

const markdownShortcode = (children) => { return outdent`${children}` };

async function buildJS() {
  const bundle = await rolldown({
    input: {
      "app": "demo/docs/scripts/app.js",
      "polyfills": "demo/docs/scripts/polyfills.js",
      "light-dark-mode": "demo/docs/scripts/light-dark-mode.js"
    },
  })

  await bundle.write({format: 'esm', dir: "_site"})
}

export default async function (eleventyConfig) {
  eleventyConfig.on("eleventy.before", async ({ directories, runMode, outputMode }) => {
    await buildJS()
  });

  eleventyConfig.addPlugin(RenderPlugin)
  eleventyConfig.addPlugin(eleventyNavigationPlugin)

  eleventyConfig.addWatchTarget("./src");
  eleventyConfig.addPassthroughCopy("demo/docs/**/*.css")

  eleventyConfig.addPairedShortcode(`markdown`, markdownShortcode)
};

// This named export is optional
export const config = {
  dir: {
    input: "demo/docs"
  },
  markdownTemplateEngine: "njk",
  htmlTemplateEngine: "njk",
};
