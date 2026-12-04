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
const app = express();

const data = [{id:1,name:"Protrait"},{id:1,name:"Landscape"}];
 
app.get('/', (req,resp) => {resp.json(data)});

let port = 8080;
app.listen(port, () => {
    console.log("Server running at port= "+ port);
});

const path = require('path');
app.use('/static', express.static(path.join(__dirname, 'public')));

