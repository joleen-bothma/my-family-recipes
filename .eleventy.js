module.exports = function (eleventyConfig) {
    // Copy asset files to the output
    eleventyConfig.addPassthroughCopy("./src/assets/");

    // Watch CSS for changes
    eleventyConfig.addWatchTarget("./src/assets/css/");

    // Date filters for recipes
    eleventyConfig.addFilter("dateIso", (dateObj) => {
        // Handle if dateObj is already a Date object or a string
        const date = dateObj instanceof Date ? dateObj : new Date(dateObj);
        
        // Check if date is valid
        if (isNaN(date.getTime())) {
        console.error('Invalid date:', dateObj);
        return '';
        }
        
        return date.toISOString();
    });

    eleventyConfig.addFilter("dateReadable", (dateObj) => {
        // Handle if dateObj is already a Date object or a string
        const date = dateObj instanceof Date ? dateObj : new Date(dateObj + 'T10:00:00-04:00');
        
        // Check if date is valid
        if (isNaN(date.getTime())) {
        console.error('Invalid date:', dateObj);
        return 'Invalid Date';
        }
        
        return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
        });
    });    

    return {
        dir: {
        input: "src",
        output: "_site",
        includes: "_includes"
        },
    };
};