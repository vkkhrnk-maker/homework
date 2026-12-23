// Свои уроки собираются при загрузке страницы (rebuildLessons() сразу после объявления).
// Всё, что зовет buildLesson, должно быть объявлено выше этого вызова или быть функцией (она поднимается):
// иначе сборка падает, урок молча выпадает из списка и пропадает после обновления страницы.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('helpers used by buildLesson exist before the startup rebuild', () => {
  const src = fs.readFileSync(path.join(__dirname, '../src/homework.html'), 'utf8');
  const lines = src.split('\n');
  const start = lines.findIndex(l => l.startsWith('function buildLesson('));
  const end = lines.findIndex((l, i) => i > start && l === '}');
  const boot = lines.findIndex(l => l.trim() === 'rebuildLessons();');
  assert.ok(start > 0 && end > start && boot > end, 'buildLesson and the startup rebuild are found');
  const body = lines.slice(start + 1, end).join('\n');
  const called = new Set([...body.matchAll(/\b([A-Za-z_$][\w$]*)\(/g)].map(m => m[1]));
  // функции, которые buildLesson зовет, тоже не должны трогать const, объявленные ниже (seriesCoverWord, 19 декабря 2026)
  for (const name of [...called]) {
    const at = lines.findIndex(l => l.startsWith(`function ${name}(`));
    if (at < 0) continue;
    const to = lines.findIndex((l, i) => i > at && l === '}');
    const inner = lines.slice(at + 1, to).join('\n');
    for (const m of inner.matchAll(/\b([A-Z_][A-Z0-9_]{2,})\b/g)) called.add(m[1]);
  }
  const late = [];
  for (const name of called) {
    const decl = lines.findIndex(l => new RegExp(`^(const|let)\\s+${name.replace('$', '\\$')}\\s*=`).test(l));
    if (decl > boot) late.push(`${name} (line ${decl + 1})`);
  }
  assert.deepEqual(late, [], 'declared with const/let after rebuildLessons(): ' + late.join(', '));
});

// Слово-подсказка у пропуска — только начальная форма самого ответа. Синоним (disagreement при ответе conflict)
// подсказкой не считается: его убирают из-под пропуска и засчитывают как «тоже подходит».
test('a gap cue counts only when it is a form of the answer', () => {
  const src = fs.readFileSync(path.join(__dirname, '../src/homework.html'), 'utf8');
  const from = src.indexOf('const CUE_ODD'), to = src.indexOf('function gapSpaces(');
  assert.ok(from > 0 && to > from);
  const cueFits = new Function('stripTags', src.slice(from, to) + '; return cueFits;')(v => String(v).replace(/<[^>]+>/g, ''));
  const fits = [['drive', 'was driving'], ['not answer', "hadn't answered"], ['go', 'went'], ['be', 'were'], ['agree', 'disagreement'],
                ['teach', 'taught'], ['announce · formal', 'is to announce'], ['happy', 'unhappiness'], ['eat', 'ate']];
  for (const [cue, answer] of fits) assert.equal(cueFits(cue, [answer]), true, `${cue} → ${answer}`);
  const odd = [['disagreement', 'conflict'], ['goal', 'objective'], ['meeting', 'stand-up'], ['fix', 'resolve']];
  for (const [cue, answer] of odd) assert.equal(cueFits(cue, [answer]), false, `${cue} ≠ ${answer}`);
});
