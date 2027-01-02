const sass = require('sass');
const path = require('node:path');
const moment = require('moment');
const pluginRss = require("@11ty/eleventy-plugin-rss");
const rssPlugin = pluginRss.default;


// Case study tags, used in the markdown files
const attr = (value = "") => String(value).replace(/"/g, "&quot;");
const image = (src, alt, cls = "") =>
  `<img${cls ? ` class="${cls}"` : ""} loading="lazy" src="${src}" alt="${attr(alt)}">`;
const figureHtml = (size, body, caption) =>
  `<figure class="${size} page-margin">\n${body}\n${caption ? `<figcaption class="caption small-text-16 mono">${caption}</figcaption>\n` : ""}</figure>`;


module.exports = function(eleventyConfig) {
  // {% part "Eyebrow", "extra classes" %} markdown {% endpart %}
  eleventyConfig.addPairedShortcode("part", (content, eyebrow, cls) =>
    `<section class="page-margin contained${cls ? ` ${cls}` : ""}">\n${eyebrow ? `<span class="small-text-16 mono eyebrow">${eyebrow}</span>\n` : ""}\n${content.trim()}\n\n</section>`);
  // {% figure "src", "alt", "caption", "size", "img class" %}
  eleventyConfig.addShortcode("figure", (src, alt, caption = "", size = "med", cls = "") =>
    figureHtml(size, image(src, alt, cls), caption));
  // {% images "large double-img", "caption" %} {% img "src", "alt", "class" %} {% endimages %}
  eleventyConfig.addShortcode("img", image);
  eleventyConfig.addPairedShortcode("images", (content, size, caption = "") =>
    figureHtml(size, content.trim().replace(/\n\s*\n/g, "\n"), caption));
  eleventyConfig.addGlobalData("rootURL", "https://ryancyoung.com");
  eleventyConfig.setInputDirectory("src");
  eleventyConfig.setOutputDirectory("_site");
  eleventyConfig.addPlugin(rssPlugin);

  eleventyConfig.addPassthroughCopy("src/js/*")
  eleventyConfig.addPassthroughCopy("src/images/**/**")
  eleventyConfig.addPassthroughCopy("src/CNAME");
  eleventyConfig.addPassthroughCopy("src/_redirects");
  eleventyConfig.addPassthroughCopy("src/68ebc3eb91b34503926c0ebafdb96a3b.txt");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/BingSiteAuth.xml");
  eleventyConfig.addPassthroughCopy("src/googlec6dede463ff3417e.html")
  eleventyConfig.addPassthroughCopy("src/pretty-feed-v3.xsl")
  // Chrome removed XSLT; this styles /feed.xml in its place
  eleventyConfig.addPassthroughCopy({ "node_modules/xslt-polyfill/xslt-polyfill.min.js": "js/xslt-polyfill.min.js" });

  eleventyConfig.addFilter("utcDate", function(value, arg) { 
    return moment(value).utc().format(arg);
  });

  eleventyConfig.addLiquidFilter("dateToRfc3339", pluginRss.dateToRfc3339);
  // New in RSS 1.2.0
  eleventyConfig.addLiquidFilter("dateToRfc822", (date) => new Date(date).toUTCString());
  eleventyConfig.addLiquidFilter("absoluteUrl", pluginRss.absoluteUrl);
};