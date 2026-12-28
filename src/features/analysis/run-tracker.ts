export function createRunTracker() {
  let currentRun = 0;

  return {
    start() {
      const run = ++currentRun;

      return () => run === currentRun;
    },

    cancel() {
      currentRun++;
    },
  };
}
