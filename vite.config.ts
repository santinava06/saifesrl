import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Content-Security-Policy del sitio publicado.
// Todo se sirve desde el propio dominio: no hay CDNs, fuentes externas ni analytics.
// 'unsafe-inline' en style-src es necesario porque React escribe estilos en linea
// en algunos nodos; no aplica a script-src, que es donde importa.
// frame-ancestors no va aca: el navegador lo ignora en un <meta>. Se aplica
// como cabecera real desde public/_headers o vercel.json (X-Frame-Options: DENY).
const csp = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "form-action 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ')

// Se inyecta solo en `vite build`. En `vite dev` rompería el HMR,
// que necesita scripts en linea para el preambulo de React Refresh.
function cspMeta(): Plugin {
  return {
    name: 'csp-meta-en-build',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html) =>
        html.replace(
          '<head>',
          `<head>\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />`,
        ),
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    cspMeta(),
  ],
})
