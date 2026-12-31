import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildCritiqueMarkdownReport } from '../src/utils/critiqueExporter.ts';

describe('Design Critique Markdown Audit Exporter', () => {
  it('formats 15-category table rows, escapes pipes, and lists priority fixes cleanly', () => {
    const md = buildCritiqueMarkdownReport(
      { overall_score: 91, overall_grade: 'A', summary: 'Strong hierarchy and contrast.' },
      [{ name: 'Color | Contrast', score: 9, status: 'excellent', issues: [], suggestions: [] }],
      [{ priority: 1, title: 'Increase body size', impact: 'medium', description: 'Set base font to 16px.' }],
    );

    assert.match(md, /91\/100 · Grade A/);
    assert.match(md, /Color \\\| Contrast/);
    assert.match(md, /\*\*P1 \(MEDIUM\):\*\* Increase body size/);
  });

  it('omits Priority Fixes heading when fixes array is empty', () => {
    const md = buildCritiqueMarkdownReport(
      { overall_score: 98, overall_grade: 'A', summary: 'Zero critical issues.' },
      [],
      [],
    );
    assert.equal(md.includes('Priority Fixes'), false);
  });

  it('formats multi-severity categories and preserves numeric 1-10 scores cleanly', () => {
    const md = buildCritiqueMarkdownReport(
      { overall_score: 78, overall_grade: 'B', summary: 'Needs responsive refinement.' },
      [
        { name: 'Visual Hierarchy', score: 9, status: 'excellent', issues: [], suggestions: [] },
        { name: 'Touch Target Sizing', score: 5, status: 'needs_work', issues: ['32px buttons'], suggestions: ['Use 44px'] },
      ],
      [
        { priority: 1, title: 'Enlarge tap targets', impact: 'high', description: 'Meet 44x44px minimum.' },
        { priority: 2, title: 'Tune card gap', impact: 'low', description: 'Use 16px rhythm.' },
      ],
    );
    assert.match(md, /Visual Hierarchy \| 9\/10 \| `excellent`/);
    assert.match(md, /Touch Target Sizing \| 5\/10 \| `needs_work`/);
    assert.match(md, /P2 \(LOW\):/);
  });
});
