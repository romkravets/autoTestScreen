// Структурна перевірка наборів питань STEM І семестру перед заливкою на vseosvita.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const SETS = [
  { file: 'questions/2026-12-08T10-00_STEM_Підсумковий_1_семестр.json', count: 24 },
  { file: 'questions/2026-12-08T10-10_STEM_Наскрізна_історія.json', count: 18 },
];

for (const { file, count } of SETS) {
  test(`${file}: структура`, () => {
    const qs = JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'));
    assert.ok(Array.isArray(qs), 'масив питань');
    assert.equal(qs.length, count, 'кількість питань');

    const singlePos = [];
    qs.forEach((q, i) => {
      const at = `#${i + 1}: ${q.question?.slice(0, 50)}`;
      assert.ok(['single', 'multiple', 'text'].includes(q.type), `тип ${at}`);
      assert.ok(q.question?.trim(), `текст питання ${at}`);
      const texts = q.answers.map((a) => a.text.trim());
      assert.equal(new Set(texts).size, texts.length, `унікальні варіанти ${at}`);
      const correct = q.answers.filter((a) => a.correct).length;

      if (q.type === 'single') {
        assert.equal(q.answers.length, 4, `4 варіанти ${at}`);
        assert.equal(correct, 1, `1 правильна ${at}`);
        singlePos.push(q.answers.findIndex((a) => a.correct));
      } else if (q.type === 'multiple') {
        assert.ok(q.answers.length >= 5 && q.answers.length <= 6, `5–6 варіантів ${at}`);
        assert.ok(correct >= 2 && correct < q.answers.length, `≥2 правильні і ≥1 хибна ${at}`);
      } else {
        assert.ok(/Впиши/.test(q.question), `у полі вводу сказано, що вписати ${at}`);
        assert.equal(correct, q.answers.length, `усі відповіді поля вводу правильні ${at}`);
        texts.forEach((t) => assert.ok(t.length <= 20, `коротка відповідь ${at}`));
      }
    });

    // правильна відповідь не стоїть переважно на одному місці
    const maxShare = Math.max(...[0, 1, 2, 3].map((p) => singlePos.filter((x) => x === p).length)) / singlePos.length;
    assert.ok(maxShare <= 0.4, `позиції правильних у single надто однакові: ${singlePos.join(',')}`);
  });
}
