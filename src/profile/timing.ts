export const startTimer = () => {
  const started = performance.now();
  return () => Math.round(performance.now() - started);
};

export const minuteOf = (ms: number) => Math.floor(ms / 60_000);
