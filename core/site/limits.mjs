// How many calculations may go on side by side: no more than this computer has cores for, and four at most
import os from 'node:os';
export const limits = () => ({ threads: Math.max(1, Math.min(4, os.availableParallelism() - 1)) });
