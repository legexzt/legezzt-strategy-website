import bdsPdfAnswersRaw from '../bdsExtractedAnswers.json';
import type { AnswerSpec } from '../../types/befa';

interface ExtractedPdfQa {
  question: string;
  marks: number;
  unit: string;
  tag: string;
  body: string;
}

const PDF_QA_MAP = bdsPdfAnswersRaw as Record<string, ExtractedPdfQa>;

export const BDS_TOPIC_ANSWERS: Record<string, AnswerSpec> = {
  'What is Data Science — definition, need, applications, three basic areas': {
    verifiedLabel: 'Recurring Core Topic (Unit I)',
    summary:
      'Data Science is the interdisciplinary field that combines computer science, statistics, and domain expertise to extract actionable knowledge and predictions from raw structured and unstructured data.',
    sections: [
      {
        heading: '1. Three Basic Areas (Data Science Venn Diagram)',
        diagramId: 'bds-venn-diagram',
        points: [
          'Hacking & Programming Skills: Python/R, SQL, cleaning messy files, data pipelines.',
          'Math & Statistical Knowledge: Probability, distributions, regression, hypothesis testing.',
          'Domain / Substantive Expertise: Understanding real business/medical/engineering context.',
        ],
      },
      {
        heading: '2. Need & Real-World Applications',
        points: [
          'Why Needed: Organizations generate petabytes of logs daily; traditional manual spreadsheets cannot turn raw traces into forecasts.',
          'Applications: Healthcare risk scoring, banking fraud detection, e-commerce recommendations, predictive maintenance, traffic routing.',
        ],
      },
    ],
    examTip: 'Always sketch Conway’s 3-circle Data Science Venn Diagram and list 3 concrete applications.',
  },

  'Structured vs unstructured data (+ converting unstructured to structured)': {
    verifiedLabel: 'Recurring Core Topic (Unit I)',
    summary:
      'Structured data fits neatly into fixed table rows and columns (SQL/CSV), while unstructured data lacks a predefined tabular schema (tweets, emails, photos, audio, PDFs).',
    sections: [
      {
        heading: '1. Structured vs Unstructured Comparison',
        table: {
          headers: ['Feature', 'Structured Data', 'Unstructured Data'],
          rows: [
            ['Schema', 'Rigid rows & columns', 'No fixed tabular schema'],
            ['Storage', 'Relational DB (SQL, Excel)', 'Data lakes, NoSQL, object storage'],
            ['Examples', 'Student marks table, bank ledger', 'Instagram videos, emails, chat logs'],
            ['Share of World Data', '~15–20%', '~80–85%'],
          ],
        },
      },
      {
        heading: '2. Converting Unstructured Data to Structured',
        points: [
          'Text / Emails → Tokenization, Regular Expressions, TF-IDF vectors, and Named Entity Recognition into columns.',
          'Images / Audio → Feature extraction (pixel histograms, CNN embeddings, speech-to-text transcripts) stored as numeric feature tables.',
        ],
      },
    ],
    examTip: 'Show the 4-row comparison table + exact pipeline (Text → Regex/NLP → Table; Image → Features → Matrix).',
  },

  'Quantitative vs qualitative data': {
    summary:
      'Qualitative (categorical) data describes qualities, labels, or attributes using words, whereas Quantitative (numerical) data measures amounts using numbers that support arithmetic operations.',
    sections: [
      {
        heading: '1. Side-by-Side Comparison',
        table: {
          headers: ['Basis', 'Qualitative (Categorical)', 'Quantitative (Numerical)'],
          rows: [
            ['Meaning', 'Describes attributes/categories', 'Counts or measures numeric quantities'],
            ['Subtypes', 'Nominal (color) & Ordinal (S/A/B)', 'Discrete (count of students) & Continuous (height)'],
            ['Math Ops', 'Frequency counts & Mode only', 'Mean, median, variance, arithmetic'],
            ['Examples', 'Blood group, movie genre', 'Salary ₹, temperature, marks'],
          ],
        },
      },
    ],
    examTip: 'Mention Nominal/Ordinal under Qualitative and Discrete/Continuous under Quantitative.',
  },

  'Four levels of data': {
    summary:
      'Stanley Stevens classified data into four progressively richer measurement scales: Nominal, Ordinal, Interval, and Ratio—each permitting stronger mathematical and statistical operations.',
    sections: [
      {
        heading: '1. The Four Levels Ladder',
        diagramId: 'bds-data-levels',
        table: {
          headers: ['Level', 'Order?', 'Equal Differences?', 'True Zero?', 'Example'],
          rows: [
            ['1. Nominal', 'No', 'No', 'No', 'City names, Gender, Roll ID'],
            ['2. Ordinal', 'Yes', 'No', 'No', 'Star ratings (1–5), Ranks'],
            ['3. Interval', 'Yes', 'Yes', 'No (0°C ≠ no heat)', 'Celsius temperature, Calendar year'],
            ['4. Ratio', 'Yes', 'Yes', 'Yes (0 = absence)', 'Weight, Age, Income ₹'],
          ],
        },
      },
    ],
    examTip: 'Drawing the 4-column table with True Zero distinction (Interval vs Ratio) earns full 12M marks.',
  },

  'Flavors of data': {
    summary:
      'Data appears in multiple "flavors" across real systems: Structured, Unstructured, Natural Language, Machine-Generated, Graph-based, Streaming, and Audio/Video/Image data.',
    sections: [
      {
        heading: '1. Key Flavors Explained',
        points: [
          'Structured & Unstructured: Fixed tables vs free-form documents.',
          'Machine-Generated: IoT sensors, server access logs, clickstreams.',
          'Graph / Network Data: Social follower graphs and road networks.',
          'Streaming Data: Real-time stock ticks and live telemetry.',
        ],
      },
    ],
    examTip: 'List 5 distinct flavors with one crisp real-life example for each.',
  },

  'Data Science Venn Diagram + terminology': {
    summary:
      'Drew Conway’s Data Science Venn Diagram illustrates how Hacking Skills, Math & Statistics, and Substantive Expertise intersect to form Data Science (while warning against the "Danger Zone" of coding + domain without math).',
    sections: [
      {
        heading: '1. Venn Diagram & Core Terminology',
        diagramId: 'bds-venn-diagram',
        points: [
          'Machine Learning = Hacking Skills + Math & Stats.',
          'Traditional Research = Math & Stats + Domain Expertise.',
          'Danger Zone = Hacking + Domain WITHOUT statistical validation (leads to misleading patterns).',
        ],
      },
    ],
    examTip: 'Explicitly label all 3 intersections: Machine Learning, Traditional Research, and Danger Zone.',
  },

  'Five essential steps in Data Science while extracting data': {
    verifiedLabel: 'Unit II Core Anchor',
    summary:
      'Every structured Data Science workflow progresses through five disciplined steps: Asking an interesting question, Obtaining the data, Exploring the data, Modeling the data, and Communicating results.',
    sections: [
      {
        heading: '1. Five-Step Workflow',
        diagramId: 'bds-five-steps',
        points: [
          '1. Ask an Interesting Question: Define the business or scientific problem clearly.',
          '2. Obtain the Data: Extract CSVs, SQL queries, APIs, or web logs.',
          '3. Explore the Data: Inspect missing values, outliers, shapes, and summary statistics.',
          '4. Model the Data: Train statistical or ML models and evaluate accuracy.',
          '5. Communicate & Visualize: Present actionable plots and plain-English insights.',
        ],
      },
    ],
    examTip: 'Draw the 5-step left-to-right flow boxes cleanly and give 2 lines per step.',
  },

  'Data frame — definition, syntax for rows/columns, first 5 rows (pandas)': {
    verifiedLabel: 'Recurring Core Topic (Unit II)',
    summary:
      'A pandas DataFrame is a 2-dimensional, size-mutable labeled tabular data structure with rows (index) and named columns of potentially different data types.',
    sections: [
      {
        heading: '1. Essential Pandas Syntax',
        table: {
          headers: ['Task', 'Exact Python / Pandas Syntax'],
          rows: [
            ['Load CSV into DataFrame', "import pandas as pd\ndf = pd.read_csv('data.csv')"],
            ['Find rows and columns count', 'df.shape   # returns (num_rows, num_cols)'],
            ['Row count / Col count separately', 'len(df)  and  len(df.columns)'],
            ['Display first 5 rows', 'df.head()   # or df.head(5)'],
            ['Display summary & missing info', 'df.info()  and  df.describe()'],
          ],
        },
      },
    ],
    examTip: 'Highlight df.shape for (rows, cols) and df.head(5) for the first 5 rows — exact syntax gets full marks.',
  },

  'Data visualization — what it is and how it is implemented (scatter plot, histogram, bar chart, pie chart)': {
    summary:
      'Data visualization translates raw numerical tables into visual charts so humans immediately spot trends, distributions, clusters, and outliers.',
    sections: [
      {
        heading: '1. Choosing the Right Chart',
        table: {
          headers: ['Chart Type', 'Best Used For', 'Example'],
          rows: [
            ['Scatter Plot', 'Relationship/correlation between 2 numeric variables', 'Hours studied vs Exam marks'],
            ['Histogram', 'Frequency distribution of 1 continuous numeric variable', 'Age distribution in a city'],
            ['Bar Chart', 'Comparing counts/totals across discrete categories', 'Sales per branch'],
            ['Pie Chart', 'Proportional part-to-whole shares (≤ 5–6 slices)', 'Budget share by department'],
            ['Box Plot', 'Median, quartiles, and outlier detection', 'Salary spread across roles'],
          ],
        },
      },
    ],
    examTip: 'Explain all 4 required plots (Scatter, Histogram, Bar, Pie) plus one Matplotlib/pandas snippet.',
  },

  'Process of exploring data': {
    summary:
      'Exploratory Data Analysis (EDA) inspects dataset dimensions, data types, missing values, summary statistics, and visual distributions before building any predictive model.',
    sections: [
      {
        heading: '1. Key EDA Checklist',
        points: [
          'Check shape (df.shape), column types (df.dtypes), and preview head()/tail().',
          'Detect nulls (df.isnull().sum()) and duplicate rows.',
          'Compute df.describe() (mean, median, min, max, quartiles) and plot histograms/boxplots.',
        ],
      },
    ],
    examTip: 'Quote the practical pandas sequence: read_csv → shape → info() → isnull() → describe() → plots.',
  },

  'Effective and ineffective visualizations (incl. graphs, statistics, verbal communication)': {
    summary:
      'Effective visualizations prioritize clarity, honest zero-based axes, readable legends, and clean pairing with summary statistics and plain verbal storytelling.',
    sections: [
      {
        heading: '1. What Makes Plots Effective vs Misleading',
        points: [
          'Effective: Clear title/units, proportional y-axis starting at 0 for bar charts, colorblind-safe palette, annotated takeaways.',
          'Ineffective: Truncated y-axis exaggerating tiny differences, 3D pie distortion, rainbow clutter without labels.',
          'Triad of Communication: Visual graph shows shape + Statistics verify significance + Verbal narrative explains "so what?".',
        ],
      },
    ],
    examTip: 'Explicitly mention truncated y-axes and 3D pies as classic ineffective visualization traps.',
  },

  'Spawner-recruit model (biological health of species)': {
    summary:
      'The Spawner–Recruit model analyzes the ecological relationship between adult breeding fish (spawners) and surviving offspring joining the fishery (recruits) to guide sustainable catch quotas.',
    sections: [
      {
        heading: '1. Data Science Application',
        points: [
          'Plots Recruits vs Spawners (e.g., Ricker/Beverton-Holt curves) to locate Maximum Sustainable Yield.',
          'Reveals overfishing risk when recruits drop steeply below replacement level.',
        ],
      },
    ],
    examTip: 'Explain spawner stock, recruit survival, and sustainable harvesting balance.',
  },

  'Interesting questions to extract data from a data set': {
    summary:
      'Good exploratory questions uncover correlations, anomalies, group differences, and trend shifts hidden inside raw datasets (e.g., "Which features correlate most strongly with survival on the Titanic?").',
    sections: [
      {
        heading: '1. Four Useful Question Patterns',
        points: [
          '1. What are the top outliers or extreme records? · 2. How do averages differ across subgroups? · 3. Which variables move together? · 4. How did the metric trend over time?',
        ],
      },
    ],
    examTip: 'Give 2 concrete question examples tied to real dataset columns.',
  },

  'Titanic dataset as a case study': {
    summary:
      'The Titanic dataset (passenger class, sex, age, fare, survival) demonstrates end-to-end exploration: handling missing ages, grouping survival rates by Pclass/Gender, and communicating findings clearly.',
    sections: [
      {
        heading: '1. Key Insights Found During Exploration',
        points: [
          'Missing values: Age (~20% missing) imputed via median per passenger class; Cabin mostly empty.',
          'Survival pattern: 1st-class passengers and females/children showed significantly higher survival percentages.',
        ],
      },
    ],
    examTip: 'Mention df.groupby("Sex")["Survived"].mean() and Age imputation.',
  },

  'Verbal communication in Data Science': {
    summary:
      'Verbal communication translates statistical metrics and charts into clear, jargon-free business recommendations tailored to decision makers.',
    sections: [
      {
        heading: '1. Why It Matters',
        points: [
          'States the core finding up front, cites evidence honestly (correlation ≠ causation), and highlights concrete next actions.',
        ],
      },
    ],
    examTip: 'Contrast technical metrics vs executive plain-English action insight.',
  },

  'Five-step evolution of a data science project (Dataset 1 — Yelp, Dataset 2)': {
    summary:
      'The five-step evolution demonstrates iterative refinement from raw Yelp/Dataset-1 business reviews and Dataset-2 tables through cleaning, exploration, scoring models, and actionable dashboards.',
    sections: [
      {
        heading: '1. Iterative Steps Applied',
        diagramId: 'bds-five-steps',
        points: [
          'Step 1 Ask → Step 2 Extract JSON/CSV → Step 3 Explore missing ratings & check-ins → Step 4 Build sentiment/rating model → Step 5 Visualize trends cleanly.',
        ],
      },
    ],
    examTip: 'Walk through the 5 steps citing Yelp review stars/text as Dataset 1.',
  },

  // ================= UNIT III =================
  'Techniques used in data mining (list)': {
    summary:
      'Core data mining techniques discover patterns automatically from large stores using Classification, Clustering, Association Rule Mining, Regression, and Anomaly/Outlier Detection.',
    sections: [
      {
        heading: '1. Five Core Techniques',
        points: [
          'Classification (Decision Trees, Naive Bayes) · Clustering (K-Means) · Association Rules (Apriori market basket) · Regression · Outlier Detection.',
        ],
      },
    ],
    examTip: 'Listing 5 crisp named techniques locks full 2M credit immediately.',
  },

  'Data mining — definition, KDD steps, applications, importance in the Information Age': {
    verifiedLabel: 'Unit III Core Anchor',
    summary:
      'Data Mining is the computational process of discovering non-trivial, previously unknown, and actionable patterns from massive databases as the core engine of Knowledge Discovery in Databases (KDD).',
    sections: [
      {
        heading: '1. Seven KDD Steps',
        points: [
          '1. Data Cleaning (remove noise) → 2. Data Integration (merge sources) → 3. Data Selection → 4. Data Transformation → 5. Data Mining (pattern extraction) → 6. Pattern Evaluation → 7. Knowledge Presentation.',
        ],
      },
      {
        heading: '2. Importance & Applications',
        points: [
          'Information Age generates terabytes daily — Data Mining converts raw storage into competitive decisions in Retail (Market Basket), Banking (Credit/Fraud), Telecom (Churn), and Healthcare.',
        ],
      },
    ],
    examTip: 'Write all 7 KDD steps in exact sequence plus 3 domain applications.',
  },

  'Kinds of data that can be mined': {
    summary:
      'Data mining operates not only on relational tables, but also on Data Warehouses, Transactional Databases, Time-Series streams, Text/Web documents, Spatial/Multimedia data, and Graph networks.',
    sections: [
      {
        heading: '1. Major Data Repositories Mined',
        points: [
          'Relational Databases · Data Warehouses · Transactional Databases (supermarket bills) · Time-Series & Streaming Data · Spatial/GIS · Text, Multimedia & Graph/Social Networks.',
        ],
      },
    ],
    examTip: 'Cover Relational, Warehouse, Transactional, and Advanced (Graph/Text/Spatial) repositories.',
  },

  'OLTP vs OLAP': {
    verifiedLabel: 'Recurring Core Topic (Unit III)',
    summary:
      'OLTP (Online Transaction Processing) manages fast day-to-day operational CRUD transactions, while OLAP (Online Analytical Processing) powers complex multidimensional historical queries for management decisions.',
    sections: [
      {
        heading: '1. OLTP vs OLAP Comparison',
        diagramId: 'bds-oltp-vs-olap',
        table: {
          headers: ['Feature', 'OLTP (Operational)', 'OLAP (Analytical)'],
          rows: [
            ['Purpose', 'Run daily operations (ATM, billing)', 'Support executive analysis & BI'],
            ['Data Scope', 'Current live operational records', 'Historical, summarized multi-year'],
            ['DB Design', 'Normalized ER tables (3NF)', 'Denormalized Star / Snowflake schema'],
            ['Queries', 'Short, fast Insert/Update/Delete', 'Complex read-heavy aggregations'],
            ['Users', 'Clerks, cashiers, web apps', 'Data analysts & executives'],
          ],
        },
      },
    ],
    examTip: 'Always draw the OLTP → ETL → OLAP diagram + 5-row comparison table + OLAP cube ops (Roll-up, Drill-down, Slice, Dice).',
  },

  'Major issues in Data Mining': {
    summary:
      'Key challenges in Data Mining include noisy/incomplete data, scalability over terabytes, privacy preservation, handling diverse unstructured formats, and evaluating genuine pattern usefulness.',
    sections: [
      {
        heading: '1. Key Issue Pillars',
        points: [
          'Mining Methodology (noisy data, uncertain patterns) · User Interaction (interactive visual mining) · Efficiency & Scalability (parallel/distributed algorithms) · Privacy & Social Impact.',
        ],
      },
    ],
    examTip: 'Group issues neatly under Methodology, Scalability, Diversity of Data, and Privacy.',
  },

  'Data warehouse — architecture and characteristics': {
    summary:
      'A Data Warehouse is a Subject-Oriented, Integrated, Time-Variant, and Non-Volatile collection of historical data supporting management decision making (Inmon).',
    sections: [
      {
        heading: '1. Four Characteristics & 3-Tier Architecture',
        diagramId: 'bds-oltp-vs-olap',
        points: [
          '4 Traits (SITN): Subject-Oriented · Integrated · Time-Variant (5–10 yrs) · Non-Volatile (read-only after load).',
          '3 Tiers: Bottom (Operational DBs + ETL) → Middle (OLAP Server) → Top (BI Dashboards & Reports).',
        ],
      },
    ],
    examTip: 'Remember Inmon’s SITN acronym: Subject-Oriented, Integrated, Time-Variant, Non-Volatile.',
  },

  'Database vs data warehouse': {
    summary:
      'A Database stores current normalized operational transactions (OLTP), while a Data Warehouse integrates historical multi-source data for analytical querying (OLAP).',
    sections: [
      {
        heading: '1. Key Contrasts',
        points: [
          'Database = current data, frequent updates, normalized. Data Warehouse = historical data, append-only, star schema.',
        ],
      },
    ],
    examTip: 'Two clear contrast points give full 2M.',
  },

  'Transactional data and transaction database': {
    summary:
      'A Transaction Database stores records where each entry captures an atomic event (such as a customer checkout receipt) with a Transaction ID and list of purchased items.',
    sections: [
      {
        heading: '1. Structure & Market Basket Use',
        points: [
          'Schema: <TID, Item_List> — e.g., T101: {Bread, Milk, Eggs}.',
          'Powers Association Rule Mining (Support & Confidence) like {Bread, Butter} → {Milk}.',
        ],
      },
    ],
    examTip: 'Give a <TID, Items> sample table and link to Apriori market-basket rules.',
  },

  'Graph databases': {
    summary:
      'A Graph Database stores entities as Nodes, relationships as typed Edges, and attributes as Properties—delivering instant multi-hop traversal without expensive SQL joins.',
    sections: [
      {
        heading: '1. Structure & Uses',
        points: [
          'Property Graph Model (e.g., Neo4j): Nodes (User, Movie), Edges (:FRIEND_OF, :WATCHED).',
          'Excels at fraud rings, recommendation engines, and social network shortest paths.',
        ],
      },
    ],
    examTip: 'Contrast fast pointer traversal in Neo4j vs multi-table SQL JOINs.',
  },

  'Data mining and the evolution of Information Technology / the Information Age': {
    summary:
      'Database technology evolved sequentially from 1960s data collection → 1980s RDBMS & SQL → 1990s Data Warehousing & OLAP → 2000s+ Data Mining, Big Data, and Cloud AI.',
    sections: [
      {
        heading: '1. Evolution Timeline',
        points: [
          '1960s: File systems · 1970s–80s: Relational DBs & SQL · 1990s: Data Warehouses & ETL · 2000s–Present: Automated Data Mining, Web/NoSQL, and Big Data ML.',
        ],
      },
    ],
    examTip: 'Present the 4-era progression cleanly chronologically.',
  },

  // ================= UNIT IV =================
  "Similarity coefficients — Euclidean distance, Jaccard's Index, Cosine Similarity": {
    verifiedLabel: 'Recurring Core Topic (Unit IV)',
    summary:
      'Similarity and dissimilarity metrics quantify how close two data records are: Euclidean measures straight-line spatial distance, Jaccard measures set overlap, and Cosine measures vector angle orientation.',
    sections: [
      {
        heading: '1. Formulas & Geometric Meaning',
        formulaIds: ['bds-euclidean', 'bds-jaccard', 'bds-cosine'],
        diagramId: 'bds-similarity-geometry',
      },
      {
        heading: '2. When Each Metric Is Suitable',
        table: {
          headers: ['Metric', 'Range', 'Best Suitable When'],
          rows: [
            ['Euclidean Distance', '[0, ∞) (0 = identical)', 'Dense continuous numeric features on similar scale'],
            ["Jaccard's Index", '[0, 1] (1 = identical sets)', 'Binary/set attributes, tags, shopping baskets (ignores 0–0)'],
            ['Cosine Similarity', '[−1, 1] (0–1 for TF-IDF)', 'High-dimensional sparse text documents ignoring length'],
          ],
        },
      },
    ],
    examTip: 'Include all 3 formula images + the 3-shape geometry diagram + a brief numeric example.',
  },

  'Basic statistical descriptions of data': {
    summary:
      'Basic statistical descriptions summarize a dataset’s center (Mean, Median, Mode) and spread/dispersion (Range, Variance, Standard Deviation, IQR/5-Number Summary).',
    sections: [
      {
        heading: '1. Central Tendency & Dispersion Formulas',
        formulaIds: ['bds-stats-dispersion'],
        points: [
          'Mean (μ) = average (sensitive to outliers); Median = middle sorted value (robust); Mode = most frequent.',
          '5-Number Summary: {Minimum, Q₁ (25%), Median Q₂ (50%), Q₃ (75%), Maximum} plotted cleanly as a Boxplot.',
        ],
      },
    ],
    examTip: 'Write Mean/Median/Mode + Variance/SD formula + 5-Number Summary (Boxplot).',
  },

  'Data cleaning and data reduction (data preprocessing)': {
    verifiedLabel: 'Unit IV High-Yield Anchor',
    summary:
      'Data preprocessing prepares raw messy records for reliable mining: Data Cleaning fixes missing/noisy entries, while Data Reduction shrinks dataset volume without losing analytical integrity.',
    sections: [
      {
        heading: '1. Data Cleaning & Reduction Methods',
        table: {
          headers: ['Phase', 'Core Techniques'],
          rows: [
            ['Data Cleaning', 'Fill missing values (mean/median/ML), Smooth noise (binning, regression, clustering), Fix duplicates'],
            ['Data Reduction', 'Dimensionality Reduction (PCA), Feature Subset Selection, Numerosity Reduction (sampling/histograms), Compression'],
          ],
        },
      },
    ],
    examTip: 'Clearly split Cleaning (missing + noisy + inconsistent) vs Reduction (dimensionality + numerosity).',
  },

  'ETL operations (types)': {
    summary:
      'ETL (Extract, Transform, Load) moves raw operational data out of heterogeneous sources, cleans/standardizes formats, and loads it into a target Data Warehouse.',
    sections: [
      {
        heading: '1. Three ETL Stages',
        diagramId: 'bds-oltp-vs-olap',
        points: [
          'Extract: Pull raw files from SQL DBs, JSON APIs, CSVs.',
          'Transform: Clean nulls, normalize dates/currencies, deduplicate, aggregate.',
          'Load: Initial bulk load or incremental delta load into warehouse tables.',
        ],
      },
    ],
    examTip: 'Write Extract, Transform, Load in exact order with 1 concrete action each.',
  },

  'Data objects and attribute types': {
    summary:
      'A dataset consists of Data Objects (rows/tuples/records) described by Attributes (columns/features), categorized as Nominal, Binary, Ordinal, or Numeric.',
    sections: [
      {
        heading: '1. Attribute Types',
        diagramId: 'bds-data-levels',
        points: [
          'Nominal (symbols/names) · Binary (Symmetric 0/1 vs Asymmetric rare 1) · Ordinal (ordered ranks) · Numeric (Interval & Ratio).',
        ],
      },
    ],
    examTip: 'Always note Symmetric vs Asymmetric Binary attributes (e.g., HIV positive test = asymmetric).',
  },

  'Data discretization techniques': {
    summary:
      'Data discretization converts continuous numeric attributes (like Age or Income) into a finite set of ordered interval labels (Youth, Adult, Senior) to simplify rule mining.',
    sections: [
      {
        heading: '1. Major Discretization Approaches',
        points: [
          'Binning: Equal-Width bins vs Equal-Frequency (quantile) bins.',
          'Histogram Analysis · Clustering-based (K-Means boundaries) · Decision-Tree (Entropy-based supervised splits) · Concept Hierarchies.',
        ],
      },
    ],
    examTip: 'Contrast Unsupervised (Equal-Width/Freq Binning) vs Supervised (Entropy-based Decision Tree) discretization.',
  },

  'Data transformation strategies and the ETL process': {
    summary:
      'Data transformation converts values into consistent analytical scales through Smoothing, Attribute Construction, Aggregation, and Normalization.',
    sections: [
      {
        heading: '1. Normalization Formulas & ETL Link',
        formulaIds: ['bds-normalization'],
        points: [
          'Min-Max Normalization scales into [0, 1]; Z-Score Standardization centers around mean 0 and SD 1; Decimal Scaling shifts decimal points.',
        ],
      },
    ],
    examTip: 'Show both Min-Max and Z-Score formula cards cleanly.',
  },

  'Basic statistical measures / central tendency of a data set': {
    summary:
      'Measures of central tendency identify a single representative center of a numeric distribution using Mean, Median, and Mode.',
    sections: [
      {
        heading: '1. Quick Definitions',
        formulaIds: ['bds-stats-dispersion'],
        points: [
          'Mean = Σx / n · Median = middle sorted value · Mode = highest-frequency value · Empirical relation: Mean − Mode ≈ 3(Mean − Median).',
        ],
      },
    ],
    examTip: 'Include the empirical formula Mean − Mode ≈ 3(Mean − Median) for extra clarity.',
  },

  // ================= UNIT V =================
  'Data types in R': {
    verifiedLabel: 'Unit V R Anchor',
    summary:
      'R provides six core atomic data types: Numeric (decimal), Integer (L suffix), Logical (TRUE/FALSE), Character (strings), Complex (a+bi), and Raw (bytes).',
    sections: [
      {
        heading: '1. Six Atomic R Data Types',
        table: {
          headers: ['Data Type', 'Example Declaration', 'typeof()'],
          rows: [
            ['Numeric', 'x <- 42.5', '"double"'],
            ['Integer', 'n <- 10L', '"integer"'],
            ['Logical', 'flag <- TRUE', '"logical"'],
            ['Character', 'name <- "BDS"', '"character"'],
            ['Complex / Raw', 'z <- 2+3i ; raw(2)', '"complex" / "raw"'],
          ],
        },
      },
    ],
    examTip: 'Note that 10 in R defaults to "double" unless written as 10L for integer.',
  },

  'R objects': {
    verifiedLabel: 'Unit V High-Yield Anchor',
    summary:
      'Everything in R is an object. The five primary compound data structures are Vectors, Lists, Matrices, Factors, and Data Frames.',
    sections: [
      {
        heading: '1. Five Core R Data Objects',
        table: {
          headers: ['R Object', 'Dimensions / Homogeneity', 'Creation Syntax'],
          rows: [
            ['Vector', '1D, Homogeneous (same type)', 'v <- c(10, 20, 30)'],
            ['List', '1D, Heterogeneous (mixed types)', 'lst <- list("Ali", 92, TRUE)'],
            ['Matrix', '2D, Homogeneous (rows × cols)', 'm <- matrix(1:6, nrow=2)'],
            ['Factor', 'Categorical levels with labels', 'f <- factor(c("S","A","B"))'],
            ['Data Frame', '2D tabular, columns can differ', 'df <- data.frame(id=1:2, score=c(88,95))'],
          ],
        },
      },
    ],
    examTip: 'Include exact creation code for Vector, List, Matrix, Factor, and Data Frame.',
  },

  'Control structures in R': {
    summary:
      'R controls program execution flow using conditional branches (if, if-else, ifelse, switch) and repetition loops (for, while, repeat with break/next).',
    sections: [
      {
        heading: '1. Key Syntax Examples',
        points: [
          'Conditional: if (marks >= 40) { print("Pass") } else { print("Fail") }',
          'Vectorized: ifelse(scores >= 50, "Pass", "Retry")',
          'Loops: for (i in 1:5) { print(i * i) } · while (n > 0) { ... } · repeat { if (done) break }',
        ],
      },
    ],
    examTip: 'Mention both standard if-else / for / while and vectorized ifelse().',
  },

  'Matrix in R — syntax and operations': {
    summary:
      'A Matrix in R is a 2-dimensional rectangular array holding elements of a single atomic type, supporting element-wise arithmetic as well as true matrix algebra.',
    sections: [
      {
        heading: '1. Syntax & Matrix Operations',
        points: [
          'Create: A <- matrix(1:4, nrow=2, ncol=2, byrow=TRUE)',
          'Element-wise add/multiply: A + B, A * B',
          'True Matrix Multiply: A %*% B · Transpose: t(A) · Inverse: solve(A) · Determinant: det(A)',
        ],
      },
    ],
    examTip: 'Explicitly contrast A * B (element-wise) vs A %*% B (matrix multiplication).',
  },

  'Installation of R Software and R Studio': {
    summary:
      'Installing an R development environment takes two clean steps: first install the base R language engine from CRAN, then install RStudio IDE on top of it.',
    sections: [
      {
        heading: '1. Step-by-Step Setup & IDE Panes',
        points: [
          'Step 1 (Base R): Download installer for Windows/macOS/Linux from cran.r-project.org and verify with R --version.',
          'Step 2 (RStudio IDE): Download RStudio Desktop from posit.co; auto-detects base R.',
          '4 RStudio Panes: Script Editor (top-left), Console (bottom-left), Environment/History (top-right), Plots/Packages/Help (bottom-right).',
          'Packages: install.packages("ggplot2") and load via library(ggplot2).',
        ],
      },
    ],
    examTip: 'Always mention CRAN first → RStudio second, plus the 4 RStudio panes and install.packages().',
  },

  'Functions in R': {
    summary:
      'Functions in R are reusable first-class code blocks defined with the function() keyword, supporting default arguments and automatic return of the last evaluated expression.',
    sections: [
      {
        heading: '1. User-Defined & Built-In Functions',
        points: [
          'Syntax: square_add <- function(a, b = 1) { return(a^2 + b) }',
          'Built-In Examples: mean(x), sd(x), sum(x), length(x), summary(df).',
        ],
      },
    ],
    examTip: 'Write a 3-line custom function with a default parameter + call example.',
  },

  'Debugging and simulation in R': {
    summary:
      'R provides built-in interactive debugging tools to trace runtime errors alongside vectorized random-number functions for Monte Carlo simulations.',
    sections: [
      {
        heading: '1. Debugging Tools & Simulation Functions',
        points: [
          'Debugging: traceback() (call stack after error), debug(fn) (step line-by-line), browser() (pause breakpoint), trace().',
          'Simulation: set.seed(42) for reproducibility; rnorm(100, mean=50, sd=10), runif(), rbinom(), sample().',
        ],
      },
    ],
    examTip: 'Remember traceback() + browser() for debugging and set.seed() + rnorm()/sample() for simulation.',
  },

  'Vector vs List in R': {
    summary:
      'A Vector stores elements of strictly the SAME data type (homogeneous), whereas a List can hold mixed types including numbers, strings, vectors, and nested data frames (heterogeneous).',
    sections: [
      {
        heading: '1. Quick Comparison',
        points: [
          'Vector: c(1, 2, 3) — atomic, coerces mixed entries to character; indexed by v[1].',
          'List: list(id=1, name="Ali", scores=c(80,90)) — preserves mixed types; indexed by lst[[1]] or lst$name.',
        ],
      },
    ],
    examTip: 'Homogeneous c() vs Heterogeneous list() + [] vs [[]] indexing earns full 2M.',
  },

  'R variables and data types declaration in R Studio': {
    summary:
      'R uses dynamic typing with the leftward assignment operator <- (preferred over =), automatically inferring variable types without pre-declaration.',
    sections: [
      {
        heading: '1. Declaration & Inspection Rules',
        points: [
          'Valid names start with a letter or dot (not followed by a digit) and are case-sensitive.',
          'Examples: age <- 21L; gpa <- 8.9; dept <- "CSE"; passed <- TRUE. Check via class(gpa) and typeof(age).',
        ],
      },
    ],
    examTip: 'Show <- assignment operator, class(), and typeof().',
  },

  'R program — vector, list, data frame, operators, loop, debugging': {
    summary:
      'A complete R workflow combines data structures (c, list, data.frame), arithmetic/logical vector operations, conditional loops, and traceback()/browser() verification.',
    sections: [
      {
        heading: '1. Complete Exam-Ready R Snippet',
        points: [
          'v <- c(10, 20, 30); v_double <- v * 2; flag <- v > 15',
          'lst <- list(title="BDS", scores=v)',
          'df <- data.frame(name=c("A","B"), marks=c(52, 38))',
          'for (m in df$marks) { print(ifelse(m >= 40, "Pass", "Fail")) }',
          'Debug: Wrap logic in browser() or inspect errors immediately via traceback().',
        ],
      },
    ],
    examTip: 'Write clean, runnable 6-line R code covering vector, list, data.frame, loop, and traceback().',
  },
};

