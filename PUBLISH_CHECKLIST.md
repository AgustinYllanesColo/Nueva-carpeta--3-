# Publish Checklist

## Bloqueantes

- [ ] Cargar WhatsApp real en `site-config.js`.
- [ ] Cargar telefono real en `site-config.js`.
- [ ] Cambiar `isPhonePlaceholder` a `false`.
- [ ] Ejecutar `npm run audit:production` y confirmar que no haya fallos.
- [ ] Definir dominio final.
- [ ] Crear `sitemap.xml` desde `sitemap.xml.example`.

## Confianza comercial

- [ ] Agregar fotos reales de trabajos.
- [ ] Agregar resenas reales, si existen.
- [ ] Agregar garantia solo si Servi-Tec realmente la ofrece.
- [ ] Confirmar zonas exactas de cobertura.
- [ ] Confirmar si atienden otras marcas ademas de ROWA.

## Performance

- [ ] Reemplazar imagenes remotas por assets locales optimizados.
- [ ] Usar WebP/AVIF.
- [ ] Revisar peso total de la pagina.
- [ ] Ejecutar Lighthouse en mobile.

## SEO

- [ ] Agregar canonical con dominio real.
- [ ] Agregar Open Graph y Twitter Card.
- [ ] Completar JSON-LD con telefono y URL reales.
- [ ] Si cambia el JSON-LD inline, recalcular el hash CSP en `netlify.toml`.
- [ ] Confirmar keywords locales principales.

## QA final

- [ ] Probar todos los CTAs de WhatsApp en desktop.
- [ ] Probar barra mobile.
- [ ] Probar navegacion sin JavaScript.
- [ ] Probar en Chrome y Safari mobile.
- [ ] Verificar que no haya errores de consola.
