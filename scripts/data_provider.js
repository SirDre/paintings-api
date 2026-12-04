/**
 * data_provider.js
 * 
 * A single provider module responsible for reading the three JSON data files from disk ONCE
 * and then handing that data out to the router modules.
 *
 * Reference: "Fundamentals of Web Development":
 *    - Node caches modules, so readFileSync() runs only on the first require().
 *    - Require('./data_provider.js') re-uses the same in-memory arrays to serve the data without additional disk.
 * 
 */
const path = require('path');
const fs = require('fs');

// Build an absolute path so the app works no matter what the current
// working directory is (important on hosts such as render.com).
const folder = path.join(__dirname, '..', 'data');

/**
 * Reads a JSON file from the data folder and parses it into a JS array.
 */
const loadJson = (fileName) => {
    const urlPath = path.join(folder, fileName);
    const rawData = fs.readFileSync(urlPath, 'utf8');
    return JSON.parse(rawData);
};

// Load the JSON data from disk once and store it in memory.
const artists = loadJson('artists.json');
const galleries = loadJson('galleries.json');
const paintings = loadJson('paintings-nested.json');

// Accessor functions
const getArtists = () => artists;
const getGalleries = () => galleries;
const getPaintings = () => paintings;

// Export the accessor functions so other modules can get the data.
module.exports = {
    getArtists,
    getGalleries,
    getPaintings
};