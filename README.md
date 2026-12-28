# Mas y Cia. - sitio web

Sitio estatico. Se abre con index.html. Borrador sin publicar: faltan los datos legales del titular.

## Productos (28/12/2026)
Todo lo que se vende se carga en `productos.json`. Cada uno sale en el catálogo y tiene su página `p-<id>.html`.
- Lote: un bloque en `lotes`. Otra cosa: un bloque en `productos` (`id`, `codigo`, `rubro`, `nombre`, `dato`, `precio`, `fotos`).
- `"estado": "vendido"` lo saca del catálogo; su página queda diciendo «Vendido».
- Las fotos van en `img/` en `.webp`. Después: `python -X utf8 build.py`, commit y push.
