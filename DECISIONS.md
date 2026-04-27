# Decisions

## ADR-001: Sitio estatico sin framework

Decision: mantener HTML/CSS/JS vanilla.

Razon: el sitio es una landing simple de conversion. Un framework agregaria complejidad sin beneficio inmediato.

Consecuencia: si crece en paginas, testing visual o componentes reutilizables, evaluar Vite.

## ADR-002: Configuracion centralizada

Decision: telefono, WhatsApp y mensajes base viven en `site-config.js`.

Razon: evita duplicacion y reduce riesgo de publicar datos inconsistentes.

Consecuencia: cualquier cambio operativo debe empezar por `site-config.js`.

## ADR-003: CTAs con fallback

Decision: los enlaces WhatsApp tienen fallback a `#contacto` en HTML y JS reemplaza el `href` por `wa.me`.

Razon: si JavaScript falla, el usuario no queda con un enlace muerto.

Consecuencia: los enlaces con clase `js-whatsapp` deben conservar un destino HTML valido.

## ADR-004: Auditor local bloqueante

Decision: `scripts/production-check.js` falla si quedan placeholders criticos.

Razon: el riesgo principal del negocio es publicar sin WhatsApp real.

Consecuencia: `npm run audit:production` debe pasar antes de deploy.

## ADR-005: Efectos visuales controlados

Decision: conservar microanimaciones, pero con `prefers-reduced-motion`.

Razon: la landing debe llamar la atencion sin degradar accesibilidad.

Consecuencia: nuevas animaciones deben tener proposito de conversion o feedback.
