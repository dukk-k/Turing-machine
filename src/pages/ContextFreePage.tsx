import { useState } from 'react';

type ChomskyLevelId = 'type3' | 'type2' | 'type1' | 'type0';

interface ChomskyLevel {
  id: ChomskyLevelId;
  badge: string;
  name: string;
  grammar: string;
  machine: string;
  ruleForm: string;
  example: string;
  description: string;
  activeFill: string;
}

const CHOMSKY_LEVELS: ChomskyLevel[] = [
  {
    id: 'type3',
    badge: 'Type 3',
    name: 'Regular Languages',
    grammar: 'Regular Grammar',
    machine: 'Finite Automaton (DFA / NFA)',
    ruleForm: 'A → aB  or  A → a',
    example: 'L = { (ab)ⁿ | n ≥ 0 }',
    description:
      'Captures flat, repeating patterns without arbitrary nesting. Has fixed, finite memory—ideal for lexical tokens and regex.',
    activeFill: 'bg-[#ebf5f0]',
  },
  {
    id: 'type2',
    badge: 'Type 2',
    name: 'Context-Free Languages',
    grammar: 'Context-Free Grammar (CFG)',
    machine: 'Pushdown Automaton (PDA)',
    ruleForm: 'A → γ  (γ ∈ (V ∪ Σ)*)',
    example: 'L = { aⁿbⁿ | n ≥ 1 }',
    description:
      'Adds a LIFO stack so the machine can remember arbitrary nesting depth—the foundation of programming language syntax and parsers.',
    activeFill: 'bg-[#fff5db]',
  },
  {
    id: 'type1',
    badge: 'Type 1',
    name: 'Context-Sensitive Languages',
    grammar: 'Context-Sensitive Grammar',
    machine: 'Linear Bounded Automaton (LBA)',
    ruleForm: 'αAβ → αγβ  (|γ| ≥ 1)',
    example: 'L = { aⁿbⁿcⁿ | n ≥ 1 }',
    description:
      'Productions depend on surrounding context symbols and never shrink the string. Requires tape bounded by input length.',
    activeFill: 'bg-[#ffefe5]',
  },
  {
    id: 'type0',
    badge: 'Type 0',
    name: 'Recursively Enumerable',
    grammar: 'Unrestricted Grammar',
    machine: 'Turing Machine (TM)',
    ruleForm: 'α → β  (α ≠ ε)',
    example: 'Halting Problem Language H_TM',
    description:
      'Unrestricted rewriting rules with an infinite read/write tape—equivalent to any general-purpose algorithm.',
    activeFill: 'bg-[#f0f6df]',
  },
];

const WHY_CARDS = [
  {
    title: 'Nested & Recursive Syntax',
    body: 'Regular expressions cannot count arbitrary nesting like balanced parentheses or matching HTML tags. Context-free grammars express self-embedding naturally.',
  },
  {
    title: 'Compiler Parsing & ASTs',
    body: 'Every compiler front-end uses a CFG-based parser (LL, LR, or recursive descent) to turn flat source code into an Abstract Syntax Tree.',
  },
  {
    title: 'Structured Data Formats',
    body: 'JSON objects, XML documents, SQL queries, and mathematical expressions are all defined by context-free rules.',
  },
];

const CFG_EXAMPLES = [
  {
    title: 'Balanced Parentheses',
    language: 'Matched ( ) pairs',
    rules: 'S → (S)S | ε',
    sample: '(()())',
  },
  {
    title: 'Arithmetic Expressions',
    language: 'Precedence + grouping',
    rules: 'E → E + T | T,  T → T * F | F,  F → (E) | id',
    sample: 'id + id * (id)',
  },
  {
    title: 'Binary Palindromes',
    language: 'w = wᴿ over {0, 1}',
    rules: 'S → 0S0 | 1S1 | 0 | 1 | ε',
    sample: '1001',
  },
  {
    title: 'Conditional Statements',
    language: 'Nested if / else blocks',
    rules: 'S → if (C) S else S | if (C) S | stmt',
    sample: 'if (c) stmt else stmt',
  },
];

