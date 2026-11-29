import type { UnitDashboardStripData } from './keywordsAndNotes';
import { BEFA_UNIT_STUDY_STRIP } from './keywordsAndNotes';
import { getMemoryTrick, type MemoryTrickEntry } from './memoryTricks';
import type { SubjectCode } from '../types/app';

export const AI_UNIT_STUDY_STRIP: UnitDashboardStripData[] = [
  {
    unit: 'Unit I',
    examFocus: 'Intelligent Agents (PEAS + 5 Agent Types) + State-Space Search + Turing Test anchor Unit I.',
    keywords: ['John McCarthy (1956)', 'Turing Test', 'ELIZA', 'PEAS Framework', 'Simple vs Model Reflex', 'Goal vs Utility Agent', 'Learning Agent', 'State Space', 'Water Jug Problem'],
    keynotes: [
      'PEAS = Performance, Environment, Actuators, Sensors (practice Self-Driving Car & Vacuum examples).',
      '5 Agent Types climb from Simple Reflex → Model-Based → Goal-Based → Utility-Based → Learning.',
      'State Space = (Initial State, Actions, Transition Result, Goal Test, Path Cost).',
    ],
  },
  {
    unit: 'Unit II',
    examFocus: 'Highest-yield AI unit: A* Search, BFS vs DFS, Alpha-Beta Pruning, Hill Climbing & Minimax.',
    keywords: ['f(n) = g(n) + h(n)', 'Admissible Heuristic', 'BFS (FIFO) vs DFS (LIFO)', 'IDS Memory', 'Hill Climbing Traps', 'Minimax', 'Alpha-Beta (α ≥ β)', 'CSP Cryptarithmetic'],
    keynotes: [
      'A* is optimal & complete when h(n) ≤ h*(n) (admissible). Always show OPEN/CLOSED trace.',
      'Hill Climbing fails at Local Maxima, Plateaus, and Ridges — fix with Random Restart or Simulated Annealing.',
      'Alpha-Beta gives the EXACT same move as Minimax while pruning any branch where α ≥ β.',
    ],
  },
  {
    unit: 'Unit III',
    examFocus: 'Propositional vs FOL translations, Resolution Refutation (CNF), and Bayesian Belief Networks dominate.',
    keywords: ['∀ (→) vs ∃ (∧)', 'CNF Resolution (∅)', 'Modus Ponens & Tollens', 'Semantic Nets & Frames', 'Bayes Theorem', 'Bayesian DAG & CPT', 'Naive Bayes', 'Wumpus 5 Percepts'],
    keynotes: [
      'FOL translations: ∀ pairs with → (implies); ∃ pairs with ∧ (and).',
      'Resolution Refutation: Convert KB to CNF, negate the goal, resolve until empty clause ∅.',
      'Bayesian Network = DAG + CPTs; Naive Bayes assumes conditional independence given class.',
    ],
  },
  {
    unit: 'Unit IV',
    examFocus: 'Expert Systems (Architecture + Forward/Backward Chaining) & NLP Pipeline + Planning anchor Unit IV.',
    keywords: ['Knowledge Base + Inference Engine', 'MYCIN / DENDRAL', 'Forward vs Backward Chaining', 'NLP Parsing Phases', 'STRIPS & PDDL', 'Multi-Agent Argumentation', 'Conversational Agent'],
    keynotes: [
      'Expert System = KB + Inference Engine + Explanation Facility + Knowledge Acquisition.',
      'NLP stages: Lexical → Syntactic (Grammar) → Semantic (Meaning) → Pragmatic.',
      'STRIPS specifies Preconditions + Add List + Delete List.',
    ],
  },
  {
    unit: 'Unit V',
    examFocus: 'Machine Learning (Supervised vs Unsupervised), Perceptron, LLMs vs RAG, Prompt Engineering & Responsible AI.',
    keywords: ['Supervised vs Unsupervised', 'Reinforcement (ADP/TD)', 'Perceptron Update', 'Generative AI', 'LLM Self-Attention', 'RAG Architecture', 'CoT & Few-Shot Prompting', 'XAI (SHAP/LIME)'],
    keynotes: [
      'Supervised uses labeled (X, Y) pairs; Unsupervised clusters unlabeled X; RL maximizes cumulative reward.',
      'RAG adds external Vector DB retrieval to LLMs to eliminate stale facts and hallucinations.',
      'Responsible AI = Fairness, Transparency (XAI), Privacy/Security, Accountability.',
    ],
  },
];

