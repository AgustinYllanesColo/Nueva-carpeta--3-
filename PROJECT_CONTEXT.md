# Project Context

## Proyecto

Landing estatica para `Servi-Tec`, servicio tecnico 24 hs de bombas de agua en Buenos Aires, con foco comercial en urgencias y equipos ROWA.

## Objetivo principal

Convertir visitantes con problemas tecnicos en consultas por WhatsApp.

Prioridad de conversion:

1. Personas sin agua o con urgencia.
2. Baja presion.
3. Bombas ROWA que no arrancan o prenden/apagan.
4. Comercios, hogares y consorcios en Buenos Aires.

## Stack actual

- HTML estatico: `index.html`
- CSS vanilla: `styles.css`
- JavaScript vanilla: `script.js`
- Configuracion operativa: `site-config.js`
- Hosting sugerido: Netlify mediante `netlify.toml`
- Sin framework, sin build obligatorio.

## Estado actual

El sitio funciona como prototipo avanzado y puede abrirse directamente desde `index.html`.

No esta listo para produccion hasta reemplazar el telefono placeholder en `site-config.js`.

## Reglas de continuidad

- Leer este archivo antes de hacer cambios.
- Leer `HANDOFF.md` para conocer el siguiente paso.
- Mantener telefono, WhatsApp y datos operativos en `site-config.js`.
- No duplicar telefonos ni mensajes criticos hardcodeados en HTML/JS.
- No agregar nuevas dependencias sin justificar impacto real.
- Priorizar conversion a WhatsApp sobre efectos visuales decorativos.
- Evitar cambios visuales grandes sin revisar mobile.

## Bloqueos conocidos

- Falta telefono real de Servi-Tec.
- Falta dominio final.
- Faltan imagenes propias optimizadas.
- Faltan resenas/casos reales.
