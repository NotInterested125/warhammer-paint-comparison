import PaintComparison from "./paint-comparison";
import RecipeSearch from "./recipe-search";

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
          <RecipeSearch />
        </div>
      </main>
    </>
  );
}
