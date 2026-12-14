# Widowmaker Run

Source for the home page game. The site serves a minified copy at `public/game.js`.
After editing `widowmaker-run.js`, rebuild it:

    npx esbuild game/widowmaker-run.js --minify --legal-comments=inline --outfile=public/game.js
