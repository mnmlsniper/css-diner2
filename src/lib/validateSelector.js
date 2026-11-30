// Classes the game itself puts on board elements (highlight, hover, wrong-answer shake).
// They are not part of the level markup and must never be visible to selectors or the player.
export const SERVICE_CLASSES = ['strobe', 'enhance', 'shake']

// Returns a copy of the board without service classes (and without the empty class="" they leave)
function cleanBoard(boardEl) {
  const clone = boardEl.cloneNode(true)
  clone.querySelectorAll('*').forEach(el => {
    el.classList.remove(...SERVICE_CLASSES)
    if (!el.classList.length) el.removeAttribute('class')
  })
  return clone
}

// Validates a user's CSS selector against a level's correct answer
// Returns { valid: boolean, correct: boolean, matched: Element[] }
export function validateSelector(userInput, boardEl, correctSelector) {
  if (!userInput || !userInput.trim()) {
    return { valid: false, correct: false, matched: [] }
  }

  // Match against a clean copy so `.strobe` or `[class]` can't pick up the game's own classes,
  // then map results back to the live elements (needed for the shake animation)
  const clean = cleanBoard(boardEl)
  const cleanEls = [...clean.querySelectorAll('*')]
  const liveEls = [...boardEl.querySelectorAll('*')]
  const toLive = els => els.map(el => liveEls[cleanEls.indexOf(el)])

  let userMatches
  try {
    userMatches = [...clean.querySelectorAll(userInput)]
  } catch {
    return { valid: false, correct: false, matched: [] }
  }

  const correctMatches = [...clean.querySelectorAll(correctSelector)]

  if (userMatches.length !== correctMatches.length) {
    return { valid: true, correct: false, matched: toLive(userMatches) }
  }

  // Set-based comparison — order-independent (fixes BUG-4)
  const correctSet = new Set(correctMatches)
  const allMatch = userMatches.every(el => correctSet.has(el))

  return { valid: true, correct: allMatch, matched: toLive(userMatches) }
}
