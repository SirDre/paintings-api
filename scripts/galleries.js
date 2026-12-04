/**
 * galleries.js
 * 
 * Route handlers for the /api/galleries routes.
 *
 * Reference: "Fundamentals of Web Development":
 *    - Route handlers for the /api/galleries routes.
 *    - The fields use PascalCase (GalleryID, GalleryName, GalleryCity, GalleryCountry, ...)
 *
 * 
 * All searching is done with the standard JavaScript array functions
 * (filter, includes, sort, map) rather than with loops.
 */
const { 
    showResults 
} = require('../helpers.js');

// Returns a NEW array sorted alphabetically by gallery name.
const sortByName = (galleries) => galleries.slice().sort((a, b) => a.GalleryName.localeCompare(b.GalleryName));

/**
 * GET /api/galleries
 * Returns JSON for all galleries.
 */
const handleAllGalleries = (provider, app) => {
    app.get('/api/galleries', (req, resp) => {
        resp.json(provider.getGalleries());
    });
};

/**
 * GET /api/galleries/:country
 * Returns all galleries from the specified country. Case insensitive.
 */
const handleGalleriesByCountry = (provider, app) => {
    app.get('/api/galleries/:country', (req, resp) => {
        const country = req.params.country;

        // Filter galleries by country (case insensitive)
        const matches = provider.getGalleries().filter(gallery => gallery.GalleryCountry.toLowerCase() === country.toLowerCase());
        
        // Show the results, sorted by name, or a 404 if no matches were found.
        showResults(resp, sortByName(matches), `No galleries found from '${country}'`);
    });
};

// Registers every gallery route in the correct order (specific routes first, the catch-all /:country route last).
const handleAll = (provider, app) => {
    handleAllGalleries(provider, app);
    handleGalleriesByCountry(provider, app);   // keep last
};

// Exports the gallery route handlers for use in other modules.
module.exports = {
    handleAll,
    handleAllGalleries,
    handleGalleriesByCountry
};