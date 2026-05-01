import catImage from '../assets/images/cat.svg'

export default function DancingCat({ isDancing, move, speed }) {
  const className = [
    'dancing-cat',
    isDancing ? `dance-${move}` : 'dance-idle',
  ].join(' ')

  const style = {
    animationDuration: `${1 / speed}s`,
  }

  return (
    <div className="cat-stage">
      <div className="cat-shadow" />
      <img
        src={catImage}
        alt="춤추는 고양이"
        className={className}
        style={isDancing ? style : undefined}
        draggable={false}
      />
    </div>
  )
}
