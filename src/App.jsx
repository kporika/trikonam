import './App.css'

function App() {
  return (
    <main className="splash">
      <div className="logo-bolt" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      </div>
      <h1>Thunderbolt</h1>
      <p className="tagline">Migrating to Zoho Catalyst</p>
      <ul className="status">
        <li><span className="dot done" /> Frontend hosting on Catalyst Slate</li>
        <li><span className="dot active" /> Backend on Catalyst AppSail</li>
        <li><span className="dot pending" /> Data layer on Catalyst DataStore</li>
        <li><span className="dot pending" /> Zoho SSO end-to-end</li>
      </ul>
      <p className="footer">We will be back shortly.</p>
    </main>
  )
}

export default App
