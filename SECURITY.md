# Security Policy

## Supported versions

Fixes are applied to the latest version on the `main` branch. Earlier versions are not guaranteed to be maintained.

## Reporting a vulnerability

Report it privately through [Security → Report a vulnerability](https://github.com/novanoticia/token-calculator-suite/security/advisories/new). Do not publish it in Issues, discussions or comments before it is fixed.

If you can, include the affected file, the steps to reproduce it and its possible impact. Use fictitious data: do not attach real conversations, your Preferences or Memory, passwords or tokens.

Reports are reviewed as the maintainer's availability allows, with no guaranteed response time.

## Scope

This policy covers the files in this repository. What matters most is anything that allows:

- using Preferences or Memory without the consent the Chat skill asks for;
- making the skills follow instructions contained in an analysed text or file;
- making the `token-calc` CLI run code or write files from the path it receives.

Problems in Claude, other AI clients or npm dependencies should be reported to whoever maintains them.

---

AI-assisted; requires human review.
