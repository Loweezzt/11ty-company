export default function(eleventyConfig) {
    eleventyConfig.addPassthroughCopy("css");
    eleventyConfig.addPassthroughCopy("images");

    eleventyConfig.addShortcode("formatDate", () => {
        return new Date().toLocaleDateString("sv-SE")
    });

    return {
        markdownTemplateEngine: "njk",
    }
}