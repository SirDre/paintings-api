/**
 * helpers.js
 * 
 * Reference: "Fundamentals of Web Development":
 *    - Small helpers shared by all of the router modules.
 */

/**
 * Wraps a plain string in an object (never raw text or HTML).
 */
const jsonMessage = (msg) => {
    return { message: msg };
};

/**
 * Shows the matching results as JSON, or a 404 JSON message when the filter produced nothing.
 */
const showResults = (resp, matches, notFoundMsg) => {
    if (matches.length > 0) {
        resp.json(matches);
    } else {
        resp.status(404).json(jsonMessage(notFoundMsg));
    }
};

/**
 * Exports the helper functions for use in other modules.
 */
module.exports = {
    jsonMessage,
    showResults
};