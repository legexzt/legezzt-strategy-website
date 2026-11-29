import type { AnswerSpec } from '../../types/befa';

export const OS_ANSWERS: Record<string, AnswerSpec> = {
  // ======================= UNIT I =======================
  'Operating system — definition, functions, objectives, services': {
    summary:
      'An Operating System (OS) is system software acting as an intermediary between computer hardware and user programs, maximizing hardware efficiency, convenience, and safe resource allocation across CPU, memory, I/O, and files.',
    sections: [
      {
        heading: '1. Objectives, Core Functions & Services',
        points: [
          'Primary Objectives: Convenience (friendly user/syscall interface), Efficiency (keep CPU/disk busy via multiprogramming), and Ability to Evolve cleanly.',
          'Major Functions: Process Management, Main Memory Management, File-System Management, Secondary-Storage & I/O Device Management, Protection & Security.',
          'User & System Services: UI (CLI/GUI), Program Execution, I/O Operations, File-System Manipulation, Inter-Process Communication, Error Detection, Resource Allocation, Accounting & Protection.',
        ],
      },
    ],
    examTip:
      'Draw the 4-layer stack (Users → Application Programs → Operating System Kernel → Hardware) first before listing functions & services!',
  },

  'Storage structure / storage hierarchy': {
    summary:
      'Computer storage is organized in a top-to-bottom pyramid trading off speed, cost-per-bit, and volatility — from tiny nanosecond CPU registers down to massive non-volatile SSD/HDD/magnetic tape.',
    sections: [
      {
        heading: '1. Hierarchy Comparison (Fastest/Expensive → Slowest/Cheapest)',
        table: {
          headers: ['Tier', 'Volatility', 'Access Time', 'Role'],
          rows: [
            ['CPU Registers & L1/L2/L3 Cache', 'Volatile', '0.5–10 ns', 'Holds active operands & hot instructions'],
            ['Main Memory (RAM)', 'Volatile', '50–100 ns', 'Holds executing processes & OS kernel'],
            ['Solid-State Disk (SSD / NVMe)', 'Non-volatile', '20–100 µs', 'Fast secondary storage & paging swap'],
            ['Magnetic HDD / Optical / Tape', 'Non-volatile', '5–10 ms / sec', 'Bulk files, backups & archival tertiary storage'],
          ],
        },
      },
    ],
    examTip:
      'Draw the clean triangle pyramid labeling Speed & Cost increasing UPWARD and Capacity increasing DOWNWARD!',
  },

  'Operating system structure (layered, monolithic, microkernel, hybrid)': {
    summary:
      'OS architectures define kernel organization: Monolithic kernels run everything in kernel space for raw speed; Layered divides strictly by level; Microkernels keep minimal IPC/scheduling in kernel space for safety; Hybrid combines both (Linux/Windows/macOS).',
    sections: [
      {
        heading: '1. Architecture Structures Compared',
        table: {
          headers: ['Structure', 'Design Idea', 'Pros & Cons', 'Example'],
          rows: [
            ['Monolithic / Simple', 'All OS services in single kernel address space', 'Fastest syscalls; hard to isolate driver crashes', 'Traditional UNIX / MS-DOS'],
            ['Layered', 'Layer N only calls Layer N−1 below it', 'Clean debugging; high overhead per layer crossing', 'THE OS'],
            ['Microkernel', 'Only IPC, basic scheduling & VM in kernel; drivers in user space', 'Modular & crash-resilient; extra user-kernel message passing cost', 'Mach, QNX, Minix'],
            ['Modular / Hybrid', 'Core kernel + dynamically loadable kernel modules (LKMs)', 'Speed of monolithic + flexibility of modules', 'Linux, Windows NT, XNU (macOS)'],
          ],
        },
      },
    ],
    examTip:
      'Contrast Monolithic vs Microkernel message-passing diagrams clearly whenever asked to differentiate OS structures.',
  },

  'System calls': {
    summary:
      'System calls provide the controlled programming interface (via software interrupt/trap instructions) allowing user-mode applications to request privileged OS kernel services across 5 categories.',
    sections: [
      {
        heading: '1. Five Categories of System Calls & Mode Switch',
        points: [
          '1. Process Control: `fork()`, `exec()`, `exit()`, `wait()`, abort, load.',
          '2. File Management: `open()`, `read()`, `write()`, `close()`, create/delete.',
          '3. Device Management: `ioctl()`, `read()`, `write()`, request/release device.',
          '4. Information Maintenance: `getpid()`, `time()`, get/set attributes.',
          '5. Communications & Protection: `pipe()`, `shmget()`, `socket()`, `chmod()`, `umask()`.',
        ],
        highlightBox:
          'Execution Path: User Program calls API (e.g. `read()` in glibc) → invokes trap instruction (CPU switches User Mode=1 to Kernel Mode=0) → Kernel validates arguments & runs syscall table handler → returns result & restores User Mode.',
      },
    ],
    examTip:
      'Show the User Mode (`mode bit = 1`) → Trap → Kernel Mode (`mode bit = 0`) → Return transition — guaranteed high marks!',
  },

  'Preemptive vs non-preemptive; multiprogramming vs multitasking': {
    summary:
      'Non-preemptive scheduling lets a running process hold the CPU until it finishes or blocks for I/O, while Preemptive scheduling can interrupt a running process mid-burst; Multiprogramming maximizes CPU utilization in batch jobs, while Multitasking rapidly time-slices among interactive tasks.',
    sections: [
      {
        heading: '1. Dual Comparison Table',
        table: {
          headers: ['Concept Pair', 'Key Mechanism', 'Examples'],
          rows: [
            ['Preemptive vs Non-Preemptive', 'Can OS yank CPU on timer/higher priority arrival? Yes vs No', 'RR, SRTF vs FCFS, Non-preemptive SJF'],
            ['Multiprogramming vs Multitasking', 'Keep multiple jobs in RAM (switch on I/O) vs Fixed quick time quantum slices for fast user response', 'Batch mainframe vs Linux Desktop'],
          ],
        },
      },
    ],
    examTip:
      'Specify that Context Switch + Race Conditions on shared kernel data are key tradeoffs introduced by Preemptive scheduling.',
  },

  'Types of operating systems': {
    summary:
      'OS types evolve from Batch (offline job queues) → Multiprogrammed → Time-Sharing (interactive terminals) → Distributed (networked nodes) → Clustered (HA shared-storage failover) → Real-Time (strict Hard/Soft deadlines).',
    sections: [
      {
        heading: '1. Major OS Categories',
        points: [
          'Batch OS: Groups similar jobs without interactive user I/O.',
          'Time-Sharing (Multitasking): Rapid CPU time-sharing gives every user fast interactive response.',
          'Real-Time OS (RTOS): Guarantees deterministic deadlines — Hard RTOS (airbag/pacemaker: zero deadline miss) vs Soft RTOS (video streaming).',
          'Distributed & Clustered Systems: Cooperating autonomous machines sharing compute or failover SAN storage.',
        ],
      },
    ],
    examTip:
      'Highlight Hard RTOS vs Soft RTOS deadlines clearly — frequent 2M/6M discriminator!',
  },

  'Unit I Kernel Basics — Interrupts, Dual-Mode, Booting & Evolution': {
    summary:
      'Modern OS hardware protection relies on Dual-Mode execution (User bit=1 vs Kernel bit=0) triggered by hardware/software interrupts and timers, initialized at power-on by the BIOS/UEFI bootstrap loader.',
    sections: [
      {
        heading: '1. Core Mechanisms',
        points: [
          'Dual-Mode & Timer Protection: Privileged instructions (`HALT`, I/O port writes, MMU changes) only run when `mode bit = 0`; hardware Timer prevents infinite user loops via periodic interrupt.',
          'Interrupt Handling: Device asserts IRQ → CPU saves PC & registers → vectors to Interrupt Service Routine (ISR) → executes → restores state.',
          'Booting Process: Power-On Reset → ROM BIOS/UEFI POST hardware check → loads Stage-1 MBR/EFI bootloader (GRUB) → loads OS kernel + initramfs into RAM → launches PID 1 (`systemd/init`).',
        ],
      },
    ],
    examTip:
      'Mention User-to-Kernel trap vs Hardware IRQ vector table cleanly.',
  },

  // ======================= UNIT II =======================
  'CPU scheduling — numericals (Gantt chart, avg waiting / turnaround time)': {
    summary:
      'CPU scheduling numericals evaluate FCFS (arrival order), SJF/SRTF (shortest CPU burst), Priority, and Round Robin (circular FIFO queue with fixed quantum q) using Gantt charts to compute exact Completion, Turnaround (CT − AT), and Waiting Time (TAT − BT).',
    sections: [
      {
        heading: '1. Formulas & Sample Round Robin (q = 3) Walkthrough',
        formulaIds: ['os-cpu-metrics'],
        diagramId: 'os-gantt-scheduling',
        points: [
          'Model Paper SET-2 Q3b Data: P1 (AT=2, BT=8), P2 (AT=0, BT=6), P3 (AT=2, BT=1), P4 (AT=5, BT=9), P5 (AT=3, BT=3).',
          'FCFS Order: P2(0→6) → P1(6→14) → P3(14→15) → P5(15→18) → P4(18→27). Check TAT = CT − AT and WT = TAT − BT for every process.',
          'Non-Preemptive SJF: At t=0 only P2 arrived (runs 0→6); at t=6 P1(8), P3(1), P4(9), P5(3) are ready → picks P3(6→7), then P5(7→10), P1(10→18), P4(18→27). Achieves lowest average waiting time!',
          'Round Robin (q=3): Track Ready Queue arrivals carefully at every quantum boundary (`t=0: P2`, at `t=3` P1 & P3 arrived before P2 re-enqueues!) until all remaining bursts hit 0.',
        ],
      },
    ],
    examTip:
      'On Round Robin arrival numericals, ALWAYS enqueue newly arrived processes BEFORE re-appending the just-preempted process at the end of its quantum!',
  },

  'CPU scheduling — criteria and comparison of algorithms': {
    summary:
      'CPU schedulers balance CPU Utilization & Throughput (maximize) against Turnaround Time, Waiting Time, and Response Time (minimize) across FCFS, SJF, Priority, Round Robin, and Multilevel Feedback Queues.',
    sections: [
      {
        heading: '1. Scheduling Criteria & Algorithm Tradeoffs',
        formulaIds: ['os-cpu-metrics'],
        table: {
          headers: ['Algorithm', 'Preemptive?', 'Starvation?', 'Key Advantage / Flaw'],
          rows: [
            ['FCFS', 'No', 'No', 'Simple FIFO; suffers Convoy Effect behind long CPU bursts'],
            ['SJF / SRTF', 'SJF No / SRTF Yes', 'Yes', 'Provably minimum avg WT; long jobs starve + burst prediction needed'],
            ['Priority Scheduling', 'Both', 'Yes (fix: Aging)', 'Urgent tasks first; Aging gradually boosts waiting priority'],
            ['Round Robin (q)', 'Yes (Timer)', 'No', 'Best interactive response time; small q hikes context-switch overhead'],
          ],
        },
      },
    ],
    examTip:
      'Mention the Convoy Effect (FCFS), Aging fix for Starvation (Priority/SJF), and Quantum selection rule (80% bursts < q for RR).',
  },

  'Process concept, states and state transition diagram': {
    summary:
      'A Process is a program in execution (active entity with Text, Data, Heap, Stack sections) transitioning dynamically across five states: New, Ready, Running, Waiting (Blocked), and Terminated.',
    sections: [
      {
        heading: '1. Five-State Diagram & Address Space',
        diagramId: 'os-process-states',
        points: [
          'Program vs Process: A Program is a passive executable binary file on disk; a Process is an active runtime instance loaded in RAM with PC, registers, heap, and stack.',
          '5 States: New (creating PCB) → Ready (waiting in ready queue for CPU) → Running (executing instructions) → Waiting (blocked for I/O or mutex) → Terminated (resources reclaimed).',
          'Long-Term vs Short-Term vs Medium-Term Schedulers: Admit jobs (degree of multiprogramming) vs dispatch CPU every ms vs swap processes to control thrashing.',
        ],
      },
    ],
    examTip:
      'Draw BOTH the memory layout box (Text / Data / Heap ↑ / Stack ↓) AND the 5-state transition diagram!',
  },

  'Process Control Block (PCB)': {
    summary:
      'The Process Control Block (PCB, or `task_struct` in Linux) is the per-process kernel data structure storing everything needed to pause, context-switch, and resume a process seamlessly.',
    sections: [
      {
        heading: '1. Fields Stored Inside PCB',
        points: [
          'Process State & PID: Current state (Ready/Running/Waiting) and unique integer Process ID.',
          'Program Counter & CPU Registers: Next instruction address + accumulator/stack pointers saved during context switch.',
          'CPU Scheduling Info: Priority level, scheduling queue pointers, consumed CPU time.',
          'Memory-Management Info: Page tables / segment tables, base and limit registers.',
          'I/O Status & Accounting: Open file descriptors, allocated devices, UID/CPU limits.',
        ],
      },
    ],
    examTip:
      'Sketch a clean vertical 6-compartment PCB block + context switch flow between `P0 → Save to PCB0 → Reload PCB1 → P1`.',
  },

  'Inter-Process Communication (IPC)': {
    summary:
      'Inter-Process Communication (IPC) lets cooperating processes exchange data via two fundamental models: Shared Memory (fast kernel-mapped RAM region synchronized by user code) and Message Passing (OS kernel `send/receive` syscalls).',
    sections: [
      {
        heading: '1. Shared Memory vs Message Passing',
        table: {
          headers: ['Aspect', 'Shared Memory', 'Message Passing'],
          rows: [
            ['Kernel Involvement', 'Only during initial `shmget/mmap` setup', 'System call on EVERY send & receive'],
            ['Speed', 'Fastest (direct RAM speed)', 'Slower (copies via kernel buffer)'],
            ['Synchronization', 'Explicitly managed by programmer (semaphores)', 'Handled automatically via blocking `send/recv`'],
            ['Best Use Case', 'Large high-throughput local data (Producer-Consumer)', 'Small messages & distributed network processes (pipes, sockets)'],
          ],
        },
      },
    ],
    examTip:
      'Draw the two side-by-side diagrams: (a) Process A ↔ Shared Memory Segment ↔ Process B, vs (b) Process A → Kernel Message Queue → Process B.',
  },

  'Thread vs process': {
    summary:
      'A Thread (lightweight process) is the smallest unit of CPU execution inside a Process; threads share the parent Code, Data, and open Files while keeping independent Program Counters, Registers, and Stacks.',
    sections: [
      {
        heading: '1. Thread vs Process Comparison',
        table: {
          headers: ['Feature', 'Process (Heavyweight)', 'Thread (Lightweight)'],
          rows: [
            ['Address Space', 'Isolated separate memory per process', 'Shares Code, Data, Heap & open files cleanly'],
            ['Private Resources', 'Entire PCB + address space', 'Own TID, PC, CPU Registers & Stack only'],
            ['Creation & Switch', 'Slow (heavy context switch + TLB flush)', '10–100x faster creation & minimal switch cost'],
            ['Crash Impact', 'Isolated — one crash does not kill peers', 'Unsafe pointer can crash entire host process'],
          ],
        },
      },
    ],
    examTip:
      'Also briefly name the 3 Multithreading models (Many-to-One, One-to-One, Many-to-Many) if it appears as a 6M+ question.',
  },

  'Critical section problem and race conditions': {
    summary:
      'A Race Condition happens when concurrent processes/threads access shared data simultaneously and the final result depends on execution timing; a Critical Section solution must guarantee Mutual Exclusion, Progress, and Bounded Waiting.',
    sections: [
      {
        heading: '1. Structure & Three Mandatory Requirements',
        points: [
          'Four Code Regions: Entry Section (request lock) → Critical Section (modify shared var) → Exit Section (release lock) → Remainder Section.',
          '1. Mutual Exclusion: At most ONE process can execute inside its Critical Section at any time.',
          '2. Progress: If CS is free and processes want in, selection cannot be postponed indefinitely by outside processes.',
          '3. Bounded Waiting: A waiting process faces an upper bound on how many times others enter before its turn (zero starvation).',
          'Peterson Solution Note: Pure software 2-process solution using shared `flag[2]` and `turn` variables.',
        ],
      },
    ],
    examTip:
      'Show the classic `count++` / `count--` machine-instruction interleave example to explain Race Condition unmistakably!',
  },

  'Semaphores': {
    summary:
      'A Semaphore (Dijkstra) is an integer synchronization variable accessed strictly through two atomic operations — `wait()` (or `P`) to decrement/block and `signal()` (or `V`) to increment/wake — available as Binary (mutex lock 0/1) or Counting semaphores.',
    sections: [
      {
        heading: '1. Atomic Wait & Signal + Types',
        points: [
          '`wait(S)` / `P(S)`: `S--; if (S < 0) block process in S.list` (atomic test-and-sleep avoids busy waiting spinlocks!).',
          '`signal(S)` / `V(S)`: `S++; if (S <= 0) wakeup process P from S.list`.',
          'Binary vs Counting: Binary Semaphore takes values 0 or 1 (mutual exclusion locks); Counting Semaphore ranges across unbounded integers to guard N identical resource instances.',
        ],
      },
    ],
    examTip:
      'Show how Blocking Queue Semaphores avoid Busy-Waiting Spinlocks in single-core/multi-core CPUs.',
  },

  'Dining Philosophers problem': {
    summary:
      'Five philosophers alternate thinking and eating around a circular table with 5 single chopsticks; naive `wait(chopstick[i]); wait(chopstick[(i+1)%5])` triggers circular Deadlock unless asymmetry, monitor, or a 4-seat room limit breaks the cycle.',
    sections: [
      {
        heading: '1. Deadlock Risk & Three Valid Solutions',
        points: [
          'Circular Deadlock Scenario: All 5 grab their left chopstick simultaneously and wait forever for their right chopstick.',
          'Deadlock-Free Fixes: (1) Allow at most 4 philosophers at the table concurrently (Counting Semaphore = 4), (2) Asymmetric Rule — odd philosophers pick LEFT first, even pick RIGHT first, (3) Atomic test inside a Monitor (`state = EATING` only if both neighbors are not EATING).',
        ],
      },
    ],
    examTip:
      'Always state ALL 3 fixes (Max 4 Seated, Asymmetric Odd/Even, Monitor) in bullet form so examiners grant full marks.',
  },

  'Deadlock — necessary conditions': {
    summary:
      'Deadlock is a permanent blocking state where processes wait cyclically for resources held by each other; it can arise ONLY when all four Coffman conditions hold simultaneously.',
    sections: [
      {
        heading: '1. Four Necessary Coffman Conditions',
        diagramId: 'os-bankers-deadlock',
        points: [
          '1. Mutual Exclusion: At least one resource is non-shareable (only 1 process holds it at a time).',
          '2. Hold and Wait: A process holds ≥1 allocated resource while waiting to acquire extra resources held by others.',
          '3. No Preemption: Resources cannot be forcibly snatched — released only voluntarily after task completion.',
          '4. Circular Wait: Closed chain `P₀ → P₁ → ... → Pₙ → P₀` where each process waits for a resource held by the next.',
        ],
      },
    ],
    examTip:
      'Pair the 4 Coffman conditions with the 4-node Resource Allocation Graph cycle diagram (`P1 ↔ P2` over `R1, R2`)!',
  },

  'Deadlock handling — prevention, avoidance, detection, recovery': {
    summary:
      'OS handles deadlocks via Prevention (break one Coffman condition structurally), Avoidance (dynamically check Safe State via Banker’s Algorithm), Detection & Recovery (detect RAG/wait-for cycles and abort/preempt), or Ostrich Ignorance.',
    sections: [
      {
        heading: '1. Four Handling Strategies Compared',
        points: [
          'Deadlock Prevention: Negate Mutual Exclusion (spooling), Hold & Wait (request all upfront), No Preemption (rollback held resources), or Circular Wait (strict global resource numbering order!).',
          'Deadlock Avoidance: Requires advance `Max` claims; checks before granting if remaining system stays in a Safe Sequence (`Banker’s Algorithm`).',
          'Deadlock Detection & Recovery: Periodically runs cycle detection (Wait-For Graph for single instance) and recovers via Process Termination or Resource Preemption/Rollback.',
          'Ostrich Approach: Ignore ultra-rare deadlocks in favor of zero runtime overhead (used by Linux/Windows kernels).',
        ],
      },
    ],
    examTip:
      'Contrast Prevention (static design rules breaking 4 conditions) vs Avoidance (runtime Safe Sequence checking) clearly!',
  },

  'Resource Allocation Graph (RAG)': {
    summary:
      'A Resource Allocation Graph (RAG) is a directed bipartite graph with Process circles and Resource rectangles showing Request edges (`P → R`) and Assignment edges (`R → P`) to test for deadlocks.',
    sections: [
      {
        heading: '1. Cycle Rules (Single vs Multiple Instances)',
        diagramId: 'os-bankers-deadlock',
        points: [
          'No Cycle: Guaranteed NO Deadlock.',
          'Cycle with Single Instance per Resource: Cycle is both NECESSARY AND SUFFICIENT for Deadlock!',
          'Cycle with Multiple Instances per Resource: Cycle implies Deadlock MAY exist (necessary, NOT sufficient — must check if another non-cyclic process can finish and free an instance).',
        ],
      },
    ],
    examTip:
      'Always emphasize the Single-Instance vs Multi-Instance cycle rule — most common trick question in OS viva/Part A!',
  },

  "Banker's algorithm (deadlock avoidance)": {
    summary:
      "Dijkstra's Banker's Algorithm avoids deadlock by computing `Need = Max − Allocation` and granting a resource request ONLY if the resulting state yields a Safe Sequence where every process can complete.",
    sections: [
      {
        heading: '1. Data Structures, Safety & Request Algorithm',
        formulaIds: ['os-bankers-need'],
        points: [
          'Step 1 (Need Matrix): For every process i and resource j, calculate `Need[i][j] = Max[i][j] − Allocation[i][j]`.',
          'Step 2 (Safety Algorithm): Set `Work = Available`, `Finish[i] = false`. Repeatedly find an unfinished process `i` with `Need[i] ≤ Work`; update `Work += Allocation[i]` and `Finish[i] = true`. If all finish → Safe State!',
          'Step 3 (Resource-Request): If `Request[i] ≤ Need[i]` and `Request[i] ≤ Available`, pretend to grant (`Available -= Req`, `Alloc += Req`, `Need -= Req`) and run Safety Algorithm; keep only if Safe!',
        ],
      },
    ],
    examTip:
      'Draw the 4 side-by-side tables (Allocation, Max, Available, Need) + step-by-step `Work` vector trace cleanly.',
  },

  // ======================= UNIT III =======================
  'Demand paging and page-fault handling': {
    summary:
      'Demand Paging loads memory pages into RAM frames ONLY when accessed ("lazy swapper") instead of loading the entire process upfront; accessing an unmapped page triggers a hardware Page Fault trap handled transparently by the OS.',
    sections: [
      {
        heading: '1. Hardware Page-Fault Handling Steps',
        diagramId: 'os-demand-paging',
        formulaIds: ['os-eat-paging'],
        points: [
          '1. Memory access checks Page Table valid-invalid bit: `v` = in RAM; `i` = invalid/on disk → triggers Page Fault Trap to OS.',
          '2. OS checks PCB internal table: invalid address → terminate process; valid page on disk → continue.',
          '3. Allocate a Free Frame (or run Page Replacement to evict a victim frame if RAM is full).',
          '4. Schedule Disk I/O read to swap missing page into the frame.',
          '5. Update Page Table entry to Valid (`v`), record frame number, and restart the interrupted instruction.',
        ],
      },
    ],
    examTip:
      'Include the Effective Access Time equation `EAT = (1−p)·ma + p·pf_time` right below the 5-step diagram!',
  },

  'Page replacement algorithms — FIFO, LRU, Optimal (+ numerical)': {
    summary:
      'When RAM frames are full during a page fault, Page Replacement picks a victim frame: FIFO evicts the oldest loaded page (simple, suffers Belady’s Anomaly), Optimal evicts the page unused longest in the future (benchmark), and LRU evicts the least recently used page (practical optimum).',
    sections: [
      {
        heading: '1. Algorithm Comparison & Worked Trace Method',
        points: [
          'FIFO (First-In First-Out): Replaces oldest frame in queue; easy pointer queue, BUT can increase page faults when adding more frames (Belady’s Anomaly!).',
          'Optimal (OPT / Belady Min): Looks forward in reference string to evict page needed farthest ahead; lowest possible fault rate (stack-based, immune to Belady), unrealizable online.',
          'LRU (Least Recently Used): Approximates Optimal by looking BACKWARD to evict page unused for the longest time; immune to Belady’s Anomaly; implemented via counters or stack.',
        ],
      },
    ],
    examTip:
      'When solving reference-string tables, mark `H` (Hit) vs `*` / `F` (Page Fault) clearly beneath every column and report Total Faults AND Hit Ratio!',
  },

  "Thrashing (and Belady's anomaly)": {
    summary:
      'Thrashing occurs when a system lacks enough physical frames to hold active process working sets, causing processes to spend more time swapping page faults than executing instructions (CPU utilization collapses); Belady’s Anomaly is the counterintuitive rise in FIFO page faults when extra frames are allocated.',
    sections: [
      {
        heading: '1. Causes, Graph Curve & Thrashing Fixes',
        points: [
          'Thrashing Cascade: Too high degree of multiprogramming → frames per process shrink → constant page faults → ready queue empties → OS sees idle CPU and admits MORE processes → disk queues explode.',
          'Fixes: Working-Set Model (allocate Δ recent unique pages; suspend process if ΣWSS > frames) or Page-Fault Frequency (PFF — add frames if fault rate exceeds upper threshold).',
          'Belady’s Anomaly: Observed ONLY in non-stack algorithms like FIFO (e.g., string `1,2,3,4,1,2,5,1,2,3,4,5` gives 9 faults with 3 frames vs 10 faults with 4 frames!). LRU & Optimal NEVER suffer Belady’s Anomaly.',
        ],
      },
    ],
    examTip:
      'Sketch the iconic inverted-U CPU Utilization vs Degree of Multiprogramming curve showing the cliff labeled **THRASHING**!',
  },

  'Paging and segmentation': {
    summary:
      'Paging divides logical memory into equal fixed-size Pages mapped to physical RAM Frames (eliminating external fragmentation), whereas Segmentation divides memory into variable-size logical blocks (Code, Stack, Data) matching user view.',
    sections: [
      {
        heading: '1. Paging vs Segmentation Comparison',
        table: {
          headers: ['Feature', 'Paging', 'Segmentation'],
          rows: [
            ['Block Size', 'Equal fixed-size Pages & Frames (e.g. 4 KB)', 'Variable user-defined logical segments'],
            ['User Visibility', 'Invisible to programmer (hardware splits p,d)', 'Visible logical sections (main, stack, symtab)'],
            ['Fragmentation', 'Zero external; small internal in last page', 'Zero internal; suffers external fragmentation'],
            ['Address Format', '(Page # p, Offset d) via Page Table', '(Segment # s, Offset d) checked against Limit'],
            ['Protection / Sharing', 'Harder across arbitrary page cuts', 'Natural — share/protect entire Code segment cleanly'],
          ],
        },
      },
    ],
    examTip:
      'Note how x86 / modern OSes combine Segmented Paging (`Logical → Linear Page → Physical Frame`) for best of both worlds!',
  },

  'Fragmentation and contiguous memory allocation': {
    summary:
      'Contiguous allocation places each process in one unbroken block of physical RAM using Fixed or Variable Partitioning; External Fragmentation wastes unusable gaps BETWEEN partitions (fixed by Compaction or Paging), while Internal Fragmentation wastes unused bytes INSIDE an allocated fixed block.',
    sections: [
      {
        heading: '1. Internal vs External + First/Best/Worst Fit',
        points: [
          'External Fragmentation: Total free RAM is enough, but split into scattered small holes so a large contiguous process cannot fit. (Compaction shuffles active jobs to coalesce free holes).',
          'Internal Fragmentation: Allocated partition is slightly larger than requested (unused inside partition, e.g., 18,462B needs 18,464B block → 2B internal waste).',
          'Dynamic Storage Allocation: First Fit (allocate first big-enough hole — fastest), Best Fit (allocate smallest big-enough hole — creates tiny unusable leftover slivers), Worst Fit (allocate largest hole — leaves big usable remainder).',
        ],
      },
    ],
    examTip:
      'When given hole sizes + process sizes, show step-by-step allocation for First Fit, Best Fit, and Worst Fit plus total leftover unallocated holes!',
  },

  'File concept, attributes, operations, access methods, directory structure': {
    summary:
      'A File is a named non-volatile collection of related information stored on secondary media, tracked by OS metadata attributes (name, identifier, type, location, size, protection, timestamps) and accessed via Sequential, Direct, or Indexed methods across tree/acyclic directories.',
    sections: [
      {
        heading: '1. File Attributes, Access Methods & Directory Layouts',
        points: [
          '6 Basic File Operations: Create, Write, Read, Reposition (Seek), Delete, Truncate.',
          'Access Methods: (a) Sequential Access (`read_next/write_next` tape model), (b) Direct/Relative Access (`read n/write n` O(1) random block jumping for databases), (c) Indexed Access (small sorted index pointing to direct blocks).',
          'Directory Structures: Single-Level (name collisions) → Two-Level (per-user MFD/UFD) → Tree-Structured (hierarchical paths, standard) → Acyclic-Graph (hard/symbolic links for shared files) → General Graph (needs garbage collection cycles check).',
        ],
      },
    ],
    examTip:
      'Draw the Tree-Structured vs Acyclic-Graph (shared file pointer without copy duplication) directory diagrams cleanly!',
  },

  'Unit III Virtual Memory, Swapping & Address Translation': {
    summary:
      'Virtual Memory decouples logical programmer memory from limited physical RAM via Demand Paging, Address Binding (Compile/Load/Execution time via MMU), Copy-on-Write (`fork()`), and Swapping.',
    sections: [
      {
        heading: '1. Key Concepts',
        formulaIds: ['os-eat-paging'],
        points: [
          'Logical vs Physical Address: CPU generates Logical (Virtual) address; MMU translates to Physical RAM address at execution time via Relocation Register / Page Table.',
          'Virtual Memory Benefits: Programs larger than physical RAM run cleanly; less I/O loading needed pages; higher degree of multiprogramming.',
          'Copy-on-Write (COW): `fork()` shares parent frames marked read-only until either process modifies a page, lazily duplicating only modified pages.',
          'Swapping: Moves an entire dormant process between RAM and backing swap partition to free memory frames.',
        ],
      },
    ],
    examTip:
      'Highlight Execution-Time Address Binding via MMU as what enables dynamic relocation & Virtual Memory.',
  },

  // ======================= UNIT IV =======================
  'Disk scheduling — algorithms and numericals (head movement)': {
    summary:
      'Disk scheduling orders pending cylinder I/O requests to minimize seek arm travel time: FCFS serves FIFO; SSTF picks closest cylinder (minimal seek, can starve distant tracks); SCAN/LOOK sweep monotonically like an elevator; C-SCAN/C-LOOK service uniformly in one circular direction.',
    sections: [
      {
        heading: '1. Algorithms & Total Head Movement Formula',
        formulaIds: ['os-disk-seek'],
        diagramId: 'os-disk-head',
        points: [
          'FCFS: Serves exact arrival order — fair, zero starvation, highest head oscillation.',
          'SSTF (Shortest Seek Time First): Picks minimum `|req − head|` next — very low movement, risks starvation of edge cylinders.',
          'SCAN (Elevator) vs LOOK: Moves toward one disk end (SCAN touches boundary cylinder `0` or `199`; LOOK stops at extreme request and reverses). Eliminates starvation.',
          'C-SCAN / C-LOOK: Sweeps from start to end servicing requests, jumps directly back to other end WITHOUT servicing on return pass → uniform waiting time across all tracks!',
        ],
      },
    ],
    examTip:
      'Check if initial head direction (toward 0 or toward 199) is specified, draw the polyline track chart, and sum `Σ |b − a|` clearly!',
  },

  'File system structure, implementation and File Control Block (FCB)': {
    summary:
      'A file system organizes persistent storage in layered software tiers (Application → Logical FS → File-Organization Module → Basic FS → I/O Control → Devices) supported on disk by Boot Control Block, Volume Control Block (Superblock), Directory Structure, and per-file File Control Blocks (FCB / Inodes).',
    sections: [
      {
        heading: '1. Layered FS & FCB / VCB Contents',
        points: [
          'Boot Control Block (per volume) + Volume Control Block / Superblock (blocks count, block size, free-block count, free FCBs) + Directory Structure (filenames → FCB number).',
          'File Control Block (FCB / UNIX Inode): Stores file permissions, owner UID, size, timestamps (`mtime/ctime`), and direct/indirect data block pointers (NOT the filename — filenames stay in directories!).',
          'In-Memory Mount & Open-File Tables: System-wide Open-File Table holds shared FCB copies & ref counts; Per-Process Open-File Table holds private seek pointers and access flags.',
        ],
      },
    ],
    examTip:
      'Emphasize that UNIX Inode (FCB) does NOT store the filename — Directories store `<filename, inode#>` enabling hard links cleanly!',
  },

  'RAID structure and levels': {
    summary:
      'RAID (Redundant Array of Independent Disks) combines multiple physical drives for higher reliability (mirroring/parity redundancy) and/or throughput (parallel stripping) across levels RAID 0 through RAID 6 + RAID 1+0.',
    sections: [
      {
        heading: '1. Essential RAID Levels Table',
        table: {
          headers: ['RAID Level', 'Technique', 'Min Disks', 'Fault Tolerance & Best Use'],
          rows: [
            ['RAID 0', 'Block Striping ONLY', '2', 'ZERO fault tolerance; max raw speed/capacity'],
            ['RAID 1', 'Mirroring (Duplicate)', '2', 'Survives 1 disk loss (50% usable space); fast read'],
            ['RAID 5', 'Block Striping + Distributed Parity', '3', 'Survives 1 failure cleanly; balanced read/cost (N−1 space)'],
            ['RAID 6', 'Block Striping + Dual Q+P Parity', '4', 'Survives ANY 2 simultaneous disk failures (N−2 space)'],
            ['RAID 10 (1+0)', 'Mirrored Pairs then Striped', '4', 'High speed + survives multiple losses in separate mirrors'],
          ],
        },
      },
    ],
    examTip:
      'Clearly explain WHY RAID 5 distributes parity across all drives (eliminates the single dedicated parity-disk bottleneck of RAID 4)!',
  },

  'Disk structure, disk operations, seek time, rotational latency': {
    summary:
      'Modern HDDs store data magnetically across spinning platters arranged into Concentric Tracks, uniform Sectors (typically 512B/4KB), and vertical Cylinder stacks, with total I/O time dominated by mechanical Seek Time and Rotational Latency.',
    sections: [
      {
        heading: '1. Physical Geometry & Performance Metrics',
        formulaIds: ['os-disk-seek'],
        points: [
          'Seek Time: Mechanical arm time needed to move Read/Write head cleanly onto the target cylinder track (dominant 4–10 ms delay).',
          'Rotational Latency: Average half-rotation wait (`0.5 / RPM`) until target sector rotates under head.',
          'CAV vs ZBR: Constant Angular Velocity keeps RPM constant across inner/outer tracks (outer sectors wider at lower density unless Zone Bit Recording packs extra sectors on outer tracks).',
        ],
      },
    ],
    examTip:
      'Show the Average Rotational Latency calculation (`0.5 × 60 / RPM` sec; e.g., at 7200 RPM → ~4.17 ms)!',
  },

  'File allocation methods': {
    summary:
      'Disk blocks are allocated to files via three methods: Contiguous (adjacent blocks — ultra-fast direct read, suffers external fragmentation), Linked (pointer chains across blocks — zero external fragmentation, slow sequential seek unless FAT cached), and Indexed (per-file index block of pointers — O(1) random access with tiny index overhead).',
    sections: [
      {
        heading: '1. Complete Comparison Table',
        table: {
          headers: ['Method', 'Sequential vs Direct', 'Fragmentation', 'Key Limitation'],
          rows: [
            ['Contiguous', 'Fastest Sequential & O(1) Direct', 'Severe External Fragmentation', 'File cannot easily grow beyond pre-reserved size'],
            ['Linked / FAT', 'Good Sequential, Poor Direct seek', 'ZERO External Fragmentation', 'Pointer reliability risk + O(N) hop unless FAT kept in RAM'],
            ['Indexed (Inode)', 'Fast Sequential & O(1) Direct', 'ZERO External Fragmentation', 'Index block overhead for tiny 1-block files; multi-level for huge files'],
          ],
        },
      },
    ],
    examTip:
      'Sketch UNIX Combined Multi-Level Indexed Scheme (12 Direct + Single + Double + Triple Indirect pointers) — also solves Maximum File Size numericals!',
  },

  'Tertiary storage and stable storage (Windows NT)': {
    summary:
      'Tertiary Storage provides massive removable low-cost archival media (optical jukeboxes, magnetic tape robotics), while Stable Storage writes synchronously to mirrored independent non-volatile disks with checksum compare/recovery so partial write crashes never lose or corrupt data.',
    sections: [
      {
        heading: '1. Stable Storage & Windows NT Recovery',
        points: [
          'Stable Storage 3-Step Atomic Write: (1) Write block to Disk A; (2) After verified completion, write identical block to Disk B; (3) Declare write complete.',
          'Crash Recovery Comparison: If both disks differ during boot recovery, overwrite suspect half with cleanly checksummed copy.',
          'Windows NT / NTFS Logging: Uses Write-Ahead Logging (WAL / `$LogFile`) + Transaction Commit/Undo records so volume metadata repairs cleanly after power failure in seconds.',
        ],
      },
    ],
    examTip:
      'Pair Dual-Mirror Write Sequence (`Write 1st → Verify → Write 2nd`) with HSM (Hierarchical Storage Management) migration between Disk and Tape!',
  },

  'Unit IV File System Internals — Directory Impl, Free Space, NFS, VFS, Max File Size': {
    summary:
      'Production file systems scale lookup and allocation using Hash-Table Directories, Free-Space Bitmaps (`bit[i]=0` free / `1` allocated), VFS polymorphic object interfaces (`superblock/inode/dentry/file`), Network File Systems (NFS stateless/RPC), and Multi-Level Inode indexing for multi-GB maximum file sizes.',
    sections: [
      {
        heading: '1. Core Internals & Max File Size Formula',
        points: [
          'Directory Implementation: Linear List (O(N) search) vs Hash Table (O(1) fast hashed filename lookup, fixed table overflow mitigated via chained overflow buckets).',
          'Free-Space Management: Bit Vector (`n` bits map all disk blocks; fast bit-scan hardware checks) vs Linked Free List vs Grouping/Counting extents.',
          'VFS (Virtual File System) & NFS: VFS lets Linux mount `ext4`, `FAT32`, and remote `NFS` behind unified `read/write/open` vnode APIs using RPC over TCP/UDP.',
          'Max File Size Formula: `(Direct + (B/P) + (B/P)² + (B/P)³) × BlockSize B` where `B/P` = pointers fitting in 1 block.',
        ],
      },
    ],
    examTip:
      'Always verify `(BlockSize / PointerSize)` first when computing Maximum File Size numericals!',
  },

  // ======================= UNIT V =======================
  'Goals and principles of protection': {
    summary:
      'OS Protection strictly controls internal access by programs, processes, and users to system resources so legitimate tasks execute safely while unauthorized bugs or tampering are contained locally.',
    sections: [
      {
        heading: '1. Goals & Core Principles',
        points: [
          'Principle of Least Privilege (Need-to-Know): Give every process, user, and module ONLY the exact minimal privileges needed to finish its task — dramatically shrinks damage from bugs or compromise.',
          'Separation of Policy vs Mechanism: Mechanism determines HOW access is enforced (hardware MMU/rings, ACLs); Policy determines WHO gets access to WHAT.',
          'Fail-Safe Defaults & Complete Mediation: Deny access by default unless explicitly permitted, and re-verify every access attempt.',
        ],
      },
    ],
    examTip:
      'Center your answer around **Principle of Least Privilege** + **Need-to-Know Domain** — exact Unit V anchor phrases!',
  },

  'Domain of protection / domain structure': {
    summary:
      'A Protection Domain defines a dynamic set of `(object, rights-set)` pairs specifying every resource and allowable operation (`read`, `write`, `execute`) currently permitted to an executing process.',
    sections: [
      {
        heading: '1. Domain Structure & Dynamic Domain Switching',
        points: [
          'Domain Associations: Can be Static (1 domain per user/process) or Dynamic (`setuid` / Domain Switching when entering trusted system call or privileged utility).',
          'UNIX `setuid` Bit Switching: A regular user running `passwd` temporarily switches Effective UID domain from User to `root` to safely update `/etc/shadow`, returning immediately upon exit.',
          'Hardware Rings (MULTICS / x86): Concentric rings Ring 0 (Kernel) → Ring 3 (User Apps); inner ring holds strict superset of outer ring permissions.',
        ],
      },
    ],
    examTip:
      'Give the UNIX `passwd` (`setuid`) example to explain Dynamic Domain Switching effortlessly!',
  },

  'Access matrix and its implementation (ACL, capability lists)': {
    summary:
      'The Access Matrix models protection abstractly with Domains as rows, Objects as columns, and authorized rights sets inside cells; practical OSes implement this sparse matrix primarily via Column-based Access Control Lists (ACLs) or Row-based Capability Lists.',
    sections: [
      {
        heading: '1. ACLs vs Capability Lists vs Lock-Key',
        table: {
          headers: ['Implementation', 'Matrix Slicing', 'Advantage & Drawback'],
          rows: [
            ['Access Control List (ACL)', 'Column-wise (per Object/File)', 'Easy per-file revocation (`chmod`); slow checking all domains on every open'],
            ['Capability List', 'Row-wise (per Process/Domain)', 'Zero per-open lookup (unforgeable kernel token); harder selective revocation'],
            ['Lock-Key Mechanism', 'Hybrid compromise', 'Object holds locks; Domain carries keys; quick matching & rotation'],
            ['Global Table', 'Flat `(Domain, Object, Rights)`', 'Too huge for RAM caching unless sparse'],
          ],
        },
      },
    ],
    examTip:
      'Include a small 3×4 sample Access Matrix table (D1/D2/D3 × F1/F2/Printer) showing `switch` right cells before contrasting ACL vs Capabilities!',
  },

  'Security vs protection': {
    summary:
      'Protection is an INTERNAL OS mechanism controlling legitimate processes’ access to computer resources (preventing accidental bugs/overwrites), whereas Security defends the entire system against EXTERNAL malicious attacks, theft, and misuse.',
    sections: [
      {
        heading: '1. Side-by-Side Comparison',
        table: {
          headers: ['Aspect', 'Protection', 'Security'],
          rows: [
            ['Focus / Scope', 'Internal authorization among OS entities', 'External defense (authentication, crypto, network threats)'],
            ['Threats Targeted', 'Bugs, race errors, unintended resource corruption', 'Hackers, malware, phishing, DoS, eavesdropping'],
            ['Mechanisms Used', 'Access Matrix, ACLs, Capabilities, Dual-Mode', 'Passwords/MFA, Encryption (AES/RSA), Firewalls, IDS'],
          ],
        },
      },
    ],
    examTip:
      'Open with a bold 1-line summary: **Protection = Internal Rules (Who within OS can touch what); Security = External + Intent Guard (Defending against attackers).**',
  },

  'Cryptography': {
    summary:
      'Cryptography protects OS storage and network communication by transforming readable plaintext into ciphertext via encryption keys: Symmetric (fast shared secret AES/DES) and Asymmetric Public-Key (RSA key pairs + Digital Signatures).',
    sections: [
      {
        heading: '1. Symmetric vs Asymmetric + Hashing',
        points: [
          'Symmetric Key Cryptography (AES, 3DES): Same secret key encrypts and decrypts (`C = E_K(P)`). Ultra-fast for bulk disk encryption & TLS payloads, requires secure key distribution.',
          'Asymmetric Public-Key (RSA, ECC): Receiver Public Key encrypts; only Receiver Private Key decrypts (and Digital Signatures sign hash with Sender Private Key).',
          'One-Way Hashing & Digital Signatures: SHA-256 maps arbitrary password/file to fixed digest; combined with private-key signing ensures Integrity, Authentication & Non-repudiation.',
        ],
      },
    ],
    examTip:
      'Explain how TLS/HTTPS uses BOTH: Asymmetric RSA/ECDHE to exchange a session key, then Symmetric AES for high-speed encrypted data.',
  },

  'Firewalls': {
    summary:
      'A Firewall sits at the trust boundary between an internal LAN/host and untrusted external networks, filtering incoming and outgoing packets according to explicit security rules to block unauthorized access and isolate compromised services inside a DMZ.',
    sections: [
      {
        heading: '1. Firewall Types & DMZ Placement',
        points: [
          'Stateless Packet Filter: Inspects individual IP/TCP/UDP headers (src/dst IP & port) fast without tracking session state.',
          'Stateful Inspection Firewall: Tracks active TCP 3-way connection state table, blocking spoofed unsolicited ACK/FIN packets.',
          'Application Proxy / WAF: Deep-inspects Layer-7 HTTP/DNS payloads inside DMZ proxies.',
          'DMZ (Demilitarized Zone): Isolates public web/mail servers from sensitive internal corporate database subnets.',
        ],
      },
    ],
    examTip:
      'Sketch `Internet ↔ External Firewall ↔ DMZ (Web/Mail) ↔ Internal Firewall ↔ Corporate Intranet` cleanly!',
  },

  'Program, system and network threats': {
    summary:
      'OS security addresses internal software Program Threats (Trojan Horses, Trap Doors, Logic Bombs, Buffer Overflows), self-replicating System/Network Threats (Worms, Viruses, Port Scanning, DDoS), and User Authentication attacks.',
    sections: [
      {
        heading: '1. Classification Table & Defences',
        table: {
          headers: ['Threat Category', 'Examples', 'Mechanism & Defence'],
          rows: [
            ['Program Threats', 'Trojan Horse, Trap Door, Logic Bomb, Stack Buffer Overflow', 'Abuses code execution/privilege escalation; prevented by ASLR, NX stack, code signing'],
            ['System & Network', 'Worm (self-propagating), Virus (file host), DDoS, Sniffing', 'Spreads across open sockets/executables; blocked by patching, firewall, IDS, TLS'],
            ['User Authentication', 'Brute force, Dictionary, Shoulder surfing, Phishing', 'Defended via Salted Password Hashes (`bcrypt`), MFA/Biometrics & account lockout'],
          ],
        },
      },
    ],
    examTip:
      'Always distinguish **Virus** (requires user action + host file attachment) vs **Worm** (standalone self-propagating over network, e.g., Morris Worm)!',
  },

  'Linux — features, file system, memory management, scheduling, security': {
    summary:
      'The Linux Operating System is an open-source monolithic-modular UNIX-like kernel implementing CFS (Completely Fair Scheduler using Red-Black trees), VFS + `ext4` journaling file system, Buddy + Slab memory allocators with Demand Paging, and UID/GID + ACL + SELinux security.',
    sections: [
      {
        heading: '1. Five Subsystems of Linux Exam Architecture',
        points: [
          'Core Features: Open-source POSIX compliant, Monolithic kernel with Loadable Kernel Modules (LKMs), Preemptive SMP kernel, Everything-is-a-File philosophy.',
          'Process Scheduling: Uses `task_struct` PCB (`clone()` unifies processes & threads); Completely Fair Scheduler (CFS) tracks virtual runtime `vruntime` in a Red-Black Tree so starving tasks always pick leftmost node.',
          'Memory Management: Splits RAM pages via Buddy Allocator (contiguous `2^k` blocks) and Slab/SLUB cache for fast kernel structs + Demand Paging + COW `fork()`.',
          'File System: VFS abstraction over `ext4` extents + journaling + procfs/sysfs virtual files.',
          'Security: Discretionary ACLs (`rwx` owner/group/other + `umask`/`setuid`) layered under Mandatory Access Control (SELinux/AppArmor).',
        ],
      },
    ],
    examTip:
      'Mentioning **CFS (`vruntime` Red-Black tree)**, **Buddy + Slab allocators**, **VFS + ext4**, and **Everything is a File** scores instant top marks across ALL Linux questions!',
  },

  'Unit V Security Defences — Authentication, Access Revocation & Auditing': {
    summary:
      'End-to-end OS security combines strong Password/Biometric/MFA Authentication, Dynamic Revocation of access rights (immediate vs delayed, selective vs general), Antivirus signature/heuristic detection, Intrusion Detection Systems (IDS), and tamper-evident Kernel Auditing.',
    sections: [
      {
        heading: '1. Mechanisms & Revocation Tradeoffs',
        points: [
          'User Authentication: Passwords (salted cryptographic hashes vs brute force), Physical Tokens/OTP, Biometrics (fingerprint/iris).',
          'Revocation of Access Rights: Easy in centralized ACLs (edit entry immediately), harder in distributed Capabilities (requires periodic expiration tickets, indirection pointers, or key versioning).',
          'Defences in Depth: Signature/Anomaly IDS alerts malicious syscalls/traffic; Accounting & Audit logs track forensics.',
        ],
      },
    ],
    examTip:
      'Keep Salted Password Hashing (`salt + H(password)`) + Immediate/Selective ACL revocation crisp and explicit!',
  },
};

