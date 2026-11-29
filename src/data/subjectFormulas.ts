import type { DiagramAsset, FormulaAsset } from '../types/befa';
import type { SubjectCode } from '../types/app';
import { BEFA_DIAGRAMS, BEFA_FORMULAS } from './formulas';

export const AI_FORMULAS: FormulaAsset[] = [
  {
    id: 'ai-astar-eval',
    unit: 'Unit II',
    title: 'A* Search Evaluation Function',
    plainNote: 'f(n) = g(n) + h(n); admissible when h(n) ≤ h*(n)',
    src: '/formulas/ai-astar-eval.svg',
  },
  {
    id: 'ai-alpha-beta',
    unit: 'Unit II',
    title: 'Alpha-Beta Pruning Cutoff Rule',
    plainNote: 'Prune branch whenever α ≥ β during Minimax search',
    src: '/formulas/ai-alpha-beta.svg',
  },
  {
    id: 'ai-bayes-rule',
    unit: 'Unit III',
    title: "Bayes' Theorem & Naive Bayes Posterior",
    plainNote: 'P(H|E) = P(E|H) · P(H) / P(E)',
    src: '/formulas/ai-bayes-rule.svg',
  },
  {
    id: 'ai-perceptron-update',
    unit: 'Unit V',
    title: 'Perceptron Learning & Weight Update',
    plainNote: 'w_new = w_old + η · (target − output) · x',
    src: '/formulas/ai-perceptron-update.svg',
  },
];

export const BDS_FORMULAS: FormulaAsset[] = [
  {
    id: 'bds-euclidean',
    unit: 'Unit IV',
    title: 'Euclidean Distance Metric',
    plainNote: 'd(p, q) = √ Σ (pᵢ − qᵢ)²',
    src: '/formulas/bds-euclidean.svg',
  },
  {
    id: 'bds-jaccard',
    unit: 'Unit IV',
    title: "Jaccard's Index & Distance",
    plainNote: 'J(A, B) = |A ∩ B| / |A ∪ B|',
    src: '/formulas/bds-jaccard.svg',
  },
  {
    id: 'bds-cosine',
    unit: 'Unit IV',
    title: 'Cosine Similarity Measure',
    plainNote: 'cos(θ) = (A · B) / (||A|| · ||B||)',
    src: '/formulas/bds-cosine.svg',
  },
  {
    id: 'bds-stats-dispersion',
    unit: 'Unit IV',
    title: 'Mean, Variance & Standard Deviation',
    plainNote: 'σ² = Σ(xᵢ − μ)² / N and σ = √σ²',
    src: '/formulas/bds-stats-dispersion.svg',
  },
  {
    id: 'bds-normalization',
    unit: 'Unit IV',
    title: 'Min-Max Normalization & Z-Score',
    plainNote: 'Min-Max scales to [0,1]; Z-score standardizes to μ=0, σ=1',
    src: '/formulas/bds-normalization.svg',
  },
];

export const AI_DIAGRAMS: DiagramAsset[] = [
  {
    id: 'ai-agent-architecture',
    unit: 'Unit I',
    title: 'Intelligent Agent Architecture (Sensors → Program → Actuators)',
    caption: 'Environment sends percepts through sensors; agent program picks actions executed by actuators.',
  },
  {
    id: 'ai-astar-graph',
    unit: 'Unit II',
    title: 'A* Search Weighted Graph (f(n) = g(n) + h(n))',
    caption: 'Optimal path S → A → C → G selected using lowest total estimated cost f(n).',
  },
  {
    id: 'ai-alpha-beta-tree',
    unit: 'Unit II',
    title: 'Minimax Game Tree with Alpha-Beta Pruning',
    caption: 'Stops exploring right sibling branch immediately when α(3) ≥ β(2).',
  },
  {
    id: 'ai-bayesian-network',
    unit: 'Unit III',
    title: 'Bayesian Belief Network (Directed Acyclic Graph)',
    caption: 'Burglary & Earthquake influence Alarm, which triggers JohnCalls & MaryCalls.',
  },
  {
    id: 'ai-rag-architecture',
    unit: 'Unit V',
    title: 'Retrieval-Augmented Generation (RAG) Pipeline',
    caption: 'Query retrieves vector chunks to ground LLM responses and reduce hallucinations.',
  },
];

export const BDS_DIAGRAMS: DiagramAsset[] = [
  {
    id: 'bds-venn-diagram',
    unit: 'Unit I',
    title: 'Data Science Venn Diagram (Conway)',
    caption: 'Intersection of Hacking Skills, Math/Statistics, and Domain Expertise.',
  },
  {
    id: 'bds-data-levels',
    unit: 'Unit I',
    title: 'Four Levels of Data (Nominal → Ratio)',
    caption: 'Nominal, Ordinal, Interval (no true zero), and Ratio (true zero).',
  },
  {
    id: 'bds-five-steps',
    unit: 'Unit II',
    title: '5-Step Evolution of a Data Science Project',
    caption: 'Ask Question → Obtain Data → Explore → Model → Communicate & Visualize.',
  },
  {
    id: 'bds-oltp-vs-olap',
    unit: 'Unit III',
    title: 'OLTP → ETL → Data Warehouse / OLAP Architecture',
    caption: 'Operational databases feed historical warehouses via Extract, Transform, Load.',
  },
  {
    id: 'bds-similarity-geometry',
    unit: 'Unit IV',
    title: 'Euclidean Distance vs Cosine Angle vs Jaccard Overlap',
    caption: 'Geometric comparison of numeric distance, directional angle, and set overlap.',
  },
];

export const ALL_FORMULAS_MAP = new Map<string, FormulaAsset>(
  [...BEFA_FORMULAS, ...AI_FORMULAS, ...BDS_FORMULAS].map((f) => [f.id, f])
);

export function getFormulasForSubject(subject: SubjectCode): FormulaAsset[] {
  if (subject === 'AI') return AI_FORMULAS;
  if (subject === 'BDS') return BDS_FORMULAS;
  return BEFA_FORMULAS;
}

export function getDiagramsForSubject(subject: SubjectCode): DiagramAsset[] {
  if (subject === 'AI') return AI_DIAGRAMS;
  if (subject === 'BDS') return BDS_DIAGRAMS;
  return BEFA_DIAGRAMS;
}
