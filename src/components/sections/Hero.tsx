export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-line" aria-hidden="true" />
            WEB DEVELOPER
          </p>
          <div className="hero__headline-frame">
            <div className="hero__circles" aria-hidden="true">
              <span className="hero__circle hero__circle--left-outline" />
              <span className="hero__circle hero__circle--left-solid" />
              <span className="hero__circle hero__circle--right-outline" />
              <span className="hero__circle hero__circle--right-solid" />
            </div>
            <h1 className="hero__title" id="hero-title">
              HARIS
              <br />
              <span>VILA</span>
            </h1>
          </div>
          <p className="hero__description">
            Designing and developing websites for ambitious brands.
          </p>
          <a className="hero__cta" href="#projects">
            <span>Explore My Work</span>
            <span className="hero__cta-icon" aria-hidden="true">
              ↗
            </span>
          </a>
          <a className="hero__scroll-indicator" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <span className="hero__scroll-arrow" aria-hidden="true">
              ↓
            </span>
          </a>
          <p className="hero__skills">
            WEBFLOW <span>·</span> FIGMA <span>·</span> FRONT-END DEVELOPMENT
          </p>
        </div>

        <div className="hero__meta" aria-hidden="true">
          <span>INDEPENDENT WEB DEVELOPER</span>
          <span>DESIGN × DEVELOPMENT</span>
        </div>
      </div>
    </section>
  );
}