function normKey(s: string): string {
  return s
    .toLowerCase()
    .replace(/\[[^\]]+\]/g, '')
    .replace(/^[\d]+[a-z]?[.)\s]+/, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function resolveBdsAnswer(
  question: string,
  matchedTopic: string | null,
  marks: number,
  unit: string
): AnswerSpec {
  // 1. Check verified 76 answers extracted from Legezt_Strategy_BDS_Model_Papers_With_Answers.pdf
  const pdfHit = PDF_QA_MAP[normKey(question)];
  if (pdfHit && pdfHit.body.length > 40) {
    const rawParas = pdfHit.body
      .split(/\n{2,}/)
      .map((p) => p.replace(/\n+/g, ' ').trim())
      .filter(Boolean);
    const topicSpec = matchedTopic ? BDS_TOPIC_ANSWERS[matchedTopic] : undefined;
    return {
      summary: rawParas[0] ?? topicSpec?.summary ?? pdfHit.body,
      verifiedLabel: `Verified BDS Model Paper (${pdfHit.tag})`,
      sections: [
        {
          heading: '1. Model Paper Verified Answer',
          paragraph: rawParas.slice(1, 3).join(' ') || undefined,
          points: rawParas.length > 3 ? rawParas.slice(3, 8) : undefined,
          formulaIds: topicSpec?.sections.flatMap((s) => s.formulaIds ?? []),
          diagramId: topicSpec?.sections.find((s) => s.diagramId)?.diagramId,
        },
        ...(topicSpec?.sections.filter((s) => s.table) ?? []),
      ],
      examTip:
        topicSpec?.examTip ??
        `Keep definitions crisp and structured (${unit}, ${marks}M).`,
    };
  }

  // 2. Canonical Topic Answer
  if (matchedTopic && BDS_TOPIC_ANSWERS[matchedTopic]) {
    return BDS_TOPIC_ANSWERS[matchedTopic];
  }

  // 3. Clean synthesized exam fallback for official SET-1/SET-2 questions
  return {
    summary: `Exam answer for "${question}" (${unit}, ${marks} Marks) grounded in the official BDS syllabus.`,
    sections: [
      {
        heading: '1. Core Explanation',
        points: [
          'Define the key Data Science / R concept directly in simple, clear terms.',
          'Give 2–3 structured characteristics or syntax steps with one concrete dataset/code example.',
        ],
      },
    ],
    examTip: `Pair the definition with one short dataset/code example for full ${marks}M credit.`,
  };
}
