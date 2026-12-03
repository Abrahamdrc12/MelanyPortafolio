# Portafolio web · Melany Durango, Contadora Pública

Sitio web hecho en **Angular 20**.

## Requisitos (una sola vez)
1. Instala **Node.js LTS** desde https://nodejs.org (versión 20.19 o superior).
2. Comprueba en la terminal:
   ```
   node -v
   npm -v
   ```

## Probarlo en Visual Studio Code
1. Descomprime el zip y abre la carpeta `melany-portafolio` en VS Code (Archivo → Abrir carpeta).
2. Abre la terminal: **Terminal → Nueva terminal** (o `Ctrl + ñ`).
3. Instala las dependencias (solo la primera vez, tarda unos minutos):
   ```
   npm install
   ```
4. Inicia el sitio:
   ```
   npm start
   ```
   Se abre solo en http://localhost:4200. Cada vez que guardes un cambio, la página se actualiza.
5. Para detenerlo: `Ctrl + C` en la terminal.

## Cambiar textos
Todo el contenido está en **`src/app/data.ts`**. Edita ahí y guarda.

- Foto y logo: `public/img/foto.png` y `public/img/logo.png` (reemplázalas con el mismo nombre).
- Colores: al inicio de `src/styles.css`.

## Publicarlo en internet
```
npm run build
```
Se genera la carpeta `dist/melany-portafolio/browser`. Puedes subir esa carpeta gratis a Netlify (arrastrar y soltar en https://app.netlify.com/drop), Vercel o Firebase Hosting.
