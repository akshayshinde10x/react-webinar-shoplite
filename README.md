# ShopLite: Build your First React App

The app we build live in the **Build your First React App from Scratch** webinar by Tech Amplifiers.

A small product store: product grid, live search, product detail page, cart count, and a production deploy on Netlify.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Step by step

Each step is its own branch. Check one out to see the code at that point:

```bash
git checkout step-4
npm install
npm run dev
```

| Branch | What it adds |
| --- | --- |
| `step-0` | Fresh Vite + React app |
| `step-1` | Tailwind CSS v4 |
| `step-2` | Header, ProductCard, product grid |
| `step-3` | Live search with `useState` |
| `step-4` | Products from an API with `useEffect`, loading and error states |
| `step-5` | React Router and a product detail page |
| `step-6` | Cart count with lifted state |
| `step-7` | Production build + Netlify redirects (same as `main`) |

## Tech used

- React 19 + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router (`react-router-dom`)
- Fake Store API (https://fakestoreapi.com)

## Connect your own backend

Change `BASE_URL` in `src/services/productService.js` to your Spring Boot, .NET or FastAPI endpoint and allow CORS for `http://localhost:5173`.

API down? Set `USE_LOCAL = true` in the same file to use `src/data/products.json`.

## Deploy

```bash
npm run build
```

Drag the `dist` folder onto https://app.netlify.com/drop. The `public/_redirects` file makes page refresh work on routes like `/product/1`.

---

Tech Amplifiers · learn.techamplifiers.com
