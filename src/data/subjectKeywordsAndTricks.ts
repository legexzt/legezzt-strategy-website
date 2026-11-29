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
    examFocus: 'OLTP vs OLAP, KDD 7 Steps, Data Warehouse (SITN) & Graph Databases appear repeatedly across archived papers.',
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
  // CN Hinglish + English Memory Tricks
  'OSI reference model': {
    hasStandardTrick: true,
    hookTitle: 'Please Do Not Throw Sausage Pizza Away (1 → 7)',
    trickText:
      'Bottom-to-top 7 layers: Physical → Data Link → Network → Transport → Session → Presentation → Application. PDU sequence: Bits → Frames → Packets → Segments!',
    keywordHook: ['Bits→Frame→Packet→Seg', 'TCP/IP = 4 Layers', 'Encapsulation'],
  },
  'CRC — numerical': {
    hasStandardTrick: true,
    hookTitle: 'Zeros Append + XOR Bina Udhaar (No Borrow)',
    trickText:
      'Generator length G mein se 1 kam zero data ke aage chipkao (len(G)−1 zeros). XOR division mein carry/borrow nahi hota: same bit = 0, alag bit = 1. Last remainder wapas data ke peeche lagao!',
    keywordHook: ['r = deg(G) Zeros', 'XOR Mod-2 Division', 'Remainder 0 at Rx'],
  },
  'Distance Vector Routing': {
    hasStandardTrick: true,
    hookTitle: 'Padosi Se Poochh Kar Table Update (Bellman-Ford)',
    trickText:
      'Har router sirf apne direct padosi (neighbor) ko apna vector bhejta hai: min_v [c(x,v) + D_v(y)]. Drawback: Count-to-Infinity ("bad news travels slowly"), fix: Split Horizon!',
    keywordHook: ['Neighbor Vector Only', 'RIP (UDP 520)', 'Split Horizon Fix'],
  },
  'ARP / RARP / BOOTP / DHCP (NEW)': {
    hasStandardTrick: true,
    hookTitle: 'ARP = Chilla Kar Poochhna | DHCP = D-O-R-A',
    trickText:
      'ARP Request Broadcast hoti hai ("Who has this IP?"), Reply Unicast aati hai! Aur DHCP ke 4 steps yaad rakho **DORA**: Discover → Offer → Request → Acknowledge.',
    keywordHook: ['ARP Broadcast→Unicast', 'DORA (DHCP)', 'UDP Ports 67/68'],
  },
  'Congestion control in TCP (NEW)': {
    hasStandardTrick: true,
    hookTitle: 'Lift Slow Start (×2) → Seedhi Linear (AIMD) → Timeout pe Drop to 1',
    trickText:
      'Slow Start mein cwnd har RTT pe Double hota hai (`1→2→4→8`) ssthresh tak. Phir linear (+1). 3 Dup ACK aaye toh aadha (`ssthresh/2`), Timeout hua toh seedha `cwnd = 1`!',
    keywordHook: ['Slow Start (×2)', 'AIMD Linear', 'Fast Recovery (3 Dup ACK)'],
  },
  // OS Hinglish + English Memory Tricks
  'Deadlock — necessary conditions': {
    hasStandardTrick: true,
    hookTitle: 'M-H-N-C (Mutual, Hold&Wait, No-Preempt, Circular)',
    trickText:
      '4 shartein ek saath milne par hi Deadlock hota hai: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait. Ek bhi tod do (jaise global lock ordering) toh Deadlock impossible!',
    keywordHook: ['Mutual Exclusion', 'Hold & Wait', 'No Preemption', 'Circular Wait'],
  },
  "Banker's algorithm (deadlock avoidance)": {
    hasStandardTrick: true,
    hookTitle: 'Need = Max − Alloc | Check Safe Sequence First',
    trickText:
      'Step 1: Har row ka `Need = Max − Allocation` nikalo. Step 2: Work (=Available) se check karo kis process ka `Need ≤ Work` hai; usko finish maan kar uska Allocation Work mein jodte jaao!',
    keywordHook: ['Need = Max − Alloc', 'Need ≤ Work', 'Work += Alloc'],
  },
  'CPU scheduling — numericals (Gantt chart, avg waiting / turnaround time)': {
    hasStandardTrick: true,
    hookTitle: 'CT − AT = TAT | TAT − BT = WT (CAT-TAB)',
    trickText:
      'Gantt chart mein right-most finish time = CT. Phir `TAT = CT − AT` aur `WT = TAT − BT`. Round Robin mein naye arrived process PEHLE ready queue mein aate hain!',
    keywordHook: ['TAT = CT − AT', 'WT = TAT − BT', 'SJF Min Avg WT'],
  },
  'Page replacement algorithms — FIFO, LRU, Optimal (+ numerical)': {
    hasStandardTrick: true,
    hookTitle: 'FIFO = Aage Se | Optimal = Future Dekh | LRU = Past Dekh',
    trickText:
      'FIFO sabse purana frame hatata hai (Belady Anomaly risk!). Optimal future string dekh kar door wale ko hatata hai. LRU piche dekh kar sabse zyada time se unused ko hatata hai!',
    keywordHook: ['FIFO (Belady Risk)', 'Optimal (Future)', 'LRU (Past Stack)'],
  },
  'Disk scheduling — algorithms and numericals (head movement)': {
    hasStandardTrick: true,
    hookTitle: 'SCAN = Deewar Chhoo Ke Mudna | LOOK = Last Request Se Mudna',
    trickText:
      'SSTF sabse paas wala track leta hai. SCAN aakhiri cylinder (0 ya 199) touch karke wapas ghoomta hai; LOOK sirf aakhiri request tak jaata hai. C-SCAN/C-LOOK return pass pe serve nahi karta!',
    keywordHook: ['Σ |track_next − prev|', 'SCAN Hits End 0/199', 'C-SCAN One-Way Sweep'],
  },
};

