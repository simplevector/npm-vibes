import { TYPES, createOption } from '../../engine/types.js'

/**
 * Hard Mode
 * ----------
 * Lesser-known packages.
 * Ambiguous or misleading names.
 */

const HARD_QUESTIONS = [
  {
    word: 'nan',
    options: [
      createOption(TYPES.UTILS),
      createOption(TYPES.NOT_LIB),
      createOption(TYPES.TEST),
      createOption(TYPES.API)
    ],
    correctOptionId: TYPES.UTILS,
    feedback: {
      correct: 'A micro utility library for numbers.',
      wrong: 'It’s not a test framework or API helper.'
    }
  },
  {
    word: 'p-limit',
    options: [
      createOption(TYPES.UTILS),
      createOption(TYPES.CLI),
      createOption(TYPES.BUILD),
      createOption(TYPES.NOT_LIB)
    ],
    correctOptionId: TYPES.UTILS,
    feedback: {
      correct: 'Limits concurrency of promises, utility land!',
      wrong: 'It is not a CLI tool, even if it sounds like one.'
    }
  },
  {
    word: 'ora',
    options: [
      createOption(TYPES.CLI),
      createOption(TYPES.UI),
      createOption(TYPES.NOT_LIB),
      createOption(TYPES.UTILS)
    ],
    correctOptionId: TYPES.CLI,
    feedback: {
      correct: 'Spinners in your terminal, spinning all the way!',
      wrong: 'Not a visual web component.'
    }
  },
  {
    word: 'kleur',
    options: [
      createOption(TYPES.CLI),
      createOption(TYPES.UI),
      createOption(TYPES.NOT_LIB),
      createOption(TYPES.UTILS)
    ],
    correctOptionId: TYPES.CLI,
    feedback: {
      correct: 'Color your terminal output with flair.',
      wrong: 'It’s not a front-end design library.'
    }
  }
]

export default HARD_QUESTIONS
