# QA Report

## Alcance revisado

- Estructura general del repositorio.
- Flujo de conversion hacia WhatsApp.
- Contenido visible de la landing.
- Configuracion operativa.
- Validaciones locales.

## Resultado

El sitio esta en estado profesional de maqueta avanzada. El contenido visible ya no depende de placeholders comerciales ni testimonios inventados. El bloqueo para publicacion real sigue siendo operativo: falta telefono/WhatsApp real.

## Hallazgos resueltos

- Se elimino contenido visible tipo "listo para sumar evidencia real".
- Se reemplazaron cards de prueba social incompletas por un proceso real de consulta.
- Se agrego JSON-LD basico de negocio local sin inventar telefono ni direccion.
- Se actualizo la CSP de Netlify con hash para permitir el JSON-LD inline sin abrir `unsafe-inline`.
- Se quitaron numeros ficticios de `site-config.js`.
- Si falta telefono, JS no genera enlaces a WhatsApp falso.

## Hallazgos abiertos

### Critico

- Falta numero real de WhatsApp y telefono.

### Alto

- Imagenes remotas de Unsplash siguen activas.
- Falta dominio para sitemap, canonical y Open Graph final.
- Falta evidencia real: fotos propias, resenas verificables o garantia concreta si existe.

### Medio

- CSS sigue siendo monolitico.
- Mensajes `data-message` siguen en HTML; conviene moverlos a configuracion si el sitio escala.
- No hay pruebas visuales automatizadas.

## Verificacion ejecutada

```bash
npm test
```

Resultado esperado: pasa.

```bash
npm run audit:production
```

Resultado esperado actual: falla hasta configurar telefono real.