export const CN_UNIT_STUDY_STRIP: UnitDashboardStripData[] = [
  {
    unit: 'Unit I',
    examFocus: 'OSI 7-Layer vs TCP/IP Suite + Mesh/Star/Ring/Bus link formulas + Guided/Unguided & Multiplexing.',
    keywords: ['OSI (7 Layers)', 'TCP/IP (4 Layers)', 'PDU Flow', 'Mesh n(n−1)/2', 'FDM / WDM / TDM', 'Fiber Optic TIR'],
    keynotes: [
      'OSI merges Session+Presentation+Application inside TCP/IP Application layer.',
      'Full Mesh needs n(n−1)/2 links; Star & Ring need n links.',
      'Statistical TDM allocates time slots dynamically only to active transmitters.',
    ],
  },
  {
    unit: 'Unit II',
    examFocus: 'CRC modulo-2 numericals, CSMA/CD collision detection, Pure vs Slotted ALOHA & Go-Back-N ARQ.',
    keywords: ['CRC Modulo-2 XOR', 'CSMA/CD (2·Tprop)', 'Pure (18.4%) vs Slotted (36.8%)', 'Go-Back-N (2^m−1)', 'Bit Stuffing (5 Ones)', 'IEEE 802.3'],
    keynotes: [
      'CRC appends r = len(G)−1 zeros to data and divides by XOR; Rx accepts if remainder = 0.',
      'CSMA/CD requires frame time ≥ RTT; Slotted ALOHA doubles Pure ALOHA efficiency to 36.8%.',
      'Bit stuffing inserts a 0 after five consecutive 1s to protect the 01111110 frame flag.',
    ],
  },
  {
    unit: 'Unit III',
    examFocus: 'Distance Vector Routing, IPv4 Header (20B), IPv4 vs IPv6, CIDR Subnetting, ARP/DHCP & ICMP.',
    keywords: ['Bellman-Ford DVR', 'Count-to-Infinity', 'IPv4 20B Header', 'TTL & Fragment Offset', 'DORA (DHCP)', 'BGP (AS-PATH)'],
    keynotes: [
      'IPv4 Fragment Offset counts in 8-byte units; TTL prevents routing loops via ICMP Time Exceeded.',
      'ARP uses Broadcast Request + Unicast Reply; DHCP uses 4-step DORA over UDP 67/68.',
      'IPv6 uses 128-bit hex addresses with fixed 40-byte headers and no router fragmentation.',
    ],
  },
  {
    unit: 'Unit IV',
    examFocus: 'TCP 3-Way Handshake, TCP vs UDP headers, Slow Start/AIMD Congestion Control, QoS & Sockets.',
    keywords: ['SYN → SYN-ACK → ACK', 'UDP 8B Header', 'Sliding Window rwnd', 'Slow Start & AIMD', 'Leaky vs Token Bucket', 'socket()→bind()→listen()→accept()'],
    keynotes: [
      'TCP effective send window is min(rwnd, cwnd); Flow control uses rwnd, Congestion control uses cwnd.',
      'TCP Slow Start doubles cwnd until ssthresh; 3 duplicate ACKs trigger Fast Recovery instead of Timeout reset.',
      'Server sockets call socket→bind→listen→accept; setsockopt(SO_REUSEADDR) prevents TIME_WAIT bind errors.',
    ],
  },
  {
    unit: 'Unit V',
    examFocus: 'Recursive vs Iterative DNS resolution, Email (SMTP/POP3/IMAP), HTTP vs FTP & WWW architecture.',
    keywords: ['DNS UDP/TCP 53', 'Recursive vs Iterative', 'SMTP Push (25)', 'POP3 (110) vs IMAP (143)', 'FTP Dual (20/21)', 'P2P Self-Scaling'],
    keynotes: [
      'DNS hierarchy walks Client → Local Resolver → Root → TLD → Authoritative server.',
      'SMTP pushes mail MTA-to-MTA; POP3 downloads for offline reading while IMAP syncs folders multi-device.',
      'FTP opens separate out-of-band Control (port 21) and Data (port 20) TCP connections.',
    ],
  },
];

