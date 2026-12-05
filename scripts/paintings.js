/**
 * paintings.js
 * 
 * Route handlers for the /api/paintings routes.
 *
 * Reference: "Fundamentals of Web Development":
 *    - The fields use PascalCase (PaintingID, PaintingName, ArtistID, GalleryID, ...)
 *
 * 
 * All searching is done with the standard JavaScript array functions
 * (filter, includes, sort, map) rather than with loops.
 */

const {
    jsonMessage, 
    showResults,
    sortByYear,
    sortByTitle
} = require('../helpers.js');


/**
 * GET /api/paintings
 * Returns JSON for all paintings.
 */
const handleAllPaintings = (provider, app) => {
    app.get('/api/paintings', (req, resp) => {
        resp.json(provider.getPaintings());
    });
};

/**
 * GET /api/painting/gallery/:id
 * Returns the paintings whose gallery id matches the provided gallery id.
 */
const handlePaintingsByGallery = (provider, app) => {
    app.get('/api/painting/gallery/:id', (req, resp) => {
        
        const galleryId = Number(req.params.id);

        // Validate the gallery ID before proceeding
        if (Number.isNaN(galleryId)) {
            return resp.status(400).json(jsonMessage(`'${req.params.id}' is not a valid gallery id`));
        }
        // Filter paintings by gallery id
        const matches = provider.getPaintings().filter(painting => painting.gallery.galleryID === galleryId);
        
        // Return the filtered paintings to the client
        showResults(resp, sortByYear(matches), `No paintings found for gallery id ${galleryId}`);
    });
};

/**
 * GET /api/painting/artist/:id
 * Returns the paintings whose artist id matches the provided artist id.
 */
const handlePaintingsByArtist = (provider, app) => {
    app.get('/api/painting/artist/:id', (req, resp) => {
        const artistId = Number(req.params.id);

        // Validate the artist ID before proceeding
        if (Number.isNaN(artistId)) {
            return resp.status(400).json(jsonMessage(`'${req.params.id}' is not a valid artist id`));
        }

        // Filter paintings by artist id
        const matches = provider.getPaintings().filter(painting => painting.artist.artistID === artistId);
        
        // Return the filtered paintings to the client
        showResults(resp, sortByYear(matches), `No paintings found for artist id ${artistId}`);
    });
};

/**
 * GET /api/painting/year/:min/:max
 * Returns all paintings whose yearOfWork is between the two supplied values.
 */
const handlePaintingsByYear = (provider, app) => {
    app.get('/api/painting/year/:min/:max', (req, resp) => {

        // Extract and validate the year range from the request parameters
        const range = {
            min: Number(req.params.min),
            max: Number(req.params.max),
            valid: !isNaN(Number(req.params.min))
                && !isNaN(Number(req.params.max))
                && Number(req.params.min) <= Number(req.params.max),
            error: 'Invalid year range'
        };

        // Validate the year range before proceeding
        if (!range.valid) {
            return resp.status(400).json(jsonMessage(range.error));
        }

        // Filter paintings by year range
        const matches = provider.getPaintings().filter(painting => painting.yearOfWork >= range.min && painting.yearOfWork <= range.max);
        
        // Return the filtered paintings to the client
        showResults(resp, sortByYear(matches), `No paintings found with a year of work between ${range.min} and ${range.max}`);
    });
};

/**
 * GET /api/painting/title/:text
 * Returns the paintings whose title contains the provided text anywhere in the string. The search is case insensitive.
 */
const handlePaintingsByTitle = (provider, app) => {
    app.get('/api/painting/title/:text', (req, resp) => {
        const text = req.params.text;

        // Filter paintings by title containing the text (case insensitive)
        const matches = provider.getPaintings().filter(painting => painting.title.toLowerCase().includes(text.toLowerCase()));
        
        // Return the filtered paintings to the client
        showResults(resp, sortByTitle(matches), `No paintings found whose title contains '${text}'`);
    });
};

/**
 * GET /api/painting/:id
 * Returns the single painting whose paintingID matches the provided id.
 */
const handleSinglePainting = (provider, app) => {
    app.get('/api/painting/:id', (req, resp) => {
        const paintingId = Number(req.params.id);

        // Validate the painting ID before proceeding
        if (Number.isNaN(paintingId)) {
            return resp.status(400).json(jsonMessage(`'${req.params.id}' is not a valid painting id`));
        }

        // Filter paintings by painting ID
        const matches = provider.getPaintings().filter(painting => painting.paintingID === paintingId);
        
        // Return the filtered painting to the client
        showResults(resp, matches, `No painting found with id ${paintingId}`);
    });
};

// Registers every painting route in the correct order (specific routes first, the catch-all /:id route last).
const handleAll = (provider, app) => {
    handleAllPaintings(provider, app);
    handlePaintingsByGallery(provider, app);
    handlePaintingsByArtist(provider, app);
    handlePaintingsByYear(provider, app);
    handlePaintingsByTitle(provider, app);
    handleSinglePainting(provider, app); 
};

// Exports the painting route handlers.
module.exports = {
    handleAll,
    handleAllPaintings,
    handlePaintingsByGallery,
    handlePaintingsByArtist,
    handlePaintingsByYear,
    handlePaintingsByTitle,
    handleSinglePainting
};