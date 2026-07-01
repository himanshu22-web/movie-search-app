# Movie Search App

A React app that searches [The Movie Database (TMDB)](https://www.themoviedb.org/) for
movies, with pagination, a responsive poster grid, and a details modal.

## Tech stack
- React 18 + Vite
- TMDB API (free)
- Plain CSS (no framework), state managed with React Hooks

---

## 1. Install and run

You need [Node.js](https://nodejs.org) 18+ installed. Then, in this folder:

```bash
npm install
npm run dev
```

Vite will print a local URL, usually **http://localhost:5173** — open that in your browser.

Other commands:
```bash
npm run build     # production build, output goes to /dist
npm run preview   # preview the production build locally
```

---

## 2. Get a free TMDB API key

TMDB's API is free for personal/non-commercial use. To get a key:

1. Go to **https://www.themoviedb.org/** and create a free account.
2. Click your profile icon → **Settings**.
3. In the left sidebar, click **API**.
4. Click **Create** / **Request an API Key**, choose **Developer**, and fill in
   the short form (you can put "Personal project" / "Portfolio app" for the
   use case — it's approved instantly).
5. Once approved, copy the value labeled **"API Key (v3 auth)"**.
   (You don't need the "API Read Access Token" — this app uses the v3 key.)

That's it — no credit card, no billing, and the free tier's rate limit
(~50 requests/second) is far more than a personal app will ever hit.

---

## 3. Give the app your key

You have two options:

**Option A — `.env` file (recommended, no repeated typing)**
1. Copy `.env.example` to a new file called `.env`
2. Paste your key in:
   ```
   VITE_TMDB_API_KEY=your_actual_key_here
   ```
3. Restart `npm run dev` if it was already running.

The `.env` file is already listed in `.gitignore`, so your key won't get
committed if you push this to GitHub.

**Option B — paste it into the app**
If no `.env` key is set, the app shows a "Now Screening" screen on first load
asking you to paste your API key. This is kept only in memory for that
session (not saved), so you'll re-enter it after a page refresh.

---

## 4. How the app uses the API

All requests are made straight from the browser using `fetch`, defined in
`src/api/tmdb.js`:

- **Popular movies** (default view):
  `GET https://api.themoviedb.org/3/movie/popular?api_key=YOUR_KEY&page=1`
- **Search**:
  `GET https://api.themoviedb.org/3/search/movie?api_key=YOUR_KEY&query=dune&page=1`
- **Movie details** (opened when you click a poster):
  `GET https://api.themoviedb.org/3/movie/{id}?api_key=YOUR_KEY`

Posters are loaded from TMDB's image CDN:
`https://image.tmdb.org/t/p/w500{poster_path}`

Full TMDB API docs (all other endpoints — cast/crew, videos, similar movies,
etc. if you want to extend this): **https://developer.themoviedb.org/reference/intro/getting-started**

---

## Project structure

```
movie-search-app/
├── index.html
├── package.json
├── vite.config.js
├── .env.example
├── src/
│   ├── main.jsx                # React entry point
│   ├── App.jsx                 # top-level state + layout
│   ├── index.css                # all styling
│   ├── api/
│   │   └── tmdb.js             # fetch calls to TMDB
│   ├── hooks/
│   │   └── useDebouncedValue.js
│   └── components/
│       ├── ApiKeyGate.jsx      # key entry screen
│       ├── MovieCard.jsx
│       ├── StarRating.jsx
│       ├── FilmStripPagination.jsx
│       └── DetailModal.jsx
```

## Notes / things you could extend
- Add genre filter chips using `GET /genre/movie/list`
- Add a "favorites" list (would need `localStorage` or a backend, since this
  version keeps everything in memory)
- Swap `movie/popular` for `movie/top_rated` or `discover/movie` with filters
