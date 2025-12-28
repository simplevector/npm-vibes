import { TYPES, createOption } from '../../engine/types.js'

/**
 * Easy Mode
 * ----------
 * Well-known packages.
 * Strong naming signals.
 * Minimal misdirection.
 */

const EASY_QUESTIONS = [
  {
    word: 'react',
    options: [
      createOption(TYPES.UI),
      createOption(TYPES.API),
      createOption(TYPES.CLI),
      createOption(TYPES.NOT_LIB)
    ],
    correctOptionId: TYPES.UI,
    feedback: {
      correct: 'If it renders things, it probably wants to be seen.',
      wrong: 'This was never trying to live in the terminal.'
    }
  },

  {
    word: 'chalk',
    options: [
      createOption(TYPES.CLI),
      createOption(TYPES.UI),
      createOption(TYPES.UTILS),
      createOption(TYPES.NOT_LIB)
    ],
    correctOptionId: TYPES.CLI,
    feedback: {
      correct: 'Writing tools belong in the terminal.',
      wrong: 'Colors do not automatically mean design.'
    }
  },

  {
    word: 'webpack',
    options: [
      createOption(TYPES.BUILD),
      createOption(TYPES.DEVOPS),
      createOption(TYPES.CLI),
      createOption(TYPES.NOT_LIB)
    ],
    correctOptionId: TYPES.BUILD,
    feedback: {
      correct: 'If it sounds heavy, it probably is.',
      wrong: 'This was never meant to be friendly.'
    }
  },

  {
    word: 'axios',
    options: [
      createOption(TYPES.API),
      createOption(TYPES.STATE),
      createOption(TYPES.UTILS),
      createOption(TYPES.NOT_LIB)
    ],
    correctOptionId: TYPES.API,
    feedback: {
      correct: 'Things that move data like to sound fast.',
      wrong: 'This does not manage your feelings.'
    }
  },

  {
    word: 'jest',
    options: [
      createOption(TYPES.TEST),
      createOption(TYPES.UTILS),
      createOption(TYPES.BUILD),
      createOption(TYPES.NOT_LIB)
    ],
    correctOptionId: TYPES.TEST,
    feedback: {
      correct: 'Testing tools often sound playful. They are not.',
      wrong: 'This exists to judge your code, not help it.'
    }
  },

  {
    word: 'lodash',
    options: [
      createOption(TYPES.UTILS),
      createOption(TYPES.META),
      createOption(TYPES.API),
      createOption(TYPES.NOT_LIB)
    ],
    correctOptionId: TYPES.UTILS,
    feedback: {
      correct: 'Generic name. Generic power.',
      wrong: 'Frameworks wish they were this reusable.'
    }
  },

  {
    word: 'docker',
    options: [
      createOption(TYPES.DEVOPS),
      createOption(TYPES.BUILD),
      createOption(TYPES.CLI),
      createOption(TYPES.NOT_LIB)
    ],
    correctOptionId: TYPES.NOT_LIB,
    feedback: {
      correct: 'Popular tools are not always npm packages.',
      wrong: 'This exists far beyond JavaScript.'
    }
  },

  {
    word: 'cowsay',
    options: [
      createOption(TYPES.TOY),
      createOption(TYPES.CLI),
      createOption(TYPES.UTILS),
      createOption(TYPES.NOT_LIB)
    ],
    correctOptionId: TYPES.TOY,
    feedback: {
      correct: 'It does exactly what the name promises.',
      wrong: 'You assumed seriousness where none exists.'
    }
  }
]

export default EASY_QUESTIONS
