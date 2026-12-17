<div align="center">

# ZAID | 3D Developer Portfolio

**Web Developer · Python Developer · AI Content Creator**

[Live Site](https://zaiddiv.github.io/Portfolio/) · [LinkedIn](https://linkedin.com/in/muhammad-zaid-b87147326) · [Email](mailto:zaidwrokstuff@gmail.com)

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)

</div>

## About
My personal portfolio, with a 3D character, scroll animations and a playable chess game.

## Features
- Interactive 3D character (desktop screens)
- GSAP scroll animations
- Projects, experience and skills sections
- Play chess against Stockfish in the browser
- Automatic deployment to GitHub Pages

## Tech Stack
| Area | Tools |
|---|---|
| Frontend | React, TypeScript, CSS |
| 3D and animation | Three.js, GSAP |
| Chess | chess.js, Stockfish.js (GPLv3) |
| Build and hosting | Vite, GitHub Actions, GitHub Pages |

## Getting Started
Requires Node.js 20 or newer.

```bash
git clone https://github.com/ZAIDDIV/Portfolio.git
cd Portfolio
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the local server |
| `npm run build` | Create the production build |
| `npm run preview` | Preview the build |

## Project Structure
```
public/          3D models and static files
src/components/  Page sections and 3D scene
src/pages/       Projects and chess pages
src/config.ts    Personal content
```

## Deployment
1. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
2. Push to `main`.

## License
See [LICENSE](LICENSE).
