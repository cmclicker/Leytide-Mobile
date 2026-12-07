import { useState } from 'react'
import LandingPage from './screens/LandingPage'
import GameShell from './screens/GameShell'

export default function App() {
  const [playing, setPlaying] = useState(false)

  return playing ? <GameShell /> : <LandingPage onPlay={() => setPlaying(true)} />
}