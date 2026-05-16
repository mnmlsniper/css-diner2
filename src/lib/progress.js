const LEVEL_KEY = 'currentLevel'
const PROGRESS_KEY = 'progress'

export function loadCurrentLevel() {
  const stored = localStorage.getItem(LEVEL_KEY)
  return stored !== null ? parseInt(stored, 10) : 0
}

export function saveCurrentLevel(index) {
  localStorage.setItem(LEVEL_KEY, index)
}

export function loadCompletedLevels() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (!raw) return new Set()
    const data = JSON.parse(raw)
    const history = data.guessHistory || {}
    return new Set(Object.keys(history).map(Number))
  } catch {
    return new Set()
  }
}

export function markLevelCompleted(index) {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    const data = raw ? JSON.parse(raw) : { totalCorrect: 0, guessHistory: {} }
    if (!data.guessHistory[index]) {
      data.guessHistory[index] = { time: Date.now() }
      data.totalCorrect = Object.keys(data.guessHistory).length
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(data))
    }
  } catch {
    // ignore
  }
}

export function resetProgress() {
  // Write fresh empty progress — avoids BUG-1 (blankProgress reference mutation)
  localStorage.setItem(PROGRESS_KEY, JSON.stringify({ totalCorrect: 0, guessHistory: {} }))
  localStorage.setItem(LEVEL_KEY, '0')
}
