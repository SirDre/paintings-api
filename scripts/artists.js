/**
 * artists.js
 * 
 * Route handlers for the /api/artists routes.
 *
 * Reference: "Fundamentals of Web Development":
 *    - The fields use PascalCase
 *    - The year fields are stored as strings and need conversion with Number() for comparisons.
 *
 * 
 * All searching is done with the standard JavaScript array functions
 * (filter, includes, sort, map) rather than with loops.
 */

const {
    showResults
} = require('../helpers.js');

/**
 * GET /api/artists
 */
const handleAllArtists = (provider, app) => {
    app.get('/api/artists', (req, resp) => {        
        resp.json(provider.getArtists());
    });
};

/**
 * GET /api/artists/year/:min/:max/:country
 */
const handleArtistsByYearAndCountry = (provider, app) => {
    app.get('/api/artists/year/:min/:max/:country', (req, resp) => {
 
        const country = req.params.country;

        // Filter artists by birth year and country
        const matches = provider.getArtists().filter(artist => {
            const birthYear = Number(artist.YearOfBirth);
            return birthYear >= Number(req.params.min) && birthYear <= Number(req.params.max) && artist.Nationality.toLowerCase() === country.toLowerCase();

        });

        // Show the results of the filtering operation
        showResults(resp, matches, `No artists found from '${country}' born between ${req.params.min} and ${req.params.max}`);
    });
};

/**
 * GET /api/artists/:country
 * Returns all artists from the specified country. Case insensitive.
 */
const handleArtistsByCountry = (provider, app) => {
    app.get('/api/artists/:country', (req, resp) => {
        const country = req.params.country;

        // Filter artists by country
        const matches = provider.getArtists().filter(artist => artist.Nationality.toLowerCase() === country.toLowerCase());
        
        // Show the results of the filtering operation
        showResults(resp, matches, `No artists found from '${country}'`);
    });
};

// Registers every artist route in the correct order (specific routes first, the catch-all /:country route last).
const handleAll = (provider, app) => {
    handleAllArtists(provider, app);
    handleArtistsByYearAndCountry(provider, app);
    handleArtistsByCountry(provider, app);
};

// Exports the artist route handlers for use in other modules.
module.exports = {
    handleAll,
    handleAllArtists,
    handleArtistsByYearAndCountry,
    handleArtistsByCountry
};