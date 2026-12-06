# Carrera de mentes — instrucciones para Claude

Juego de repaso tipo Trivial para 1.º ESO.
Astro + TypeScript, en español y valenciano, funciona sin conexión.
Todo el detalle técnico está en README.md: léelo antes de nada.

## Reglas de trabajo
- Habla conmigo en español.
- Antes de crear, editar o borrar cualquier cosa: propón qué vas a hacer y espera mi OK.
- Leer y explorar sí se puede sin preguntar.
- No hagas commit ni push sin que te lo pida.

## Contenido (materias, unidades, preguntas)
- Las materias se añaden solo con YAML en src/data/subjects/<materia>/ (sin tocar código).
- Cada unidad tiene exactamente 6 temas (los colores de la ruleta).
- Las preguntas salen SOLO del libro o de los apuntes que te pase (fotos). No inventes contenido.
  Si algo no está en las fotos, márcalo `verificada: false` y avísame.
- Las fotos nunca se copian al repositorio (es público): se leen desde su carpeta, fuera del proyecto.
- `fuente`: indica la página del libro o la hoja.
- Los ids son únicos y no cambian nunca (el progreso se guarda por id): <materia>-u<NN>-<NNN>.
- Cada pregunta va en español (es) y valenciano (va).
  La traducción al valenciano tengo que revisarla yo.
- Exponentes con <sup>, nunca con ³.
- Al terminar: npm test y npm run build tienen que pasar.

## Materias
- Historia: u08 Prehistoria (85 preguntas) y u09 Las primeras civilizaciones (72 preguntas).
- Matemáticas: u03 Divisibilidad (72 preguntas).
- Biología: u02 La geosfera (89 preguntas).
- Inglés: u02 My week (72 preguntas). Solo en castellano (`solo_castellano: true`).
- Tecnología: u04 Los materiales tecnológicos (60 preguntas). Solo en castellano (`solo_castellano: true`): el libro está en castellano.
