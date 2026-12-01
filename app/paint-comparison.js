"use client";

import { useMemo, useRef, useState } from "react";
import { defaultPaintId, getPaintMatches, getPaints, isComparablePaint, paintRanges } from "./paint-catalog.mjs";

function PaintCard({ paint, selected = false, closest = false }) {
  return (
    <article className={selected ? "paint-card paint-card-selected" : "paint-card"}>
      <div className="paint-swatch" style={{ backgroundColor: paint.hex }} aria-hidden="true" />
      <div className="paint-card-copy">
        <h3>{paint.name}</h3>
        {paint.range !== "Tone Pro" && <p className="paint-range-name">{paint.range}</p>}
        <div className="paint-card-details">
          <span>{paint.hex}</span>
          {closest && <span className="closest-label">Closest swatch</span>}
        </div>
      </div>
    </article>
  );
}

function NoPaintMatches({ paint, targetRange }) {
  const targetLabel = paintRanges[targetRange];
  let reason = `Paintdex has no compatible ${targetLabel} swatches for this paint.`;

  if (!isComparablePaint(paint)) {
    reason = `Paintdex lists this product as ${paint.range} (${paint.type}). Matching is limited to opaque Base, Layer, and Tone Pro paints.`;
  } else if (paint.metallic === true) {
    reason = `This paint has a metallic finish. Paintdex has no compatible metallic ${targetLabel} paints.`;
  }

  return (
    <div className="match-empty">
      <p>No direct {targetLabel} equivalent</p>
      <span>{reason}</span>
    </div>
  );
}

export default function PaintComparison() {
  const [range, setRange] = useState("traditional");
  const [selectedId, setSelectedId] = useState(defaultPaintId);
  const [search, setSearch] = useState("");
  const paintList = useRef(null);

  const paints = getPaints(range);
  const selectedPaint = paints.find((paint) => paint.id === selectedId);
  const matches = useMemo(() => getPaintMatches(selectedId), [selectedId]);
  const targetRange = range === "traditional" ? "tonePro" : "traditional";
  const matchCount = `${matches.length} ${matches.length === 1 ? "match" : "matches"}`;
  const searchTerm = search.trim().toLowerCase();
  const filteredPaints = paints.filter((paint) => `${paint.name} ${paint.range}`.toLowerCase().includes(searchTerm));

  function changeRange(nextRange) {
    const nextPaint = matches[0] ?? getPaints(nextRange).find(isComparablePaint);
    setRange(nextRange);
    setSelectedId(nextPaint.id);
    setSearch("");
  }

  function updateSearch(event) {
    setSearch(event.target.value);
    paintList.current?.scrollTo({ top: 0 });
  }

  return (
    <section className="comparison" id="comparison" aria-labelledby="comparison-title">
      <div className="paint-picker">
        <h2 id="comparison-title">Compare paints</h2>

        <fieldset className="range-field">
          <legend>Starting paint range</legend>
          <div className="range-options">
            {Object.entries(paintRanges).map(([key, label]) => (
              <label className="range-option" key={key}>
                <input
                  className="sr-only"
                  type="radio"
                  name="paint-range"
                  checked={range === key}
                  onChange={() => changeRange(key)}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="search-label" htmlFor="paint-search">Search by paint name</label>
        <div className="search-field">
          <span className="search-icon" aria-hidden="true" />
          <input
            autoComplete="off"
            id="paint-search"
            type="search"
            placeholder="Enter a paint name"
            spellCheck={false}
            value={search}
            onChange={updateSearch}
          />
        </div>

        {filteredPaints.length > 0 ? (
          <ul className="paint-options" key={range} ref={paintList} aria-label={`${paintRanges[range]} paints`}>
            {filteredPaints.map((paint) => (
              <li key={paint.id}>
                <button
                  type="button"
                  className="paint-option"
                  aria-pressed={selectedId === paint.id}
                  onClick={() => setSelectedId(paint.id)}
                >
                  <span className="mini-swatch" style={{ backgroundColor: paint.hex }} aria-hidden="true" />
                  <span className="paint-option-copy">
                    <span>{paint.name}</span>
                    {range === "traditional" && <span className="paint-range-name">{paint.range}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="search-empty" role="status">No paints found. Try a different name.</p>
        )}
      </div>

      <div className="paint-results">
        <div className="results-heading">
          <h2>Color comparison</h2>
          <p>Approximate digital color similarities</p>
        </div>

        <div className="comparison-grid">
          <p className="group-label">Selected · {paintRanges[range]}</p>
          <div className="matches-heading">
            <p className="group-label">{paintRanges[targetRange]} matches</p>
            <span className="match-count" role="status">
              <span aria-hidden="true">{matchCount}</span>
              <span className="sr-only">{matchCount} for {selectedPaint.name} in {paintRanges[targetRange]}.</span>
            </span>
          </div>
          <div className="selected-group">
            <PaintCard paint={selectedPaint} selected />
          </div>
          <div className="matches-group">
            {matches.length > 0 ? (
              <div className="match-grid">
                {matches.map((paint, index) => (
                  <PaintCard key={paint.id} paint={paint} closest={index === 0 && matches.length > 1} />
                ))}
              </div>
            ) : (
              <NoPaintMatches paint={selectedPaint} targetRange={targetRange} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
