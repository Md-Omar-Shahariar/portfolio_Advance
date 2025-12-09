"use client";

import { useEffect, useRef, useState } from "react";

type Bar = { value: number; active?: boolean };

const createRandomArray = (length = 16) =>
  Array.from({ length }, () => ({ value: Math.floor(Math.random() * 90) + 10, active: false }));

function mergeSortWithSteps(input: Bar[]): Bar[][] {
  const steps: Bar[][] = [];

  const merge = (arr: Bar[], left: number, mid: number, right: number) => {
    const leftPart = arr.slice(left, mid + 1);
    const rightPart = arr.slice(mid + 1, right + 1);
    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftPart.length && j < rightPart.length) {
      if (leftPart[i].value <= rightPart[j].value) {
        arr[k] = { ...leftPart[i], active: true };
        i++;
      } else {
        arr[k] = { ...rightPart[j], active: true };
        j++;
      }
      steps.push(arr.map((b, idx) => ({ ...b, active: idx === k })));
      k++;
    }

    while (i < leftPart.length) {
      arr[k] = { ...leftPart[i], active: true };
      steps.push(arr.map((b, idx) => ({ ...b, active: idx === k })));
      i++;
      k++;
    }
    while (j < rightPart.length) {
      arr[k] = { ...rightPart[j], active: true };
      steps.push(arr.map((b, idx) => ({ ...b, active: idx === k })));
      j++;
      k++;
    }
  };

  const divide = (arr: Bar[], left: number, right: number) => {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    divide(arr, left, mid);
    divide(arr, mid + 1, right);
    merge(arr, left, mid, right);
  };

  const working = input.map((b) => ({ ...b }));
  divide(working, 0, working.length - 1);
  steps.push(working.map((b) => ({ ...b, active: false })));
  return steps;
}

export default function MergeSortVisualizer() {
  const [bars, setBars] = useState<Bar[]>(() => createRandomArray());
  const [steps, setSteps] = useState<Bar[][]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(120);
  const stepIndex = useRef(0);

  useEffect(() => {
    if (!isPlaying || steps.length === 0) return;
    const timer = setTimeout(() => {
      if (stepIndex.current >= steps.length) {
        setIsPlaying(false);
        return;
      }
      setBars(steps[stepIndex.current]);
      stepIndex.current += 1;
    }, speed);
    return () => clearTimeout(timer);
  }, [isPlaying, steps, speed]);

  const reset = () => {
    setBars(createRandomArray());
    setSteps([]);
    stepIndex.current = 0;
    setIsPlaying(false);
  };

  const start = () => {
    const computed = mergeSortWithSteps(bars);
    setSteps(computed);
    stepIndex.current = 0;
    if (computed.length > 0) {
      setBars(computed[0]);
    }
    setIsPlaying(true);
  };

  return (
    <div className="glass rounded-3xl p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Algorithms</p>
          <h2 className="text-2xl font-semibold text-white">Merge sort visualized</h2>
        </div>
        <div className="flex items-center gap-3">
          <label className="text-sm text-slate-200">
            Speed
            <input
              type="range"
              min={40}
              max={300}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="ml-2 align-middle"
            />
          </label>
          <button
            onClick={start}
            disabled={isPlaying}
            className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition enabled:hover:-translate-y-0.5 disabled:opacity-60"
          >
            Play
          </button>
          <button
            onClick={reset}
            className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white transition hover:border-white/40"
          >
            Reset
          </button>
        </div>
      </div>
      <div className="mt-8 grid grid-rows-1 gap-2 rounded-2xl border border-white/10 bg-black/40 p-6">
        <div className="flex items-end gap-2">
          {bars.map((bar, idx) => (
            <div key={idx} className="flex-1 rounded-t-md bg-gradient-to-t from-purple-900 to-cyan-500" style={{ height: `${bar.value}%`, opacity: bar.active ? 1 : 0.7 }}>
              <div className="text-center text-[10px] text-white mix-blend-screen">{bar.value}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-300">Each bar is highlighted as merges happen, giving a sense of the divide-and-conquer flow.</p>
      </div>
    </div>
  );
}
