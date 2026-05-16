// Validates a user's CSS selector against a level's correct answer
// Returns { valid: boolean, correct: boolean, matched: Element[] }
export function validateSelector(userInput, boardEl, correctSelector) {
  if (!userInput || !userInput.trim()) {
    return { valid: false, correct: false, matched: [] }
  }

  let userMatches
  try {
    userMatches = [...boardEl.querySelectorAll(userInput)]
  } catch {
    return { valid: false, correct: false, matched: [] }
  }

  const correctMatches = [...boardEl.querySelectorAll(correctSelector)]

  if (userMatches.length !== correctMatches.length) {
    return { valid: true, correct: false, matched: userMatches }
  }

  // Set-based comparison — order-independent (fixes BUG-4)
  const correctSet = new Set(correctMatches)
  const allMatch = userMatches.every(el => correctSet.has(el))

  return { valid: true, correct: allMatch, matched: allMatch ? userMatches : userMatches }
}
