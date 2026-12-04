# Auxa Studios

A movie discovery app built with React and Vite, using data from TMDB.

**Live demo:** https://auxa-studios.vercel.app

![image](https://github.com/user-attachments/assets/62423895-015f-47b9-b948-df48a3f5d75c)

## Features
- Browse by genre and release year, sort, and search
- Movie pages with cast, trailers, similar titles and where to watch
- My List with undo, and your own star ratings
- Free classic films streamed from the Internet Archive
- Guest mode, so you can try it without an account

Accounts, lists and ratings are saved **in your browser only**. There is no backend login, so treat the sign-in screen as a demo.

## Run locally
```bash
npm install
cp .env.example .env   # add your TMDB read access token as VITE_TMDB_TOKEN
npm run dev
```

## Deploy
On Vercel, set `TMDB_TOKEN` and do **not** set `VITE_TMDB_TOKEN`. Requests then go through `api/tmdb.js`, which keeps the token on the server and only forwards the movie routes the app uses.

## Checks
```bash
npm run lint
npm test
npm run build
```

This product uses the TMDB API but is not endorsed or certified by TMDB.
