export type LoadMeasure = <T>(
  name: string,
  run: () => Promise<T> | T,
) => Promise<T>;

export const measureLoad: LoadMeasure = async (_name, run) => run();
