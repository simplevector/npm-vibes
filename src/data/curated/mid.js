import { TYPES, createOption } from '../../engine/types.js'

/**
 * Mid Mode
 * ----------
 * Moderately known packages.
 * Some misdirection, trickier names.
 */

const MID_QUESTIONS = [
  {
    word: 'commander',
    options: [
      createOption(TYPES.CLI),
      createOption(TYPES.UI),
      createOption(TYPES.API),
      createOption(TYPES.NOT_LIB)
    ],
    correctOptionId: TYPES.CLI,
    feedback: {
      correct: 'Command-line commands love this name.',
      wrong: 'It\'s not a UI kit despite sounding commanding.'
    }
  },
  {
    word: 'redux',
    options: [
      createOption(TYPES.STATE),
      createOption(TYPES.API),
      createOption(TYPES.UTILS),
      createOption(TYPES.NOT_LIB)
    ],
    correctOptionId: TYPES.STATE,
    feedback: {
      correct: 'State management packs a punch.',
      wrong: 'It does not move data between servers.'
    }
  },
  {
    word: 'eslint',
    options: [
      createOption(TYPES.BUILD),
      createOption(TYPES.TEST),
      createOption(TYPES.CLI),
      createOption(TYPES.NOT_LIB)
    ],
    correctOptionId: TYPES.CLI,
    feedback: {
      correct: 'Linting tools live in the terminal.',
      wrong: 'This is not a testing library for your code logic.'
    }
  },
  {
    word: 'prettier',
    options: [
      createOption(TYPES.UTILS),
      createOption(TYPES.CLI),
      createOption(TYPES.UI),
      createOption(TYPES.NOT_LIB)
    ],
    correctOptionId: TYPES.UTILS,
    feedback: {
      correct: 'Code formatting is utilitarian, not decorative.',
      wrong: 'It\'s not a design framework.'
    }
  }
]

export default MID_QUESTIONS