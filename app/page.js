import Image from "next/image";

export default function Page() {
  return (
    <main className="container">
      <a href="#content" className="a11y-skip">Skip to content</a>
      <section id="content" className="card">
        <div className="grid">
          <div>
            <div className="header">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
                <circle cx="14" cy="14" r="13" stroke="url(#g)" strokeWidth="2" />
                <path d="M7.5 19.5L10.5 8.5L14 15L17.5 8.5L20.5 19.5" stroke="#0EA5E9" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"/>
                <defs>
                  <linearGradient id="g" x1="0" y1="0" x2="28" y2="28">
                    <stop stopColor="#06b6d4"/>
                    <stop offset="1" stopColor="#0ea5e9"/>
                  </linearGradient>
                </defs>
              </svg>
              <h1 className="brand">Mitarsh Energy</h1>
            </div>
            <p className="subtitle">Modern minimalist logo exploration ? bold geometry, clean energy motif.</p>
            <div className="logo-wrap">
              <Image src="/logo.svg" alt="Mitarsh Energy logo" width={512} height={512} priority />
            </div>
            <div className="actions">
              <a className="button" href="/logo.svg" download>
                Download SVG
              </a>
              <a className="button secondary" href="/logo-mark.svg" download>
                Download Logomark SVG
              </a>
            </div>
            <p className="meta">License: Free for commercial use for Mitarsh Energy. Delivered as scalable vector.</p>
          </div>
          <div>
            <div className="logo-wrap" style={{background:'transparent'}}>
              <Image src="/logo-mark.svg" alt="Logomark preview" width={512} height={512} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
