import type { DiagramAsset, FormulaAsset } from '../types/befa';
import type { SubjectCode } from '../types/app';
import { BEFA_DIAGRAMS, BEFA_FORMULAS } from './formulas';

export const AI_FORMULAS: FormulaAsset[] = [
  {
    id: 'ai-astar-eval',
    unit: 'Unit II',
    title: 'A* Search Evaluation Function',
    plainNote: 'f(n) = g(n) + h(n); admissible when h(n) ≤ h*(n)',
    src: '/formulas/ai-astar-eval.png',
  },
  {
    id: 'ai-alpha-beta',
    unit: 'Unit II',
    title: 'Alpha-Beta Pruning Cutoff Rule',
    plainNote: 'Prune branch whenever α ≥ β during Minimax search',
    src: '/formulas/ai-alpha-beta.png',
  },
  {
    id: 'ai-bayes-rule',
    unit: 'Unit III',
    title: "Bayes' Theorem & Naive Bayes Posterior",
    plainNote: 'P(H|E) = P(E|H) · P(H) / P(E)',
    src: '/formulas/ai-bayes-rule.png',
  },
  {
    id: 'ai-perceptron-update',
    unit: 'Unit V',
    title: 'Perceptron Learning & Weight Update',
    plainNote: 'w_new = w_old + η · (target − output) · x',
    src: '/formulas/ai-perceptron-update.png',
  },
];

