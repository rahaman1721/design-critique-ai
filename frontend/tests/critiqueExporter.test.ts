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
});
