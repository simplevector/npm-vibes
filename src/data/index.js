import easy from './curated/easy.js'
import mid from './curated/mid.js'
import hard from './curated/hard.js'
import getALife from './curated/get-a-life.js'

/**
 * Internal state
 */
let questions = []
let currentIndex = 0

/**
 * Simple in-place shuffle (Fisher–Yates)
 */
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[array[i], array[j]] = [array[j], array[i]]
  }
  return array
}

/**
 * Initialize the data source for a game session.
 * This should be called ONCE when a new game starts.
 */
export function initDataSource(mode) {
  switch (mode) {
    case 'easy':
      questions = [...easy]
      break
    case 'mid':
      questions = [...mid]
      break
    case 'hard':
      questions = [...hard]
      break
    case 'get-a-life':
      questions = [...getALife]
      break
    default:
      throw new Error(`Unknown mode: ${mode}`)
  }

  shuffle(questions)
  currentIndex = 0
}

/**
 * Returns the next Question object.
 */
export function getNextQuestion() {
  if (!hasMoreQuestions()) return null
  return questions[currentIndex++]
}

/**
 * Whether there are questions left.
 */
export function hasMoreQuestions() {
  return currentIndex < questions.length
}
