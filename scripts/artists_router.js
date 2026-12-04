/**
 * artists-router.js
 * 
 * Route handlers for the /api/artists routes.
 *
 * Reference: "Fundamentals of Web Development":
 *    - The fields use PascalCase
 *    - The year fields are stored as strings and need conversion with Number() for comparisons.
 * 
 */

const {
    jsonMessage
} = require('../helpers.js');

/**
 * GET /api/artists
 */
const handleAllArtists = (provider, app) => {
    app.get('/api/artists', (req, resp) => {
        const name = req.params.name;
        
        resp.json(provider.getArtists());
    });
};

/**
 * GET /api/artists/year/:min/:max/:country
 */
const handleArtistsByYearAndCountry = (provider, app) => {
    app.get('/api/artists/year/:min/:max/:country', (req, resp) => {
 
        const country = req.params.country;

        const matches = provider.getArtists().filter(artist => {
            const birthYear = Number(artist.YearOfBirth);
            return birthYear >= Number(req.params.min) && birthYear <= Number(req.params.max) && artist.Nationality.toLowerCase() === country.toLowerCase();

        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.status(404).json(jsonMessage(`No artists found from '${country}' born between ${req.params.min} and ${req.params.max}`));
        }
    });
};


/**
 * Registers every artist route in the correct order.
 */
const handleAll = (provider, app) => {
    handleAllArtists(provider, app);
    handleArtistsByYearAndCountry(provider, app);
};

/**
 * Exports the artist route handlers.
 */
module.exports = {
    handleAll,
    handleAllArtists,
    handleArtistsByYearAndCountry
};