const PDA_PRESETS = [
  { label: 'aabb', expected: 'Accept' },
  { label: 'aaabbb', expected: 'Accept' },
  { label: 'aab', expected: 'Reject' },
  { label: 'ababa', expected: 'Reject' },
] as const;

type PdaState = 'q0' | 'q1' | 'q_accept' | 'q_reject';

interface PdaSnapshot {
  state: PdaState;
  head: number;
  stack: string[];
  stepCount: number;
  message: string;
}

function createInitialPda(input: string): PdaSnapshot {
  return {
    state: 'q0',
    head: 0,
    stack: ['Z₀'],
    stepCount: 0,
    message:
      input.length === 0
        ? 'Empty input ready. Press Step Forward or Run All.'
        : `Ready at q0. Top of stack is Z₀; reading "${input[0]}".`,
  };
}

function stepPda(snapshot: PdaSnapshot, input: string): PdaSnapshot {
  if (snapshot.state === 'q_accept' || snapshot.state === 'q_reject') {
    return snapshot;
  }

  const nextStep = snapshot.stepCount + 1;
  const { state, head, stack } = snapshot;
  const top = stack[stack.length - 1];

  if (input.length === 0) {
    return {
      state: 'q_reject',
      head,
      stack,
      stepCount: nextStep,
      message: 'Rejected: L = { aⁿbⁿ | n ≥ 1 } requires at least one "a" and one "b".',
    };
  }

  if (state === 'q0') {
    if (head < input.length) {
      const ch = input[head];
      if (ch === 'a') {
        return {
          state: 'q0',
          head: head + 1,
          stack: [...stack, 'A'],
          stepCount: nextStep,
          message: `Read 'a' in q0 → pushed 'A' onto stack, stayed in q0.`,
        };
      }
      if (ch === 'b') {
        if (top === 'A') {
          return {
            state: 'q1',
            head: head + 1,
            stack: stack.slice(0, -1),
            stepCount: nextStep,
            message: `Read first 'b' in q0 with 'A' on stack → popped 'A', moved to q1.`,
          };
        }
        return {
          state: 'q_reject',
          head,
          stack,
          stepCount: nextStep,
          message: `Rejected: saw 'b' in q0 with empty stack (Z₀) — no matching 'a'.`,
        };
      }
    }
    return {
      state: 'q_reject',
      head,
      stack,
      stepCount: nextStep,
      message: `Rejected: reached end of input in q0 without seeing any 'b'.`,
    };
  }

  // state === 'q1'
  if (head < input.length) {
    const ch = input[head];
    if (ch === 'b') {
      if (top === 'A') {
        return {
          state: 'q1',
          head: head + 1,
          stack: stack.slice(0, -1),
          stepCount: nextStep,
          message: `Read 'b' in q1 → popped matching 'A' from stack.`,
        };
      }
      return {
        state: 'q_reject',
        head,
        stack,
        stepCount: nextStep,
        message: `Rejected: saw extra 'b' in q1 when stack only had Z₀.`,
      };
    }
    return {
      state: 'q_reject',
      head,
      stack,
      stepCount: nextStep,
      message: `Rejected: saw 'a' after 'b' in q1 (violates aⁿbⁿ ordering).`,
    };
  }

  // End of input in q1
  if (top === 'Z₀') {
    return {
      state: 'q_accept',
      head,
      stack,
      stepCount: nextStep,
      message: `Accepted! Input exhausted and stack returned to Z₀ (equal a's and b's).`,
    };
  }

  return {
    state: 'q_reject',
    head,
    stack,
    stepCount: nextStep,
    message: `Rejected: input ended in q1 but ${stack.length - 1} unmatched 'A'(s) remain on stack.`,
  };
}

