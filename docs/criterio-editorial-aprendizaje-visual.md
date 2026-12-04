# Criterio editorial para aprendizaje visual

## Objetivo

Usar diagramas solo cuando hagan más fácil comparar, seguir o recordar una relación que ya forma
parte del material de estudio. Un gráfico es una ayuda para aprender; no certifica que el estudiante
domine un objetivo.

## Revisión antes de proponer un diagrama

Documentar cada propuesta con estos elementos:

1. **Objetivo:** identificar el objetivo oficial que la ayuda visual debe reforzar.
2. **Conocimiento existente:** revisar la nota y los recursos vinculados. Enriquecer el material
   apropiado en lugar de crear una nota duplicada.
3. **Beneficio pedagógico diferencial:** explicar qué comparación, límite, secuencia o relación se
   entiende mejor mediante la vista visual que con el texto existente.
4. **Tipo apropiado:** seleccionar el diagrama por el propósito, no por novedad o apariencia.
5. **Fuentes verificadas y límites:** citar fuentes autorizadas, registrar fecha y método, indicar
   qué evidencia se examinó y conservar como parcial toda captura incompleta o limitada.
6. **Ubicación:** asociar el gráfico con la nota existente que desarrolla el objetivo y mostrar las
   referencias cerca del contenido visual.
7. **Recuerdo activo:** añadir un escenario y una pregunta original, con respuesta y razonamiento que
   puedan revelarse mediante un patrón HTML nativo.

| Propósito                                        | Diagrama apropiado                   |
| ------------------------------------------------ | ------------------------------------ |
| Entender relaciones entre conceptos              | Mapa mental                          |
| Elegir entre alternativas con condiciones claras | Árbol de decisión                    |
| Mostrar pasos, bifurcaciones o una denegación    | Diagrama de flujo                    |
| Comprender interacciones en orden temporal       | Diagrama de secuencia                |
| Comprender transiciones entre estados            | Diagrama de estados                  |
| Identificar responsabilidades y límites          | Arquitectura o C4                    |
| Mostrar estructuras de datos                     | Diagrama ER o de clases              |
| Comparar tradeoffs multidimensionales            | Gráfico de cuadrantes                |
| Visualizar límites de confianza                  | Diagrama de arquitectura o secuencia |
| Analizar causas de errores                       | Ishikawa                             |
| Memorizar una taxonomía o jerarquía              | Mapa mental o treemap                |
| Contenido ya explicado con claridad              | No añadir diagrama                   |

## Cuándo rechazar

Rechazar el gráfico cuando repita la prosa sin aportar una relación visual nueva, no se apoye en una
brecha validada, dependa de afirmaciones cuya fuente no fue revisada o vuelva menos clara una regla
de autorización o un límite de confianza. No crear una nota duplicada para alojar una visualización.

## Fuentes y límites de la primera iteración

Las consultas públicas del 2026-12-04 a la documentación de Anthropic y a la especificación MCP
`2026-07-28` están registradas en el [Source Register CCDV-F](../src/content/study/ccdv-f/10-sources-and-evidence/source-register.md).
Seis páginas se consultaron mediante scrape FireCrawl en Markdown; cuatro respuestas informaron
límites de concurrencia y otra mostró contenido duplicado. En una recuperación pública adicional,
cinco páginas devolvieron `HTTP 200` y dos `HTTP 429`; algunas salidas exitosas fueron truncadas.
Estas consultas parciales no son revisiones exhaustivas. El registro detalla evidencia y límites por
fuente.

Los tres diagramas iniciales enriquecen notas existentes: opciones de runtime para 1.2, límites de
confianza para 7.1/7.2 y transportes/autorización para 8.2/7.4. Las asociaciones se encuentran en el
[mapa de objetivos CCDV-F](../src/content/study/ccdv-f/00-navigation/exam-blueprint-and-coverage.md).
Sus estados `Covered`, `Partial`, `Refresh` y `Gap` describen material y evidencia; el contenido
visual no se usa para inferir dominio estudiantil.
