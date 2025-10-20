import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
export default function(eleventyConfig) {
    eleventyConfig.addPassthroughCopy("css");
    //eleventyConfig.addPassthroughCopy("images");
    eleventyConfig.addPlugin(eleventyImageTransformPlugin);


    eleventyConfig.addShortcode("formatDate", () => {
        return new Date().toLocaleDateString("sv-SE")
    });

    return {
        markdownTemplateEngine: "njk",
    }
}