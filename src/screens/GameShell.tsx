import './GameShell.css'

export default function GameShell() {
  return (
    <div className="game-shell">
      <header className="game-header">Leytide</header>
      <div className="game-layout">
        <aside className="game-skills" aria-labelledby="skills-title">
          <h2 id="skills-title">Skills</h2>
          <ul>
            <li>Mining</li>
            <li>Smithing</li>
          </ul>
        </aside>
        <main className="game-content">
          <h1>The Low March</h1>
          <p>Your adventure begins here.</p>
        </main>
      </div>
    </div>
  )
}