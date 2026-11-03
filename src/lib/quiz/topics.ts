import type { Question, Topic } from './types';
import { numberQuestions } from './numbers';
import { verbQuestions } from './verbs';
import { questions as cifre } from './bank/cifre';
import { questions as aFi } from './bank/a-fi';
import { questions as vremea } from './bank/vremea';
import { questions as aAvea } from './bank/a-avea';
import { questions as verbeBaza } from './bank/verbe-baza';
import { questions as prezent } from './bank/prezent';
import { questions as timpuri } from './bank/timpuri';
import { questions as seara } from './bank/seara';
import { questions as viitor } from './bank/viitor';
import { questions as gen } from './bank/gen';
import { questions as civica } from './bank/civica';
import { questions as articol } from './bank/articol';
import { questions as plural } from './bank/plural';
import { questions as adjective } from './bank/adjective';
import { questions as oraData, generate as oraDataGen } from './bank/ora-data';
import { questions as familia } from './bank/familia';
import { questions as prepozitii } from './bank/prepozitii';
import { questions as trecut } from './bank/trecut';
import { questions as reflexive, generate as reflexiveGen } from './bank/reflexive';
import { VERBS } from './verbs';
import { questions as conjunctiv } from './bank/conjunctiv';
import { questions as imperativ } from './bank/imperativ';
import { questions as cumparaturi } from './bank/cumparaturi';
import { questions as viata } from './bank/viata';
import { questions as politete } from './bank/politete';

const tag = (topic: string, qs: Question[]) => qs.map((q) => ({ ...q, topic }));

export const TOPICS: Topic[] = [
  { id: 'cifre', title: 'Cifrele (числа)', href: '/docs/lectii/00-cifrele', questions: () => [...tag('cifre', cifre), ...numberQuestions(15)] },
  { id: 'a-fi', title: 'Verbul „a fi”', href: '/docs/lectii/01-a-fi', questions: () => [...tag('a-fi', aFi), ...verbQuestions(['fi'], ['prezent'], 6, 'a-fi')] },
  { id: 'vremea', title: 'Vremea și zilele', href: '/docs/lectii/02-vremea-zilele', questions: () => tag('vremea', vremea) },
  { id: 'a-avea', title: 'Verbul „a avea”', href: '/docs/lectii/03-a-avea', questions: () => [...tag('a-avea', aAvea), ...verbQuestions(['avea'], ['prezent'], 6, 'a-avea')] },
  { id: 'verbe-baza', title: 'Verbele de bază', href: '/docs/lectii/04-verbe-de-baza', questions: () => [...tag('verbe-baza', verbeBaza), ...verbQuestions(['locui', 'munci', 'invata'], ['prezent'], 8, 'verbe-baza')] },
  { id: 'prezent', title: 'Prezentul (-a, -e, -ea, -i, -î)', href: '/docs/lectii/05-prezent', questions: () => [...tag('prezent', prezent), ...verbQuestions(['canta', 'merge', 'vedea', 'dormi', 'cobori'], ['prezent'], 10, 'prezent')] },
  { id: 'timpuri', title: 'Prezent, trecut, viitor', href: '/docs/lectii/06-conjugarea', questions: () => [...tag('timpuri', timpuri), ...verbQuestions(['lucra', 'desena', 'deschide', 'inchide', 'citi', 'hotari'], ['prezent', 'trecut', 'viitor'], 12, 'timpuri')] },
  { id: 'seara', title: 'Viața mea seara (text)', href: '/docs/lectii/07-viata-mea-seara', questions: () => tag('seara', seara) },
  { id: 'viitor', title: 'Timpul viitor', href: '/docs/lectii/08-viitorul', questions: () => [...tag('viitor', viitor), ...verbQuestions(['merge', 'veni', 'invata', 'lucra', 'avea', 'face', 'vorbi', 'manca', 'dormi'], ['viitor'], 10, 'viitor')] },
  { id: 'politete', title: 'Saluturi și politețe', href: '/docs/teme/saluturi-politete', questions: () => tag('politete', politete) },
  { id: 'articol', title: 'Articolul hotărât (-ul, -a)', href: '/docs/teme/articolul-hotarat', questions: () => tag('articol', articol) },
  { id: 'plural', title: 'Pluralul substantivelor', href: '/docs/teme/pluralul', questions: () => tag('plural', plural) },
  { id: 'adjective', title: 'Adjectivul (acordul)', href: '/docs/teme/adjectivul', questions: () => tag('adjective', adjective) },
  { id: 'ora-data', title: 'Ora și data', href: '/docs/teme/ora-si-data', questions: () => [...tag('ora-data', oraData), ...oraDataGen()] },
  { id: 'familia', title: 'Familia', href: '/docs/teme/familia', questions: () => tag('familia', familia) },
  { id: 'prepozitii', title: 'Prepozițiile', href: '/docs/teme/prepozitiile', questions: () => tag('prepozitii', prepozitii) },
  { id: 'trecut', title: 'Timpul trecut (perfect compus)', href: '/docs/lectii/09-timpul-trecut', questions: () => [...tag('trecut', trecut), ...verbQuestions(Object.keys(VERBS), ['trecut'], 12, 'trecut')] },
  { id: 'reflexive', title: 'Verbele reflexive (mă, te, se)', href: '/docs/teme/verbele-reflexive', questions: () => [...tag('reflexive', reflexive), ...reflexiveGen()] },
  { id: 'conjunctiv', title: 'Conjunctivul („să”)', href: '/docs/teme/conjunctivul', questions: () => tag('conjunctiv', conjunctiv) },
  { id: 'imperativ', title: 'Imperativul', href: '/docs/teme/imperativul', questions: () => tag('imperativ', imperativ) },
  { id: 'cumparaturi', title: 'Mâncare și cumpărături', href: '/docs/teme/mancare-cumparaturi', questions: () => tag('cumparaturi', cumparaturi) },
  { id: 'viata', title: 'Casa, transport, doctor, serviciu', href: '/docs/teme/viata-de-zi-cu-zi', questions: () => tag('viata', viata) },
  { id: 'gen', title: 'Genul substantivelor', href: '/docs/vechi/lecture-5', questions: () => tag('gen', gen) },
  { id: 'civica', title: 'Cultură și Constituție', href: '/docs/examen/cultura-civica', questions: () => tag('civica', civica) },
];

export const topicById = (id: string) => TOPICS.find((t) => t.id === id);

export function shuffle<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Random set for a test. Global mode draws evenly from every topic so no topic dominates.
export function buildTest(topicIds: string[] | 'all', count: number): Question[] {
  const topics = topicIds === 'all' ? TOPICS : TOPICS.filter((t) => topicIds.includes(t.id));
  const pools = topics.map((t) => shuffle(t.questions()));
  const out: Question[] = [];
  for (let i = 0; out.length < count && pools.some((p) => p.length); i++) {
    const p = pools[i % pools.length];
    const q = p.pop();
    if (q) out.push(q);
  }
  return shuffle(out).map((q) => (q.kind === 'choice' ? { ...q, options: shuffle(q.options) } : q));
}
