# Changelog

Versions are those of the plugin (`plugin.json`). The npm workspaces are numbered separately.

## 2.1.0 — 2026-12-22

### Added

- Answers in Spanish and French for the four plugin skills, and in English and French for `calculador-tokens-v2`, with `idioma=xx` on the first line of the message. Without the marker, the language does not change. The translations are AI drafts: no person has reviewed them.
- Consistency tests for versions, translations and links, run in CI; `SECURITY.md` and this changelog.

### Limitations

- The `token-calc` CLI is not translated: its output mixes English and Spanish.
- There is no tokenization ratio for French. The Spanish one is used, and the answer says so.
- No behaviour scenarios have been run with a model in the new languages.

## 2.0.0 — 2026-10-15

- Plugin with four skills to analyse tokens, files, costs and models. The release also includes the `calculador-tokens-v2` skill for Chat.

## 1.0.0 — 2026-03-25

- Initial release (pre-release).

---

AI-assisted; requires human review.
