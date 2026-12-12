import { useState } from 'react';

type DomainId = 'compilers' | 'regex' | 'ai' | 'protocols' | 'security';

interface DomainInfo {
  id: DomainId;
  label: string;
  activeFill: string;
  formalModel: string;
  badgeVariant: 'sage' | 'orange' | 'neutral';
  summary: string;
  examples: { name: string; detail: string }[];
  whyItMatters: string;
}

const DOMAINS: DomainInfo[] = [
  {
    id: 'compilers',
    label: 'Compilers & Parsers',
    activeFill: 'bg-[#ebf5f0]',
    formalModel: 'DFA (Lexer) + CFG / PDA (Parser)',
    badgeVariant: 'sage',
    summary:
      'Every compiler and interpreter splits source text into tokens using Finite Automata, then builds an Abstract Syntax Tree (AST) using Context-Free Grammars.',
    examples: [
      {
        name: 'TypeScript & Rust Front-Ends',
        detail: 'Tokenizers scan identifiers/keywords in O(n) via DFAs; recursive-descent parsers validate nested blocks and expressions.',
      },
      {
        name: 'Tree-sitter & Babel',
        detail: 'Incremental LR/GLR parsers power real-time syntax highlighting and refactoring inside modern IDEs.',
      },
    ],
    whyItMatters:
      'Guarantees unambiguous grammar rules and linear-time syntax checking before code ever runs.',
  },
  {
    id: 'regex',
    label: 'Regex & Search',
    activeFill: 'bg-[#fff5db]',
    formalModel: 'NFA / DFA (Regular Languages)',
    badgeVariant: 'sage',
    summary:
      'Regular expressions compile into Nondeterministic or Deterministic Finite Automata to search gigabytes of logs, validate inputs, and route URLs without backtracking blowups.',
    examples: [
      {
        name: 'RE2 & Ripgrep',
        detail: 'Automata-based regex engines guarantee linear O(n) matching, preventing catastrophic ReDoS (Regex Denial of Service).',
      },
      {
        name: 'Lexical Scanners & URL Routers',
        detail: 'Web frameworks compile route patterns into trie/DFA state tables for microsecond request dispatch.',
      },
    ],
    whyItMatters:
      'Finite memory means predictable speed—no stack overflow or exponential backtracking.',
  },
  {
    id: 'ai',
    label: 'AI, NLP & LLMs',
    activeFill: 'bg-[#ffefe5]',
    formalModel: 'CFG + Constrained Decoding (FSM/PDA)',
    badgeVariant: 'orange',
    summary:
      'While Large Language Models generate tokens probabilistically, production AI systems enforce formal grammars and state machines to guarantee valid JSON, SQL, or tool calls.',
    examples: [
      {
        name: 'Structured Outputs / Constrained Decoding',
        detail: 'Masks invalid next-token probabilities using a compiled CFG/FSM so an LLM can never emit malformed JSON.',
      },
      {
        name: 'Syntactic Parsing & AST Repair',
        detail: 'Classic phrase-structure grammars and dependency trees still underpin linguistic analysis and code-generation guardrails.',
      },
    ],
    whyItMatters:
      'Bridges statistical AI with deterministic software contracts.',
  },
  {
    id: 'protocols',
    label: 'Protocols & UI Flows',
    activeFill: 'bg-[#f0f6df]',
    formalModel: 'Finite State Machines (FSM / Statecharts)',
    badgeVariant: 'sage',
    summary:
      'Network handshakes, payment checkouts, and interactive UI components are modeled as explicit state machines so impossible transitions are prevented by design.',
    examples: [
      {
        name: 'TCP/IP & TLS Handshakes',
        detail: 'States like LISTEN, SYN_SENT, ESTABLISHED, and CLOSED strictly govern packet ordering and timeouts.',
      },
      {
        name: 'XState & UI Workflows',
        detail: 'Prevents double-submissions, race conditions, and broken loading states in complex web applications.',
      },
    ],
    whyItMatters:
      'Makes every reachable state and edge-case transition explicit and testable.',
  },
  {
    id: 'security',
    label: 'Verification & Security',
    activeFill: 'bg-[#ebf5f0]',
    formalModel: 'Turing Machines & Model Checking',
    badgeVariant: 'orange',
    summary:
      'Static analyzers and formal verifiers reason about program safety—while Rice’s Theorem and the Halting Problem explain why no tool can perfectly decide all bugs for every program.',
    examples: [
      {
        name: 'eBPF Verifier & Smart Contracts',
        detail: 'Restricts programs (e.g., bounding loops) into a decidable subset so termination and memory safety can be proven.',
      },
      {
        name: 'Intrusion Detection (IDS)',
        detail: 'Hardware-accelerated DFAs scan network packets at line rate against thousands of malware signatures.',
      },
    ],
    whyItMatters:
      'Knowing what is decidable vs. undecidable tells engineers where to restrict expressiveness for guaranteed safety.',
  },
];

