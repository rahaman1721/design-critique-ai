import type { CritiqueCategory, CritiqueHeader, PriorityFix } from '../types';

function escapePipe(text: string): string {
  return String(text ?? '').replace(/\r?\n/g, ' ').replace(/\|/g, '\\|');
}

export function buildCritiqueMarkdownReport(
  header: CritiqueHeader,
  categories: CritiqueCategory[],
  fixes: PriorityFix[],
): string {
  const lines: string[] = [
    `# Design Critique AI Audit (${header.overall_score}/100 · Grade ${header.overall_grade})`,
    '',
    header.summary.trim(),
    '',
    '| Category | Score | Status |',
    '| :--- | :---: | :--- |',
    ...categories.map(
      (c) => `| ${escapePipe(c.name)} | ${c.score}/10 | \`${c.status}\` |`,
    ),
  ];

  if (fixes.length > 0) {
    lines.push('', '## Priority Fixes', '');
    for (const f of fixes) {
      lines.push(`- **P${f.priority} (${f.impact.toUpperCase()}):** ${f.title} — ${f.description}`);
    }
  }

  return lines.join('\n');
}