export function resolveOsAnswer(question: string, matchedTopic: string | null, unit: string, marks: number): AnswerSpec {
  if (matchedTopic && OS_ANSWERS[matchedTopic]) {
    return OS_ANSWERS[matchedTopic];
  }

  const ql = question.toLowerCase();
  const routes: Array<[string[], string]> = [
    [['gantt', 'fcfs', 'sjf', 'round robin', 'quantum', 'turnaround', 'waiting time'], 'CPU scheduling — numericals (Gantt chart, avg waiting / turnaround time)'],
    [['scheduling criteria', 'scheduling algorithm', 'convoy effect', 'aging', 'mlfq'], 'CPU scheduling — criteria and comparison of algorithms'],
    [['state transition', 'process concept', 'program vs process', 'operations on processes', 'long-term', 'scheduler'], 'Process concept, states and state transition diagram'],
    [['pcb', 'process control block'], 'Process Control Block (PCB)'],
    [['ipc', 'inter-process', 'shared memory', 'message passing', 'producer'], 'Inter-Process Communication (IPC)'],
    [['thread', 'multithreading'], 'Thread vs process'],
    [['critical section', 'race condition', 'peterson', 'synchronization'], 'Critical section problem and race conditions'],
    [['semaphore'], 'Semaphores'],
    [['dining philosopher'], 'Dining Philosophers problem'],
    [['necessary condition', 'coffman'], 'Deadlock — necessary conditions'],
    [['banker', 'safe sequence', 'safety algorithm'], "Banker's algorithm (deadlock avoidance)"],
    [['resource allocation graph', 'rag'], 'Resource Allocation Graph (RAG)'],
    [['deadlock'], 'Deadlock handling — prevention, avoidance, detection, recovery'],
    [['demand paging', 'page-fault', 'page fault', 'effective access time'], 'Demand paging and page-fault handling'],
    [['page replacement', 'fifo', 'lru', 'optimal'], 'Page replacement algorithms — FIFO, LRU, Optimal (+ numerical)'],
    [['thrashing', 'belady', 'working set'], "Thrashing (and Belady's anomaly)"],
    [['segmentation', 'paging'], 'Paging and segmentation'],
    [['fragmentation', 'contiguous', 'first fit', 'best fit', 'worst fit', 'compaction'], 'Fragmentation and contiguous memory allocation'],
    [['virtual memory', 'swapping', 'address binding', 'logical vs physical', 'copy-on-write', 'frame allocation'], 'Unit III Virtual Memory, Swapping & Address Translation'],
    [['file concept', 'access method', 'directory structure'], 'File concept, attributes, operations, access methods, directory structure'],
    [['disk scheduling', 'head movement', 'sstf', 'c-scan', 'c-look', 'look'], 'Disk scheduling — algorithms and numericals (head movement)'],
    [['file system structure', 'file system implementation', 'fcb', 'file control block', 'inode'], 'File system structure, implementation and File Control Block (FCB)'],
    [['raid'], 'RAID structure and levels'],
    [['seek time', 'rotational latency', 'disk structure', 'cav', 'sector', 'platter'], 'Disk structure, disk operations, seek time, rotational latency'],
    [['file allocation', 'contiguous, linked', 'indexed allocation'], 'File allocation methods'],
    [['tertiary', 'stable storage', 'windows nt', 'ntfs'], 'Tertiary storage and stable storage (Windows NT)'],
    [['directory implementation', 'free-space', 'free space', 'vfs', 'nfs', 'vcb', 'maximum file size', 'mounting', 'log-structured'], 'Unit IV File System Internals — Directory Impl, Free Space, NFS, VFS, Max File Size'],
    [['goals of protection', 'principles of protection', 'least privilege'], 'Goals and principles of protection'],
    [['domain', 'setuid', 'ring'], 'Domain of protection / domain structure'],
    [['access matrix', 'capability', 'acl', 'access control list', 'lock-key'], 'Access matrix and its implementation (ACL, capability lists)'],
    [['security vs protection', 'security and protection'], 'Security vs protection'],
    [['cryptography', 'encryption', 'rsa', 'aes'], 'Cryptography'],
    [['firewall', 'dmz'], 'Firewalls'],
    [['threat', 'virus', 'worm', 'trojan', 'buffer overflow', 'ddos'], 'Program, system and network threats'],
    [['linux', 'cfs', 'buddy allocator'], 'Linux — features, file system, memory management, scheduling, security'],
    [['authentication', 'revocation', 'antivirus', 'ids', 'auditing', 'security problem'], 'Unit V Security Defences — Authentication, Access Revocation & Auditing'],
    [['storage hierarchy', 'storage structure', 'cache', 'register'], 'Storage structure / storage hierarchy'],
    [['monolithic', 'microkernel', 'hybrid', 'layered'], 'Operating system structure (layered, monolithic, microkernel, hybrid)'],
    [['system call'], 'System calls'],
    [['preemptive', 'multiprogramming', 'multitasking'], 'Preemptive vs non-preemptive; multiprogramming vs multitasking'],
    [['types of operating system', 'batch', 'real-time', 'rtos', 'clustered', 'distributed'], 'Types of operating systems'],
    [['interrupt', 'dual mode', 'user mode', 'kernel mode', 'booting', 'evolution'], 'Unit I Kernel Basics — Interrupts, Dual-Mode, Booting & Evolution'],
    [['operating system', 'objectives', 'functions', 'services'], 'Operating system — definition, functions, objectives, services'],
  ];

  for (const [kws, target] of routes) {
    if (kws.some((kw) => ql.includes(kw)) && OS_ANSWERS[target]) {
      return OS_ANSWERS[target];
    }
  }

  return {
    summary: `Structured exam answer for "${question}" (${unit}, ${marks} Marks) aligned with Operating Systems (LR24).`,
    sections: [
      {
        heading: '1. Core Concept & Mechanism',
        paragraph: `Open with a concise 2-line OS definition, explain how kernel hardware/data structures manage resources step-by-step, and note synchronization or scheduling tradeoffs.`,
      },
      {
        heading: '2. Exam Points & Example',
        points: [
          'Core Mechanism: Detail state transitions, algorithms, or tables involved.',
          'Diagram / Trace: Support the steps with a neat Gantt chart, block diagram, or comparison table.',
          'Advantages vs Limitations: Note overhead, starvation, or safety tradeoffs.',
        ],
      },
    ],
    examTip: `Pair clean steps with a labeled Gantt/state diagram for full ${marks}M credit.`,
  };
}
