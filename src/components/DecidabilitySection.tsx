import { useState, useEffect } from 'react';

type InputMode = 'valid' | 'invalid';

interface OutcomeCard {
  title: string;
  badgeText: string;
  badgeVariant: 'sage' | 'neutral' | 'orange';
  description: string;
  detail: string;
}

const OUTCOMES: OutcomeCard[] = [
  {
    title: 'Halt & Accept',
    badgeText: 'q_accept',
    badgeVariant: 'sage',
    description:
      'The machine reaches the designated accepting state and stops computing.',
    detail: 'The input string w is confirmed to belong to the language L.',
  },
  {
    title: 'Halt & Reject',
    badgeText: 'q_reject',
    badgeVariant: 'neutral',
    description:
      'The machine reaches the rejecting state and stops computing.',
    detail: 'The input string w is confirmed NOT to belong to the language L.',
  },
  {
    title: 'Loop Forever',
    badgeText: '∞ No Halt',
    badgeVariant: 'orange',
    description:
      'The machine never enters a halting state and continues running indefinitely.',
    detail: 'No final answer is ever produced—you cannot tell if it will still halt later.',
  },
];

const COMPARISON_ROWS = [
  {
    property: 'Formal Name',
    decidable: 'Decidable (Recursive Language)',
    recognizable: 'Turing-Recognizable (Recursively Enumerable)',
  },
  {
    property: 'On Valid Input (w ∈ L)',
    decidable: 'Halts & Accepts',
    recognizable: 'Halts & Accepts',
  },
  {
    property: 'On Invalid Input (w ∉ L)',
    decidable: 'Halts & Rejects',
    recognizable: 'Halts & Rejects OR Loops Forever',
  },
  {
    property: 'Always Terminates?',
    decidable: 'Yes — guaranteed to halt on every input',
    recognizable: 'No — may run forever on invalid inputs',
  },
  {
    property: 'Classic Example',
    decidable: 'Palindrome Checker, Binary Increment',
    recognizable: 'The Halting Problem (H_TM)',
  },
];

