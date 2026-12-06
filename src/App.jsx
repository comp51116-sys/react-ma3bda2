import { useState } from "react";
import Header from "./components/Header.jsx";
import SeriesList from "./components/SeriesList.jsx";
import { platform, series } from "./data/series.js";

function App() {
  const [onlyRunning, setOnlyRunning] = useState(false);
  const [sortByYear, setSortByYear] = useState(false);
  // Saved series live here (not in SeriesCard), so they survive cards being hidden by the filter
  const [savedIds, setSavedIds] = useState([]);

  const toggleSave = id =>
    setSavedIds(
      savedIds.includes(id) ? savedIds.filter(savedId => savedId !== id) : [...savedIds, id]
    );

  // The visible list is computed from the button state on every render (not stored in state)
  const filtered = onlyRunning ? series.filter(show => !show.ended) : series;
  const visible = sortByYear
    ? [...filtered].sort((a, b) => a.startYear - b.startYear)
    : filtered;

  return (
    <>
      <Header platform={platform} count={series.length} savedCount={savedIds.length} />
      <main className="page">
        <div className="toolbar">
          <button
            className={onlyRunning ? "btn btn--active" : "btn"}
            onClick={() => setOnlyRunning(!onlyRunning)}
          >
            רק סדרות משודרות
          </button>
          <button
            className={sortByYear ? "btn btn--active" : "btn"}
            onClick={() => setSortByYear(!sortByYear)}
          >
            מיון לפי שנה
          </button>
        </div>
        <h2 className="page__title">הסדרות ({visible.length})</h2>
        <SeriesList series={visible} savedIds={savedIds} onToggleSave={toggleSave} />
      </main>
    </>
  );
}

export default App;
