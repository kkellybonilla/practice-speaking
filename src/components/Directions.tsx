// Directions at the top of the practice screen, like the directions on a worksheet.
// Rules (from testing with the learner): every sentence stands alone and names the exact
// thing; one wrapping paragraph, never one sentence per line; buttons shown as pictures.
import type { LiveVolume, Mode } from "../lib/types";
import { PlayIcon, StopIcon } from "./Icons";

function ButtonPicture({ kind }: { kind: "start" | "next" | "done" }) {
  return (
    <span className="btn-pic" aria-hidden>
      {kind === "done" ? (
        <>
          Done <StopIcon />
        </>
      ) : (
        <>
          {kind === "start" ? "Start" : "Next"} <PlayIcon />
        </>
      )}
    </span>
  );
}

function volumeSentence(mode: Mode, liveVolume: LiveVolume): string {
  const as = mode === "qa" ? "As you answer" : "As you read";
  if (liveVolume === "meter") {
    return `${as}, the green bar on the right shows your volume level. Speak loud enough for the green bar to reach the dashed target line. `;
  }
  if (liveVolume === "calm") {
    return `${as}, the edge of the screen turns green when your volume level reaches the target. `;
  }
  return "";
}

/** The directions as plain text, for screen readers and tests. */
export function directionsText(mode: Mode, liveVolume: LiveVolume): string {
  const lead = "Click Start to practice speaking.";
  const what =
    mode === "qa"
      ? "When you click Start, practice speaking by answering each question out loud, in your own words. "
      : "When you click Start, practice speaking by reading your sentences out loud. ";
  const end =
    mode === "qa"
      ? "When you finish answering a question, click Next. When you finish answering the last question, click Done."
      : "When you finish reading your sentences, click Done.";
  return `${lead} ${what}${volumeSentence(mode, liveVolume)}${end}`;
}

export function Directions({ mode, liveVolume }: { mode: Mode; liveVolume: LiveVolume }) {
  return (
    <div className="directions" aria-label={directionsText(mode, liveVolume)}>
      <p className="dir-lead" aria-hidden>
        Click <ButtonPicture kind="start" /> to practice speaking.
      </p>
      <p className="dir-body" aria-hidden>
        {mode === "qa"
          ? "When you click Start, practice speaking by answering each question out loud, in your own words. "
          : "When you click Start, practice speaking by reading your sentences out loud. "}
        {volumeSentence(mode, liveVolume)}
        {mode === "qa" ? (
          <>
            When you finish answering a question, click <ButtonPicture kind="next" />. When you finish answering the last
            question, click <ButtonPicture kind="done" />.
          </>
        ) : (
          <>
            When you finish reading your sentences, click <ButtonPicture kind="done" />.
          </>
        )}
      </p>
    </div>
  );
}
