import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  TURING_PRESETS,
  type MoveDirection,
  type TapeSymbol,
  type TransitionRule,
  type TuringPreset,
} from '../data/turingPresets';

type MachineStatus = 'start' | 'working' | 'accept' | 'reject';

interface MachineSnapshot {
  tape: Record<number, TapeSymbol>;
  head: number;
  currentState: string;
  stepCount: number;
  status: MachineStatus;
  lastFiredRuleId: string | null;
  lastActionSummary: string | null;
}

function buildInitialTape(input: string): Record<number, TapeSymbol> {
  const tape: Record<number, TapeSymbol> = {};
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === '0' || ch === '1') {
      tape[i] = ch;
    }
  }
  return tape;
}

function createInitialSnapshot(preset: TuringPreset, input: string): MachineSnapshot {
  return {
    tape: buildInitialTape(input),
    head: 0,
    currentState: preset.initialState,
    stepCount: 0,
    status: 'start',
    lastFiredRuleId: null,
    lastActionSummary: null,
  };
}

function extractTapeOutput(tape: Record<number, TapeSymbol>): string {
  const nonBlankIndices = Object.entries(tape)
    .filter(([, sym]) => sym === '0' || sym === '1')
    .map(([idx]) => Number(idx));

  if (nonBlankIndices.length === 0) return '(blank)';
  const min = Math.min(...nonBlankIndices);
  const max = Math.max(...nonBlankIndices);
  let out = '';
  for (let i = min; i <= max; i++) {
    out += tape[i] ?? '_';
  }
  return out;
}

const PRESET_TAB_STYLES: Record<TuringPreset['tint'], string> = {
  mint: 'bg-[#ebf5f0] text-[#25221e]',
  butter: 'bg-[#fff5db] text-[#25221e]',
  peach: 'bg-[#ffefe5] text-[#25221e]',
};

const COMPONENT_CARDS = [
  {
    number: '01',
    title: 'Infinite Tape',
    badge: '0 · 1 · _',
    badgeBg: 'bg-[#ebf5f0] text-[#25221e]',
    description:
      'An unbounded strip of discrete cells, each holding a 0, a 1, or a blank symbol (_). It serves as both input, scratchpad memory, and output.',
  },
  {
    number: '02',
    title: 'Read / Write Head',
    badge: 'L ← · → R',
    badgeBg: 'bg-[#fff5db] text-[#25221e]',
    description:
      'Positioned over a single tape cell at any moment. On each tick it reads the symbol underneath, writes a new symbol, and steps Left (L) or Right (R).',
  },
  {
    number: '03',
    title: 'State Register',
    badge: 'Start · Accept · Reject',
    badgeBg: 'bg-[#f0f6df] text-[#4c7a45]',
    description:
      'Tracks the machine’s current internal mode—from its initial Start state through intermediate working states until it halts in Accept or Reject.',
  },
  {
    number: '04',
    title: 'Transition Function',
    badge: 'δ(q, s) → (q′, s′, D)',
    badgeBg: 'bg-[#ffefe5] text-[#25221e]',
    description:
      'The finite rule table: given current state q and scanned symbol s, it specifies the next state q′, symbol to write s′, and head direction D.',
  },
];

