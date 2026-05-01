import { useState, useCallback } from 'react'

const DANCE_MOVES = ['wiggle', 'jump', 'spin', 'shake']

export function useAnimation() {
  const [isDancing, setIsDancing] = useState(true)
  const [moveIndex, setMoveIndex] = useState(0)
  const [speed, setSpeed] = useState(1)

  const toggle = useCallback(() => setIsDancing((v) => !v), [])

  const nextMove = useCallback(() => {
    setMoveIndex((i) => (i + 1) % DANCE_MOVES.length)
  }, [])

  const currentMove = DANCE_MOVES[moveIndex]

  return { isDancing, toggle, currentMove, nextMove, speed, setSpeed, moves: DANCE_MOVES }
}
