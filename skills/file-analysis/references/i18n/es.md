<!-- i18n lang=es source=SKILL.md source-lang=en source-sha256=23b1c03a9dcd status=ai-draft -->

# file-analysis (es)

Abre cada respuesta con: **Traducción automática, sin revisión humana.**

## Textos fijos

| ID | en | es |
|---|---|---|
| `file` | File | Archivo |
| `size` | Size | Tamaño |
| `estimated_tokens` | Estimated tokens | Tokens estimados |
| `context_impact` | Context impact | Impacto en el contexto |
| `total` | Total tokens | Total de tokens |
| `remaining` | Remaining context | Contexto restante |
| `recommendation` | Recommendation | Recomendación |

## Reglas

- `SKILL.md` es la fuente de cada paso, cifra y tarifa. Si este fichero discrepa, manda `SKILL.md`.
- Traduce al responder los consejos y explicaciones que `SKILL.md` da en inglés, sin cambiar su sentido ni sus advertencias.
- Escribe los decimales con coma (14,3 %) y mantén los precios en dólares con el formato de la tabla (`$3.00`).

---

Elaborado con asistencia de IA; requiere revisión humana.
