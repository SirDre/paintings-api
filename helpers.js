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
 * Exports the helper functions for use in other modules.
 */
module.exports = {
    jsonMessage
};