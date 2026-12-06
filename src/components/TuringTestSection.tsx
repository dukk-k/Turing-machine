import { useState } from 'react';

type RespondentType = 'Human' | 'AI';

interface ChallengeSnippet {
  id: number;
  topic: string;
  interrogatorPrompt: string;
  respondentReply: string;
  answer: RespondentType;
  clue: string;
}

const CHALLENGE_SNIPPETS: ChallengeSnippet[] = [
  {
    id: 1,
    topic: 'Poetry & Arithmetic',
    interrogatorPrompt:
      'Write a two-line poem about a winter morning, and also multiply 34,957 × 70,764.',
    respondentReply:
      '"Frostlace patterns climb the quiet glass / While pale December shadows slowly pass." Also, 34,957 × 70,764 = 2,473,701,148.',
    answer: 'AI',
    clue: 'In his 1950 paper, Turing specifically noted that instant, exact multi-digit arithmetic paired with effortless verse is a classic machine tell—a human would pause, estimate, or reach for scratch paper.',
  },
  {
    id: 2,
    topic: 'Chess & Visualization',
    interrogatorPrompt:
      'Do you play chess? Suppose your opponent has K at K1, and you have K at K6 and R at QR1. What is your move?',
    respondentReply:
      'Ugh, I always mix up old descriptive notation—hang on. If my rook is on QR1... I think Rook to QR8 is checkmate? Unless I am picturing the board upside down again haha.',
    answer: 'Human',
    clue: 'Informal hesitation ("Ugh", "hang on"), self-doubt about notation, and conversational pacing ("haha") reflect how people actually think aloud when visualizing a problem.',
  },
  {
    id: 3,
    topic: 'Everyday Routine',
    interrogatorPrompt: 'What did you have for breakfast today, and why?',
    respondentReply:
      'I had oatmeal topped with sliced bananas and cinnamon because it provides steady complex carbohydrates and potassium to fuel a productive morning.',
    answer: 'AI',
    clue: 'Overly tidy, nutrition-textbook justification ("steady complex carbohydrates to fuel a productive morning") rather than a casual, lived-in human reason like "I was running late and grabbed whatever was left."',
  },
];

