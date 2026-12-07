import { useMemo, useState } from 'react';
import { HelpCircle, RotateCcw, Sparkles, Wand2 } from 'lucide-react';

const MAX_NUMBER = 100;
const BIT_ORDER = [1, 4, 6, 2, 5, 0, 3] as const;
const BIT_COUNT = BIT_ORDER.length; // 2^0 .. 2^6 covers 1..100

function getNumbersForBit(bit: number): number[] {
  const mask = 1 << bit;
  const result: number[] = [];
  for (let n = 1; n <= MAX_NUMBER; n++) {
    if ((n & mask) !== 0) {
      result.push(n);
    }
  }
  return result;
}

export function MathMagicPuzzle() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [mask, setMask] = useState(0);
  const [showMath, setShowMath] = useState(false);

  const cards = useMemo(
    () => BIT_ORDER.map((bit) => getNumbersForBit(bit)),
    []
  );

  const isFinished = step >= BIT_COUNT;

  const handleAnswer = (present: boolean) => {
    if (present) {
      setMask((prev) => prev | (1 << BIT_ORDER[step]));
    }
    setStep((prev) => prev + 1);
  };

  const handleReset = () => {
    setStarted(false);
    setStep(0);
    setMask(0);
    setShowMath(false);
  };

  return (
    <div className="rounded-2xl border border-zinc-200/90 bg-white/90 p-6 shadow-sm dark:border-zinc-800/90 dark:bg-zinc-900/75">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Wand2 className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-semibold tracking-tight">Maths Magic: 7-Step Mind Reader</h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Think of any whole number from 1 to {MAX_NUMBER} and I&apos;ll guess it in {BIT_COUNT} Yes/No clicks.
            </p>
          </div>
        </div>

        {(started || isFinished) && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-xs text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        )}
      </div>

      {!started ? (
        <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 sm:flex-row sm:items-center dark:border-zinc-800/80 dark:bg-zinc-950/60">
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Pick a secret number between <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">1</span> and{' '}
            <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">{MAX_NUMBER}</span> in your head. Don&apos;t type it anywhere!
          </p>
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
          >
            <Sparkles className="h-4 w-4" />
            I&apos;ve Picked One
          </button>
        </div>
      ) : !isFinished ? (
        <div className="mt-5 space-y-4">
          {/* Progress */}
          <div className="flex items-center justify-between font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <span>
              Card {step + 1} of {BIT_COUNT}
            </span>
            <span>Is your number on this card?</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${((step + 1) / BIT_COUNT) * 100}%` }}
            />
          </div>

          {/* Number Grid */}
          <div className="grid grid-cols-8 gap-1.5 rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-3 sm:grid-cols-8 dark:border-zinc-800/80 dark:bg-zinc-950/60">
            {cards[step].map((num) => (
              <div
                key={num}
                className="flex h-8 items-center justify-center rounded-md border border-zinc-200/70 bg-white font-mono text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                {num}
              </div>
            ))}
          </div>

          {/* Yes / No Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleAnswer(true)}
              className="flex-1 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
            >
              Yes, it&apos;s here
            </button>
            <button
              type="button"
              onClick={() => handleAnswer(false)}
              className="flex-1 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-700"
            >
              No, not here
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          <div className="flex flex-col items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
            <span className="font-mono text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              {mask === 0 ? 'Wait a second...' : 'Your Secret Number Is'}
            </span>
            <div className="mt-2 font-mono text-4xl font-bold text-emerald-700 sm:text-5xl dark:text-emerald-300">
              {mask === 0 ? '0?' : mask}
            </div>
            {mask === 0 && (
              <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
                Looks like you clicked &ldquo;No&rdquo; on every card, so either you picked 0 or skipped one!
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Play Again
              </button>
              <button
                type="button"
                onClick={() => setShowMath((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                {showMath ? 'Hide the Math' : 'How the Math Works'}
              </button>
            </div>
          </div>

          {showMath && (
            <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-4 text-sm leading-relaxed text-zinc-600 dark:border-zinc-800/80 dark:bg-zinc-950/60 dark:text-zinc-300">
              Every integer from 1 to {MAX_NUMBER} has a unique 7-bit binary representation. Each card simply lists all numbers (up to {MAX_NUMBER}) whose corresponding bit (<span className="font-mono">1, 2, 4, 8, 16, 32, 64</span>) is <span className="font-mono">1</span>. Clicking &ldquo;Yes&rdquo; adds that card&apos;s power of 2, reconstructing your number bit by bit!
            </div>
          )}
        </div>
      )}
    </div>
  );
}
