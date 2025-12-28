import { TYPES, createOption } from '../../engine/types.js'

/**
 * Get-A-Life Mode
 * ----------
 * Obscure, whimsical, or meme libraries.
 * May even include packages that are not real libraries.
 */

const GET_A_LIFE_QUESTIONS = [
  {
    word: 'fartscroll',
    options: [
      createOption(TYPES.TOY),
      createOption(TYPES.CLI),
      createOption(TYPES.UTILS),
      createOption(TYPES.NOT_LIB)
    ],
    correctOptionId: TYPES.TOY,
    feedback: {
      correct: 'It does exactly what the name promises. Truly a masterpiece.',
      wrong: 'Serious functionality is not its purpose.'
    }
  },
  {
    word: 'is-thirteen',
    options: [
      createOption(TYPES.TOY),
      createOption(TYPES.NOT_LIB),
      createOption(TYPES.CLI),
      createOption(TYPES.UTILS)
    ],
    correctOptionId: TYPES.TOY,
    feedback: {
      correct: 'A whimsical tiny utility that checks if a number is 13.',
      wrong: 'It’s not a CLI or API helper.'
    }
  },
  {
    word: 'cowsay',
    options: [
      createOption(TYPES.TOY),
      createOption(TYPES.CLI),
      createOption(TYPES.NOT_LIB),
      createOption(TYPES.UTILS)
    ],
    correctOptionId: TYPES.TOY,
    feedback: {
      correct: 'Classic joke library. Moo!',
      wrong: 'Not a real productivity tool.'
    }
  },
  {
    word: 'spatula',
    options: [
      createOption(TYPES.NOT_LIB),
      createOption(TYPES.UTILS),
      createOption(TYPES.CLI),
      createOption(TYPES.UI)
    ],
    correctOptionId: TYPES.NOT_LIB,
    feedback: {
      correct: 'Not a library yet, but sounds like one.',
      wrong: 'Don’t confuse kitchenware with code.'
    }
  }
]

export default GET_A_LIFE_QUESTIONS
