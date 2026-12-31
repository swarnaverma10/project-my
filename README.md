# Our Little World — New Year 2027 Surprise Website

A dreamy, lightweight, mobile-first romantic island experience built with **React + Vite**. No backend, database, or login required — ready for one-click deployment on Vercel.

## Features

1. **Welcome Screen**: Full-screen pastel sunset island with live-editable couple names and **Enter Our World** button.
2. **Virtual World**: Illustrated pastel island with ocean waves, swaying palm trees, wooden boardwalk, fairy lights, a cute cartoon couple, and three interactive destinations (**Our Memories**, **Dream Date**, **Special Surprise**).
3. **Memory Gallery**: Uses all 4 original photos from the project root without modifying or renaming them:
   - `Snapchat-1111543251.jpg`
   - `Snapchat-1245912077.jpg`
   - `Snapchat-126089393.jpg`
   - `Snapchat-87977344.jpg`
   Includes polaroid-style frames, captions, hover animations, and a full-resolution lightbox viewer.
4. **Dream Date**: Moonlit night ocean scene with glowing pier lanterns, floating sky lanterns, shooting star, couple illustration, and romantic quote.
5. **Final Surprise**: Animated closed envelope with heart wax seal. The personalized letter remains hidden until **Open Your Letter ❤️** is clicked, ending prominently with *"Happy New Year, My Love! ❤️"*.
6. **Final Screen**: Pastel canvas fireworks, floating hearts, and *"Happy New Year 2027 ✨"*.
7. **Optional Background Music**: Floating play/pause control powered by a built-in gentle Web Audio API music-box melody. Never autoplays without user interaction.

## Personalizing Names, Captions & Letter

Everything is centralized in [src/config/siteConfig.js](src/config/siteConfig.js):

- **`defaultNames`**: Default couple names shown on load (also editable live on the Welcome screen).
- **`memories`**: Titles, captions, tags, and framing (`objectPosition`) for each of the 4 photos.
- **`surprise.letter`**: Greeting, paragraphs, sign-off, and final line.
- **`customMusicUrl`**: Leave empty (`""`) to use the built-in dreamy music-box melody, or place an MP3 in `public/` and set `"/your-song.mp3"`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to a GitHub/GitLab/Bitbucket repository (note: `.trashed-*` is ignored via `.gitignore`).
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel automatically detects Vite via `vercel.json` (`npm run build` → `dist/`).
4. Click **Deploy**!
