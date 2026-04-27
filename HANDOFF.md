# Handoff

## Ultimo estado

Se completo la primera fase de hardening del proyecto:

- Datos operativos centralizados en `site-config.js`.
- CTAs con fallback a `#contacto` si JavaScript no carga.
- Auditor local en `scripts/production-check.js`.
- Configuracion inicial de Netlify en `netlify.toml`.
- CI basico en `.github/workflows/ci.yml`.
- Documentacion inicial en `README.md` y `docs/AUDIT.md`.

## Comandos utiles

```bash
npm test
npm run audit:production
```

Resultado esperado hoy:

- `npm test` debe pasar.
- `npm run audit:production` debe fallar hasta reemplazar el telefono placeholder.

## Siguiente accion recomendada

1. Pedir o recibir el numero real de WhatsApp.
2. Actualizar `site-config.js`:

```js
phoneDisplay: "+54 11 XXXX-XXXX",
phoneWhatsApp: "54911XXXXXXXX",
phoneTel: "+54911XXXXXXXX",
isPhonePlaceholder: false,
```

3. Ejecutar:

```bash
npm run audit:production
```

## Despues del telefono

- Reemplazar imagenes remotas de Unsplash por assets locales.
- Agregar `sitemap.xml` con dominio real.
- Agregar metadata Open Graph y `LocalBusiness` JSON-LD.
- Modularizar CSS si el proyecto sigue creciendo.
