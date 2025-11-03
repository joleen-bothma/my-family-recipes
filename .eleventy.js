module.exports = function (eleventyConfig) {
    // Copy asset files to the output
    eleventyConfig.addPassthroughCopy("./src/assets/");

    // Watch CSS for changes
    eleventyConfig.addWatchTarget("./src/assets/css/");


    return {
        dir: {
        input: "src",
        output: "_site",
        includes: "_includes"
        },
    };
};