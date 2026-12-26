// Our tools step behind whatever the person does on this laptop (core/skill/cpu/SKILL.md). Loaded by paths.mjs, lock.mjs and the tests, so every tool of ours has it; what a tool starts gets the same place from Windows.
// Eleven sessions with a dozen small jobs each stood in one line with the game the person was playing, and it lost one picture in four (2026-12-26). Below normal costs a job nothing while a core is free.
import os from 'node:os'; const { PRIORITY_BELOW_NORMAL: LOW, PRIORITY_NORMAL: NORMAL } = os.constants.priority;
const to = p => { try { os.setPriority(0, p); } catch { /* not ours to say */ } };
/** for a server the person's own page is fed by */ export const front = () => to(NORMAL);
/** another process of ours: a browser's graphics process puts itself above everybody */ export const lower = pid => { try { if (os.getPriority(pid) < LOW) os.setPriority(pid, LOW); return true; } catch { return false; } };
/* what the person waits for himself (lock.mjs) stands beside him */ if (!process.env.GOOSE_FIRST) try { if (os.getPriority() < LOW) to(LOW); } catch { /* without */ }