export function DecidabilitySection() {
  const [inputMode, setInputMode] = useState<InputMode>('valid');
  const [step, setStep] = useState<number>(3);

  // Replay the 3-step trace animation whenever the user toggles input mode
  useEffect(() => {
    setStep(1);
    const t1 = window.setTimeout(() => setStep(2), 380);
    const t2 = window.setTimeout(() => setStep(3), 760);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [inputMode]);

  const replayTrace = () => {
    setStep(1);
    window.setTimeout(() => setStep(2), 380);
    window.setTimeout(() => setStep(3), 760);
  };

  const isValid = inputMode === 'valid';

  return (
    <section
      id="decidability"
      className="py-20 md:py-28 px-4 sm:px-6 bg-[#fefdfc] border-t border-[#e4e4e4]"
    >
      <div className="max-w-[1088px] mx-auto">
        {/* Section Header */}
        <div className="max-w-[720px] mb-12">
          <p className="text-[17px] font-bold tracking-[0.17px] text-[#78a271] mb-3">
            Decidability &amp; Limits of Computation
          </p>
          <h2
            className="text-[32px] sm:text-[38px] font-semibold leading-[1.25] tracking-[-0.19px] text-[#25221e] mb-4"
            style={{ fontFamily: "'Figtree', sans-serif" }}
          >
            What happens when a Turing Machine runs?
          </h2>
          <p className="text-[18px] leading-[1.7] text-[#6f6c69]">
            Unlike a simple formula that always returns an answer, a Turing Machine has
            three possible fates on any input string. That distinction draws the boundary
            between problems we can always solve and problems that are fundamentally
            undecidable.
          </p>
        </div>

        {/* 1. Three Possible Outcomes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {OUTCOMES.map((item) => {
            const badgeStyles =
              item.badgeVariant === 'sage'
                ? 'bg-[#f0f6df] text-[#4c7a45]'
                : item.badgeVariant === 'orange'
                  ? 'bg-[#fdf0e4] text-[#e87600]'
                  : 'bg-[#f0efef] text-[#25221e]';

            return (
              <div
                key={item.title}
                className="bg-[#ffffff] border border-[#d8d7d6] rounded-[10px] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <h3
                      className="text-[20px] font-semibold text-[#25221e]"
                      style={{ fontFamily: "'Figtree', sans-serif" }}
                    >
                      {item.title}
                    </h3>
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-[6px] text-[12px] font-bold tracking-[0.3px] ${badgeStyles}`}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {item.badgeText}
                    </span>
                  </div>
                  <p className="text-[15.5px] leading-[1.6] text-[#6f6c69] mb-3">
                    {item.description}
                  </p>
                </div>
                <p className="text-[14px] leading-[1.5] text-[#25221e] pt-3 border-t border-[#e4e4e4]">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* 2. Interactive Conceptual Toggle / Visualizer */}
        <div className="bg-[#ffffff] border border-[#d8d7d6] rounded-[10px] p-6 sm:p-8 mb-14">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-[#e4e4e4]">
            <div>
              <span className="inline-block text-[12px] font-bold uppercase tracking-[1.2px] text-[#4c7a45] bg-[#f0f6df] px-2 py-0.5 rounded-[6px] mb-2">
                Interactive Visualizer
              </span>
              <h3
                className="text-[24px] font-semibold text-[#25221e]"
                style={{ fontFamily: "'Figtree', sans-serif" }}
              >
                Decider vs. Recognizer Execution Path
              </h3>
              <p className="text-[15px] text-[#6f6c69] mt-1">
                Switch the input type to see how a Decider and a Recognizer behave differently.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setInputMode('valid')}
                className={`px-5 py-3 rounded-[15px] text-[15px] font-semibold transition-colors cursor-pointer ${
                  isValid
                    ? 'bg-[#ebf5f0] text-[#25221e]'
                    : 'bg-[#f9f7f6] text-[#6f6c69] hover:text-[#25221e]'
                }`}
              >
                Valid Input (w ∈ L)
              </button>
              <button
                type="button"
                onClick={() => setInputMode('invalid')}
                className={`px-5 py-3 rounded-[15px] text-[15px] font-semibold transition-colors cursor-pointer ${
                  !isValid
                    ? 'bg-[#ffefe5] text-[#25221e]'
                    : 'bg-[#f9f7f6] text-[#6f6c69] hover:text-[#25221e]'
                }`}
              >
                Invalid Input (w ∉ L)
              </button>
              <button
                type="button"
                onClick={replayTrace}
                className="px-3.5 py-2.5 rounded-[8px] bg-[#f0efef] text-[#25221e] text-[14px] font-semibold hover:bg-[#e4e4e4] transition-colors cursor-pointer"
                aria-label="Replay execution trace"
              >
                Replay
              </button>
            </div>
          </div>

          {/* Two side-by-side execution paths */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Decider Path */}
            <div className="bg-[#f9f7f6] rounded-[10px] p-5 border border-[#e4e4e4]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4
                    className="text-[18px] font-semibold text-[#25221e]"
                    style={{ fontFamily: "'Figtree', sans-serif" }}
                  >
                    Decider (Recursive)
                  </h4>
                  <p className="text-[13.5px] text-[#6f6c69]">
                    Guaranteed to halt on every input
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-[6px] text-[12px] font-semibold bg-[#f0f6df] text-[#4c7a45]">
                  Always Halts
                </span>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 flex-wrap sm:flex-nowrap">
                {/* Step 1 */}
                <div
                  className={`flex-1 min-w-[90px] rounded-[8px] px-3 py-2.5 border transition-all duration-300 ${
                    step >= 1
                      ? 'bg-[#ffffff] border-[#d8d7d6] text-[#25221e]'
                      : 'bg-[#f0efef] border-transparent text-[#6f6c69] opacity-50'
                  }`}
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6f6c69]">
                    Step 1
                  </div>
                  <div className="text-[14px] font-semibold mt-0.5">
                    {isValid ? 'Input w ∈ L' : 'Input w ∉ L'}
                  </div>
                </div>

                <span className="text-[#6f6c69] font-mono text-sm">→</span>

                {/* Step 2 */}
                <div
                  className={`flex-1 min-w-[100px] rounded-[8px] px-3 py-2.5 border transition-all duration-300 ${
                    step >= 2
                      ? 'bg-[#ffffff] border-[#d8d7d6] text-[#25221e]'
                      : 'bg-[#f0efef] border-transparent text-[#6f6c69] opacity-50'
                  }`}
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6f6c69]">
                    Step 2
                  </div>
                  <div className="text-[14px] font-semibold mt-0.5">
                    {isValid ? 'Verify Pattern' : 'Detect Mismatch'}
                  </div>
                </div>

                <span className="text-[#6f6c69] font-mono text-sm">→</span>

                {/* Step 3 */}
                <div
                  className={`flex-1 min-w-[110px] rounded-[8px] px-3 py-2.5 border transition-all duration-300 ${
                    step >= 3
                      ? isValid
                        ? 'bg-[#f0f6df] border-[#78a271] text-[#4c7a45]'
                        : 'bg-[#ffffff] border-[#25221e] text-[#25221e]'
                      : 'bg-[#f0efef] border-transparent text-[#6f6c69] opacity-50'
                  }`}
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider opacity-80">
                    Outcome
                  </div>
                  <div className="text-[14px] font-bold mt-0.5">
                    {isValid ? '✓ Halt & Accept' : '✕ Halt & Reject'}
                  </div>
                </div>
              </div>

              <p className="text-[14px] text-[#6f6c69] mt-4">
                {isValid
                  ? 'The decider verifies the structure of w in finite steps and halts in q_accept.'
                  : 'Even when w is invalid, the decider finishes checking and cleanly halts in q_reject.'}
              </p>
            </div>

            {/* Recognizer Path */}
            <div className="bg-[#f9f7f6] rounded-[10px] p-5 border border-[#e4e4e4]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4
                    className="text-[18px] font-semibold text-[#25221e]"
                    style={{ fontFamily: "'Figtree', sans-serif" }}
                  >
                    Recognizer (Recursively Enumerable)
                  </h4>
                  <p className="text-[13.5px] text-[#6f6c69]">
                    Only guaranteed to halt when w ∈ L
                  </p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-[6px] text-[12px] font-semibold ${
                    isValid
                      ? 'bg-[#f0f6df] text-[#4c7a45]'
                      : 'bg-[#fdf0e4] text-[#e87600]'
                  }`}
                >
                  {isValid ? 'Halts on Match' : 'May Loop ∞'}
                </span>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 flex-wrap sm:flex-nowrap">
                {/* Step 1 */}
                <div
                  className={`flex-1 min-w-[90px] rounded-[8px] px-3 py-2.5 border transition-all duration-300 ${
                    step >= 1
                      ? 'bg-[#ffffff] border-[#d8d7d6] text-[#25221e]'
                      : 'bg-[#f0efef] border-transparent text-[#6f6c69] opacity-50'
                  }`}
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6f6c69]">
                    Step 1
                  </div>
                  <div className="text-[14px] font-semibold mt-0.5">
                    {isValid ? 'Input w ∈ L' : 'Input w ∉ L'}
                  </div>
                </div>

                <span className="text-[#6f6c69] font-mono text-sm">→</span>

                {/* Step 2 */}
                <div
                  className={`flex-1 min-w-[100px] rounded-[8px] px-3 py-2.5 border transition-all duration-300 ${
                    step >= 2
                      ? 'bg-[#ffffff] border-[#d8d7d6] text-[#25221e]'
                      : 'bg-[#f0efef] border-transparent text-[#6f6c69] opacity-50'
                  }`}
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6f6c69]">
                    Step 2
                  </div>
                  <div className="text-[14px] font-semibold mt-0.5">
                    Simulate / Search
                  </div>
                </div>

                <span className="text-[#6f6c69] font-mono text-sm">→</span>

                {/* Step 3 */}
                <div
                  className={`flex-1 min-w-[115px] rounded-[8px] px-3 py-2.5 border transition-all duration-300 ${
                    step >= 3
                      ? isValid
                        ? 'bg-[#f0f6df] border-[#78a271] text-[#4c7a45]'
                        : 'bg-[#fdf0e4] border-[#e87600] text-[#e87600]'
                      : 'bg-[#f0efef] border-transparent text-[#6f6c69] opacity-50'
                  }`}
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider opacity-80">
                    Outcome
                  </div>
                  <div className="text-[14px] font-bold mt-0.5 flex items-center gap-1.5">
                    {isValid ? (
                      '✓ Halt & Accept'
                    ) : (
                      <>
                        <svg
                          className={`w-4 h-4 shrink-0 ${step >= 3 ? 'animate-spin' : ''}`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            d="M12 3a9 9 0 1 0 9 9"
                          />
                        </svg>
                        <span>Loops Forever</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <p className="text-[14px] text-[#6f6c69] mt-4">
                {isValid
                  ? 'Because w is in L, the recognizer eventually discovers a valid witness and halts in q_accept.'
                  : 'Because w is not in L, the search never succeeds—the machine may spin forever without ever returning "Reject".'}
              </p>
            </div>
          </div>
        </div>

        {/* 3. Side-by-side Comparison Table & Visual Flow */}
        <div className="bg-[#ffffff] border border-[#e4e4e4] rounded-[10px] overflow-hidden mb-10">
          <div className="px-6 py-5 border-b border-[#e4e4e4] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3
              className="text-[22px] font-semibold text-[#25221e]"
              style={{ fontFamily: "'Figtree', sans-serif" }}
            >
              Decidable vs. Recognizable Languages
            </h3>
            <span className="text-[13.5px] text-[#6f6c69]">
              Every decidable language is recognizable, but not vice versa.
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#f9f7f6] border-b border-[#e4e4e4]">
                  <th className="py-3.5 px-6 text-[13px] font-semibold uppercase tracking-wider text-[#6f6c69] w-[26%]">
                    Property
                  </th>
                  <th className="py-3.5 px-6 text-[14.5px] font-semibold text-[#4c7a45] w-[37%]">
                    Decidable (Recursive)
                  </th>
                  <th className="py-3.5 px-6 text-[14.5px] font-semibold text-[#e87600] w-[37%]">
                    Recognizable (Recursively Enumerable)
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.property}
                    className="border-b last:border-b-0 border-[#e4e4e4]"
                  >
                    <td className="py-4 px-6 text-[14.5px] font-semibold text-[#25221e]">
                      {row.property}
                    </td>
                    <td className="py-4 px-6 text-[14.5px] text-[#6f6c69]">
                      {row.decidable}
                    </td>
                    <td className="py-4 px-6 text-[14.5px] text-[#6f6c69]">
                      {row.recognizable}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. Halting Problem Callout (security-note style on #fff6f0 canvas-peach) */}
        <div className="bg-[#fff6f0] rounded-[10px] p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-4 border border-[#ffefe5]">
          <div className="w-10 h-10 rounded-full bg-[#fdf0e4] text-[#e87600] flex items-center justify-center shrink-0 font-bold text-[18px]">
            !
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
              <h4
                className="text-[19px] font-semibold text-[#25221e]"
                style={{ fontFamily: "'Figtree', sans-serif" }}
              >
                The Halting Problem: Recognizable, yet Undecidable
              </h4>
              <span className="px-2 py-0.5 rounded-[6px] text-[11px] font-bold uppercase tracking-[1.1px] bg-[#fdf0e4] text-[#e87600]">
                Undecidable
              </span>
            </div>
            <p className="text-[15.5px] leading-[1.65] text-[#6f6c69]">
              Can you write a single program that takes <em>any</em> Turing Machine{' '}
              <code className="font-mono text-[#25221e] text-[14px]">M</code> and input{' '}
              <code className="font-mono text-[#25221e] text-[14px]">w</code> and always
              tells you whether <code className="font-mono text-[#25221e] text-[14px]">M</code>{' '}
              will halt or loop forever? In 1936, Alan Turing proved the answer is{' '}
              <strong className="text-[#25221e] font-semibold">no</strong>. You can
              build a <em>Recognizer</em> that simulates{' '}
              <code className="font-mono text-[#25221e] text-[14px]">M(w)</code> and
              accepts if it halts—but if it loops forever, the simulator loops forever too.
              No general Decider can exist.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