export const BDS_UNIT_STUDY_STRIP: UnitDashboardStripData[] = [
  {
    unit: 'Unit I',
    examFocus: 'Data Science Venn Diagram, Structured vs Unstructured, Quantitative vs Qualitative & 4 Data Levels.',
    keywords: ['Venn Diagram (Conway)', 'Danger Zone', 'Structured vs Unstructured', 'Quantitative vs Qualitative', 'Nominal / Ordinal', 'Interval / Ratio', 'Flavors of Data'],
    keynotes: [
      'Venn Diagram = Hacking Skills + Math/Stats + Domain Expertise; Danger Zone lacks math validation.',
      '4 Levels (NOIR): Nominal (labels) → Ordinal (rank) → Interval (no true 0) → Ratio (true 0).',
      'Unstructured text/media becomes structured via tokenization, regex, TF-IDF, or feature matrices.',
    ],
  },
  {
    unit: 'Unit II',
    examFocus: '5-Step Data Science Evolution, pandas DataFrame syntax (df.shape, df.head(5)), and Visualizations.',
    keywords: ['5 Steps (Ask→Visualise)', 'df.shape / df.head(5)', 'df.describe()', 'Scatter vs Histogram', 'Bar vs Pie vs Boxplot', 'Truncated Axis Trap', 'Titanic EDA'],
    keynotes: [
      'Always memorize df.shape (rows, cols) and df.head(5) (first 5 rows) for pandas DataFrame questions.',
      'Scatter shows 2-variable correlation; Histogram shows 1 numeric distribution; Boxplot spots outliers.',
      'Effective plots never truncate bar y-axes or use distorted 3D pies.',
    ],
  },
  {
    unit: 'Unit III',
    examFocus: 'OLTP vs OLAP, KDD 7 Steps, Data Warehouse (SITN) & Graph Databases are consistent locks.',
    keywords: ['KDD 7 Steps', 'OLTP vs OLAP', 'Star / Snowflake Schema', 'SITN Warehouse Traits', 'Roll-up / Drill-down', 'Transaction DB', 'Graph DB (Neo4j)'],
    keynotes: [
      'OLTP = live operational CRUD (3NF); OLAP = historical analytical BI cubes (Star schema).',
      'Data Warehouse traits (SITN): Subject-Oriented, Integrated, Time-Variant, Non-Volatile.',
      'Graph DBs store Nodes + Edges directly so multi-hop queries run instantly without SQL joins.',
    ],
  },
  {
    unit: 'Unit IV',
    examFocus: 'Similarity Metrics (Euclidean, Jaccard, Cosine) + Preprocessing + ETL + Normalization formulas dominate.',
    keywords: ['Euclidean √Σ(p−q)²', 'Jaccard |A∩B|/|A∪B|', 'Cosine (A·B)/(||A||||B||)', 'Mean / Variance / SD', '5-Number Summary', 'ETL (Extract/Transform/Load)', 'Min-Max & Z-Score'],
    keynotes: [
      'Use Euclidean for dense numeric data, Jaccard for binary sets, Cosine for sparse text vectors.',
      'Cleaning fixes missing/noisy entries; Reduction uses PCA/sampling; Transformation normalizes scale.',
      'ETL extracts from OLTP sources, transforms/cleans formats, and loads into the Data Warehouse.',
    ],
  },
  {
    unit: 'Unit V',
    examFocus: 'R Data Types, R Objects (Vector vs List vs Data Frame), Matrix %*%, Control Flow & Debugging.',
    keywords: ['6 R Atomic Types', 'c() vs list()', 'matrix() & A %*% B', 'data.frame()', '<- Assignment', 'ifelse / for / while', 'traceback() & browser()', 'set.seed() & rnorm()'],
    keynotes: [
      'Vectors c() are homogeneous (single type); Lists list() are heterogeneous (mixed types).',
      'In R matrices, * is element-wise multiplication while %*% is true matrix multiplication.',
      'Debug errors using traceback(), debug(), and browser(); reproduce simulations using set.seed().',
    ],
  },
];

