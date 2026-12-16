/* ==========================================================================
   DiscreteLab — Interactive Mathematical Engine & Laboratories
   GE 105 · Discrete Structures · BS Artificial Intelligence
   ========================================================================== */
(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const safe = s => String(s).replace(/[&<>"']/g, c => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
  const parseCSV = s => s.split(",").map(x => x.trim()).filter(Boolean);
  const unique = arr => [...new Set(arr)];
  const formatSet = arr => arr.length ? `{${arr.join(", ")}}` : "∅";

  /* ------------------------------------------------------------------------
     0. Navigation, Mobile Drawer, Scroll Spy & Subtle 3D Hero Parallax
     ------------------------------------------------------------------------ */
  const menuToggle = $("menuToggle");
  const mainNav = $("mainNav");
  menuToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  const sectionLinks = [...document.querySelectorAll('#mainNav a[href^="#"]')];
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        sectionLinks.forEach(link => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active-section", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
    });
  }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });
  sectionLinks.forEach(link => {
    const el = document.querySelector(link.getAttribute("href"));
    if (el) sectionObserver.observe(el);
  });

  const heroStage = $("heroStage");
  const heroScene = $("heroScene");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (heroStage && heroScene && !reducedMotion) {
    heroStage.addEventListener("pointermove", e => {
      const r = heroStage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      heroScene.style.transform = `rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg)`;
    });
    heroStage.addEventListener("pointerleave", () => {
      heroScene.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  /* ------------------------------------------------------------------------
     1. Course Foundations: All 14 Topics with Complete 10-Part Structure
     ------------------------------------------------------------------------ */
  const topics = {
    logic: {
      cat: "FOUNDATION / 01", icon: "∧", title: "Logic & reasoning",
      definition: "A proposition is a declarative sentence that is either strictly True (T) or False (F), never both. Compound propositions combine atoms using logical connectives.",
      simple: "Logic provides an exact language for evaluating rules, combining conditions, and deciding whether a conclusion follows from premises.",
      notation: "p ∧ q,  p ∨ q,  ¬p,  p → q,  p ↔ q",
      symbols: [
        { sym: "p, q", meaning: "Propositional variables (T or F)" },
        { sym: "∧ / ∨", meaning: "Conjunction (AND) / Disjunction (OR)" },
        { sym: "→", meaning: "Conditional (if p then q)" },
        { sym: "¬", meaning: "Negation (NOT)" }
      ],
      properties: [
        "Double negation: ¬(¬p) ≡ p",
        "De Morgan's Laws: ¬(p ∧ q) ≡ ¬p ∨ ¬q and ¬(p ∨ q) ≡ ¬p ∧ ¬q",
        "Contrapositive equivalence: (p → q) ≡ (¬q → ¬p)"
      ],
      example: {
        problem: "Evaluate (p ∧ ¬q) → r when p = T, q = F, r = F.",
        steps: [
          "Compute ¬q: since q = F, ¬q = T.",
          "Compute antecedent (p ∧ ¬q): T ∧ T = T.",
          "Evaluate implication T → F: False."
        ],
        answer: "Final truth value: FALSE"
      },
      why: "Rule-based AI agents, access-control policies, and digital circuits rely on propositional expressions to evaluate deterministic decisions.",
      misconception: "Thinking p → q is false whenever p is false. In classical logic, an implication with a false premise (F → F or F → T) is vacuously TRUE.",
      miniType: "logic"
    },
    predicates: {
      cat: "FOUNDATION / 02", icon: "∀", title: "Predicates & quantifiers",
      definition: "A predicate P(x) is a propositional function over a domain D that yields a truth value for each x ∈ D. Quantifiers bind variables across D.",
      simple: "Predicates turn templates like 'x > 5' into true/false statements once you plug in a value or specify 'for all' (∀) or 'there exists' (∃).",
      notation: "∀x ∈ D, P(x)   and   ∃x ∈ D, P(x)",
      symbols: [
        { sym: "P(x)", meaning: "Predicate depending on variable x" },
        { sym: "∀", meaning: "Universal quantifier (for every x)" },
        { sym: "∃", meaning: "Existential quantifier (for at least one x)" },
        { sym: "D", meaning: "Domain of discourse" }
      ],
      properties: [
        "Negating universal: ¬(∀x P(x)) ≡ ∃x ¬P(x)",
        "Negating existential: ¬(∃x P(x)) ≡ ∀x ¬P(x)",
        "Order matters in nested quantifiers: ∀x ∃y L(x,y) ≠ ∃y ∀x L(x,y)"
      ],
      example: {
        problem: "Let D = {2, 4, 6} and P(x): 'x is divisible by 2'. Test ∀x P(x).",
        steps: [
          "Check P(2): 2 is divisible by 2 (True).",
          "Check P(4): 4 is divisible by 2 (True).",
          "Check P(6): 6 is divisible by 2 (True)."
        ],
        answer: "All elements satisfy P(x), so ∀x ∈ D, P(x) is TRUE."
      },
      why: "Knowledge representation, SQL WHERE queries, and automated theorem provers express constraints using quantified predicates.",
      misconception: "Assuming ∀x P(x) can be proved by checking a few examples. Only a single counterexample falsifies ∀x P(x), whereas proving it requires covering the entire domain.",
      miniType: "predicates"
    },
    proofs: {
      cat: "FOUNDATION / 03", icon: "⊢", title: "Inference & proofs",
      definition: "A valid argument guarantees that whenever all premises P₁, P₂, …, Pₖ are true, the conclusion Q is necessarily true: (P₁ ∧ … ∧ Pₖ) → Q is a tautology.",
      simple: "Proofs use airtight rules of inference—not guesswork or single examples—to show why a statement holds universally.",
      notation: "(p ∧ (p → q)) → q   [Modus Ponens]",
      symbols: [
        { sym: "⊢", meaning: "Syntactic derivability (proves)" },
        { sym: "∴", meaning: "Therefore (conclusion indicator)" },
        { sym: "≡", meaning: "Logical equivalence" }
      ],
      properties: [
        "Modus Ponens: from p and p → q, infer q",
        "Modus Tollens: from ¬q and p → q, infer ¬p",
        "Direct, Contradiction, Contrapositive, and Mathematical Induction"
      ],
      example: {
        problem: "Given 'If a graph is a tree, it is connected' (p → q) and 'G is not connected' (¬q), infer the status of G.",
        steps: [
          "Identify premises: p → q and ¬q.",
          "Apply Modus Tollens: ((p → q) ∧ ¬q) → ¬p.",
          "Conclude ¬p: G is not a tree."
        ],
        answer: "Valid conclusion: G is not a tree."
      },
      why: "Formal verification proves software invariants, security protocols, and correctness of AI decision rules.",
      misconception: "Affirming the consequent: knowing p → q and q does NOT prove p (the converse q → p is not equivalent to p → q).",
      miniType: "proofs"
    },
    sets: {
      cat: "FOUNDATION / 04", icon: "∩", title: "Sets & Venn diagrams",
      definition: "A set is an unordered collection of distinct elements. Set A is a subset of B (A ⊆ B) if ∀x (x ∈ A → x ∈ B).",
      simple: "Sets group unique items together so we can combine them (union), find overlaps (intersection), or exclude items (difference).",
      notation: "A ∪ B,  A ∩ B,  A − B,  Aᶜ = U − A",
      symbols: [
        { sym: "∈ / ∉", meaning: "Element of / not an element of" },
        { sym: "∪ / ∩", meaning: "Union (OR) / Intersection (AND)" },
        { sym: "∅", meaning: "Empty set (cardinality 0)" },
        { sym: "|A|", meaning: "Cardinality (number of distinct elements)" }
      ],
      properties: [
        "Inclusion-Exclusion: |A ∪ B| = |A| + |B| − |A ∩ B|",
        "Power set size: |P(A)| = 2^|A| for finite A",
        "Distributive law: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)"
      ],
      example: {
        problem: "Let A = {1, 2, 3} and B = {3, 4, 5}. Compute |A ∪ B| via Inclusion-Exclusion.",
        steps: [
          "|A| = 3, |B| = 3, and A ∩ B = {3} so |A ∩ B| = 1.",
          "Apply |A ∪ B| = 3 + 3 − 1 = 5.",
          "Verify directly: A ∪ B = {1, 2, 3, 4, 5}, size 5."
        ],
        answer: "A ∪ B = {1, 2, 3, 4, 5}, |A ∪ B| = 5"
      },
      why: "Feature selection, search filtering, database joins, and classification label spaces are modeled using set algebra.",
      misconception: "Counting repeated items twice in a set or thinking {1, 2, 2} has cardinality 3; sets ignore duplicates, so {1, 2, 2} = {1, 2}.",
      miniType: "sets"
    },
    relations: {
      cat: "FOUNDATION / 05", icon: "↔", title: "Relations & partial orders",
      definition: "A binary relation R from A to B is a subset R ⊆ A × B. On a single set S, R ⊆ S × S may satisfy reflexivity, symmetry, antisymmetry, and transitivity.",
      simple: "Relations capture pairwise connections—such as prerequisites, hierarchy, or equality—between objects in a set.",
      notation: "R ⊆ S × S,   (a, b) ∈ R  ⟺  a R b",
      symbols: [
        { sym: "A × B", meaning: "Cartesian product {(a,b) | a∈A, b∈B}" },
        { sym: "R⁻¹", meaning: "Inverse relation {(b,a) | (a,b)∈R}" },
        { sym: "≼", meaning: "Partial order (reflexive, antisymmetric, transitive)" }
      ],
      properties: [
        "Equivalence relation = Reflexive + Symmetric + Transitive (partitions S)",
        "Partial order = Reflexive + Antisymmetric + Transitive",
        "Reflexive requires (a,a) ∈ R for EVERY a ∈ S"
      ],
      example: {
        problem: "Test R = {(1,1), (2,2), (1,2)} on S = {1, 2}.",
        steps: [
          "Reflexive: (1,1) and (2,2) are both in R → True.",
          "Symmetric: (1,2) ∈ R but (2,1) ∉ R → False.",
          "Antisymmetric: No distinct a ≠ b have both (a,b) and (b,a) → True.",
          "Transitive: Only chains end in (1,2); (1,2) ∈ R → True."
        ],
        answer: "R is a partial order on {1, 2} (not symmetric)."
      },
      why: "Knowledge graphs, course prerequisites, and dependency DAGs are formal relations.",
      misconception: "Believing 'antisymmetric' means 'not symmetric'. Equality '=' on {1,2} is BOTH symmetric and antisymmetric!",
      miniType: "relations"
    },
    functions: {
      cat: "FOUNDATION / 06", icon: "ƒ", title: "Functions & mappings",
      definition: "A function f : A → B is a relation where every x ∈ A maps to exactly one y = f(x) ∈ B.",
      simple: "A function is a deterministic rule that assigns one unique output to every valid input.",
      notation: "f : A → B,   y = f(x)",
      symbols: [
        { sym: "A / B", meaning: "Domain / Codomain" },
        { sym: "f(A)", meaning: "Image (range) ⊆ B" },
        { sym: "f⁻¹", meaning: "Inverse function (exists iff bijective)" }
      ],
      properties: [
        "Injective (1-to-1): f(x₁) = f(x₂) ⟹ x₁ = x₂",
        "Surjective (onto): ∀y ∈ B, ∃x ∈ A such that f(x) = y",
        "Bijective: both injective and surjective (invertible)"
      ],
      example: {
        problem: "Let f : {1, 2, 3} → {a, b, c} with f(1)=b, f(2)=a, f(3)=c. Classify f.",
        steps: [
          "Every input has exactly one output → valid function.",
          "Distinct inputs map to distinct outputs (b, a, c) → injective.",
          "Every codomain element (a, b, c) is hit → surjective."
        ],
        answer: "f is a bijection, so f⁻¹ exists."
      },
      why: "Hash functions, neural network layers, and encryption maps are all mathematical functions with specific injectivity/invertibility properties.",
      misconception: "Confusing codomain with range: the range is only the outputs actually reached by f, which may be a strict subset of the codomain.",
      miniType: "functions"
    },
    sequences: {
      cat: "FOUNDATION / 07", icon: "aₙ", title: "Sequences & recurrences",
      definition: "A sequence {aₙ} is a function from a subset of integers (usually ℕ or ℤ⁺) to a target set. A recurrence expresses aₙ in terms of earlier terms.",
      simple: "Sequences order numbers step by step; recurrences describe how today's state grows from yesterday's state.",
      notation: "Fₙ = Fₙ₋₁ + Fₙ₋₂,   F₀ = 0, F₁ = 1",
      symbols: [
        { sym: "aₙ", meaning: "nth term of the sequence" },
        { sym: "∑", meaning: "Summation operator" },
        { sym: "a₀", meaning: "Initial condition (base term)" }
      ],
      properties: [
        "Arithmetic sum: ∑ᵢ₌₁ⁿ i = n(n + 1)/2",
        "Geometric sum (r ≠ 1): ∑ᵢ₌₀ⁿ arⁱ = a(rⁿ⁺¹ − 1)/(r − 1)",
        "Divide-and-conquer runtime recurrence: T(n) = 2T(n/2) + cn ∈ Θ(n log n)"
      ],
      example: {
        problem: "Solve aₙ = 2aₙ₋₁ + 1 with a₀ = 1 for a₁, a₂, a₃.",
        steps: [
          "a₁ = 2(1) + 1 = 3",
          "a₂ = 2(3) + 1 = 7",
          "a₃ = 2(7) + 1 = 15 (pattern: 2ⁿ⁺¹ − 1)"
        ],
        answer: "a₁ = 3, a₂ = 7, a₃ = 15"
      },
      why: "Recurrence relations model recursive algorithm runtimes, dynamic programming tables, and sequence models in AI.",
      misconception: "Forgetting base cases when writing a recurrence—without initial conditions, infinitely many sequences satisfy the same formula.",
      miniType: "sequences"
    },
    number: {
      cat: "FOUNDATION / 08", icon: "mod", title: "Number theory",
      definition: "For integers a, b and modulus n > 0, a ≡ b (mod n) means n divides (a − b), i.e. a and b leave the same remainder when divided by n.",
      simple: "Number theory examines divisibility, primes, and wrap-around clock arithmetic (remainders).",
      notation: "a ≡ b (mod n),   gcd(a, b)",
      symbols: [
        { sym: "a | b", meaning: "a divides b (∃k ∈ ℤ, b = ak)" },
        { sym: "mod", meaning: "Remainder modulo n" },
        { sym: "gcd(a,b)", meaning: "Greatest common divisor" }
      ],
      properties: [
        "Division Algorithm: a = qn + r with 0 ≤ r < n",
        "Euclidean Algorithm: gcd(a, b) = gcd(b, a mod b)",
        "Fundamental Theorem of Arithmetic: unique prime factorization"
      ],
      example: {
        problem: "Compute gcd(48, 18) using the Euclidean algorithm.",
        steps: [
          "48 = 2 × 18 + 12 → gcd(48, 18) = gcd(18, 12)",
          "18 = 1 × 12 + 6 → gcd(18, 12) = gcd(12, 6)",
          "12 = 2 × 6 + 0 → remainder is 0, stop."
        ],
        answer: "gcd(48, 18) = 6"
      },
      why: "Hash table indexing, cyclic timetable slots, and RSA public-key cryptography depend directly on modular arithmetic and primes.",
      misconception: "Evaluating −3 mod 5 as −3. In standard modular arithmetic, canonical remainders satisfy 0 ≤ r < n, so −3 ≡ 2 (mod 5).",
      miniType: "number"
    },
    counting: {
      cat: "FOUNDATION / 09", icon: "n!", title: "Counting & combinatorics",
      definition: "Combinatorics counts discrete configurations. P(n, r) = n!/(n−r)! counts ordered r-tuples; C(n, r) = n!/(r!(n−r)!) counts unordered r-subsets.",
      simple: "Counting principles find how many passwords, teams, or states exist without listing them one by one.",
      notation: "P(n, r) = n!/(n−r)!,   C(n, r) = n!/(r!(n−r)!)",
      symbols: [
        { sym: "n!", meaning: "Factorial n(n−1)⋯1, with 0! = 1" },
        { sym: "P(n,r)", meaning: "r-permutations (order matters)" },
        { sym: "C(n,r)", meaning: "r-combinations (order ignored)" }
      ],
      properties: [
        "Symmetry: C(n, r) = C(n, n − r)",
        "Pigeonhole Principle: k+1 pigeons in k boxes ⟹ ≥1 box has ≥2 pigeons",
        "Relationship: P(n, r) = r! · C(n, r)"
      ],
      example: {
        problem: "How many 3-student committees can be formed from 6 students?",
        steps: [
          "Order within a committee does not matter → use C(6, 3).",
          "C(6, 3) = 6! / (3! · 3!) = (6 × 5 × 4) / (3 × 2 × 1).",
          "Compute 120 / 6 = 20."
        ],
        answer: "20 distinct committees."
      },
      why: "Combinatorics bounds hyperparameter search spaces, evaluates cryptographic key entropy, and computes discrete probabilities.",
      misconception: "Using permutations when order does not matter—overcounting identical subsets by a factor of r!.",
      miniType: "counting"
    },
    algorithms: {
      cat: "FOUNDATION / 10", icon: "O(n)", title: "Algorithms & growth",
      definition: "f(n) ∈ O(g(n)) if there exist constants c > 0 and n₀ ≥ 1 such that |f(n)| ≤ c · |g(n)| for all n ≥ n₀.",
      simple: "Asymptotic notation measures how runtime or memory scales as input size n grows huge, ignoring hardware constants.",
      notation: "O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)",
      symbols: [
        { sym: "O(g)", meaning: "Asymptotic upper bound" },
        { sym: "Ω(g)", meaning: "Asymptotic lower bound" },
        { sym: "Θ(g)", meaning: "Tight asymptotic bound" }
      ],
      properties: [
        "Drop lower-order terms and constant multipliers: 3n² + 5n + 2 ∈ Θ(n²)",
        "Polynomial time O(nᵏ) scales far better than exponential O(2ⁿ)",
        "Space complexity measures auxiliary memory beyond input"
      ],
      example: {
        problem: "Compare n² vs n log₂ n when n = 1024.",
        steps: [
          "log₂(1024) = 10, so n log₂ n = 10,240.",
          "n² = 1024² = 1,048,576.",
          "Ratio n² / (n log₂ n) = 102.4× more operations."
        ],
        answer: "O(n log n) is over 100× faster at n = 1024."
      },
      why: "Selecting an O(n log n) algorithm over O(n²) determines whether an AI data pipeline runs in seconds or hours.",
      misconception: "Thinking O(n) always means 'fast for small n' or confusing worst-case O(...) with average-case runtime.",
      miniType: "algorithms"
    },
    search: {
      cat: "FOUNDATION / 11", icon: "⌕", title: "Searching algorithms",
      definition: "Given array A[0..n−1] and target x, linear search scans sequentially in O(n); binary search requires A[0] ≤ ⋯ ≤ A[n−1] and halves [low, high] in O(log n).",
      simple: "Binary search checks the middle element and immediately eliminates half of the remaining candidates.",
      notation: "mid = ⌊(low + high) / 2⌋,   T(n) = T(n/2) + O(1) ∈ O(log n)",
      symbols: [
        { sym: "low, high", meaning: "Inclusive search interval bounds" },
        { sym: "mid", meaning: "Middle index tested each step" },
        { sym: "⌊x⌋", meaning: "Floor (greatest integer ≤ x)" }
      ],
      properties: [
        "Requires sorted random-access array",
        "At most ⌊log₂ n⌋ + 1 comparisons in worst case",
        "Loop invariant: if target exists in A, it lies within A[low..high]"
      ],
      example: {
        problem: "Search for 23 in [2, 5, 8, 12, 16, 23, 38, 56] (indices 0..7).",
        steps: [
          "low=0, high=7 → mid=3, A[3]=12 < 23 → set low=4.",
          "low=4, high=7 → mid=5, A[5]=23 == 23 → match!"
        ],
        answer: "Found 23 at index 5 in just 2 comparisons."
      },
      why: "Database B-trees, dictionary lookups, and hyperparameter threshold searches rely on logarithmic interval halving.",
      misconception: "Running binary search on an unsorted array—without monotonic order, discarding half the array can discard the target.",
      miniType: "search"
    },
    sorting: {
      cat: "FOUNDATION / 12", icon: "↕", title: "Sorting algorithms",
      definition: "Sorting outputs a permutation A' of A such that A'[0] ≤ A'[1] ≤ ⋯ ≤ A'[n−1]. Comparison sorting has an Ω(n log n) lower bound.",
      simple: "Sorting puts data in order so searching, duplicate detection, and ranking become fast and predictable.",
      notation: "Bubble Sort: O(n²)   |   Merge Sort: Θ(n log n)",
      symbols: [
        { sym: "(i, j)", meaning: "Inversion if i < j and A[i] > A[j]" },
        { sym: "Stable", meaning: "Preserves relative order of equal keys" }
      ],
      properties: [
        "Every swap of adjacent inverted elements reduces inversions by 1",
        "Maximum inversions in n items is n(n−1)/2 (reverse-sorted)",
        "Decision-tree proof shows ≥ log₂(n!) ∈ Ω(n log n) comparisons"
      ],
      example: {
        problem: "Count inversions in [4, 2, 3, 1].",
        steps: [
          "Pairs with A[i] > A[j]: (4,2), (4,3), (4,1), (2,1), (3,1).",
          "Total = 5 inversions.",
          "Bubble sort performs exactly 5 adjacent swaps."
        ],
        answer: "5 inversions → 5 swaps in Bubble Sort."
      },
      why: "Ranking model predictions, preparing time-series logs, and Kruskal's MST algorithm depend on sorting.",
      misconception: "Assuming Bubble Sort always takes n² steps even when the array is already sorted—an early-exit flag stops after 1 pass in O(n).",
      miniType: "sorting"
    },
    graphs: {
      cat: "FOUNDATION / 13", icon: "G", title: "Graph models & coloring",
      definition: "A graph G = (V, E) has vertex set V and edge set E ⊆ {{u,v} | u,v ∈ V}. Proper k-coloring assigns c: V → {1..k} so {u,v} ∈ E ⟹ c(u) ≠ c(v).",
      simple: "Graphs represent objects (vertices) and connections or conflicts (edges). Coloring separates conflicting neighbors into different slots.",
      notation: "G = (V, E),   ∑ deg(v) = 2|E|,   χ(G) ≤ Δ(G) + 1",
      symbols: [
        { sym: "V / E", meaning: "Set of vertices / set of edges" },
        { sym: "deg(v)", meaning: "Number of edges incident to vertex v" },
        { sym: "χ(G)", meaning: "Chromatic number (minimum colors needed)" },
        { sym: "Δ(G)", meaning: "Maximum degree across all vertices" }
      ],
      properties: [
        "Handshake Lemma: ∑ deg(v) = 2|E|",
        "A graph is 2-colorable (bipartite) iff it contains no odd-length cycle",
        "Greedy coloring uses ≤ Δ(G)+1 colors, though ordering affects exact count"
      ],
      example: {
        problem: "Find χ(C₅), the chromatic number of a 5-vertex cycle.",
        steps: [
          "Every edge exists, so χ(C₅) ≥ 2.",
          "Trying 2 colors alternates 1-2-1-2, leaving vertex 5 adjacent to both color 1 and color 2.",
          "Therefore a 3rd color is required: 1-2-1-2-3."
        ],
        answer: "χ(C₅) = 3"
      },
      why: "Timetable scheduling, register allocation in compilers, and graph neural networks (GNNs) all rely on graph structure and coloring.",
      misconception: "Believing greedy coloring always gives χ(G). For some bipartite graphs, a poor vertex ordering tricks greedy into using 3+ colors.",
      miniType: "graphs"
    },
    trees: {
      cat: "FOUNDATION / 14", icon: "⑂", title: "Trees & traversals",
      definition: "A tree is a connected, acyclic undirected graph. Every finite tree with n ≥ 1 vertices has exactly n − 1 edges and a unique simple path between any two vertices.",
      simple: "Trees model hierarchies with zero cycles. Binary Search Trees (BSTs) keep smaller keys left and larger keys right.",
      notation: "|E| = |V| − 1,   Inorder(BST) = sorted keys",
      symbols: [
        { sym: "|V| − 1", meaning: "Exact edge count of any n-vertex tree" },
        { sym: "h", meaning: "Height (longest root-to-leaf path)" },
        { sym: "L / R", meaning: "Left / Right child subtrees" }
      ],
      properties: [
        "Adding any edge to a tree creates a unique cycle",
        "Removing any edge disconnects a tree into two components",
        "Balanced BST height is Θ(log n); skewed BST height is n − 1"
      ],
      example: {
        problem: "Find the Preorder and Inorder traversals of BST built from [8, 3, 10, 1, 6].",
        steps: [
          "Root is 8; left subtree has root 3 (children 1, 6); right child is 10.",
          "Preorder (Root, L, R): 8, 3, 1, 6, 10.",
          "Inorder (L, Root, R): 1, 3, 6, 8, 10 (sorted!)."
        ],
        answer: "Preorder: 8, 3, 1, 6, 10 | Inorder: 1, 3, 6, 8, 10"
      },
      why: "Decision trees, file systems, syntax parse trees, and hierarchical search indexes are all tree structures.",
      misconception: "Assuming every BST has O(log n) height—inserting sorted keys into an unbalanced BST creates a linear chain of height n − 1.",
      miniType: "trees"
    }
  };

  function renderMiniLabHTML(type) {
    switch (type) {
      case "logic":
        return `<div class="mini-lab"><div><b>Interactive Gate</b><small>Test p, q and operator live.</small></div><div class="mini-lab-controls"><label>p <select id="mlP"><option value="true">T</option><option value="false">F</option></select></label><label>Op <select id="mlOp"><option value="AND">∧</option><option value="OR">∨</option><option value="IMP">→</option><option value="BIC">↔</option></select></label><label>q <select id="mlQ"><option value="true">T</option><option value="false">F</option></select></label><span class="mini-result-badge" id="mlOut">TRUE</span></div></div>`;
      case "predicates":
        return `<div class="mini-lab"><div><b>Domain Tester on D = {1, 2, 3, 4}</b><small>Compare ∀x P(x) vs ∃x P(x).</small></div><div class="mini-lab-controls"><label>P(x) <select id="mlPred"><option value="pos">x &gt; 0</option><option value="even">x is even</option><option value="gt5">x &gt; 5</option></select></label><span class="mini-result-badge" id="mlOut">∀: T | ∃: T</span></div></div>`;
      case "proofs":
        return `<div class="mini-lab"><div><b>Modus Ponens Validator</b><small>Given p and p → q, is q guaranteed?</small></div><div class="mini-lab-controls"><label>p <select id="mlInfP"><option value="true">True</option><option value="false">False</option></select></label><label>p → q <select id="mlInfImp"><option value="true">True</option><option value="false">False</option></select></label><span class="mini-result-badge" id="mlOut">q MUST be TRUE</span></div></div>`;
      case "sets":
        return `<div class="mini-lab"><div><b>Mini Set Checker</b><small>A = {1,2,3}, B = {2,3,4}</small></div><div class="mini-lab-controls"><label>Op <select id="mlSetOp"><option value="inter">A ∩ B</option><option value="union">A ∪ B</option><option value="diff">A − B</option></select></label><span class="mini-result-badge" id="mlOut">{2, 3}</span></div></div>`;
      case "relations":
        return `<div class="mini-lab"><div><b>Pair Toggle on S = {1, 2}</b><small>Includes (1,1), (2,2). Toggle (1,2) &amp; (2,1).</small></div><div class="mini-lab-controls"><label><input type="checkbox" id="mlRel12" checked> (1,2)</label><label><input type="checkbox" id="mlRel21"> (2,1)</label><span class="mini-result-badge" id="mlOut">Antisymmetric</span></div></div>`;
      case "functions":
        return `<div class="mini-lab"><div><b>Mapping {a, b} → {1, 2}</b><small>Test injectivity &amp; surjectivity.</small></div><div class="mini-lab-controls"><label>f(a) <select id="mlFa"><option value="1">1</option><option value="2">2</option></select></label><label>f(b) <select id="mlFb"><option value="2">2</option><option value="1">1</option></select></label><span class="mini-result-badge" id="mlOut">Bijective</span></div></div>`;
      case "sequences":
        return `<div class="mini-lab"><div><b>Fibonacci Generator</b><small>Fₙ = Fₙ₋₁ + Fₙ₋₂</small></div><div class="mini-lab-controls"><label>n <input type="number" id="mlFibN" min="0" max="15" value="6"></label><span class="mini-result-badge" id="mlOut">F₆ = 8</span></div></div>`;
      case "number":
        return `<div class="mini-lab"><div><b>Modular &amp; GCD Tester</b><small>Compute a mod n &amp; gcd(a, n).</small></div><div class="mini-lab-controls"><label>a <input type="number" id="mlModA" value="48"></label><label>n <input type="number" id="mlModN" min="1" value="18"></label><span class="mini-result-badge" id="mlOut">mod=12 · gcd=6</span></div></div>`;
      case "counting":
        return `<div class="mini-lab"><div><b>Order Sensitivity (n=5, r=2)</b><small>Toggle whether order matters.</small></div><div class="mini-lab-controls"><label>Order matters <select id="mlOrd"><option value="yes">Yes → P(5,2)</option><option value="no">No → C(5,2)</option></select></label><span class="mini-result-badge" id="mlOut">20</span></div></div>`;
      case "algorithms":
        return `<div class="mini-lab"><div><b>Growth Comparator</b><small>Compare log₂n vs n vs n².</small></div><div class="mini-lab-controls"><label>n <select id="mlGrowN"><option value="16">16</option><option value="64">64</option><option value="1024" selected>1024</option></select></label><span class="mini-result-badge" id="mlOut">log₂n=10 · n²=1,048,576</span></div></div>`;
      case "search":
        return `<div class="mini-lab"><div><b>Max Binary Comparisons</b><small>Worst-case probes ⌊log₂n⌋ + 1.</small></div><div class="mini-lab-controls"><label>Array size n <input type="number" id="mlSearchN" min="1" max="1000000" value="1024"></label><span class="mini-result-badge" id="mlOut">≤ 11 probes</span></div></div>`;
      case "sorting":
        return `<div class="mini-lab"><div><b>Inversion Counter</b><small>Swaps needed by Bubble Sort.</small></div><div class="mini-lab-controls"><label>List <input id="mlInvList" value="4, 2, 3, 1" style="width:120px"></label><span class="mini-result-badge" id="mlOut">5 inversions</span></div></div>`;
      case "graphs":
        return `<div class="mini-lab"><div><b>Handshake Verifier</b><small>Select graph edges count |E|.</small></div><div class="mini-lab-controls"><label>|E| <input type="number" id="mlEdges" min="0" max="50" value="4"></label><span class="mini-result-badge" id="mlOut">∑deg(v) = 8</span></div></div>`;
      case "trees":
        return `<div class="mini-lab"><div><b>Tree Edge &amp; Height Bounds</b><small>For n vertices in a binary tree.</small></div><div class="mini-lab-controls"><label>Vertices n <input type="number" id="mlTreeN" min="1" max="1023" value="15"></label><span class="mini-result-badge" id="mlOut">|E| = 14 · min h = 3</span></div></div>`;
      default:
        return "";
    }
  }

  function updateTopicMiniLab(type) {
    const out = $("mlOut");
    if (!out) return;
    out.classList.remove("is-false");
    if (type === "logic") {
      const p = $("mlP").value === "true", q = $("mlQ").value === "true", op = $("mlOp").value;
      const res = op === "AND" ? (p && q) : op === "OR" ? (p || q) : op === "IMP" ? (!p || q) : (p === q);
      out.textContent = res ? "TRUE" : "FALSE";
      if (!res) out.classList.add("is-false");
    } else if (type === "predicates") {
      const pred = $("mlPred").value;
      const d = [1, 2, 3, 4];
      const fn = pred === "pos" ? x => x > 0 : pred === "even" ? x => x % 2 === 0 : x => x > 5;
      const all = d.every(fn), some = d.some(fn);
      out.textContent = `∀: ${all ? "T" : "F"} | ∃: ${some ? "T" : "F"}`;
      if (!all && !some) out.classList.add("is-false");
    } else if (type === "proofs") {
      const p = $("mlInfP").value === "true", imp = $("mlInfImp").value === "true";
      if (p && imp) out.textContent = "q MUST be TRUE";
      else { out.textContent = "Cannot infer q"; out.classList.add("is-false"); }
    } else if (type === "sets") {
      const op = $("mlSetOp").value;
      out.textContent = op === "inter" ? "{2, 3}" : op === "union" ? "{1, 2, 3, 4}" : "{1}";
    } else if (type === "relations") {
      const r12 = $("mlRel12").checked, r21 = $("mlRel21").checked;
      out.textContent = (r12 && r21) ? "Symmetric (Equiv.)" : (!r12 && !r21) ? "Sym & Antisym" : "Antisymmetric (Partial Order)";
    } else if (type === "functions") {
      const fa = $("mlFa").value, fb = $("mlFb").value;
      if (fa !== fb) out.textContent = "Bijective (1-1 & Onto)";
      else { out.textContent = "Neither 1-1 nor Onto"; out.classList.add("is-false"); }
    } else if (type === "sequences") {
      const n = Math.max(0, Math.min(15, parseInt($("mlFibN").value || "0", 10)));
      let a = 0, b = 1;
      for (let i = 0; i < n; i++) [a, b] = [b, a + b];
      out.textContent = `F_${n} = ${a}`;
    } else if (type === "number") {
      const a = parseInt($("mlModA").value || "0", 10);
      const n = Math.max(1, parseInt($("mlModN").value || "1", 10));
      const mod = ((a % n) + n) % n;
      let x = Math.abs(a), y = Math.abs(n);
      while (y) [x, y] = [y, x % y];
      out.textContent = `mod=${mod} · gcd=${x}`;
    } else if (type === "counting") {
      out.textContent = $("mlOrd").value === "yes" ? "P(5,2) = 20" : "C(5,2) = 10";
    } else if (type === "algorithms") {
      const n = Number($("mlGrowN").value);
      out.textContent = `log₂n=${Math.log2(n)} · n²=${(n * n).toLocaleString()}`;
    } else if (type === "search") {
      const n = Math.max(1, parseInt($("mlSearchN").value || "1", 10));
      out.textContent = `≤ ${Math.floor(Math.log2(n)) + 1} probes`;
    } else if (type === "sorting") {
      const nums = parseCSV($("mlInvList").value).map(Number).filter(Number.isFinite);
      let inv = 0;
      for (let i = 0; i < nums.length; i++) for (let j = i + 1; j < nums.length; j++) if (nums[i] > nums[j]) inv++;
      out.textContent = `${inv} inversion(s)`;
    } else if (type === "graphs") {
      const e = Math.max(0, parseInt($("mlEdges").value || "0", 10));
      out.textContent = `∑deg(v) = ${2 * e}`;
    } else if (type === "trees") {
      const n = Math.max(1, parseInt($("mlTreeN").value || "1", 10));
      out.textContent = `|E| = ${n - 1} · min h = ${Math.floor(Math.log2(n))}`;
    }
  }

  let activeTopicKey = "logic";
  function renderTopic(key) {
    activeTopicKey = key;
    const t = topics[key];
    const detail = $("topicDetail");
    detail.innerHTML = `
      <div class="topic-detail-top">
        <span class="tag">${safe(t.cat)}</span>
        <span class="topic-icon">${safe(t.icon)}</span>
      </div>
      <h3>${safe(t.title)}</h3>
      <p class="topic-simple">${safe(t.simple)}</p>

      <div class="topic-grid-2">
        <div class="topic-block">
          <span class="topic-block-label">FORMAL DEFINITION</span>
          <p>${safe(t.definition)}</p>
        </div>
        <div class="topic-block">
          <span class="topic-block-label">IMPORTANT PROPERTIES &amp; RULES</span>
          <ul>${t.properties.map(p => `<li>${safe(p)}</li>`).join("")}</ul>
        </div>
      </div>

      <div class="formula-panel">
        <div>
          <span class="topic-block-label">MATHEMATICAL NOTATION</span>
          <div class="symbol-pills">${t.symbols.map(s => `<span class="symbol-pill"><b>${safe(s.sym)}</b>${safe(s.meaning)}</span>`).join("")}</div>
        </div>
        <strong>${safe(t.notation)}</strong>
      </div>

      <div class="worked-example-box">
        <span class="topic-block-label">STEP-BY-STEP WORKED EXAMPLE</span>
        <p style="margin:0;font-size:13px;color:var(--text)"><b>Problem:</b> ${safe(t.example.problem)}</p>
        <ol>${t.example.steps.map(s => `<li>${safe(s)}</li>`).join("")}</ol>
        <div class="worked-answer">${safe(t.example.answer)}</div>
      </div>

      ${renderMiniLabHTML(t.miniType)}

      <div class="misconception-box">
        <span class="topic-block-label">COMMON MISCONCEPTION</span>
        <p style="margin:0;font-size:12.5px;color:#fde68a">${safe(t.misconception)}</p>
      </div>

      <div class="topic-application">
        <span class="topic-block-label">PRACTICAL &amp; AI APPLICATION</span>
        <p>${safe(t.why)}</p>
      </div>
    `;
    detail.querySelectorAll("input, select").forEach(ctrl => {
      ctrl.addEventListener("input", () => updateTopicMiniLab(t.miniType));
      ctrl.addEventListener("change", () => updateTopicMiniLab(t.miniType));
    });
    updateTopicMiniLab(t.miniType);
  }

  $("topicList").addEventListener("click", e => {
    const btn = e.target.closest("[data-topic]");
    if (!btn) return;
    document.querySelectorAll(".topic-button").forEach(b => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
    renderTopic(btn.dataset.topic);
  });
  renderTopic("logic");

  /* ------------------------------------------------------------------------
     2. Mathematical Proof Library (5 Rigorous Step-by-Step Proofs)
     ------------------------------------------------------------------------ */
  const proofs = {
    direct: {
      tag: "PROOF 01 · DIRECT PROOF",
      title: "The square of any odd integer is odd",
      given: "Let n ∈ ℤ be an arbitrary odd integer.",
      prove: "n² is also an odd integer.",
      principle: "Direct algebraic deduction from the definition of odd integers (∃k ∈ ℤ such that n = 2k + 1).",
      steps: [
        { stmt: "Since n is odd, write n = 2k + 1 for some integer k ∈ ℤ.", why: "Definition of an odd integer." },
        { stmt: "Square both sides: n² = (2k + 1)² = 4k² + 4k + 1.", why: "Algebraic expansion of a binomial." },
        { stmt: "Factor 2 from the first two terms: n² = 2(2k² + 2k) + 1.", why: "Distributive property over integer multiplication and addition." },
        { stmt: "Let m = 2k² + 2k. Since k ∈ ℤ, m ∈ ℤ, so n² = 2m + 1.", why: "Closure of ℤ under addition and multiplication." }
      ],
      conclusion: "Because n² equals 2m + 1 for an integer m, n² is odd. Q.E.D."
    },
    contradiction: {
      tag: "PROOF 02 · PROOF BY CONTRADICTION",
      title: "√2 is irrational",
      given: "Standard properties of rational numbers, divisibility by 2, and lowest-terms fractions.",
      prove: "There do not exist integers a, b (b ≠ 0) such that √2 = a / b.",
      principle: "Reductio ad absurdum: assume the negation (√2 is rational) and derive a logical contradiction.",
      steps: [
        { stmt: "Assume for contradiction that √2 is rational: √2 = a / b with a, b ∈ ℤ, b ≠ 0, and gcd(a, b) = 1 (reduced form).", why: "Every rational number has a unique lowest-terms representation." },
        { stmt: "Square both sides and clear denominators: 2 = a² / b²  ⟹  a² = 2b².", why: "Algebraic manipulation (b² ≠ 0)." },
        { stmt: "Since a² = 2b², a² is even; hence a must be even, so a = 2k for some k ∈ ℤ.", why: "By the contrapositive of Proof 01 (if a were odd, a² would be odd)." },
        { stmt: "Substitute a = 2k into a² = 2b²: 4k² = 2b²  ⟹  b² = 2k², so b² is even and b is even.", why: "Division by 2 and again applying the odd-square contrapositive." },
        { stmt: "Both a and b are divisible by 2, so gcd(a, b) ≥ 2, contradicting gcd(a, b) = 1.", why: "A number cannot simultaneously satisfy gcd = 1 and share factor 2." }
      ],
      conclusion: "The assumption that √2 is rational leads to a contradiction; therefore √2 is irrational. Q.E.D."
    },
    induction: {
      tag: "PROOF 03 · MATHEMATICAL INDUCTION",
      title: "Sum of first n positive integers: ∑ᵢ₌₁ⁿ i = n(n + 1)/2",
      given: "Any positive integer n ∈ ℤ⁺.",
      prove: "For every n ≥ 1, 1 + 2 + ⋯ + n = n(n + 1) / 2.",
      principle: "Principle of Mathematical Induction: verify P(1), then prove P(k) ⟹ P(k + 1) for arbitrary k ≥ 1.",
      steps: [
        { stmt: "Base Case (n = 1): Left side = 1. Right side = 1(1 + 1)/2 = 1. Thus P(1) holds.", why: "Direct arithmetic evaluation anchors the induction." },
        { stmt: "Inductive Hypothesis: Assume P(k) holds for some k ≥ 1: ∑ᵢ₌₁ᵏ i = k(k + 1)/2.", why: "Standard hypothesis step for P(k) ⟹ P(k + 1)." },
        { stmt: "Inductive Step (n = k + 1): ∑ᵢ₌₁ᵏ⁺¹ i = (∑ᵢ₌₁ᵏ i) + (k + 1) = k(k + 1)/2 + (k + 1).", why: "Associativity of finite sums plus substitution of the inductive hypothesis." },
        { stmt: "Factor out (k + 1): (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2 = (k + 1)((k + 1) + 1)/2.", why: "Algebraic simplification matches the target formula for n = k + 1." }
      ],
      conclusion: "Since P(1) is true and P(k) ⟹ P(k + 1) for all k ≥ 1, the formula holds for all n ∈ ℤ⁺. Q.E.D."
    },
    handshake: {
      tag: "PROOF 04 · DOUBLE COUNTING",
      title: "Handshake Lemma: ∑ᵥ∈V deg(v) = 2|E|",
      given: "A finite undirected graph G = (V, E).",
      prove: "The sum of vertex degrees equals twice the number of edges.",
      principle: "Double Counting: count vertex-edge incidences (v, e) in two independent ways.",
      steps: [
        { stmt: "Define the incidence set I = { (v, e) | v ∈ V, e ∈ E, v is an endpoint of e } (counting a self-loop twice at its vertex).", why: "Sets up a finite counting correspondence between vertices and edges." },
        { stmt: "Count |I| by summing over vertices: each vertex v participates in deg(v) incidences, giving |I| = ∑ᵥ∈V deg(v).", why: "By definition, deg(v) is the number of edge-ends incident to v." },
        { stmt: "Count |I| by summing over edges: every edge e ∈ E has exactly 2 endpoints (distinct u, v or loop at u counted twice), giving |I| = 2|E|.", why: "Every undirected edge joins two endpoint slots." },
        { stmt: "Equate the two counts of the same quantity |I|: ∑ᵥ∈V deg(v) = 2|E|.", why: "Two exact counts of the same finite set must be equal." }
      ],
      conclusion: "For every finite undirected graph, ∑ deg(v) = 2|E| (and consequently the number of odd-degree vertices is always even). Q.E.D."
    },
    tree: {
      tag: "PROOF 05 · STRONG INDUCTION ON TREES",
      title: "Every finite tree with n ≥ 1 vertices has n − 1 edges",
      given: "T = (V, E) is a finite tree (connected undirected graph with no cycles) and |V| = n ≥ 1.",
      prove: "|E| = n − 1 for all integers n ≥ 1.",
      principle: "Strong Induction on the number of vertices n, using edge-removal decomposition.",
      steps: [
        { stmt: "Base Case (n = 1): A single-vertex graph with no cycles (no self-loops) has 0 = 1 − 1 edges.", why: "A self-loop is a cycle of length 1, forbidden in a tree." },
        { stmt: "Inductive Hypothesis: Assume every tree with k vertices (1 ≤ k < n) has k − 1 edges, for some n ≥ 2.", why: "Strong induction assumption over all smaller trees." },
        { stmt: "Pick any edge e = {u, v} ∈ E (exists since n ≥ 2 and T is connected). Removing e splits T into two disjoint components T₁, T₂.", why: "If u and v remained connected in T − e, that path plus e would form a cycle in T, contradicting acyclicity." },
        { stmt: "Both T₁ and T₂ are connected and acyclic, hence trees with n₁, n₂ vertices where 1 ≤ n₁, n₂ < n and n₁ + n₂ = n.", why: "Subgraphs of an acyclic graph are acyclic; each side is a connected component." },
        { stmt: "By the inductive hypothesis, |E(T₁)| = n₁ − 1 and |E(T₂)| = n₂ − 1. Restoring e gives |E| = (n₁ − 1) + (n₂ − 1) + 1 = n − 1.", why: "Disjoint edge sets of T₁, T₂ plus the single removed edge e partition E." }
      ],
      conclusion: "By strong induction, every n-vertex tree has exactly n − 1 edges. Q.E.D."
    },
    oddsum: {
      tag: "PROOF 06 · DIRECT PROOF",
      title: "The sum of two odd integers is even",
      given: "Let a and b be arbitrary odd integers.",
      prove: "a + b is an even integer.",
      principle: "Use the definition of an odd integer: every odd integer can be written as 2k + 1 for some k ∈ ℤ.",
      steps: [
        { stmt: "Since a and b are odd, there exist integers m and n such that a = 2m + 1 and b = 2n + 1.", why: "Definition of odd integers." },
        { stmt: "Add the two expressions: a + b = (2m + 1) + (2n + 1).", why: "Substitution of the equivalent expressions for a and b." },
        { stmt: "Rearrange: a + b = 2m + 2n + 2 = 2(m + n + 1).", why: "Factor out the common factor 2." },
        { stmt: "Because integers are closed under addition, m + n + 1 is an integer.", why: "Closure property of the integers under addition." }
      ],
      conclusion: "The sum has the form 2k for an integer k = m + n + 1. Therefore a + b is even. Q.E.D."
    },
    sumfirstn: {
      tag: "PROOF 07 · MATHEMATICAL INDUCTION",
      title: "Sum of the first n positive integers",
      given: "Let P(n) be the statement 1 + 2 + … + n = n(n + 1)/2, for n ≥ 1.",
      prove: "P(n) is true for every positive integer n.",
      principle: "Mathematical induction: prove a base case, then prove P(k) ⇒ P(k + 1).",
      steps: [
        { stmt: "Base case: for n = 1, the left side is 1 and the right side is 1(2)/2 = 1.", why: "Both sides are equal, so P(1) is true." },
        { stmt: "Inductive hypothesis: assume P(k) is true, so 1 + 2 + … + k = k(k + 1)/2.", why: "This is the assumption used to establish the next case." },
        { stmt: "Add k + 1 to both sides: 1 + 2 + … + k + (k + 1) = k(k + 1)/2 + (k + 1).", why: "The next partial sum is obtained by adding its next term." },
        { stmt: "Factor: k(k + 1)/2 + (k + 1) = (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2.", why: "Algebraic simplification gives the required formula for k + 1." }
      ],
      conclusion: "P(1) is true and P(k) implies P(k + 1). Therefore, by mathematical induction, the formula holds for every positive integer n. Q.E.D."
    }
  };

  let activeProofKey = "direct";
  let proofRevealed = 1;
  function renderProof() {
    const p = proofs[activeProofKey];
    const ws = $("proofWorkspace");
    const allDone = proofRevealed >= p.steps.length;
    ws.innerHTML = `
      <div class="proof-header">
        <div>
          <span class="tag">${safe(p.tag)}</span>
          <h3>${safe(p.title)}</h3>
        </div>
        <div class="lab-actions" style="margin:0">
          <button class="btn-mini" id="proofNextBtn" type="button" ${allDone ? "disabled" : ""}>Next Step →</button>
          <button class="btn-mini" id="proofAllBtn" type="button" ${allDone ? "disabled" : ""}>Reveal All</button>
          <button class="btn-mini" id="proofResetBtn" type="button">↺ Reset</button>
        </div>
      </div>

      <div class="proof-meta-grid">
        <div class="proof-meta-card"><strong>GIVEN (ASSUMPTIONS)</strong><p>${safe(p.given)}</p></div>
        <div class="proof-meta-card"><strong>TO PROVE</strong><p>${safe(p.prove)}</p></div>
        <div class="proof-meta-card"><strong>MATHEMATICAL PRINCIPLE</strong><p>${safe(p.principle)}</p></div>
      </div>

      <div class="proof-steps-list">
        ${p.steps.map((st, idx) => `
          <div class="proof-step-item ${idx < proofRevealed ? "revealed" : ""} ${idx === proofRevealed - 1 ? "current" : ""}">
            <div class="proof-step-num">${idx + 1}</div>
            <div class="proof-step-body">
              <strong>${idx < proofRevealed ? safe(st.stmt) : "Click 'Next Step' to reveal logical step " + (idx + 1) + "..."}</strong>
              ${idx < proofRevealed ? `<small><b>Why valid:</b> ${safe(st.why)}</small>` : ""}
            </div>
          </div>
        `).join("")}
      </div>

      ${allDone ? `<div class="proof-conclusion"><b>Final Conclusion:</b> ${safe(p.conclusion)}</div>` : ""}
    `;
    $("proofNextBtn").addEventListener("click", () => { if (proofRevealed < p.steps.length) { proofRevealed++; renderProof(); } });
    $("proofAllBtn").addEventListener("click", () => { proofRevealed = p.steps.length; renderProof(); });
    $("proofResetBtn").addEventListener("click", () => { proofRevealed = 1; renderProof(); });
  }

  $("proofTabs").addEventListener("click", e => {
    const b = e.target.closest("[data-proof]");
    if (!b) return;
    document.querySelectorAll(".proof-tab").forEach(x => {
      const on = x === b;
      x.classList.toggle("active", on);
      x.setAttribute("aria-selected", String(on));
    });
    activeProofKey = b.dataset.proof;
    proofRevealed = 1;
    renderProof();
  });
  renderProof();

  /* ------------------------------------------------------------------------
     3. Lab Tabs Navigation
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".lab-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".lab-tab").forEach(x => {
        const on = x === btn;
        x.classList.toggle("active", on);
        x.setAttribute("aria-selected", String(on));
      });
      document.querySelectorAll(".lab-panel").forEach(p => {
        p.classList.toggle("active", p.dataset.panel === btn.dataset.lab);
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. LAB 01 — Truth Table Generator & Animated Logic Gate
     ------------------------------------------------------------------------ */
  const truthOps = {
    AND: { symbol: "∧", gate: "AND", fn: (a, b) => a && b, ex: "True only when both A and B are True." },
    OR: { symbol: "∨", gate: "OR", fn: (a, b) => a || b, ex: "True when at least one of A or B is True." },
    XOR: { symbol: "⊕", gate: "XOR", fn: (a, b) => a !== b, ex: "True when A and B have opposite truth values." },
    IMPLIES: { symbol: "→", gate: "A→B", fn: (a, b) => (!a) || b, ex: "False only when antecedent A is True and consequent B is False." },
    BICOND: { symbol: "↔", gate: "A↔B", fn: (a, b) => a === b, ex: "True when A and B share the same truth value." },
    NAND: { symbol: "↑", gate: "NAND", fn: (a, b) => !(a && b), ex: "Negated AND: False only when both A and B are True." },
    NOR: { symbol: "↓", gate: "NOR", fn: (a, b) => !(a || b), ex: "Negated OR: True only when both A and B are False." }
  };

  function evaluateTruth(opKey, a, b) {
    return truthOps[opKey].fn(a, b);
  }

  function renderLogicGate(op, a, b, out) {
    const colA = a ? "#34d399" : "#64748b";
    const colB = b ? "#34d399" : "#64748b";
    const colOut = out ? "#67e8f9" : "#fb7185";
    $("logicGateSvg").innerHTML = `
      <defs>
        <filter id="wireGlow"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <!-- Input wires -->
      <path d="M 35 55 L 135 55" stroke="${colA}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M 35 120 L 135 120" stroke="${colB}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <!-- Output wire -->
      <path d="M 245 87 L 345 87" stroke="${colOut}" stroke-width="4" fill="none" stroke-linecap="round" filter="url(#wireGlow)"/>
      <!-- Gate body -->
      <rect x="135" y="34" width="110" height="106" rx="18" fill="#0c1a33" stroke="${colOut}" stroke-width="2.5"/>
      <text x="190" y="82" text-anchor="middle" fill="#67e8f9" font-family="Space Grotesk, sans-serif" font-size="22" font-weight="700">${safe(op.symbol)}</text>
      <text x="190" y="106" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">${safe(op.gate)}</text>
      <!-- Signal labels -->
      <circle cx="35" cy="55" r="14" fill="${a ? "#064e3b" : "#1e293b"}" stroke="${colA}" stroke-width="2"/>
      <text x="35" y="59" text-anchor="middle" fill="#fff" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">${a ? "T" : "F"}</text>
      <text x="14" y="59" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">A</text>

      <circle cx="35" cy="120" r="14" fill="${b ? "#064e3b" : "#1e293b"}" stroke="${colB}" stroke-width="2"/>
      <text x="35" y="124" text-anchor="middle" fill="#fff" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">${b ? "T" : "F"}</text>
      <text x="14" y="124" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">B</text>

      <circle cx="345" cy="87" r="16" fill="${out ? "#0e7490" : "#4c1d2e"}" stroke="${colOut}" stroke-width="2.5"/>
      <text x="345" y="91" text-anchor="middle" fill="#fff" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">${out ? "T" : "F"}</text>
      ${!reducedMotion ? `
        <circle r="4" fill="${colA}"><animateMotion dur="1.1s" repeatCount="indefinite" path="M 48 55 L 135 55"/></circle>
        <circle r="4" fill="${colB}"><animateMotion dur="1.1s" repeatCount="indefinite" path="M 48 120 L 135 120"/></circle>
        <circle r="4.5" fill="${colOut}"><animateMotion dur="1.1s" repeatCount="indefinite" path="M 245 87 L 330 87"/></circle>
      ` : ""}
    `;
  }

  function renderTruth() {
    const opKey = $("truthOperator").value;
    const op = truthOps[opKey];
    const a = $("truthA").value === "true";
    const b = $("truthB").value === "true";
    const out = evaluateTruth(opKey, a, b);

    $("truthHeader").textContent = `A ${op.symbol} B`;
    $("truthResult").textContent = out ? "TRUE (1)" : "FALSE (0)";
    $("truthResult").style.color = out ? "var(--emerald)" : "var(--rose)";
    $("truthExplanation").textContent = op.ex;
    $("truthTrace").textContent = `Evaluation: A=${a ? "T" : "F"}, B=${b ? "T" : "F"}  ⟹  (${a ? "T" : "F"} ${op.symbol} ${b ? "T" : "F"}) = ${out ? "TRUE" : "FALSE"}`;

    $("truthRows").innerHTML = [[true, true], [true, false], [false, true], [false, false]].map(([x, y]) => {
      const val = op.fn(x, y);
      const sel = x === a && y === b;
      return `<tr class="${sel ? "selected-row" : ""}" data-a="${x}" data-b="${y}"><td>${x ? "T" : "F"}</td><td>${y ? "T" : "F"}</td><td>${val ? "T" : "F"}</td></tr>`;
    }).join("");

    renderLogicGate(op, a, b, out);
  }

  ["truthOperator", "truthA", "truthB"].forEach(id => $(id).addEventListener("change", renderTruth));
  $("truthRows").addEventListener("click", e => {
    const tr = e.target.closest("tr[data-a]");
    if (!tr) return;
    $("truthA").value = tr.dataset.a;
    $("truthB").value = tr.dataset.b;
    renderTruth();
  });
  renderTruth();

  /* ------------------------------------------------------------------------
     5. LAB 02 — Set Operations Explorer & Interactive SVG Venn Diagram
     ------------------------------------------------------------------------ */
  function computeSetOperation(A, B, U, op) {
    const a = unique(A), b = unique(B), u = unique(U);
    const inter = a.filter(x => b.includes(x));
    const onlyA = a.filter(x => !b.includes(x));
    const onlyB = b.filter(x => !a.includes(x));
    const outsideAB = u.filter(x => !a.includes(x) && !b.includes(x));
    const outsideU = unique([...a, ...b].filter(x => !u.includes(x)));

    let result = [];
    if (op === "union") result = unique([...a, ...b]);
    else if (op === "intersection") result = inter;
    else if (op === "differenceAB") result = onlyA;
    else if (op === "differenceBA") result = onlyB;
    else if (op === "symmetric") result = [...onlyA, ...onlyB];
    else if (op === "complementA") result = u.filter(x => !a.includes(x));
    else if (op === "complementB") result = u.filter(x => !b.includes(x));

    return { a, b, u, inter, onlyA, onlyB, outsideAB, outsideU, result };
  }

  function renderSets() {
    const A = parseCSV($("setAInput").value);
    const B = parseCSV($("setBInput").value);
    const U = parseCSV($("setUInput").value);
    const op = $("setOperation").value;
    const data = computeSetOperation(A, B, U, op);

    const active = {
      onlyA: op === "union" || op === "differenceAB" || op === "symmetric" || op === "complementB",
      inter: op === "union" || op === "intersection",
      onlyB: op === "union" || op === "differenceBA" || op === "symmetric" || op === "complementA",
      outside: op === "complementA" || op === "complementB"
    };

    const warn = $("setDomainWarning");
    if (data.outsideU.length) {
      warn.classList.remove("hidden");
      warn.textContent = `Domain notice: ${formatSet(data.outsideU)} appear in A or B but are missing from Universal Set U. Complements U − A and U − B are computed strictly within U.`;
    } else {
      warn.classList.add("hidden");
    }

    const fmtClip = arr => arr.length ? arr.slice(0, 7).join(", ") + (arr.length > 7 ? ", …" : "") : "∅";
    const fillOn = "rgba(56, 189, 248, 0.34)";
    const fillOff = "rgba(15, 28, 52, 0.45)";

    $("vennSvg").innerHTML = `
      <defs>
        <clipPath id="clipA"><circle cx="240" cy="135" r="88"/></clipPath>
        <clipPath id="clipB"><circle cx="360" cy="135" r="88"/></clipPath>
      </defs>
      <!-- Universal Set U -->
      <rect x="18" y="14" width="564" height="236" rx="16"
        fill="${active.outside ? "rgba(56, 189, 248, 0.16)" : "rgba(8, 15, 29, 0.9)"}"
        stroke="${active.outside ? "#67e8f9" : "rgba(125,168,255,0.28)"}" stroke-width="2"/>
      <text x="34" y="37" fill="#67e8f9" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">U</text>
      <text x="564" y="37" text-anchor="end" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">U − (A∪B): ${safe(fmtClip(data.outsideAB))}</text>

      <!-- Circle A & Circle B base fills -->
      <circle cx="240" cy="135" r="88" fill="${active.onlyA ? fillOn : fillOff}" stroke="#38bdf8" stroke-width="2.4"/>
      <circle cx="360" cy="135" r="88" fill="${active.onlyB ? fillOn : fillOff}" stroke="#a78bfa" stroke-width="2.4"/>

      <!-- Intersection lens -->
      <g clip-path="url(#clipA)">
        <circle cx="360" cy="135" r="88" fill="${active.inter ? "rgba(52, 211, 153, 0.45)" : "#0b1426"}"/>
      </g>
      <!-- Re-draw crisp borders -->
      <circle cx="240" cy="135" r="88" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
      <circle cx="360" cy="135" r="88" fill="none" stroke="#a78bfa" stroke-width="2.4"/>

      <!-- Region Labels -->
      <text x="195" y="102" text-anchor="middle" fill="#67e8f9" font-family="Space Grotesk, sans-serif" font-size="15" font-weight="700">A − B</text>
      <text x="195" y="132" text-anchor="middle" fill="#eef4ff" font-family="JetBrains Mono, monospace" font-size="11.5">${safe(fmtClip(data.onlyA))}</text>

      <text x="300" y="102" text-anchor="middle" fill="#34d399" font-family="Space Grotesk, sans-serif" font-size="14" font-weight="700">A ∩ B</text>
      <text x="300" y="132" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700">${safe(fmtClip(data.inter))}</text>

      <text x="405" y="102" text-anchor="middle" fill="#c4b5fd" font-family="Space Grotesk, sans-serif" font-size="15" font-weight="700">B − A</text>
      <text x="405" y="132" text-anchor="middle" fill="#eef4ff" font-family="JetBrains Mono, monospace" font-size="11.5">${safe(fmtClip(data.onlyB))}</text>
    `;

    $("setResult").textContent = formatSet(data.result);
    $("setCardinality").textContent = `|Result| = ${data.result.length}`;
    const explanations = {
      union: "A ∪ B = { x | x ∈ A ∨ x ∈ B }: elements in A, B, or both.",
      intersection: "A ∩ B = { x | x ∈ A ∧ x ∈ B }: elements common to both A and B.",
      differenceAB: "A − B = { x | x ∈ A ∧ x ∉ B }: elements in A excluding B.",
      differenceBA: "B − A = { x | x ∈ B ∧ x ∉ A }: elements in B excluding A.",
      symmetric: "A △ B = (A − B) ∪ (B − A): elements in exactly one of A or B.",
      complementA: "U − A = { x ∈ U | x ∉ A }: elements of U not in A.",
      complementB: "U − B = { x ∈ U | x ∉ B }: elements of U not in B."
    };
    $("setExplanation").textContent = explanations[op];
  }

  ["setAInput", "setBInput", "setUInput", "setOperation"].forEach(id => $(id).addEventListener("input", renderSets));
  renderSets();

  /* ------------------------------------------------------------------------
     6. LAB 03 — Relations Checker (Domain Validation + Counterexamples)
     ------------------------------------------------------------------------ */
  function parseRelationPairs(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    const re = /\(\s*([^,()]+?)\s*,\s*([^,()]+?)\s*\)/g;
    const pairs = [];
    let match;
    let reconstructed = trimmed;
    while ((match = re.exec(trimmed)) !== null) {
      pairs.push([match[1].trim(), match[2].trim()]);
    }
    reconstructed = trimmed.replace(re, "").replace(/[,\s]/g, "");
    if (reconstructed.length > 0) {
      throw new Error("Malformed pair syntax. Use comma-separated ordered pairs like (1,1), (1,2).");
    }
    return pairs;
  }

  function evaluateRelation(setElements, pairs) {
    const S = unique(setElements);
    if (!S.length) throw new Error("Underlying set S cannot be empty.");
    const domain = new Set(S);
    const invalid = [];
    for (const [a, b] of pairs) {
      if (!domain.has(a)) invalid.push(a);
      if (!domain.has(b)) invalid.push(b);
    }
    if (invalid.length) {
      throw new Error(`Domain violation: element(s) ${formatSet(unique(invalid))} do not belong to declared set S = ${formatSet(S)}.`);
    }

    const dedupPairs = [];
    const keySet = new Set();
    for (const [a, b] of pairs) {
      const k = `${a}\u0000${b}`;
      if (!keySet.has(k)) {
        keySet.add(k);
        dedupPairs.push([a, b]);
      }
    }
    const has = (a, b) => keySet.has(`${a}\u0000${b}`);

    // Reflexive
    const missingRefl = S.filter(a => !has(a, a));
    const reflexive = missingRefl.length === 0;

    // Symmetric
    let symFail = null;
    for (const [a, b] of dedupPairs) {
      if (!has(b, a)) { symFail = [a, b]; break; }
    }
    const symmetric = symFail === null;

    // Antisymmetric
    let antiFail = null;
    for (const [a, b] of dedupPairs) {
      if (a !== b && has(b, a)) { antiFail = [a, b]; break; }
    }
    const antisymmetric = antiFail === null;

    // Transitive
    let transFail = null;
    outer: for (const [a, b] of dedupPairs) {
      for (const [x, c] of dedupPairs) {
        if (x === b && !has(a, c)) {
          transFail = [a, b, c];
          break outer;
        }
      }
    }
    const transitive = transFail === null;

    return {
      S,
      pairs: dedupPairs,
      has,
      reflexive: {
        pass: reflexive,
        reason: reflexive ? `Every (a,a) ∈ R for all a ∈ ${formatSet(S)}.` : `Missing diagonal pair(s) required for reflexivity.`,
        counter: reflexive ? "" : `Counterexample: (${missingRefl[0]}, ${missingRefl[0]}) ∉ R`
      },
      symmetric: {
        pass: symmetric,
        reason: symmetric ? "For every (a,b) ∈ R, its reverse (b,a) is also in R." : "A directed pair lacks its reverse pair.",
        counter: symmetric ? "" : `Counterexample: (${symFail[0]}, ${symFail[1]}) ∈ R, but (${symFail[1]}, ${symFail[0]}) ∉ R`
      },
      antisymmetric: {
        pass: antisymmetric,
        reason: antisymmetric ? "Whenever (a,b) ∈ R and (b,a) ∈ R, we have a = b." : "Two distinct elements point to each other.",
        counter: antisymmetric ? "" : `Counterexample: (${antiFail[0]}, ${antiFail[1]}) ∈ R and (${antiFail[1]}, ${antiFail[0]}) ∈ R with ${antiFail[0]} ≠ ${antiFail[1]}`
      },
      transitive: {
        pass: transitive,
        reason: transitive ? "Every 2-step chain (a,b), (b,c) ∈ R has shortcut (a,c) ∈ R." : "A 2-step path has no direct pair.",
        counter: transitive ? "" : `Counterexample: (${transFail[0]}, ${transFail[1]}) ∈ R and (${transFail[1]}, ${transFail[2]}) ∈ R, but (${transFail[0]}, ${transFail[2]}) ∉ R`
      },
      isEquivalence: reflexive && symmetric && transitive,
      isPartialOrder: reflexive && antisymmetric && transitive
    };
  }

  function renderRelationVisuals(res) {
    const S = res.S;
    const n = S.length;
    const cx = 180, cy = 110, rx = 120, ry = 72;
    const pos = new Map(S.map((v, i) => {
      const ang = (2 * Math.PI * i) / n - Math.PI / 2;
      return [v, [cx + rx * Math.cos(ang), cy + ry * Math.sin(ang)]];
    }));

    const edgesSvg = res.pairs.map(([a, b]) => {
      const [x1, y1] = pos.get(a);
      const [x2, y2] = pos.get(b);
      if (a === b) {
        const ang = Math.atan2(y1 - cy, x1 - cx);
        const lx = x1 + Math.cos(ang) * 23;
        const ly = y1 + Math.sin(ang) * 23;
        return `<circle cx="${lx}" cy="${ly}" r="11" fill="none" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#relArrow)"/>`;
      }
      const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const sx = x1 + ux * 17, sy = y1 + uy * 17;
      const ex = x2 - ux * 19, ey = y2 - uy * 19;
      const curve = res.has(b, a) ? 14 : 0;
      const mx = (sx + ex) / 2 - uy * curve;
      const my = (sy + ey) / 2 + ux * curve;
      return `<path d="M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}" fill="none" stroke="#60a5fa" stroke-width="2" marker-end="url(#relArrow)"/>`;
    }).join("");

    const nodesSvg = S.map(v => {
      const [x, y] = pos.get(v);
      return `<circle cx="${x}" cy="${y}" r="16" fill="#0f2342" stroke="#67e8f9" stroke-width="2.2"/><text x="${x}" y="${y + 4}" text-anchor="middle" fill="#fff" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">${safe(v)}</text>`;
    }).join("");

    $("relationGraphSvg").innerHTML = `
      <defs>
        <marker id="relArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#67e8f9"/>
        </marker>
      </defs>
      ${edgesSvg}${nodesSvg}
    `;

    $("relationMatrixWrap").innerHTML = `
      <table class="matrix-table">
        <thead><tr><th>R</th>${S.map(c => `<th>${safe(c)}</th>`).join("")}</tr></thead>
        <tbody>
          ${S.map(r => `<tr><th>${safe(r)}</th>${S.map(c => `<td class="${res.has(r, c) ? "matrix-one" : ""}">${res.has(r, c) ? "1" : "0"}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    `;
  }

  function checkRelation() {
    const errEl = $("relationError");
    const classBar = $("relationClassBar");
    errEl.classList.add("hidden");
    try {
      const S = parseCSV($("relSet").value);
      const pairs = parseRelationPairs($("relPairs").value);
      const res = evaluateRelation(S, pairs);
      const cards = [
        ["Reflexive", res.reflexive],
        ["Symmetric", res.symmetric],
        ["Antisymmetric", res.antisymmetric],
        ["Transitive", res.transitive]
      ];
      $("relationResults").innerHTML = cards.map(([name, info]) => `
        <div class="property-card">
          <span class="${info.pass ? "property-pass" : "property-fail"}">${info.pass ? "PASS" : "FAILS"}</span>
          <b>${name}</b>
          <small>${safe(info.reason)}</small>
          ${info.counter ? `<div class="property-counterexample">${safe(info.counter)}</div>` : ""}
        </div>
      `).join("");

      classBar.classList.remove("hidden");
      classBar.innerHTML = `
        <span class="class-badge ${res.isEquivalence ? "" : "neutral"}">Equivalence Relation: ${res.isEquivalence ? "YES" : "NO"}</span>
        <span class="class-badge ${res.isPartialOrder ? "" : "neutral"}">Partial Order: ${res.isPartialOrder ? "YES" : "NO"}</span>
      `;
      $("relationStatus").textContent = `Validated ${res.pairs.length} unique pair(s) on S = ${formatSet(res.S)}.`;
      renderRelationVisuals(res);
    } catch (e) {
      errEl.textContent = e.message;
      errEl.classList.remove("hidden");
      classBar.classList.add("hidden");
      $("relationResults").innerHTML = "";
      $("relationGraphSvg").innerHTML = "";
      $("relationMatrixWrap").innerHTML = "";
      $("relationStatus").textContent = "Input validation failed";
    }
  }

  $("checkRelationBtn").addEventListener("click", checkRelation);
  $("relPresetEquiv").addEventListener("click", () => {
    $("relSet").value = "1, 2, 3";
    $("relPairs").value = "(1,1), (2,2), (3,3), (1,2), (2,1)";
    checkRelation();
  });
  $("relPresetFail").addEventListener("click", () => {
    $("relSet").value = "1, 2, 3";
    $("relPairs").value = "(1,1), (1,2), (2,3)";
    checkRelation();
  });
  checkRelation();

  /* ------------------------------------------------------------------------
     7. LAB 04 — Graph Traversal Simulator (BFS, True Recursive DFS, Path)
     ------------------------------------------------------------------------ */
  function buildAdjacency(verticesStr, edgesStr) {
    const V = unique(parseCSV(verticesStr));
    if (!V.length) throw new Error("Enter at least one vertex.");
    const adj = new Map(V.map(v => [v, []]));
    parseCSV(edgesStr).forEach(edge => {
      const parts = edge.split("-").map(x => x.trim());
      if (parts.length !== 2 || !adj.has(parts[0]) || !adj.has(parts[1])) {
        throw new Error(`Invalid edge "${edge}". Format edges as A-B using listed vertices.`);
      }
      if (parts[0] !== parts[1]) {
        if (!adj.get(parts[0]).includes(parts[1])) adj.get(parts[0]).push(parts[1]);
        if (!adj.get(parts[1]).includes(parts[0])) adj.get(parts[1]).push(parts[0]);
      }
    });
    for (const list of adj.values()) list.sort();
    return adj;
  }

  function runBfsTrace(adj, start) {
    if (!adj.has(start)) throw new Error(`Start vertex "${start}" is not in the graph.`);
    const visited = new Set([start]);
    const queue = [start];
    const order = [];
    const treeEdges = [];
    const steps = [{
      current: null, visited: [start], frontier: [...queue], activeEdge: null, treeEdges: [], order: [],
      msg: `Initialize BFS queue with start vertex ${start}.`
    }];

    while (queue.length) {
      const u = queue.shift();
      order.push(u);
      steps.push({
        current: u, visited: [...visited], frontier: [...queue], activeEdge: null, treeEdges: [...treeEdges], order: [...order],
        msg: `Dequeue ${u} and visit it. Inspecting sorted neighbors: [${adj.get(u).join(", ")}].`
      });
      for (const w of adj.get(u)) {
        if (!visited.has(w)) {
          visited.add(w);
          queue.push(w);
          treeEdges.push([u, w]);
          steps.push({
            current: u, visited: [...visited], frontier: [...queue], activeEdge: [u, w], treeEdges: [...treeEdges], order: [...order],
            msg: `Discover unvisited neighbor ${w} via (${u}, ${w}); enqueue ${w}.`
          });
        }
      }
    }
    steps.push({
      current: null, visited: [...visited], frontier: [], activeEdge: null, treeEdges: [...treeEdges], order: [...order],
      msg: `BFS complete: visited ${order.length} of ${adj.size} vertices.`
    });
    return { order, steps };
  }

  function runDfsTrace(adj, start) {
    if (!adj.has(start)) throw new Error(`Start vertex "${start}" is not in the graph.`);
    const visited = new Set();
    const order = [];
    const treeEdges = [];
    const callStack = [];
    const steps = [{
      current: null, visited: [], frontier: [start], activeEdge: null, treeEdges: [], order: [],
      msg: `Initialize recursive DFS at start vertex ${start}.`
    }];

    function dfs(u, parent) {
      visited.add(u);
      order.push(u);
      callStack.push(u);
      if (parent) treeEdges.push([parent, u]);
      steps.push({
        current: u,
        visited: [...visited],
        frontier: [...callStack],
        activeEdge: parent ? [parent, u] : null,
        treeEdges: [...treeEdges],
        order: [...order],
        msg: parent
          ? `Traverse edge (${parent}, ${u}) into unvisited vertex ${u}; mark ${u} visited.`
          : `Enter start vertex ${u}; mark ${u} visited.`
      });

      for (const w of adj.get(u)) {
        if (!visited.has(w)) {
          dfs(w, u);
        }
      }
      callStack.pop();
      steps.push({
        current: u,
        visited: [...visited],
        frontier: [...callStack],
        activeEdge: null,
        treeEdges: [...treeEdges],
        order: [...order],
        msg: callStack.length
          ? `Finished all neighbors of ${u}; backtrack to ${callStack[callStack.length - 1]}.`
          : `Finished all neighbors of ${u}; DFS recursion complete.`
      });
    }

    dfs(start, null);
    return { order, steps };
  }

  function runShortestPathTrace(adj, start, target) {
    if (!adj.has(start) || !adj.has(target)) throw new Error("Both start and target vertices must exist in the vertex list.");
    const parent = new Map([[start, null]]);
    const queue = [start];
    const visited = new Set([start]);
    const steps = [];
    let found = false;

    while (queue.length) {
      const u = queue.shift();
      steps.push({
        current: u, visited: [...visited], frontier: [...queue], activeEdge: null, treeEdges: [], order: [...visited],
        msg: `BFS dequeues ${u}${u === target ? " — target reached!" : "."}`
      });
      if (u === target) { found = true; break; }
      for (const w of adj.get(u)) {
        if (!parent.has(w)) {
          parent.set(w, u);
          visited.add(w);
          queue.push(w);
          steps.push({
            current: u, visited: [...visited], frontier: [...queue], activeEdge: [u, w], treeEdges: [], order: [...visited],
            msg: `Set parent(${w}) = ${u} and enqueue ${w}.`
          });
        }
      }
    }

    if (!found) {
      steps.push({
        current: null, visited: [...visited], frontier: [], activeEdge: null, treeEdges: [], order: [],
        msg: `No path exists between ${start} and ${target}.`
      });
      return { path: [], steps };
    }
    const path = [];
    for (let v = target; v !== null; v = parent.get(v)) path.unshift(v);
    const pathEdges = [];
    for (let i = 0; i < path.length - 1; i++) pathEdges.push([path[i], path[i + 1]]);
    steps.push({
      current: target, visited: path, frontier: [], activeEdge: null, treeEdges: pathEdges, order: path,
      msg: `Shortest path found (${path.length - 1} edge(s)): ${path.join(" → ")}.`
    });
    return { path, steps };
  }

  let graphState = { adj: null, mode: "bfs", steps: [], index: 0, timer: null, finalLabel: "" };

  function drawTraversalGraph() {
    const { adj, steps, index, mode } = graphState;
    if (!adj) return;
    const step = steps[index] || { current: null, visited: [], frontier: [], activeEdge: null, treeEdges: [], order: [], msg: "Ready." };
    const V = [...adj.keys()], n = V.length;
    const cx = 300, cy = 145, rx = 215, ry = 102;
    const pos = new Map(V.map((v, i) => {
      const ang = (2 * Math.PI * i) / n - Math.PI / 2;
      return [v, [cx + rx * Math.cos(ang), cy + ry * Math.sin(ang)]];
    }));

    const hasEdge = (list, u, v) => list.some(([a, b]) => (a === u && b === v) || (a === v && b === u));
    const visitedSet = new Set(step.visited);
    const frontierSet = new Set(step.frontier);

    const edgesSvg = [];
    V.forEach(v => adj.get(v).forEach(w => {
      if (V.indexOf(v) < V.indexOf(w)) {
        const [x1, y1] = pos.get(v), [x2, y2] = pos.get(w);
        const isActive = step.activeEdge && hasEdge([step.activeEdge], v, w);
        const isTree = hasEdge(step.treeEdges, v, w);
        const stroke = isActive ? "#67e8f9" : isTree ? "#34d399" : "rgba(125, 168, 255, 0.35)";
        const width = isActive ? 4 : isTree ? 3.2 : 2;
        edgesSvg.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}"/>`);
      }
    }));

    const nodesSvg = V.map(v => {
      const [x, y] = pos.get(v);
      let fill = "#162947", stroke = "#60a5fa", sw = 2.5;
      if (v === step.current) { fill = "#0e7490"; stroke = "#67e8f9"; sw = 4; }
      else if (frontierSet.has(v)) { fill = "#78350f"; stroke = "#fbbf24"; sw = 3; }
      else if (visitedSet.has(v)) { fill = "#065f46"; stroke = "#34d399"; sw = 3; }
      return `<g><circle cx="${x}" cy="${y}" r="22" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/><text x="${x}" y="${y + 4}" text-anchor="middle" fill="#eef4ff" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">${safe(v)}</text></g>`;
    }).join("");

    $("graphCanvas").innerHTML = `<svg viewBox="0 0 600 290" role="img" aria-label="Graph traversal visualization">${edgesSvg.join("")}${nodesSvg}</svg>`;
    $("graphStepCounter").textContent = steps.length ? `Step ${index + 1} / ${steps.length}` : "Step 0 / 0";
    $("graphResult").textContent = step.order.length ? step.order.join(" → ") : (graphState.finalLabel || "—");
    $("graphExplanation").textContent = step.msg;
    const fLabel = mode === "dfs" ? "Recursion Stack" : "BFS Queue";
    $("graphFrontier").textContent = `${fLabel}: [${step.frontier.join(", ") || "empty"}]`;
  }

  function stopGraphTimer() {
    if (graphState.timer) { clearInterval(graphState.timer); graphState.timer = null; }
  }

  function loadGraphSimulation(mode, autoPlay = true) {
    stopGraphTimer();
    try {
      const adj = buildAdjacency($("graphVertices").value, $("graphEdges").value);
      const start = $("graphStart").value.trim();
      const target = $("graphTarget").value.trim();
      let res;
      if (mode === "bfs") {
        res = runBfsTrace(adj, start);
        $("graphOutputLabel").textContent = "BREADTH-FIRST SEARCH (BFS)";
        graphState.finalLabel = res.order.join(" → ");
      } else if (mode === "dfs") {
        res = runDfsTrace(adj, start);
        $("graphOutputLabel").textContent = "DEPTH-FIRST SEARCH (RECURSIVE DFS)";
        graphState.finalLabel = res.order.join(" → ");
      } else {
        res = runShortestPathTrace(adj, start, target);
        $("graphOutputLabel").textContent = "SHORTEST UNWEIGHTED PATH (BFS)";
        graphState.finalLabel = res.path.length ? res.path.join(" → ") : "No path found";
      }
      graphState = { ...graphState, adj, mode, steps: res.steps, index: 0 };
      drawTraversalGraph();
      if (autoPlay && res.steps.length > 1) {
        const delay = Number($("graphSpeed").value) || 550;
        graphState.timer = setInterval(() => {
          if (graphState.index < graphState.steps.length - 1) {
            graphState.index++;
            drawTraversalGraph();
          } else {
            stopGraphTimer();
          }
        }, delay);
      }
    } catch (e) {
      $("graphResult").textContent = "Input needs attention";
      $("graphExplanation").textContent = e.message;
      $("graphFrontier").textContent = "Frontier: —";
    }
  }

  $("runBfsBtn").addEventListener("click", () => loadGraphSimulation("bfs", true));
  $("runDfsBtn").addEventListener("click", () => loadGraphSimulation("dfs", true));
  $("runPathBtn").addEventListener("click", () => loadGraphSimulation("path", true));
  $("graphPlayBtn").addEventListener("click", () => {
    if (!graphState.steps.length) { loadGraphSimulation(graphState.mode, true); return; }
    stopGraphTimer();
    if (graphState.index >= graphState.steps.length - 1) graphState.index = 0;
    const delay = Number($("graphSpeed").value) || 550;
    graphState.timer = setInterval(() => {
      if (graphState.index < graphState.steps.length - 1) { graphState.index++; drawTraversalGraph(); }
      else stopGraphTimer();
    }, delay);
  });
  $("graphPauseBtn").addEventListener("click", stopGraphTimer);
  $("graphPrevBtn").addEventListener("click", () => { stopGraphTimer(); if (graphState.index > 0) { graphState.index--; drawTraversalGraph(); } });
  $("graphNextBtn").addEventListener("click", () => { stopGraphTimer(); if (graphState.index < graphState.steps.length - 1) { graphState.index++; drawTraversalGraph(); } });
  $("graphResetBtn").addEventListener("click", () => { stopGraphTimer(); graphState.index = 0; drawTraversalGraph(); });
  loadGraphSimulation("bfs", false);

  /* ------------------------------------------------------------------------
     8. LAB 05 — Binary Search Tree (Overlap-Free Layout, Insert, Search, Delete)
     ------------------------------------------------------------------------ */
  let bstRoot = null;
  let bstTimer = null;

  function bstInsert(root, v, path = []) {
    if (!root) return { root: { v, left: null, right: null }, path, inserted: true };
    path.push(root.v);
    if (v === root.v) return { root, path, inserted: false };
    if (v < root.v) {
      const res = bstInsert(root.left, v, path);
      root.left = res.root;
      return { root, path: res.path, inserted: res.inserted };
    }
    const res = bstInsert(root.right, v, path);
    root.right = res.root;
    return { root, path: res.path, inserted: res.inserted };
  }

  function bstSearch(root, v) {
    const path = [];
    let cur = root;
    while (cur) {
      path.push(cur.v);
      if (v === cur.v) return { found: true, path };
      cur = v < cur.v ? cur.left : cur.right;
    }
    return { found: false, path };
  }

  function bstDelete(root, v, path = []) {
    if (!root) return { root: null, path, deleted: false, note: `${v} was not found in the tree.` };
    path.push(root.v);
    if (v < root.v) {
      const res = bstDelete(root.left, v, path);
      root.left = res.root;
      return { root, path: res.path, deleted: res.deleted, note: res.note };
    }
    if (v > root.v) {
      const res = bstDelete(root.right, v, path);
      root.right = res.root;
      return { root, path: res.path, deleted: res.deleted, note: res.note };
    }
    // Found node
    if (!root.left && !root.right) {
      return { root: null, path, deleted: true, note: `Deleted leaf node ${v}.` };
    }
    if (!root.left) {
      return { root: root.right, path, deleted: true, note: `Deleted ${v} and promoted its right child ${root.right.v}.` };
    }
    if (!root.right) {
      return { root: root.left, path, deleted: true, note: `Deleted ${v} and promoted its left child ${root.left.v}.` };
    }
    // Two children: replace with inorder successor
    let succ = root.right;
    while (succ.left) succ = succ.left;
    const succVal = succ.v;
    root.v = succVal;
    const rightRes = bstDelete(root.right, succVal, []);
    root.right = rightRes.root;
    return { root, path, deleted: true, note: `Deleted ${v} (2 children) by replacing it with inorder successor ${succVal}.` };
  }

  function bstTraversals(root) {
    const preorder = [], inorder = [], postorder = [];
    function walk(n) {
      if (!n) return;
      preorder.push(n.v);
      walk(n.left);
      inorder.push(n.v);
      walk(n.right);
      postorder.push(n.v);
    }
    walk(root);
    return { preorder, inorder, postorder };
  }

  function drawBST(highlightVal = null, visitedVals = []) {
    const canvas = $("treeCanvas");
    if (!bstRoot) {
      canvas.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:30px 0">Tree is empty. Insert a number or build from values.</p>`;
      $("preorderResult").textContent = "∅";
      $("inorderResult").textContent = "∅";
      $("postorderResult").textContent = "∅";
      return;
    }

    // Inorder-rank horizontal layout guarantees zero overlapping nodes/edges
    const nodes = [];
    const edges = [];
    let rank = 0;
    let maxDepth = 0;
    function assignCoords(node, depth) {
      if (!node) return null;
      const leftPos = assignCoords(node.left, depth + 1);
      const myRank = rank++;
      maxDepth = Math.max(maxDepth, depth);
      const current = { v: node.v, rank: myRank, depth, leftPos, rightPos: null };
      nodes.push(current);
      const rightPos = assignCoords(node.right, depth + 1);
      current.rightPos = rightPos;
      if (leftPos) edges.push([current, leftPos]);
      if (rightPos) edges.push([current, rightPos]);
      return current;
    }
    assignCoords(bstRoot, 0);

    const colW = Math.max(46, Math.min(72, Math.floor(820 / Math.max(nodes.length, 1))));
    const padX = 48;
    const W = Math.max(540, padX * 2 + (nodes.length - 1) * colW);
    const H = Math.max(190, 54 + maxDepth * 70 + 48);
    nodes.forEach(n => {
      n.x = padX + n.rank * colW;
      n.y = 44 + n.depth * 70;
    });

    const visitedSet = new Set(visitedVals);
    const lines = edges.map(([p, c]) => {
      const lit = visitedSet.has(p.v) && visitedSet.has(c.v);
      return `<line x1="${p.x}" y1="${p.y}" x2="${c.x}" y2="${c.y}" stroke="${lit ? "#34d399" : "#60a5fa"}" stroke-width="${lit ? 3.2 : 2.2}" stroke-opacity="0.85"/>`;
    }).join("");

    const circles = nodes.map(n => {
      let fill = "#13294b", stroke = "#38bdf8", sw = 2.6;
      if (n.v === highlightVal) { fill = "#0e7490"; stroke = "#67e8f9"; sw = 4; }
      else if (visitedSet.has(n.v)) { fill = "#065f46"; stroke = "#34d399"; sw = 3; }
      return `<g><circle cx="${n.x}" cy="${n.y}" r="19" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/><text x="${n.x}" y="${n.y + 4.5}" text-anchor="middle" fill="#eef4ff" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">${n.v}</text></g>`;
    }).join("");

    canvas.innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="min-width:${Math.min(W, 560)}px" role="img" aria-label="Binary Search Tree with ${nodes.length} nodes">${lines}${circles}</svg>`;

    const tr = bstTraversals(bstRoot);
    $("preorderResult").textContent = tr.preorder.join(", ");
    $("inorderResult").textContent = tr.inorder.join(", ");
    $("postorderResult").textContent = tr.postorder.join(", ");
    $("treeValues").value = tr.preorder.join(", ");
  }

  function animateBstSequence(seq, onFinish) {
    if (bstTimer) { clearInterval(bstTimer); bstTimer = null; }
    if (!seq.length) { onFinish(); return; }
    let i = 0;
    const seen = [];
    bstTimer = setInterval(() => {
      if (i < seq.length) {
        seen.push(seq[i]);
        drawBST(seq[i], seen);
        i++;
      } else {
        clearInterval(bstTimer);
        bstTimer = null;
        onFinish();
      }
    }, 420);
  }

  function buildTreeFromInput() {
    if (bstTimer) { clearInterval(bstTimer); bstTimer = null; }
    const nums = parseCSV($("treeValues").value).map(Number);
    if (!nums.length || nums.some(n => !Number.isFinite(n))) {
      $("bstStatus").textContent = "Enter valid comma-separated numbers.";
      return;
    }
    bstRoot = null;
    nums.forEach(n => { bstRoot = bstInsert(bstRoot, n).root; });
    drawBST();
    $("bstStatus").textContent = `Built BST with ${bstTraversals(bstRoot).inorder.length} unique node(s).`;
  }

  $("buildTreeBtn").addEventListener("click", buildTreeFromInput);
  $("skewTreeBtn").addEventListener("click", () => {
    $("treeValues").value = "10, 20, 30, 40, 50, 60, 70";
    buildTreeFromInput();
    $("bstStatus").textContent = "Skewed unbalanced BST rendered with zero overlap using inorder-rank coordinates.";
  });
  $("insertTreeBtn").addEventListener("click", () => {
    const raw = $("treeOpValue").value.trim();
    const v = Number(raw);
    if (!raw || !Number.isFinite(v)) { $("bstStatus").textContent = "Enter a valid number to insert."; return; }
    const search = bstSearch(bstRoot, v);
    animateBstSequence(search.path, () => {
      const res = bstInsert(bstRoot, v);
      bstRoot = res.root;
      drawBST(v, [...search.path, v]);
      $("bstStatus").textContent = res.inserted
        ? `Inserted ${v} after comparing along path [${search.path.join(" → ") || "empty root"}].`
        : `${v} is already in the BST (duplicates ignored).`;
      $("treeOpValue").value = "";
    });
  });
  $("searchTreeBtn").addEventListener("click", () => {
    const raw = $("treeOpValue").value.trim();
    const v = Number(raw);
    if (!raw || !Number.isFinite(v)) { $("bstStatus").textContent = "Enter a valid number to search."; return; }
    const res = bstSearch(bstRoot, v);
    $("bstStatus").textContent = `Searching for ${v} along path [${res.path.join(" → ")}]...`;
    animateBstSequence(res.path, () => {
      $("bstStatus").textContent = res.found
        ? `Found ${v} in ${res.path.length} comparison(s): [${res.path.join(" → ")}].`
        : `${v} not found after ${res.path.length} comparison(s): [${res.path.join(" → ")} → null].`;
    });
  });
  $("deleteTreeBtn").addEventListener("click", () => {
    const raw = $("treeOpValue").value.trim();
    const v = Number(raw);
    if (!raw || !Number.isFinite(v)) { $("bstStatus").textContent = "Enter a valid number to delete."; return; }
    const search = bstSearch(bstRoot, v);
    animateBstSequence(search.path, () => {
      const res = bstDelete(bstRoot, v);
      bstRoot = res.root;
      drawBST();
      $("bstStatus").textContent = res.note;
      $("treeOpValue").value = "";
    });
  });
  document.querySelectorAll(".traversal-play").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!bstRoot) return;
      const tr = bstTraversals(bstRoot);
      const seq = tr[btn.dataset.order];
      $("bstStatus").textContent = `Animating ${btn.dataset.order} traversal: ${seq.join(" → ")}`;
      animateBstSequence(seq, () => {
        $("bstStatus").textContent = `Completed ${btn.dataset.order} traversal: ${seq.join(", ")}.`;
      });
    });
  });
  buildTreeFromInput();

  /* ------------------------------------------------------------------------
     9. LAB 06 — Counting & Combinatorics (BigInt)
     ------------------------------------------------------------------------ */
  function bigFact(n) {
    let r = 1n;
    for (let i = 2n; i <= BigInt(n); i++) r *= i;
    return r;
  }

  function renderCount() {
    const n = Number($("countN").value);
    const r = Number($("countR").value);
    const mode = $("countMode").value;
    if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || n > 100 || r > n) {
      $("countResult").textContent = "Invalid input";
      $("countFormula").textContent = "Enter integers satisfying 0 ≤ r ≤ n ≤ 100.";
      $("countingCompare").innerHTML = "";
      return;
    }
    const perm = bigFact(n) / bigFact(n - r);
    const comb = perm / bigFact(r);
    const rep = BigInt(n) ** BigInt(r);
    const res = mode === "permutation" ? perm : comb;

    $("countResult").textContent = res.toString();
    $("countFormula").textContent = mode === "permutation"
      ? `P(${n}, ${r}) = ${n}! / (${n} − ${r})! = ${perm}`
      : `C(${n}, ${r}) = ${n}! / (${r}!(${n} − ${r})!) = ${comb}`;
    $("countingCompare").innerHTML = `
      <div class="compare-mini-card"><span>ORDERED (NO REP) P(n,r)</span><b>${perm}</b><small>Order matters</small></div>
      <div class="compare-mini-card"><span>UNORDERED C(n,r)</span><b>${comb}</b><small>Order ignored</small></div>
      <div class="compare-mini-card"><span>ORDERED WITH REP nʳ</span><b>${rep}</b><small>Items reusable</small></div>
    `;
  }
  ["countN", "countR", "countMode"].forEach(id => $(id).addEventListener("input", renderCount));
  renderCount();

  /* ------------------------------------------------------------------------
     10. LAB 07 — Interactive Graph Coloring Laboratory
     ------------------------------------------------------------------------ */
  const COLOR_PALETTE = [
    { name: "Color 1 (Cyan)", hex: "#38bdf8", text: "#050b16" },
    { name: "Color 2 (Violet)", hex: "#a78bfa", text: "#050b16" },
    { name: "Color 3 (Emerald)", hex: "#34d399", text: "#050b16" },
    { name: "Color 4 (Amber)", hex: "#fbbf24", text: "#050b16" },
    { name: "Color 5 (Rose)", hex: "#fb7185", text: "#050b16" },
    { name: "Color 6 (Blue)", hex: "#60a5fa", text: "#050b16" },
    { name: "Color 7 (Teal)", hex: "#2dd4bf", text: "#050b16" },
    { name: "Color 8 (Orange)", hex: "#fb923c", text: "#050b16" }
  ];

  const COLOR_PRESETS = {
    // 6-vertex bipartite crown/prism-minus-edge: input order [A,D,B,E,C,F] needs 3 colors, Welsh-Powell needs 2!
    crown: {
      vertices: ["A", "D", "B", "E", "C", "F"],
      edges: [["A", "E"], ["A", "F"], ["D", "B"], ["D", "C"], ["B", "F"], ["C", "E"]]
    },
    c5: {
      vertices: ["v1", "v2", "v3", "v4", "v5"],
      edges: [["v1", "v2"], ["v2", "v3"], ["v3", "v4"], ["v4", "v5"], ["v5", "v1"]]
    },
    k4: {
      vertices: ["A", "B", "C", "D"],
      edges: [["A", "B"], ["A", "C"], ["A", "D"], ["B", "C"], ["B", "D"], ["C", "D"]]
    },
    c4: {
      vertices: ["A", "B", "C", "D"],
      edges: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]]
    }
  };

  let colorGraph = {
    vertices: [...COLOR_PRESETS.crown.vertices],
    edges: COLOR_PRESETS.crown.edges.map(e => [...e]),
    selectedCanvasVertex: null,
    steps: [],
    stepIdx: -1,
    timer: null
  };

  function greedyColoringTrace(vertices, edges, orderMode = "input") {
    const adj = new Map(vertices.map(v => [v, []]));
    edges.forEach(([u, v]) => {
      if (adj.has(u) && adj.has(v) && u !== v) {
        if (!adj.get(u).includes(v)) adj.get(u).push(v);
        if (!adj.get(v).includes(u)) adj.get(v).push(u);
      }
    });

    const ordered = orderMode === "welsh"
      ? [...vertices].sort((a, b) => adj.get(b).length - adj.get(a).length)
      : [...vertices];

    const colors = new Map();
    const steps = [];
    for (const v of ordered) {
      const neighbors = adj.get(v);
      const forbidden = new Set();
      const conflictNotes = [];
      for (const n of neighbors) {
        if (colors.has(n)) {
          const c = colors.get(n);
          forbidden.add(c);
          conflictNotes.push(`${n} has C${c + 1}`);
        }
      }
      let chosen = 0;
      while (forbidden.has(chosen)) chosen++;
      colors.set(v, chosen);
      steps.push({
        current: v,
        neighbors,
        forbidden: [...forbidden],
        colors: new Map(colors),
        msg: conflictNotes.length
          ? `Vertex ${v}: adjacent colored neighbors (${conflictNotes.join(", ")}) forbid {${[...forbidden].map(c => "C" + (c + 1)).join(", ")}}. Assigned smallest valid color C${chosen + 1}.`
          : `Vertex ${v}: no colored neighbors yet. Assigned smallest color C${chosen + 1}.`
      });
    }
    const maxColorUsed = colors.size ? Math.max(...colors.values()) + 1 : 0;
    return { ordered, colors, colorsUsed: maxColorUsed, steps };
  }

  function syncColoringDropdowns() {
    const uSel = $("colorEdgeU"), vSel = $("colorEdgeV");
    const opts = colorGraph.vertices.map(v => `<option value="${safe(v)}">${safe(v)}</option>`).join("");
    uSel.innerHTML = opts;
    vSel.innerHTML = opts;
    if (colorGraph.vertices.length > 1) vSel.selectedIndex = 1;
  }

  function drawColoringCanvas() {
    const V = colorGraph.vertices;
    const step = colorGraph.stepIdx >= 0 ? colorGraph.steps[colorGraph.stepIdx] : null;
    const colors = step ? step.colors : new Map();
    const n = V.length;
    const cx = 300, cy = 140, rx = 215, ry = 98;
    const pos = new Map(V.map((v, i) => {
      const ang = (2 * Math.PI * i) / Math.max(n, 1) - Math.PI / 2;
      return [v, [cx + rx * Math.cos(ang), cy + ry * Math.sin(ang)]];
    }));

    const edgesSvg = colorGraph.edges.map(([u, v]) => {
      if (!pos.has(u) || !pos.has(v)) return "";
      const [x1, y1] = pos.get(u), [x2, y2] = pos.get(v);
      const isConflictCheck = step && ((step.current === u && step.neighbors.includes(v)) || (step.current === v && step.neighbors.includes(u)));
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${isConflictCheck ? "#fbbf24" : "rgba(125,168,255,0.42)"}" stroke-width="${isConflictCheck ? 3.4 : 2.2}"/>`;
    }).join("");

    const nodesSvg = V.map(v => {
      const [x, y] = pos.get(v);
      const hasColor = colors.has(v);
      const pal = hasColor ? COLOR_PALETTE[colors.get(v) % COLOR_PALETTE.length] : null;
      const fill = pal ? pal.hex : "#152846";
      const textCol = pal ? pal.text : "#eef4ff";
      const isSelected = colorGraph.selectedCanvasVertex === v;
      const isCur = step && step.current === v;
      const stroke = isSelected ? "#fb7185" : isCur ? "#ffffff" : "#67e8f9";
      const sw = (isSelected || isCur) ? 4 : 2.2;
      return `<g class="color-node-hit" data-v="${safe(v)}" style="cursor:pointer">
        <circle cx="${x}" cy="${y}" r="22" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>
        <text x="${x}" y="${y + 4}" text-anchor="middle" fill="${textCol}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">${safe(v)}</text>
      </g>`;
    }).join("");

    $("coloringCanvas").innerHTML = `<svg viewBox="0 0 600 280" role="img" aria-label="Interactive graph coloring canvas">${edgesSvg}${nodesSvg}</svg>`;

    if (step) {
      const used = step.colors.size ? Math.max(...step.colors.values()) + 1 : 0;
      $("colorStepCounter").textContent = `Step ${colorGraph.stepIdx + 1} / ${colorGraph.steps.length}`;
      $("colorCountPill").textContent = `Colors used: ${used}`;
      $("colorResult").textContent = `${used} color(s) assigned across ${step.colors.size} vertex/vertices`;
      $("colorExplanation").textContent = step.msg;
      $("colorAssignments").innerHTML = [...step.colors.entries()].map(([v, c]) => {
        const pal = COLOR_PALETTE[c % COLOR_PALETTE.length];
        return `<span class="color-chip"><i style="background:${pal.hex}"></i>${safe(v)} → C${c + 1}</span>`;
      }).join("");
    } else {
      $("colorStepCounter").textContent = `${V.length} vertices · ${colorGraph.edges.length} edges`;
      $("colorCountPill").textContent = "Colors used: —";
      $("colorResult").textContent = "Click 'Prepare Greedy Coloring' or 'Play' to color vertices";
      $("colorExplanation").textContent = "Adjacent vertices cannot share a color. Try adding/removing edges or switching Vertex Ordering!";
      $("colorAssignments").innerHTML = "";
    }
  }

  function stopColorTimer() {
    if (colorGraph.timer) { clearInterval(colorGraph.timer); colorGraph.timer = null; }
  }

  function toggleColorEdge(u, v) {
    if (!u || !v || u === v) return;
    stopColorTimer();
    colorGraph.stepIdx = -1;
    colorGraph.steps = [];
    const idx = colorGraph.edges.findIndex(([a, b]) => (a === u && b === v) || (a === v && b === u));
    if (idx >= 0) colorGraph.edges.splice(idx, 1);
    else colorGraph.edges.push([u, v]);
    drawColoringCanvas();
  }

  function prepareColoring(autoPlay = false) {
    stopColorTimer();
    const res = greedyColoringTrace(colorGraph.vertices, colorGraph.edges, $("colorOrderMode").value);
    colorGraph.steps = res.steps;
    colorGraph.stepIdx = res.steps.length ? 0 : -1;
    drawColoringCanvas();
    if (autoPlay && res.steps.length > 1) {
      colorGraph.timer = setInterval(() => {
        if (colorGraph.stepIdx < colorGraph.steps.length - 1) {
          colorGraph.stepIdx++;
          drawColoringCanvas();
        } else stopColorTimer();
      }, 650);
    }
  }

  $("colorPreset").addEventListener("change", () => {
    stopColorTimer();
    const p = COLOR_PRESETS[$("colorPreset").value];
    colorGraph.vertices = [...p.vertices];
    colorGraph.edges = p.edges.map(e => [...e]);
    colorGraph.steps = [];
    colorGraph.stepIdx = -1;
    colorGraph.selectedCanvasVertex = null;
    syncColoringDropdowns();
    drawColoringCanvas();
  });

  $("addColorVertexBtn").addEventListener("click", () => {
    const name = $("colorVertexInput").value.trim() || `V${colorGraph.vertices.length + 1}`;
    if (colorGraph.vertices.includes(name) || colorGraph.vertices.length >= 12) return;
    stopColorTimer();
    colorGraph.vertices.push(name);
    colorGraph.steps = [];
    colorGraph.stepIdx = -1;
    $("colorVertexInput").value = "";
    syncColoringDropdowns();
    drawColoringCanvas();
  });

  $("removeColorVertexBtn").addEventListener("click", () => {
    const u = $("colorEdgeU").value;
    if (!u || colorGraph.vertices.length <= 1) return;
    stopColorTimer();
    colorGraph.vertices = colorGraph.vertices.filter(v => v !== u);
    colorGraph.edges = colorGraph.edges.filter(([a, b]) => a !== u && b !== u);
    colorGraph.steps = [];
    colorGraph.stepIdx = -1;
    colorGraph.selectedCanvasVertex = null;
    syncColoringDropdowns();
    drawColoringCanvas();
  });

  $("toggleColorEdgeBtn").addEventListener("click", () => toggleColorEdge($("colorEdgeU").value, $("colorEdgeV").value));
  $("coloringCanvas").addEventListener("click", e => {
    const g = e.target.closest(".color-node-hit");
    if (!g) return;
    const v = g.dataset.v;
    if (!colorGraph.selectedCanvasVertex) {
      colorGraph.selectedCanvasVertex = v;
      drawColoringCanvas();
    } else if (colorGraph.selectedCanvasVertex === v) {
      colorGraph.selectedCanvasVertex = null;
      drawColoringCanvas();
    } else {
      const u = colorGraph.selectedCanvasVertex;
      colorGraph.selectedCanvasVertex = null;
      toggleColorEdge(u, v);
    }
  });
  $("runColoringBtn").addEventListener("click", () => prepareColoring(false));
  $("colorPlayBtn").addEventListener("click", () => {
    if (!colorGraph.steps.length) { prepareColoring(true); return; }
    stopColorTimer();
    if (colorGraph.stepIdx >= colorGraph.steps.length - 1) colorGraph.stepIdx = 0;
    colorGraph.timer = setInterval(() => {
      if (colorGraph.stepIdx < colorGraph.steps.length - 1) { colorGraph.stepIdx++; drawColoringCanvas(); }
      else stopColorTimer();
    }, 650);
  });
  $("colorPauseBtn").addEventListener("click", stopColorTimer);
  $("colorNextBtn").addEventListener("click", () => {
    if (!colorGraph.steps.length) { prepareColoring(false); return; }
    stopColorTimer();
    if (colorGraph.stepIdx < colorGraph.steps.length - 1) { colorGraph.stepIdx++; drawColoringCanvas(); }
  });
  $("colorResetBtn").addEventListener("click", () => {
    stopColorTimer();
    colorGraph.steps = [];
    colorGraph.stepIdx = -1;
    drawColoringCanvas();
  });
  syncColoringDropdowns();
  drawColoringCanvas();

  /* ------------------------------------------------------------------------
     11. Algorithm Studio: Animated Binary Search & Bubble Sort
     ------------------------------------------------------------------------ */
  function buildBinarySearchSteps(arr, target) {
    let low = 0, high = arr.length - 1;
    const steps = [];
    let found = -1;
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      const cmp = arr[mid] === target ? "equal" : arr[mid] < target ? "less" : "greater";
      steps.push({
        arr, low, high, mid, found: cmp === "equal" ? mid : -1,
        msg: cmp === "equal"
          ? `Interval [${low}..${high}], mid=${mid}: A[${mid}]=${arr[mid]} == ${target}. Found at index ${mid}!`
          : cmp === "less"
            ? `Interval [${low}..${high}], mid=${mid}: A[${mid}]=${arr[mid]} < ${target}. Discard left half → low=${mid + 1}.`
            : `Interval [${low}..${high}], mid=${mid}: A[${mid}]=${arr[mid]} > ${target}. Discard right half → high=${mid - 1}.`
      });
      if (cmp === "equal") { found = mid; break; }
      if (cmp === "less") low = mid + 1;
      else high = mid - 1;
    }
    if (found === -1) {
      steps.push({ arr, low, high, mid: -1, found: -1, msg: `Interval became empty (low=${low} > high=${high}). ${target} is not in the array.` });
    }
    return { found, steps };
  }

  let bsState = { steps: [], idx: 0, timer: null };
  function renderBinarySearchStep() {
    const step = bsState.steps[bsState.idx];
    if (!step) return;
    $("searchArrayStrip").innerHTML = step.arr.map((v, i) => {
      const cls = [
        "array-cell",
        i >= step.low && i <= step.high ? "in-range" : "is-discarded",
        i === step.mid ? "is-mid" : "",
        i === step.found ? "is-found" : ""
      ].filter(Boolean).join(" ");
      return `<div class="${cls}"><small>[${i}]</small><b>${v}</b></div>`;
    }).join("");
    $("searchOutput").innerHTML = `<div>Step ${bsState.idx + 1} of ${bsState.steps.length}</div><b>${safe(step.msg)}</b>`;
  }

  function loadBinarySearch(autoPlay = false) {
    if (bsState.timer) { clearInterval(bsState.timer); bsState.timer = null; }
    const arr = parseCSV($("searchValues").value).map(Number);
    const target = Number($("searchTarget").value);
    if (!arr.length || arr.some(x => !Number.isFinite(x)) || arr.some((x, i) => i && x < arr[i - 1])) {
      $("searchOutput").textContent = "Invalid input: enter a non-empty ascending list of numbers.";
      $("searchArrayStrip").innerHTML = "";
      return;
    }
    if (!Number.isFinite(target)) {
      $("searchOutput").textContent = "Enter a valid numeric target.";
      return;
    }
    const res = buildBinarySearchSteps(arr, target);
    bsState = { steps: res.steps, idx: 0, timer: null };
    renderBinarySearchStep();
    if (autoPlay && res.steps.length > 1) {
      bsState.timer = setInterval(() => {
        if (bsState.idx < bsState.steps.length - 1) { bsState.idx++; renderBinarySearchStep(); }
        else { clearInterval(bsState.timer); bsState.timer = null; }
      }, 750);
    }
  }
  $("binarySearchBtn").addEventListener("click", () => loadBinarySearch(false));
  $("searchPlayBtn").addEventListener("click", () => {
    if (!bsState.steps.length) { loadBinarySearch(true); return; }
    if (bsState.timer) clearInterval(bsState.timer);
    if (bsState.idx >= bsState.steps.length - 1) bsState.idx = 0;
    bsState.timer = setInterval(() => {
      if (bsState.idx < bsState.steps.length - 1) { bsState.idx++; renderBinarySearchStep(); }
      else { clearInterval(bsState.timer); bsState.timer = null; }
    }, 750);
  });
  $("searchPauseBtn").addEventListener("click", () => { if (bsState.timer) { clearInterval(bsState.timer); bsState.timer = null; } });
  $("searchNextBtn").addEventListener("click", () => {
    if (!bsState.steps.length) { loadBinarySearch(false); return; }
    if (bsState.timer) { clearInterval(bsState.timer); bsState.timer = null; }
    if (bsState.idx < bsState.steps.length - 1) { bsState.idx++; renderBinarySearchStep(); }
  });
  $("searchResetBtn").addEventListener("click", () => {
    if (bsState.timer) { clearInterval(bsState.timer); bsState.timer = null; }
    bsState.idx = 0;
    renderBinarySearchStep();
  });
  loadBinarySearch(false);

  function buildBubbleSortSteps(inputArr) {
    const a = [...inputArr];
    const steps = [{ arr: [...a], cmp: [], swapped: false, sortedFrom: a.length, passes: 0, swaps: 0, msg: `Initial array: [${a.join(", ")}]` }];
    let swaps = 0, passes = 0;
    for (let i = 0; i < a.length - 1; i++) {
      let changed = false;
      for (let j = 0; j < a.length - i - 1; j++) {
        const shouldSwap = a[j] > a[j + 1];
        if (shouldSwap) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          swaps++;
          changed = true;
        }
        steps.push({
          arr: [...a], cmp: [j, j + 1], swapped: shouldSwap, sortedFrom: a.length - i, passes: i + 1, swaps,
          msg: shouldSwap
            ? `Pass ${i + 1}: swapped indices ${j} & ${j + 1} → [${a.join(", ")}]`
            : `Pass ${i + 1}: compared indices ${j} & ${j + 1} (in order) → [${a.join(", ")}]`
        });
      }
      passes++;
      if (!changed) break;
    }
    steps.push({ arr: [...a], cmp: [], swapped: false, sortedFrom: 0, passes, swaps, msg: `Sorted: [${a.join(", ")}] · ${passes} pass(es) · ${swaps} swap(s).` });
    return { sorted: a, passes, swaps, steps };
  }

  let sortState = { steps: [], idx: 0, timer: null };
  function renderBubbleSortStep() {
    const step = sortState.steps[sortState.idx];
    if (!step) return;
    const max = Math.max(1, ...step.arr.map(Math.abs));
    $("sortBars").innerHTML = step.arr.map((v, i) => {
      const isCmp = step.cmp.includes(i);
      const cls = isCmp ? (step.swapped ? "swapping" : "comparing") : (i >= step.sortedFrom ? "sorted" : "");
      const h = Math.max(12, Math.round((Math.abs(v) / max) * 108));
      return `<div class="sort-bar-wrap ${cls}"><span>${v}</span><i style="height:${h}px"></i></div>`;
    }).join("");
    $("sortOutput").innerHTML = `<div>Step ${sortState.idx + 1} of ${sortState.steps.length} · Swaps: ${step.swaps}</div><b>${safe(step.msg)}</b>`;
  }

  function loadBubbleSort(autoPlay = false) {
    if (sortState.timer) { clearInterval(sortState.timer); sortState.timer = null; }
    const arr = parseCSV($("sortValues").value).map(Number);
    if (!arr.length || arr.some(x => !Number.isFinite(x))) {
      $("sortOutput").textContent = "Enter valid comma-separated numbers.";
      $("sortBars").innerHTML = "";
      return;
    }
    const res = buildBubbleSortSteps(arr);
    sortState = { steps: res.steps, idx: 0, timer: null };
    renderBubbleSortStep();
    if (autoPlay && res.steps.length > 1) {
      sortState.timer = setInterval(() => {
        if (sortState.idx < sortState.steps.length - 1) { sortState.idx++; renderBubbleSortStep(); }
        else { clearInterval(sortState.timer); sortState.timer = null; }
      }, 480);
    }
  }
  $("bubbleSortBtn").addEventListener("click", () => loadBubbleSort(false));
  $("sortPlayBtn").addEventListener("click", () => {
    if (!sortState.steps.length) { loadBubbleSort(true); return; }
    if (sortState.timer) clearInterval(sortState.timer);
    if (sortState.idx >= sortState.steps.length - 1) sortState.idx = 0;
    sortState.timer = setInterval(() => {
      if (sortState.idx < sortState.steps.length - 1) { sortState.idx++; renderBubbleSortStep(); }
      else { clearInterval(sortState.timer); sortState.timer = null; }
    }, 480);
  });
  $("sortPauseBtn").addEventListener("click", () => { if (sortState.timer) { clearInterval(sortState.timer); sortState.timer = null; } });
  $("sortNextBtn").addEventListener("click", () => {
    if (!sortState.steps.length) { loadBubbleSort(false); return; }
    if (sortState.timer) { clearInterval(sortState.timer); sortState.timer = null; }
    if (sortState.idx < sortState.steps.length - 1) { sortState.idx++; renderBubbleSortStep(); }
  });
  $("sortResetBtn").addEventListener("click", () => {
    if (sortState.timer) { clearInterval(sortState.timer); sortState.timer = null; }
    sortState.idx = 0;
    renderBubbleSortStep();
  });
  loadBubbleSort(false);

  /* ------------------------------------------------------------------------
     12. Real-World Applications (3 Interactive Visual Models)
     ------------------------------------------------------------------------ */
  let activeApp = "admission";
  const admissionStudents = ["Ali", "Sara", "Hamza", "Noor", "Zain"];
  const admissionState = {
    marks: new Set(["Ali", "Sara", "Noor", "Zain"]),
    test: new Set(["Ali", "Noor"])
  };

  const recUsers = {
    Maya: new Set(["AI", "Python", "Graphs"]),
    Omar: new Set(["Web", "Python", "Design"]),
    Zara: new Set(["AI", "Robotics", "Graphs"])
  };
  const recItems = [
    { name: "ML Foundations", tags: ["AI", "Python"] },
    { name: "Graph Neural Nets", tags: ["AI", "Graphs"] },
    { name: "Autonomous Bots", tags: ["Robotics", "AI"] },
    { name: "Full-Stack Studio", tags: ["Web", "Design"] }
  ];
  let activeRecUser = "Maya";

  const netNodes = ["R1", "R2", "R3", "R4", "R5", "R6"];
  const netEdgesBase = [["R1", "R2"], ["R1", "R3"], ["R2", "R4"], ["R3", "R4"], ["R3", "R5"], ["R4", "R6"], ["R5", "R6"]];
  const netDisabledEdges = new Set();
  let netStart = "R1", netEnd = "R6";

  function renderRealWorldApp() {
    const ws = $("appWorkspace");
    if (activeApp === "admission") {
      const eligible = admissionStudents.filter(s => admissionState.marks.has(s) && admissionState.test.has(s));
      ws.innerHTML = `
        <div class="app-explainer">
          <div class="eyebrow">CASE STUDY 01 · SETS + PREDICATES</div>
          <h3>University Admission Eligibility</h3>
          <p>Filter applicants into qualifying pools using set intersection and logical conjunction before ranking candidates.</p>
          <div class="concept-chips"><span>Sets A, B, C</span><span>Intersection A ∩ B ∩ C</span><span>Predicate M(x) ∧ T(x)</span></div>
          <div class="app-fact-list">
            <div class="app-fact"><b>REAL-WORLD PROBLEM</b><p>Select applicants who meet both minimum grade thresholds and entry-test requirements.</p></div>
            <div class="app-fact"><b>DISCRETE MATH CONCEPT</b><p>Set Intersection A ∩ B ∩ C and Predicate Logic ∀x ∈ A: Eligible(x) ↔ M(x) ∧ T(x).</p></div>
            <div class="app-fact"><b>PRACTICAL SIGNIFICANCE</b><p>Rule-based set filtering guarantees transparent, auditable eligibility prior to AI scoring.</p></div>
          </div>
        </div>
        <div class="visual-model">
          <div class="model-header"><span>INTERACTIVE ELIGIBILITY FILTER</span><span class="model-live">● LIVE SETS</span></div>
          <div class="set-row">
            <div class="set-card"><span>SET A · APPLICANTS</span><b>All Students</b><strong>${formatSet(admissionStudents)}</strong></div>
            <div class="set-card"><span>SET B · MARKS ≥ 70%</span><b>Academic Gate</b><strong>${formatSet([...admissionState.marks])}</strong></div>
            <div class="set-card"><span>SET C · TEST PASSED</span><b>Test Gate</b><strong>${formatSet([...admissionState.test])}</strong></div>
          </div>
          <div class="set-operation"><span class="operation-line"></span><div class="operation-symbol">A ∩ B ∩ C</div><span class="operation-line"></span></div>
          <div class="eligible-result">
            <div><span>ELIGIBLE SET</span><strong>${formatSet(eligible)}</strong><small>Only candidates belonging to every gate set qualify.</small></div>
            <div class="result-count"><b>${String(eligible.length).padStart(2, "0")}</b><small>eligible</small></div>
          </div>
          <div class="app-interactive-bar">
            <div><b style="font-size:12px">Toggle Entry Test Passed (Set C):</b></div>
            <div class="student-toggles">
              ${admissionStudents.map(s => `<label><input type="checkbox" data-adm-test="${s}" ${admissionState.test.has(s) ? "checked" : ""}> ${s}</label>`).join("")}
            </div>
          </div>
        </div>
      `;
      ws.querySelectorAll("[data-adm-test]").forEach(cb => {
        cb.addEventListener("change", () => {
          if (cb.checked) admissionState.test.add(cb.dataset.admTest);
          else admissionState.test.delete(cb.dataset.admTest);
          renderRealWorldApp();
        });
      });
    } else if (activeApp === "recommendation") {
      const uTags = recUsers[activeRecUser];
      const ranked = recItems.map(item => {
        const overlap = item.tags.filter(t => uTags.has(t));
        const unionCount = unique([...uTags, ...item.tags]).length;
        const jaccard = unionCount ? overlap.length / unionCount : 0;
        return { ...item, overlap, jaccard };
      }).sort((a, b) => b.jaccard - a.jaccard);

      const tagsAll = ["AI", "Python", "Graphs", "Robotics", "Web", "Design"];
      const svgLinks = [];
      tagsAll.forEach((tg, ti) => {
        const ty = 26 + ti * 34;
        if (uTags.has(tg)) svgLinks.push(`<line x1="95" y1="115" x2="215" y2="${ty}" stroke="#38bdf8" stroke-width="2.2"/>`);
        recItems.forEach((it, ii) => {
          if (it.tags.includes(tg)) {
            const iy = 38 + ii * 48;
            const lit = uTags.has(tg);
            svgLinks.push(`<line x1="285" y1="${ty}" x2="405" y2="${iy}" stroke="${lit ? "#34d399" : "rgba(125,168,255,0.22)"}" stroke-width="${lit ? 2.2 : 1.2}"/>`);
          }
        });
      });

      ws.innerHTML = `
        <div class="app-explainer">
          <div class="eyebrow">CASE STUDY 02 · RELATIONS + BIPARTITE GRAPHS</div>
          <h3>AI Recommendation Graph</h3>
          <p>Users, topic tags, and courses form a bipartite relation graph. Set intersections and Jaccard similarity rank relevant matches.</p>
          <div class="concept-chips"><span>Relation R ⊆ U × T</span><span>Intersection U ∩ I</span><span>Jaccard |U∩I|/|U∪I|</span></div>
          <div class="app-fact-list">
            <div class="app-fact"><b>REAL-WORLD PROBLEM</b><p>Rank relevant courses for a learner from sparse preference signals.</p></div>
            <div class="app-fact"><b>DISCRETE MATH CONCEPT</b><p>Bipartite graph relations and Jaccard set similarity |U ∩ I| / |U ∪ I|.</p></div>
            <div class="app-fact"><b>PRACTICAL SIGNIFICANCE</b><p>Provides explainable candidate retrieval ("matched because of AI &amp; Graphs") in recommender pipelines.</p></div>
          </div>
        </div>
        <div class="visual-model">
          <div class="model-header"><span>BIPARTITE USER–TAG–ITEM GRAPH</span><span class="model-live">● INTERACTIVE</span></div>
          <div class="app-svg-stage">
            <svg viewBox="0 0 540 225" role="img" aria-label="Bipartite recommendation graph">
              ${svgLinks.join("")}
              <rect x="20" y="96" width="75" height="38" rx="9" fill="#0e7490" stroke="#67e8f9" stroke-width="2"/>
              <text x="57" y="119" text-anchor="middle" fill="#fff" font-family="Space Grotesk" font-size="12" font-weight="700">${safe(activeRecUser)}</text>
              ${tagsAll.map((tg, i) => {
                const y = 14 + i * 34;
                const on = uTags.has(tg);
                return `<rect x="215" y="${y}" width="70" height="24" rx="12" fill="${on ? "#164e63" : "#0c1527"}" stroke="${on ? "#38bdf8" : "#334155"}"/><text x="250" y="${y + 16}" text-anchor="middle" fill="#eef4ff" font-family="JetBrains Mono" font-size="10">${tg}</text>`;
              }).join("")}
              ${recItems.map((it, i) => {
                const y = 24 + i * 48;
                const score = ranked.find(r => r.name === it.name).jaccard;
                return `<rect x="405" y="${y}" width="122" height="30" rx="8" fill="#111c33" stroke="${score > 0 ? "#34d399" : "#334155"}"/><text x="466" y="${y + 19}" text-anchor="middle" fill="#eef4ff" font-family="DM Sans" font-size="10.5" font-weight="700">${safe(it.name)}</text>`;
              }).join("")}
            </svg>
          </div>
          <div class="eligible-result">
            <div><span>TOP RECOMMENDATION</span><strong>${safe(ranked[0].name)} (J = ${ranked[0].jaccard.toFixed(2)})</strong><small>Shared tags: ${formatSet(ranked[0].overlap)}</small></div>
            <div class="result-count"><b>${ranked.filter(r => r.overlap.length > 0).length}</b><small>matches</small></div>
          </div>
          <div class="app-interactive-bar">
            <label style="font-size:12px">User: <select id="recUserSel" style="width:auto">${Object.keys(recUsers).map(u => `<option value="${u}" ${u === activeRecUser ? "selected" : ""}>${u}</option>`).join("")}</select></label>
            <div class="student-toggles">
              ${tagsAll.map(tg => `<label><input type="checkbox" data-rec-tag="${tg}" ${uTags.has(tg) ? "checked" : ""}> ${tg}</label>`).join("")}
            </div>
          </div>
        </div>
      `;
      $("recUserSel").addEventListener("change", e => { activeRecUser = e.target.value; renderRealWorldApp(); });
      ws.querySelectorAll("[data-rec-tag]").forEach(cb => {
        cb.addEventListener("change", () => {
          if (cb.checked) recUsers[activeRecUser].add(cb.dataset.recTag);
          else recUsers[activeRecUser].delete(cb.dataset.recTag);
          renderRealWorldApp();
        });
      });
    } else {
      const adj = new Map(netNodes.map(n => [n, []]));
      netEdgesBase.forEach(([u, v]) => {
        const key = `${u}-${v}`;
        if (!netDisabledEdges.has(key)) { adj.get(u).push(v); adj.get(v).push(u); }
      });
      const res = runShortestPathTrace(adj, netStart, netEnd);
      const pathEdges = new Set();
      for (let i = 0; i < res.path.length - 1; i++) {
        pathEdges.add(`${res.path[i]}-${res.path[i + 1]}`);
        pathEdges.add(`${res.path[i + 1]}-${res.path[i]}`);
      }
      const coords = { R1: [65, 110], R2: [185, 45], R3: [185, 175], R4: [335, 65], R5: [335, 175], R6: [465, 110] };

      ws.innerHTML = `
        <div class="app-explainer">
          <div class="eyebrow">CASE STUDY 03 · GRAPH CONNECTIVITY + BFS</div>
          <h3>Computer Network Routing</h3>
          <p>Model routers as vertices and physical links as edges. Click any link in the diagram to simulate a fiber cut and watch BFS reroute.</p>
          <div class="concept-chips"><span>Graph G = (V, E)</span><span>Reachability</span><span>BFS Shortest Hops</span></div>
          <div class="app-fact-list">
            <div class="app-fact"><b>REAL-WORLD PROBLEM</b><p>Compute minimum-hop paths and detect network partitions when links fail.</p></div>
            <div class="app-fact"><b>DISCRETE MATH CONCEPT</b><p>Undirected graph connectivity and level-order Breadth-First Search.</p></div>
            <div class="app-fact"><b>PRACTICAL SIGNIFICANCE</b><p>Dynamic routing protocols recompute shortest surviving paths in milliseconds after link failures.</p></div>
          </div>
        </div>
        <div class="visual-model">
          <div class="model-header"><span>CLICK ANY LINK TO TOGGLE FAILURE</span><span class="model-live">● LIVE BFS</span></div>
          <div class="app-svg-stage">
            <svg viewBox="0 0 530 220" role="img" aria-label="Interactive computer network topology">
              ${netEdgesBase.map(([u, v]) => {
                const key = `${u}-${v}`, down = netDisabledEdges.has(key), onPath = pathEdges.has(key);
                const [x1, y1] = coords[u], [x2, y2] = coords[v];
                return `<line class="net-link-hit" data-edge="${key}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${down ? "#fb7185" : onPath ? "#34d399" : "#60a5fa"}" stroke-width="${onPath ? 4.5 : 3}" stroke-dasharray="${down ? "6 5" : "none"}" style="cursor:pointer"/>`;
              }).join("")}
              ${netNodes.map(n => {
                const [x, y] = coords[n], onPath = res.path.includes(n);
                return `<circle cx="${x}" cy="${y}" r="20" fill="${onPath ? "#065f46" : "#111c33"}" stroke="${onPath ? "#34d399" : "#38bdf8"}" stroke-width="2.5"/><text x="${x}" y="${y + 4}" text-anchor="middle" fill="#fff" font-family="JetBrains Mono" font-size="11" font-weight="700">${n}</text>`;
              }).join("")}
            </svg>
          </div>
          <div class="eligible-result" style="${res.path.length ? "" : "background:rgba(251,113,133,0.12);border-color:rgba(251,113,133,0.4)"}">
            <div><span>${res.path.length ? "SHORTEST SURVIVING PATH" : "NETWORK PARTITIONED"}</span><strong>${res.path.length ? res.path.join(" → ") : "No Route Available"}</strong><small>${netDisabledEdges.size} link(s) disabled. Click edges above to toggle.</small></div>
            <div class="result-count"><b>${res.path.length ? res.path.length - 1 : "∞"}</b><small>hops</small></div>
          </div>
          <div class="app-interactive-bar">
            <label style="font-size:12px">Source <select id="netSrc" style="width:auto">${netNodes.map(n => `<option ${n === netStart ? "selected" : ""}>${n}</option>`).join("")}</select></label>
            <label style="font-size:12px">Target <select id="netDst" style="width:auto">${netNodes.map(n => `<option ${n === netEnd ? "selected" : ""}>${n}</option>`).join("")}</select></label>
            <button class="btn-mini" id="netResetBtn" type="button">Restore All Links</button>
          </div>
        </div>
      `;
      ws.querySelectorAll(".net-link-hit").forEach(line => {
        line.addEventListener("click", () => {
          const k = line.dataset.edge;
          if (netDisabledEdges.has(k)) netDisabledEdges.delete(k);
          else netDisabledEdges.add(k);
          renderRealWorldApp();
        });
      });
      $("netSrc").addEventListener("change", e => { netStart = e.target.value; renderRealWorldApp(); });
      $("netDst").addEventListener("change", e => { netEnd = e.target.value; renderRealWorldApp(); });
      $("netResetBtn").addEventListener("click", () => { netDisabledEdges.clear(); renderRealWorldApp(); });
    }
  }

  $("applicationTabs").addEventListener("click", e => {
    const b = e.target.closest("[data-app]");
    if (!b) return;
    document.querySelectorAll(".app-tab").forEach(x => {
      const on = x === b;
      x.classList.toggle("active", on);
      x.setAttribute("aria-selected", String(on));
    });
    activeApp = b.dataset.app;
    renderRealWorldApp();
  });
  renderRealWorldApp();

  /* ------------------------------------------------------------------------
     13. Capstone University Timetable Generator (True Conflict Graph Coloring)
     ------------------------------------------------------------------------ */
  const sampleCoursesText = `Discrete Structures | Dr. Ahmed | BS-AI-1
