// The preloaded script behind the big "Practice speaking" button on Home.
// This is a personal tool for one learner, so the sentences are built in and need no setup.
// The coach can still replace them in the coach settings.
import { getScript, upsertScript } from "./storage";
import type { Script, Settings } from "./types";

export const STARTER_ID = "starter";
export const STARTER_NAME = "About me";

/** The built-in sentences, used unless the coach writes their own. */
export function defaultStarterText(learnerName: string): string {
  const name = learnerName.trim();
  return [
    name ? `Hi, my name is ${name}.` : "Hi everyone.",
    "I like learning about math and science.",
    "My favorite sport is football.",
    "Thank you for listening.",
  ].join("\n");
}

export function starterText(settings: Settings): string {
  return settings.starterText.trim() ? settings.starterText : defaultStarterText(settings.learnerName);
}

/** Creates or refreshes the starter script, so the big button always has something to practice. */
export function ensureStarterScript(settings: Settings): Script {
  const existing = getScript(STARTER_ID);
  const text = starterText(settings);
  const now = Date.now();
  const script: Script = existing
    ? { ...existing, mode: "script", text, updatedAt: existing.text === text ? existing.updatedAt : now }
    : { id: STARTER_ID, name: STARTER_NAME, mode: "script", text, qa: [{ q: "", a: "" }], createdAt: now, updatedAt: now };
  upsertScript(script);
  return script;
}
