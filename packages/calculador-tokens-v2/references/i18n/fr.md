<!-- i18n lang=fr source=SKILL.md source-lang=es source-sha256=330192e8c716 status=ai-draft -->

# calculador-tokens-v2 (fr)

Commence chaque réponse par : **Traduction générée automatiquement, non révisée par une personne.**

## Textes fixes

| ID | es | fr |
|---|---|---|
| `consent_title` | CONSENTIMIENTO PARA DATOS EXACTOS | CONSENTEMENT POUR LES DONNÉES EXACTES |
| `consent_intro` | He detectado que tienes datos de sistema inyectados por Anthropic: | J’ai détecté des données système injectées par Anthropic : |
| `fixed_total` | Total datos fijos | Total des données fixes |
| `consent_question` | ¿Quieres que use estos datos para calcular con más precisión? | Veux-tu que j’utilise ces données pour un calcul plus précis ? |
| `consent_yes` | SÍ, usar datos exactos | OUI, utiliser les données exactes |
| `consent_no` | NO, calcular solo de conversación visible | NON, calculer seulement à partir de la conversation visible |
| `ask_title` | CÁLCULO DE TOKENS | CALCUL DES TOKENS |
| `ask_intro` | Dime aproximadamente: | Dis-moi approximativement : |
| `ask_messages` | ¿Cuántos mensajes llevas? (tuyo + míos) | Combien de messages jusqu’ici ? (les tiens + les miens) |
| `ask_files` | ¿Has subido archivos? (imágenes, PDFs, documentos) | As-tu envoyé des fichiers ? (images, PDF, documents) |
| `ask_previous` | ¿Hay conversación anterior pegada? | Y a-t-il une conversation antérieure collée ? |
| `ask_other` | Otros detalles relevantes | Autres détails utiles |
| `estimate` | ESTIMACIÓN | ESTIMATION |
| `margin` | Margen de error | Marge d’erreur |
| `confidence` | Confianza | Confiance |
| `high` | Alta | Élevée |
| `medium` | Media | Moyenne |
| `low` | Baja | Faible |
| `breakdown` | DESGLOSE | DÉTAIL |
| `fixed` | Datos fijos | Données fixes |
| `visible` | Conversación visible | Conversation visible |
| `files` | Archivos | Fichiers |
| `context` | CONTEXTO | CONTEXTE |
| `used` | Usado | Utilisé |
| `percentage` | Porcentaje | Pourcentage |

## Règles

- `SKILL.md` reste la source de chaque étape et chiffre. Si ce fichier le contredit, `SKILL.md` prévaut.
- `formatTokenResult()` affiche du texte en espagnol. Présente ses chiffres avec les textes ci-dessus.
- Garde tels quels : `/tokens`, les noms de fonctions, les paramètres et les noms de fichiers.
- Demande le consentement avant d’utiliser les Preferences ou la Memory, et accepte la réponse dans n’importe quelle langue. L’absence de réponse ne vaut pas consentement.
- `@token-calc/core` n’a de ratio que pour l’espagnol et l’anglais. Si la conversation est en français, il applique celui de l’espagnol : précise que l’estimation est moins sûre.

---

Élaboré avec l’assistance de l’IA ; nécessite une révision humaine.
