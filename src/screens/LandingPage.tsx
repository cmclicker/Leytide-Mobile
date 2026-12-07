export default function LandingPage({ onPlay
}: { onPlay: () => void }) {
    return (
        <main>
            <h1>Leytide</h1>
            <button onClick={onPlay}>Play</button>
        </main>
    )
}