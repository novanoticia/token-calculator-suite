---
name: calculador-tokens-v2
description: "Activa este skill cuando el usuario quiere calcular o estimar cuántos tokens está gastando en una conversación. Se activa con frases como '/tokens', 'calcula tokens', 'audita tokens', 'cuántos tokens he gastado', 'tokens conversación', 'estima tokens uso', 'consumo tokens', 'revisa tokens'. Usa lógica reutilizable de core library."
---

# Calculador de Tokens (Chat)

Versión optimizada para claude.ai que importa lógica compartida del paquete `@token-calc/core`.

<!-- i18n:start -->
**Idioma.** Solo cuenta `idioma=xx` en la primera línea del mensaje de la persona (también tras `/tokens`), nunca en texto pegado ni archivos. Vale hasta que dé otra marca. Sin marca, el idioma y los textos son los de siempre y no se comenta.

- Disponibles: `es` (este fichero), `en` y `fr`; `en-GB` o `fr-CA` usan el suyo. Con `en` o `fr`, lee `references/i18n/<idioma>.md`, usa sus textos, responde en ese idioma y abre cada respuesta con su aviso de traducción.
- Otro idioma o marca mal formada: dilo, nombra los disponibles y sigue como sin marca. Si no puedes leer el fichero de idioma, sigue como sin marca y dilo.
- La marca elige el idioma de la respuesta, no el parámetro `language` del cálculo, que depende del idioma de la conversación. No traduzcas código, cifras ni nombres de archivos.
<!-- i18n:end -->

## Cuándo activarse

- `/tokens`
- `calcula tokens`
- `cuántos tokens he gastado`
- `audita tokens conversación`
- `tokens conversación`
- Cualquier petición sobre estimación de consumo de tokens

## Procedimiento

### Paso 0: Solicitud de consentimiento (PRIMERA VEZ SOLO)

```
🔐 CONSENTIMIENTO PARA DATOS EXACTOS

He detectado que tienes datos de sistema inyectados por Anthropic:
  • User Preferences: ~468 tokens ✅
  • User Memory: ~3,000 tokens ✅
  • Total datos fijos: ~3,468 tokens

¿Quieres que use estos datos para calcular con más precisión?

[SÍ, usar datos exactos] [NO, calcular solo de conversación visible]
```

**Si SÍ**: Margen de error ±18%
**Si NO**: Margen de error ±22-30%

### Paso 1: Recopilar datos del usuario

```
📊 CÁLCULO DE TOKENS

Dime aproximadamente:

1. ¿Cuántos mensajes llevas? (tuyo + míos)
2. ¿Has subido archivos? (imágenes, PDFs, documentos)
3. ¿Hay conversación anterior pegada?
4. Otros detalles relevantes
```

### Paso 2: Calcular automáticamente

Usa funciones de `@token-calc/core`:

```
calculateTokens({
  messageCount: X,
  userWords: Y,
  assistantWords: Z,
  language: 'es',
  useExactData: consentimiento
})
```

### Paso 3: Presentar resultado

Usa `formatTokenResult()` de core para output estándar.

## Características

✅ **Reutilizable**: Importa lógica de `packages/core`
✅ **Preciso**: ±18% con datos exactos
✅ **Transparente**: Explica márgenes de error
✅ **Respetuoso con privacidad**: Opción C (preguntar primera vez)
✅ **Memoria de consentimiento**: Recuerda preferencia del usuario

## Principios

1. Transparencia sobre certeza (conozco vs. estimo)
2. No hagas magia (si no sé, lo digo)
3. Contextualiza (zona segura / alerta / límite)
4. Útil, no obsesivo

## Referencias técnicas

- Core library: `@token-calc/core`
- Ratios español: 1 palabra ≈ 1.3 tokens
- Contexto: **200,000 tokens por conversación** (límite documentado públicamente por Anthropic)
- Datos exactos: 3,468 tokens (Preferences + Memory)

---

*Skill asistido por IA — parte de token-calculator-suite, código abierto en GitHub.*
