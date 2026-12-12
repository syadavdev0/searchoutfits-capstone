# SearchOutfits — Full-Stack Deployment & Project Architecture Capstone

A responsive fashion discovery and e-commerce catalog frontend built with React, Vite and React Router.

## Features
- Modular React components and separated product data.
- Client-side routing: Home, Shop, Product Details, Cart and 404.
- Product search, category filters and price sorting.
- Add-to-cart, quantity controls and remove actions.
- Cart persistence with `localStorage`.
- Responsive layout and lazy-loaded product images.
- Production build and Vercel SPA rewrite configuration.

## Run locally
1. Install Node.js (LTS).
2. Extract this project and open a terminal in the project folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL shown by Vite.

## Production build
Run `npm run build`. Vite outputs the optimized, minified production assets into `dist/`. Preview with `npm run preview`.

## Deploy to Vercel
1. Create a GitHub repository named `searchoutfits-capstone`.
2. Upload the project files (do not upload `node_modules`).
3. Sign in at https://vercel.com/ and choose **Add New → Project**.
4. Import the GitHub repository.
5. Vercel should detect Vite. Use Build Command `npm run build` and Output Directory `dist`.
6. Click **Deploy**. Vercel will provide a public URL.
7. Test Home, Shop, product details, cart, refresh and mobile layout on the deployed URL.

`vercel.json` includes an SPA rewrite so direct navigation to client-side routes works.

## Project structure
```text
SearchOutfits-Capstone/
├── public/
├── src/
│   ├── App.jsx
│   ├── data.js
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── vercel.json
├── .gitignore
└── README.md
```

## Architecture notes
- `main.jsx` mounts the React application and router.
- `App.jsx` contains shared layout, route components and cart state.
- `data.js` centralizes sample catalog data.
- `styles.css` contains responsive design rules.
- Browser localStorage persists the cart between reloads.

## Important scope note
This is a production-buildable **frontend capstone/demo storefront**, not a complete transactional full-stack store. It has no server API, database, user authentication, inventory sync, order processing or payment gateway. Product data is sample content and remote Unsplash images are used. Do not accept real payments or represent sample listings as live merchant offers.