export const BDS_FORMULAS: FormulaAsset[] = [
  {
    id: 'bds-euclidean',
    unit: 'Unit IV',
    title: 'Euclidean Distance Metric',
    plainNote: 'd(p, q) = √ Σ (pᵢ − qᵢ)²',
    src: '/formulas/bds-euclidean.png',
  },
  {
    id: 'bds-jaccard',
    unit: 'Unit IV',
    title: "Jaccard's Index & Distance",
    plainNote: 'J(A, B) = |A ∩ B| / |A ∪ B|',
    src: '/formulas/bds-jaccard.png',
  },
  {
    id: 'bds-cosine',
    unit: 'Unit IV',
    title: 'Cosine Similarity Measure',
    plainNote: 'cos(θ) = (A · B) / (||A|| · ||B||)',
    src: '/formulas/bds-cosine.png',
  },
  {
    id: 'bds-stats-dispersion',
    unit: 'Unit IV',
    title: 'Mean, Variance & Standard Deviation',
    plainNote: 'σ² = Σ(xᵢ − μ)² / N and σ = √σ²',
    src: '/formulas/bds-stats-dispersion.png',
  },
  {
    id: 'bds-normalization',
    unit: 'Unit IV',
    title: 'Min-Max Normalization & Z-Score',
    plainNote: 'Min-Max scales to [0,1]; Z-score standardizes to μ=0, σ=1',
    src: '/formulas/bds-normalization.png',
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

export const CN_FORMULAS: FormulaAsset[] = [
  {
    id: 'cn-crc',
    unit: 'Unit II',
    title: 'CRC Polynomial Encoding & Modulo-2 Remainder',
    plainNote: 'Append r zeros to data D(x), divide mod-2 by G(x), transmit D(x)·xʳ ⊕ R(x)',
    src: '/formulas/cn-crc.png',
  },
  {
    id: 'cn-aloha-eff',
    unit: 'Unit II',
    title: 'Pure vs Slotted ALOHA Channel Efficiency',
    plainNote: 'Pure max = G·e^(−2G) = 18.4%; Slotted max = G·e^(−G) = 36.8%',
    src: '/formulas/cn-aloha-eff.png',
  },
  {
    id: 'cn-subnet',
    unit: 'Unit III',
    title: 'IPv4 CIDR Subnetting & Usable Host Formulas',
    plainNote: 'Usable hosts = 2^(32 − n) − 2; Subnets = 2^s; Block size = 256 − mask octet',
    src: '/formulas/cn-subnet.png',
  },
  {
    id: 'cn-tcp-throughput',
    unit: 'Unit IV',
    title: 'TCP Window Throughput & Bandwidth-Delay Product',
    plainNote: 'BDP = Bandwidth × RTT; Max Rate ≤ min(rwnd, cwnd) / RTT',
    src: '/formulas/cn-tcp-throughput.png',
  },
];

export const CN_DIAGRAMS: DiagramAsset[] = [
  {
    id: 'cn-osi-tcpip',
    unit: 'Unit I',
    title: 'OSI 7-Layer vs TCP/IP Protocol Stack Mapping',
    caption: 'OSI separates Session & Presentation above Transport; TCP/IP merges top 3 into Application.',
  },
  {
    id: 'cn-csma-cd',
    unit: 'Unit II',
    title: 'CSMA/CD Collision Detection & Binary Exponential Backoff',
    caption: 'Sense medium idle → transmit & listen for collision → send jam signal & wait random backoff.',
  },
  {
    id: 'cn-ipv4-header',
    unit: 'Unit III',
    title: 'IPv4 20-Byte Datagram Header Format',
    caption: 'Shows Version, HLEN, Total Length, Identification/Flags/Offset, TTL, Protocol, and Src/Dst IP.',
  },
  {
    id: 'cn-dvr-routing',
    unit: 'Unit III',
    title: 'Distance Vector Routing (Bellman-Ford Neighbor Exchange)',
    caption: 'Routers periodically share distance vectors with direct neighbors and pick lowest-cost next hop.',
  },
  {
    id: 'cn-tcp-3way',
    unit: 'Unit IV',
    title: 'TCP 3-Way Handshake Connection Establishment',
    caption: 'SYN (seq=x) → SYN+ACK (seq=y, ack=x+1) → ACK (ack=y+1) before data transfer.',
  },
];

export const OS_FORMULAS: FormulaAsset[] = [
  {
    id: 'os-cpu-metrics',
    unit: 'Unit II',
    title: 'CPU Scheduling — Turnaround & Waiting Time',
    plainNote: 'TAT = Completion Time − Arrival Time; WT = TAT − Burst Time',
    src: '/formulas/os-cpu-metrics.png',
  },
  {
    id: 'os-bankers-need',
    unit: 'Unit II',
    title: "Banker's Algorithm — Need Matrix & Safety Check",
    plainNote: 'Need[i][j] = Max[i][j] − Allocation[i][j]; Safe if Finish[i] = true for all i',
    src: '/formulas/os-bankers-need.png',
  },
  {
    id: 'os-eat-paging',
    unit: 'Unit III',
    title: 'Effective Access Time (Demand Paging & TLB)',
    plainNote: 'EAT = (1 − p)·ma + p·(page_fault_service_time); TLB = α(tlb+ma) + (1−α)(tlb+2ma)',
    src: '/formulas/os-eat-paging.png',
  },
  {
    id: 'os-disk-seek',
    unit: 'Unit IV',
    title: 'Disk Total Head Movement & Access Latency',
    plainNote: 'Total Head Movement = Σ|track_next − track_prev|; Access = Seek + Rotational + Transfer',
    src: '/formulas/os-disk-seek.png',
  },
];

export const OS_DIAGRAMS: DiagramAsset[] = [
  {
    id: 'os-process-states',
    unit: 'Unit II',
    title: '5-State Process Lifecycle Diagram',
    caption: 'New → Ready ↔ Running → Waiting (I/O) → Ready → Terminated.',
  },
  {
    id: 'os-gantt-scheduling',
    unit: 'Unit II',
    title: 'CPU Scheduling Gantt Chart & Queue Dispatching',
    caption: 'Visualizes time-slice/burst execution order for FCFS, SJF, and Round Robin.',
  },
  {
    id: 'os-bankers-deadlock',
    unit: 'Unit II',
    title: 'Resource Allocation Graph & Deadlock Cycle',
    caption: 'P1 holds R1 and waits for R2 while P2 holds R2 and waits for R1 (Cycle → Deadlock).',
  },
  {
    id: 'os-demand-paging',
    unit: 'Unit III',
    title: 'Demand Paging Hardware Page-Fault Handling Steps',
    caption: 'Page table invalid trap → locate page on backing store → load free frame → restart instruction.',
  },
  {
    id: 'os-disk-head',
    unit: 'Unit IV',
    title: 'Disk Scheduling Head Movement Track (SCAN vs SSTF)',
    caption: 'Illustrates sweeping cylinder head motion reducing seek oscillation.',
  },
];

export const ALL_FORMULAS_MAP = new Map<string, FormulaAsset>(
  [...BEFA_FORMULAS, ...AI_FORMULAS, ...BDS_FORMULAS, ...CN_FORMULAS, ...OS_FORMULAS].map((f) => [f.id, f])
);

export function getFormulasForSubject(subject: SubjectCode): FormulaAsset[] {
  switch (subject) {
    case 'BEFA':
      return BEFA_FORMULAS;
    case 'AI':
      return AI_FORMULAS;
    case 'BDS':
      return BDS_FORMULAS;
    case 'CN':
      return CN_FORMULAS;
    case 'OS':
      return OS_FORMULAS;
  }
}

export function getDiagramsForSubject(subject: SubjectCode): DiagramAsset[] {
  switch (subject) {
    case 'BEFA':
      return BEFA_DIAGRAMS;
    case 'AI':
      return AI_DIAGRAMS;
    case 'BDS':
      return BDS_DIAGRAMS;
    case 'CN':
      return CN_DIAGRAMS;
    case 'OS':
      return OS_DIAGRAMS;
  }
}
