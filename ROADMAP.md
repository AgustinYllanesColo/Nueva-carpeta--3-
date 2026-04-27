# Roadmap

## Fase 1: Produccion minima

Estado: en progreso.

- Reemplazar telefono placeholder en `site-config.js`.
- Cambiar `isPhonePlaceholder` a `false`.
- Ejecutar `npm run audit:production`.
- Definir dominio final.
- Crear `sitemap.xml` desde `sitemap.xml.example`.

## Fase 2: Confianza y conversion

Estado: pendiente.

- Agregar fotos reales de trabajos.
- Agregar resenas o casos reales.
- Reemplazar placeholders de prueba social.
- Ajustar copy con zonas reales de cobertura.
- Medir clicks de WhatsApp por CTA.

## Fase 3: Performance y assets

Estado: pendiente.

- Crear `assets/images`.
- Reemplazar imagenes remotas de Unsplash.
- Optimizar imagenes a WebP/AVIF.
- Actualizar CSP en `netlify.toml` para quitar dominios externos innecesarios.
- Evaluar preload de imagen hero.

## Fase 4: SEO local

Estado: pendiente.

- Agregar metadata Open Graph.
- Agregar canonical con dominio real.
- Agregar JSON-LD `LocalBusiness`.
- Incluir horario 24/7 estructurado.
- Preparar variantes de contenido por zona si se busca captar SEO local.

## Fase 5: Mantenibilidad

Estado: pendiente.

- Extraer mensajes repetidos del HTML a `site-config.js`.
- Modularizar CSS por responsabilidad.
- Agregar pruebas con Playwright para CTAs y mobile.
- Evaluar Vite si se agregan mas paginas o componentes.
