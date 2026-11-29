import type { AnswerSpec } from '../../types/befa';

export const CN_ANSWERS: Record<string, AnswerSpec> = {
  // ======================= UNIT I =======================
  'TCP/IP reference model': {
    summary:
      'The TCP/IP (Internet) protocol suite organizes network communication into 4 practical layers (5 in Forouzan) — Link/Network Access, Internet, Transport, and Application — built around IP and TCP/UDP.',
    sections: [
      {
        heading: '1. Layer Architecture & Functions',
        diagramId: 'cn-osi-tcpip',
        points: [
          'Network Access (Host-to-Network / Physical + Data Link): Delivers frames over the physical link using MAC addresses (Ethernet IEEE 802.3, Wi-Fi, PPP).',
          'Internet Layer (IP, ICMP, ARP, RARP): Handles logical IPv4/IPv6 addressing, packet routing across heterogeneous networks, and fragmentation.',
          'Transport Layer (TCP, UDP, SCTP): Provides process-to-process delivery via ports. TCP offers reliable stream transfer; UDP offers fast datagrams.',
          'Application Layer (HTTP, DNS, SMTP, FTP, SSH): Merges OSI Session, Presentation, and Application functions directly inside user applications.',
        ],
      },
      {
        heading: '2. OSI vs TCP/IP Quick Comparison',
        table: {
          headers: ['Feature', 'OSI Model', 'TCP/IP Suite'],
          rows: [
            ['Layers', '7 layers (strict separation)', '4 (or 5) practical layers'],
            ['Development', 'Theory designed before protocols', 'Protocols came first, model followed'],
            ['Network Layer', 'Connection-oriented + connectionless', 'Strictly connectionless (IP)'],
            ['Session/Presentation', 'Dedicated layers 5 and 6', 'Handled inside Application layer'],
          ],
        },
      },
    ],
    examTip:
      'Draw the side-by-side OSI vs TCP/IP diagram first, write 2 key protocols inside every TCP/IP layer, then close with the 4-row comparison table.',
  },

  'OSI reference model': {
    summary:
      'The ISO OSI (Open Systems Interconnection) 7-layer reference model standardizes network communication into modular layers from Physical (bits) up to Application (user services).',
    sections: [
      {
        heading: '1. Seven Layers Bottom-to-Top (Mnemonic: Please Do Not Throw Sausage Pizza Away)',
        diagramId: 'cn-osi-tcpip',
        points: [
          '1. Physical Layer: Transmits raw bit streams over cables/radio (voltage levels, connectors, topology, bit rate).',
          '2. Data Link Layer: Packages bits into frames, adds MAC addresses, handles framing, error control (CRC), and flow control.',
          '3. Network Layer: Routes packets end-to-end across networks using logical IP addresses (routing tables, congestion control).',
          '4. Transport Layer: Process-to-process delivery using port numbers, segmentation, flow control, and error recovery.',
          '5. Session Layer: Opens, maintains, synchronizes (checkpoints), and closes dialogues between hosts.',
          '6. Presentation Layer: Handles syntax/semantics — encryption/decryption, compression, and character encoding.',
          '7. Application Layer: Interfaces user software (browsers, mail clients) with network services (HTTP, SMTP, DNS).',
        ],
      },
    ],
    examTip:
      'Mention the PDU unit at the bottom 4 layers (Bits → Frames → Packets → Segments) — examiners love seeing clear PDU names!',
  },

  'Layered protocols — why use them': {
    summary:
      'Protocol layering divides complex end-to-end communication into independent, manageable layers where each layer provides services to the layer above through clean interfaces.',
    sections: [
      {
        heading: '1. Why Layered Design Is Essential',
        points: [
          'Modularity & Simplicity: Isolates hardware signalling from routing and user applications so engineers work on one layer at a time.',
          'Interoperability: Different vendors (Cisco switches, Intel NICs, Linux TCP) work seamlessly using open layer standards.',
          'Encapsulation & Reuse: Replacing Wi-Fi with fiber only swaps Layers 1–2 without changing TCP, HTTP, or applications.',
          'Easier Debugging: Isolates faults cleanly — e.g., ping failure points to Network layer, DNS timeout points to Application layer.',
        ],
      },
    ],
    examTip:
      'Illustrate Peer-to-Peer Logical Communication vs Vertical Encapsulation (Header + Payload passed downward at sender, stripped upward at receiver).',
  },

  'Transmission media — guided vs unguided': {
    summary:
      'Transmission media carry physical signals between devices: Guided media confine signals inside cables (Twisted Pair, Coaxial, Fiber Optic), whereas Unguided media radiate wireless waves through free space (Radio, Microwave, Infrared).',
    sections: [
      {
        heading: '1. Guided vs Unguided Comparison',
        table: {
          headers: ['Media', 'Mechanism', 'Key Advantage', 'Typical Use'],
          rows: [
            ['Twisted Pair (UTP/STP)', 'Twisted copper wires cancel EMI', 'Cheap & easy RJ-45 install', 'Ethernet LAN (Cat5e/Cat6)'],
            ['Coaxial Cable', 'Central core + braided shield', 'Better noise immunity than UTP', 'Cable TV / broadband'],
            ['Optical Fiber', 'Total internal reflection of light', 'Highest bandwidth (Tbps), zero EMI', 'Undersea & ISP backbones'],
            ['Radio / Microwave / IR', 'OMNI/directional EM waves', 'Mobility & no trenching cost', 'Wi-Fi, 5G, satellite links'],
          ],
        },
      },
    ],
    examTip:
      'Mention Optical Fiber total internal reflection (core refractive index > cladding) and compare SMF vs MMF briefly if 6M+.',
  },

  'Topologies — cable links for n devices': {
    summary:
      'For n devices: Full Mesh needs n(n − 1)/2 duplex links; Star needs n links (to central hub/switch); Ring needs n links; Bus uses 1 backbone cable + n drop lines.',
    sections: [
      {
        heading: '1. Link Formula Table for n Devices',
        table: {
          headers: ['Topology', 'Cables / Links Needed', 'Ports per Device', 'Failure Impact'],
          rows: [
            ['Mesh (Full)', 'n(n − 1) / 2 links', 'n − 1 I/O ports', 'Single link failure easily bypassed'],
            ['Star', 'n links + 1 hub/switch', '1 port', 'Cable fault hits 1 node; hub fault hits all'],
            ['Ring', 'n point-to-point links', '2 ports', 'Single break stops unidirectional ring'],
            ['Bus', '1 backbone + n drop taps', '1 transceiver', 'Backbone break disables entire network'],
          ],
        },
      },
    ],
    examTip:
      'Plug an example like n = 5 directly: Mesh = 5×4/2 = 10 links, Star = 5, Ring = 5, Bus = 1 backbone!',
  },

  'Multipoint vs point-to-point connection': {
    summary:
      'A point-to-point link dedicates the full channel capacity between exactly two devices, whereas a multipoint (multidrop) connection shares a single link among three or more devices.',
    sections: [
      {
        heading: '1. Key Differences',
        points: [
          'Channel Sharing: Point-to-point dedicates 100% bandwidth to one pair; Multipoint shares capacity spatially or by time slots.',
          'Examples: PC-to-switch Ethernet drop cable or leased fiber line (point-to-point) vs shared Coaxial Bus / Wi-Fi AP wireless cell (multipoint).',
        ],
      },
    ],
    examTip:
      'Include two quick line diagrams (Node A — Node B vs Bus sharing Node A, B, C) for a complete 2/2 answer.',
  },

  'Multiplexing — FDM, WDM, Synchronous and Statistical TDM': {
    summary:
      'Multiplexing combines multiple low-bandwidth signals over one shared high-capacity link using Frequency (FDM), Wavelength (WDM), Synchronous Time Slots (STDM), or On-Demand Statistical Time Slots.',
    sections: [
      {
        heading: '1. Four Multiplexing Techniques Compared',
        table: {
          headers: ['Technique', 'Domain', 'Key Feature'],
          rows: [
            ['FDM', 'Analog Frequency', 'Assigns non-overlapping frequency bands + guard bands (radio/cable TV)'],
            ['WDM', 'Optical Wavelength', 'Combines different laser colors (λ₁, λ₂, ...) inside one fiber'],
            ['Synchronous TDM', 'Digital Time Slots', 'Fixed round-robin slot per source even if source is idle'],
            ['Statistical TDM', 'Digital Dynamic', 'Allocates slots only to active senders (+ address overhead), no wasted idle slots'],
          ],
        },
      },
    ],
    examTip:
      'Contrast Synchronous vs Statistical TDM explicitly: Synchronous wastes empty frames during silence; Statistical fills 100% frames dynamically.',
  },

  'Logical and Physical Addressing': {
    summary:
      'Physical (MAC) addresses identify hardware interfaces locally on a single hop (48-bit hex, e.g. 00:1A:2B:3C:4D:5E), while Logical (IP) addresses identify hosts globally across networks (32-bit IPv4 / 128-bit IPv6).',
    sections: [
      {
        heading: '1. Physical vs Logical Comparison',
        points: [
          'Scope & Layer: Physical operates at Data Link Layer (hop-by-hop change at every router); Logical operates at Network Layer (stays same end-to-end unless NAT is used).',
          'Size: MAC = 48 bits hardcoded in NIC ROM; IPv4 = 32 bits assigned by DHCP or admin based on subnet topology.',
        ],
      },
    ],
    examTip:
      'Note how source/destination IP stays constant from PC to Web Server while source/destination MAC updates at each intermediate router!',
  },

  // ======================= UNIT II =======================
  'CSMA / CSMA-CD': {
    summary:
      'CSMA/CD (Carrier Sense Multiple Access with Collision Detection, IEEE 802.3 Ethernet) checks if the channel is idle before sending, monitors for voltage collisions during transmission, jams on collision, and waits a binary exponential backoff.',
    sections: [
      {
        heading: '1. CSMA Variants & CSMA/CD Operation',
        diagramId: 'cn-csma-cd',
        points: [
          '1-Persistent CSMA: Continuously senses busy channel and transmits immediately with probability 1 once idle.',
          'Non-Persistent CSMA: Waits a random period before sensing again when busy (fewer collisions, slightly higher delay).',
          'p-Persistent CSMA: Transmits with probability p when idle, defers with (1−p) on slotted channels.',
          'CSMA/CD Detection Condition: Minimum frame transmission time must be ≥ 2 × Propagation Delay (RTT) so sender detects collision before finishing.',
        ],
      },
      {
        heading: '2. CSMA/CD vs CSMA/CA (Wi-Fi)',
        table: {
          headers: ['Protocol', 'Medium', 'Collision Strategy'],
          rows: [
            ['CSMA/CD', 'Wired Ethernet', 'Transmits and aborts quickly on electrical voltage spike + sends 48-bit jam'],
            ['CSMA/CA', 'Wireless 802.11', 'Cannot hear while transmitting → avoids collisions via RTS/CTS + IFS + ACK'],
          ],
        },
      },
    ],
    examTip:
      'Always mention the 2·T_prop minimum frame constraint (64-byte minimum Ethernet frame) and Binary Exponential Backoff!',
  },

  'CRC — numerical': {
    summary:
      'Cyclic Redundancy Check (CRC) appends r = deg(G) zero bits to data D, divides modulo-2 (XOR without borrow) by generator polynomial G, and appends the r-bit remainder R to form the error-detecting transmitted frame.',
    sections: [
      {
        heading: '1. CRC Formulas & Modulo-2 Steps',
        formulaIds: ['cn-crc'],
        points: [
          'Step 1 (Data & Generator): Given Data D = 1101011011 and Generator G = 10011 (length 5 bits → deg(G) = r = 4).',
          'Step 2 (Append r Zeros): Append 4 zeros to data → Dividend = 11010110110000.',
          'Step 3 (Modulo-2 XOR Division): Align divisor 10011 under MSB = 1 and XOR bit-by-bit (0⊕0=0, 1⊕1=0, 1⊕0=1). Bring down next bit; if leading bit is 0, XOR with 00000.',
          'Step 4 (Transmitted Frame & Verification): Replace the appended 4 zeros with the 4-bit remainder R (e.g. 1110 → 11010110111110). At receiver, divide received frame by 10011: if final remainder = 0000 → Accept (error-free), else Reject.',
        ],
      },
    ],
    examTip:
      'Show EVERY XOR row cleanly aligned by column and double-check by verifying receiver division gives remainder 0000!',
  },

  'Go-Back-N ARQ': {
    summary:
      'Go-Back-N ARQ is a pipelined sliding-window protocol where the sender can transmit up to N = 2^m − 1 unacknowledged frames before stopping; if frame k is lost or corrupted, the receiver discards out-of-order frames and sender retransmits from k onward.',
    sections: [
      {
        heading: '1. Mechanism & Window Size Rule',
        points: [
          'Sender Window Size: Maximum 2^m − 1 (NOT 2^m, to prevent sequence wrap-around ambiguity between old and new frames); Receiver Window Size = 1.',
          'Cumulative ACK: An ACK(n) confirms all frames up to n−1 were received in order.',
          'Timeout Recovery: On timeout or error at frame i, sender goes back and resends frame i, i+1, i+2... (simpler receiver buffering, higher retransmission bandwidth cost vs Selective Repeat).',
        ],
      },
    ],
    examTip:
      'Draw the timeline diagram showing Frame 2 lost, Frame 3 discarded out of order, and Sender retransmitting Frames 2 & 3 together.',
  },

  'Checksum': {
    summary:
      'Internet Checksum breaks a message into k m-bit segments (16-bit words in IP/TCP/UDP), sums them using 1s-complement arithmetic (wrapping end-around carries), and complements the sum to produce the transmitted checksum.',
    sections: [
      {
        heading: '1. Sender & Receiver Algorithm',
        points: [
          'Sender: Sum all 16-bit chunks + wrap carry bit into LSB → take 1s complement (flip all bits) → insert into Checksum field.',
          'Receiver: Sum all chunks including received checksum → take 1s complement → if result is all 0s (0x0000), accept packet; else discard.',
        ],
      },
    ],
    examTip:
      'Show a tiny 4-bit example (e.g., 1011 + 1100 = 10111 → wrap carry → 1000 → 1s complement = 0111) to prove it effortlessly.',
  },

  'Bit stuffing': {
    summary:
      'Bit stuffing inserts an extra 0 bit immediately after any sequence of five consecutive 1s (11111 → 111110) in payload data so user bits never mimic the HDLC/PPP frame delimiter flag 01111110.',
    sections: [
      {
        heading: '1. Worked Example',
        points: [
          'Flag Byte: 01111110 marks start and end of frame.',
          'Stuffing Rule: Input `0111111101` → after five 1s insert `0` → Stuffed output: `01111101101`. Receiver strips every 0 following five 1s.',
        ],
      },
    ],
    examTip:
      'Underline the inserted 0 in your sequence example (`011111[0]1101`) for instant 2/2 clarity.',
  },

  'Error correction — FEC vs retransmission': {
    summary:
      'Backward Error Correction (ARQ) detects errors and requests retransmission (best for reliable fiber/Ethernet), whereas Forward Error Correction (FEC, e.g., Hamming code) sends redundant parity bits so the receiver corrects bit flips without retransmission.',
    sections: [
      {
        heading: '1. FEC vs ARQ Comparison',
        points: [
          'FEC: Low latency, works over one-way links (deep-space probes, live broadcast), uses higher overhead bits constantly (Hamming: 2^r ≥ m + r + 1).',
          'Retransmission (ARQ): Minimal overhead on clean links, handles burst errors reliably via CRC + ACK/timeout, requires duplex feedback channel.',
        ],
      },
    ],
    examTip:
      'Give Hamming code or Reed-Solomon as the FEC example and Stop-and-Wait / Go-Back-N as the ARQ example.',
  },

  'Stop-and-Wait protocol': {
    summary:
      'Stop-and-Wait ARQ sends one data frame at a time and waits for an ACK before sending the next, using alternating 1-bit sequence numbers (0 and 1) and a retransmission timer to recover lost frames or lost ACKs.',
    sections: [
      {
        heading: '1. Operation & Efficiency',
        points: [
          'Sequence Numbers: 0 and 1 distinguish a fresh frame from a duplicate caused by a lost ACK.',
          'Timeout Recovery: Sender buffers the single transmitted frame until ACK arrives or timer expires.',
          'Limitation: Poor utilization (U = 1 / (1 + 2a)) on high bandwidth-delay links because the pipe sits idle while waiting for RTT.',
        ],
      },
    ],
    examTip:
      'Show the 4-case timeline: normal ACK, lost Frame, lost ACK (duplicate dropped cleanly via seq#), delayed ACK.',
  },

  'IEEE 802.3 frame format': {
    summary:
      'An IEEE 802.3 Ethernet frame consists of Preamble (7B), SFD (1B), Destination MAC (6B), Source MAC (6B), Length/Type (2B), Data + Padding (46–1500B), and CRC-32 FCS (4B).',
    sections: [
      {
        heading: '1. Frame Fields (64 to 1518 Bytes excluding Preamble/SFD)',
        points: [
          'Preamble (7 bytes, alternating 10101010) + SFD (1 byte, 10101011): Synchronizes receiver clocks and signals frame start.',
          'Destination & Source MAC (6 bytes each): 48-bit physical NIC addresses.',
          'Length / EtherType (2 bytes): Payload byte length (≤1500) or upper-layer protocol ID (e.g. 0x0800 for IPv4).',
          'Data + Pad (46–1500 bytes) & CRC-32 FCS (4 bytes): Ensures minimum 64-byte frame length required for CSMA/CD collision detection.',
        ],
      },
    ],
    examTip:
      'Remember Minimum Payload = 46 bytes so Total MAC Frame ≥ 6+6+2+46+4 = 64 bytes (for CSMA/CD RTT collision sensing).',
  },

  'ALOHA — Pure and Slotted (NEW)': {
    summary:
      'ALOHA is a random-access MAC protocol where stations transmit whenever frames arrive; Pure ALOHA achieves 18.4% max throughput (vulnerable time 2·Tfr), while Slotted ALOHA aligns sends to discrete slot boundaries, doubling throughput to 36.8%.',
    sections: [
      {
        heading: '1. Pure ALOHA vs Slotted ALOHA Throughput',
        formulaIds: ['cn-aloha-eff'],
        points: [
          'Pure ALOHA: Transmit anytime; if no ACK after T_p, wait random backoff. Vulnerable period = 2·T_fr (overlap at start OR end causes collision). S_max = 1/(2e) ≈ 18.4% at G = 0.5.',
          'Slotted ALOHA: Divide time into fixed T_fr slots; stations wait until next slot start. Vulnerable period halves to 1·T_fr. S_max = 1/e ≈ 36.8% at G = 1.0.',
        ],
      },
    ],
    examTip:
      'Show the vulnerable period overlap sketch (from t0−Tfr to t0+Tfr for Pure vs t0 to t0+Tfr for Slotted) alongside both equations.',
  },

  // ======================= UNIT III =======================
  'Distance Vector Routing': {
    summary:
      'Distance Vector Routing (Bellman-Ford algorithm, used in RIP) maintains a table of minimum hop/cost distances to every destination at each router and exchanges vectors periodically with direct neighbors.',
    sections: [
      {
        heading: '1. Bellman-Ford Update & Worked Example',
        diagramId: 'cn-dvr-routing',
        points: [
          'Initialization: Each router knows cost 0 to itself, link cost to immediate neighbors, and ∞ to non-neighbors.',
          'Sharing & Bellman-Ford Relax: When neighbor v sends vector D_v, router x updates D_x(y) = min_v { c(x,v) + D_v(y) } and records v as Next Hop.',
          'Count-to-Infinity Problem: Slow propagation of link failures (bad news travels slowly); mitigated via Split Horizon, Poison Reverse, and RIP max-hop = 15.',
        ],
      },
    ],
    examTip:
      'Always write the Count-to-Infinity drawback + Split Horizon fix — it converts an average 4/6 into a 6/6 essay!',
  },

  'IPv4 header format': {
    summary:
      'The IPv4 datagram header has a mandatory 20-byte fixed section (plus up to 40 bytes of options) encoding Version, HLEN, Type of Service, Total Length, Fragmentation fields, TTL, Protocol, Header Checksum, and 32-bit Source/Destination IP addresses.',
    sections: [
      {
        heading: '1. Header Diagram & Key Fields',
        diagramId: 'cn-ipv4-header',
        points: [
          'Version (4b) & HLEN (4b): Version=4; HLEN counts 32-bit words (5 × 4 = 20B minimum, max 15 × 4 = 60B).',
          'Total Length (16b): Header + payload size in bytes (max 65,535 bytes).',
          'Identification (16b) + Flags (3b: DF, MF) + Fragment Offset (13b, in 8-byte units): Controls MTU fragmentation and destination reassembly.',
          'TTL (8b): Decremented by 1 at every router hop; packet dropped (ICMP Time Exceeded) at 0 to kill routing loops.',
          'Protocol (8b) & Header Checksum (16b): Demultiplexes TCP (6), UDP (17), ICMP (1); checksum recalculates at every hop because TTL changes.',
        ],
      },
    ],
    examTip:
      'Explicitly explain why Fragment Offset is measured in units of 8 bytes (payload size of non-last fragments must be a multiple of 8).',
  },

  'IPv4 addressing and mask': {
    summary:
      'IPv4 uses 32-bit dotted-decimal addresses partitioned into Network and Host IDs by Classful boundaries (Classes A/B/C/D/E) or Classless CIDR masks (/n), enabling subnetting.',
    sections: [
      {
        heading: '1. Subnetting Formulas & Class Summary',
        formulaIds: ['cn-subnet'],
        table: {
          headers: ['Class / Mask', 'First Octet Range', 'Default Mask', 'Use'],
          rows: [
            ['Class A', '1 – 126', '255.0.0.0 (/8)', 'Massive networks (16M hosts)'],
            ['Class B', '128 – 191', '255.255.0.0 (/16)', 'Medium campuses (65K hosts)'],
            ['Class C', '192 – 223', '255.255.255.0 (/24)', 'Small LANs (254 usable hosts)'],
            ['Class D / E', '224–239 / 240–255', 'Multicast / Reserved', 'Group streaming & R&D'],
          ],
        },
      },
    ],
    examTip:
      'Remember bitwise AND of IP & Subnet Mask gives the Network Address, and all-1 host bits give Broadcast Address.',
  },

  'IPv6 vs IPv4': {
    summary:
      'IPv6 expands address size from 32 bits (IPv4, ~4.3B addresses) to 128 bits (~3.4×10^38 hex addresses), introduces a streamlined fixed 40-byte header with no header checksum or router fragmentation, and natively mandates IPSec & SLAAC.',
    sections: [
      {
        heading: '1. Complete Comparison Table',
        table: {
          headers: ['Parameter', 'IPv4', 'IPv6'],
          rows: [
            ['Address Size & Format', '32-bit dotted decimal', '128-bit colon-hex (e.g. 2001:db8::1)'],
            ['Header Length', 'Variable 20–60 bytes (13 fields)', 'Fixed 40 bytes (8 clean fields)'],
            ['Checksum', 'Present (recomputed every hop)', 'Removed (handled by Link & TCP/UDP)'],
            ['Fragmentation', 'Done by source AND routers', 'Source host only (Path MTU Discovery)'],
            ['Broadcast vs Anycast', 'Uses Broadcast + ARP', 'No Broadcast — uses Multicast/NDP & Anycast'],
            ['Security', 'Optional IPSec', 'Built-in IPSec support'],
          ],
        },
      },
    ],
    examTip:
      'Highlight header simplification (40B fixed + Extension Headers chained via Next Header) — fastest router forwarding benefit of IPv6.',
  },

  'Border Gateway Protocol (BGP)': {
    summary:
      'BGP is the Exterior Gateway Protocol (EGP) that exchanges reachability and AS-PATH vector information over TCP port 179 between Autonomous Systems (ASes) to form the global Internet routing backbone.',
    sections: [
      {
        heading: '1. Path-Vector Mechanism & Policy Routing',
        points: [
          'Path Vector with AS-PATH: Each route carries the full ordered list of traversed Autonomous System numbers (ASNs); a router drops any announcement containing its own ASN (guaranteed loop freedom!).',
          'eBGP vs iBGP: eBGP runs between neighboring ASes (different organizations); iBGP distributes learned external routes inside one AS.',
          'Policy-Driven: Prefers commercial agreements (customer > peer > provider) via LOCAL_PREF, AS-PATH length, MED rather than raw hop count.',
        ],
      },
    ],
    examTip:
      'Highlight TCP port 179 reliability and how AS-PATH prevents routing loops across competing ISPs.',
  },

  'Bridge vs Router': {
    summary:
      'A Bridge operates at Data Link Layer (Layer 2) forwarding frames by MAC address within a single subnet/broadcast domain, whereas a Router operates at Network Layer (Layer 3) forwarding IP packets across different subnets and stopping broadcasts.',
    sections: [
      {
        heading: '1. Layer-2 Bridge vs Layer-3 Router',
        table: {
          headers: ['Feature', 'Bridge / L2 Switch', 'Router'],
          rows: [
            ['OSI Layer', 'Data Link (Layer 2)', 'Network (Layer 3)'],
            ['Addressing Used', '48-bit MAC Table', 'IPv4 / IPv6 Routing Table'],
            ['Broadcast Domain', 'Does NOT stop broadcasts', 'Separates broadcast domains'],
            ['Protocols', 'Spanning Tree (STP)', 'RIP, OSPF, BGP'],
          ],
        },
      },
    ],
    examTip:
      'State both collision-domain and broadcast-domain behavior — routers break up BOTH collision and broadcast domains.',
  },

  'Connection-oriented vs connectionless service': {
    summary:
      'Connection-oriented service (Virtual Circuit / TCP) establishes a stateful path or session before data exchange and guarantees in-order delivery, whereas connectionless service (Datagram / IP / UDP) routes every packet independently with zero setup overhead.',
    sections: [
      {
        heading: '1. Comparison Matrix',
        table: {
          headers: ['Property', 'Connection-Oriented', 'Connectionless'],
          rows: [
            ['Setup Phase', 'Handshake required before transfer', 'Immediate packet dispatch'],
            ['Packet Order', 'In-order arrival preserved', 'Packets may arrive out of order'],
            ['Failure Resilience', 'Route crash breaks circuit', 'Packets automatically reroute around faults'],
            ['Example Protocols', 'TCP, ATM Virtual Circuits', 'IP, UDP, ICMP'],
          ],
        },
      },
    ],
    examTip:
      'Contrast postal letters (connectionless datagram) vs telephone call setup (connection-oriented) as a crisp intuition hook.',
  },

  'ARP / RARP / BOOTP / DHCP (NEW)': {
    summary:
      'ARP maps known IP to unknown MAC; RARP maps MAC to IP via diskless server; BOOTP adds static gateway/DNS config; DHCP (DORA) dynamically leases IPs, subnet mask, gateway, and DNS over UDP ports 67/68.',
    sections: [
      {
        heading: '1. ARP Request & Reply Steps (e.g., 192.168.1.10 → 192.168.1.20)',
        points: [
          '1. Cache Miss: Host A checks local ARP table for 192.168.1.20; not found.',
          '2. Broadcast ARP Request: Host A sends Ethernet broadcast (`FF:FF:FF:FF:FF:FF`) asking "Who has 192.168.1.20? Tell 192.168.1.10 (MAC_A)".',
          '3. Unicast ARP Reply: Only Host B (.20) recognizes its IP, caches MAC_A, and sends a Unicast ARP Reply directly with MAC_B.',
        ],
      },
      {
        heading: '2. ARP vs RARP vs BOOTP vs DHCP',
        table: {
          headers: ['Protocol', 'Direction / Purpose', 'Key Mechanism'],
          rows: [
            ['ARP', 'IP → MAC (LAN)', 'Broadcast Request, Unicast Reply; cached locally'],
            ['RARP', 'MAC → IP (obsolete)', 'Broadcast MAC; server returns static IP only (no subnet/DNS)'],
            ['BOOTP', 'MAC → IP + Boot file', 'UDP relayable across routers, still static manual table'],
            ['DHCP', 'Dynamic auto IP + config', '4-step DORA (Discover, Offer, Request, ACK) with lease timer'],
          ],
        },
      },
    ],
    examTip:
      'Remember **DORA** (Discover → Offer → Request → ACK) for DHCP and Broadcast Request + Unicast Reply for ARP!',
  },

  'ICMP — purpose, error and query messages (NEW)': {
    summary:
      'ICMP (Internet Control Message Protocol, IP Protocol 1) reports network delivery errors (Destination Unreachable, Time Exceeded, Redirect) and supports diagnostic queries (Echo Request/Reply used by ping & traceroute) because IP alone lacks error feedback.',
    sections: [
      {
        heading: '1. Error-Reporting vs Query Messages',
        points: [
          'Error-Reporting (sent back to original source IP): (a) Destination Unreachable (Type 3), (b) Source Quench (Type 4, congestion deprecated), (c) Time Exceeded (Type 11 — TTL hit 0, used by traceroute), (d) Parameter Problem (Type 12), (e) Redirection (Type 5).',
          'Query Messages (pair of Request/Reply): (a) Echo Request (Type 8) / Echo Reply (Type 0) used by `ping`, (b) Timestamp Request/Reply (Types 13/14) for RTT clock measurement.',
          'IGMP Note: While ICMP diagnoses IP delivery, IGMP manages multicast group membership between hosts and local routers.',
        ],
      },
    ],
    examTip:
      'State the rule: ICMP error messages are NEVER generated in response to another ICMP error or broadcast/multicast packets (prevents error storms).',
  },

  'Forwarding vs Routing (NEW)': {
    summary:
      'Forwarding is the local, nanosecond data-plane action of moving an arriving packet from a router input port to the matching output link via a Forwarding Table; Routing is the global control-plane process of computing shortest paths across the entire network graph.',
    sections: [
      {
        heading: '1. Router Forwarding Steps & Comparison',
        table: {
          headers: ['Aspect', 'Forwarding (Data Plane)', 'Routing (Control Plane)'],
          rows: [
            ['Scope', 'Single router (input port → output port)', 'Network-wide across all routers'],
            ['Timescale', 'Nanoseconds per packet (hardware ASIC)', 'Seconds/minutes (software OSPF/RIP/BGP)'],
            ['Table Lookup', 'Longest Prefix Match in Forwarding Table (FIB)', 'Runs Bellman-Ford or Dijkstra to build RIB/FIB'],
          ],
        },
        highlightBox:
          'How a Router Uses Its Table: Extract Destination IP → perform Longest Prefix Match against Forwarding Table prefixes → decrement TTL & recompute IP checksum → send out matched interface with next-hop MAC via ARP.',
      },
    ],
    examTip:
      'Use the highway driving analogy: Routing = planning the entire road map before starting; Forwarding = steering through each single intersection!',
  },

  'Routing — process and definition (NEW)': {
    summary:
      'Routing is the network-layer process of discovering optimal paths from source to destination across interconnected subnets, categorized into Static vs Dynamic and Intradomain (RIP/OSPF) vs Interdomain (BGP) Unicast Routing.',
    sections: [
      {
        heading: '1. Classification of Unicast Routing Protocols',
        points: [
          'Static Routing: Manually configured fixed routes (low overhead, no auto-failover).',
          'Dynamic Routing: Adapts automatically to link failures and topology updates.',
          'IGP (Interior Gateway): Distance Vector (RIP — Bellman-Ford, hop limit 15) and Link State (OSPF — Dijkstra shortest path tree, fast convergence).',
          'EGP (Exterior Gateway): Path Vector (BGP — routes between independent Autonomous Systems via AS-PATH policies).',
        ],
      },
    ],
    examTip:
      'Keep Distance Vector (RIP), Link State (OSPF), and Path Vector (BGP) mapped cleanly in a 3-line summary.',
  },

  'Tunnelling (NEW)': {
    summary:
      'Tunneling encapsulates packets of one network protocol (e.g., IPv6 or private VPN payload) inside the payload of another carrier protocol (e.g., IPv4) to cross incompatible intermediate networks transparently.',
    sections: [
      {
        heading: '1. Encapsulation & Use Cases',
        points: [
          'Mechanism: Edge router wraps [IPv6 Header + Payload] inside a new [IPv4 Header] (`Protocol = 41`); intermediate IPv4 routers forward it normally; destination dual-stack router decapsulates back to IPv6.',
          'Applications: IPv6-over-IPv4 migration (6to4/Teredo), IPSec VPN site-to-site encryption across public internet, and MPLS/GRE enterprise overlays.',
        ],
      },
    ],
    examTip:
      'Sketch the double-header packet `[Outer IPv4 Header | Inner IPv6 Packet]` between two boundary dual-stack routers.',
  },

  // ======================= UNIT IV =======================
  'Transport layer services / elements': {
    summary:
      'The Transport Layer provides logical end-to-end process-to-process communication across hosts via port multiplexing, segmentation/reassembly, connection control, flow control, and congestion control.',
    sections: [
      {
        heading: '1. Core Services & Elements',
        diagramId: 'cn-tcp-3way',
        points: [
          'Process-to-Process Multiplexing: Uses 16-bit source/destination ports (0–65535) to deliver segments to the exact application socket.',
          'Addressing & Connection Establishment: Uses TSAP/Sockets (`IP:Port`) and TCP 3-Way Handshake (`SYN`, `SYN+ACK`, `ACK`) for reliable state initialization.',
          'Flow & Error Control: Sliding window ensures fast sender never overflows slow receiver; sequence numbers + ACKs + CRC checksums recover lost or duplicated bytes.',
          'Connection Release: Asymmetric abort or clean symmetric 4-way `FIN / ACK` exchange avoids half-open hung sockets.',
        ],
      },
    ],
    examTip:
      'Pair the 5 transport services with the TCP 3-Way Handshake timeline diagram for effortless 6–12 mark structure.',
  },

  'Socket system calls and socket programming': {
    summary:
      'Berkeley Socket API enables network programs to communicate using POSIX system calls: Server follows `socket() → bind() → listen() → accept() → read()/write() → close()`, while Client follows `socket() → connect() → write()/read() → close()`.',
    sections: [
      {
        heading: '1. Elementary TCP Socket Call Sequence',
        points: [
          '`socket(AF_INET, SOCK_STREAM, 0)`: Allocates an endpoint descriptor (`SOCK_STREAM` = TCP; `SOCK_DGRAM` = UDP).',
          '`bind(sockfd, &servaddr, sizeof(servaddr))`: Binds socket to local IP and well-known port (server).',
          '`listen(sockfd, backlog)`: Converts active TCP socket into passive listening socket with pending connection queue.',
          '`accept(sockfd, &cliaddr, &len)`: Extracts next completed 3-way handshake connection and returns new connected fd.',
          '`connect(sockfd, &servaddr, sizeof(servaddr))`: Initiates client TCP 3-way handshake to server IP:Port.',
          'UDP Note (DNS Client): Calls `socket(AF_INET, SOCK_DGRAM, 0)` followed by `sendto()` and `recvfrom()` without `listen()` or `accept()`.',
        ],
      },
      {
        heading: '2. Advanced Calls & Structures (`sockaddr` vs `sockaddr_in`)',
        points: [
          '`setsockopt()` / `getsockopt()`: Configures socket options such as `SO_REUSEADDR` (allows instant server restart on bound port) or timeouts.',
          '`sockaddr` vs `sockaddr_in`: `struct sockaddr` is the generic 16-byte address container (`sa_family`, `sa_data[14]`) expected by `bind/connect`; `struct sockaddr_in` is the IPv4-specific layout with separate `sin_family`, `sin_port` (`htons()`), and `sin_addr` fields cast to `(struct sockaddr*)`.',
        ],
      },
    ],
    examTip:
      'Draw the parallel Client vertical flow vs Server vertical flow boxes connected by `connect() ↔ accept()` and `send() ↔ recv()`.',
  },

  'Connection-less concurrent server': {
    summary:
      'A connectionless UDP concurrent server avoids `accept()` and processes datagrams arriving via `recvfrom()`, spawning a child process (`fork()`) or thread per request when processing takes longer than simple lookup, sending responses back via `sendto()`.',
    sections: [
      {
        heading: '1. Execution Flow & Trade-Off',
        points: [
          'Flow: `socket(AF_INET, SOCK_DGRAM, 0)` → `bind(port)` → loop `recvfrom(sockfd, buf, &cliaddr, &len)` → spawn worker (`fork`/thread) with `buf` & `cliaddr` → worker executes `sendto()` → closes/exits.',
          'Why UDP Needs Care: UDP datagrams are independent; child/parent share the single `sockfd`, so short iterative servers handle tiny queries directly while long-running handlers spawn children.',
        ],
      },
    ],
    examTip:
      'Contrast Iterative UDP (single loop `recvfrom → process → sendto`) vs Concurrent UDP (`fork()` worker on heavy request).',
  },

  'UDP and TCP vs UDP (headers)': {
    summary:
      'TCP is connection-oriented, reliable, byte-stream oriented with congestion & flow control (20B header), whereas UDP is lightweight, connectionless, unreliable message datagram delivery (8B header) ideal for DNS, DHCP, and real-time voice/video.',
    sections: [
      {
        heading: '1. TCP vs UDP Comparison Table',
        table: {
          headers: ['Feature', 'TCP (Transmission Control)', 'UDP (User Datagram)'],
          rows: [
            ['Connection', 'Connection-oriented (3-way handshake)', 'Connectionless (0 handshake)'],
            ['Header Overhead', '20–60 bytes (Seq, Ack, Flags, Window)', '8 bytes fixed (SrcPort, DstPort, Len, Cksum)'],
            ['Reliability & Order', 'ACKs, timeouts, ordered byte stream', 'Best-effort; no ACK, no reorder'],
            ['Flow & Congestion', 'Sliding Window + AIMD/Slow Start', 'None — sends at application speed'],
            ['Use Cases', 'HTTP/S, FTP, SMTP, SSH', 'DNS, DHCP, VoIP, Gaming, Live Video'],
          ],
        },
      },
    ],
    examTip:
      'Sketch the 4-field 8-byte UDP header (Src Port 16b, Dst Port 16b, Length 16b, Checksum 16b) whenever UDP header is asked!',
  },

  'TCP sliding window — flow control': {
    summary:
      'TCP uses a byte-level sliding window where the receiver advertises free buffer space (`rwnd` / Window Size field in every ACK) so the sender never overflows the receiver buffer.',
    sections: [
      {
        heading: '1. Sliding Window Operation & Throughput',
        formulaIds: ['cn-tcp-throughput'],
        points: [
          'Three Window Pointer Regions: Bytes Sent & ACKed (left of window), Bytes Sent but UnACKed + Usable Window (inside window), Bytes Outside Window (blocked).',
          'Dynamic Resizing: As the receiver application reads data, the right window edge slides forward; if receiver buffer fills (`rwnd = 0`), sender pauses and sends periodic Window Probes.',
        ],
      },
    ],
    examTip:
      'Distinguish clearly: Flow control (`rwnd`) protects a single slow RECEIVER; Congestion control (`cwnd`) protects the shared NETWORK!',
  },

  'Process-to-process delivery and TCP features (NEW)': {
    summary:
      'Network layer stops at host-to-host IP delivery, whereas Transport layer achieves true process-to-process delivery via Ephemeral & Well-Known Socket Port numbers (`IP:Port`), backed by TCP stream buffering, full-duplex transfer, and piggybacked ACKs.',
    sections: [
      {
        heading: '1. Key TCP & Process Delivery Features',
        points: [
          'Port Number Ranges: Well-known (0–1023: HTTP 80, DNS 53, SMTP 25), Registered (1024–49151), Dynamic/Ephemeral client ports (49152–65535).',
          'TCP Features: Full-duplex reliable byte stream, Sequence/ACK numbering per byte, Cumulative & selective ACKs, MSS negotiation, Urgent/Push flags, Flow & Congestion control.',
        ],
      },
    ],
    examTip:
      'Write the Client Ephemeral Port vs Server Well-Known Port tuple (`192.168.1.5:51420 ↔ 142.250.190.14:443`) to anchor Multiplexing cleanly.',
  },

  'QoS — parameters and improvement techniques (NEW)': {
    summary:
      'Quality of Service (QoS) guarantees predictable network delivery using four metrics — Reliability, Delay, Jitter, and Bandwidth — enforced via FIFO/Priority/Weighted Fair Queueing, Traffic Shaping (Leaky & Token Bucket), and RSVP/DiffServ.',
    sections: [
      {
        heading: '1. QoS Parameters & Shaping Techniques',
        points: [
          'Four Metrics: Reliability (zero loss), Delay (latency), Jitter (variation in packet arrival times — fatal for VoIP), and Bandwidth (minimum throughput).',
          'Scheduling: Priority Queueing (voice before bulk FTP) and Weighted Fair Queueing (prevents starvation via round-robin weights).',
          'Traffic Shaping: Leaky Bucket smooths bursty input into constant-rate output; Token Bucket allows controlled short bursts at accumulated token speed.',
        ],
      },
    ],
    examTip:
      'Contrast Leaky Bucket (constant smoothed rate, drops overflow) vs Token Bucket (permits bursts if tokens accumulated) — frequent 6M distinction!',
  },

  'Congestion control in TCP (NEW)': {
    summary:
      'TCP Congestion Control prevents network collapse using a congestion window (`cwnd`) governed by Slow Start (exponential growth to `ssthresh`), Congestion Avoidance (AIMD linear growth), and Fast Retransmit / Fast Recovery on triple duplicate ACKs.',
    sections: [
      {
        heading: '1. Three Phases + Effective Window',
        formulaIds: ['cn-tcp-throughput'],
        points: [
          'Effective Window: Sender limits unacked bytes to `min(cwnd, rwnd)`.',
          'Phase 1 — Slow Start: Starts at `cwnd = 1 MSS` and doubles every RTT (+1 MSS per ACK) until reaching threshold `ssthresh`.',
          'Phase 2 — Congestion Avoidance (AIMD): Beyond `ssthresh`, `cwnd` grows linearly (+1 MSS per RTT) to gently probe capacity.',
          'Phase 3 — Congestion Detection: On Timeout (severe), set `ssthresh = cwnd/2`, reset `cwnd = 1 MSS`. On 3 Duplicate ACKs (Fast Recovery, mild), set `ssthresh = cwnd/2`, `cwnd = ssthresh` directly without resetting to 1.',
        ],
      },
    ],
    examTip:
      'Draw the sawtooth `cwnd vs RTT` curve labeling Slow Start, `ssthresh`, Linear AIMD, 3-Dup-ACK drop to half, and Timeout drop to 1.',
  },

  'Data traffic (NEW)': {
    summary:
      'Data traffic describes the volume and arrival profile of packets flowing over a network over time, characterized across three common profiles — Constant Bit Rate (CBR), Variable Bit Rate (VBR), and Bursty Traffic.',
    sections: [
      {
        heading: '1. Three Traffic Profiles',
        points: [
          'Constant Bit Rate (CBR): Fixed steady rate with uniform packet spacing (e.g., uncompressed voice / leased video).',
          'Variable Bit Rate (VBR): Bit rate changes smoothly over time (compressed video/MPEG streaming).',
          'Bursty Traffic: Silent idle gaps interrupted by sudden high-speed peaks (web browsing, email, file clicks) measured by Peak/Average ratio.',
        ],
      },
    ],
    examTip:
      'Add one sentence linking Traffic Descriptors (Average Rate, Peak Rate, Max Burst Size) to QoS traffic shaping!',
  },

  // ======================= UNIT V =======================
  'DNS and IP address': {
    summary:
      'DNS (Domain Name System, UDP/TCP port 53) translates human-readable hierarchical domain names (like `www.lords.ac.in`) into numeric IP addresses (`192.0.2.10`) so hosts can route packets over IP.',
    sections: [
      {
        heading: '1. Why DNS Maps Names to IP',
        points: [
          'Human Memory vs Router Hardware: Humans remember domain names easily while routers require fixed-length 32-bit/128-bit binary IP addresses.',
          'Decoupling: Web servers can move to a new hosting IP without changing the public domain URL.',
        ],
      },
    ],
    examTip:
      'State UDP 53 for standard name queries and TCP 53 for zone transfers / responses > 512 bytes.',
  },

  'SMTP addressing': {
    summary:
      'SMTP (Simple Mail Transfer Protocol, TCP port 25/587) is a push protocol using two-part addressing (`local-part@domain-name`) to transfer email from client MUA to sender MTA and across to recipient MTA.',
    sections: [
      {
        heading: '1. Addressing Format & Push Stages',
        points: [
          'Two-Part Address: `username@domain` — DNS MX record resolves `@domain` to recipient mail server IP; mail server uses `username` to drop mail into local mailbox spool.',
          'Commands: Uses ASCII commands `HELO/EHLO`, `MAIL FROM:`, `RCPT TO:`, `DATA`, and `QUIT` over TCP.',
        ],
      },
    ],
    examTip:
      'Clarify: SMTP is a PUSH protocol (sender → recipient server); POP3/IMAP are PULL protocols (recipient user → recipient mailbox)!',
  },

  'POP3 — importance': {
    summary:
      'POP3 (Post Office Protocol v3, TCP port 110) is a simple Mail Access (pull) protocol allowing a recipient email client to authenticate, list, and download messages from their mail server mailbox for offline reading.',
    sections: [
      {
        heading: '1. POP3 Modes & Importance',
        points: [
          'Pull Access: Works alongside SMTP (since SMTP only delivers to always-on mail servers, not intermittent user laptops/phones).',
          'Modes: Delete Mode (removes server copy after download for single-PC privacy) vs Keep Mode (leaves copy on server).',
        ],
      },
    ],
    examTip:
      'Write TCP port 110 (POP3S = 995) and highlight offline local-download strength vs IMAP server synchronization.',
  },

  'Peer-to-Peer networks; POP3 vs IMAP': {
    summary:
      'Peer-to-Peer (P2P) networks share files/services directly among symmetric peer nodes without always-on central servers, while POP3 downloads email for offline single-device access compared to IMAP4 which keeps synchronized server folders across multiple devices.',
    sections: [
      {
        heading: '1. POP3 vs IMAP Comparison',
        table: {
          headers: ['Feature', 'POP3 (Port 110)', 'IMAP4 (Port 143)'],
          rows: [
            ['Storage Model', 'Downloads to device; often deletes from server', 'Keeps all mail & folders synced on server'],
            ['Multi-Device Use', 'Poor (phone & laptop go out of sync)', 'Ideal (phone, laptop, webmail match live)'],
            ['Partial Fetch', 'Must download entire message + attachments', 'Fetches headers first or message body on demand'],
          ],
        },
      },
      {
        heading: '2. Peer-to-Peer (P2P) Architecture Notes',
        points: [
          'Self-Scalability: Each downloading peer also uploads chunks (e.g., BitTorrent), so aggregate upload capacity scales automatically with demand.',
          'Chord / DHT: Structured P2P hashes keys into a circular identifier ring for O(log N) lookup without central directories.',
        ],
      },
    ],
    examTip:
      'Highlight P2P Self-Scaling upload bandwidth vs Client-Server bottleneck for a high-scoring Unit V comparison.',
  },

  'HTTP vs FTP': {
    summary:
      'HTTP (port 80/443) transfers web hypermedia pages over a single stateless TCP connection, whereas FTP (ports 20 & 21) uses a stateful two-connection architecture separating out-of-band commands (port 21) from file data transfer (port 20).',
    sections: [
      {
        heading: '1. Complete Comparison Table',
        table: {
          headers: ['Dimension', 'HTTP', 'FTP'],
          rows: [
            ['TCP Connections', 'Single connection (in-band control + data)', 'Dual connections: Control (21) + Data (20)'],
            ['Statefulness', 'Stateless (needs cookies/sessions)', 'Stateful (tracks current directory & login)'],
            ['Persistence', 'Persistent (HTTP/1.1 keep-alive) or Non-persistent', 'Control connection stays open across transfers'],
            ['Primary Purpose', 'Hypertext web pages & REST APIs', 'Dedicated large-file upload & download'],
          ],
        },
      },
    ],
    examTip:
      'Explicitly emphasize FTP out-of-band signaling (`Port 21 Control` stays open while `Port 20 Data` opens/closes per file)!',
  },

  'WWW architecture': {
    summary:
      'The World Wide Web (WWW) follows a distributed Client-Server architecture combining URL naming, HTTP communication, HTML document structure, Web Browsers, Proxy Caches, and Web Servers.',
    sections: [
      {
        heading: '1. Components & Request Lifecycle',
        points: [
          'Web Client (Browser): Controller + Protocol Handlers + HTML/JS/CSS Interpreter rendering DOM to screen.',
          'URL Structure: `protocol://host:port/path` (e.g. `https://lords.ac.in:443/exam`).',
          'Static vs Dynamic vs Active Docs: Static HTML pages stored prebuilt on server; Dynamic pages generated server-side (Node/PHP/API); Active pages execute code client-side (JavaScript/WebAssembly).',
        ],
      },
    ],
    examTip:
      'Draw the 3-tier Browser ↔ DNS Server / Proxy Cache ↔ Origin Web Server flow diagram for neat full-mark presentation.',
  },

  'Email system — architecture and working (NEW)': {
    summary:
      'Internet Email uses three components — User Agent (UA), Mail Transfer Agent (MTA via SMTP), and Mail Access Agent (MAA via POP3/IMAP) — enabling asynchronous store-and-forward delivery even when sender and receiver are never online together.',
    sections: [
      {
        heading: '1. End-to-End Architecture',
        points: [
          '1. Composition: Alice composes email in User Agent (Gmail/Outlook) which pushes mail to Alice’s local MTA over SMTP (TCP 587).',
          '2. Relay Transfer (MTA → MTA): Alice’s MTA queries DNS MX record for Bob’s domain and opens SMTP (TCP 25) to push to Bob’s mail server spool.',
          '3. Mailbox Storage & Pull (MAA): Bob’s MUA later pulls queued mail from Bob’s mailbox using POP3 (TCP 110) or IMAP4 (TCP 143).',
          'MIME Extension: Encodes binary attachments, images, audio, and UTF-8 headers safely into 7-bit ASCII for SMTP transport.',
        ],
      },
    ],
    examTip:
      'Always include **UA → (SMTP) → Sender MTA → (SMTP) → Receiver MTA → (POP3/IMAP) → Receiver UA** diagram!',
  },

  'DNS — working and resolution (NEW)': {
    summary:
      'DNS resolves domain names across a tree of Root, Top-Level Domain (.com/.in), and Authoritative servers using either Recursive queries (resolver does all hops) or Iterative queries (each server returns the best referral until answered).',
    sections: [
      {
        heading: '1. Recursive vs Iterative Resolution & DNS Caching',
        points: [
          'Recursive Query: Client asks Local ISP Resolver once; resolver chases Root → TLD → Authoritative and returns final IP (shields client complexity; places workload on resolver).',
          'Iterative Query: Local Resolver asks Root ("Ask .com TLD"), then asks TLD ("Ask example.com Authoritative"), receiving referrals directly at each step.',
          'Root → TLD → Authoritative Hierarchy: Root DNS (13 root server clusters) → TLD (`.org`, `.edu`, `.in`) → Authoritative domain NS owning exact A/AAAA/MX records.',
          'DNS Caching & Issues: Resolvers cache results for TTL seconds to slash latency (~90% hits), but long TTL causes stale IP pointers after server migrations, and cache poisoning attacks require DNSSEC validation.',
        ],
      },
    ],
    examTip:
      'Draw the 8-arrow lookup diagram (Client 1→ Local Resolver 2→ Root 3← 4→ TLD 5← 6→ Auth 7← 8→ Client) distinguishing Recursive 1/8 vs Iterative 2–7!',
  },

  'Socket shorts — port, bind, setsockopt, sockaddr (NEW)': {
    summary:
      'Concise 2M socket primitives: ports identify target applications; `bind()` attaches a socket to a local IP:Port; `setsockopt()` configures options like `SO_REUSEADDR`; `sockaddr` vs `sockaddr_in` provide generic vs IPv4 address structs.',
    sections: [
      {
        heading: '1. Rapid-Fire Definitions',
        points: [
          '`socket()` & `bind()`: `socket()` creates kernel fd; `bind()` assigns concrete local IP (`INADDR_ANY`) + port number so clients can reach the server.',
          '`setsockopt(sockfd, SOL_SOCKET, SO_REUSEADDR, &opt, sizeof(opt))`: Allows reusing a local port stuck in TCP `TIME_WAIT` immediately after server restart.',
          '`sockaddr` vs `sockaddr_in`: `sockaddr` is generic polymorphic argument type; `sockaddr_in` cleanly separates `sin_family = AF_INET`, `sin_port = htons(8080)`, `sin_addr.s_addr`.',
        ],
      },
    ],
    examTip:
      'Include the actual 2-line C snippet showing `int opt = 1; setsockopt(fd, SOL_SOCKET, SO_REUSEADDR, &opt, sizeof(opt));`!',
  },

  'Network goals, Data Link services, and Types of Errors': {
    summary:
      'Computer networks deliver resource sharing, high reliability, scalability, and cost reduction; Data Link Layer transforms raw physical bits into reliable hop-to-hop frames using framing, flow control, error detection, and MAC addressing; Transmission errors occur as Single-Bit or Burst errors.',
    sections: [
      {
        heading: '1. Goals, Services & Error Classification',
        points: [
          'Goals of Computer Networks: Resource sharing (printers, storage, compute), High Reliability (redundant links), Scalability, Security, and High-Speed Communication.',
          'Services of Data Link Layer: Framing (encapsulating datagrams with Start/End delimiters & MAC header), Physical Addressing, Flow Control (pacing sender), Error Control (CRC/Checksum + ARQ), and Access Control (CSMA/CD, ALOHA).',
          'Types of Errors: (a) Single-Bit Error — exactly one bit changes in a data unit; (b) Burst Error — two or more bits flip between first and last corrupted bit (more common due to noise pulses lasting multiple bit periods).',
        ],
      },
    ],
    examTip:
      'For Burst Error length, measure from the FIRST corrupted bit to the LAST corrupted bit (even if middle bits happen to be unchanged).',
  },

  'Cryptography — RSA Algorithm & Digital Signatures': {
    summary:
      'RSA is an asymmetric public-key cryptosystem based on prime-factorization hardness (`e·d ≡ 1 mod φ(n)`), while Digital Signatures sign a message hash with the sender private key (`Sign = H(M)^d mod n`) to guarantee authentication, integrity, and non-repudiation.',
    sections: [
      {
        heading: '1. RSA Key Generation, Encryption & Digital Signature Flow',
        points: [
          'RSA Key Setup: Pick primes p, q → `n = p·q`, `φ(n) = (p−1)(q−1)` → choose public `e` coprime to `φ(n)` → compute private `d = e⁻¹ mod φ(n)`.',
          'Encryption & Decryption: Ciphertext `C = M^e mod n`; Plaintext `M = C^d mod n` (Symmetric Confidentiality using Receiver Public Key).',
          'Digital Signatures: Sender computes digest `h = SHA-256(M)` and signs `S = h^d_sender mod n`. Receiver verifies `h == S^e_sender mod n` (proves sender identity + tamper protection + non-repudiation).',
        ],
      },
    ],
    examTip:
      'State the direction rule clearly: Encryption locks with Receiver PUBLIC key; Digital Signature locks with Sender PRIVATE key!',
  },
};

