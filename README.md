# Paintings API (Node + Express)

A JSON web service that serves **paintings**, **artists** and **galleries** data.

All searching and filtering is done with standard JavaScript array functions
(`filter()`, `includes()`, `sort()`, `slice()`) rather than with loops.

Built following the provider-module / router-module pattern 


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