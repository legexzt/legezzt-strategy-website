import React from 'react';
import { BefaDiagramSvg } from './BefaDiagramSvg';

interface Props {
  diagramId: string;
}

export const SubjectDiagramSvg: React.FC<Props> = ({ diagramId }) => {
  switch (diagramId) {
    // ================= AI DIAGRAMS =================
    case 'ai-agent-architecture':
      return (
        <svg viewBox="0 0 640 240" className="diagram-svg" role="img" aria-label="Intelligent Agent Architecture">
          <rect x="0" y="0" width="640" height="240" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <rect x="30" y="66" width="160" height="108" rx="12" fill="rgba(255,184,77,0.12)" stroke="#ffb84d" />
          <text x="110" y="114" fill="#ffb84d" fontSize="14" fontWeight="800" textAnchor="middle">ENVIRONMENT</text>
          <text x="110" y="135" fill="#dce3ea" fontSize="10.5" textAnchor="middle">States &amp; Events</text>

          <rect x="270" y="28" width="330" height="184" rx="14" fill="rgba(0,245,155,0.08)" stroke="#00f59b" />
          <text x="435" y="52" fill="#00f59b" fontSize="13" fontWeight="800" textAnchor="middle">INTELLIGENT AGENT</text>

          <rect x="300" y="68" width="115" height="44" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" />
          <text x="357" y="94" fill="#f3f6fa" fontSize="11.5" fontWeight="700" textAnchor="middle">Sensors</text>

          <rect x="448" y="68" width="128" height="114" rx="10" fill="rgba(0,245,155,0.14)" stroke="#00f59b" />
          <text x="512" y="112" fill="#f3f6fa" fontSize="12" fontWeight="800" textAnchor="middle">Agent Program</text>
          <text x="512" y="130" fill="#dce3ea" fontSize="10" textAnchor="middle">f: Percept* → Action</text>
          <text x="512" y="148" fill="#9aa6b4" fontSize="9.5" textAnchor="middle">(PEAS Mapping)</text>

          <rect x="300" y="138" width="115" height="44" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" />
          <text x="357" y="164" fill="#f3f6fa" fontSize="11.5" fontWeight="700" textAnchor="middle">Actuators</text>

          {/* Arrows */}
          <line x1="192" y1="90" x2="296" y2="90" stroke="#00f59b" strokeWidth="2.4" />
          <text x="244" y="81" fill="#00f59b" fontSize="10.5" fontWeight="700" textAnchor="middle">Percepts</text>
          <line x1="415" y1="90" x2="446" y2="90" stroke="#00f59b" strokeWidth="2" />
          <line x1="446" y1="160" x2="415" y2="160" stroke="#ffb84d" strokeWidth="2" />
          <line x1="298" y1="160" x2="194" y2="160" stroke="#ffb84d" strokeWidth="2.4" />
          <text x="244" y="178" fill="#ffb84d" fontSize="10.5" fontWeight="700" textAnchor="middle">Actions</text>
        </svg>
      );

    case 'ai-astar-graph':
      return (
        <svg viewBox="0 0 640 235" className="diagram-svg" role="img" aria-label="A* Search Weighted Graph Example">
          <rect x="0" y="0" width="640" height="235" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <g stroke="rgba(255,255,255,0.22)" strokeWidth="2">
            <line x1="88" y1="118" x2="225" y2="56" />
            <line x1="88" y1="118" x2="225" y2="180" />
            <line x1="225" y1="180" x2="405" y2="180" />
            <line x1="405" y1="56" x2="545" y2="118" />
          </g>
          {/* Optimal A* Path S -> B -> D -> G */}
          <polyline points="88,118 225,56 405,56 545,118" fill="none" stroke="#00f59b" strokeWidth="3.2" />
          {[
            { x: 88, y: 118, id: 'S', sub: 'h=7', opt: true },
            { x: 225, y: 56, id: 'A', sub: 'g=1,h=6 → f=7', opt: true },
            { x: 225, y: 180, id: 'B', sub: 'g=4,h=4 → f=8', opt: false },
            { x: 405, y: 56, id: 'C', sub: 'g=3,h=2 → f=5', opt: true },
            { x: 405, y: 180, id: 'D', sub: 'g=7,h=3 → f=10', opt: false },
            { x: 545, y: 118, id: 'G', sub: 'Goal (f=6)', opt: true },
          ].map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r="20" fill={n.opt ? '#143c29' : '#181c24'} stroke={n.opt ? '#00f59b' : '#7d8999'} strokeWidth="2.2" />
              <text x={n.x} y={n.y + 5} fill="#f3f6fa" fontSize="13" fontWeight="800" textAnchor="middle">{n.id}</text>
              <text x={n.x} y={n.y + 34} fill={n.opt ? '#00f59b' : '#9aa6b4'} fontSize="10" fontWeight="600" textAnchor="middle">{n.sub}</text>
            </g>
          ))}
          <text x="150" y="74" fill="#ffb84d" fontSize="11" fontWeight="700">1</text>
          <text x="315" y="47" fill="#ffb84d" fontSize="11" fontWeight="700">2</text>
          <text x="480" y="74" fill="#ffb84d" fontSize="11" fontWeight="700">3</text>
          <text x="150" y="164" fill="#9aa6b4" fontSize="11">4</text>
          <text x="315" y="172" fill="#9aa6b4" fontSize="11">3</text>
        </svg>
      );

    case 'ai-alpha-beta-tree':
      return (
        <svg viewBox="0 0 640 240" className="diagram-svg" role="img" aria-label="Minimax with Alpha-Beta Pruning Tree">
          <rect x="0" y="0" width="640" height="240" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <text x="26" y="34" fill="#00f59b" fontSize="11.5" fontWeight="700">MAX (Root)</text>
          <text x="26" y="114" fill="#ffb84d" fontSize="11.5" fontWeight="700">MIN Level</text>
          <text x="26" y="196" fill="#dce3ea" fontSize="11.5" fontWeight="700">Leaf Values</text>

          <line x1="320" y1="48" x2="195" y2="108" stroke="#00f59b" strokeWidth="2.5" />
          <line x1="320" y1="48" x2="455" y2="108" stroke="#ff5c7c" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="195" y1="126" x2="145" y2="184" stroke="#dce3ea" strokeWidth="1.6" />
          <line x1="195" y1="126" x2="245" y2="184" stroke="#dce3ea" strokeWidth="1.6" />
          <line x1="455" y1="126" x2="405" y2="184" stroke="#dce3ea" strokeWidth="1.6" />
          <line x1="455" y1="126" x2="505" y2="184" stroke="#ff5c7c" strokeWidth="2" strokeDasharray="4 4" />

          <circle cx="320" cy="36" r="18" fill="#163b2a" stroke="#00f59b" strokeWidth="2.2" />
          <text x="320" y="40" fill="#f3f6fa" fontSize="12" fontWeight="800" textAnchor="middle">3</text>
          <text x="378" y="39" fill="#00f59b" fontSize="10.5" fontWeight="700">α = 3</text>

          <circle cx="195" cy="112" r="16" fill="#2c2416" stroke="#ffb84d" strokeWidth="2" />
          <text x="195" y="116" fill="#f3f6fa" fontSize="11.5" fontWeight="700" textAnchor="middle">3</text>

          <circle cx="455" cy="112" r="16" fill="#2e1821" stroke="#ff5c7c" strokeWidth="2" />
          <text x="455" y="116" fill="#f3f6fa" fontSize="11.5" fontWeight="700" textAnchor="middle">≤ 2</text>

          {[
            { x: 145, val: '3', cut: false },
            { x: 245, val: '5', cut: false },
            { x: 405, val: '2', cut: false },
            { x: 505, val: 'X (Pruned)', cut: true },
          ].map((l) => (
            <g key={l.x}>
              <rect x={l.x - 36} y="182" width="72" height="28" rx="7" fill={l.cut ? 'rgba(255,92,124,0.16)' : 'rgba(255,255,255,0.06)'} stroke={l.cut ? '#ff5c7c' : 'rgba(255,255,255,0.2)'} />
              <text x={l.x} y="200" fill={l.cut ? '#ff5c7c' : '#f3f6fa'} fontSize="10.5" fontWeight="700" textAnchor="middle">{l.val}</text>
            </g>
          ))}
          <text x="530" y="114" fill="#ff5c7c" fontSize="10.5" fontWeight="700">Pruned: α(3) ≥ β(2)</text>
        </svg>
      );

    case 'ai-bayesian-network':
      return (
        <svg viewBox="0 0 640 230" className="diagram-svg" role="img" aria-label="Bayesian Belief Network DAG">
          <rect x="0" y="0" width="640" height="230" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <line x1="200" y1="54" x2="320" y2="112" stroke="#00f59b" strokeWidth="2" />
          <line x1="440" y1="54" x2="320" y2="112" stroke="#00f59b" strokeWidth="2" />
          <line x1="320" y1="128" x2="210" y2="184" stroke="#ffb84d" strokeWidth="2" />
          <line x1="320" y1="128" x2="430" y2="184" stroke="#ffb84d" strokeWidth="2" />
          {[
            { x: 200, y: 46, t: 'Burglary (B)', c: '#00f59b' },
            { x: 440, y: 46, t: 'Earthquake (E)', c: '#00f59b' },
            { x: 320, y: 118, t: 'Alarm (A) | P(A|B,E)', c: '#ffb84d' },
            { x: 210, y: 192, t: 'JohnCalls | P(J|A)', c: '#dce3ea' },
            { x: 430, y: 192, t: 'MaryCalls | P(M|A)', c: '#dce3ea' },
          ].map((n) => (
            <g key={n.t}>
              <rect x={n.x - 82} y={n.y - 18} width="164" height="36" rx="10" fill="#131822" stroke={n.c} />
              <text x={n.x} y={n.y + 5} fill={n.c} fontSize="11" fontWeight="700" textAnchor="middle">{n.t}</text>
            </g>
          ))}
        </svg>
      );

    case 'ai-rag-architecture':
      return (
        <svg viewBox="0 0 640 210" className="diagram-svg" role="img" aria-label="RAG Architecture Pipeline">
          <rect x="0" y="0" width="640" height="210" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          {[
            { x: 24, t: '1. User Query', s: 'Input Question', c: '#dce3ea' },
            { x: 176, t: '2. Retriever', s: 'Vector DB Search', c: '#00f59b' },
            { x: 328, t: '3. Augmented Prompt', s: 'Query + Top Chunks', c: '#ffb84d' },
            { x: 480, t: '4. LLM Generator', s: 'Grounded Answer', c: '#00f59b' },
          ].map((b, i) => (
            <g key={b.t}>
              <rect x={b.x} y="66" width="134" height="72" rx="11" fill="rgba(255,255,255,0.04)" stroke={b.c} />
              <text x={b.x + 67} y="96" fill={b.c} fontSize="11.5" fontWeight="700" textAnchor="middle">{b.t}</text>
              <text x={b.x + 67} y="116" fill="#9aa6b4" fontSize="10" textAnchor="middle">{b.s}</text>
              {i < 3 && <line x1={b.x + 135} y1="102" x2={b.x + 151} y2="102" stroke="#00f59b" strokeWidth="2.2" />}
            </g>
          ))}
          <text x="320" y="36" fill="#00f59b" fontSize="12.5" fontWeight="800" textAnchor="middle">RETRIEVAL-AUGMENTED GENERATION (RAG)</text>
          <text x="320" y="176" fill="#9aa6b4" fontSize="10.5" textAnchor="middle">Reduces hallucinations by grounding LLM outputs in verified external knowledge bases.</text>
        </svg>
      );

    // ================= BDS DIAGRAMS =================
    case 'bds-venn-diagram':
      return (
        <svg viewBox="0 0 640 260" className="diagram-svg" role="img" aria-label="Data Science Venn Diagram">
          <rect x="0" y="0" width="640" height="260" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <circle cx="262" cy="108" r="76" fill="rgba(0,245,155,0.14)" stroke="#00f59b" strokeWidth="2" />
          <circle cx="378" cy="108" r="76" fill="rgba(255,184,77,0.14)" stroke="#ffb84d" strokeWidth="2" />
          <circle cx="320" cy="172" r="72" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" strokeWidth="2" />
          <text x="208" y="88" fill="#00f59b" fontSize="11.5" fontWeight="700" textAnchor="middle">Hacking &amp;</text>
          <text x="208" y="104" fill="#00f59b" fontSize="11.5" fontWeight="700" textAnchor="middle">Coding Skills</text>
          <text x="432" y="88" fill="#ffb84d" fontSize="11.5" fontWeight="700" textAnchor="middle">Math &amp;</text>
          <text x="432" y="104" fill="#ffb84d" fontSize="11.5" fontWeight="700" textAnchor="middle">Statistics</text>
          <text x="320" y="218" fill="#7dd3fc" fontSize="11.5" fontWeight="700" textAnchor="middle">Domain / Substantive Expertise</text>
          <text x="320" y="132" fill="#ffffff" fontSize="12.5" fontWeight="800" textAnchor="middle">DATA SCIENCE</text>
          <text x="320" y="76" fill="#ff5c7c" fontSize="9.5" fontWeight="700" textAnchor="middle">Machine Learning</text>
          <text x="266" y="156" fill="#ff5c7c" fontSize="9.5" fontWeight="700" textAnchor="middle">Danger Zone</text>
          <text x="378" y="156" fill="#dce3ea" fontSize="9.5" fontWeight="700" textAnchor="middle">Research</text>
        </svg>
      );

    case 'bds-five-steps':
      return (
        <svg viewBox="0 0 640 215" className="diagram-svg" role="img" aria-label="Five Steps in Data Science">
          <rect x="0" y="0" width="640" height="215" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <text x="320" y="34" fill="#00f59b" fontSize="13" fontWeight="800" textAnchor="middle">5-STEP EVOLUTION OF A DATA SCIENCE PROJECT</text>
          {[
            { x: 20, t: '1. Ask', s: 'Interesting Question' },
            { x: 144, t: '2. Obtain', s: 'Gather Data' },
            { x: 268, t: '3. Explore', s: 'Clean & Summary' },
            { x: 392, t: '4. Model', s: 'Fit & Validate' },
            { x: 516, t: '5. Visualise', s: 'Communicate' },
          ].map((s, i) => (
            <g key={s.t}>
              <rect x={s.x} y="66" width="104" height="86" rx="10" fill={i === 2 ? 'rgba(0,245,155,0.15)' : 'rgba(255,255,255,0.04)'} stroke={i === 2 ? '#00f59b' : 'rgba(255,255,255,0.18)'} />
              <text x={s.x + 52} y="102" fill="#f3f6fa" fontSize="12" fontWeight="700" textAnchor="middle">{s.t}</text>
              <text x={s.x + 52} y="122" fill="#9aa6b4" fontSize="9.5" textAnchor="middle">{s.s}</text>
              {i < 4 && <line x1={s.x + 106} y1="109" x2={s.x + 122} y2="109" stroke="#00f59b" strokeWidth="2.2" />}
            </g>
          ))}
        </svg>
      );

    case 'bds-oltp-vs-olap':
      return (
        <svg viewBox="0 0 640 220" className="diagram-svg" role="img" aria-label="ETL and Data Warehouse OLTP vs OLAP Flow">
          <rect x="0" y="0" width="640" height="220" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <rect x="28" y="54" width="142" height="112" rx="11" fill="rgba(255,184,77,0.1)" stroke="#ffb84d" />
          <text x="99" y="96" fill="#ffb84d" fontSize="12" fontWeight="800" textAnchor="middle">OLTP Systems</text>
          <text x="99" y="116" fill="#dce3ea" fontSize="10" textAnchor="middle">Daily Transactions</text>
          <text x="99" y="132" fill="#9aa6b4" fontSize="9.5" textAnchor="middle">Normalized · Fast CRUD</text>

          <rect x="220" y="74" width="150" height="72" rx="11" fill="rgba(0,245,155,0.14)" stroke="#00f59b" />
          <text x="295" y="104" fill="#00f59b" fontSize="12" fontWeight="800" textAnchor="middle">ETL Pipeline</text>
          <text x="295" y="124" fill="#dce3ea" fontSize="10" textAnchor="middle">Extract · Transform · Load</text>

          <rect x="420" y="54" width="190" height="112" rx="11" fill="rgba(125,211,252,0.1)" stroke="#7dd3fc" />
          <text x="515" y="96" fill="#7dd3fc" fontSize="12" fontWeight="800" textAnchor="middle">Data Warehouse / OLAP</text>
          <text x="515" y="116" fill="#dce3ea" fontSize="10" textAnchor="middle">Historical Star/Cube Schema</text>
          <text x="515" y="132" fill="#9aa6b4" fontSize="9.5" textAnchor="middle">Roll-up · Drill-down · Slice</text>

          <line x1="172" y1="110" x2="218" y2="110" stroke="#00f59b" strokeWidth="2.4" />
          <line x1="372" y1="110" x2="418" y2="110" stroke="#00f59b" strokeWidth="2.4" />
        </svg>
      );

    case 'bds-data-levels':
      return (
        <svg viewBox="0 0 640 225" className="diagram-svg" role="img" aria-label="Four Levels of Data">
          <rect x="0" y="0" width="640" height="225" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <text x="320" y="34" fill="#00f59b" fontSize="13" fontWeight="800" textAnchor="middle">FOUR LEVELS OF DATA (NOMINAL → RATIO)</text>
          {[
            { x: 24, t: '1. Nominal', s: 'Categories only', ex: 'Gender, Blood Group', c: '#dce3ea' },
            { x: 176, t: '2. Ordinal', s: 'Ranked order', ex: 'Grades (S/A/B), Rating', c: '#ffb84d' },
            { x: 328, t: '3. Interval', s: 'Equal diff, no true 0', ex: 'Temperature (°C)', c: '#7dd3fc' },
            { x: 480, t: '4. Ratio', s: 'True zero exists', ex: 'Height, Age, Salary', c: '#00f59b' },
          ].map((l) => (
            <g key={l.t}>
              <rect x={l.x} y="56" width="136" height="140" rx="11" fill="rgba(255,255,255,0.04)" stroke={l.c} />
              <text x={l.x + 68} y="84" fill={l.c} fontSize="12" fontWeight="800" textAnchor="middle">{l.t}</text>
              <text x={l.x + 68} y="114" fill="#dce3ea" fontSize="10.5" textAnchor="middle">{l.s}</text>
              <text x={l.x + 68} y="146" fill="#9aa6b4" fontSize="9.5" textAnchor="middle">{l.ex}</text>
            </g>
          ))}
        </svg>
      );

    case 'bds-similarity-geometry':
      return (
        <svg viewBox="0 0 640 220" className="diagram-svg" role="img" aria-label="Euclidean Distance vs Cosine Angle vs Jaccard Set">
          <rect x="0" y="0" width="640" height="220" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          {/* Euclidean */}
          <rect x="20" y="24" width="188" height="172" rx="11" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" />
          <line x1="48" y1="150" x2="176" y2="150" stroke="#7d8999" />
          <line x1="48" y1="54" x2="48" y2="150" stroke="#7d8999" />
          <circle cx="82" cy="124" r="4.5" fill="#ffb84d" />
          <circle cx="154" cy="76" r="4.5" fill="#00f59b" />
          <line x1="82" y1="124" x2="154" y2="76" stroke="#00f59b" strokeWidth="2.4" strokeDasharray="4 3" />
          <text x="114" y="176" fill="#00f59b" fontSize="11.5" fontWeight="700" textAnchor="middle">Euclidean Distance</text>

          {/* Cosine */}
          <rect x="226" y="24" width="188" height="172" rx="11" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" />
          <line x1="256" y1="150" x2="390" y2="150" stroke="#7d8999" />
          <line x1="256" y1="54" x2="256" y2="150" stroke="#7d8999" />
          <line x1="256" y1="150" x2="365" y2="76" stroke="#00f59b" strokeWidth="2.5" />
          <line x1="256" y1="150" x2="375" y2="116" stroke="#ffb84d" strokeWidth="2.5" />
          <text x="322" y="122" fill="#f3f6fa" fontSize="11" fontWeight="700">θ</text>
          <text x="320" y="176" fill="#ffb84d" fontSize="11.5" fontWeight="700" textAnchor="middle">Cosine Angle (θ)</text>

          {/* Jaccard */}
          <rect x="432" y="24" width="188" height="172" rx="11" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" />
          <circle cx="506" cy="100" r="34" fill="rgba(0,245,155,0.18)" stroke="#00f59b" strokeWidth="2" />
          <circle cx="546" cy="100" r="34" fill="rgba(255,184,77,0.18)" stroke="#ffb84d" strokeWidth="2" />
          <text x="526" y="104" fill="#ffffff" fontSize="10.5" fontWeight="700" textAnchor="middle">A ∩ B</text>
          <text x="526" y="176" fill="#7dd3fc" fontSize="11.5" fontWeight="700" textAnchor="middle">Jaccard Set Overlap</text>
        </svg>
      );

    // ================= CN DIAGRAMS =================
    case 'cn-osi-tcpip':
      return (
        <svg viewBox="0 0 640 265" className="diagram-svg" role="img" aria-label="OSI 7-Layer vs TCP/IP Reference Model">
          <rect x="0" y="0" width="640" height="265" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <text x="165" y="26" fill="#00f59b" fontSize="12" fontWeight="800" textAnchor="middle">OSI 7-LAYER MODEL</text>
          <text x="475" y="26" fill="#ffb84d" fontSize="12" fontWeight="800" textAnchor="middle">TCP/IP PROTOCOL SUITE</text>
          {[
            { y: 38, t: '7. Application', c: '#00f59b' },
            { y: 69, t: '6. Presentation', c: '#00f59b' },
            { y: 100, t: '5. Session', c: '#00f59b' },
            { y: 131, t: '4. Transport', c: '#7dd3fc' },
            { y: 162, t: '3. Network', c: '#ffb84d' },
            { y: 193, t: '2. Data Link', c: '#dce3ea' },
            { y: 224, t: '1. Physical', c: '#dce3ea' },
          ].map((l) => (
            <g key={l.t}>
              <rect x="40" y={l.y} width="250" height="26" rx="6" fill="rgba(255,255,255,0.04)" stroke={l.c} />
              <text x="165" y={l.y + 17} fill="#f3f6fa" fontSize="11" fontWeight="700" textAnchor="middle">{l.t}</text>
            </g>
          ))}
          <rect x="350" y="38" width="250" height="88" rx="8" fill="rgba(0,245,155,0.12)" stroke="#00f59b" />
          <text x="475" y="76" fill="#00f59b" fontSize="12" fontWeight="800" textAnchor="middle">Application Layer</text>
          <text x="475" y="96" fill="#9aa6b4" fontSize="10" textAnchor="middle">HTTP, DNS, SMTP, FTP, SSH</text>

          <rect x="350" y="131" width="250" height="26" rx="6" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" />
          <text x="475" y="148" fill="#f3f6fa" fontSize="11" fontWeight="700" textAnchor="middle">Transport (TCP / UDP)</text>

          <rect x="350" y="162" width="250" height="26" rx="6" fill="rgba(255,184,77,0.12)" stroke="#ffb84d" />
          <text x="475" y="179" fill="#f3f6fa" fontSize="11" fontWeight="700" textAnchor="middle">Internet (IP, ICMP, ARP)</text>

          <rect x="350" y="193" width="250" height="57" rx="8" fill="rgba(255,255,255,0.04)" stroke="#dce3ea" />
          <text x="475" y="218" fill="#f3f6fa" fontSize="11.5" fontWeight="700" textAnchor="middle">Network Access / Link</text>
          <text x="475" y="236" fill="#9aa6b4" fontSize="10" textAnchor="middle">Ethernet (IEEE 802.3), Wi-Fi, PPP</text>
        </svg>
      );

    case 'cn-csma-cd':
      return (
        <svg viewBox="0 0 640 215" className="diagram-svg" role="img" aria-label="CSMA/CD Operation Flow">
          <rect x="0" y="0" width="640" height="215" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <text x="320" y="30" fill="#00f59b" fontSize="12.5" fontWeight="800" textAnchor="middle">CSMA/CD — LISTEN BEFORE TALK &amp; LISTEN WHILE TALKING</text>
          {[
            { x: 20, t: '1. Sense Channel', s: 'Idle? Wait if busy', c: '#7dd3fc' },
            { x: 175, t: '2. Transmit &amp; Listen', s: 'Monitor voltage/signal', c: '#00f59b' },
            { x: 330, t: '3. Collision?', s: 'No → Frame Done!', c: '#ffb84d' },
            { x: 485, t: '4. Jam + Backoff', s: 'Wait random k·Tslot', c: '#ff5c7c' },
          ].map((b, i) => (
            <g key={b.t}>
              <rect x={b.x} y="56" width="135" height="90" rx="10" fill="rgba(255,255,255,0.04)" stroke={b.c} />
              <text x={b.x + 67} y="92" fill={b.c} fontSize="11" fontWeight="800" textAnchor="middle">{b.t}</text>
              <text x={b.x + 67} y="114" fill="#dce3ea" fontSize="9.8" textAnchor="middle">{b.s}</text>
              {i < 3 && <line x1={b.x + 137} y1="101" x2={b.x + 153} y2="101" stroke="#00f59b" strokeWidth="2.2" />}
            </g>
          ))}
          <text x="320" y="182" fill="#9aa6b4" fontSize="10.2" textAnchor="middle">Binary Exponential Backoff: after c collisions (up to 10), choose k in [0, 2^c − 1]; abort at 16 retries.</text>
        </svg>
      );

    case 'cn-ipv4-header':
      return (
        <svg viewBox="0 0 640 235" className="diagram-svg" role="img" aria-label="IPv4 Header Format 20 Bytes">
          <rect x="0" y="0" width="640" height="235" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <text x="320" y="25" fill="#00f59b" fontSize="12" fontWeight="800" textAnchor="middle">IPv4 DATAGRAM HEADER (32 BITS WIDE · MIN 20 BYTES)</text>
          {[
            { y: 38, cols: [['Ver (4)', 75, '#00f59b'], ['HLEN (4)', 75, '#00f59b'], ['Service Type (8)', 140, '#7dd3fc'], ['Total Length (16)', 270, '#ffb84d']] },
            { y: 74, cols: [['Identification (16 bits)', 280, '#dce3ea'], ['Flags (3)', 80, '#ffb84d'], ['Fragmentation Offset (13)', 200, '#ffb84d']] },
            { y: 110, cols: [['Time to Live · TTL (8)', 140, '#00f59b'], ['Protocol (8)', 140, '#7dd3fc'], ['Header Checksum (16)', 280, '#dce3ea']] },
            { y: 146, cols: [['Source IP Address (32 bits)', 560, '#00f59b']] },
            { y: 182, cols: [['Destination IP Address (32 bits)', 560, '#ffb84d']] },
          ].map((row) => {
            let curX = 40;
            return (
              <g key={row.y}>
                {row.cols.map(([lbl, w, c]) => {
                  const rx = curX;
                  curX += Number(w);
                  return (
                    <g key={String(lbl)}>
                      <rect x={rx} y={row.y} width={Number(w) - 2} height="30" rx="5" fill="rgba(255,255,255,0.04)" stroke={String(c)} />
                      <text x={rx + Number(w) / 2 - 1} y={row.y + 19} fill="#f3f6fa" fontSize="10.5" fontWeight="700" textAnchor="middle">{lbl}</text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      );

    case 'cn-dvr-routing':
      return (
        <svg viewBox="0 0 640 220" className="diagram-svg" role="img" aria-label="Distance Vector Routing Bellman-Ford Graph">
          <rect x="0" y="0" width="640" height="220" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <text x="320" y="28" fill="#00f59b" fontSize="12.5" fontWeight="800" textAnchor="middle">DISTANCE VECTOR ROUTING (BELLMAN-FORD UPDATE)</text>
          <line x1="140" y1="115" x2="310" y2="68" stroke="#00f59b" strokeWidth="2.4" />
          <line x1="310" y1="68" x2="495" y2="115" stroke="#00f59b" strokeWidth="2.4" />
          <line x1="140" y1="115" x2="495" y2="115" stroke="#ff5c7c" strokeWidth="2" strokeDasharray="5 4" />
          <text x="218" y="80" fill="#00f59b" fontSize="11" fontWeight="700">cost = 2</text>
          <text x="410" y="80" fill="#00f59b" fontSize="11" fontWeight="700">cost = 3</text>
          <text x="318" y="132" fill="#ff5c7c" fontSize="11" fontWeight="700" textAnchor="middle">direct = 9 (replaced by via B = 5)</text>
          {[
            { x: 140, y: 115, id: 'A' },
            { x: 310, y: 68, id: 'B' },
            { x: 495, y: 115, id: 'C' },
          ].map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r="20" fill="#143c29" stroke="#00f59b" strokeWidth="2.2" />
              <text x={n.x} y={n.y + 5} fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle">{n.id}</text>
            </g>
          ))}
          <text x="320" y="185" fill="#dce3ea" fontSize="10.8" textAnchor="middle">D_x(y) = min_v [ c(x, v) + D_v(y) ]  ·  Share tables with direct neighbors every 30s (RIP)</text>
        </svg>
      );

    case 'cn-tcp-3way':
      return (
        <svg viewBox="0 0 640 230" className="diagram-svg" role="img" aria-label="TCP 3-Way Handshake Sequence Diagram">
          <rect x="0" y="0" width="640" height="230" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <text x="320" y="26" fill="#00f59b" fontSize="12.5" fontWeight="800" textAnchor="middle">TCP THREE-WAY HANDSHAKE (CONNECTION SETUP)</text>
          <rect x="90" y="42" width="110" height="30" rx="7" fill="rgba(0,245,155,0.14)" stroke="#00f59b" />
          <text x="145" y="61" fill="#f3f6fa" fontSize="11.5" fontWeight="800" textAnchor="middle">CLIENT</text>
          <rect x="440" y="42" width="110" height="30" rx="7" fill="rgba(255,184,77,0.14)" stroke="#ffb84d" />
          <text x="495" y="61" fill="#f3f6fa" fontSize="11.5" fontWeight="800" textAnchor="middle">SERVER</text>
          <line x1="145" y1="74" x2="145" y2="210" stroke="#7d8999" strokeWidth="2" />
          <line x1="495" y1="74" x2="495" y2="210" stroke="#7d8999" strokeWidth="2" />

          <line x1="145" y1="96" x2="493" y2="124" stroke="#00f59b" strokeWidth="2.4" />
          <text x="320" y="102" fill="#00f59b" fontSize="11" fontWeight="700" textAnchor="middle">1. SYN (seq = x)</text>

          <line x1="495" y1="138" x2="147" y2="166" stroke="#ffb84d" strokeWidth="2.4" />
          <text x="320" y="144" fill="#ffb84d" fontSize="11" fontWeight="700" textAnchor="middle">2. SYN + ACK (seq = y, ack = x + 1)</text>

          <line x1="145" y1="180" x2="493" y2="204" stroke="#7dd3fc" strokeWidth="2.4" />
          <text x="320" y="185" fill="#7dd3fc" fontSize="11" fontWeight="700" textAnchor="middle">3. ACK (ack = y + 1) → Connection ESTABLISHED</text>
        </svg>
      );

    // ================= OS DIAGRAMS =================
    case 'os-process-states':
      return (
        <svg viewBox="0 0 640 235" className="diagram-svg" role="img" aria-label="5-State Process Transition Diagram">
          <rect x="0" y="0" width="640" height="235" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <text x="320" y="28" fill="#00f59b" fontSize="12.5" fontWeight="800" textAnchor="middle">FIVE-STATE PROCESS TRANSITION DIAGRAM</text>
          {[
            { x: 26, y: 74, w: 86, t: 'NEW', c: '#7dd3fc' },
            { x: 152, y: 74, w: 98, t: 'READY', c: '#00f59b' },
            { x: 300, y: 74, w: 106, t: 'RUNNING', c: '#ffb84d' },
            { x: 462, y: 74, w: 138, t: 'TERMINATED', c: '#ff5c7c' },
          ].map((s, i) => (
            <g key={s.t}>
              <rect x={s.x} y={s.y} width={s.w} height="44" rx="10" fill="rgba(255,255,255,0.05)" stroke={s.c} strokeWidth="2" />
              <text x={s.x + s.w / 2} y={s.y + 26} fill={s.c} fontSize="11.5" fontWeight="800" textAnchor="middle">{s.t}</text>
              {i < 3 && <line x1={s.x + s.w + 2} y1="96" x2={s.x + s.w + 38} y2="96" stroke="#dce3ea" strokeWidth="2" />}
            </g>
          ))}
          <rect x="220" y="160" width="150" height="44" rx="10" fill="rgba(255,184,77,0.12)" stroke="#ffb84d" strokeWidth="2" />
          <text x="295" y="186" fill="#ffb84d" fontSize="11.5" fontWeight="800" textAnchor="middle">WAITING (I/O Block)</text>
          <path d="M 330 119 L 330 158" stroke="#ffb84d" strokeWidth="2" />
          <path d="M 245 158 L 210 119" stroke="#00f59b" strokeWidth="2" />
          <path d="M 340 74 Q 275 40 212 74" fill="none" stroke="#7dd3fc" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="275" y="48" fill="#7dd3fc" fontSize="9.5" textAnchor="middle">Preemption / Quantum Expired</text>
          <text x="372" y="142" fill="#ffb84d" fontSize="9.5">I/O Wait</text>
          <text x="166" y="142" fill="#00f59b" fontSize="9.5">I/O Done</text>
        </svg>
      );

    case 'os-gantt-scheduling':
      return (
        <svg viewBox="0 0 640 205" className="diagram-svg" role="img" aria-label="CPU Scheduling Sample Gantt Chart">
          <rect x="0" y="0" width="640" height="205" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <text x="320" y="30" fill="#00f59b" fontSize="12.5" fontWeight="800" textAnchor="middle">SAMPLE ROUND ROBIN (q = 3) GANTT CHART TEMPLATE</text>
          {[
            { x: 40, w: 120, l: 'P2 (0–3)', t0: '0' },
            { x: 160, w: 100, l: 'P1 (3–6)', t0: '3' },
            { x: 260, w: 60, l: 'P3 (6–7)', t0: '6' },
            { x: 320, w: 100, l: 'P2 (7–10)', t0: '7' },
            { x: 420, w: 90, l: 'P5 (10–13)', t0: '10' },
            { x: 510, w: 90, l: 'P4 / Rest', t0: '13' },
          ].map((b, i) => (
            <g key={b.l}>
              <rect x={b.x} y="64" width={b.w} height="52" fill={i % 2 === 0 ? 'rgba(0,245,155,0.14)' : 'rgba(255,184,77,0.14)'} stroke="#00f59b" strokeWidth="1.6" />
              <text x={b.x + b.w / 2} y="94" fill="#f3f6fa" fontSize="11.5" fontWeight="700" textAnchor="middle">{b.l}</text>
              <text x={b.x} y="135" fill="#9aa6b4" fontSize="10.5" fontWeight="700" textAnchor="middle">{b.t0}</text>
            </g>
          ))}
          <text x="600" y="135" fill="#9aa6b4" fontSize="10.5" fontWeight="700" textAnchor="middle">CT</text>
          <text x="320" y="172" fill="#dce3ea" fontSize="10.5" textAnchor="middle">Record final Completion Time (rightmost edge of process Pᵢ), then TAT = CT − AT and WT = TAT − BT.</text>
        </svg>
      );

    case 'os-bankers-deadlock':
      return (
        <svg viewBox="0 0 640 225" className="diagram-svg" role="img" aria-label="Resource Allocation Graph Deadlock Cycle">
          <rect x="0" y="0" width="640" height="225" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <text x="320" y="28" fill="#ffb84d" fontSize="12.5" fontWeight="800" textAnchor="middle">RESOURCE ALLOCATION GRAPH (CYCLE → DEADLOCK)</text>
          <circle cx="195" cy="112" r="24" fill="rgba(0,245,155,0.14)" stroke="#00f59b" strokeWidth="2.2" />
          <text x="195" y="116" fill="#f3f6fa" fontSize="13" fontWeight="800" textAnchor="middle">P1</text>

          <circle cx="445" cy="112" r="24" fill="rgba(0,245,155,0.14)" stroke="#00f59b" strokeWidth="2.2" />
          <text x="445" y="116" fill="#f3f6fa" fontSize="13" fontWeight="800" textAnchor="middle">P2</text>

          <rect x="295" y="42" width="50" height="38" rx="6" fill="rgba(255,184,77,0.14)" stroke="#ffb84d" strokeWidth="2" />
          <text x="320" y="65" fill="#ffb84d" fontSize="12" fontWeight="800" textAnchor="middle">R1</text>

          <rect x="295" y="144" width="50" height="38" rx="6" fill="rgba(255,184,77,0.14)" stroke="#ffb84d" strokeWidth="2" />
          <text x="320" y="167" fill="#ffb84d" fontSize="12" fontWeight="800" textAnchor="middle">R2</text>

          <line x1="295" y1="68" x2="216" y2="98" stroke="#00f59b" strokeWidth="2.2" />
          <text x="236" y="72" fill="#00f59b" fontSize="9.8">Held by P1</text>

          <line x1="216" y1="126" x2="295" y2="158" stroke="#ff5c7c" strokeWidth="2.2" />
          <text x="236" y="156" fill="#ff5c7c" fontSize="9.8">Req R2</text>

          <line x1="345" y1="158" x2="424" y2="126" stroke="#00f59b" strokeWidth="2.2" />
          <text x="398" y="156" fill="#00f59b" fontSize="9.8">Held by P2</text>

          <line x1="424" y1="98" x2="345" y2="68" stroke="#ff5c7c" strokeWidth="2.2" />
          <text x="398" y="72" fill="#ff5c7c" fontSize="9.8">Req R1</text>

          <text x="320" y="206" fill="#9aa6b4" fontSize="10" textAnchor="middle">Single-instance cycle guarantees Deadlock · Banker checks Need ≤ Work before granting to break cycle.</text>
        </svg>
      );

    case 'os-demand-paging':
      return (
        <svg viewBox="0 0 640 215" className="diagram-svg" role="img" aria-label="Demand Paging Page Fault Handling Steps">
          <rect x="0" y="0" width="640" height="215" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <text x="320" y="30" fill="#00f59b" fontSize="12.5" fontWeight="800" textAnchor="middle">PAGE-FAULT HANDLING STEPS IN DEMAND PAGING</text>
          {[
            { x: 18, t: '1. Page Table', s: 'Invalid (i) Trap', c: '#ff5c7c' },
            { x: 142, t: '2. OS Check', s: 'Legal vs Abort', c: '#ffb84d' },
            { x: 266, t: '3. Free Frame', s: 'Get RAM frame', c: '#7dd3fc' },
            { x: 390, t: '4. Disk Read', s: 'Swap page in', c: '#ffb84d' },
            { x: 514, t: '5. Restart', s: 'Valid (v) + Retry', c: '#00f59b' },
          ].map((b, i) => (
            <g key={b.t}>
              <rect x={b.x} y="64" width="108" height="84" rx="10" fill="rgba(255,255,255,0.04)" stroke={b.c} />
              <text x={b.x + 54} y="96" fill={b.c} fontSize="11" fontWeight="800" textAnchor="middle">{b.t}</text>
              <text x={b.x + 54} y="118" fill="#dce3ea" fontSize="9.8" textAnchor="middle">{b.s}</text>
              {i < 4 && <line x1={b.x + 110} y1="106" x2={b.x + 122} y2="106" stroke="#00f59b" strokeWidth="2" />}
            </g>
          ))}
          <text x="320" y="182" fill="#9aa6b4" fontSize="10.2" textAnchor="middle">Zero-page load until referenced (Lazy Swapper) · High fault rate causes Thrashing.</text>
        </svg>
      );

    case 'os-disk-head':
      return (
        <svg viewBox="0 0 640 215" className="diagram-svg" role="img" aria-label="Disk Scheduling Head Sweep SCAN vs FCFS">
          <rect x="0" y="0" width="640" height="215" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <text x="320" y="28" fill="#00f59b" fontSize="12.5" fontWeight="800" textAnchor="middle">DISK SCHEDULING HEAD TRACK (SCAN / ELEVATOR EXAMPLE)</text>
          <line x1="60" y1="62" x2="580" y2="62" stroke="#7d8999" strokeWidth="2" />
          {[
            { x: 60, l: '0' },
            { x: 145, l: '37' },
            { x: 198, l: '53' },
            { x: 240, l: '67' },
            { x: 350, l: '98' },
            { x: 430, l: '124' },
            { x: 525, l: '183' },
            { x: 580, l: '199' },
          ].map((t) => (
            <g key={t.l}>
              <line x1={t.x} y1="56" x2={t.x} y2="68" stroke="#dce3ea" strokeWidth="1.5" />
              <text x={t.x} y="48" fill="#dce3ea" fontSize="10" textAnchor="middle">{t.l}</text>
            </g>
          ))}
          <polyline points="198,74 145,104 60,132 240,152 350,166 430,178 525,190" fill="none" stroke="#00f59b" strokeWidth="2.6" />
          <circle cx="198" cy="74" r="4.5" fill="#ffb84d" />
          <circle cx="60" cy="132" r="4.5" fill="#ff5c7c" />
          <circle cx="525" cy="190" r="4.5" fill="#00f59b" />
          <text x="320" y="138" fill="#9aa6b4" fontSize="10" textAnchor="middle">Head sweeps down to 0, then reverses monotonically upward (eliminates starvation).</text>
        </svg>
      );

    default:
      return <BefaDiagramSvg diagramId={diagramId} />;
  }
};
