// Checks that versions, translations and links are consistent. No dependencies.
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path) => readFileSync(join(ROOT, path), 'utf8');

// Skill folder → its translations, and other files its original texts may come from.
const SKILLS = {
  'skills/token-analysis': { languages: ['es', 'fr'] },
  'skills/file-analysis': { languages: ['es', 'fr'] },
  'skills/project-cost': { languages: ['es', 'fr'] },
  'skills/model-comparison': { languages: ['es', 'fr'] },
  'packages/calculador-tokens-v2': { languages: ['en', 'fr'], sources: ['packages/core/src/index.ts'] },
};

const rows = (path) =>
  [...read(path).matchAll(/^\| `(\w+)` \| (.+?) \| (.+?) \|$/gm)].map(([, id, original, text]) => ({ id, original, text }));

describe('versions', () => {
  it('all plugin manifests declare the same version, and the changelog has it', () => {
    const { version } = JSON.parse(read('plugin.json'));
    assert.equal(JSON.parse(read('.claude-plugin/plugin.json')).version, version);
    assert.equal(JSON.parse(read('.claude-plugin/marketplace.json')).plugins[0].version, version);
    assert.ok(read('CHANGELOG.md').includes(`\n## ${version} `));
  });
});

describe('translations', () => {
  it('every plugin skill is listed here', () => {
    const found = readdirSync(join(ROOT, 'skills')).filter((d) => existsSync(join(ROOT, 'skills', d, 'SKILL.md')));
    assert.deepEqual(found.map((d) => `skills/${d}`).sort(), Object.keys(SKILLS).filter((s) => s.startsWith('skills/')).sort());
  });

  for (const [skill, { languages, sources = [] }] of Object.entries(SKILLS)) {
    const source = read(`${skill}/SKILL.md`);
    const file = (language) => `${skill}/references/i18n/${language}.md`;

    it(`${skill}: declares exactly the languages it has`, () => {
      assert.deepEqual(readdirSync(join(ROOT, skill, 'references/i18n')).sort(), languages.map((l) => `${l}.md`));
      const marks = [...source.matchAll(/^<!-- i18n:(start|end) -->$/gm)].map((m) => m[1]);
      assert.deepEqual(marks, ['start', 'end']);
      const block = source.split('<!-- i18n:start -->')[1].split('<!-- i18n:end -->')[0];
      for (const language of languages) assert.ok(block.includes(`\`${language}\``), language);
    });

    it(`${skill}: translations are up to date`, () => {
      const hash = createHash('sha256').update(source).digest('hex').slice(0, 12);
      for (const language of languages) {
        const header = read(file(language)).split('\n')[0];
        assert.ok(header.includes(` lang=${language} `), header);
        assert.ok(header.includes(`source-sha256=${hash} `), `${file(language)}: review it and set source-sha256=${hash}`);
      }
    });

    it(`${skill}: same texts in every language, taken from the original`, () => {
      const originals = [source.replace(/<!-- i18n:start -->[^]*<!-- i18n:end -->/, ''), ...sources.map(read)].join('\n');
      const reference = rows(file(languages[0])).map(({ id, original }) => [id, original]);
      assert.ok(reference.length >= 4);
      assert.equal(new Set(reference.map(([id]) => id)).size, reference.length);
      for (const language of languages) {
        const table = rows(file(language));
        assert.deepEqual(table.map(({ id, original }) => [id, original]), reference);
        for (const { id, original } of table) assert.ok(originals.includes(original), `${language}.${id}: ${original}`);
      }
    });
  }
});

describe('core output', () => {
  it('every label printed by formatTokenResult is in the Chat skill translations', () => {
    const body = read('packages/core/src/index.ts').split('export function formatTokenResult')[1].split('\n}\n')[0];
    const labels = [...body.matchAll(/^\s*(?:\W+ )?(\p{Lu}[\p{L} ]+):/gmu)].map((m) => m[1]);
    assert.equal(labels.length, 10);
    const known = rows('packages/calculador-tokens-v2/references/i18n/en.md').map(({ original }) => original);
    for (const label of labels) assert.ok(known.includes(label), label);
  });
});

describe('links', () => {
  it('relative links in the documentation exist', () => {
    for (const doc of ['README.md', 'CONTRIBUTING.md', 'SECURITY.md', 'CHANGELOG.md']) {
      for (const [, target] of read(doc).matchAll(/\]\((?!https?:|#)([^)#?\s]+)/g)) {
        assert.ok(existsSync(join(ROOT, target)), `${doc}: ${target}`);
      }
    }
  });
});
