// Auto-generated from db.json by sync-db.ps1 — do not edit manually.
window.KNOWHOW_DB = {
  "schema_version": "1.0.0",
  "name": "Knowledge Tower — Local NoSQL Know-How Base",
  "description": "An open-source, zero-server local NoSQL document knowledge base built on the 4-level Knowledge Tower distillation model and a Group -> Subgroup -> Category taxonomy.",
  "updated_at": "2026-12-15T13:45:00+01:00",
  "tower_levels": [
    {
      "level": 1,
      "slug": "foundation",
      "name": "Foundation",
      "subtitle": "Raw Capture",
      "description": "Quick notes, definitions, quotes, links, and raw observations captured before deep structuring."
    },
    {
      "level": 2,
      "slug": "processing",
      "name": "Processing",
      "subtitle": "Structured Context",
      "description": "Organized summaries, structured frameworks, literature matrices, and interconnected notes."
    },
    {
      "level": 3,
      "slug": "application",
      "name": "Application",
      "subtitle": "Playbooks & SOPs",
      "description": "Actionable how-to guides, standard operating procedures, checklists, and daily protocols."
    },
    {
      "level": 4,
      "slug": "summit",
      "name": "Summit",
      "subtitle": "Mental Models & Synthesis",
      "description": "High-leverage mental models, cross-domain syntheses, and strategic architectural trade-offs."
    }
  ],
  "taxonomy": {
    "groups": [
      {
        "id": "science-and-research",
        "name": "Science & Research",
        "description": "Scientific inquiry, literature synthesis, experimental methodology, and statistical analysis.",
        "subgroups": [
          {
            "id": "research-methodology",
            "name": "Research Methodology",
            "categories": [
              {
                "id": "scientific-method",
                "name": "Scientific Method",
                "aliases": ["science", "method", "hypothesis", "empirical", "inquiry"]
              },
              {
                "id": "literature-reviews",
                "name": "Literature Reviews",
                "aliases": ["papers", "literature", "review", "citations", "research"]
              },
              {
                "id": "experimental-design",
                "name": "Experimental Design",
                "aliases": ["experiments", "ab-testing", "trials", "lab"]
              }
            ]
          },
          {
            "id": "data-and-analysis",
            "name": "Data & Analysis",
            "categories": [
              {
                "id": "statistics-and-metrics",
                "name": "Statistics & Metrics",
                "aliases": ["stats", "metrics", "analytics", "data"]
              }
            ]
          }
        ]
      },
      {
        "id": "management-and-strategy",
        "name": "Management & Strategy",
        "description": "Strategic decision-making, project execution, governance, and team operations.",
        "subgroups": [
          {
            "id": "decision-frameworks",
            "name": "Decision Frameworks",
            "categories": [
              {
                "id": "mental-models",
                "name": "Mental Models",
                "aliases": ["decisions", "thinking", "models", "strategy", "first-principles"]
              }
            ]
          },
          {
            "id": "project-and-team-operations",
            "name": "Project & Team Operations",
            "categories": [
              {
                "id": "project-management",
                "name": "Project Management",
                "aliases": ["projects", "agile", "planning", "delivery", "roadmap"]
              },
              {
                "id": "team-operations",
                "name": "Team Operations",
                "aliases": ["management", "leadership", "okrs", "team", "operations"]
              }
            ]
          }
        ]
      },
      {
        "id": "knowledge-systems-and-pkm",
        "name": "Knowledge Systems & PKM",
        "description": "Personal and organizational knowledge collection, taxonomy design, tagging, and AI retrieval.",
        "subgroups": [
          {
            "id": "pkm-methodology",
            "name": "Methodology",
            "categories": [
              {
                "id": "knowledge-tower",
                "name": "Knowledge Tower",
                "aliases": ["tower", "know-how", "pkm", "knowledge-base", "distillation"]
              },
              {
                "id": "taxonomy-and-tagging",
                "name": "Taxonomy & Tagging",
                "aliases": ["tags", "keywords", "slugs", "zettelkasten", "taxonomy"]
              }
            ]
          },
          {
            "id": "ai-and-retrieval",
            "name": "AI & Retrieval",
            "categories": [
              {
                "id": "rag-and-indexing",
                "name": "RAG & Indexing",
                "aliases": ["rag", "search", "ai", "nosql", "indexing"]
              }
            ]
          }
        ]
      },
      {
        "id": "technology-and-engineering",
        "name": "Technology & Engineering",
        "description": "Software architecture, system design, DevOps procedures, and engineering automation.",
        "subgroups": [
          {
            "id": "software-architecture",
            "name": "Software Architecture",
            "categories": [
              {
                "id": "system-design",
                "name": "System Design",
                "aliases": ["architecture", "microservices", "monolith", "scalability", "design"]
              }
            ]
          },
          {
            "id": "devops-and-automation",
            "name": "DevOps & Automation",
            "categories": [
              {
                "id": "cicd-and-pipelines",
                "name": "CI/CD & Pipelines",
                "aliases": ["devops", "cicd", "deployment", "automation", "github-actions"]
              }
            ]
          }
        ]
      },
      {
        "id": "productivity-and-learning",
        "name": "Productivity & Learning",
        "description": "Focus systems, time management protocols, deliberate practice, and retention habits.",
        "subgroups": [
          {
            "id": "time-and-focus",
            "name": "Time & Focus",
            "categories": [
              {
                "id": "focus-protocols",
                "name": "Focus Protocols",
                "aliases": ["deep-work", "focus", "time-blocking", "productivity"]
              }
            ]
          },
          {
            "id": "learning-systems",
            "name": "Learning Systems",
            "categories": [
              {
                "id": "memory-and-learning",
                "name": "Memory & Learning",
                "aliases": ["learning", "spaced-repetition", "study", "habits"]
              }
            ]
          }
        ]
      },
      {
        "id": "mathematics",
        "name": "Mathematics",
        "description": "Complete map of mathematics: axiomatic foundations, core branches, universal constants, historic achievements, and open frontiers.",
        "subgroups": [
          {
            "id": "math-foundations",
            "name": "Foundations & Axioms",
            "categories": [
              {
                "id": "logic-and-set-theory",
                "name": "Logic & Set Theory",
                "aliases": ["math", "mathematics", "axioms", "assumptions", "zfc", "peano", "logic", "foundations"]
              },
              {
                "id": "foundational-principles",
                "name": "Proof Methods & Principles",
                "aliases": ["math", "proofs", "induction", "contradiction", "principles"]
              }
            ]
          },
          {
            "id": "math-core-branches",
            "name": "Core Branches",
            "categories": [
              {
                "id": "arithmetic-and-number-theory",
                "name": "Arithmetic & Number Theory",
                "aliases": ["math", "arithmetic", "number-theory", "primes", "numbers"]
              },
              {
                "id": "algebra-and-structures",
                "name": "Algebra & Structures",
                "aliases": ["math", "algebra", "linear-algebra", "groups", "rings", "fields"]
              },
              {
                "id": "geometry-and-topology",
                "name": "Geometry & Topology",
                "aliases": ["math", "geometry", "topology", "manifolds", "euclid"]
              },
              {
                "id": "calculus-and-analysis",
                "name": "Calculus & Analysis",
                "aliases": ["math", "calculus", "analysis", "derivatives", "integrals", "pde", "ode"]
              },
              {
                "id": "probability-and-statistics",
                "name": "Probability & Statistics",
                "aliases": ["math", "probability", "statistics", "bayes", "stochastic"]
              },
              {
                "id": "discrete-and-applied-math",
                "name": "Discrete & Applied Math",
                "aliases": ["math", "discrete", "combinatorics", "graphs", "game-theory", "optimization"]
              }
            ]
          },
          {
            "id": "math-constants",
            "name": "Mathematical Constants",
            "categories": [
              {
                "id": "fundamental-constants",
                "name": "Fundamental Constants",
                "aliases": ["math", "constants", "pi", "euler", "golden-ratio", "feigenbaum", "apery"]
              }
            ]
          },
          {
            "id": "math-achievements",
            "name": "Achievements & Frontiers",
            "categories": [
              {
                "id": "major-theorems-and-milestones",
                "name": "Major Theorems & Milestones",
                "aliases": ["math", "achievements", "milestones", "theorems", "history", "breakthroughs"]
              },
              {
                "id": "open-problems-and-frontiers",
                "name": "Millennium & Open Problems",
                "aliases": ["math", "millennium", "open-problems", "conjectures", "riemann", "p-vs-np"]
              }
            ]
          }
        ]
      }
    ]
  },
  "documents": [
    {
      "id": "sci-001",
      "slug": "scientific-method-foundation",
      "title": "The Scientific Method",
      "group": "science-and-research",
      "subgroup": "research-methodology",
      "category": "scientific-method",
      "tower_level": 1,
      "keywords": [
        "scientific-method",
        "research-basics",
        "empirical-evidence",
        "hypothesis-testing"
      ],
      "summary": "A foundational overview of the systematic process for scientific inquiry.",
      "content": "The scientific method is a systematic process for exploring observations and answering questions. It involves observation, hypothesis formulation, experimentation, data analysis, and conclusion.\n\nBy relying on testable predictions and controlled measurements, this method ensures that findings remain reproducible and verifiable through empirical evidence.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["literature-review-framework", "first-principles-thinking"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "sci-002",
      "slug": "literature-review-framework",
      "title": "Literature Review Framework",
      "group": "science-and-research",
      "subgroup": "research-methodology",
      "category": "literature-reviews",
      "tower_level": 2,
      "keywords": [
        "literature-review",
        "research-synthesis",
        "academic-writing",
        "systematic-review"
      ],
      "summary": "A structured approach to synthesizing existing research and spotting knowledge gaps.",
      "content": "Effective literature reviews require identifying recurring themes, evaluating underlying methodology, and spotting unresolved research gaps.\n\nUse a synthesis matrix to organize findings across multiple papers, focusing on the 'how' and 'why' of previous results rather than merely summarizing individual works in isolation.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["scientific-method-foundation", "zettelkasten-tagging-schema"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "mgt-001",
      "slug": "first-principles-thinking",
      "title": "First Principles Thinking",
      "group": "management-and-strategy",
      "subgroup": "decision-frameworks",
      "category": "mental-models",
      "tower_level": 4,
      "keywords": [
        "first-principles",
        "decision-making",
        "mental-models",
        "strategy",
        "logic"
      ],
      "summary": "A mental model for breaking down complex problems into fundamental truths.",
      "content": "First principles thinking involves deconstructing a problem into its most fundamental, undeniable truths and reasoning upward from there.\n\nIt avoids passive reasoning by analogy and fosters genuine innovation by exposing the real constraints of a system before designing a strategy or solution.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["scientific-method-foundation", "microservices-monolith-synthesis"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "pkm-001",
      "slug": "knowledge-tower-model",
      "title": "Knowledge Tower Model",
      "group": "knowledge-systems-and-pkm",
      "subgroup": "pkm-methodology",
      "category": "knowledge-tower",
      "tower_level": 1,
      "keywords": [
        "knowledge-tower",
        "pkm-basics",
        "information-architecture",
        "taxonomy"
      ],
      "summary": "The core 4-level framework for organizing personal and organizational knowledge.",
      "content": "The Knowledge Tower consists of four progressive levels:\n• Level 1 — Foundation (Raw Capture): quick notes, definitions, and raw sources.\n• Level 2 — Processing (Structured Context): summaries, matrices, and linked notes.\n• Level 3 — Application (Playbooks & SOPs): repeatable checklists and procedures.\n• Level 4 — Summit (Mental Models & Synthesis): cross-domain principles and trade-offs.\n\nThis hierarchy ensures that collected information moves from raw noise to actionable wisdom through intentional curation.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["zettelkasten-tagging-schema"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "pkm-002",
      "slug": "zettelkasten-tagging-schema",
      "title": "Zettelkasten Tagging Schema",
      "group": "knowledge-systems-and-pkm",
      "subgroup": "pkm-methodology",
      "category": "taxonomy-and-tagging",
      "tower_level": 2,
      "keywords": [
        "zettelkasten",
        "tagging-system",
        "knowledge-graph",
        "metadata",
        "pkm"
      ],
      "summary": "A standardized slug and tagging schema for interconnected, AI-searchable notes.",
      "content": "Use a clean taxonomy (Group -> Subgroup -> Category) paired with lowercase kebab-case slugs and concise keywords to preserve context across the knowledge base.\n\nTags should describe both the 'what' (domain topic) and the 'how' (functional type such as sop, framework, or review) to enable multi-dimensional retrieval. Avoid over-tagging; prioritize explicit relations that create a web of association over isolated labels.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["knowledge-tower-model", "literature-review-framework"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "tech-001",
      "slug": "cicd-pipeline-sop",
      "title": "CI/CD Pipeline SOP",
      "group": "technology-and-engineering",
      "subgroup": "devops-and-automation",
      "category": "cicd-and-pipelines",
      "tower_level": 3,
      "keywords": [
        "cicd",
        "devops",
        "deployment-sop",
        "automation",
        "github-actions"
      ],
      "summary": "Standard operating procedure for automated build, test, and deployment pipelines.",
      "content": "Standard release workflow:\n1. Merge reviewed code into the main branch.\n2. Trigger automated linting and unit tests.\n3. Build and tag the container image.\n4. Deploy automatically to the staging environment.\n5. Run smoke tests and QA verification.\n6. Promote the verified artifact to production upon approval.\n\nEnsure build logs, release versions, and rollback scripts are captured in central monitoring.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["microservices-monolith-synthesis"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "tech-002",
      "slug": "microservices-monolith-synthesis",
      "title": "Microservices vs Monolith Synthesis",
      "group": "technology-and-engineering",
      "subgroup": "software-architecture",
      "category": "system-design",
      "tower_level": 4,
      "keywords": [
        "microservices",
        "monolith",
        "architecture-synthesis",
        "scalability",
        "system-design"
      ],
      "summary": "A high-level synthesis of architectural trade-offs between monolithic and distributed systems.",
      "content": "Choosing between a modular monolith and microservices is a trade-off between simplicity and independent scalability.\n\nMonoliths offer faster initial development, straightforward debugging, and lower operational overhead. Microservices enable independent scaling, team autonomy, and fault isolation, but introduce network latency, eventual consistency, and significant distributed-system complexity.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["cicd-pipeline-sop", "first-principles-thinking"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "prod-001",
      "slug": "deep-work-protocol",
      "title": "Deep Work Protocol",
      "group": "productivity-and-learning",
      "subgroup": "time-and-focus",
      "category": "focus-protocols",
      "tower_level": 3,
      "keywords": [
        "deep-work",
        "focus-protocol",
        "productivity-sop",
        "time-blocking"
      ],
      "summary": "A repeatable daily protocol for sustaining high-concentration cognitive sessions.",
      "content": "Schedule dedicated 90-minute time blocks for high-cognitive tasks during peak biological alertness periods.\n\nBefore each block, define a single concrete output, silence all notifications, enable a visible 'Do Not Disturb' signal, and close with a short shutdown ritual to capture open loops into Level 1 notes before leaving focus mode.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["knowledge-tower-model"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "math-001",
      "slug": "math-axioms-and-foundations",
      "title": "Axiomatic Foundations of Mathematics",
      "group": "mathematics",
      "subgroup": "math-foundations",
      "category": "logic-and-set-theory",
      "tower_level": 4,
      "keywords": [
        "mathematics",
        "formal-logic",
        "peano-axioms",
        "zfc-theory",
        "category-theory",
        "mathematical-axioms"
      ],
      "summary": "Core foundational assumptions, logical structures, and axiomatic systems underpinning all mathematical reasoning.",
      "content": "• Formal Logic: The structural basis for deductive reasoning using propositional and first-order predicate calculus.\n• Peano Axioms: Define the natural numbers ℕ through a zero element, successor function, and induction.\n• ZFC Set Theory: The standard foundation of modern mathematics (including Extensionality, Power Set, Infinity, Replacement, Regularity, and the Axiom of Choice).\n• Euclid's Five Postulates: The classical geometric assumptions governing lines, circles, angles, and parallelism.\n• Category Theory: A high-level unifying abstraction focusing on objects and morphisms (structure-preserving maps) rather than internal set elements.\n• Consistency & Completeness: The pursuit of contradiction-free formal systems, bounded by Gödel's Incompleteness Theorems.\n• Mathematical Structuralism: The view that mathematical objects are defined by their relations within a system rather than intrinsic isolated properties.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["math-proof-methods-and-principles", "math-historic-milestones", "first-principles-thinking"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "math-002",
      "slug": "math-proof-methods-and-principles",
      "title": "Core Proof Methods and Principles",
      "group": "mathematics",
      "subgroup": "math-foundations",
      "category": "foundational-principles",
      "tower_level": 3,
      "keywords": [
        "mathematics",
        "direct-proof",
        "mathematical-induction",
        "contradiction",
        "pigeonhole-principle",
        "cantor-diagonalization"
      ],
      "summary": "An overview of the primary logical proof techniques used to establish mathematical truths and verify theorems.",
      "content": "• Direct Proof: Deriving a conclusion directly from axioms and premises using valid rules of inference.\n• Proof by Contradiction: Assuming the negation of a statement and deriving a logical impossibility.\n• Proof by Contrapositive: Proving 'If P, then Q' by demonstrating the logically equivalent 'If not Q, then not P'.\n• Mathematical Induction: Proving a base case and an inductive step to establish a property across all natural numbers ℕ.\n• Pigeonhole Principle: If n items are placed into m containers with n > m, at least one container must hold more than one item.\n• Cantor Diagonalization: A technique proving uncountability of ℝ and revealing distinct cardinalities of infinity.\n• Constructive vs. Non-constructive Proofs: Constructing an explicit witness versus proving existence without producing one.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["math-axioms-and-foundations", "math-arithmetic-and-number-theory"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "math-003",
      "slug": "math-arithmetic-and-number-theory",
      "title": "Arithmetic and Number Theory",
      "group": "mathematics",
      "subgroup": "math-core-branches",
      "category": "arithmetic-and-number-theory",
      "tower_level": 2,
      "keywords": [
        "mathematics",
        "number-hierarchy",
        "fundamental-theorem",
        "modular-arithmetic",
        "diophantine-equations",
        "prime-numbers"
      ],
      "summary": "A study of number systems, prime factorization, divisibility, and the arithmetic properties of integers.",
      "content": "• Number Hierarchy: Nested inclusion of number systems ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ, extending further to quaternions ℍ and octonions.\n• Prime Numbers: The indivisible building blocks of ℤ with exactly two positive divisors.\n• Fundamental Theorem of Arithmetic: Every integer greater than 1 has a unique prime factorization (up to order).\n• Modular Arithmetic: Arithmetic performed on integers modulo n, foundational to modern cryptography and group theory.\n• Diophantine Equations: Polynomial equations where only integer solutions are sought.\n• Analytic Number Theory: Using complex analysis to study prime distribution and the Riemann zeta function.\n• Algebraic Number Theory: Studying algebraic numbers, rings of integers, and field extensions.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["math-algebra-and-structures", "math-fundamental-theorems", "math-millennium-and-open-problems"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "math-004",
      "slug": "math-algebra-and-structures",
      "title": "Algebra and Algebraic Structures",
      "group": "mathematics",
      "subgroup": "math-core-branches",
      "category": "algebra-and-structures",
      "tower_level": 2,
      "keywords": [
        "mathematics",
        "linear-algebra",
        "abstract-algebra",
        "group-theory",
        "vector-spaces",
        "galois-theory"
      ],
      "summary": "Algebra explores mathematical structures and operations, from linear vector spaces to abstract symmetry and Galois theory.",
      "content": "• Elementary & Polynomial Algebra: Symbolic manipulation of variables, equations, and polynomial roots.\n• Linear Algebra: Vector spaces, linear transformations, matrices, eigenvalues, eigenvectors, and Singular Value Decomposition (SVD).\n• Abstract Algebra: Axiomatic structures including groups (symmetry), rings (generalized arithmetic), and fields (division).\n• Galois Theory: Connects field extensions and group theory to characterize the solvability of polynomial equations.\n• Boolean Algebra: Algebraic foundation of binary logic gates and set operations.\n• Universal Algebra: Generalizes algebraic structures by studying operations and identities across arbitrary sets.\n• Core Concepts: Basis, dimension, kernel, homomorphism, and isomorphism—underpinning physics, cryptography, and machine learning.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["math-arithmetic-and-number-theory", "math-geometry-and-topology", "math-fundamental-theorems"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "math-005",
      "slug": "math-geometry-and-topology",
      "title": "Geometry and Topology",
      "group": "mathematics",
      "subgroup": "math-core-branches",
      "category": "geometry-and-topology",
      "tower_level": 2,
      "keywords": [
        "mathematics",
        "differential-geometry",
        "topology",
        "manifolds",
        "algebraic-geometry",
        "homology"
      ],
      "summary": "Geometry and topology study space, shape, curvature, and continuity across rigid and continuous transformations.",
      "content": "• Euclidean & Non-Euclidean Geometry: Covers flat, hyperbolic, and elliptic spaces defined by variations of the parallel postulate.\n• Analytic & Projective Geometry: Represents geometric objects via coordinates and studies invariants under projection.\n• Differential Geometry: Examines smooth manifolds, curvature, geodesics, and tensor fields—forming the mathematical framework of General Relativity.\n• Algebraic Geometry: Studies solution sets of polynomial equations as geometric varieties and schemes.\n• Topology: Investigates properties preserved under continuous deformation (homeomorphisms), including homotopy, homology, and the Euler characteristic.\n• Core Concepts: Metric tensors, genus, fundamental groups, and topological invariants describing local and global shape.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["math-algebra-and-structures", "math-calculus-and-analysis", "math-fundamental-theorems"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "math-006",
      "slug": "math-calculus-and-analysis",
      "title": "Calculus and Mathematical Analysis",
      "group": "mathematics",
      "subgroup": "math-core-branches",
      "category": "calculus-and-analysis",
      "tower_level": 2,
      "keywords": [
        "mathematics",
        "real-analysis",
        "complex-analysis",
        "differential-equations",
        "functional-analysis",
        "fourier-transforms"
      ],
      "summary": "Analysis provides the rigorous foundation for limits, continuity, integration, and the study of continuous change.",
      "content": "• Calculus Foundations: Limits, derivatives, and integrals unified by the Fundamental Theorem of Calculus.\n• Multivariable & Vector Calculus: Extends differentiation and integration to higher dimensions via gradients, divergence, and curl.\n• Real & Complex Analysis: Rigorous treatment of continuity, convergence, measure theory, and holomorphic functions (Cauchy-Riemann equations).\n• Differential Equations: Models dynamical systems through Ordinary Differential Equations (ODEs) and Partial Differential Equations (PDEs).\n• Functional Analysis: Studies infinite-dimensional vector spaces (Banach and Hilbert spaces) and linear operators.\n• Integral Transforms: Fourier and Laplace transforms for decomposing signals and solving linear differential systems.\n• Core Tools: Taylor series, Lebesgue integration, and convergence criteria.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["math-geometry-and-topology", "math-fundamental-constants", "math-fundamental-theorems"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "math-007",
      "slug": "math-probability-and-statistics",
      "title": "Probability and Statistical Theory",
      "group": "mathematics",
      "subgroup": "math-core-branches",
      "category": "probability-and-statistics",
      "tower_level": 2,
      "keywords": [
        "mathematics",
        "kolmogorov-axioms",
        "random-variables",
        "central-limit-theorem",
        "bayes-theorem",
        "stochastic-processes"
      ],
      "summary": "Axiomatic probability, random variables, key distributions, stochastic processes, and statistical inference.",
      "content": "• Kolmogorov Axioms: Ground probability rigorously as a normalized measure on a sigma-algebra.\n• Random Variables: Map outcomes from sample spaces to real numbers, classified as discrete or continuous.\n• Key Distributions: Binomial (discrete trials), Poisson (counts in intervals), Exponential (waiting times), and Normal (Gaussian).\n• Bayes' Theorem: Provides the exact rule for updating prior probabilities given new observed evidence.\n• Law of Large Numbers: Guarantees sample means converge to expected values as sample size n approaches infinity.\n• Central Limit Theorem: States that normalized sums of independent random variables converge toward a Normal distribution.\n• Stochastic Processes: Model random systems evolving over time, including Markov chains, martingales, and Brownian motion.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["math-calculus-and-analysis", "math-discrete-and-applied", "scientific-method-foundation"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "math-008",
      "slug": "math-discrete-and-applied",
      "title": "Discrete and Applied Mathematics",
      "group": "mathematics",
      "subgroup": "math-core-branches",
      "category": "discrete-and-applied-math",
      "tower_level": 3,
      "keywords": [
        "mathematics",
        "combinatorics",
        "graph-theory",
        "game-theory",
        "information-theory",
        "optimization"
      ],
      "summary": "Finite structures, graph networks, algorithmic computation, optimization, game theory, and information theory.",
      "content": "• Combinatorics: Studies finite discrete structures, permutations, combinations, and enumeration principles.\n• Graph Theory: Models networks, paths, flows, and connectivity through vertices and edges.\n• Game Theory: Analyzes strategic multi-agent interactions and equilibrium concepts such as Nash equilibrium.\n• Information Theory: Quantifies uncertainty, channel capacity, and compression via Shannon entropy.\n• Optimization: Finds extrema of objective functions using linear, convex, and combinatorial optimization.\n• Numerical Analysis: Designs stable algorithms for approximating solutions to continuous mathematical problems.\n• Computability & Complexity Theory: Classifies problems by algorithmic solvability and resource bounds (such as P and NP).",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["math-probability-and-statistics", "math-millennium-and-open-problems"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "math-009",
      "slug": "math-fundamental-constants",
      "title": "Fundamental Mathematical Constants",
      "group": "mathematics",
      "subgroup": "math-constants",
      "category": "fundamental-constants",
      "tower_level": 1,
      "keywords": [
        "mathematics",
        "mathematical-constants",
        "pi",
        "euler-number",
        "golden-ratio",
        "feigenbaum-constants"
      ],
      "summary": "A reference compendium of universal mathematical constants, their approximate numeric values, and core roles.",
      "content": "• π (Pi) ≈ 3.14159: Ratio of a circle's circumference to its diameter; ubiquitous across geometry and analysis.\n• e (Euler's number) ≈ 2.71828: Base of the natural logarithm and continuous compound growth.\n• i (Imaginary unit): Defined by i² = -1; foundation of complex numbers ℂ.\n• φ (Golden ratio) ≈ 1.61803: Positive solution to x² - x - 1 = 0; limit ratio of consecutive Fibonacci numbers.\n• √2 (Pythagoras' constant) ≈ 1.41421: Diagonal of a unit square; first proven irrational number.\n• γ (Euler-Mascheroni constant) ≈ 0.57721: Limiting difference between the harmonic series and natural logarithm.\n• δ (Feigenbaum delta) ≈ 4.66920: Universal scaling ratio in period-doubling chaos bifurcations.\n• α (Feigenbaum alpha) ≈ 2.50290: Scaling factor for bifurcation tine widths in chaotic maps.\n• ζ(3) (Apéry's constant) ≈ 1.20205: Value of the Riemann zeta function at s = 3 (proven irrational).\n• G (Catalan's constant) ≈ 0.91596: Alternating sum of reciprocal odd squares, appearing in combinatorics.\n• K₀ (Khinchin's constant) ≈ 2.68545: Geometric mean of continued fraction coefficients for almost all real numbers.\n• A (Glaisher-Kinkelin constant) ≈ 1.28243: Appears in asymptotic expansions of the Barnes G-function and hyperfactorials.\n• C₁₀ (Champernowne constant) ≈ 0.12345678910...: Transcendental normal number formed by concatenating base-10 integers.\n• Ω (Omega constant) ≈ 0.56714: Solution to Ω · e^Ω = 1, i.e., Lambert W(1).",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["math-calculus-and-analysis", "math-historic-milestones"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "math-010",
      "slug": "math-historic-milestones",
      "title": "Major Historical Milestones in Mathematics",
      "group": "mathematics",
      "subgroup": "math-achievements",
      "category": "major-theorems-and-milestones",
      "tower_level": 4,
      "keywords": [
        "mathematics",
        "mathematical-history",
        "achievements",
        "godel-incompleteness",
        "fermat-last-theorem",
        "poincare-conjecture"
      ],
      "summary": "A chronological overview of the landmark breakthroughs and achievements that shaped mathematical history.",
      "content": "• Pythagorean Theorem: Established the foundational metric relationship between sides of right-angled triangles.\n• Euclid's Elements (~300 BCE): Formalized the axiomatic-deductive method and proved the infinitude of prime numbers.\n• Zero & Positional Notation: Revolutionized arithmetic, algebra, and scalable numerical computation.\n• Analytic Geometry (Descartes) & Calculus (Newton, Leibniz): Unified algebra with geometry and enabled mathematical modeling of motion and change.\n• Euler's Identity (e^(iπ) + 1 = 0) & Graph Theory: Connected five core constants and founded modern topology and network theory.\n• Non-Euclidean Geometry (Lobachevsky, Bolyai, Riemann): Overturned Euclid's parallel postulate and enabled curved-space physics.\n• Cantor's Set Theory: Proved that infinities come in distinct cardinalities.\n• Gödel's Incompleteness Theorems (1931): Proved every consistent, sufficiently expressive formal system contains true but unprovable statements.\n• Turing Computability (1936): Defined formal algorithms and the theoretical limits of computation.\n• Classification of Finite Simple Groups: Completed the 'periodic table' of finite symmetries.\n• Fermat's Last Theorem (Andrew Wiles, 1994): Resolved a 358-year problem using modular forms and elliptic curves.\n• Poincaré Conjecture (Grigori Perelman, 2003): Resolved the topology of 3-manifolds via Ricci flow with surgery.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["math-axioms-and-foundations", "math-fundamental-theorems", "math-millennium-and-open-problems"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "math-011",
      "slug": "math-fundamental-theorems",
      "title": "Core Unifying Theorems of Mathematics",
      "group": "mathematics",
      "subgroup": "math-achievements",
      "category": "major-theorems-and-milestones",
      "tower_level": 4,
      "keywords": [
        "mathematics",
        "unifying-theorems",
        "fundamental-theorems",
        "noether-theorem",
        "stokes-theorem",
        "langlands-program"
      ],
      "summary": "The central theorems that create deep structural unity across arithmetic, algebra, geometry, analysis, and physics.",
      "content": "• Fundamental Theorem of Arithmetic: Every integer > 1 factors uniquely into prime numbers.\n• Fundamental Theorem of Algebra: Every non-constant polynomial with complex coefficients has at least one root in ℂ.\n• Fundamental Theorem of Calculus: Links differentiation and integration as inverse operations.\n• Prime Number Theorem: Describes the asymptotic density of prime numbers via x / ln(x).\n• Generalized Stokes' Theorem: Unifies Green's theorem, Divergence theorem, and classical Stokes' theorem on manifolds.\n• Gauss-Bonnet Theorem: Connects local Gaussian curvature of a surface to its global topological Euler characteristic.\n• Noether's Theorem: Establishes that every continuous symmetry of a physical action yields a conservation law.\n• Atiyah-Singer Index Theorem: Links the analytical index of elliptic differential operators to topological invariants.\n• Langlands Program: A grand unifying web of conjectures bridging number theory, algebraic geometry, and representation theory.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["math-historic-milestones", "math-arithmetic-and-number-theory", "math-algebra-and-structures", "math-geometry-and-topology", "math-calculus-and-analysis"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    },
    {
      "id": "math-012",
      "slug": "math-millennium-and-open-problems",
      "title": "Millennium Prize Problems and Open Frontiers",
      "group": "mathematics",
      "subgroup": "math-achievements",
      "category": "open-problems-and-frontiers",
      "tower_level": 4,
      "keywords": [
        "mathematics",
        "millennium-problems",
        "riemann-hypothesis",
        "p-vs-np",
        "navier-stokes",
        "unsolved-conjectures"
      ],
      "summary": "All seven Clay Millennium Prize Problems and the most famous unsolved conjectures defining modern mathematical frontiers.",
      "content": "Clay Millennium Prize Problems (1 solved, 6 open):\n• Poincaré Conjecture [SOLVED by G. Perelman, 2003]: Every simply connected, closed 3-manifold is homeomorphic to the 3-sphere.\n• Riemann Hypothesis [OPEN]: All non-trivial zeros of the Riemann zeta function lie on the critical line Re(s) = 1/2.\n• P vs NP [OPEN]: Whether every problem whose solution can be verified in polynomial time can also be solved in polynomial time.\n• Navier-Stokes Existence & Smoothness [OPEN]: Whether smooth, globally defined solutions always exist for 3D incompressible fluid equations.\n• Yang-Mills Existence & Mass Gap [OPEN]: Rigorous mathematical construction of quantum Yang-Mills theory with a positive mass gap.\n• Birch and Swinnerton-Dyer Conjecture [OPEN]: Relates the rank of rational points on an elliptic curve to the behavior of its L-function at s = 1.\n• Hodge Conjecture [OPEN]: Characterizes which cohomology classes on projective algebraic varieties arise from algebraic cycles.\n\nOther Famous Open Conjectures:\n• Goldbach Conjecture: Every even integer > 2 is the sum of two primes.\n• Twin Primes Conjecture: There are infinitely many prime pairs separated by 2.\n• Collatz Conjecture: Iterating n/2 (even) and 3n+1 (odd) always reaches 1 for any positive integer n.",
      "source": "ollama:gemma4-12b-twand:latest",
      "relations": ["math-historic-milestones", "math-arithmetic-and-number-theory", "math-discrete-and-applied"],
      "created_at": "2026-12-15",
      "updated_at": "2026-12-15"
    }
  ]
}
;
