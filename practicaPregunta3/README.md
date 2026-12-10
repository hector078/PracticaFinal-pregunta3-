# Buscador de universidades del Perú

Aplicación React desarrollada con Vite que consulta la API pública de
universidades y permite filtrar los resultados sin recargar la página.

## Ejecutar

```bash
npm install
npm run dev
```

Luego abre la dirección indicada por Vite.

## API

El frontend usa el endpoint local `/api/universities/search`. Vite reenvía
esas solicitudes al servicio externo:

`http://universities.hipolabs.com/search?country=Peru`

El proxy evita problemas de contenido mixto en navegadores que usan HTTPS.

## Conceptos

- `useEffect` ejecuta la consulta cuando cambia el texto de búsqueda.
- Un temporizador de 400 ms aplica *debounce* para reducir solicitudes.
- `universities.map(...)` convierte cada objeto recibido en una tarjeta.
- `key` usa el dominio de la universidad y permite que React identifique
  cada elemento sin confundirlo con otros. Cuando no existe dominio, usa
  el nombre como alternativa.
- Los estados `loading` y `error` muestran mensajes de carga y fallo.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
