import { useMemo, useState } from "react";
import { GearIcon, PlayIcon } from "../components/Icons";
import { go } from "../lib/route";
import { STARTER_ID, ensureStarterScript } from "../lib/starter";
import { loadScripts, loadSettings, sortScripts } from "../lib/storage";

const SEARCH_AFTER = 8;

export function Home() {
  const settings = useMemo(loadSettings, []);
  // The big button practices the preloaded script, so it always has words ready.
  const scripts = useMemo(() => sortScripts(loadScripts()).filter((s) => s.id !== STARTER_ID), []);
  const name = settings.learnerName.trim();
  const [query, setQuery] = useState("");
  const showSearch = scripts.length > SEARCH_AFTER;
  const shown = showSearch
    ? scripts.filter((s) => s.name.toLowerCase().includes(query.trim().toLowerCase()))
    : scripts;

  const practiceStarter = () => {
    const starter = ensureStarterScript(settings);
    go({ name: "practice", id: starter.id });
  };

  return (
    <div className="screen">
      <div className="topbar">
        <span />
        <button
          type="button"
          className="gear"
          aria-label="Coach settings"
          title="Coach settings"
          onClick={() => go({ name: "coach" })}
        >
          <GearIcon />
        </button>
      </div>

      <main className="main home-main">
        <h1 className="greeting">{name ? `Hi ${name}!` : "Hi!"}</h1>

        <div className="cta-wrap">
          <button type="button" className="cta sk" onClick={practiceStarter}>
            Practice speaking <PlayIcon />
          </button>
        </div>

        <section className="else" aria-labelledby="else-heading">
          <h2 id="else-heading">Want to practice speaking something else?</h2>
          {showSearch && (
            <input
              id="search"
              className="search sk"
              type="search"
              placeholder="Search"
              aria-label="Search what you practiced before"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          )}
          <ul className="script-list">
            <li>
              <button type="button" className="new-row sk dashed" onClick={() => go({ name: "script", id: "new" })}>
                + Practice something new
              </button>
            </li>
            {shown.map((s) => (
              <li key={s.id} className="script-row sk">
                <span className="script-name">{s.name.trim() || "Untitled"}</span>
                <button type="button" className="btn small" onClick={() => go({ name: "script", id: s.id })}>
                  Edit
                </button>
                <button type="button" className="btn small primary" onClick={() => go({ name: "practice", id: s.id })}>
                  Practice <PlayIcon />
                </button>
              </li>
            ))}
            {showSearch && shown.length === 0 && <li className="muted">Nothing has that name.</li>}
          </ul>
        </section>
      </main>
    </div>
  );
}