export function TuringTestSection() {
  const [guesses, setGuesses] = useState<Record<number, RespondentType>>({});

  const answeredCount = Object.keys(guesses).length;
  const correctCount = CHALLENGE_SNIPPETS.reduce((acc, item) => {
    return acc + (guesses[item.id] === item.answer ? 1 : 0);
  }, 0);

  const handleGuess = (id: number, choice: RespondentType) => {
    setGuesses((prev) => ({ ...prev, [id]: choice }));
  };

  const handleReset = () => {
    setGuesses({});
  };

  return (
    <section
      id="turing-test"
      className="py-20 md:py-28 px-4 sm:px-6 bg-[#fefdfc] border-t border-[#e4e4e4]"
    >
      <div className="max-w-[1088px] mx-auto">
        {/* Section Header */}
        <div className="max-w-[740px] mb-12">
          <p className="text-[17px] font-bold tracking-[0.17px] text-[#e34432] mb-3">
            The Imitation Game &amp; Machine Intelligence
          </p>
          <h2
            className="text-[32px] sm:text-[38px] font-semibold leading-[1.25] tracking-[-0.19px] text-[#25221e] mb-4"
            style={{ fontFamily: "'Figtree', sans-serif" }}
          >
            The Turing Test: Can machines think?
          </h2>
          <p className="text-[18px] leading-[1.7] text-[#6f6c69]">
            Fourteen years after formalizing computation, Alan Turing published his landmark
            1950 paper in <em>Mind</em>,{' '}
            <strong className="text-[#25221e] font-semibold">
              &ldquo;Computing Machinery and Intelligence.&rdquo;
            </strong>{' '}
            Rather than debating the philosophy of consciousness, he proposed a practical
            behavioral test called <em>The Imitation Game</em>.
          </p>
        </div>

        {/* Zilla Slab Italic Quote */}
        <blockquote className="bg-[#fff6f0] border border-[#ffefe5] rounded-[10px] px-6 sm:px-8 py-6 mb-14">
          <p
            className="text-[20px] sm:text-[22px] italic leading-[1.7] text-[#25221e] mb-2"
            style={{ fontFamily: "'Zilla Slab', Georgia, serif" }}
          >
            &ldquo;I propose to consider the question, &lsquo;Can machines think?&rsquo;
            ... We may hope that machines will eventually compete with men in all purely
            intellectual fields.&rdquo;
          </p>
          <footer className="text-[14.5px] font-medium text-[#6f6c69]">
            — Alan M. Turing, <em>Computing Machinery and Intelligence</em> (1950)
          </footer>
        </blockquote>

        {/* Clean Visual Diagram: How the Turing Test Works */}
        <div className="bg-[#ffffff] border border-[#d8d7d6] rounded-[10px] p-6 sm:p-8 mb-14">
          <div className="mb-6">
            <h3
              className="text-[22px] font-semibold text-[#25221e]"
              style={{ fontFamily: "'Figtree', sans-serif" }}
            >
              How the Imitation Game Works
            </h3>
            <p className="text-[15px] text-[#6f6c69] mt-1">
              A human interrogator (C) chats via text-only terminals with two hidden
              respondents—one human (B) and one machine (A). If C cannot reliably tell
              which is the machine, the machine passes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            {/* Interrogator C */}
            <div className="bg-[#fff5db] rounded-[15px] p-5 text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#ffffff] text-[#25221e] font-bold text-[15px] mb-3 border border-[#e4e4e4]">
                C
              </div>
              <h4
                className="text-[17px] font-semibold text-[#25221e]"
                style={{ fontFamily: "'Figtree', sans-serif" }}
              >
                Human Interrogator
              </h4>
              <p className="text-[13.5px] text-[#6f6c69] mt-1">
                Asks open-ended questions in natural language to uncover which
                respondent is human.
              </p>
            </div>

            {/* Text-Only Barrier */}
            <div className="flex flex-col items-center justify-center py-3 px-4">
              <div className="w-full border-t-2 border-dashed border-[#d8d7d6] relative flex items-center justify-center">
                <span className="bg-[#ffffff] px-3 py-1 rounded-[6px] border border-[#e4e4e4] text-[12px] font-semibold text-[#6f6c69] -mt-3.5">
                  Text-Only Channel (Hidden Wall)
                </span>
              </div>
              <p className="text-[13px] text-[#6f6c69] text-center mt-3">
                No voice, face, or physical appearance—only typed words.
              </p>
            </div>

            {/* Hidden Respondents A & B */}
            <div className="space-y-3">
              <div className="bg-[#ebf5f0] rounded-[15px] p-4 flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-full bg-[#ffffff] text-[#4c7a45] font-bold text-[14px] flex items-center justify-center shrink-0 border border-[#e4e4e4]">
                  B
                </div>
                <div>
                  <div
                    className="text-[15.5px] font-semibold text-[#25221e]"
                    style={{ fontFamily: "'Figtree', sans-serif" }}
                  >
                    Respondent B — Human
                  </div>
                  <div className="text-[13px] text-[#6f6c69]">
                    Tries to help the interrogator identify them.
                  </div>
                </div>
              </div>

              <div className="bg-[#ffefe5] rounded-[15px] p-4 flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-full bg-[#ffffff] text-[#e34432] font-bold text-[14px] flex items-center justify-center shrink-0 border border-[#e4e4e4]">
                  A
                </div>
                <div>
                  <div
                    className="text-[15.5px] font-semibold text-[#25221e]"
                    style={{ fontFamily: "'Figtree', sans-serif" }}
                  >
                    Respondent A — Machine
                  </div>
                  <div className="text-[13px] text-[#6f6c69]">
                    Tries to convince the interrogator it is human.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Mini Turing Test Challenge */}
        <div className="bg-[#ffffff] border border-[#d8d7d6] rounded-[10px] p-6 sm:p-8 mb-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-[#e4e4e4]">
            <div>
              <span className="inline-block text-[12px] font-bold uppercase tracking-[1.2px] text-[#e87600] bg-[#fdf0e4] px-2 py-0.5 rounded-[6px] mb-2">
                Mini Challenge
              </span>
              <h3
                className="text-[24px] font-semibold text-[#25221e]"
                style={{ fontFamily: "'Figtree', sans-serif" }}
              >
                Spot the Human vs. AI
              </h3>
              <p className="text-[15px] text-[#6f6c69] mt-1">
                Read each short Q&amp;A transcript and guess whether the respondent is
                Human or AI.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="px-4 py-2 rounded-[10px] bg-[#f9f7f6] border border-[#e4e4e4] text-[14.5px] font-semibold text-[#25221e]">
                Score:{' '}
                <span className="text-[#e34432]">
                  {correctCount} / {CHALLENGE_SNIPPETS.length}
                </span>
                <span className="text-[#6f6c69] font-normal ml-1.5">
                  ({answeredCount} answered)
                </span>
              </div>
              <button
                type="button"
                onClick={handleReset}
                disabled={answeredCount === 0}
                className="px-4 py-2 rounded-[8px] bg-[#f0efef] text-[#25221e] text-[14.5px] font-semibold hover:bg-[#e4e4e4] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {CHALLENGE_SNIPPETS.map((snippet) => {
              const userGuess = guesses[snippet.id];
              const isAnswered = userGuess !== undefined;
              const isCorrect = userGuess === snippet.answer;

              return (
                <div
                  key={snippet.id}
                  className="bg-[#f9f7f6] border border-[#e4e4e4] rounded-[10px] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[12px] font-bold uppercase tracking-wider text-[#6f6c69]">
                        Round {snippet.id} · {snippet.topic}
                      </span>
                      {isAnswered && (
                        <span
                          className={`px-2 py-0.5 rounded-[6px] text-[12px] font-semibold ${
                            isCorrect
                              ? 'bg-[#f0f6df] text-[#4c7a45]'
                              : 'bg-[#fdf0e4] text-[#e87600]'
                          }`}
                        >
                          {isCorrect ? 'Correct' : `Actual: ${snippet.answer}`}
                        </span>
                      )}
                    </div>

                    {/* Prompt */}
                    <div className="bg-[#ffffff] border border-[#e4e4e4] rounded-[8px] p-3 mb-3">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6f6c69] mb-1">
                        Interrogator
                      </div>
                      <p className="text-[13.5px] leading-[1.5] text-[#25221e]">
                        {snippet.interrogatorPrompt}
                      </p>
                    </div>

                    {/* Reply */}
                    <div className="bg-[#ffffff] border border-[#e4e4e4] rounded-[8px] p-3 mb-4">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6f6c69] mb-1">
                        Respondent
                      </div>
                      <p className="text-[13.5px] leading-[1.5] text-[#6f6c69]">
                        {snippet.respondentReply}
                      </p>
                    </div>
                  </div>

                  <div>
                    {/* Guess Buttons */}
                    <div className="grid grid-cols-2 gap-2.5 mb-3">
                      {(['Human', 'AI'] as const).map((option) => {
                        const selected = userGuess === option;
                        const activeFill =
                          option === 'Human' ? 'bg-[#ebf5f0]' : 'bg-[#ffefe5]';
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => handleGuess(snippet.id, option)}
                            className={`py-2.5 px-3 rounded-[15px] text-[14.5px] font-semibold transition-colors cursor-pointer ${
                              selected
                                ? `${activeFill} text-[#25221e]`
                                : 'bg-[#ffffff] text-[#6f6c69] hover:text-[#25221e]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>

                    {/* Instant Feedback */}
                    {isAnswered && (
                      <div
                        className={`rounded-[8px] p-3 text-[13px] leading-[1.55] ${
                          isCorrect
                            ? 'bg-[#f0f6df] text-[#4c7a45]'
                            : 'bg-[#fdf0e4] text-[#25221e]'
                        }`}
                      >
                        <strong className="font-semibold">
                          {isCorrect
                            ? `Spot on (${snippet.answer})!`
                            : `It was ${snippet.answer}.`}
                        </strong>{' '}
                        {snippet.clue}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {answeredCount === CHALLENGE_SNIPPETS.length && (
            <div className="mt-6 rounded-[10px] bg-[#fff5db] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-[15px] font-medium text-[#25221e]">
                {correctCount === 3
                  ? 'Perfect 3/3! You spotted every subtle tell—just as Turing hoped a sharp interrogator would.'
                  : `You scored ${correctCount}/3. Modern phrasing makes distinguishing human from machine surprisingly subtle!`}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 rounded-[8px] bg-[#ffffff] text-[#25221e] text-[14px] font-semibold hover:bg-[#f9f7f6] transition-colors shrink-0 cursor-pointer"
              >
                Play Again
              </button>
            </div>
          )}
        </div>

        {/* Modern Perspective & Critiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#ffffff] border border-[#d8d7d6] rounded-[10px] p-6 sm:p-7">
            <span className="inline-block text-[12px] font-bold uppercase tracking-[1.2px] text-[#6b9fa0] mb-2">
              Philosophical Critique
            </span>
            <h3
              className="text-[22px] font-semibold text-[#25221e] mb-3"
              style={{ fontFamily: "'Figtree', sans-serif" }}
            >
              John Searle&rsquo;s Chinese Room (1980)
            </h3>
            <p className="text-[15.5px] leading-[1.65] text-[#6f6c69]">
              Philosopher John Searle argued that passing the Turing Test proves{' '}
              <strong className="text-[#25221e] font-semibold">syntax</strong>, not{' '}
              <strong className="text-[#25221e] font-semibold">understanding</strong>.
              Imagine a person who speaks no Chinese locked in a room with a rulebook
              mapping Chinese characters to responses. To outsiders, the room passes the
              test—yet the person inside understands nothing.
            </p>
          </div>

          <div className="bg-[#ffffff] border border-[#d8d7d6] rounded-[10px] p-6 sm:p-7">
            <span className="inline-block text-[12px] font-bold uppercase tracking-[1.2px] text-[#e34432] mb-2">
              Today&rsquo;s Perspective
            </span>
            <h3
              className="text-[22px] font-semibold text-[#25221e] mb-3"
              style={{ fontFamily: "'Figtree', sans-serif" }}
            >
              The Turing Test in the Era of LLMs
            </h3>
            <p className="text-[15.5px] leading-[1.65] text-[#6f6c69]">
              Modern Large Language Models (LLMs) routinely pass casual conversational
              Turing Tests by predicting plausible human language. As a result, AI
              researchers now focus less on whether a model can{' '}
              <em>imitate</em> a human in chat, and more on{' '}
              <strong className="text-[#25221e] font-semibold">
                reasoning, truthfulness, grounding, and real-world agency
              </strong>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
