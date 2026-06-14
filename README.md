# Optix Global — site web

Site vitrine du cabinet de conseil tech **Optix Global** (« Optimizing Africa's Future »).
Thème futuriste **Obsidian Aurora** (sombre, bleu dominant), globe 3D WebGL interactif,
fonds vidéo cinématiques, glassmorphism et animations au scroll.

## Stack
Vite · React 18 · TypeScript · Tailwind CSS · shadcn/ui · framer-motion · three.js / react-three-fiber · Supabase

## Démarrer en local
```sh
npm install
npm run dev          # http://localhost:8080
```
Crée un fichier `.env.local` (non versionné) pour les fonctionnalités Supabase
(formulaire de contact, admin) :
```
VITE_SUPABASE_URL=...
VITE_SUPABASE_PUBLISHABLE_KEY=...
```
Des valeurs *placeholder* suffisent pour que le site s'affiche ; des clés réelles
sont nécessaires pour activer le contact et l'espace admin.

## Build
```sh
npm run build        # génère dist/ (base /optix-global/ en production)
npm run preview
```

## Déploiement
Hébergé sur **GitHub Pages** : https://noma1523.github.io/optix-global/
(le code est buildé en local puis publié sur la branche `gh-pages`).

## Structure
- `src/components/effects/` — composants 3D / motion réutilisables (Globe3D, VideoBackground, AuroraBackground, TiltCard, Reveal, Counter, MagneticButton, SpotlightCursor)
- `src/components/` — sections de la page d'accueil + Navbar / Footer
- `src/pages/` — pages (accueil, services, méthode, secteurs, outils + outils interactifs, contact, à propos, admin)
- `public/videos/` — fonds vidéo des héros
