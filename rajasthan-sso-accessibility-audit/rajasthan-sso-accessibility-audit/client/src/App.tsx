import { useState } from 'react';

const API = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000';

export default function App() {
  const [status, setStatus] = useState('Not checked yet');

  async function checkHealth() {
    try {
      const response = await fetch(`${API}/api/health`);
      if (!response.ok) throw new Error('API returned an error');
      const data = await response.json();
      setStatus(`API ${data.status} — ${data.service}`);
    } catch {
      setStatus('API unavailable. Start the server and try again.');
    }
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="site-header">
        <div className="header-inner">
          <div className="brand-mark" aria-hidden="true">RJ</div>
          <div><p className="eyebrow">ACCESSIBILITY ENGINEERING PROJECT</p><p className="brand-name">Public Service Access</p></div>
          <span className="header-tag">Prototype · Not an official government service</span>
        </div>
      </header>
      <main id="main" className="layout">
        <section className="intro" aria-labelledby="page-title">
          <p className="eyebrow">RAJASTHAN SSO · RESEARCH & FOUNDATION</p>
          <h1 id="page-title">A more accessible public-service experience starts with evidence.</h1>
          <p>This independent engineering project audits the public Rajasthan SSO experience and establishes a testable, accessible full-stack foundation. It is not affiliated with the Government of Rajasthan.</p>
          <div className="actions">
            <a className="button primary" href="https://sso.rajasthan.gov.in/signin" target="_blank" rel="noreferrer">Open official SSO portal ↗</a>
            <a className="button secondary" href="/docs/audit-report.md">Read audit report</a>
          </div>
        </section>
        <section className="panel" aria-labelledby="slice-title">
          <div className="panel-heading"><div><p className="eyebrow">FIRST VERTICAL SLICE</p><h2 id="slice-title">Service status check</h2></div><span className="status-dot" aria-hidden="true" /></div>
          <p>A deliberately small, working client-to-server feature verifies the API boundary without collecting credentials or imitating the government login form.</p>
          <button className="button primary" onClick={checkHealth}>Check API status</button>
          <p className="result" role="status" aria-live="polite">{status}</p>
        </section>
        <section className="principles" aria-labelledby="principles-title">
          <h2 id="principles-title">Engineering principles</h2>
          <ul>
            <li>Keyboard-first interaction and visible focus</li>
            <li>Semantic HTML and accessible status announcements</li>
            <li>Client, server, documentation and tests have clear boundaries</li>
            <li>Audit findings require reproducible evidence</li>
          </ul>
        </section>
      </main>
      <footer><p>Independent educational project · No real SSO credentials are requested or stored.</p></footer>
    </>
  );
}
