/**
 * server.js
 * 
 * Main entry point for the Paintings / Artists / Galleries API.
 *
 * Reference: "Fundamentals of Web Development":
 *   - one provider module that loads the JSON data files
 *   - one router module per entity, each exporting handler functions
 *   - static file handling for the test page in /public
 *   - a catch-all 404 handler that still returns JSON
 */

const express = require('express');
const path = require('path');
const app = express();

/* --- our own modules --- */
const dataProvider = require('./scripts/data_provider.js'); 
const artistsRouter = require('./scripts/artists.js');
const paintingsRouter = require('./scripts/paintings.js');
const galleriesRouter = require('./scripts/galleries.js');


/* --- static resources --- */
app.use(express.static(path.join(__dirname, 'public')));
app.use('/static', express.static(path.join(__dirname, 'public')));

/* --- API routes --- */
artistsRouter.handleAll(dataProvider, app);
paintingsRouter.handleAll(dataProvider, app);
galleriesRouter.handleAll(dataProvider, app);

/* --- api in a browser --- */
app.get('/api', (req, resp) => {
    resp.json({
        message: 'Paintings API',
        routes: [
            '/api/paintings',
            '/api/painting/:id',
            '/api/painting/gallery/:id',
            '/api/painting/artist/:id',
            '/api/painting/year/:min/:max',
            '/api/painting/title/:text',
            '/api/artists',
            '/api/artists/:country',
            '/api/artists/year/:min/:max/:country',
            '/api/galleries',
            '/api/galleries/:country'
        ]
    });
});

/* --- 404 --- */
app.use((req, resp) => {
    resp.status(404).json(`Unable to find the requested resource: ${req.originalUrl}`);
});

/* --- start the server --- */
const port = process.env.PORT || 8080;

/* --- start listening --- */
app.listen(port, () => {
    console.log(`Server running at port= ${port}`);
});
