# Servi-Tec landing

Landing estatica para captar consultas por WhatsApp de servicio tecnico 24 hs de bombas de agua, con foco en equipos ROWA y cobertura en Buenos Aires.

## Estructura

- `PROJECT_CONTEXT.md`: contexto estable del proyecto para evitar drift entre sesiones.
- `HANDOFF.md`: estado actual y siguiente accion recomendada.
- `DECISIONS.md`: decisiones tecnicas tomadas y sus razones.
- `ROADMAP.md`: fases de mejora pendientes.
- `CHANGELOG.md`: historial resumido de cambios.
- `IMAGE_PROMPTS.md`: prompts listos para generar imagenes coherentes con la marca.
- `QA_REPORT.md`: estado de QA, hallazgos resueltos y riesgos abiertos.
- `PUBLISH_CHECKLIST.md`: checklist previo a publicacion.
- `FINAL_AUDIT_DELIVERABLE.md`: entrega final de auditoria, cambios y checklist.
- `index.html`: contenido y estructura principal.
- `styles.css`: estilos, layout responsive, efectos y microanimaciones.
- `site-config.js`: datos operativos editables, como telefono, WhatsApp y mensajes base.
- `script.js`: interacciones, armado de links de WhatsApp, estados activos y animaciones controladas por JS.
- `netlify.toml`: configuracion sugerida de deploy estatico en Netlify.
- `robots.txt`: configuracion inicial para buscadores.
- `sitemap.xml.example`: plantilla para crear el sitemap final cuando exista dominio.
- `.github/workflows/ci.yml`: validacion automatica de sintaxis JavaScript.
- `scripts/production-check.js`: chequeo local de preparacion para produccion.

## Antes de trabajar

Leer en este orden:

1. `PROJECT_CONTEXT.md`
2. `HANDOFF.md`
3. `DECISIONS.md`
4. `ROADMAP.md`

## Editar telefono y WhatsApp

Antes de publicar, actualizar `site-config.js`:

```js
phoneDisplay: "+54 11 XXXX-XXXX",
phoneWhatsApp: "54911XXXXXXXX",
phoneTel: "+54911XXXXXXXX",
isPhonePlaceholder: false,
```

`phoneWhatsApp` debe estar en formato internacional sin `+`, espacios ni guiones.

## Verificaciones locales

Requiere Node.js.

```bash
npm test
npm run audit:production
```

`npm test` valida sintaxis JavaScript.  
`npm run audit:production` falla si quedan placeholders criticos.

## Pendientes antes de produccion

- Reemplazar telefono placeholder.
- Definir dominio final y agregar `sitemap.xml`.
- Reemplazar imagenes remotas por assets propios optimizados.
- Agregar fotos reales, resenas y casos.
- Medir conversiones de WhatsApp.
