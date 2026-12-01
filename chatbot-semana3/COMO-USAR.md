# Sonic · cómo usar este código

Este ZIP contiene el código completo de la aplicación Sonic (chat de fauna colombiana
con modelos gratuitos de OpenRouter).

## 1. Requisitos

- Node.js 20 o superior
- npm (o bun)

## 2. Instalar y arrancar

```sh
npm i
export OPENROUTER_API_KEY="pega-aqui-tu-clave"
npm run dev
```

La app queda en `http://localhost:8080`.

**Sobre la clave:** `OPENROUTER_API_KEY` nunca va en el código ni en el navegador.
Se lee solo en el servidor, en `src/lib/openrouter.server.ts`. En Lovable se guarda
como secreto; aquí basta con exportarla en la terminal antes de arrancar.

## 3. Comprobaciones

```sh
npm run test     # pruebas de modelos gratuitos y de las fuentes de verificación
npm run lint     # revisión de código
npm run build    # compilación de producción
```

## 4. La imagen de fondo

La imagen de fondo es `src/assets/escena.webp` (viene incluida en este ZIP).

En Lovable se importa con el puntero `src/assets/escena.webp.asset.json`.
Para arrancar fuera de Lovable, cambia en `src/routes/index.tsx` esta línea:

```ts
import escena from "@/assets/escena.webp.asset.json";
```

por esta:

```ts
import escenaUrl from "@/assets/escena.webp";
```

y usa `escenaUrl` en el estilo del fondo (línea donde aparece `"--escena"`).

## 5. Dónde está cada cosa

- `src/routes/index.tsx` — la pantalla completa: consentimiento, chat, sugerencias, selector de modelo.
- `src/styles.css` — el diseño: colores, tipografías, responsive.
- `src/lib/free-models.ts` — lista de modelos `:free` y el modelo por defecto.
- `src/lib/openrouter.server.ts` — la única llamada a OpenRouter (solo servidor).
- `src/lib/chat.functions.ts` — validación del modelo gratuito y estados de error.
- `src/lib/sources.ts` — las fuentes de verificación que aparecen bajo cada respuesta.
- `src/test/` — pruebas.
