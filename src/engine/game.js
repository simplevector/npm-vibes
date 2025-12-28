import { initDataSource, getNextQuestion, hasMoreQuestions } from '../data/index.js'

/**
 * Game state (per session)
 */
let score = 0
let total = 0
let currentQuestion = null

/**
 * Start a new game session.
 */
export function startGame(mode) {
  score = 0
  total = 0
  currentQuestion = null

  initDataSource(mode)
}

/**
 * Get the next question.
 */
export function nextQuestion() {
  if (!hasMoreQuestions()) return null

  currentQuestion = getNextQuestion()
  total += 1

  return currentQuestion
}

/**
 * Submit an answer for the current question.
 */
export function submitAnswer(optionId) {
  if (!currentQuestion) {
    throw new Error('No active question')
  }

  const isCorrect = optionId === currentQuestion.correctOptionId

  if (isCorrect) {
    score += 1
  }

  return {
    isCorrect,
    feedback: isCorrect
      ? currentQuestion.feedback.correct
      : currentQuestion.feedback.wrong
  }
}

/**
 * Get final score summary.
 */
export function getScore() {
  return {
    score,
    total,
    percentage: total === 0 ? 0 : Math.round((score / total) * 100)
  }
}