const MATRIX_ROWS = [
  {
    model: 'Finite Automaton (DFA / NFA)',
    memory: 'None (fixed states only)',
    systems: 'Lexers, RE2/Ripgrep, TCP state tables, URL routers',
    benefit: 'Guaranteed O(n) time & O(1) memory',
  },
  {
    model: 'Pushdown Automaton (CFG / PDA)',
    memory: 'LIFO Stack (unbounded depth)',
    systems: 'Compilers, JSON/XML parsers, SQL & LLM structured outputs',
    benefit: 'Handles arbitrary nesting & syntax trees',
  },
  {
    model: 'Turing Machine (TM)',
    memory: 'Infinite Read/Write Tape',
    systems: 'General CPUs, VMs, interpreters, static analysis theory',
    benefit: 'Universal computation (Turing-complete)',
  },
];

type ModelChoice = 'DFA' | 'PDA' | 'TM';

interface ScenarioQuiz {
  id: number;
  title: string;
  prompt: string;
  answer: ModelChoice;
  explanation: string;
}

const SCENARIOS: ScenarioQuiz[] = [
  {
    id: 1,
    title: 'Email & Log Pattern Scanner',
    prompt:
      'You need to scan 10 GB of server logs to extract every IPv4 address and timestamp in a single fast pass with constant memory.',
    answer: 'DFA',
    explanation:
      'Extracting flat patterns like timestamps and IPv4 addresses is a Regular Language task—a DFA scans in O(n) time with zero stack or tape overhead.',
  },
  {
    id: 2,
    title: 'JSON & Balanced Bracket Validator',
    prompt:
      'You are building a validator that must verify arbitrarily nested JSON objects `{ ... { ... } ... }` and arrays `[ ... ]`.',
    answer: 'PDA',
    explanation:
      'Arbitrary nesting requires counting open/close delimiters, which exceeds finite memory. A Pushdown Automaton (CFG + stack) is the exact right fit.',
  },
  {
    id: 3,
    title: 'Universal Sandbox Interpreter',
    prompt:
      'You need a virtual machine capable of running arbitrary user-submitted algorithms, loops, and random-access memory operations.',
    answer: 'TM',
    explanation:
      'General-purpose computation with arbitrary read/write memory and unbounded loops requires Turing-complete power—a Turing Machine.',
  },
];

