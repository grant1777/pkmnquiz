# Kanto Recall

A mobile-first study tool for memorizing the names of the original 151 Pokémon. It is styled like a handheld dex: a red shell, screen panels, and a lens light that blinks when you get one right. Sprites come from [PokéAPI](https://pokeapi.co).

- **Home: Name all 151**: a menu with a Play button, your accuracy, recent rounds and the Pokémon you missed, in front of a timed, from-memory recall round in the style of pkmnquiz. Each Pokémon is an empty grey ball (or its number, with "Show numbers" on) that turns into its sprite when you name it. Pick a type to name just those, with every other Pokémon blacked out, and turn on "Reveal shadows" to see silhouettes as a hint.
- **Quiz**: shows a dex number and types, with an optional silhouette, and you type the name. The sprite is revealed after you answer. Order can be weakest first, forgot list only, dex order or random.
- **Rankings**: all 151 by points, with search and filters.
- **Stats**: accuracy, day streak, the last 14 days, most forgotten, and backup/restore.

Progress is saved in your browser (localStorage). To move it to another device, use **Stats → Copy backup** and **Restore backup**.

## Run locally

It's a static site with no build step. Open `index.html` directly, or serve the folder:

```sh
python -m http.server 8000
# then open http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a GitHub repository and push this folder to the `main` branch:
   ```sh
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*, **Branch** to `main`, and folder to `/ (root)`. Save.
4. After a minute the site is live at `https://<you>.github.io/<repo>/`.

All asset paths are relative, so the site works at a project-page subpath without changes.

## Project layout

```
index.html        markup for all four views
css/style.css     all styles (design notes at the top)
js/app.js         data, state, and every view's logic
js/sprites.js     generated sprite index (PokéAPI URLs for #1–151)
scripts/build-sprites.mjs   regenerates js/sprites.js: node scripts/build-sprites.mjs
favicon.svg
.nojekyll         tells GitHub Pages to serve files as-is
reference/        the original single-file artifact this was built from
```

## Disclaimer

Sprite images are served from the [PokéAPI sprites](https://github.com/PokeAPI/sprites) repository.

This is an unofficial fan-made study tool. It is not affiliated with or endorsed by Nintendo, Game Freak, Creatures Inc. or The Pokémon Company. Pokémon and Pokémon character names are trademarks of their respective owners.
