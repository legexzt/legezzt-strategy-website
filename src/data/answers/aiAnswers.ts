import type { AnswerSpec } from '../../types/befa';

export const AI_ANSWERS: Record<string, AnswerSpec> = {
  'Define Artificial Intelligence — goals, applications, subareas': {
    verifiedLabel: 'Core AI Definition (Unit I)',
    summary:
      'Artificial Intelligence (AI) is the branch of computer science that builds machines capable of performing tasks requiring human intelligence—such as reasoning, learning, perception, language understanding, and decision-making.',
    sections: [
      {
        heading: '1. Definition & Goals of AI',
        paragraph:
          'Coined by John McCarthy (1956), AI aims to create rational agents that perceive their environment and act to maximize success. Its core goals are replicating human-like thinking (Cognitive AI), building rational problem solvers, automating reasoning under uncertainty, and continuous learning from data.',
      },
      {
        heading: '2. Subareas & Applications of AI',
        table: {
          headers: ['AI Subarea', 'What It Does', 'Real-World Application'],
          rows: [
            ['Machine Learning & Deep Learning', 'Learns patterns directly from data', 'Fraud detection, medical imaging'],
            ['Natural Language Processing (NLP)', 'Understands and generates human text', 'Chatbots, translation, LLMs'],
            ['Computer Vision', 'Extracts meaning from images/video', 'Self-driving cars, face unlock'],
            ['Expert Systems & Knowledge Graph', 'Applies domain rules for decisions', 'Clinical diagnosis, tax advisory'],
            ['Robotics & Autonomous Control', 'Physical sensing and actuation', 'Warehouse bots, drones'],
          ],
        },
      },
    ],
    examTip: 'Always include John McCarthy (1956), 4 core goals, and a 5-row subareas/applications table for crisp marks.',
  },

  'Intelligent Agents — types, structure, architecture, PEAS, environments': {
    verifiedLabel: 'High-Priority Anchor (Unit I)',
    summary:
      'An Intelligent Agent perceives its environment through sensors and acts upon it through actuators to achieve its performance goals. Agent = Architecture + Program.',
    sections: [
      {
        heading: '1. Structure & PEAS Framework',
        diagramId: 'ai-agent-architecture',
        points: [
          'PEAS stands for Performance measure, Environment, Actuators, Sensors.',
          'Example (Self-Driving Car): Performance = safety, speed, comfort; Environment = roads, traffic, pedestrians; Actuators = steering, accelerator, brakes; Sensors = cameras, LiDAR, GPS, radar.',
        ],
      },
      {
        heading: '2. Five Types of Intelligent Agents',
        table: {
          headers: ['Agent Type', 'How It Decides', 'Example'],
          rows: [
            ['Simple Reflex Agent', 'Condition–action rules on current percept only', 'Room thermostat'],
            ['Model-Based Reflex Agent', 'Tracks internal state of partially observable world', 'Lane-keeping car'],
            ['Goal-Based Agent', 'Evaluates actions toward a target state', 'GPS route planner'],
            ['Utility-Based Agent', 'Maximizes a numeric utility/happiness score', 'Dynamic ride-sharing price'],
            ['Learning Agent', 'Improves via Critic, Learning Element, Problem Gen.', 'Chess AI improving over games'],
          ],
        },
      },
      {
        heading: '3. Task Environment Properties',
        points: [
          'Fully vs Partially Observable · Deterministic vs Stochastic · Episodic vs Sequential · Static vs Dynamic · Discrete vs Continuous · Single vs Multi-Agent.',
        ],
      },
    ],
    examTip: 'Draw the Sensors → Agent Program → Actuators diagram + PEAS table for a self-driving car.',
  },

  'History / evolution / foundations of AI; Turing Test; ELIZA': {
    summary:
      'AI evolved from mathematical logic and Alan Turing’s 1950 Imitation Game through symbolic expert systems, early chatbots like ELIZA, statistical machine learning, and today’s generative transformers.',
    sections: [
      {
        heading: '1. Key Milestones & Foundations',
        table: {
          headers: ['Period / Milestone', 'Breakthrough'],
          rows: [
            ['1950 · Turing Test', 'Alan Turing proposed behavioral test: machine passes if human judge cannot distinguish it from a human via text'],
            ['1956 · Dartmouth', 'John McCarthy coined "Artificial Intelligence"'],
            ['1966 · ELIZA', 'Joseph Weizenbaum created rule-based pattern-matching therapist chatbot'],
            ['1980s · Expert Systems', 'MYCIN/XCON commercial rule engines; followed by AI Winter when rules scaled poorly'],
            ['1997–Present', 'Deep Blue chess, ImageNet CNNs (2012), Transformers/LLMs (2017–2026)'],
          ],
        },
      },
    ],
    examTip: 'Highlight Alan Turing (1950 Turing Test) and Joseph Weizenbaum (1966 ELIZA) cleanly.',
  },

  'Rational agent and rationality — define with an example': {
    summary:
      'A rational agent is one that chooses the action expected to maximize its performance measure given the percept sequence it has observed and its built-in knowledge.',
    sections: [
      {
        heading: '1. Four Pillars of Rationality',
        points: [
          'Performance measure that defines criterion of success.',
          'Agent’s prior knowledge of the environment.',
          'Actions the agent can perform.',
          'Agent’s percept sequence up to the current moment.',
          'Rationality ≠ Omniscience: rationality maximizes expected outcome (not guaranteed perfection). Example: A robotic vacuum cleaner checks dirt sensors and avoids wasting battery cleaning already-clean tiles.',
        ],
      },
    ],
    examTip: 'Distinguish clearly: Rationality maximizes expected performance; Omniscience knows actual outcomes beforehand.',
  },

  'State-space representation / State Space Search — explain with an example': {
    summary:
      'State-space representation models a problem as a directed graph where nodes are possible world states and edges are legal actions transforming one state into another from an Initial State to a Goal State.',
    sections: [
      {
        heading: '1. Five Components of a State-Space Problem',
        points: [
          'Initial State (where the agent starts)',
          'Actions / Operators available in each state',
          'Transition Model Result(s, a)',
          'Goal Test checking whether goal is reached',
          'Path Cost assigning numeric cost per step',
        ],
        highlightBox: 'Example (8-Puzzle): States = 3×3 tile arrangements, Actions = Slide Blank {Up, Down, Left, Right}, Goal = Ordered 1–8 board, Path Cost = 1 per move.',
      },
    ],
    examTip: 'Always list the 5 tuple components plus a clean 8-Puzzle or Romania-map example.',
  },

  'Problems in AI and ways / techniques to deal with them': {
    summary:
      'Core AI problem formulations split into Toy Problems (8-puzzle, N-queens, Water Jug) and Real-World Problems (route finding, scheduling, VLSI layout, medical diagnosis), tackled via systematic search, heuristics, logic, and probability.',
    sections: [
      {
        heading: '1. Major Problem Challenges & Techniques',
        points: [
          'Combinatorial Explosion: Solved via heuristic pruning (A*, Alpha-Beta) instead of brute force.',
          'Incomplete / Uncertain Information: Handled using Bayesian Networks, Fuzzy Logic, and Probability.',
          'Dynamic / Multi-Agent Worlds: Solved via online replanning and game-theoretic Minimax.',
        ],
      },
    ],
    examTip: 'Mention combinatorial explosion + uncertainty + dynamic worlds paired with their AI remedies.',
  },

  'Production System and Water Jug Problem — state and describe its solution': {
    summary:
      'A Production System consists of a Global Database (current state), Production Rules (IF-THEN pairs), and a Control Strategy. The classic Water Jug Problem uses production rules to measure exactly 2L using a 4L and 3L jug.',
    sections: [
      {
        heading: '1. Water Jug Solution Steps (State = (4L_jug, 3L_jug))',
        table: {
          headers: ['Step', 'State (x, y)', 'Production Rule Applied'],
          rows: [
            ['Start', '(0, 0)', 'Both jugs empty'],
            ['1', '(0, 3)', 'Fill 3-gallon jug'],
            ['2', '(3, 0)', 'Pour all 3L into 4L jug'],
            ['3', '(3, 3)', 'Fill 3-gallon jug again'],
            ['4', '(4, 2)', 'Pour 1L from 3L jug to top off 4L jug → Goal 2L in 3L jug'],
            ['5', '(0, 2) → (2, 0)', 'Empty 4L jug and pour 2L into 4L jug (Goal reached)'],
          ],
        },
      },
    ],
    examTip: 'Write the 3 components of a Production System and show the exact (0,0) → (2,0) 6-step trace table.',
  },

  'Robot — basic hardware components': {
    summary:
      'A robot combines mechanical structure, sensors, actuators, power supply, and an onboard embedded controller to perceive physical surroundings and perform autonomous physical work.',
    sections: [
      {
        heading: '1. Five Core Hardware Components',
        points: [
          'Sensors: Cameras, ultrasonic/LiDAR, gyroscopes, tactile switches to perceive environment.',
          'Actuators & Effectors: DC/servo motors, hydraulic pistons, grippers that execute motion.',
          'Controller (CPU/Microcontroller): Runs AI algorithms and converts sensor inputs into motor commands.',
          'Power Supply: Li-ion battery packs or AC power regulators.',
          'Chassis & Communication Links: Mechanical frame plus Wi-Fi/CAN bus.',
        ],
      },
    ],
    examTip: 'Keep all 5 hardware components crisp with one example each for full 2M credit.',
  },

  'Advantages and disadvantages of AI': {
    summary:
      'AI boosts accuracy, speed, 24×7 availability, and hazardous-environment safety, while introducing high compute cost, job displacement, algorithmic bias, and privacy/explainability risks.',
    sections: [
      {
        heading: '1. Balanced Comparison',
        table: {
          headers: ['Advantages', 'Disadvantages / Risks'],
          rows: [
            ['24×7 operation without fatigue', 'High development, GPU & energy cost'],
            ['Reduces human error in radiology/aviation', 'Black-box opacity (hard to explain errors)'],
            ['Automates dangerous tasks (bomb disposal, mining)', 'Displacement of routine clerical jobs'],
            ['Handles massive data fast (fraud detection)', 'Amplifies dataset bias & privacy concerns'],
          ],
        },
      },
    ],
    examTip: 'Present 4 clear side-by-side pros and cons in a 2-column table.',
  },

  'How to improve the performance of an agent': {
    summary:
      'Agent performance improves by adding internal state memory, designing better admissible heuristics, enriching sensor accuracy, and incorporating a Learning Element with Critic feedback.',
    sections: [
      {
        heading: '1. Key Techniques',
        points: [
          'Use Learning Agents: Critic compares actual reward against standard and updates the agent program.',
          'Upgrade Representation: Move from simple reflex to model-based/utility-based state tracking.',
          'Optimize Search & Features: Use informed heuristics and cleaner sensor preprocessing.',
        ],
      },
    ],
    examTip: 'Mention Critic feedback + better state representation for full 2M marks.',
  },

  // ================= UNIT II =================
  'A* Search algorithm — explain with an example / apply to a graph problem': {
    verifiedLabel: 'Top 87% Radar Anchor (Unit II)',
    summary:
      'A* Search is the most widely used informed best-first search algorithm. It evaluates each node n using f(n) = g(n) + h(n), combining actual path cost from the start with an admissible heuristic estimate to the goal.',
    sections: [
      {
        heading: '1. Evaluation Function & Properties',
        formulaIds: ['ai-astar-eval'],
        diagramId: 'ai-astar-graph',
        points: [
          'Complete & Optimal: Guaranteed to find the shortest path if heuristic h(n) is admissible (never overestimates true distance h*(n)) and consistent.',
          'Uses two lists: OPEN (priority queue sorted by lowest f(n)) and CLOSED (already expanded nodes).',
        ],
      },
      {
        heading: '2. Step-by-Step Worked Trace (S → G)',
        table: {
          headers: ['Step', 'Expanded Node', 'OPEN Priority Queue f(n)=g+h', 'Action'],
          rows: [
            ['1', 'S', 'A(1+6=7), B(4+4=8)', 'Expand S; pick A (lowest f=7)'],
            ['2', 'A', 'C(3+2=5), B(8)', 'Expand A; C has f=5'],
            ['3', 'C', 'G(6+0=6), B(8)', 'Expand C; reach G with total cost 6'],
          ],
        },
      },
    ],
    examTip: 'Always write f(n) = g(n) + h(n), draw a small weighted graph, and show OPEN/CLOSED trace steps.',
  },

  'BFS vs DFS — compare / differentiate; Uninformed vs Informed Search': {
    verifiedLabel: 'Top Repeat Question (Unit II)',
    summary:
      'Breadth-First Search (BFS) explores level-by-level using a FIFO queue and guarantees the shallowest solution, while Depth-First Search (DFS) plunges deep down one branch using a LIFO stack with minimal memory.',
    sections: [
      {
        heading: '1. BFS vs DFS Comparison',
        table: {
          headers: ['Feature', 'BFS (Breadth-First)', 'DFS (Depth-First)'],
          rows: [
            ['Data Structure', 'Queue (FIFO)', 'Stack / Recursion (LIFO)'],
            ['Completeness', 'Complete (if finite branching)', 'Not complete in infinite depth/loops'],
            ['Optimality', 'Optimal if all step costs equal', 'Not optimal (may hit deep sub-optimal path)'],
            ['Time Complexity', 'O(b^d)', 'O(b^m) where m = max depth'],
            ['Space Complexity', 'O(b^d) — high memory usage', 'O(b·m) — very low linear memory'],
          ],
        },
      },
      {
        heading: '2. Uninformed vs Informed Search',
        points: [
          'Uninformed (Blind): Uses only problem definition without domain hints (BFS, DFS, Uniform Cost, IDS).',
          'Informed (Heuristic): Uses heuristic h(n) estimating closeness to goal (Greedy Best-First, A*, Hill Climbing).',
        ],
      },
    ],
    examTip: 'Write the 5-row comparison table (Queue/Stack, Complete, Optimal, Time, Space) — guarantees full marks.',
  },

  'Alpha-Beta Pruning — explain with an example / game tree': {
    verifiedLabel: 'High-Yield Game Search (Unit II)',
    summary:
      'Alpha-Beta Pruning optimizes Minimax search by eliminating game-tree branches that cannot possibly influence the final decision, cutting time complexity roughly in half without changing the optimal move.',
    sections: [
      {
        heading: '1. Alpha, Beta & Pruning Rule',
        formulaIds: ['ai-alpha-beta'],
        diagramId: 'ai-alpha-beta-tree',
        points: [
          'α (Alpha): Best value (highest score) MAX has guaranteed along the current path (starts at −∞).',
          'β (Beta): Best value (lowest score) MIN has guaranteed along the current path (starts at +∞).',
          'Cutoff Condition: Whenever α ≥ β at any node, prune all remaining unvisited children of that node.',
        ],
      },
    ],
    examTip: 'Draw the MAX/MIN tree showing α=3, right MIN child returning ≤2, and cross out the pruned sibling branch.',
  },

  'Minimax Search algorithm — explain with a game-tree example': {
    summary:
      'Minimax is a backtracking adversarial search algorithm for two-player zero-sum games (Chess, Tic-Tac-Toe) where MAX tries to maximize utility while assuming opponent MIN plays optimally to minimize it.',
    sections: [
      {
        heading: '1. How Minimax Works',
        points: [
          'Generate the game tree down to terminal states (or depth cutoff) and evaluate leaf utilities.',
          'Propagate values bottom-up: MIN nodes take min(children), MAX nodes take max(children).',
          'At the root, MAX selects the move leading to the highest backed-up value. Time O(b^m), Space O(b·m).',
        ],
      },
    ],
    examTip: 'Show a 3-level binary game tree with leaf utilities and bottom-up min/max backup values.',
  },

  'Hill Climbing algorithm — explain with example, limitations / drawbacks': {
    summary:
      'Hill Climbing is a greedy local search loop that repeatedly moves to the neighboring state with a strictly better heuristic score until no neighbor improves the current state.',
    sections: [
      {
        heading: '1. Working Principle & Variants',
        points: [
          'Simple Hill Climbing checks neighbors one by one and takes the first improvement.',
          'Steepest-Ascent Hill Climbing evaluates all neighbors and picks the highest uphill step.',
          'Simulated Annealing escapes traps by occasionally accepting downhill moves with decreasing probability.',
        ],
      },
      {
        heading: '2. Three Major Drawbacks',
        table: {
          headers: ['Problem', 'Why It Fails', 'Remedy'],
          rows: [
            ['Local Maxima', 'Peak higher than immediate neighbors but below global optimum', 'Random-restart / Simulated Annealing'],
            ['Plateau (Flat Region)', 'All neighbors have identical heuristic value; direction unclear', 'Random big jumps'],
            ['Ridges', 'Sloping narrow crest where axis-aligned steps go downhill', 'Multi-directional simultaneous steps'],
          ],
        },
      },
    ],
    examTip: 'Always list all 3 classic traps: Local Maximum, Plateau, and Ridge, plus Random Restart remedy.',
  },

  'Heuristic Search — heuristic function, strategies, 8-puzzle example': {
    summary:
      'Heuristic search uses a problem-specific evaluation function h(n) to estimate the cheapest cost from state n to a goal, steering search toward promising paths much faster than blind search.',
    sections: [
      {
        heading: '1. 8-Puzzle Heuristic Examples',
        points: [
          'h₁(n) = Number of misplaced tiles (ignoring blank). Easy to compute and admissible.',
          'h₂(n) = Manhattan distance (sum of horizontal + vertical steps each tile must move to reach goal). Strictly more accurate while staying admissible.',
        ],
      },
    ],
    examTip: 'Quote both h₁ (misplaced tiles) and h₂ (Manhattan distance) for the 8-puzzle example.',
  },

  'Constraint Satisfaction Problems — cryptarithmetic (SEND+MORE=MONEY), backtracking': {
    summary:
      'A Constraint Satisfaction Problem (CSP) defines Variables X, finite Domains D, and Constraints C that allowed variable assignments must simultaneously obey.',
    sections: [
      {
        heading: '1. CSP Solving Techniques & SEND + MORE = MONEY',
        points: [
          'Backtracking Search assigns one variable at a time and backtracks when any constraint fails.',
          'Forward Checking & Arc Consistency (AC-3) prune inconsistent domain values early; MRV heuristic picks the variable with fewest legal values.',
          'Cryptarithmetic (SEND + MORE = MONEY): Variables {S,E,N,D,M,O,R,Y} ∈ {0..9}, all-diff constraint, M=1 (carry), O=0, S=9 → 9567 + 1085 = 10652.',
        ],
      },
    ],
    examTip: 'Memorize the unique solution 9567 + 1085 = 10652 along with M=1, O=0, S=9 deduction.',
  },

  'Types of Reasoning — what is reasoning, explain its types': {
    summary:
      'Reasoning is the cognitive process of deriving logical conclusions, predictions, or new facts from existing knowledge and observations.',
    sections: [
      {
        heading: '1. Five Classic Types of Reasoning in AI',
        table: {
          headers: ['Type', 'Direction / Nature', 'Example'],
          rows: [
            ['Deductive', 'General rule → certain specific conclusion', 'All humans mortal; Socrates is human → mortal'],
            ['Inductive', 'Specific observations → probable general rule', 'Every swan seen is white → swans are white'],
            ['Abductive', 'Effect observed → most plausible cause', 'Wet grass → probably rained'],
            ['Common-Sense', 'Everyday world intuition without formal proof', 'Dropping glass breaks it'],
            ['Monotonic vs Non-Monotonic', 'Non-monotonic retracts beliefs when new facts arrive', 'Birds fly, except penguins'],
          ],
        },
      },
    ],
    examTip: 'Include Deductive, Inductive, Abductive, and Non-Monotonic reasoning in a crisp table.',
  },

  'Genetic Algorithm — discuss': {
    summary:
      'A Genetic Algorithm (GA) is an evolutionary randomized optimization technique inspired by natural selection that evolves a population of candidate solutions toward higher fitness.',
    sections: [
      {
        heading: '1. Five Stages of a Genetic Algorithm',
        points: [
          '1. Initialize random population of chromosomes (bit strings / arrays).',
          '2. Evaluate Fitness Function f(x) for every individual.',
          '3. Selection (Roulette Wheel / Tournament) favors higher-fitness parents.',
          '4. Crossover exchanges chromosome segments between parent pairs to create offspring.',
          '5. Mutation flips rare bits to maintain diversity and escape local optima; repeat until convergence.',
        ],
      },
    ],
    examTip: 'List the exact loop: Initialize → Fitness → Selection → Crossover → Mutation.',
  },

  'Stochastic Search methods — demonstrate / short notes': {
    summary:
      'Stochastic search methods inject controlled randomness to explore large non-convex state spaces and escape local optima where deterministic greedy search gets stuck.',
    sections: [
      {
        heading: '1. Key Examples',
        points: [
          'Simulated Annealing: Accepts worse moves with probability e^(−ΔE/T) as temperature T cools down.',
          'Stochastic Hill Climbing / Beam Search: Picks randomly among uphill moves proportional to steepness.',
          'Genetic Algorithms: Use randomized selection, crossover, and mutation.',
        ],
      },
    ],
    examTip: 'Cite Simulated Annealing (e^(-ΔE/T)) and Genetic Algorithms.',
  },

  'Uniform Cost Search; Iterative Deepening Search; Beam Search; Greedy Best-First Search': {
    summary:
      'These four search strategies bridge blind optimality, memory safety, and greedy heuristic speed depending on whether edge costs vary and memory is tight.',
    sections: [
      {
        heading: '1. Strategy Comparison',
        table: {
          headers: ['Algorithm', 'Evaluation / Queue', 'Key Advantage & Trade-off'],
          rows: [
            ['Uniform Cost Search (UCS)', 'Expands lowest path cost g(n)', 'Complete & optimal for non-negative edge weights'],
            ['Iterative Deepening (IDS)', 'Depth-limited DFS with limit l=0,1,2…', 'Optimal like BFS + O(b·d) tiny memory like DFS'],
            ['Greedy Best-First', 'Expands lowest heuristic h(n)', 'Very fast, but NOT optimal and can loop'],
            ['Beam Search', 'Best-first keeping only top-k (beam width) nodes', 'Bounded memory; incomplete if goal pruned'],
          ],
        },
      },
    ],
    examTip: 'Always state the evaluation rule (g(n), depth-limit, h(n), top-k) for each of the four.',
  },

  // ================= UNIT III =================
  'First-Order Logic / Predicate Logic — convert sentences to FOL, quantifiers': {
    verifiedLabel: 'High-Priority Logic (Unit III)',
    summary:
      'First-Order Logic (FOL) represents objects, properties (predicates), functions, and quantified relationships using Universal (∀) and Existential (∃) quantifiers—far richer than Propositional Logic.',
    sections: [
      {
        heading: '1. Building Blocks & Quantifiers',
        points: [
          'Constants (John, India), Variables (x, y), Predicates (Likes(x, y), Mortal(x)), Functions (FatherOf(x)).',
          'Universal Quantifier ∀x P(x): "For every x, P(x) holds" (usually paired with →).',
          'Existential Quantifier ∃x P(x): "There exists at least one x such that P(x)" (usually paired with ∧).',
        ],
      },
      {
        heading: '2. Classic Exam Translations to FOL',
        table: {
          headers: ['English Sentence', 'First-Order Logic (FOL)'],
          rows: [
            ['All humans are mortal.', '∀x (Human(x) → Mortal(x))'],
            ['Some students like AI.', '∃x (Student(x) ∧ Likes(x, AI))'],
            ['Everyone loves someone.', '∀x ∃y Loves(x, y)'],
            ['No dog can fly.', '∀x (Dog(x) → ¬CanFly(x))'],
          ],
        },
      },
    ],
    examTip: 'Remember: ∀ almost always uses → (implies), whereas ∃ almost always uses ∧ (and).',
  },

  'Propositional Logic vs Predicate Logic — operators, truth table, drawback of propositional logic': {
    summary:
      'Propositional Logic deals with whole indivisible true/false statements connected by logical operators, whereas Predicate Logic (FOL) peeks inside statements using objects, predicates, and quantifiers.',
    sections: [
      {
        heading: '1. Operators & Comparison',
        table: {
          headers: ['Feature', 'Propositional Logic', 'Predicate Logic (FOL)'],
          rows: [
            ['Basic Unit', 'Atomic Boolean proposition (P, Q)', 'Objects + Predicates P(x) + Functions'],
            ['Quantifiers', 'None', 'Universal (∀) and Existential (∃)'],
            ['Operators', '¬ (NOT), ∧ (AND), ∨ (OR), →, ↔', 'Same operators + ∀, ∃, equality'],
            ['Main Drawback', 'Cannot generalize ("All students pass")', 'Expressive generalization over domains'],
          ],
        },
      },
    ],
    examTip: 'Give the truth table for ∧, ∨, →, ↔ and state lack of quantifiers/relations as the main drawback.',
  },

  'Knowledge Representation — techniques and issues': {
    summary:
      'Knowledge Representation (KR) structures domain facts and relationships so an AI system can reason efficiently and infer new facts reliably.',
    sections: [
      {
        heading: '1. Four Major KR Techniques',
        points: [
          'Logical Representation (Propositional & First-Order Logic): Precise formal syntax & sound inference.',
          'Semantic Networks: Graph nodes (concepts) joined by labeled edges like IS-A and HAS-A.',
          'Frames: Object-oriented record slots & default values (like classes with inheritance).',
          'Production Rules: Modular IF condition THEN action statements used in Expert Systems.',
        ],
      },
      {
        heading: '2. Key KR Issues',
        points: [
          'Important Attributes · Relationships among attributes · Granularity of representation · Representing Defaults/Incomplete sets · Inferential Adequacy & Efficiency.',
        ],
      },
    ],
    examTip: 'Explain all 4 KR techniques (Logic, Semantic Nets, Frames, Production Rules) + 4 KR issues.',
  },

  "Bayesian Network / Bayes' Theorem — belief network, inference, solve a problem": {
    verifiedLabel: 'High-Priority Probability (Unit III)',
    summary:
      "A Bayesian Network is a Directed Acyclic Graph (DAG) representing conditional dependencies among random variables via Conditional Probability Tables (CPTs), powered by Bayes' Theorem.",
    sections: [
      {
        heading: "1. Bayes' Theorem & Belief Network",
        formulaIds: ['ai-bayes-rule'],
        diagramId: 'ai-bayesian-network',
        points: [
          'Nodes = random variables; Directed Edges = direct causal influence.',
          'Each node stores a CPT P(Node | Parents(Node)). Joint probability = Π P(Xᵢ | Parents(Xᵢ)).',
          'Used for Diagnostic (Effect → Cause), Causal (Cause → Effect), and Explaining-Away inference.',
        ],
      },
    ],
    examTip: "Write Bayes' formula clearly and draw the Burglary–Earthquake–Alarm–JohnCalls/MaryCalls DAG.",
  },

  'Resolution and Inference Rules — Modus Ponens, Modus Tollens, resolution refutation': {
    summary:
      'Inference rules derive valid new sentences from a Knowledge Base. Resolution is a single complete proof-by-contradiction rule that works on clauses in Conjunctive Normal Form (CNF).',
    sections: [
      {
        heading: '1. Core Inference Rules',
        table: {
          headers: ['Rule', 'Premises', 'Conclusion'],
          rows: [
            ['Modus Ponens', 'P → Q  and  P', 'Q'],
            ['Modus Tollens', 'P → Q  and  ¬Q', '¬P'],
            ['Hypothetical Syllogism', 'P → Q  and  Q → R', 'P → R'],
            ['Resolution', '(A ∨ B)  and  (¬B ∨ C)', '(A ∨ C)'],
          ],
        },
      },
      {
        heading: '2. Resolution Refutation Steps',
        points: [
          'Convert KB sentences into CNF clauses; negate the goal (¬Goal) and add to KB.',
          'Repeatedly resolve pairs with complementary literals until empty clause ∅ (contradiction) proves the goal.',
        ],
      },
    ],
    examTip: 'Always state CNF conversion + negating the goal to derive the empty clause ∅.',
  },

  'Uncertainty in knowledge representation — define and explain its causes': {
    summary:
      'Uncertainty arises whenever an agent lacks complete, deterministic, or noise-free knowledge about the state of the world or the exact outcome of its actions.',
    sections: [
      {
        heading: '1. Three Classic Causes of Uncertainty',
        points: [
          'Laziness: Too much work to list every single exception or precondition in rules.',
          'Theoretical Ignorance: Complete domain science may not be known (e.g., medical edge cases).',
          'Practical Ignorance: Even if rules are known, exact sensor tests may not have been run on this patient/case.',
        ],
      },
    ],
    examTip: 'Quote Russell & Norvig’s exact 3 causes: Laziness, Theoretical Ignorance, Practical Ignorance.',
  },

  'Knowledge-based agent / architecture of Knowledge-Based Systems': {
    summary:
      'A Knowledge-Based Agent separates domain facts stored in a Knowledge Base (KB) from domain-independent reasoning inside an Inference Engine, supporting TELL and ASK operations.',
    sections: [
      {
        heading: '1. TELL / ASK Cycle',
        points: [
          'TELL: Feeds current sensor percepts and action choices into the Knowledge Base.',
          'ASK: Queries the Inference Engine to deduce the best rational action from KB + background rules.',
        ],
      },
    ],
    examTip: 'Mention Knowledge Base + Inference Engine + TELL/ASK loop.',
  },

  'Frames and Semantic Networks — representation with an example': {
    summary:
      'Semantic Networks represent facts as concept nodes linked by labeled arcs (IS-A, HAS-A), while Frames package an entity’s attributes into structured slots, facets, and default values.',
    sections: [
      {
        heading: '1. Example Comparison',
        points: [
          'Semantic Network: [Sparrow] —IS-A→ [Bird] —HAS→ [Wings]; supports property inheritance.',
          'Frame (Car): Slots = {Type: Sedan, Wheels: 4 (default), Fuel: Petrol/EV, Color: Silver}; supports procedural attachment (if-needed demons).',
        ],
      },
    ],
    examTip: 'Sketch a small IS-A / HAS-A semantic network and one slot-value Frame.',
  },

  'Naive Bayes algorithm — define and apply (fruit classification problem)': {
    summary:
      'Naive Bayes is a probabilistic supervised classifier applying Bayes’ Theorem under the simplifying ("naive") assumption that all input features are conditionally independent given the class.',
    sections: [
      {
        heading: '1. Classification Formula & Fruit Example',
        formulaIds: ['ai-bayes-rule'],
        points: [
          'Predicts class C maximizing P(C) · Π P(featureᵢ | C) (using Laplace +1 smoothing to avoid zero probabilities).',
          'Fruit Problem (Yellow, Sweet, Long): Compute P(Banana | features) ∝ P(Banana)·P(Yellow|Banana)·P(Sweet|Banana)·P(Long|Banana) vs Orange/Apple and pick highest posterior.',
        ],
      },
    ],
    examTip: 'State the conditional independence assumption and mention Laplace smoothing.',
  },

  'Axiomatic System in AI': {
    summary:
      'An Axiomatic System starts with a minimal set of accepted self-evident statements (axioms) and applies formal inference rules to prove theorems logically.',
    sections: [
      {
        heading: '1. Key Properties',
        points: [
          'Soundness: Every derived theorem is genuinely true.',
          'Consistency: No contradiction (both P and ¬P) can be derived.',
          'Completeness: Every true statement in the system can be proved.',
        ],
      },
    ],
    examTip: 'Include Soundness, Consistency, and Completeness cleanly.',
  },

  'Atomic sentence and complex sentence — what do they mean?': {
    summary:
      'In First-Order Logic, an atomic sentence asserts a single basic relationship or equality (e.g., Brother(Ram, Laxman)), while a complex sentence combines atomic sentences using logical connectives or quantifiers.',
    sections: [
      {
        heading: '1. Quick Examples',
        points: [
          'Atomic: Predicate(Term₁, …, Termₙ) or Term₁ = Term₂ (no connectives).',
          'Complex: Built using ¬, ∧, ∨, →, ↔, ∀, ∃ — e.g., ∀x (Student(x) → Studies(x)).',
        ],
      },
    ],
    examTip: 'Give 1 clear FOL example of each for full 2M.',
  },

  'Ontology — define and explain its role in AI': {
    summary:
      'An Ontology is a formal, explicit specification of shared concepts, classes, properties, and relationships in a domain, enabling interoperability across AI agents and the Semantic Web.',
    sections: [
      {
        heading: '1. Role in AI',
        points: [
          'Standardizes vocabulary across distributed agents (e.g., SNOMED medical ontology).',
          'Defines class hierarchies (subclass-of), disjoint constraints, and relations for automated reasoning (OWL/RDF).',
        ],
      },
    ],
    examTip: 'Cite "formal specification of a shared conceptualization" + OWL/RDF.',
  },

  "Wumpus World problem — agent's five sensors": {
    summary:
      'Wumpus World is a 4×4 grid cave benchmark for knowledge-based reasoning where a blind agent navigates pits, gold, and the Wumpus using five local percept sensors.',
    sections: [
      {
        heading: '1. Five Percept Sensors (Stench, Breeze, Glitter, Bump, Scream)',
        points: [
          'Stench: Perceived in squares adjacent to the Wumpus.',
          'Breeze: Perceived in squares adjacent to a Pit.',
          'Glitter: Perceived in the square containing Gold.',
          'Bump: Triggered when walking into a wall.',
          'Scream: Heard across the cave if the arrow kills the Wumpus.',
        ],
      },
    ],
    examTip: 'Remember the 5-tuple percept order: [Stench, Breeze, Glitter, Bump, Scream].',
  },

  // ================= UNIT IV =================
  'Expert Systems — architecture, phases of building, applications, characteristics': {
    verifiedLabel: 'High-Priority Unit IV Anchor',
    summary:
      'An Expert System emulates the decision-making ability of a human specialist by applying an Inference Engine to a domain Knowledge Base built from expert rules.',
    sections: [
      {
        heading: '1. Core Architecture Components',
        points: [
          'Knowledge Base: Facts + IF-THEN heuristic rules gathered from human domain experts.',
          'Inference Engine: Applies Forward Chaining (data-driven) or Backward Chaining (goal-driven).',
          'User Interface & Explanation Facility: Explains WHY a question is asked and HOW a conclusion was reached.',
          'Knowledge Acquisition Module: Helps knowledge engineers update and validate rules.',
        ],
      },
      {
        heading: '2. Classic Examples & Phases',
        points: [
          'Examples: MYCIN (bacterial blood diagnosis), DENDRAL (mass spectrometry), XCON (computer configuration).',
          'Building Phases: Identification → Conceptualization → Formalization → Implementation → Testing/Maintenance.',
        ],
      },
    ],
    examTip: 'Draw the 4-box architecture and name MYCIN + DENDRAL plus Forward vs Backward chaining.',
  },

  'Natural Language Processing — language models, text classification, information extraction, speech recognition': {
    verifiedLabel: 'High-Priority Unit IV Anchor',
    summary:
      'Natural Language Processing (NLP) enables computers to parse, interpret, classify, extract facts from, and generate human text and spoken language.',
    sections: [
      {
        heading: '1. NLP Pipeline Stages & Core Tasks',
        table: {
          headers: ['NLP Stage / Task', 'What It Does', 'Example'],
          rows: [
            ['Lexical & Morphological', 'Tokenization, stemming, lemmatization', '"running" → "run"'],
            ['Syntactic Analysis (Parsing)', 'Checks grammar structure (POS tags, parse tree)', 'NP + VP sentence parse'],
            ['Semantic & Pragmatic Analysis', 'Extracts literal and context-dependent meaning', '"Bank" = river vs finance'],
            ['Language Models (N-gram / LLM)', 'Predicts P(wₙ | context)', 'Autocomplete, GPT'],
            ['Text Classification & IE', 'Spam/sentiment labels; Named Entity Extraction (NER)', 'Extracting Org, Date, ₹'],
          ],
        },
      },
    ],
    examTip: 'Cover the 5 NLP phases plus Text Classification and Named Entity Information Extraction.',
  },

  'Knowledge Acquisition in expert systems — explain the process': {
    summary:
      'Knowledge Acquisition is the bottleneck process of extracting, structuring, and validating domain expertise from human experts, textbooks, and logs into computer-usable rules.',
    sections: [
      {
        heading: '1. Techniques & Challenges',
        points: [
          'Manual Methods: Structured interviews, protocol analysis (thinking aloud), observation by a Knowledge Engineer.',
          'Automated / Semi-Automated: Rule induction from historical cases and Machine Learning.',
        ],
      },
    ],
    examTip: 'Highlight the Knowledge Engineer acting as bridge between Domain Expert and Knowledge Base.',
  },

  'AI Planning — what is planning, its components, steps and applications': {
    summary:
      'AI Planning finds an ordered sequence of actions that transforms an initial world state into a desired goal state before execution begins.',
    sections: [
      {
        heading: '1. Components & Steps',
        points: [
          'Representation: Initial state, Goal condition, and Action schemas (Preconditions + Effects).',
          'Forward Planning (Progression) searches from Initial → Goal; Backward Planning (Regression) works back from Goal → Initial.',
          'Applications: Robotics task execution, spacecraft scheduling, automated logistics.',
        ],
      },
    ],
    examTip: 'Explain Preconditions & Add/Delete Effects plus Progression vs Regression planning.',
  },

  'Multi-Agent Systems — negotiation vs bargaining, argumentation among agents': {
    summary:
      'A Multi-Agent System (MAS) coordinates multiple autonomous agents interacting in a shared environment through cooperation, negotiation, bargaining, or formal argumentation.',
    sections: [
      {
        heading: '1. Negotiation vs Bargaining vs Argumentation',
        points: [
          'Negotiation: Broad protocol where agents exchange proposals to reach mutually acceptable agreements (e.g., Contract Net Protocol).',
          'Bargaining: Splitting a disputed surplus/price iteratively between buyer and seller.',
          'Argumentation: Agents justify or challenge claims with logical reasons/evidence to resolve conflicts rationally.',
        ],
      },
    ],
    examTip: 'Contrast Price Bargaining vs Evidence-Based Argumentation clearly.',
  },

  'Chatbots — rule-based vs AI-based; applications; architecture of a Conversational Agent': {
    summary:
      'Conversational Agents interact with humans in natural language, progressing from fixed decision-tree rule bots to NLP/LLM intent-and-dialogue engines.',
    sections: [
      {
        heading: '1. Rule-Based vs AI-Based Chatbots',
        table: {
          headers: ['Feature', 'Rule-Based Chatbot', 'AI / NLP Conversational Agent'],
          rows: [
            ['Brain', 'Fixed IF-THEN scripts & keyword match', 'NLU (Intent + Entities) + Dialogue State + LLM'],
            ['Flexibility', 'Fails on rephrased/unseen queries', 'Understands context, synonyms, multi-turn memory'],
            ['Example', 'Bank menu IVR bot', 'Customer support AI assistant'],
          ],
        },
      },
    ],
    examTip: 'Sketch NLU → Dialogue Manager → Knowledge/API → NLG response architecture.',
  },

  'STRIPS and PDDL planning languages; Forward and Backward State Space Planning': {
    summary:
      'STRIPS and PDDL are standard declarative planning representations specifying objects, initial predicates, goal predicates, and action preconditions/effects.',
    sections: [
      {
        heading: '1. STRIPS vs PDDL & Search Direction',
        points: [
          'STRIPS Action: Preconditions + Add-list + Delete-list (e.g., Move(x, y)).',
          'PDDL (Planning Domain Definition Language): Separates Domain file (predicates & actions) from Problem file (objects, init, goal); adds types and numeric fluents.',
          'Forward vs Backward: Backward (goal regression) avoids irrelevant actions when branching factor is huge.',
        ],
      },
    ],
    examTip: 'Write a 3-line STRIPS Move/Pickup schema showing Preconditions, Add, and Delete lists.',
  },

  'Syntax Analysis vs Semantic Analysis': {
    summary:
      'Syntax analysis checks whether a sentence obeys grammatical structure rules, while semantic analysis checks whether that sentence actually makes logical, contextual meaning.',
    sections: [
      {
        heading: '1. Key Difference',
        points: [
          'Syntax (Parsing): Produces parse trees using CFG rules. "Colorless green ideas sleep furiously" is syntactically valid.',
          'Semantics: Maps words/relations to meaning/logic representations and resolves ambiguity.',
        ],
      },
    ],
    examTip: 'Use Chomsky’s famous "Colorless green ideas sleep furiously" example to contrast valid syntax vs odd semantics.',
  },

  // ================= UNIT V =================
  'Machine Learning — types; Supervised vs Unsupervised Learning': {
    verifiedLabel: 'Top Unit V Anchor (Unit V)',
    summary:
      'Machine Learning enables computers to learn predictive patterns from experience/data without explicit rule programming, divided into Supervised, Unsupervised, and Reinforcement Learning.',
    sections: [
      {
        heading: '1. Supervised vs Unsupervised Learning',
        table: {
          headers: ['Dimension', 'Supervised Learning', 'Unsupervised Learning'],
          rows: [
            ['Training Labels', 'Input X paired with known output label Y', 'Unlabeled input data X only'],
            ['Goal', 'Predict labels or numeric values accurately', 'Discover hidden clusters or structure'],
            ['Tasks', 'Classification & Regression', 'Clustering & Dimensionality Reduction'],
            ['Algorithms', 'Decision Tree, SVM, Linear/Logistic Reg., Naive Bayes', 'K-Means, Hierarchical Clustering, PCA'],
          ],
        },
      },
    ],
    examTip: 'Add Reinforcement Learning as the 3rd paradigm (reward/penalty feedback) right below the comparison table.',
  },

  'Reinforcement Learning — explain with examples; passive reinforcement learning': {
    summary:
      'Reinforcement Learning (RL) trains an agent through trial-and-error interaction with an environment to maximize cumulative long-term numerical rewards.',
    sections: [
      {
        heading: '1. Core Loop & Passive RL',
        points: [
          'Tuple (S, A, R, γ): Agent observes State s, picks Action a, receives Reward r and next state s′.',
          'Passive RL: Agent follows a FIXED policy π and learns how good states are (Utility U^π(s)) via Direct Utility Estimation, Adaptive Dynamic Programming (ADP), or Temporal Difference (TD) learning.',
          'Active RL (e.g., Q-Learning): Agent balances Exploration vs Exploitation to discover the optimal policy π*.',
        ],
      },
    ],
    examTip: 'Distinguish Passive RL (fixed policy evaluation) vs Active RL (discovering optimal policy).',
  },

  'Speech Recognition — explain with models': {
    summary:
      'Automatic Speech Recognition (ASR) converts raw acoustic audio waveforms into written word sequences using acoustic, pronunciation, and language models.',
    sections: [
      {
        heading: '1. Classic Pipeline & Models',
        points: [
          'Feature Extraction: Converts waveform frames into MFCC (Mel-Frequency Cepstral Coefficients).',
          'Acoustic Model (HMM / GMM / Deep RNN / Conformer): Maps audio frames to phonemes.',
          'Pronunciation Dictionary + Language Model: Chooses the highest-probability valid word sequence P(Words | Audio) ∝ P(Audio | Words)·P(Words).',
        ],
      },
    ],
    examTip: 'Mention MFCC features + Acoustic Model (HMM/DNN) + Language Model.',
  },

  'Semantic Web and Resource Description Framework (RDF)': {
    summary:
      'The Semantic Web extends standard human-readable web pages into machine-understandable linked data using RDF triples, RDFS schemas, and OWL ontologies.',
    sections: [
      {
        heading: '1. RDF Triple Structure',
        points: [
          'Every fact in RDF is stored as a 3-part graph statement: (Subject, Predicate, Object).',
          'Example: (Lords_IET, locatedIn, Hyderabad) — identified cleanly via URIs so machines can query with SPARQL.',
        ],
      },
    ],
    examTip: 'Always highlight the RDF (Subject — Predicate — Object) triple with one URI example.',
  },

  'Perceptron — learning rule with a relevant example': {
    summary:
      'A Perceptron is the foundational single-layer binary linear classifier introduced by Frank Rosenblatt that computes a weighted sum of inputs and updates weights proportional to prediction error.',
    sections: [
      {
        heading: '1. Update Equation & AND Gate Example',
        formulaIds: ['ai-perceptron-update'],
        points: [
          'Output: y = 1 if (w₁x₁ + w₂x₂ + b ≥ 0) else 0.',
          'If predicted y matches target t, error (t − y) = 0 (weights unchanged); otherwise adjust wᵢ ← wᵢ + η(t − y)xᵢ.',
          'Works cleanly for linearly separable logic gates (AND, OR), but cannot solve non-linear XOR with one layer.',
        ],
      },
    ],
    examTip: 'Write the update formula and explicitly note it solves AND/OR but fails single-layer XOR.',
  },

  'Generative AI — characteristics and applications in different fields': {
    summary:
      'Generative AI creates original text, code, images, audio, and synthetic data by modeling underlying probability distributions over massive pretraining corpora.',
    sections: [
      {
        heading: '1. Key Characteristics & Applications',
        points: [
          'Characteristics: Multi-modal generation, few-shot adaptability, Transformer/Diffusion architectures.',
          'Applications: Software code assistants, drug molecule design, personalized tutoring, media synthesis.',
        ],
      },
    ],
    examTip: 'Contrast Discriminative AI (classifies existing data) vs Generative AI (creates new artifacts).',
  },

  'Large Language Models — what are they, explain working with a diagram': {
    summary:
      'Large Language Models (LLMs) are billion-parameter Transformer neural networks trained via self-supervised next-token prediction to understand and generate fluent text across diverse tasks.',
    sections: [
      {
        heading: '1. How LLMs Work',
        diagramId: 'ai-rag-architecture',
        points: [
          '1. Tokenization & Embeddings: Converts text pieces into high-dimensional vectors.',
          '2. Self-Attention Layers: Weighs relationships between every token and all prior tokens simultaneously.',
          '3. Pretraining + Fine-Tuning (SFT & RLHF): Aligns predictions to follow human instructions safely.',
        ],
      },
    ],
    examTip: 'Mention Tokenization → Transformer Self-Attention → Next-Token Prediction → RLHF alignment.',
  },

  'LLM vs RAG-based systems; Retrieval-Augmented Generation (RAG) with architecture': {
    summary:
      'Retrieval-Augmented Generation (RAG) pairs a parametric LLM with an external vector search retriever so answers are grounded in up-to-date verified documents rather than static memory alone.',
    sections: [
      {
        heading: '1. Architecture & Comparison',
        diagramId: 'ai-rag-architecture',
        table: {
          headers: ['Feature', 'Standalone LLM', 'RAG-Based System'],
          rows: [
            ['Knowledge Cutoff', 'Frozen at training cutoff date', 'Always live via external Vector DB'],
            ['Hallucination Risk', 'Higher on niche/private facts', 'Low — cites retrieved source chunks'],
            ['Cost to Update', 'Requires expensive retraining', 'Simply index new PDFs/records'],
          ],
        },
      },
    ],
    examTip: 'Draw Query → Embedding Retriever → Vector DB → Context + Prompt → LLM.',
  },

  'Prompt Engineering and different prompting techniques': {
    summary:
      'Prompt Engineering crafts structured instructions, context, and exemplars to steer an LLM toward accurate, reliable outputs without changing model weights.',
    sections: [
      {
        heading: '1. Core Prompting Techniques',
        points: [
          'Zero-Shot Prompting: Direct instruction without examples.',
          'Few-Shot Prompting: Supplying 2–5 input/output examples inside the prompt.',
          'Chain-of-Thought (CoT): Asking the model to reason step-by-step before giving final answer.',
          'Role / System Prompting & ReAct: Assigning persona constraints and tool-thought cycles.',
        ],
      },
    ],
    examTip: 'Always list Zero-Shot, Few-Shot, Chain-of-Thought (CoT), and Role Prompting.',
  },

  'Explainable AI (XAI) and its importance': {
    summary:
      'Explainable AI (XAI) provides human-understandable reasons behind machine learning predictions, building trust, regulatory compliance, and bug detection in high-stakes domains.',
    sections: [
      {
        heading: '1. Importance & Techniques',
        points: [
          'Why XAI Matters: Essential in healthcare diagnosis, credit loan rejections, and autonomous braking accountability.',
          'Methods: Feature importance tools like SHAP and LIME, saliency heatmaps for images, and intrinsically interpretable decision trees.',
        ],
      },
    ],
    examTip: 'Name SHAP and LIME alongside Healthcare & Banking accountability examples.',
  },

  'Responsible AI — principles; ethical issues and fairness; privacy and security in AI': {
    summary:
      'Responsible AI ensures artificial intelligence systems are developed and deployed safely, fairly, transparently, and accountably while protecting human privacy.',
    sections: [
      {
        heading: '1. Core Responsible AI Principles',
        points: [
          'Fairness & Bias Mitigation: Preventing discrimination from skewed historical training data.',
          'Transparency & Explainability: Disclosing AI usage and making decisions auditable.',
          'Privacy & Security: Guarding PII against model inversion, prompt injection, and data poisoning.',
          'Human Accountability: Keeping human-in-the-loop oversight for critical decisions.',
        ],
      },
    ],
    examTip: 'Use the 4-pillar hook: Fairness, Transparency, Privacy/Security, Accountability.',
  },

  'Future trends in Artificial Intelligence': {
    summary:
      'Near-term AI evolution centers on multimodal foundation models, autonomous tool-using agents, domain-specialized small edge models, and strict safety governance.',
    sections: [
      {
        heading: '1. Key Emerging Trends',
        points: [
          'Agentic Workflows: Multi-step planning + tool execution rather than single-turn chat.',
          'Multimodal & Edge AI: Unified text/vision/audio running efficiently on smartphones.',
          'AI Governance & Green AI: Energy-efficient inference and global safety regulations.',
        ],
      },
    ],
    examTip: 'Highlight Agentic AI, Multimodal models, Edge AI, and AI Safety Regulation.',
  },

  'Autonomous Systems — define and explain their components': {
    summary:
      'An Autonomous System perceives dynamic environments, reasons over goals under uncertainty, and executes physical or digital actions continuously with minimal human supervision.',
    sections: [
      {
        heading: '1. Core Components',
        points: [
          'Perception Stack (Sensors + State Estimation) · Localization & Mapping · Path & Decision Planner · Low-Level Control & Actuators · Safety Monitor.',
        ],
      },
    ],
    examTip: 'List the Sense → Perceive → Plan → Act → Monitor pipeline cleanly.',
  },
};