Programming Fundamentals | Ms. Sana | BS-AI-1
Introduction to AI | Dr. Bilal | BS-AI-1
Calculus | Ms. Hira | BS-CS-1
Communication Skills | Mr. Usman | BS-CS-1
Computer Fundamentals | Dr. Ahmed | BS-CS-1`;

  function buildConflictGraph(courses) {
    const n = courses.length;
    const adj = Array.from({ length: n }, () => []);
    const edges = [];
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const sameTeacher = courses[i].teacher.toLowerCase() === courses[j].teacher.toLowerCase();
        const sameGroup = courses[i].group && courses[j].group && courses[i].group.toLowerCase() === courses[j].group.toLowerCase();
        if (sameTeacher || sameGroup) {
          adj[i].push(j);
          adj[j].push(i);
          const reasons = [];
          if (sameTeacher) reasons.push(courses[i].teacher);
          if (sameGroup) reasons.push(courses[i].group);
          edges.push({ u: i, v: j, reason: reasons.join(" & ") });
        }
      }
    }
    return { adj, edges };
  }

  function solveTimetableGraphColoring(courses, rooms, days, slots) {
    const totalColors = days.length * slots.length;
    const { adj, edges } = buildConflictGraph(courses);
    const n = courses.length;
    const maxColors = totalColors;
    const roomCount = rooms.length;

    // Order vertices by descending degree (Welsh-Powell heuristic)
    const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => adj[b].length - adj[a].length);
    const colorOf = new Array(n).fill(-1);
    const colorUsage = new Array(maxColors).fill(0);
    const coloringSteps = [];

    function canColor(v, c) {
      if (colorUsage[c] >= roomCount) return false;
      return adj[v].every(nbr => colorOf[nbr] !== c);
    }

    // Try Welsh-Powell first
    let greedyOk = true;
    for (const v of order) {
      let chosen = -1;
      for (let c = 0; c < maxColors; c++) {
        if (canColor(v, c)) { chosen = c; break; }
      }
      if (chosen === -1) { greedyOk = false; break; }
      colorOf[v] = chosen;
      colorUsage[chosen]++;
      coloringSteps.push({ vertex: v, color: chosen });
    }

    // Exact backtracking fallback if greedy gets stuck
    if (!greedyOk) {
      colorOf.fill(-1);
      colorUsage.fill(0);
      coloringSteps.length = 0;
      const backtrack = idx => {
        if (idx === n) return true;
        const v = order[idx];
        for (let c = 0; c < maxColors; c++) {
          if (canColor(v, c)) {
            colorOf[v] = c;
            colorUsage[c]++;
            if (backtrack(idx + 1)) return true;
            colorOf[v] = -1;
            colorUsage[c]--;
          }
        }
        return false;
      };
      if (!backtrack(0)) {
        // Identify bottleneck
        const teacherCounts = new Map();
        courses.forEach(c => teacherCounts.set(c.teacher, (teacherCounts.get(c.teacher) || 0) + 1));
        const busiest = [...teacherCounts.entries()].sort((a, b) => b[1] - a[1])[0];
        let reason = `Cannot color the ${n}-vertex conflict graph using ${maxColors} time slot(s) and ${roomCount} room(s) per slot.`;
        if (busiest && busiest[1] > maxColors) {
          reason = `Conflict clique bottleneck: ${busiest[0]} teaches ${busiest[1]} courses (forming a K_${busiest[1]} clique in the conflict graph), which requires at least ${busiest[1]} distinct time slots, but only ${maxColors} slot(s) exist.`;
        } else if (n > maxColors * roomCount) {
          reason = `Capacity bottleneck: ${n} courses exceed total capacity (${maxColors} slots × ${roomCount} rooms = ${maxColors * roomCount}).`;
        }
        return { ok: false, reason, adj, edges };
      }
      order.forEach(v => coloringSteps.push({ vertex: v, color: colorOf[v] }));
    }

    // Assign rooms deterministically within each time-slot color
    const slotRoomNext = new Array(maxColors).fill(0);
    const schedule = courses.map((course, idx) => {
      const c = colorOf[idx];
      const dayIdx = Math.floor(c / slots.length);
      const slotIdx = c % slots.length;
      const room = rooms[slotRoomNext[c]++];
      return {
        vertex: idx,
        color: c,
        day: days[dayIdx],
        slot: slots[slotIdx],
        room,
        ...course
      };
    });

    const validation = validateTimetable(schedule);
    if (!validation.valid) {
      return { ok: false, reason: validation.error, adj, edges };
    }
    return { ok: true, schedule, adj, edges, colorOf, coloringSteps, colorsUsed: new Set(colorOf).size, validation };
  }

  function validateTimetable(schedule) {
    const teacherSlot = new Set();
    const roomSlot = new Set();
    const groupSlot = new Set();
    for (const item of schedule) {
      const timeKey = `${item.day}|${item.slot}`;
      const tk = `${item.teacher.toLowerCase()}|${timeKey}`;
      const rk = `${item.room.toLowerCase()}|${timeKey}`;
      if (teacherSlot.has(tk)) return { valid: false, error: `Teacher clash detected for ${item.teacher} at ${item.day} ${item.slot}.` };
      if (roomSlot.has(rk)) return { valid: false, error: `Room clash detected for ${item.room} at ${item.day} ${item.slot}.` };
      teacherSlot.add(tk);
      roomSlot.add(rk);
      if (item.group) {
        const gk = `${item.group.toLowerCase()}|${timeKey}`;
        if (groupSlot.has(gk)) return { valid: false, error: `Cohort clash detected for ${item.group} at ${item.day} ${item.slot}.` };
        groupSlot.add(gk);
      }
    }
    return { valid: true, clashes: 0 };
  }

  let ttAnim = { solution: null, courses: [], phase: 0, timer: null };

  function renderTimetableGraphFrame() {
    const { solution, courses, phase } = ttAnim;
    if (!solution) return;
    const n = courses.length;
    const cx = 300, cy = 125, rx = 220, ry = 86;
    const pos = courses.map((_, i) => {
      const ang = (2 * Math.PI * i) / Math.max(n, 1) - Math.PI / 2;
      return [cx + rx * Math.cos(ang), cy + ry * Math.sin(ang)];
    });

    // Phase 0: vertices; Phase 1: edges; Phase 2..(2+n-1): color each vertex sequentially
    const showEdges = phase >= 1;
    const coloredCount = Math.max(0, phase - 1);
    const activeVertex = coloredCount > 0 && coloredCount <= solution.coloringSteps.length
      ? solution.coloringSteps[coloredCount - 1].vertex
      : -1;
    const coloredMap = new Map();
    for (let k = 0; k < Math.min(coloredCount, solution.coloringSteps.length); k++) {
      const st = solution.coloringSteps[k];
      coloredMap.set(st.vertex, st.color);
    }

    const edgesSvg = showEdges ? solution.edges.map(e => {
      const [x1, y1] = pos[e.u], [x2, y2] = pos[e.v];
      const highlight = e.u === activeVertex || e.v === activeVertex;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${highlight ? "#fbbf24" : "#fb7185"}" stroke-opacity="${highlight ? 0.95 : 0.45}" stroke-width="${highlight ? 3 : 2}"/>`;
    }).join("") : "";

    const nodesSvg = courses.map((c, i) => {
      const [x, y] = pos[i];
      const hasCol = coloredMap.has(i);
      const pal = hasCol ? COLOR_PALETTE[coloredMap.get(i) % COLOR_PALETTE.length] : null;
      const fill = pal ? pal.hex : "#14223a";
      const txt = pal ? pal.text : "#eef4ff";
      const label = c.name.length > 10 ? c.name.slice(0, 9) + "…" : c.name;
      return `<g>
        <circle cx="${x}" cy="${y}" r="22" fill="${fill}" stroke="${i === activeVertex ? "#ffffff" : "#67e8f9"}" stroke-width="${i === activeVertex ? 3.5 : 2}"/>
        <text x="${x}" y="${y + 4}" text-anchor="middle" fill="${txt}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">C${i + 1}</text>
        <text x="${x}" y="${y + 34}" text-anchor="middle" fill="#cbd5e1" font-family="DM Sans, sans-serif" font-size="9.5">${safe(label)}</text>
      </g>`;
    }).join("");

    $("timetableGraphSvg").innerHTML = edgesSvg + nodesSvg;
    if (phase === 0) $("ttGraphCaption").textContent = `Step 1: Placed ${n} course vertices V = {C1..C${n}}.`;
    else if (phase === 1) $("ttGraphCaption").textContent = `Step 2: Added ${solution.edges.length} conflict edge(s) linking shared teachers or cohorts.`;
    else if (activeVertex >= 0) {
      const cIdx = coloredMap.get(activeVertex);
      const item = solution.schedule[activeVertex];
      $("ttGraphCaption").textContent = `Coloring C${activeVertex + 1} (${courses[activeVertex].name}) → Slot Color ${cIdx + 1} (${item.day} ${item.slot}).`;
    } else {
      $("ttGraphCaption").textContent = `Conflict graph completely colored with ${solution.colorsUsed} time-slot color(s) and 0 conflicts.`;
    }
  }

  function playTimetableGraphAnimation() {
    if (ttAnim.timer) { clearInterval(ttAnim.timer); ttAnim.timer = null; }
    if (!ttAnim.solution) return;
    ttAnim.phase = 0;
    renderTimetableGraphFrame();
    const maxPhase = 1 + ttAnim.solution.coloringSteps.length;
    ttAnim.timer = setInterval(() => {
      if (ttAnim.phase < maxPhase) {
        ttAnim.phase++;
        renderTimetableGraphFrame();
      } else {
        clearInterval(ttAnim.timer);
        ttAnim.timer = null;
      }
    }, 520);
  }

  function generateSchedule() {
    const err = $("timetableError");
    err.classList.add("hidden");
    err.textContent = "";

    const courses = $("courseInput").value.split(/\n/).map(x => x.trim()).filter(Boolean).map(line => {
      const parts = line.split("|").map(x => x.trim());
      return { name: parts[0] || "", teacher: parts[1] || "", group: parts[2] || "" };
    });
    const rooms = unique(parseCSV($("roomInput").value));
    const days = unique(parseCSV($("dayInput").value));
    const slots = unique(parseCSV($("slotInput").value));

    if (!courses.length || !rooms.length || !days.length || !slots.length) {
      err.textContent = "Please enter at least one course, room, day, and time slot.";
      err.classList.remove("hidden");
      return;
    }
    if (courses.some(c => !c.name || !c.teacher)) {
      err.textContent = "Each course line must include both Course Name and Teacher separated by |.";
      err.classList.remove("hidden");
      return;
    }

    const sol = solveTimetableGraphColoring(courses, rooms, days, slots);
    if (!sol.ok) {
      err.textContent = sol.reason;
      err.classList.remove("hidden");
      $("timetableResult").classList.add("hidden");
      $("emptyState").classList.remove("hidden");
      $("outputLabel").textContent = "SCHEDULING BLOCKED";
      return;
    }

    $("scheduledCount").textContent = sol.schedule.length;
    $("conflictEdgeCount").textContent = sol.edges.length;
    $("slotsUsedCount").textContent = `${sol.colorsUsed} / ${days.length * slots.length}`;
    $("validationBadge").textContent = "0 CLASHES";

    $("scheduleBody").innerHTML = sol.schedule.map(row => {
      const pal = COLOR_PALETTE[row.color % COLOR_PALETTE.length];
      return `<tr>
        <td><span class="slot-color-pill"><i style="background:${pal.hex}"></i>Color ${row.color + 1}</span></td>
        <td>${safe(row.day)}<br><span class="muted-sub">${safe(row.slot)}</span></td>
        <td>C${row.vertex + 1}: ${safe(row.name)}</td>
        <td>${safe(row.teacher)}${row.group ? `<br><span class="muted-sub">${safe(row.group)}</span>` : ""}</td>
        <td>${safe(row.room)}</td>
      </tr>`;
    }).join("");

    $("scheduleNote").textContent = `Graph-coloring verified: ${sol.schedule.length} courses scheduled across ${sol.colorsUsed} time-slot color(s) with ${sol.edges.length} conflict edge(s) respected and 0 overlaps.`;
    $("emptyState").classList.add("hidden");
    $("timetableResult").classList.remove("hidden");
    $("outputLabel").textContent = "GRAPH COLORED & VERIFIED";
    window.generatedSchedule = sol.schedule;

    ttAnim = { solution: sol, courses, phase: 0, timer: ttAnim.timer };
    playTimetableGraphAnimation();
  }

  $("generateBtn").addEventListener("click", generateSchedule);
  $("ttReplayBtn").addEventListener("click", playTimetableGraphAnimation);
  $("ttStepBtn").addEventListener("click", () => {
    if (!ttAnim.solution) return;
    if (ttAnim.timer) { clearInterval(ttAnim.timer); ttAnim.timer = null; }
    const maxPhase = 1 + ttAnim.solution.coloringSteps.length;
    ttAnim.phase = ttAnim.phase < maxPhase ? ttAnim.phase + 1 : 0;
    renderTimetableGraphFrame();
  });
  $("resetBtn").addEventListener("click", () => {
    if (ttAnim.timer) { clearInterval(ttAnim.timer); ttAnim.timer = null; }
    $("courseInput").value = sampleCoursesText;
    $("roomInput").value = "Lab 1, Room 101, Room 102";
    $("dayInput").value = "Monday, Tuesday, Wednesday";
    $("slotInput").value = "09:00–10:00, 10:00–11:00, 11:00–12:00";
    $("timetableError").classList.add("hidden");
    $("timetableResult").classList.add("hidden");
    $("emptyState").classList.remove("hidden");
    $("outputLabel").textContent = "AWAITING INPUT";
  });
  $("downloadBtn").addEventListener("click", () => {
    const rows = window.generatedSchedule || [];
    const csv = [["Slot Color", "Day", "Time", "Course", "Teacher", "Cohort", "Room"], ...rows.map(x => [`Color ${x.color + 1}`, x.day, x.slot, x.name, x.teacher, x.group || "", x.room])]
      .map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "discretelab-timetable.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  });

  /* ------------------------------------------------------------------------
     14. Practice Quiz (8 GE 105 Questions)
     ------------------------------------------------------------------------ */
  const quiz = [
    { q: "How many rows are in a truth table with three propositions?", o: ["6", "8", "9", "12"], a: "8", why: "Each proposition has 2 truth values, so n = 3 yields 2³ = 8 assignments." },
    { q: "When is the implication A → B false?", o: ["A is False, B is True", "A is True, B is False", "Both are False", "Never"], a: "A is True, B is False", why: "A conditional statement fails only when a true premise leads to a false conclusion." },
    { q: "On S = {1, 2}, which property does R = {(1,1), (2,2), (1,2), (2,1)} satisfy?", o: ["Antisymmetric only", "Reflexive & Symmetric", "Irreflexive", "Not transitive"], a: "Reflexive & Symmetric", why: "All diagonals (1,1),(2,2) exist, reverse pairs exist, and transitivity holds; however (1,2) and (2,1) violate antisymmetry." },
    { q: "A finite tree has 7 vertices. How many edges does it contain?", o: ["6", "7", "8", "14"], a: "6", why: "Every finite tree with n vertices has exactly n − 1 = 6 edges." },
    { q: "Which traversal explores all neighbors at distance d before distance d + 1?", o: ["Recursive DFS", "Breadth-First Search (BFS)", "Postorder", "Bubble Sort"], a: "Breadth-First Search (BFS)", why: "BFS uses a FIFO queue and discovers vertices level by level, finding shortest unweighted paths." },
    { q: "Which BST traversal always outputs keys in ascending sorted order?", o: ["Preorder", "Inorder", "Postorder", "Level-order"], a: "Inorder", why: "Inorder visits Left subtree (< root), Root, then Right subtree (> root)." },
    { q: "When selecting a 3-person committee from 8 students (order ignored), how many combinations exist?", o: ["336", "56", "24", "512"], a: "56", why: "C(8, 3) = (8 × 7 × 6) / (3 × 2 × 1) = 56." },
    { q: "What is true about greedy graph coloring?", o: ["Always finds χ(G)", "Always uses ≤ Δ(G)+1 colors, may exceed χ(G)", "Needs 2ⁿ colors", "Only works on trees"], a: "Always uses ≤ Δ(G)+1 colors, may exceed χ(G)", why: "Greedy coloring produces a valid coloring bounded by Δ(G)+1, but its color count depends on vertex ordering." }
  ];
  let qi = 0, qScore = 0, qAnswered = false;
  function showQuestion() {
    const q = quiz[qi];
    $("quizProgress").textContent = `QUESTION ${qi + 1} OF ${quiz.length}`;
    $("quizQuestion").textContent = q.q;
    $("quizOptions").innerHTML = q.o.map(v => `<button type="button" data-answer="${safe(v)}">${safe(v)}</button>`).join("");
    $("quizFeedback").textContent = "";
    $("quizFeedback").className = "quiz-feedback";
    $("nextQuestionBtn").disabled = true;
    $("nextQuestionBtn").textContent = qi === quiz.length - 1 ? "Finish quiz" : "Next question →";
    qAnswered = false;
  }
  $("quizOptions").addEventListener("click", e => {
    const b = e.target.closest("[data-answer]");
    if (!b || qAnswered) return;
    qAnswered = true;
    const q = quiz[qi], correct = b.dataset.answer === q.a;
    if (correct) qScore++;
    $("quizScore").textContent = `Score: ${qScore} / ${quiz.length}`;
    $("quizFeedback").textContent = `${correct ? "Correct. " : "Not quite. "}${q.why}`;
    $("quizFeedback").className = `quiz-feedback ${correct ? "correct" : "incorrect"}`;
    [...$("quizOptions").children].forEach(x => {
      x.disabled = true;
      if (x.dataset.answer === q.a) x.classList.add("answer-correct");
      else if (x === b && !correct) x.classList.add("answer-wrong");
    });
    $("nextQuestionBtn").disabled = false;
  });
  $("nextQuestionBtn").addEventListener("click", () => {
    if (!qAnswered) return;
    if (qi === quiz.length - 1) {
      $("quizQuestion").textContent = `Quiz complete — you scored ${qScore} out of ${quiz.length}.`;
      $("quizOptions").innerHTML = "";
      $("quizFeedback").textContent = "Revisit any topic or laboratory to review the formal definitions.";
      $("quizFeedback").className = "quiz-feedback";
      $("nextQuestionBtn").textContent = "Try again";
      $("nextQuestionBtn").disabled = false;
      $("nextQuestionBtn").onclick = () => {
        qi = 0; qScore = 0;
        $("quizScore").textContent = `Score: 0 / ${quiz.length}`;
        showQuestion();
        $("nextQuestionBtn").onclick = null;
      };
    } else {
      qi++;
      showQuestion();
    }
  });
  showQuestion();

  /* ------------------------------------------------------------------------
     15. Live In-Browser Mathematical Verification Suite (12 Unit Tests)
     ------------------------------------------------------------------------ */
  function runLiveVerificationSuite() {
    const tests = [
      {
        name: "Implication T → F",
        run: () => evaluateTruth("IMPLIES", true, false) === false && evaluateTruth("IMPLIES", false, false) === true,
        detail: "T → F = False; F → F = True"
      },
      {
        name: "Set Operations & Complement",
        run: () => {
          const r = computeSetOperation(["1", "2", "3"], ["2", "3", "4"], ["1", "2", "3", "4", "5"], "complementA");
          return r.inter.join(",") === "2,3" && r.result.join(",") === "4,5";
        },
        detail: "A∩B={2,3}, U−A={4,5}"
      },
      {
        name: "Relation Domain Validation",
        run: () => {
          try { evaluateRelation(["1", "2"], [["1", "5"]]); return false; }
          catch (e) { return e.message.includes("Domain violation"); }
        },
        detail: "Rejects out-of-set element 5 ∉ {1,2}"
      },
      {
        name: "Relation Counterexample",
        run: () => {
          const r = evaluateRelation(["1", "2", "3"], [["1", "2"], ["2", "3"]]);
          return !r.reflexive.pass && !r.transitive.pass && r.transitive.counter.includes("(1, 3)");
        },
        detail: "Detects missing (1,3) for transitivity"
      },
      {
        name: "True Recursive DFS",
        run: () => {
          const adj = buildAdjacency("A,B,C,D,E,F", "A-B,A-C,B-D,C-D,C-E,D-F,E-F");
          return runDfsTrace(adj, "A").order.join("→") === "A→B→D→C→E→F";
        },
        detail: "Produces exact depth-first order A→B→D→C→E→F"
      },
      {
        name: "BFS Shortest Path",
        run: () => {
          const adj = buildAdjacency("A,B,C,D", "A-B,B-C,C-D,A-D");
          return runShortestPathTrace(adj, "A", "D").path.join("→") === "A→D";
        },
        detail: "Finds 1-edge shortest path A→D"
      },
      {
        name: "Binary Search Trace",
        run: () => buildBinarySearchSteps([2, 5, 8, 12, 16], 12).found === 3 && buildBinarySearchSteps([2, 5, 8], 99).found === -1,
        detail: "Target 12 at index 3; missing target = -1"
      },
      {
        name: "Bubble Sort Correctness",
        run: () => {
          const res = buildBubbleSortSteps([7, 3, 9, 2, 5, 1]);
          return res.sorted.join(",") === "1,2,3,5,7,9";
        },
        detail: "Sorts [7,3,9,2,5,1] → [1,2,3,5,7,9]"
      },
      {
        name: "BST Insert, Delete & Inorder",
        run: () => {
          let r = null;
          [8, 3, 10, 1, 6].forEach(v => { r = bstInsert(r, v).root; });
          r = bstDelete(r, 3).root;
          return bstTraversals(r).inorder.join(",") === "1,6,8,10";
        },
        detail: "Delete 3 (2 children) preserves sorted inorder"
      },
      {
        name: "BigInt C(6,2) & P(6,2)",
        run: () => (bigFact(6) / (bigFact(2) * bigFact(4))) === 15n && (bigFact(6) / bigFact(4)) === 30n,
        detail: "C(6,2)=15, P(6,2)=30"
      },
      {
        name: "Greedy Coloring Heuristic",
        run: () => {
          const p = COLOR_PRESETS.crown;
          const inOrd = greedyColoringTrace(p.vertices, p.edges, "input").colorsUsed;
          const wpOrd = greedyColoringTrace(p.vertices, p.edges, "welsh").colorsUsed;
          return inOrd === 3 && wpOrd === 2;
        },
        detail: "Bipartite trap: Input=3 colors, Welsh–Powell=2"
      },
      {
        name: "Timetable Clique Rejection",
        run: () => {
          const bad = solveTimetableGraphColoring(
            [{ name: "C1", teacher: "Dr. A", group: "" }, { name: "C2", teacher: "Dr. A", group: "" }],
            ["R1", "R2"], ["Mon"], ["09:00"]
          );
          const good = solveTimetableGraphColoring(
            [{ name: "C1", teacher: "Dr. A", group: "" }, { name: "C2", teacher: "Dr. A", group: "" }],
            ["R1"], ["Mon"], ["09:00", "10:00"]
          );
          return !bad.ok && good.ok && good.validation.clashes === 0;
        },
        detail: "Rejects impossible teacher clash; validates feasible schedule"
      }
    ];

    const results = tests.map(t => {
      let pass = false;
      try { pass = Boolean(t.run()); } catch { pass = false; }
      return { ...t, pass };
    });
    const passed = results.filter(r => r.pass).length;
    const bar = $("testSummaryBar");
    bar.classList.remove("hidden", "has-fail");
    if (passed < results.length) bar.classList.add("has-fail");
    bar.textContent = `${passed} / ${results.length} automated mathematical verification tests PASSED.`;

    $("liveTestResults").innerHTML = results.map(r => `
      <div class="unit-test-card ${r.pass ? "pass" : "fail"}">
        <span>${r.pass ? "PASS ✓" : "FAIL ✕"}</span>
        <b>${safe(r.name)}</b>
        <small>${safe(r.detail)}</small>
      </div>
    `).join("");
  }

  $("runTestsBtn").addEventListener("click", runLiveVerificationSuite);
  runLiveVerificationSuite();

  window.DiscreteLabCore = {
    evaluateTruth,
    computeSetOperation,
    evaluateRelation,
    buildAdjacency,
    runBfsTrace,
    runDfsTrace,
    runShortestPathTrace,
    bstInsert,
    bstSearch,
    bstDelete,
    bstTraversals,
    greedyColoringTrace,
    buildBinarySearchSteps,
    buildBubbleSortSteps,
    solveTimetableGraphColoring,
    validateTimetable
  };
})();
