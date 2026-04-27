# Auditoria tecnica Servi-Tec

## Estado actual

El proyecto es una landing estatica en HTML, CSS y JavaScript vanilla. Es viable como prototipo y puede abrirse sin servidor, pero aun no debe considerarse listo para produccion.

## Correcciones ya aplicadas

- Configuracion operativa centralizada en `site-config.js`.
- JS actualizado para leer telefono, WhatsApp y mensajes desde configuracion.
- Enlaces telefonicos gestionados desde JS con clase `js-phone-link`.
- CTAs de WhatsApp ya no usan `href="#"`; sin JS caen al bloque `#contacto`.
- `README.md` agregado con instrucciones operativas.
- `.gitignore` agregado.
- `package.json` agregado con scripts de validacion.
- `scripts/production-check.js` agregado para bloquear placeholders criticos.
- `netlify.toml` agregado con headers base de seguridad y cache.
- `robots.txt` agregado.
- `sitemap.xml.example` agregado.
- CI agregado en `.github/workflows/ci.yml`.

## Bloqueos de produccion

### Critico

- Falta reemplazar el telefono placeholder en `site-config.js`.
- `isPhonePlaceholder` sigue en `true`.

### Alto

- Las imagenes siguen cargando desde Unsplash en `styles.css`.
- Falta dominio final para crear `sitemap.xml`.
- Falta evidencia real: fotos propias, resenas y casos.

## Roadmap siguiente

### Paso 2: datos reales

- Reemplazar `phoneWhatsApp`, `phoneTel` y `phoneDisplay`.
- Cambiar `isPhonePlaceholder` a `false`.
- Ejecutar `npm run audit:production`.

### Paso 3: assets locales

- Crear carpeta `assets/images`.
- Reemplazar fondos remotos por imagenes propias optimizadas.
- Actualizar CSP en `netlify.toml` para quitar `https://images.unsplash.com`.

### Paso 4: modularidad

- Dividir `styles.css` por responsabilidad o migrar a un build simple con Vite.
- Extraer mensajes de WhatsApp repetidos del HTML hacia `site-config.js`.
- Agregar pruebas de flujo con Playwright.

### Paso 5: SEO local

- Agregar `LocalBusiness` JSON-LD.
- Crear `sitemap.xml` con dominio real.
- Agregar Open Graph, canonical y metadata de imagen social.
