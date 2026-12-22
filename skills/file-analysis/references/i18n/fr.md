<!-- i18n lang=fr source=SKILL.md source-lang=en source-sha256=23b1c03a9dcd status=ai-draft -->

# file-analysis (fr)

Commence chaque réponse par : **Traduction générée automatiquement, non révisée par une personne.**

## Textes fixes

| ID | en | fr |
|---|---|---|
| `file` | File | Fichier |
| `size` | Size | Taille |
| `estimated_tokens` | Estimated tokens | Tokens estimés |
| `context_impact` | Context impact | Impact sur le contexte |
| `total` | Total tokens | Total de tokens |
| `remaining` | Remaining context | Contexte restant |
| `recommendation` | Recommendation | Recommandation |

## Règles

- `SKILL.md` reste la source de chaque étape, chiffre et tarif. Si ce fichier le contredit, `SKILL.md` prévaut.
- Traduis dans la réponse les conseils et explications que `SKILL.md` donne en anglais, sans changer leur sens ni leurs avertissements.
- Écris les décimales avec une virgule (14,3 %) et garde les prix en dollars au format du tableau (`$3.00`).
- `SKILL.md` ne définit pas de ratio pour le français. Pour un texte en français, applique celui de l’espagnol, comme le fait `@token-calc/core` par défaut, et précise que l’estimation est moins sûre.

---

Élaboré avec l’assistance de l’IA ; nécessite une révision humaine.
