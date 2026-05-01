import DancingCat from './components/DancingCat'
import AnimationControls from './components/AnimationControls'
import { useAnimation } from './hooks/useAnimation'
import './styles/global.css'
import './styles/animations.css'

export default function App() {
  const { isDancing, toggle, currentMove, nextMove, speed, setSpeed, moves } =
    useAnimation()

  return (
    <main className="app">
      <header className="app-header">
        <h1>🐱 댄싱 캣</h1>
        <p className="subtitle">고양이가 춤을 춥니다</p>
      </header>

      <DancingCat isDancing={isDancing} move={currentMove} speed={speed} />

      <AnimationControls
        isDancing={isDancing}
        onToggle={toggle}
        currentMove={currentMove}
        onNextMove={nextMove}
        moves={moves}
        speed={speed}
        onSpeedChange={setSpeed}
      />

      <footer className="app-footer">
        <p>버튼을 눌러 동작을 바꿔보세요</p>
      </footer>
    </main>
  )
}
