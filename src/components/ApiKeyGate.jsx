import { useState } from "react";

export default function ApiKeyGate({ onSubmit }) {
  const [value, setValue] = useState("");

  return (
    <div className="gate">
      <div className="gate-card">
        <h1 className="marquee-title">Now Screening</h1>
        <p className="gate-copy">
          This app talks directly to The Movie Database (TMDB) from your
          browser, so it needs a free API key to fetch posters, ratings, and
          synopses.
        </p>
        <ol className="gate-steps">
          <li>Create a free account at themoviedb.org</li>
          <li>Open Settings → API and copy your "API Key (v3 auth)"</li>
          <li>
            Paste it below, or put it in a <code>.env</code> file as{" "}
            <code>VITE_TMDB_API_KEY</code> so you don't have to re-enter it
          </li>
        </ol>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (value.trim()) onSubmit(value.trim());
          }}
        >
          <input
            type="text"
            placeholder="Paste your TMDB API key"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="gate-input"
            autoFocus
          />
          <button type="submit" className="gate-submit">
            Enter theater
          </button>
        </form>
      </div>
    </div>
  );
}
