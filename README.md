# Paintings API (Node + Express)

A JSON web service that serves **paintings**, **artists** and **galleries** data.

All searching and filtering is done with standard JavaScript array functions
(`filter()`, `includes()`, `sort()`, `slice()`) rather than with loops.

Built following the provider-module / router-module pattern 

![Node.js](https://img.shields.io/badge/Node.js-24.18.0-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5.3.0-000000?logo=express&logoColor=white)
![Render](https://img.shields.io/badge/Deploy%20on-Render-46E3B7?logo=render&logoColor=black)



## Table of contents

1. [Project structure](#1-project-structure)
2. [Running it locally](#2-running-it-locally)
3. [API routes and example requests](#3-api-routes-and-example-requests)
4. [Marking Guide Live API](#4-marking-guide-live-api)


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
│   |-- data_provider.js    provider: reads the three JSON files once, exports getters
│   |-- artists.js          artists: all /api/artists handlers
│   |-- paintings.js        paintings: all /api/paintings handlers
│   |-- galleries.js        galleries: all /api/galleries handlers
|-- public/
    |-- index.html          tests: clickable test page for every route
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
| `/api/artists/year/:country/:min/:max` | Artists from a country born between the two years, case insensitive | [/api/artists/year/italy/1800/1900](https://paintings-api.onrender.com/api/artists/year/italy/1800/1900) |




## 4. API Requests

- https://paintings-api.onrender.com/
- https://paintings-api.onrender.com/api/paintings
- https://paintings-api.onrender.com/api/painting/433
- https://paintings-api.onrender.com/api/painting/sdfds
- https://paintings-api.onrender.com/api/painting/43374534856
- https://paintings-api.onrender.com/api/painting/gallery/7
- https://paintings-api.onrender.com/api/painting/gallery/43374534856
- https://paintings-api.onrender.com/api/painting/artist/106
- https://paintings-api.onrender.com/api/painting/artist/43374534856
- https://paintings-api.onrender.com/api/painting/year/1850/1900
- https://paintings-api.onrender.com/api/painting/year/1900/1850
- https://paintings-api.onrender.com/api/painting/year/2200/2400
- https://paintings-api.onrender.com/api/painting/title/self
- https://paintings-api.onrender.com/api/painting/title/dfjkghdfkgh
- https://paintings-api.onrender.com/api/artists
- https://paintings-api.onrender.com/api/artists/Netherlands
- https://paintings-api.onrender.com/api/artists/sdfjjsdf
- https://paintings-api.onrender.com/api/artists/year/France/1800/1900
- https://paintings-api.onrender.com/api/artists/year/dsfdskj/1800/1900
- https://paintings-api.onrender.com/api/artists/year/France/1900/1700
- https://paintings-api.onrender.com/api/galleries
- https://paintings-api.onrender.com/api/galleries/france
- https://paintings-api.onrender.com/api/galleries/kcvhvxchbkcj