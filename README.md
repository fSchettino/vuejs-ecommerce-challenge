# js_challenge_fabio-schettino documentation

E-commerce application developed using Vue JS framework.
<br><br>
_**Notice:** The API "**activities**" endpoint provided has been used as data source to retrieve products, further more, as solution to browse the catalog, show more activities and implement the products pagination system the API "**venue**" endpoint available in the API documentation has been used.
<br>
Information retrieved through such endpont has also been used to improve UX providing user with more details while navigatiing catalog._
<br><br>
Developer: Fabio Schettino - fabio.schettino.01@gmail.com

Challenge development: _started 21-12-2020 - delivered 26-12-2020_

---
<br>

## Application architecture

Due to project requirements, which aim was build a simple e-commerce application, the architectural pattern choosen for development has been **"file type first"** where modularization happens at file type level.
Components, store, as well as tests, which reflect the same approach as components, have been modularized independently, each file type has its own modules structure.

_File type first architecture example:_
```
Store (File type)
|_modules
  |_module A
  |_module B
  |_ ...
  |_module X
```

For a large scale application with hundreds of components and several developers involved in the porject, probably, the choice would have been a **"feature first"** architectural pattern where modularization happens at a highest abstraction level and each module is bootstrapped through a container component (a.k.a. wrapper).

_Feature first architecture example:_
```
Modules
|_Product (Feature)
  |_components
  |_router
  |_store
  |_ ...
  |_views
```

---
<br>

## Development stacK
* Vue JS - Framework
* Vue-CLI 4 - System for rapid Vue.js development
* Webpack - Module bundler
* Jest - Unit testing
* Cypress - e2e testing
* Babel - Compiler
* ESlint - Linter
* NPM - Package manager
* Tailwind CSS, Sass & Postcss - Utility-first CSS framework

## Implemented features
* Add/Remove products to/from Bag
* Add/Remove products to/from Wishlist
* Mini-bag dropdown with product quantity and total price _(Shown when a product is added to Bag)_
* Mini-wishlist dropdown with product quantity _(Shown when a product is added to Wishlist)_
* Products page information _(venue, total products, shown products range)_
* Responsive products pagination system _(6 products per page)_
* Responsive layout
* Responsive image dynamic load

## Development key points
* Build system 
* Modular development & semantic JS code
* IndexedDB persistence system storage (Bag & Wishlist)
* Provided assets optimization (svg)
* Performance optimization (Webpack config & lazy loading)
* Unit testing
* e2e testing

<br>

---
<br>

## Installation
<br>

* Rename **.env.example** file to **.env**
<br>


### Dependencies installation
```
npm install
```

### Vue CLI global installation _(if needed)_
```
npm run vue-cli:install
```
<br>

---
<br>

## Commands
<br>

### Compiles and hot-reloads for development
```
npm run serve
```

### Run unit tests
```
npm run test:unit
```

### Run e2e tests
```
npm run test:e2e
```

### Lint check and fix
```
npm run lint
```

### Compiles and minifies for production
```
npm run build
```

### Compiles and minifies for production & launch build locally
```
npm run launch:build
```
