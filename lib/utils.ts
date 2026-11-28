/** Small deterministic tilt so cards look pinned by hand, with no hydration mismatch. */
export function tilt(i: number): string {
  const deg = [-1.2, 0.8, -0.5, 1.1, -0.9, 0.4][i % 6];
  return `rotate(${deg}deg)`;
}
