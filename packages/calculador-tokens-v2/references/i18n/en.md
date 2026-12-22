<!-- i18n lang=en source=SKILL.md source-lang=es source-sha256=330192e8c716 status=ai-draft -->

# calculador-tokens-v2 (en)

Open every reply with: **Translation machine-generated, not human-reviewed.**

## Fixed texts

| ID | es | en |
|---|---|---|
| `consent_title` | CONSENTIMIENTO PARA DATOS EXACTOS | CONSENT TO USE EXACT DATA |
| `consent_intro` | He detectado que tienes datos de sistema inyectados por Anthropic: | I have detected system data injected by Anthropic: |
| `fixed_total` | Total datos fijos | Total fixed data |
| `consent_question` | ¿Quieres que use estos datos para calcular con más precisión? | Do you want me to use this data for a more precise calculation? |
| `consent_yes` | SÍ, usar datos exactos | YES, use exact data |
| `consent_no` | NO, calcular solo de conversación visible | NO, use only the visible conversation |
| `ask_title` | CÁLCULO DE TOKENS | TOKEN CALCULATION |
| `ask_intro` | Dime aproximadamente: | Tell me approximately: |
| `ask_messages` | ¿Cuántos mensajes llevas? (tuyo + míos) | How many messages so far? (yours + mine) |
| `ask_files` | ¿Has subido archivos? (imágenes, PDFs, documentos) | Have you uploaded files? (images, PDFs, documents) |
| `ask_previous` | ¿Hay conversación anterior pegada? | Is there an earlier conversation pasted in? |
| `ask_other` | Otros detalles relevantes | Any other relevant details |
| `estimate` | ESTIMACIÓN | ESTIMATE |
| `margin` | Margen de error | Margin of error |
| `confidence` | Confianza | Confidence |
| `high` | Alta | High |
| `medium` | Media | Medium |
| `low` | Baja | Low |
| `breakdown` | DESGLOSE | BREAKDOWN |
| `fixed` | Datos fijos | Fixed data |
| `visible` | Conversación visible | Visible conversation |
| `files` | Archivos | Files |
| `context` | CONTEXTO | CONTEXT |
| `used` | Usado | Used |
| `percentage` | Porcentaje | Percentage |

## Rules

- `SKILL.md` stays the source for every step and figure. If this file disagrees with it, `SKILL.md` prevails.
- `formatTokenResult()` prints Spanish text. Present its figures with the texts above.
- Keep as they are: `/tokens`, function names, parameters and file names.
- Ask for consent before using Preferences or Memory, and accept the answer in any language. No answer is not consent.

---

AI-assisted; requires human review.
