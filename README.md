# Mis lecturas

Diario de lecturas para el móvil. Una sola página web, sin servidor: los libros, notas y fotos se guardan solo en el propio móvil.

## Instalar
Abre el enlace en **Safari** (iPhone) → Compartir → **Añadir a pantalla de inicio**. En Android: Chrome → ⋮ → Instalar aplicación.

## Qué hace
- Ficha de cada libro, rellenada sola buscando por título, autor o ISBN, o escaneando el código de barras.
- Estados: quiero leer, leyendo, leído, abandonado. Progreso por página con ritmo y fecha estimada de fin.
- Citas con página, notas y fotos de páginas.
- Valoración, reseña y "Para mi escritura" con etiquetas; todo reunido en Apuntes.
- Club de lectura: sesiones, preguntas para la tertulia, notas y propuestas.
- Estadísticas y reto anual. Listas de pendientes, prestados y favoritos.
- Copia de seguridad en un archivo .json (incluye las fotos).

## Archivos
- `index.html`: toda la app. `manifest.json`, `icon-*.png`: icono en la pantalla de inicio. `sw.js`: funciona sin conexión.
- `lib/zxing.min.js`: lector de códigos de barras ([ZXing](https://github.com/zxing-js/library), licencia Apache 2.0).
- La búsqueda de libros usa los catálogos públicos de Google Books y Open Library.