export function ContextFreePage() {
  const [selectedLevel, setSelectedLevel] = useState<ChomskyLevelId>('type2');
  const [pdaInput, setPdaInput] = useState<string>('aabb');
  const [inputError, setInputError] = useState<string>('');
  const [pda, setPda] = useState<PdaSnapshot>(() => createInitialPda('aabb'));

  const activeLevel =
    CHOMSKY_LEVELS.find((lvl) => lvl.id === selectedLevel) ?? CHOMSKY_LEVELS[1];

  const isHalted = pda.state === 'q_accept' || pda.state === 'q_reject';

  const selectPreset = (preset: string) => {
    setPdaInput(preset);
    setInputError('');
    setPda(createInitialPda(preset));
  };

  const handleCustomInputChange = (value: string) => {
    const normalized = value.toLowerCase().trim();
    if (/[^ab]/.test(normalized)) {
      setInputError('Only characters "a" and "b" are allowed for L = { aⁿbⁿ | n ≥ 1 }.');
      return;
    }
    if (normalized.length > 14) {
      setInputError('Keep input to 14 characters or fewer for clear stack visualization.');
      return;
    }
    setInputError('');
    setPdaInput(normalized);
    setPda(createInitialPda(normalized));
  };

  const handleStep = () => {
    setPda((prev) => stepPda(prev, pdaInput));
  };

  const handleRunAll = () => {
    let curr = pda;
    let guard = 0;
    while (curr.state !== 'q_accept' && curr.state !== 'q_reject' && guard < 40) {
      curr = stepPda(curr, pdaInput);
      guard += 1;
    }
    setPda(curr);
  };

  const handleReset = () => {
    setPda(createInitialPda(pdaInput));
  };

  const stateBadgeStyle =
    pda.state === 'q_accept'
      ? 'bg-[#f0f6df] text-[#4c7a45]'
      : pda.state === 'q_reject'
        ? 'bg-[#fdf0e4] text-[#e87600]'
        : pda.state === 'q1'
          ? 'bg-[#fff5db] text-[#25221e]'
          : 'bg-[#ebf5f0] text-[#25221e]';

  return (
    <div className="bg-[#fefdfc]">
      {/* Hero */}
      <section className="pt-14 pb-16 md:pt-20 md:pb-20 px-4 sm:px-6">
        <div className="max-w-[1088px] mx-auto">
          <p className="text-[17px] font-bold tracking-[0.17px] text-[#78a271] mb-3">
            Topic 01 · Formal Languages
          </p>
          <h1
            className="text-[38px] sm:text-[50px] font-semibold leading-[1.14] tracking-[-0.5px] text-[#25221e] max-w-[820px] mb-5"
            style={{ fontFamily: "'Figtree', sans-serif" }}
          >
            Context-Free Languages &amp; Pushdown Automata
          </h1>
          <p className="text-[19px] sm:text-[20.5px] leading-[1.6] text-[#6f6c69] max-w-[760px]">
            Regular expressions excel at flat patterns, but they cannot count nested
            parentheses or match balanced tags. Stepping up one level in the Chomsky
            Hierarchy introduces recursion—and a stack.
          </p>
        </div>
      </section>

      {/* What & Chomsky Hierarchy */}
      <section className="py-16 px-4 sm:px-6 border-t border-[#e4e4e4]">
        <div className="max-w-[1088px] mx-auto">
          <div className="max-w-[720px] mb-8">
            <p className="text-[17px] font-bold tracking-[0.17px] text-[#6b9fa0] mb-2">
              The Chomsky Hierarchy
            </p>
            <h2
              className="text-[30px] sm:text-[36px] font-semibold leading-[1.25] tracking-[-0.19px] text-[#25221e] mb-3"
              style={{ fontFamily: "'Figtree', sans-serif" }}
            >
              Where Context-Free Languages Sit
            </h2>
            <p className="text-[17px] leading-[1.65] text-[#6f6c69]">
              Select any of the four language classes to compare its grammar rules,
              recognizing machine, and expressive power.
            </p>
          </div>

          {/* 4-level pastel selector */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            {CHOMSKY_LEVELS.map((level) => {
              const isSelected = level.id === selectedLevel;
              return (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => setSelectedLevel(level.id)}
                  className={`text-left px-5 py-4 rounded-[15px] transition-colors cursor-pointer ${
                    isSelected
                      ? `${level.activeFill} text-[#25221e]`
                      : 'bg-[#f9f7f6] text-[#6f6c69] hover:text-[#25221e]'
                  }`}
                >
                  <div className="text-[12px] font-bold uppercase tracking-[1.1px] opacity-75 mb-1">
                    {level.badge}
                  </div>
                  <div
                    className="text-[16px] font-semibold text-[#25221e]"
                    style={{ fontFamily: "'Figtree', sans-serif" }}
                  >
                    {level.name}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected level detail card */}
          <div className="bg-[#ffffff] border border-[#d8d7d6] rounded-[10px] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-[#e4e4e4]">
              <div>
                <span className="inline-block px-2.5 py-1 rounded-[6px] text-[12px] font-bold bg-[#f0f6df] text-[#4c7a45] mr-2.5">
                  {activeLevel.badge}
                </span>
                <span
                  className="text-[22px] font-semibold text-[#25221e] align-middle"
                  style={{ fontFamily: "'Figtree', sans-serif" }}
                >
                  {activeLevel.name}
                </span>
              </div>
              <span className="text-[14px] font-medium text-[#6f6c69]">
                Machine: <strong className="text-[#25221e]">{activeLevel.machine}</strong>
              </span>
            </div>

            <p className="text-[16px] leading-[1.65] text-[#6f6c69] mb-6">
              {activeLevel.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#f9f7f6] rounded-[8px] p-4 border border-[#e4e4e4]">
                <div className="text-[12px] font-semibold uppercase tracking-wider text-[#6f6c69] mb-1">
                  Grammar Class
                </div>
                <div className="text-[15px] font-semibold text-[#25221e]">
                  {activeLevel.grammar}
                </div>
              </div>
              <div className="bg-[#f9f7f6] rounded-[8px] p-4 border border-[#e4e4e4]">
                <div className="text-[12px] font-semibold uppercase tracking-wider text-[#6f6c69] mb-1">
                  Production Rule Form
                </div>
                <code
                  className="text-[14px] font-semibold text-[#25221e]"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {activeLevel.ruleForm}
                </code>
              </div>
              <div className="bg-[#f9f7f6] rounded-[8px] p-4 border border-[#e4e4e4]">
                <div className="text-[12px] font-semibold uppercase tracking-wider text-[#6f6c69] mb-1">
                  Canonical Example
                </div>
                <code
                  className="text-[14px] font-semibold text-[#25221e]"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {activeLevel.example}
                </code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why & How: CFG 4-Tuple + Derivation */}
      <section className="py-16 px-4 sm:px-6 border-t border-[#e4e4e4]">
        <div className="max-w-[1088px] mx-auto">
          <div className="max-w-[720px] mb-10">
            <p className="text-[17px] font-bold tracking-[0.17px] text-[#ee6449] mb-2">
              Why &amp; How
            </p>
            <h2
              className="text-[30px] sm:text-[36px] font-semibold leading-[1.25] tracking-[-0.19px] text-[#25221e]"
              style={{ fontFamily: "'Figtree', sans-serif" }}
            >
              Context-Free Grammars (CFGs)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {WHY_CARDS.map((card) => (
              <div
                key={card.title}
                className="bg-[#ffffff] border border-[#d8d7d6] rounded-[10px] p-6"
              >
                <h3
                  className="text-[19px] font-semibold text-[#25221e] mb-2.5"
                  style={{ fontFamily: "'Figtree', sans-serif" }}
                >
                  {card.title}
                </h3>
                <p className="text-[15.5px] leading-[1.6] text-[#6f6c69]">{card.body}</p>
              </div>
            ))}
          </div>

          {/* 4-tuple & Step-by-step Derivation */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#ffffff] border border-[#d8d7d6] rounded-[10px] p-6">
              <h3
                className="text-[20px] font-semibold text-[#25221e] mb-2"
                style={{ fontFamily: "'Figtree', sans-serif" }}
              >
                Formal 4-Tuple:{' '}
                <code
                  className="text-[18px] text-[#e34432]"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  G = (V, Σ, R, S)
                </code>
              </h3>
              <p className="text-[14.5px] text-[#6f6c69] mb-4">
                Every Context-Free Grammar is defined by four components:
              </p>
              <ul className="space-y-2.5 text-[14.5px]">
                <li className="flex gap-3">
                  <code
                    className="font-semibold text-[#25221e] w-8 shrink-0"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    V
                  </code>
                  <span className="text-[#6f6c69]">
                    Finite set of <strong className="text-[#25221e]">Variables</strong>{' '}
                    (non-terminals like <code className="font-mono">S</code>).
                  </span>
                </li>
                <li className="flex gap-3">
                  <code
                    className="font-semibold text-[#25221e] w-8 shrink-0"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Σ
                  </code>
                  <span className="text-[#6f6c69]">
                    Finite set of <strong className="text-[#25221e]">Terminals</strong>{' '}
                    (alphabet symbols like <code className="font-mono">a, b</code>).
                  </span>
                </li>
                <li className="flex gap-3">
                  <code
                    className="font-semibold text-[#25221e] w-8 shrink-0"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    R
                  </code>
                  <span className="text-[#6f6c69]">
                    Finite set of <strong className="text-[#25221e]">Production Rules</strong>{' '}
                    (<code className="font-mono">A → γ</code>).
                  </span>
                </li>
                <li className="flex gap-3">
                  <code
                    className="font-semibold text-[#25221e] w-8 shrink-0"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    S
                  </code>
                  <span className="text-[#6f6c69]">
                    The designated <strong className="text-[#25221e]">Start Variable</strong>{' '}
                    (<code className="font-mono">S ∈ V</code>).
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-[#fff6f0] border border-[#ffefe5] rounded-[10px] p-6">
              <h3
                className="text-[20px] font-semibold text-[#25221e] mb-2"
                style={{ fontFamily: "'Figtree', sans-serif" }}
              >
                Step-by-Step Derivation
              </h3>
              <p className="text-[14.5px] text-[#6f6c69] mb-4">
                Using <code className="font-mono text-[#25221e]">S → aSb | ab</code> to
                derive the string <code className="font-mono text-[#25221e]">aabb</code>:
              </p>
              <div
                className="bg-[#ffffff] border border-[#e4e4e4] rounded-[8px] p-4 space-y-2 text-[14.5px]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[#25221e] font-semibold">S</span>
                  <span className="text-[12px] text-[#6f6c69]">Start symbol</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#25221e]">
                    ⇒ a<strong className="text-[#e34432]">S</strong>b
                  </span>
                  <span className="text-[12px] text-[#6f6c69]">Apply S → aSb</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#4c7a45] font-semibold">⇒ aabb</span>
                  <span className="text-[12px] text-[#4c7a45]">Apply S → ab (Done)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logic Machine: Pushdown Automaton (PDA) + Interactive Simulator */}
      <section className="py-16 px-4 sm:px-6 border-t border-[#e4e4e4]">
        <div className="max-w-[1088px] mx-auto">
          <div className="max-w-[740px] mb-8">
            <p className="text-[17px] font-bold tracking-[0.17px] text-[#6b9fa0] mb-2">
              Logic Machine · Pushdown Automaton (PDA)
            </p>
            <h2
              className="text-[30px] sm:text-[36px] font-semibold leading-[1.25] tracking-[-0.19px] text-[#25221e] mb-3"
              style={{ fontFamily: "'Figtree', sans-serif" }}
            >
              Finite Control + LIFO Stack
            </h2>
            <p className="text-[17px] leading-[1.65] text-[#6f6c69]">
              A Pushdown Automaton recognizes Context-Free Languages by pairing a finite
              state machine with an unbounded Last-In, First-Out (LIFO) stack. Push
              symbols to remember counts, then pop them to verify symmetry.
            </p>
          </div>

          <div className="bg-[#ffffff] border border-[#d8d7d6] rounded-[10px] p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#e4e4e4]">
              <div>
                <span className="inline-block text-[12px] font-bold uppercase tracking-[1.2px] text-[#4c7a45] bg-[#f0f6df] px-2 py-0.5 rounded-[6px] mb-2">
                  Interactive PDA Simulator
                </span>
                <h3
                  className="text-[22px] font-semibold text-[#25221e]"
                  style={{ fontFamily: "'Figtree', sans-serif" }}
                >
                  Language:{' '}
                  <code
                    className="text-[19px]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    L = {'{ aⁿbⁿ | n ≥ 1 }'}
                  </code>
                </h3>
              </div>

              {/* Presets */}
              <div className="flex flex-wrap items-center gap-2">
                {PDA_PRESETS.map((preset) => {
                  const active = pdaInput === preset.label;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => selectPreset(preset.label)}
                      className={`px-4 py-2 rounded-[15px] text-[14px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? preset.expected === 'Accept'
                            ? 'bg-[#ebf5f0] text-[#25221e]'
                            : 'bg-[#ffefe5] text-[#25221e]'
                          : 'bg-[#f9f7f6] text-[#6f6c69] hover:text-[#25221e]'
                      }`}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Input + Action Controls */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div className="flex-1 max-w-[360px]">
                <label
                  htmlFor="pda-custom-input"
                  className="block text-[13px] font-semibold text-[#25221e] mb-1.5"
                >
                  Custom Input (characters &lsquo;a&rsquo; and &lsquo;b&rsquo;)
                </label>
                <input
                  id="pda-custom-input"
                  type="text"
                  value={pdaInput}
                  onChange={(e) => handleCustomInputChange(e.target.value)}
                  placeholder="e.g. aaabbb"
                  className="w-full px-3.5 py-2.5 rounded-[8px] bg-[#f9f7f6] border border-[#d8d7d6] text-[#25221e] text-[15px] focus:outline-none focus:border-[#25221e]"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                />
                {inputError && (
                  <p className="text-[12.5px] text-[#e34432] mt-1">{inputError}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleStep}
                  disabled={isHalted}
                  className="px-4 py-2.5 rounded-[8px] bg-[#e34432] text-[#ffffff] text-[14.5px] font-semibold hover:bg-[#cc3828] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  Step Forward
                </button>
                <button
                  type="button"
                  onClick={handleRunAll}
                  disabled={isHalted}
                  className="px-4 py-2.5 rounded-[8px] bg-[#f0efef] text-[#25221e] text-[14.5px] font-semibold hover:bg-[#e4e4e4] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  Run All
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2.5 rounded-[8px] bg-[#f0efef] text-[#25221e] text-[14.5px] font-semibold hover:bg-[#e4e4e4] transition-colors cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* Live Tape + State + Stack Visualization */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left 2 cols: Tape & Status */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[13px] font-semibold text-[#6f6c69]">
                      State:
                    </span>
                    <span
                      className={`px-3 py-1 rounded-[6px] text-[13px] font-bold ${stateBadgeStyle}`}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {pda.state}
                    </span>
                  </div>
                  <div className="text-[13.5px] font-medium text-[#6f6c69]">
                    Step:{' '}
                    <strong className="text-[#25221e]">{pda.stepCount}</strong>
                  </div>
                </div>

                {/* Input Tape */}
                <div className="bg-[#f9f7f6] border border-[#e4e4e4] rounded-[10px] p-5">
                  <div className="text-[12px] font-semibold uppercase tracking-wider text-[#6f6c69] mb-3">
                    Input Tape (Read Head at index {pda.head})
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {pdaInput.length === 0 ? (
                      <span className="text-[14px] italic text-[#6f6c69]">
                        ε (empty string)
                      </span>
                    ) : (
                      pdaInput.split('').map((ch, idx) => {
                        const isActive = idx === pda.head && !isHalted;
                        const isRead = idx < pda.head;
                        return (
                          <div
                            key={`${idx}-${ch}`}
                            className={`w-11 h-12 rounded-[8px] flex flex-col items-center justify-center border transition-all ${
                              isActive
                                ? 'bg-[#fff5db] border-[#e87600] text-[#25221e] font-bold'
                                : isRead
                                  ? 'bg-[#f0efef] border-[#d8d7d6] text-[#6f6c69]'
                                  : 'bg-[#ffffff] border-[#d8d7d6] text-[#25221e]'
                            }`}
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          >
                            <span className="text-[16px]">{ch}</span>
                            {isActive && (
                              <span className="text-[9px] text-[#e87600] leading-none mt-0.5">
                                ▲
                              </span>
                            )}
                          </div>
                        );
                      })
                    )}
                    {/* End-of-input marker */}
                    <div
                      className={`w-11 h-12 rounded-[8px] flex items-center justify-center border text-[13px] ${
                        pda.head >= pdaInput.length && !isHalted
                          ? 'bg-[#fff5db] border-[#e87600] text-[#25221e] font-bold'
                          : 'bg-[#ffffff] border-dashed border-[#d8d7d6] text-[#6f6c69]'
                      }`}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      $
                    </div>
                  </div>
                </div>

                {/* Transition Log */}
                <div
                  className={`rounded-[10px] p-4 border text-[14.5px] ${
                    pda.state === 'q_accept'
                      ? 'bg-[#f0f6df] border-[#78a271] text-[#4c7a45]'
                      : pda.state === 'q_reject'
                        ? 'bg-[#fdf0e4] border-[#e87600] text-[#25221e]'
                        : 'bg-[#f9f7f6] border-[#e4e4e4] text-[#25221e]'
                  }`}
                >
                  {pda.message}
                </div>
              </div>

              {/* Right col: LIFO Stack */}
              <div className="bg-[#f9f7f6] border border-[#e4e4e4] rounded-[10px] p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#6f6c69]">
                      LIFO Stack
                    </span>
                    <span className="text-[12px] text-[#6f6c69]">
                      Size: {pda.stack.length}
                    </span>
                  </div>

                  <div className="flex flex-col-reverse gap-1.5 min-h-[168px] justify-start bg-[#ffffff] border border-[#e4e4e4] rounded-[8px] p-3">
                    {pda.stack.map((sym, idx) => {
                      const isTop = idx === pda.stack.length - 1;
                      const isBottom = sym === 'Z₀';
                      return (
                        <div
                          key={`${idx}-${sym}`}
                          className={`px-3 py-2 rounded-[6px] text-center text-[14px] font-semibold border ${
                            isBottom
                              ? 'bg-[#f0efef] border-[#d8d7d6] text-[#6f6c69]'
                              : isTop
                                ? 'bg-[#ebf5f0] border-[#78a271] text-[#4c7a45]'
                                : 'bg-[#f9f7f6] border-[#e4e4e4] text-[#25221e]'
                          }`}
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {sym} {isTop ? '← TOP' : ''}
                        </div>
                      );
                    })}
                  </div>
                </div>
                <p className="text-[12.5px] text-[#6f6c69] mt-3">
                  Pushes <code className="font-mono text-[#25221e]">A</code> on each{' '}
                  <code className="font-mono text-[#25221e]">a</code>; pops{' '}
                  <code className="font-mono text-[#25221e]">A</code> on each{' '}
                  <code className="font-mono text-[#25221e]">b</code>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Examples + Link to Applications */}
      <section className="py-16 px-4 sm:px-6 border-t border-[#e4e4e4]">
        <div className="max-w-[1088px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[17px] font-bold tracking-[0.17px] text-[#78a271] mb-2">
                Classic Examples
              </p>
              <h2
                className="text-[30px] sm:text-[36px] font-semibold leading-[1.25] tracking-[-0.19px] text-[#25221e]"
                style={{ fontFamily: "'Figtree', sans-serif" }}
              >
                Everyday Context-Free Patterns
              </h2>
            </div>
            <a
              href="#/applications"
              className="inline-flex items-center gap-1.5 text-[15.5px] font-medium text-[#0f66ae] hover:underline"
            >
              Explore Real-World Applications →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {CFG_EXAMPLES.map((ex) => (
              <div
                key={ex.title}
                className="bg-[#ffffff] border border-[#d8d7d6] rounded-[10px] p-6"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3
                    className="text-[18px] font-semibold text-[#25221e]"
                    style={{ fontFamily: "'Figtree', sans-serif" }}
                  >
                    {ex.title}
                  </h3>
                  <span className="text-[12.5px] font-medium text-[#6f6c69]">
                    {ex.language}
                  </span>
                </div>
                <div
                  className="bg-[#f9f7f6] border border-[#e4e4e4] rounded-[8px] px-3.5 py-2.5 text-[13.5px] text-[#25221e] mb-2.5"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {ex.rules}
                </div>
                <p className="text-[13.5px] text-[#6f6c69]">
                  Sample string:{' '}
                  <code
                    className="text-[#25221e] font-semibold"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {ex.sample}
                  </code>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