export function resolveCnAnswer(question: string, matchedTopic: string | null, unit: string, marks: number): AnswerSpec {
  if (matchedTopic && CN_ANSWERS[matchedTopic]) {
    return CN_ANSWERS[matchedTopic];
  }

  const ql = question.toLowerCase();
  const routes: Array<[string[], string]> = [
    [['tcp/ip', 'tcp ip'], 'TCP/IP reference model'],
    [['osi', '7 layer', 'layers of the osi'], 'OSI reference model'],
    [['layered', 'protocols and standards', 'why use'], 'Layered protocols — why use them'],
    [['transmission media', 'guided', 'unguided', 'fiber', 'coaxial'], 'Transmission media — guided vs unguided'],
    [['topology', 'topologies', 'cable links', 'mesh'], 'Topologies — cable links for n devices'],
    [['multipoint', 'point-to-point'], 'Multipoint vs point-to-point connection'],
    [['multiplexing', 'fdm', 'wdm', 'tdm'], 'Multiplexing — FDM, WDM, Synchronous and Statistical TDM'],
    [['logical and physical addressing'], 'Logical and Physical Addressing'],
    [['csma'], 'CSMA / CSMA-CD'],
    [['crc', '1101011011', 'generator polynomial'], 'CRC — numerical'],
    [['go-back-n', 'go back n'], 'Go-Back-N ARQ'],
    [['checksum'], 'Checksum'],
    [['bit stuffing', 'framing'], 'Bit stuffing'],
    [['fec', 'error correction', 'retransmission'], 'Error correction — FEC vs retransmission'],
    [['stop-and-wait', 'stop and wait'], 'Stop-and-Wait protocol'],
    [['802.3', 'ethernet frame'], 'IEEE 802.3 frame format'],
    [['aloha'], 'ALOHA — Pure and Slotted (NEW)'],
    [['distance vector'], 'Distance Vector Routing'],
    [['ipv4 header', 'fragmentation field'], 'IPv4 header format'],
    [['logical addressing', 'ipv4 address', 'subnet', 'mask'], 'IPv4 addressing and mask'],
    [['ipv6'], 'IPv6 vs IPv4'],
    [['bgp', 'border gateway'], 'Border Gateway Protocol (BGP)'],
    [['bridge', 'router'], 'Bridge vs Router'],
    [['connection-oriented', 'connectionless'], 'Connection-oriented vs connectionless service'],
    [['arp', 'rarp', 'bootp', 'dhcp', '192.168.1'], 'ARP / RARP / BOOTP / DHCP (NEW)'],
    [['icmp', 'igmp'], 'ICMP — purpose, error and query messages (NEW)'],
    [['forwarding'], 'Forwarding vs Routing (NEW)'],
    [['unicast routing', 'routing'], 'Routing — process and definition (NEW)'],
    [['tunnel'], 'Tunnelling (NEW)'],
    [['transport layer services', 'services provided by the transport'], 'Transport layer services / elements'],
    [['concurrent server', 'connection-less'], 'Connection-less concurrent server'],
    [['tcp and udp', 'tcp vs udp', 'differentiate tcp and udp', 'udp'], 'UDP and TCP vs UDP (headers)'],
    [['sliding window', 'flow control'], 'TCP sliding window — flow control'],
    [['process-to-process', 'tcp features'], 'Process-to-process delivery and TCP features (NEW)'],
    [['qos', 'leaky bucket', 'token bucket'], 'QoS — parameters and improvement techniques (NEW)'],
    [['congestion control'], 'Congestion control in TCP (NEW)'],
    [['data traffic'], 'Data traffic (NEW)'],
    [['socket', 'setsockopt', 'sockaddr', 'client-server', 'dns client'], 'Socket system calls and socket programming'],
    [['smtp'], 'SMTP addressing'],
    [['pop3', 'imap', 'peer-to-peer', 'p2p'], 'Peer-to-Peer networks; POP3 vs IMAP'],
    [['http', 'ftp'], 'HTTP vs FTP'],
    [['www'], 'WWW architecture'],
    [['email'], 'Email system — architecture and working (NEW)'],
    [['recursive', 'iterative', 'dns resolution', 'dns caching'], 'DNS — working and resolution (NEW)'],
    [['dns'], 'DNS and IP address'],
    [['goals of network', 'types of error', 'services of the data link', 'services / functions of data link'], 'Network goals, Data Link services, and Types of Errors'],
    [['rsa', 'digital signature'], 'Cryptography — RSA Algorithm & Digital Signatures'],
  ];

  for (const [kws, target] of routes) {
    if (kws.some((kw) => ql.includes(kw)) && CN_ANSWERS[target]) {
      return CN_ANSWERS[target];
    }
  }

  return {
    summary: `Structured exam answer for "${question}" (${unit}, ${marks} Marks) aligned with Computer Networks (LR24).`,
    sections: [
      {
        heading: '1. Core Concept & Protocol Operation',
        paragraph: `Begin with a clear definition, state which OSI/TCP-IP layer handles this mechanism, and describe packet/frame flow cleanly step-by-step.`,
      },
      {
        heading: '2. Key Exam Points',
        points: [
          'Format / Addressing: Specify exact header fields, port numbers, or control messages involved.',
          'Diagram / Flow: Sketch sender-receiver interaction or protocol stack block diagram.',
          'Advantage vs Limitation: Note reliability, overhead, or scalability trade-offs.',
        ],
      },
    ],
    examTip: `Pair a clean layer/packet diagram with exact protocol ports or PDU names for full ${marks}M credit.`,
  };
}