const EXTRA_TRICKS: Record<string, MemoryTrickEntry> = {
  // AI Hinglish + English Memory Tricks
  'A* Search algorithm — explain with an example / apply to a graph problem': {
    hasStandardTrick: true,
    hookTitle: 'f = g + h (Gaya hua + Hone wala)',
    trickText:
      'Yaad rakho "f = g + h": g(n) = jitna rasta chal chuke (past cost), h(n) = manzil tak ka andaaza (heuristic). Agar h(n) kabhi asli cost se zyada jhooth na bole (admissible h ≤ h*), toh A* hamesha best path deta hai!',
    keywordHook: ['f(n) = g(n) + h(n)', 'Admissible (h ≤ h*)', 'OPEN & CLOSED Lists'],
  },
  'BFS vs DFS — compare / differentiate; Uninformed vs Informed Search': {
    hasStandardTrick: true,
    hookTitle: 'BFS = Queue (Broad) | DFS = Stack (Deep)',
    trickText:
      'BFS mein "B" hai toh line/Queue mein sabko level-by-level dekho (Optimal par zyada RAM O(b^d)). DFS mein "D" = Depth mein ghuso Stack lekar (kam RAM O(b·m), par optimal guarantee nahi).',
    keywordHook: ['BFS = FIFO Queue', 'DFS = LIFO Stack', 'O(b^d) vs O(b·m)'],
  },
  'Intelligent Agents — types, structure, architecture, PEAS, environments': {
    hasStandardTrick: true,
    hookTitle: 'PEAS + S-M-G-U-L 5 Agents',
    trickText:
      'PEAS = Performance, Environment, Actuators, Sensors. 5 agents ladder: "Simple Model Goal Utility Learn" — Simple (rule), Model (memory), Goal (target), Utility (khushi score), Learning (Critic feedback).',
    keywordHook: ['PEAS Tuple', 'Sensors → Program → Actuators', 'S-M-G-U-L Hierarchy'],
  },
  'Alpha-Beta Pruning — explain with an example / game tree': {
    hasStandardTrick: true,
    hookTitle: 'Alpha = MAX Best | Beta = MIN Best | Cut when α ≥ β',
    trickText:
      'Alphabet order yaad rakho: Alpha (A) pehle aata hai = MAX ka best score; Beta (B) = MIN ka worst/lowest bound. Jaise hi Alpha Beta se bada ya barabar ho (α ≥ β), aage ki branch turant kaat (prune) do!',
    keywordHook: ['α = MAX floor', 'β = MIN ceiling', 'Cutoff α ≥ β'],
  },
  'Hill Climbing algorithm — explain with example, limitations / drawbacks': {
    hasStandardTrick: true,
    hookTitle: '3 Traps: L-P-R (Local Peak, Plateau, Ridge)',
    trickText:
      'Pahad chadhne wala andha aadmi sirf upar step leta hai aur 3 jagah phans sakta hai "LPR": Local Maximum (chhoti choti pahadi), Plateau (flat maidaan), Ridge (tedhi dhalan). Solution: Random Restart / Simulated Annealing!',
    keywordHook: ['Local Maximum', 'Plateau (Flat)', 'Ridge', 'Random Restart Fix'],
  },
  'First-Order Logic / Predicate Logic — convert sentences to FOL, quantifiers': {
    hasStandardTrick: true,
    hookTitle: 'Universal (∀) → Implies | Existential (∃) ∧ And',
    trickText:
      'Golden FOL exam rule: Jab "All / Every" (∀) dikhe toh hamesha "→" lagao; jab "Some / There exists" (∃) dikhe toh hamesha "∧" lagao! Kabhi ulta mat karna.',
    keywordHook: ['∀x (P(x) → Q(x))', '∃x (P(x) ∧ Q(x))'],
  },
  "Bayesian Network / Bayes' Theorem — belief network, inference, solve a problem": {
    hasStandardTrick: true,
    hookTitle: 'DAG + CPT (Cause → Effect Arrows)',
    trickText:
      'Bayesian Network = Directed Acyclic Graph (no loops!) + har node par uska CPT table. Bayes rule: Posterior = (Likelihood × Prior) ÷ Evidence.',
    keywordHook: ['DAG (No Cycles)', 'CPT Tables', 'P(H|E) = P(E|H)P(H)/P(E)'],
  },
  'LLM vs RAG-based systems; Retrieval-Augmented Generation (RAG) with architecture': {
    hasStandardTrick: true,
    hookTitle: 'LLM = Ratta Memory | RAG = Open-Book Exam',
    trickText:
      'Akela LLM apni purani memory se bolta hai (hallucinate kar sakta hai). RAG usko ek "Open Book" (Vector DB Retriever) de deta hai taaki fresh verified PDF dekh kar answer de!',
    keywordHook: ['Query → Retriever', 'Vector DB Chunks', 'Grounded LLM Answer'],
  },
  // BDS Hinglish + English Memory Tricks
  'What is Data Science — definition, need, applications, three basic areas': {
    hasStandardTrick: true,
    hookTitle: 'H-M-D Venn (Hack + Math + Domain)',
    trickText:
      'Data Science Venn ke 3 circles "HMD": Hacking/Coding + Math/Stats + Domain Expertise. Coding + Domain bina Math ke "Danger Zone" ban jaata hai!',
    keywordHook: ['Hacking Skills', 'Math & Stats', 'Domain Expertise', 'Danger Zone'],
  },
  'Four levels of data': {
    hasStandardTrick: true,
    hookTitle: 'N-O-I-R Scale (French "Black" = 4 Levels)',
    trickText:
      'NOIR yaad rakho: Nominal (Naam/label), Ordinal (Order/rank), Interval (Equal gap, 0°C real zero nahi), Ratio (Real zero — Height, Weight, Paisa!).',
    keywordHook: ['Nominal', 'Ordinal', 'Interval (No True 0)', 'Ratio (True 0)'],
  },
  'Data frame — definition, syntax for rows/columns, first 5 rows (pandas)': {
    hasStandardTrick: true,
    hookTitle: 'Shape = Size | Head = Top 5',
    trickText:
      'Pandas mein "df.shape" seedha (rows, columns) tuple deta hai, aur "df.head(5)" (ya khali df.head()) pehli 5 rows dikhata hai. Bas yeh 2 commands mat bhoolna!',
    keywordHook: ['df.shape', 'len(df)', 'df.head(5)'],
  },
  'OLTP vs OLAP': {
    hasStandardTrick: true,
    hookTitle: 'T = Transactions (Roz) | A = Analytics (Soch-Vichar)',
    trickText:
      'OLTP mein "T" = Transactions (ATM swipe, supermarket bill, live CRUD, 3NF). OLAP mein "A" = Analytics (CEO dashboard, historical multi-year data warehouse, Star schema).',
    keywordHook: ['OLTP = Live 3NF', 'OLAP = Historical Cube', 'ETL Bridge'],
  },
  'Data warehouse — architecture and characteristics': {
    hasStandardTrick: true,
    hookTitle: 'S-I-T-N (Inmon’s 4 Pillars)',
    trickText:
      'Data Warehouse ki 4 traits "SITN": Subject-oriented, Integrated (sab DB milakar), Time-variant (5–10 saal ka record), Non-volatile (ek baar gaya toh edit nahi hota).',
    keywordHook: ['Subject-Oriented', 'Integrated', 'Time-Variant', 'Non-Volatile'],
  },
  "Similarity coefficients — Euclidean distance, Jaccard's Index, Cosine Similarity": {
    hasStandardTrick: true,
    hookTitle: 'Scale (Euclidean) · Set (Jaccard) · Angle (Cosine)',
    trickText:
      'Euclidean = seedha scale distance; Jaccard = dono sets mein kitna common hai |A∩B| ÷ |A∪B|; Cosine = do vectors ke beech ka angle θ (document text length ignore karta hai).',
    keywordHook: ['Euclidean √Σ(p−q)²', 'Jaccard |A∩B|/|A∪B|', 'Cosine (A·B)/(||A||||B||)'],
  },
  'Vector vs List in R': {
    hasStandardTrick: true,
    hookTitle: 'c() = Ek Jaati (Same Type) | list() = Mix Chaat (Any Type)',
    trickText:
      'R Vector `c(1,2,3)` mein sab elements SAME type ke hote hain (ek string daali toh sab string ban jayenge). `list()` mein number, string, vector sab ek saath rakh sakte ho!',
    keywordHook: ['c() Homogeneous', 'list() Heterogeneous', '[] vs [[]]'],
  },
};

export function getUnitStudyStripForSubject(subject: SubjectCode): UnitDashboardStripData[] {
  if (subject === 'AI') return AI_UNIT_STUDY_STRIP;
  if (subject === 'BDS') return BDS_UNIT_STUDY_STRIP;
  return BEFA_UNIT_STUDY_STRIP;
}

export function getSubjectMemoryTrick(
  subject: SubjectCode,
  topicName: string
): MemoryTrickEntry {
  if (subject === 'BEFA') {
    return getMemoryTrick(topicName);
  }
  const hit = EXTRA_TRICKS[topicName];
  if (hit) return hit;

  // Clean keyword-hook fallback without forcing a fake acronym
  const words = topicName
    .replace(/[—–-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 3)
    .slice(0, 4);

  return {
    hasStandardTrick: false,
    hookTitle: 'Keyword & Structure Hook',
    trickText:
      'No standard acronym trick — learn it by the 3-part exam hook: (1) 2-line clean definition, (2) 4–5 bullet points or syntax/table, and (3) one labelled diagram or real-world example.',
    keywordHook: words.length > 0 ? words : ['Definition', 'Core Points', 'Example'],
  };
}