export function SimulatorSection() {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(TURING_PRESETS[0].id);
  const preset = useMemo(
    () => TURING_PRESETS.find((p) => p.id === selectedPresetId) ?? TURING_PRESETS[0],
    [selectedPresetId]
  );

  const [inputValue, setInputValue] = useState<string>(preset.defaultInput);
  const [inputError, setInputError] = useState<string | null>(null);
  const [snapshot, setSnapshot] = useState<MachineSnapshot>(() =>
    createInitialSnapshot(preset, preset.defaultInput)
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedMs, setSpeedMs] = useState<number>(400);

  const tapeScrollRef = useRef<HTMLDivElement | null>(null);

  const resetMachine = useCallback(
    (targetPreset: TuringPreset, targetInput: string) => {
      setIsPlaying(false);
      setSnapshot(createInitialSnapshot(targetPreset, targetInput));
    },
    []
  );

  const handleSelectPreset = (nextPreset: TuringPreset) => {
    setSelectedPresetId(nextPreset.id);
    setInputValue(nextPreset.defaultInput);
    setInputError(null);
    resetMachine(nextPreset, nextPreset.defaultInput);
  };

  const handleInputChange = (raw: string) => {
    if (/[^01]/.test(raw)) {
      setInputError('Only binary characters (0 and 1) are allowed.');
      return;
    }
    setInputError(null);
    setInputValue(raw);
    resetMachine(preset, raw);
  };

  const handleApplyExample = (value: string) => {
    setInputError(null);
    setInputValue(value);
    resetMachine(preset, value);
  };

  const stepForward = useCallback(() => {
    setSnapshot((prev) => {
      if (prev.status === 'accept' || prev.status === 'reject') {
        return prev;
      }

      const currentSymbol: TapeSymbol = prev.tape[prev.head] ?? '_';
      const rule: TransitionRule | undefined = preset.rules.find(
        (r) => r.state === prev.currentState && r.read === currentSymbol
      );

      if (!rule) {
        return {
          ...prev,
          status: 'reject',
          lastFiredRuleId: null,
          lastActionSummary: `No rule for (${prev.currentState}, ${currentSymbol}) — halted in Reject`,
        };
      }

      const nextTape: Record<number, TapeSymbol> = {
        ...prev.tape,
        [prev.head]: rule.write,
      };
      const delta = rule.move === 'R' ? 1 : -1;
      const nextHead = prev.head + delta;
      const nextState = rule.nextState;

      let nextStatus: MachineStatus = 'working';
      if (preset.acceptStates.includes(nextState)) {
        nextStatus = 'accept';
      } else if (preset.rejectStates.includes(nextState)) {
        nextStatus = 'reject';
      }

      return {
        tape: nextTape,
        head: nextHead,
        currentState: nextState,
        stepCount: prev.stepCount + 1,
        status: nextStatus,
        lastFiredRuleId: rule.id,
        lastActionSummary: `δ(${rule.state}, ${rule.read}) → (${rule.nextState}, ${rule.write}, ${rule.move})`,
      };
    });
  }, [preset]);

  // Auto-stop playback when halted
  useEffect(() => {
    if (snapshot.status === 'accept' || snapshot.status === 'reject') {
      setIsPlaying(false);
    }
  }, [snapshot.status]);

  // Playback interval
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      stepForward();
    }, speedMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, speedMs, stepForward]);

  // Smooth horizontal-only scroll to keep the active Read/Write Head centered
  useEffect(() => {
    const container = tapeScrollRef.current;
    if (!container) return;
    const activeCell = container.querySelector<HTMLElement>(
      `[data-cell-index="${snapshot.head}"]`
    );
    if (!activeCell) return;

    const targetLeft =
      activeCell.offsetLeft - container.clientWidth / 2 + activeCell.offsetWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [snapshot.head, selectedPresetId]);

  const visibleIndices = useMemo(() => {
    const keys = Object.keys(snapshot.tape).map(Number);
    const minKey = keys.length > 0 ? Math.min(...keys) : 0;
    const maxKey = keys.length > 0 ? Math.max(...keys) : 0;
    const start = Math.min(-3, minKey - 2, snapshot.head - 4);
    const end = Math.max(10, maxKey + 2, snapshot.head + 4);
    const list: number[] = [];
    for (let i = start; i <= end; i++) {
      list.push(i);
    }
    return list;
  }, [snapshot.tape, snapshot.head]);

  const activeSymbol: TapeSymbol = snapshot.tape[snapshot.head] ?? '_';
  const nextMatchingRuleId = useMemo(() => {
    if (snapshot.status === 'accept' || snapshot.status === 'reject') return null;
    return (
      preset.rules.find(
        (r) => r.state === snapshot.currentState && r.read === activeSymbol
      )?.id ?? null
    );
  }, [preset.rules, snapshot.currentState, snapshot.status, activeSymbol]);

  const isHalted = snapshot.status === 'accept' || snapshot.status === 'reject';

  const statusBadge = useMemo(() => {
    switch (snapshot.status) {
      case 'start':
        return {
          label: 'Start',
          className: 'bg-[#f0efef] text-[#25221e]',
        };
      case 'working':
        return {
          label: 'Working',
          className: 'bg-[#fdf0e4] text-[#e87600]',
        };
      case 'accept':
        return {
          label: 'Accept',
          className: 'bg-[#f0f6df] text-[#4c7a45]',
        };
      case 'reject':
        return {
          label: 'Reject',
          className: 'bg-[#fdf0e4] text-[#e34432]',
        };
    }
  }, [snapshot.status]);

  const formatMove = (dir: MoveDirection) => (dir === 'R' ? 'R →' : '← L');

  return (
    <section
      id="simulator"
      className="bg-[#fefdfc] py-20 sm:py-28 px-4 sm:px-6 border-t border-[#e4e4e4]"
    >
      <div className="max-w-[1088px] mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-[17px] font-bold tracking-[0.17px] leading-[23.8px] text-[#6b9fa0] mb-3">
            How It Works
          </p>
          <h2 className="font-['Figtree',sans-serif] text-[32px] sm:text-[38px] font-semibold leading-[1.2] tracking-[-0.19px] text-[#25221e] mb-4">
            Four simple parts, infinite computation.
          </h2>
          <p className="text-[18px] sm:text-[20.5px] leading-[1.6] text-[#6f6c69]">
            A Turing Machine strips computing down to its bare essentials—an unbounded tape,
            a moving head, a state register, and a finite table of rules.
          </p>
        </div>

        {/* 1. Visual Component Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {COMPONENT_CARDS.map((card) => (
            <div
              key={card.number}
              className="bg-[#ffffff] border border-[#d8d7d6] rounded-[10px] p-5 shadow-[0_1px_0_rgba(37,34,30,0.04)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[12px] font-semibold text-[#6f6c69]">
                    {card.number}
                  </span>
                  <span
                    className={`font-mono text-[11.5px] font-medium px-2 py-0.5 rounded-[6px] ${card.badgeBg}`}
                  >
                    {card.badge}
                  </span>
                </div>
                <h3 className="font-['Figtree',sans-serif] text-[19px] font-semibold text-[#25221e] mb-2">
                  {card.title}
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[#6f6c69]">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 2. Interactive Turing Machine Simulator */}
        <div className="mb-6">
          <h3 className="font-['Figtree',sans-serif] text-[26px] sm:text-[31px] font-semibold tracking-[-0.62px] text-[#25221e] mb-2">
            Interactive Simulator
          </h3>
          <p className="text-[16px] text-[#6f6c69]">
            Choose a preset program, enter custom binary input, and watch every state transition live.
          </p>
        </div>

        {/* Preset Tabs (Pastel fills on selection, 15px corners, no outlines) */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6"
          role="tablist"
          aria-label="Turing Machine Presets"
        >
          {TURING_PRESETS.map((item) => {
            const isSelected = item.id === preset.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectPreset(item)}
                className={`text-left rounded-[15px] px-5 py-4 transition-colors cursor-pointer ${
                  isSelected
                    ? PRESET_TAB_STYLES[item.tint]
                    : 'bg-[#f9f7f6] text-[#25221e] hover:bg-[#f0efef]'
                }`}
              >
                <div className="font-['Figtree',sans-serif] text-[16px] font-semibold text-[#25221e]">
                  {item.name}
                </div>
                <div className="text-[13.5px] text-[#6f6c69] mt-0.5 leading-snug">
                  {item.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Simulator Card */}
        <div className="bg-[#ffffff] border border-[#d8d7d6] rounded-[10px] p-5 sm:p-7 shadow-[0_1px_0_rgba(37,34,30,0.04)]">
          {/* Top Status & Input Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#e4e4e4]">
            <div>
              <p className="text-[14.5px] text-[#6f6c69] max-w-xl">
                {preset.description}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <span className="text-[12.5px] font-medium text-[#6f6c69]">Examples:</span>
                {preset.exampleInputs.map((ex) => (
                  <button
                    key={ex.label}
                    type="button"
                    onClick={() => handleApplyExample(ex.value)}
                    className={`font-mono text-[12px] px-2.5 py-1 rounded-[6px] transition-colors cursor-pointer ${
                      inputValue === ex.value
                        ? 'bg-[#25221e] text-[#ffffff]'
                        : 'bg-[#f0efef] text-[#25221e] hover:bg-[#e4e4e4]'
                    }`}
                  >
                    {ex.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Status Badges */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div className="flex items-center gap-2 bg-[#f9f7f6] rounded-[8px] px-3 py-1.5">
                <span className="text-[12.5px] font-medium text-[#6f6c69]">Status</span>
                <span
                  data-testid="sim-status-badge"
                  className={`text-[12px] font-semibold px-2 py-0.5 rounded-[6px] ${statusBadge.className}`}
                >
                  {statusBadge.label}
                </span>
              </div>
              <div className="flex items-center gap-2 bg-[#f9f7f6] rounded-[8px] px-3 py-1.5">
                <span className="text-[12.5px] font-medium text-[#6f6c69]">State</span>
                <span
                  data-testid="sim-current-state"
                  className="font-mono text-[13px] font-semibold text-[#25221e]"
                >
                  {snapshot.currentState}
                </span>
              </div>
              <div className="flex items-center gap-2 bg-[#f9f7f6] rounded-[8px] px-3 py-1.5">
                <span className="text-[12.5px] font-medium text-[#6f6c69]">Steps</span>
                <span
                  data-testid="sim-step-count"
                  className="font-mono text-[13px] font-semibold text-[#25221e]"
                >
                  {snapshot.stepCount}
                </span>
              </div>
            </div>
          </div>

          {/* Tape Viewport */}
          <div className="py-6 border-b border-[#e4e4e4]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[13px] font-semibold text-[#25221e]">
                Infinite Tape
              </span>
              <span className="font-mono text-[12.5px] text-[#6f6c69]">
                Head at cell #{snapshot.head} · Reading{' '}
                <strong className="text-[#25221e]">{activeSymbol}</strong>
              </span>
            </div>

            <div
              ref={tapeScrollRef}
              className="relative overflow-x-auto pb-2 pt-10 px-4 bg-[#f9f7f6] rounded-[10px] border border-[#e4e4e4]"
            >
              <div className="inline-flex items-end gap-1.5 min-w-full justify-center">
                {visibleIndices.map((cellIndex) => {
                  const symbol: TapeSymbol = snapshot.tape[cellIndex] ?? '_';
                  const isHead = cellIndex === snapshot.head;
                  return (
                    <div
                      key={cellIndex}
                      data-cell-index={cellIndex}
                      className="relative flex flex-col items-center shrink-0"
                    >
                      {/* Animated Read/Write Head Indicator */}
                      {isHead && (
                        <div className="absolute -top-9 flex flex-col items-center pointer-events-none transition-all duration-200">
                          <span className="bg-[#e34432] text-[#ffffff] font-mono text-[11px] font-semibold px-2 py-0.5 rounded-[6px] whitespace-nowrap">
                            {snapshot.currentState}
                          </span>
                          <svg
                            width="10"
                            height="6"
                            viewBox="0 0 10 6"
                            fill="none"
                            aria-hidden="true"
                            className="text-[#e34432]"
                          >
                            <path d="M5 6L0 0H10L5 6Z" fill="currentColor" />
                          </svg>
                        </div>
                      )}

                      {/* Tape Cell */}
                      <div
                        className={`w-12 h-12 sm:w-13 sm:h-13 rounded-[8px] font-mono text-[18px] font-semibold flex items-center justify-center transition-all duration-150 ${
                          isHead
                            ? 'bg-[#ffffff] border-2 border-[#e34432] text-[#25221e] scale-105'
                            : symbol === '_'
                              ? 'bg-[#ffffff] border border-[#e4e4e4] text-[#6f6c69]/50'
                              : 'bg-[#ffffff] border border-[#d8d7d6] text-[#25221e]'
                        }`}
                      >
                        {symbol}
                      </div>

                      <span className="font-mono text-[10.5px] text-[#6f6c69] mt-1">
                        {cellIndex}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Last Fired Rule / Result Banner */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 min-h-[28px]">
              <div className="font-mono text-[12.5px] text-[#6f6c69]">
                {snapshot.lastActionSummary ? (
                  <span>
                    Last transition:{' '}
                    <span className="text-[#25221e] font-medium">
                      {snapshot.lastActionSummary}
                    </span>
                  </span>
                ) : (
                  <span>Ready to execute from initial state {preset.initialState}.</span>
                )}
              </div>

              {isHalted && (
                <div
                  data-testid="sim-halt-result"
                  className={`text-[13px] font-semibold px-3 py-1 rounded-[6px] ${
                    snapshot.status === 'accept'
                      ? 'bg-[#f0f6df] text-[#4c7a45]'
                      : 'bg-[#fdf0e4] text-[#e34432]'
                  }`}
                >
                  {snapshot.status === 'accept'
                    ? `Halted & Accepted — Tape: ${extractTapeOutput(snapshot.tape)}`
                    : 'Halted & Rejected'}
                </div>
              )}
            </div>
          </div>

          {/* Controls & Custom Input */}
          <div className="py-5 border-b border-[#e4e4e4] flex flex-col md:flex-row md:items-end justify-between gap-5">
            {/* Action Buttons + Speed */}
            <div className="flex flex-wrap items-center gap-2.5">
              {!isPlaying ? (
                <button
                  type="button"
                  disabled={isHalted}
                  onClick={() => setIsPlaying(true)}
                  className="h-[39px] px-4 rounded-[8px] bg-[#e34432] text-[#ffffff] text-[15px] font-semibold inline-flex items-center gap-2 hover:brightness-95 disabled:opacity-45 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
                    <path d="M1 1.5L11 7L1 12.5V1.5Z" />
                  </svg>
                  Play
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlaying(false)}
                  className="h-[39px] px-4 rounded-[8px] bg-[#e34432] text-[#ffffff] text-[15px] font-semibold inline-flex items-center gap-2 hover:brightness-95 transition cursor-pointer"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                    <rect x="1.5" y="1" width="3" height="10" rx="0.75" />
                    <rect x="7.5" y="1" width="3" height="10" rx="0.75" />
                  </svg>
                  Pause
                </button>
              )}

              <button
                type="button"
                disabled={isPlaying || isHalted}
                onClick={stepForward}
                className="h-[39px] px-3.5 rounded-[8px] bg-[#f0efef] text-[#25221e] text-[14.5px] font-semibold inline-flex items-center gap-1.5 hover:bg-[#e4e4e4] disabled:opacity-45 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Step Forward
              </button>

              <button
                type="button"
                onClick={() => resetMachine(preset, inputValue)}
                className="h-[39px] px-3.5 rounded-[8px] bg-[#f0efef] text-[#25221e] text-[14.5px] font-semibold inline-flex items-center gap-1.5 hover:bg-[#e4e4e4] transition cursor-pointer"
              >
                Reset
              </button>

              {/* Speed Slider */}
              <label className="flex items-center gap-2.5 ml-0 sm:ml-2 bg-[#f9f7f6] px-3 h-[39px] rounded-[8px]">
                <span className="text-[13px] font-medium text-[#6f6c69]">Speed</span>
                <input
                  type="range"
                  min={100}
                  max={1000}
                  step={50}
                  value={speedMs}
                  aria-label="Simulation speed in milliseconds"
                  onChange={(e) => setSpeedMs(Number(e.target.value))}
                  className="w-24 accent-[#e34432] cursor-pointer"
                />
                <span className="font-mono text-[12px] font-medium text-[#25221e] w-14 text-right">
                  {speedMs}ms
                </span>
              </label>
            </div>

            {/* Custom Binary Input */}
            <div className="flex flex-col">
              <label
                htmlFor="tm-binary-input"
                className="text-[12.5px] font-semibold text-[#25221e] mb-1"
              >
                Custom Binary Input (0 &amp; 1)
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="tm-binary-input"
                  type="text"
                  value={inputValue}
                  onChange={(e) => handleInputChange(e.target.value)}
                  placeholder="e.g. 1011 (or empty)"
                  maxLength={24}
                  className="h-[39px] w-52 sm:w-60 px-3 rounded-[8px] bg-[#f9f7f6] border border-[#d8d7d6] font-mono text-[14px] text-[#25221e] focus:outline-none focus:border-[#6b9fa0]"
                />
                {inputValue.length > 0 && (
                  <button
                    type="button"
                    onClick={() => handleApplyExample('')}
                    className="h-[39px] px-3 rounded-[8px] bg-[#f0efef] text-[#25221e] text-[13px] font-semibold hover:bg-[#e4e4e4] transition cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              {inputError && (
                <p className="text-[12px] text-[#e34432] mt-1">{inputError}</p>
              )}
            </div>
          </div>

          {/* Live-Highlighted Transition Table */}
          <div className="pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h4 className="font-['Figtree',sans-serif] text-[17px] font-semibold text-[#25221e]">
                Transition Table (δ)
              </h4>
              <div className="flex items-center gap-3 text-[12px] text-[#6f6c69]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ebf5f0] border border-[#78a271]" />
                  Just fired
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#fff5db] border border-[#e87600]" />
                  Next to fire
                </span>
              </div>
            </div>

            <div className="overflow-x-auto border border-[#e4e4e4] rounded-[10px]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#f9f7f6] border-b border-[#e4e4e4] text-[12px] font-semibold text-[#6f6c69] uppercase tracking-wider">
                    <th className="py-2.5 px-3">State (q)</th>
                    <th className="py-2.5 px-3">Read (s)</th>
                    <th className="py-2.5 px-3">Next (q′)</th>
                    <th className="py-2.5 px-3">Write (s′)</th>
                    <th className="py-2.5 px-3">Move (D)</th>
                    <th className="py-2.5 px-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e4e4e4] text-[13.5px]">
                  {preset.rules.map((rule) => {
                    const isFired = rule.id === snapshot.lastFiredRuleId;
                    const isNext = rule.id === nextMatchingRuleId;
                    let rowBg = 'bg-[#ffffff]';
                    if (isFired) rowBg = 'bg-[#ebf5f0]';
                    else if (isNext) rowBg = 'bg-[#fff5db]';

                    return (
                      <tr key={rule.id} className={`${rowBg} transition-colors`}>
                        <td className="py-2.5 px-3 font-mono font-semibold text-[#25221e]">
                          {rule.state}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-[#25221e]">
                          {rule.read}
                        </td>
                        <td className="py-2.5 px-3 font-mono font-semibold text-[#25221e]">
                          {rule.nextState}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-[#25221e]">
                          {rule.write}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-[#25221e]">
                          {formatMove(rule.move)}
                        </td>
                        <td className="py-2.5 px-3 text-[#6f6c69]">{rule.note}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
