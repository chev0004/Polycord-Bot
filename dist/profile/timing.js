export const startTimer = () => {
    const started = performance.now();
    return () => Math.round(performance.now() - started);
};
