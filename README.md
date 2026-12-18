# Portfolio · Franco Bonini

Sitio personal en React + TypeScript + Vite + Tailwind. Español e inglés (botón ES/EN arriba a la derecha, o `?lang=en` en la URL).

## Correrlo en tu compu

```bash
npm install
npm run dev
```

## Dónde se cambia cada cosa

- **Textos y proyectos:** `src/content.ts` (cada texto está en `es` y `en`).
- **Capturas:** `public/img/`.
- **Colores y fuentes:** `tailwind.config.js` (paleta Famicom / PS1).
- **Íconos del stack:** `src/icons.ts` (usa simple-icons).
- **Foto:** en `src/App.tsx`, buscá el comentario `FOTO` y cambiá el bloque "FB_" por `<img src="./img/foto.webp" ... />`.

## Publicarlo

**Vercel:** subí la carpeta a un repo de GitHub, entrá a vercel.com > Add New > Project, importá el repo y dejá todo como viene (Vercel detecta Vite). Cada push a main lo actualiza.

**GitHub Pages:** creá el repo `boninifranco.github.io`, subí la carpeta, y en Settings > Pages elegí "GitHub Actions" como fuente. El workflow `.github/workflows/deploy.yml` hace el resto. Queda en https://boninifranco.github.io
