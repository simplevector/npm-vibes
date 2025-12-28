/**
 * ============================================================
 * npm-vibes :: Core Types
 * ------------------------------------------------------------
 * This file defines the canonical data contracts for the game.
 *
 * - Engine depends on this
 * - UI depends on this
 * - Datasets MUST conform to this
 *
 * If you change this file, you are making a breaking change.
 * ============================================================
 */

/**
 * Canonical category/type IDs.
 * These IDs are stable and must never change.
 */
export const TYPES = {
  UI: 'ui',
  CLI: 'cli',
  BUILD: 'build',
  DEVOPS: 'devops',
  API: 'api',
  STATE: 'state',
  TEST: 'test',
  UTILS: 'utils',
  META: 'meta',
  SECURITY: 'security',
  TOY: 'toy',
  NOT_LIB: 'not-lib'
}

/**
 * Human-readable labels shown in the CLI.
 * These CAN be tweaked for tone without breaking data.
 */
export const TYPE_LABELS = {
  [TYPES.UI]: 'UI / Design-Brained',
  [TYPES.CLI]: 'CLI / Terminal Goblin',
  [TYPES.BUILD]: 'Build / Toolchain Machinery',
  [TYPES.DEVOPS]: 'DevOps / Infrastructure Brain',
  [TYPES.API]: 'API / Data Flow Nerd',
  [TYPES.STATE]: 'State / Reactivity Nerds',
  [TYPES.TEST]: 'Testing / Quality Police',
  [TYPES.UTILS]: 'Utility / Glue Code',
  [TYPES.META]: 'Meta / Framework Glue',
  [TYPES.SECURITY]: 'Security / Crypto-Brained',
  [TYPES.TOY]: 'Toy / Joke / Name Capture',
  [TYPES.NOT_LIB]: 'This Is Not a Library'
}

/**
 * @typedef {Object} Option
 * @property {string} id
 *   One of the canonical TYPE ids (see TYPES).
 *
 * @property {string} label
 *   Human-readable label shown to the player.
 */

/**
 * @typedef {Object} Feedback
 * @property {string} correct
 *   Shown when the player selects the correct option.
 *
 * @property {string} wrong
 *   Shown when the player selects an incorrect option.
 */

/**
 * @typedef {Object} Question
 * @property {string} word
 *   The word or package name being judged.
 *
 * @property {Option[]} options
 *   Exactly FOUR options.
 *   One of them MUST be `TYPES.NOT_LIB`.
 *
 * @property {string} correctOptionId
 *   Must match one of the option.id values.
 *
 * @property {Feedback} feedback
 *   Deadpan, opinionated feedback strings.
 */

/**
 * Utility: build an Option from a type id.
 * Keeps option creation consistent everywhere.
 */
export function createOption(typeId) {
  return {
    id: typeId,
    label: TYPE_LABELS[typeId] || typeId  // fallback ensures label never undefined
  }
}
