export default function AnimationControls({
  isDancing,
  onToggle,
  currentMove,
  onNextMove,
  moves,
  speed,
  onSpeedChange,
}) {
  return (
    <div className="controls" role="group" aria-label="애니메이션 제어">
      <button
        type="button"
        className={`btn btn-primary ${isDancing ? 'is-active' : ''}`}
        onClick={onToggle}
        aria-pressed={isDancing}
      >
        {isDancing ? '⏸  멈춰!' : '▶  춤춰!'}
      </button>

      <button
        type="button"
        className="btn btn-secondary"
        onClick={onNextMove}
        disabled={!isDancing}
      >
        🔀 다음 동작
      </button>

      <div className="speed-control">
        <label htmlFor="speed">속도: {speed.toFixed(1)}x</label>
        <input
          id="speed"
          type="range"
          min="0.5"
          max="3"
          step="0.1"
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
        />
      </div>

      <div className="move-indicator" aria-live="polite">
        현재 동작:{' '}
        <strong>
          {moves.map((m, i) => (
            <span key={m} className={m === currentMove ? 'active' : ''}>
              {m}
              {i < moves.length - 1 ? ' · ' : ''}
            </span>
          ))}
        </strong>
      </div>
    </div>
  )
}
