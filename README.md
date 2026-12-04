# Paintings API (Node + Express)

A JSON web service that serves **paintings**, **artists** and **galleries** data.

All searching and filtering is done with standard JavaScript array functions
(`filter()`, `includes()`, `sort()`, `slice()`) rather than with loops.

Built following the provider-module / router-module pattern 

## Table of contents

1. [Project structure](#1-project-structure)
2. [Running it locally](#2-running-it-locally)
3. [API routes and example requests](#3-api-routes-and-example-requests)


## 1. Project structure

```
paintings-api/
|-- server.js                      server: files, routes, 404, listen
|-- helpers.js                     helpers: jsonMessage() 
|-- README.md
|-- data/
│   |-- paintings-nested.json
│   |-- artists.json
│   |-- galleries.json
|-- scripts/
│   |-- data_provider.js           provider: reads the three JSON files once, exports getters
│   |-- artists_router.js          artists: all /api/artists handlers
│   |-- paintings_router.js        paintings: all /api/paintings handlers
│   |-- galleries_router.js        galleries: all /api/galleries handlers
|-- public/
    |-- index.html                 tests: clickable test page for every route
```

## 2. Running it locally

```bash
npm install     # installs express
npm start       # or: node server.js
```

## 3. API routes and example requests

Replace `http://localhost:8080` with your live HOST URL.