# Paintings API (Node + Express)

A JSON web service that serves **paintings**, **artists** and **galleries** data.

All searching and filtering is done with standard JavaScript array functions
(`filter()`, `includes()`, `sort()`, `slice()`) rather than with loops.

Built following the provider-module / router-module pattern 

## Table of contents

1. [Project structure](#1-project-structure)
2. [Running it locally](#2-running-it-locally)
3. [API routes and example requests](#3-api-routes-and-example-requests)


## 2. Project structure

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

- localhost [paintings-api:8080](http://localhost:8080) 
- livehost [paintings-api.onrender](https://paintings-api.onrender.com)

### Artists

| Route | Description | Example |
|---|---|---|
| `/api/artists` | All artists | [/api/artists](https://paintings-api.onrender.com/api/artists) |
| `/api/artists/:country` | Artists from a country, case insensitive | [/api/artists/france](https://paintings-api.onrender.com/api/artists/france) |
| `/api/artists/year/:min/:max/:country` | Artists from a country born between the two years, case insensitive | [/api/artists/year/1800/1900/italy](https://paintings-api.onrender.com/api/artists/year/1800/1900/italy) |