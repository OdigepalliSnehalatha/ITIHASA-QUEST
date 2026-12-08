import { Question } from '../types/game';

/**
 * Returns a tailored, workable clue for any question without giving away the answer verbatim.
 * Uses the question's dedicated `hint` field when available and falls back to deriving
 * a contextual clue from `explanation`, `subCategory`, `sourceReference`, and answer shape.
 */
export function getQuestionClue(q: Question): string {
  if (q.hint && q.hint.trim().length > 8) {
    return q.hint.trim();
  }

  const ans = String(q.correctAnswer || '').trim();
  const qLower = String(q.question || '').toLowerCase();
  let exp = String(q.explanation || '').trim();

  if (ans.length >= 3) {
    const escaped = ans.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    exp = exp.replace(new RegExp(escaped, 'gi'), '____');
    const baseName = ans.replace(/\s*\([^)]+\)/g, '').trim();
    if (baseName.length >= 3 && !qLower.includes(baseName.toLowerCase())) {
      exp = exp.replace(new RegExp(baseName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '____');
    }
    const parenMatches = [...ans.matchAll(/\(([^)]+)\)/g)];
    for (const m of parenMatches) {
      const detail = m[1].trim();
      if (detail.length >= 3 && !qLower.includes(detail.toLowerCase())) {
        exp = exp.replace(new RegExp(detail.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '____');
      }
    }
  }

  exp = exp.replace(/(____\s*[,;:.]?\s*)+/g, ' ').trim();
  const parts: string[] = [];
  if (exp.length >= 16) {
    parts.push(`Clue: ${exp}`);
  } else if (q.subCategory) {
    parts.push(`Topic area: ${q.subCategory}.`);
  }

  const words = ans.split(/\s+/).filter(Boolean);
  const first = ans.charAt(0).toUpperCase();
  const meta: string[] = [];
  if (/[A-Z0-9]/.test(first)) meta.push(`starts with '${first}'`);
  if (words.length > 1) meta.push(`${words.length} words`);
  if (meta.length > 0) {
    parts.push(`Look for an answer that ${meta.join(' and ')}.`);
  }
  if (q.sourceReference) {
    parts.push(`Source: ${q.sourceReference}.`);
  }

  return parts.join(' ') || 'Think carefully about the era, personalities, and key historical context.';
}
