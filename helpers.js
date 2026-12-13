/**
 * helpers.js
 * 
 * Reference: "Fundamentals of Web Development":
 *    - Small helpers shared by all of the router modules.
 */


// Returns a NEW array sorted by year.
const sortByYear = (paintings) => paintings.slice().sort((a, b) => a.yearOfWork - b.yearOfWork);

// Returns a NEW array sorted alphabetically by title (case insensitive).
const sortByTitle = (paintings) => paintings.slice().sort((a, b) => {
    if (a.title.toLowerCase() < b.title.toLowerCase()) return -1;
    if (a.title.toLowerCase() > b.title.toLowerCase()) return 1;
    return 0;
});

// Returns a NEW array sorted alphabetically by gallery name.
const sortByName = (galleries) => galleries.slice().sort((a, b) => {
    if (a.GalleryName.toLowerCase() < b.GalleryName.toLowerCase()) return -1;
    if (a.GalleryName.toLowerCase() > b.GalleryName.toLowerCase()) return 1;
    return 0;
}};

// Wraps a plain string in an object (never raw text or HTML).
const jsonMessage = (msg) => {
    return { message: msg };
};

// Shows the matching results as JSON, or a 404 JSON message when the filter produced nothing.
const showResults = (resp, matches, notFoundMsg) => {
    if (matches.length > 0) {
        resp.json(matches);
    } else {
        resp.status(404).json(jsonMessage(notFoundMsg));
    }
};



// Exports the helper functions for use in other modules.
module.exports = {
    jsonMessage,
    showResults,
    sortByYear,
    sortByTitle,
    sortByName
};