export const OS_UNIT_STUDY_STRIP: UnitDashboardStripData[] = [
  {
    unit: 'Unit I',
    examFocus: 'OS Objectives/Services + System Calls (5 types, Mode Switch) + Storage Hierarchy + OS Structures.',
    keywords: ['Dual Mode (0/1)', 'System Calls', 'Microkernel vs Monolithic', 'Storage Pyramid', 'Hard vs Soft RTOS'],
    keynotes: [
      'Trap switches User Mode (1) → Kernel Mode (0) cleanly during privileged syscalls.',
      'Storage hierarchy climbs speed up: Tape/HDD → SSD → RAM → L1/L2 Cache → Registers.',
      'Microkernel keeps minimal IPC/VM in kernel for high reliability; Monolithic prioritizes raw speed.',
    ],
  },
  {
    unit: 'Unit II',
    examFocus: 'Highest-weight OS numerical unit: FCFS/SJF/RR Gantt Charts, Banker’s Algorithm, Deadlock & Semaphores.',
    keywords: ['TAT = CT − AT', 'WT = TAT − BT', 'Need = Max − Alloc', '4 Coffman Conditions', 'wait()/signal()', '5-State PCB'],
    keynotes: [
      'Preemptive SRTF/SJF minimizes average waiting time; Round Robin guarantees responsive interactivity.',
      '4 Deadlock conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.',
      'Banker grants request ONLY if Safety Algorithm finds a complete Safe Sequence.',
    ],
  },
  {
    unit: 'Unit III',
    examFocus: 'Demand Paging (5-step Page Fault), FIFO/LRU/Optimal page replacement, Thrashing & Paging vs Segmentation.',
    keywords: ['Valid-Invalid Bit', 'Demand EAT', 'FIFO vs LRU vs OPT', "Belady's Anomaly", 'Working Set Thrashing', 'First/Best/Worst Fit'],
    keynotes: [
      'FIFO suffers Belady’s Anomaly; LRU and Optimal are stack algorithms immune to extra-frame regression.',
      'Demand Paging restarts the exact faulting instruction after swapping the missing page into RAM.',
      'Paging prevents external fragmentation; Segmentation aligns protection cleanly to logical modules.',
    ],
  },
  {
    unit: 'Unit IV',
    examFocus: 'Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK), File Allocation (Contiguous/Linked/Indexed) & RAID 0–6.',
    keywords: ['SSTF / SCAN / C-SCAN', 'Seek + Rotational Latency', 'Contiguous vs Linked vs Indexed', 'FCB / Inode', 'RAID 0/1/5/6/10'],
    keynotes: [
      'Indexed allocation (multi-level inodes) eliminates external fragmentation and supports fast direct seek.',
      'RAID 5 distributes parity stripes across ≥3 disks so it tolerates any 1 drive failure.',
      'Inodes (FCB) hold size, permissions & block pointers; filenames live inside Directory entries.',
    ],
  },
  {
    unit: 'Unit V',
    examFocus: 'Protection Domain & Access Matrix (ACL vs Capability Lists), Cryptography, Firewalls, Threats & Linux Kernel.',
    keywords: ['Least Privilege', 'Access Matrix', 'ACL vs Capability', 'Security vs Protection', 'Symmetric vs Asymmetric', 'Linux CFS & ext4'],
    keynotes: [
      'ACL slices Access Matrix by Object columns; Capability Lists slice by Domain rows.',
      'Protection governs internal OS permissions; Security defends against external malicious threats & crypto attacks.',
      'Linux pairs CFS Red-Black tree scheduler + Buddy/Slab memory + VFS/ext4 + SELinux security.',
    ],
  },
];

export function getUnitStudyStripForSubject(subject: SubjectCode): UnitDashboardStripData[] {
  switch (subject) {
    case 'BEFA':
      return BEFA_UNIT_STUDY_STRIP;
    case 'AI':
      return AI_UNIT_STUDY_STRIP;
    case 'BDS':
      return BDS_UNIT_STUDY_STRIP;
    case 'CN':
      return CN_UNIT_STUDY_STRIP;
    case 'OS':
      return OS_UNIT_STUDY_STRIP;
  }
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
