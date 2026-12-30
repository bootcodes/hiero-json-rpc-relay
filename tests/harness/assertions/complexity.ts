// SPDX-License-Identifier: Apache-2.0

/**
 * How much slower `measure` gets when its input grows 4×: the ratio of the fastest of `runs` timings at
 * `4 * size` to the fastest at `size`. ≈4 for linear work, ≈16 for quadratic work. A ratio, unlike an
 * absolute duration, does not depend on how fast the machine is or on coverage instrumentation, and
 * keeping the fastest run filters out GC pauses and scheduler noise. Only `measure` is timed.
 */
export const growthRatioFor4xInput = <T>(
  size: number,
  setup: (size: number) => T,
  measure: (input: T) => void,
  runs = 3,
): number => {
  const fastestMs = (n: number): number => {
    let fastest = Infinity;
    for (let run = 0; run < runs; run++) {
      const input = setup(n);
      const start = performance.now();
      measure(input);
      fastest = Math.min(fastest, performance.now() - start);
    }
    return fastest;
  };
  return fastestMs(4 * size) / fastestMs(size);
};