export function ApplicationsPage() {
  const [selectedDomain, setSelectedDomain] = useState<DomainId>('compilers');
  const [answers, setAnswers] = useState<Record<number, ModelChoice>>({});

  const activeDomain =
    DOMAINS.find((d) => d.id === selectedDomain) ?? DOMAINS[0];

  const answeredCount = Object.keys(answers).length;
  const correctCount = SCENARIOS.reduce(
    (sum, s) => sum + (answers[s.id] === s.answer ? 1 : 0),
    0
  );

  const handleSelectAnswer = (id: number, choice: ModelChoice) => {
    setAnswers((prev) => ({ ...prev, [id]: choice }));
  };

  const handleResetQuiz = () => {
    setAnswers({});
  };

  return (
    <div className="bg-[#fefdfc]">
      {/* Hero */}
      <section className="pt-14 pb-16 md:pt-20 md:pb-20 px-4 sm:px-6">
        <div className="max-w-[1088px] mx-auto">
          <p className="text-[17px] font-bold tracking-[0.17px] text-[#e34432] mb-3">
            Topic 02 · Real-World Impact
          </p>
          <h1
            className="text-[38px] sm:text-[50px] font-semibold leading-[1.14] tracking-[-0.5px] text-[#25221e] max-w-[840px] mb-5"
            style={{ fontFamily: "'Figtree', sans-serif" }}
          >
            Real-World Applications of Formal Languages &amp; Automata
          </h1>
          <p className="text-[19px] sm:text-[20.5px] leading-[1.6] text-[#6f6c69] max-w-[780px]">
            Formal languages and automata are not just blackboard math. They power the
            compilers, search engines, network protocols, and AI guardrails we rely on
            every day.
          </p>
        </div>
      </section>

      {/* Interactive Domain Explorer */}
      <section className="py-16 px-4 sm:px-6 border-t border-[#e4e4e4]">
        <div className="max-w-[1088px] mx-auto">
          <div className="max-w-[720px] mb-8">
            <p className="text-[17px] font-bold tracking-[0.17px] text-[#6b9fa0] mb-2">
              Interactive Domain Explorer
            </p>
            <h2
              className="text-[30px] sm:text-[36px] font-semibold leading-[1.25] tracking-[-0.19px] text-[#25221e] mb-3"
              style={{ fontFamily: "'Figtree', sans-serif" }}
            >
              Where Automata Theory Lives in Production
            </h2>
            <p className="text-[17px] leading-[1.65] text-[#6f6c69]">
              Select a domain to see which formal model it maps to and how engineers
              apply it.
            </p>
          </div>

          {/* 5 pastel tabs */}
          <div className="flex flex-wrap gap-2.5 mb-6">
            {DOMAINS.map((domain) => {
              const isSelected = domain.id === selectedDomain;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setSelectedDomain(domain.id)}
                  className={`px-5 py-3.5 rounded-[15px] text-[15px] font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? `${domain.activeFill} text-[#25221e]`
                      : 'bg-[#f9f7f6] text-[#6f6c69] hover:text-[#25221e]'
                  }`}
                >
                  {domain.label}
                </button>
              );
            })}
          </div>

          {/* Domain detail card */}
          <div className="bg-[#ffffff] border border-[#d8d7d6] rounded-[10px] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-5 border-b border-[#e4e4e4]">
              <h3
                className="text-[24px] font-semibold text-[#25221e]"
                style={{ fontFamily: "'Figtree', sans-serif" }}
              >
                {activeDomain.label}
              </h3>
              <span
                className={`px-3 py-1 rounded-[6px] text-[12.5px] font-semibold ${
                  activeDomain.badgeVariant === 'sage'
                    ? 'bg-[#f0f6df] text-[#4c7a45]'
                    : 'bg-[#fdf0e4] text-[#e87600]'
                }`}
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {activeDomain.formalModel}
              </span>
            </div>

            <p className="text-[16.5px] leading-[1.65] text-[#6f6c69] mb-6">
              {activeDomain.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {activeDomain.examples.map((ex) => (
                <div
                  key={ex.name}
                  className="bg-[#f9f7f6] border border-[#e4e4e4] rounded-[10px] p-5"
                >
                  <h4
                    className="text-[17px] font-semibold text-[#25221e] mb-1.5"
                    style={{ fontFamily: "'Figtree', sans-serif" }}
                  >
                    {ex.name}
                  </h4>
                  <p className="text-[14.5px] leading-[1.6] text-[#6f6c69]">
                    {ex.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-[#fff6f0] border border-[#ffefe5] rounded-[10px] px-5 py-4 text-[14.5px] text-[#25221e]">
              <strong className="font-semibold">Why the theory matters:</strong>{' '}
              <span className="text-[#6f6c69]">{activeDomain.whyItMatters}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Theory-to-Practice Matrix */}
      <section className="py-16 px-4 sm:px-6 border-t border-[#e4e4e4]">
        <div className="max-w-[1088px] mx-auto">
          <div className="bg-[#ffffff] border border-[#e4e4e4] rounded-[10px] overflow-hidden">
            <div className="px-6 py-5 border-b border-[#e4e4e4] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2
                className="text-[22px] font-semibold text-[#25221e]"
                style={{ fontFamily: "'Figtree', sans-serif" }}
              >
                Theory-to-Practice Matrix
              </h2>
              <span className="text-[13.5px] text-[#6f6c69]">
                Choose the weakest model that solves your problem—for maximum speed and safety.
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#f9f7f6] border-b border-[#e4e4e4]">
                    <th className="py-3.5 px-6 text-[13px] font-semibold uppercase tracking-wider text-[#6f6c69]">
                      Formal Model
                    </th>
                    <th className="py-3.5 px-6 text-[13px] font-semibold uppercase tracking-wider text-[#6f6c69]">
                      Memory
                    </th>
                    <th className="py-3.5 px-6 text-[13px] font-semibold uppercase tracking-wider text-[#6f6c69]">
                      Real-World Systems
                    </th>
                    <th className="py-3.5 px-6 text-[13px] font-semibold uppercase tracking-wider text-[#6f6c69]">
                      Engineering Benefit
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MATRIX_ROWS.map((row) => (
                    <tr
                      key={row.model}
                      className="border-b last:border-b-0 border-[#e4e4e4]"
                    >
                      <td className="py-4 px-6 text-[14.5px] font-semibold text-[#25221e]">
                        {row.model}
                      </td>
                      <td className="py-4 px-6 text-[14.5px] text-[#6f6c69]">
                        {row.memory}
                      </td>
                      <td className="py-4 px-6 text-[14.5px] text-[#6f6c69]">
                        {row.systems}
                      </td>
                      <td className="py-4 px-6 text-[14.5px] text-[#4c7a45] font-medium">
                        {row.benefit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Quick Check */}
      <section className="py-16 px-4 sm:px-6 border-t border-[#e4e4e4]">
        <div className="max-w-[1088px] mx-auto">
          <div className="bg-[#ffffff] border border-[#d8d7d6] rounded-[10px] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#e4e4e4]">
              <div>
                <span className="inline-block text-[12px] font-bold uppercase tracking-[1.2px] text-[#e87600] bg-[#fdf0e4] px-2 py-0.5 rounded-[6px] mb-2">
                  Quick Check
                </span>
                <h2
                  className="text-[24px] font-semibold text-[#25221e]"
                  style={{ fontFamily: "'Figtree', sans-serif" }}
                >
                  Pick the Right Automaton
                </h2>
                <p className="text-[15px] text-[#6f6c69] mt-1">
                  Match each engineering scenario to DFA, PDA, or TM.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="px-4 py-2 rounded-[10px] bg-[#f9f7f6] border border-[#e4e4e4] text-[14.5px] font-semibold text-[#25221e]">
                  Score:{' '}
                  <span className="text-[#e34432]">
                    {correctCount} / {SCENARIOS.length}
                  </span>
                  <span className="text-[#6f6c69] font-normal ml-1.5">
                    ({answeredCount} answered)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  disabled={answeredCount === 0}
                  className="px-4 py-2 rounded-[8px] bg-[#f0efef] text-[#25221e] text-[14.5px] font-semibold hover:bg-[#e4e4e4] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
              {SCENARIOS.map((sc) => {
                const userChoice = answers[sc.id];
                const isAnswered = userChoice !== undefined;
                const isCorrect = userChoice === sc.answer;

                return (
                  <div
                    key={sc.id}
                    className="bg-[#f9f7f6] border border-[#e4e4e4] rounded-[10px] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[12px] font-bold uppercase tracking-wider text-[#6f6c69]">
                          Scenario {sc.id}
                        </span>
                        {isAnswered && (
                          <span
                            className={`px-2 py-0.5 rounded-[6px] text-[12px] font-semibold ${
                              isCorrect
                                ? 'bg-[#f0f6df] text-[#4c7a45]'
                                : 'bg-[#fdf0e4] text-[#e87600]'
                            }`}
                          >
                            {isCorrect ? 'Correct' : `Answer: ${sc.answer}`}
                          </span>
                        )}
                      </div>
                      <h3
                        className="text-[18px] font-semibold text-[#25221e] mb-2"
                        style={{ fontFamily: "'Figtree', sans-serif" }}
                      >
                        {sc.title}
                      </h3>
                      <p className="text-[14.5px] leading-[1.6] text-[#6f6c69] mb-4">
                        {sc.prompt}
                      </p>
                    </div>

                    <div>
                      <div className="grid grid-cols-3 gap-2 mb-3">
                        {(['DFA', 'PDA', 'TM'] as const).map((opt) => {
                          const selected = userChoice === opt;
                          const activeFill =
                            opt === 'DFA'
                              ? 'bg-[#ebf5f0]'
                              : opt === 'PDA'
                                ? 'bg-[#fff5db]'
                                : 'bg-[#ffefe5]';
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleSelectAnswer(sc.id, opt)}
                              className={`py-2.5 rounded-[15px] text-[14px] font-semibold transition-colors cursor-pointer ${
                                selected
                                  ? `${activeFill} text-[#25221e]`
                                  : 'bg-[#ffffff] text-[#6f6c69] hover:text-[#25221e]'
                              }`}
                              style={{ fontFamily: "'JetBrains Mono', monospace" }}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {isAnswered && (
                        <div
                          className={`rounded-[8px] p-3 text-[13px] leading-[1.55] ${
                            isCorrect
                              ? 'bg-[#f0f6df] text-[#4c7a45]'
                              : 'bg-[#fdf0e4] text-[#25221e]'
                          }`}
                        >
                          <strong className="font-semibold">
                            {isCorrect ? 'Right choice!' : `Best fit: ${sc.answer}.`}
                          </strong>{' '}
                          {sc.explanation}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#e4e4e4]">
              <p className="text-[14.5px] text-[#6f6c69]">
                Want to see a Universal Turing Machine execute step-by-step?
              </p>
              <a
                href="#/turing-machine"
                className="inline-flex items-center gap-1.5 text-[15.5px] font-medium text-[#0f66ae] hover:underline"
              >
                ← Back to Turing Machine
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
