import { positionsAndPnl } from './positions-and-pnl';
import type { Lesson } from './types';

const planned = (id: string, title: string, outcome: string): Lesson => ({
  id,
  title,
  outcome,
  steps: [],
  sources: [],
});

/** In learning order. */
export const lessons: Lesson[] = [
  planned('firms-and-fees', 'Firms, roles and fees', 'Know who does what in a fund, and how it gets paid.'),
  planned('instruments', 'Instruments', 'Separate what a holding is worth from the exposure it creates.'),
  planned('security-master', 'Security master', 'Identify a security correctly on any date.'),
  planned('orders-and-fills', 'Orders and fills', 'Handle duplicate, late and corrected messages.'),
  planned(
    'allocation-and-settlement',
    'Allocation and settlement',
    'Split a block trade across funds and date its settlement.',
  ),
  positionsAndPnl,
  planned(
    'corporate-actions-and-fx',
    'Corporate actions and FX',
    'Apply splits, dividends and currency moves without creating fake P&L.',
  ),
  planned('nav-and-returns', 'NAV and returns', 'Calculate what a fund is worth and how it performed.'),
  planned(
    'reconciliation',
    'Books and reconciliation',
    'Explain why two records of the same position disagree.',
  ),
  planned('point-in-time-data', 'Point-in-time data', 'Query only what was known on a given date.'),
  planned(
    'statements-and-valuation',
    'Statements and valuation',
    'Read a discounted cash flow model critically.',
  ),
  planned(
    'sizing-and-limits',
    'Sizing, exposure and limits',
    'Turn a view into an order that passes its checks.',
  ),
  planned(
    'risk-and-performance',
    'Risk, performance and attribution',
    'Say what a risk number shows, and what it can’t.',
  ),
  planned('regulation-and-records', 'Regulation and records', 'Separate rules in force from proposals.'),
  planned(
    'capstone',
    'Capstone: a mini portfolio system',
    'Trace one idea from research to a reconciled NAV.',
  ),
];

export function findLesson(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id);
}
