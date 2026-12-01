import PaintComparison from "./paint-comparison";

export default function Home() {
  return (
    <>
      <header className="site-header" id="top">
        <div className="shell header-inner">
          <a className="wordmark" href="#top">
            <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
            Paint Bench
          </a>
          <nav className="site-nav" aria-label="Page sections">
            <a href="#comparison">Compare paints</a>
            <a href="#recipes">Recipe search</a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="hero" aria-labelledby="page-title">
          <div className="shell hero-inner">
            <div className="hero-copy">
              <a className="source-label" href="/paintdex-notices.txt">Paintdex data credits and licenses</a>
              <h1 id="page-title">Warhammer paint comparison</h1>
              <p>Find similar colors across Traditional Warhammer and Tone Pro paints.</p>
            </div>
            <div className="palette-art" aria-hidden="true">
              <span className="palette-card palette-card-moss" />
              <span className="palette-card palette-card-clay" />
              <span className="palette-card palette-card-ochre" />
            </div>
          </div>
        </section>

        <div className="shell page-content">
          <PaintComparison />

          <section className="recipe-panel" id="recipes" aria-labelledby="recipes-title">
            <span className="recipe-icon" aria-hidden="true"><i /></span>
            <div>
              <h2 id="recipes-title">Painting recipe search</h2>
              <p>Planned search by faction, model, or finished color, using only ’Eavy Archive after accuracy and reuse permissions are confirmed.</p>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
