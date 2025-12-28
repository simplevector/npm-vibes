#!/usr/bin/env node
import { select, Separator } from '@inquirer/prompts';
import chalk from 'chalk';
import readline from 'readline';

// ================================
// Datasets
// ================================
import easyQuestions from '../data/curated/easy.js';
import midQuestions from '../data/curated/mid.js';
import hardQuestions from '../data/curated/hard.js';
import getALifeQuestions from '../data/curated/get-a-life.js';

const DATASETS = {
  easy: easyQuestions,
  mid: midQuestions,
  hard: hardQuestions,
  'get-a-life': getALifeQuestions
};

// ================================
// Helpers: Centering & Boxes
// ================================
function getTerminalWidth() {
  return process.stdout.columns || 80;
}

// Strip ANSI codes for accurate length calculation
function stripAnsi(str) {
  return str.replace(/\x1B\[[0-9;]*[a-zA-Z]/g, '');
}

function getVisibleLength(str) {
  return stripAnsi(str).length;
}

function centerText(text) {
  const width = getTerminalWidth();
  const visibleLen = getVisibleLength(text);
  const pad = Math.max(0, Math.floor((width - visibleLen) / 2));
  return ' '.repeat(pad) + text;
}

function drawBox(content, padding = 2) {
  const lines = content.split('\n');
  
  // Find max visible width
  const maxWidth = Math.max(...lines.map(line => getVisibleLength(line)));
  const innerWidth = maxWidth + (padding * 2);
  
  const top = '╔' + '═'.repeat(innerWidth) + '╗';
  const bottom = '╚' + '═'.repeat(innerWidth) + '╝';
  
  const middle = lines.map(line => {
    const visibleLen = getVisibleLength(line);
    const totalPad = maxWidth - visibleLen;
    const leftPad = Math.floor(totalPad / 2);
    const rightPad = totalPad - leftPad;
    
    return '║' + 
           ' '.repeat(padding + leftPad) + 
           line + 
           ' '.repeat(rightPad + padding) + 
           '║';
  });
  
  const boxLines = [top, ...middle, bottom];
  
  // Center entire box as a unit
  const termWidth = getTerminalWidth();
  const boxWidth = innerWidth + 2; // +2 for the ║ characters
  const boxPad = Math.max(0, Math.floor((termWidth - boxWidth) / 2));
  
  return boxLines.map(line => ' '.repeat(boxPad) + line).join('\n');
}

function renderProgressBar(current, total, length = 40) {
  const filled = Math.round((current / total) * length);
  const empty = length - filled;
  const percentage = Math.round((current / total) * 100);
  
  const bar = chalk.bgGreen(' '.repeat(filled)) + chalk.bgWhite.black(' '.repeat(empty));
  const label = chalk.dim(` ${current}/${total} (${percentage}%)`);
  
  return centerText(bar + label);
}

// ================================
// Typing effect with optional delay
// ================================
async function typeEffect(text, delay = 15) {
  const lines = text.split('\n');
  for (const line of lines) {
    const centered = centerText(line);
    for (let i = 0; i < centered.length; i++) {
      process.stdout.write(centered[i]);
      if (delay > 0) await new Promise(r => setTimeout(r, delay));
    }
    process.stdout.write('\n');
  }
}

async function pause(ms = 800) {
  await new Promise(r => setTimeout(r, ms));
}

// ================================
// Welcome message
// ================================
async function showWelcome() {
  console.clear();
  
  const title = chalk.red.bold('🔥 npm-vibes 🔥');
  console.log(drawBox(title, 3));
  console.log();
  
  const lore = `Welcome, brave npm warrior! 🌐
This realm is ruled by packages, dependencies, and obscure semver wars.
Here, your knowledge of libraries will be tested, judged, and roasted mercilessly.
Choose wisely, for failure is… entertaining. 💀`;
  
  await typeEffect(chalk.cyan(lore), 8);
  console.log();
}

// ================================
// Wait for Enter key
// ================================
function waitForEnter(message = 'Press Enter to continue...') {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  return new Promise(resolve =>
    rl.question(chalk.dim(centerText(message)), () => {
      rl.close();
      resolve();
    })
  );
}

// ================================
// Choose mode
// ================================
async function chooseMode() {
  const mode = await select({
    message: chalk.magentaBright('Choose your suffering:'),
    choices: [
      { name: '😎 Easy - Popular packages', value: 'easy' },
      { name: '😬 Mid - Moderately known', value: 'mid' },
      { name: '😱 Hard - Obscure territory', value: 'hard' },
      { name: '🪐 Get A Life - Touch grass', value: 'get-a-life' },
      new Separator(),
      { name: '❌ Quit Game', value: 'QUIT_GAME' }
    ]
  });

  if (mode === 'QUIT_GAME') {
    console.clear();
    console.log(drawBox(chalk.yellow('You have chosen wisely. Goodbye.'), 2));
    console.log();
    process.exit(0);
  }
  return mode;
}

// ================================
// Choose number of questions
// ================================
async function chooseNumQuestions(dataset) {
  const max = dataset.length;
  if (max === 0) return 0;

  const numQuestions = await select({
    message: chalk.magentaBright(`How many questions would you like? (1-${max})`),
    choices: Array.from({ length: Math.min(max, 10) }, (_, i) => ({
      name: `${i + 1} question${i === 0 ? '' : 's'}`,
      value: i + 1
    })).concat(
      max > 10 ? [{ name: `All ${max} questions (brave!)`, value: max }] : []
    )
  });

  return numQuestions;
}

// ================================
// Question feedback
// ================================
function roastFinalScore(score, total) {
  const pct = (score / total) * 100;
  if (pct === 100) return chalk.yellow.bold("✨🎉 PERFECT SCORE! 🎉✨") + '\n' + chalk.dim("Perfect score?! Are you cheating or just that good? Hilarious.");
  if (pct >= 80) return chalk.green.bold("👍 Not bad.") + '\n' + chalk.dim("Actually impressive… for a human.");
  if (pct >= 50) return chalk.yellow("😐 Meh.") + '\n' + chalk.dim("You survived. Barely.");
  if (pct >= 25) return chalk.red("😬 Oof.") + '\n' + chalk.dim("Did npm eat your brain?");
  return chalk.red.bold("💀 Abysmal.") + '\n' + chalk.dim("Even your cat would do better.");
}

// ================================
// Ask a single question
// ================================
async function askQuestion(question, index, total) {
  console.clear();
  
  // Header with progress
  console.log(renderProgressBar(index - 1, total));
  console.log();
  
  // Question box
  const questionBox = drawBox(
    chalk.cyan.bold(`📦 ${question.word}`) + '\n' + 
    chalk.dim(`Question ${index} of ${total}`),
    3
  );
  console.log(questionBox);
  console.log();

  const answer = await select({
    message: chalk.magenta('What kind of thing names itself this?'),
    choices: [
      ...question.options.map(opt => ({ 
        name: opt.label, 
        value: opt.id 
      })),
      new Separator(),
      { name: chalk.dim('❌ Quit Game'), value: 'QUIT_GAME' }
    ]
  });

  if (answer === 'QUIT_GAME') {
    console.clear();
    console.log(drawBox(chalk.yellow('You have chosen wisely. Goodbye.'), 2));
    console.log();
    process.exit(0);
  }

  // Dramatic pause
  console.log();
  const judgingText = centerText(chalk.dim('Judging your choice'));
  process.stdout.write(judgingText);
  await pause(300);
  process.stdout.write(chalk.dim('.'));
  await pause(300);
  process.stdout.write(chalk.dim('.'));
  await pause(300);
  process.stdout.write(chalk.dim('.'));
  console.log('\n');

  const isCorrect = answer === question.correctOptionId;
  const correctOption = question.options.find(opt => opt.id === question.correctOptionId);

  if (isCorrect) {
    console.log(drawBox(chalk.green.bold('✔ CORRECT!'), 2));
    console.log();
    console.log(centerText(chalk.green(question.feedback.correct)));
  } else {
    console.log(drawBox(chalk.red.bold('✖ INCORRECT!'), 2));
    console.log();
    console.log(centerText(chalk.red(question.feedback.wrong)));
    console.log();
    console.log(centerText(chalk.dim(`The correct answer was: `) + chalk.cyan.bold(correctOption.label)));
  }

  console.log();
  await pause(1500);
  
  return isCorrect;
}

// ================================
// Play selected number of questions
// ================================
async function playQuestions(dataset, numQuestions) {
  if (!dataset || dataset.length === 0) {
    console.log(chalk.yellow('\nNo questions in this mode yet. Returning to main menu...\n'));
    await waitForEnter();
    return;
  }

  // Randomize questions
  const shuffled = [...dataset].sort(() => Math.random() - 0.5);
  const questionsToPlay = shuffled.slice(0, numQuestions);

  let score = 0;

  for (let i = 0; i < questionsToPlay.length; i++) {
    const question = questionsToPlay[i];
    const correct = await askQuestion(question, i + 1, numQuestions);
    if (correct) score += 1;
  }

  // Final score display
  console.clear();
  
  console.log(renderProgressBar(numQuestions, numQuestions));
  console.log();
  
  const scoreBox = drawBox(
    chalk.bold('📊 SESSION COMPLETE 📊') + '\n\n' +
    chalk.white.bold(`Your Score: ${score} / ${numQuestions}`) + '\n' +
    chalk.dim(`${Math.round((score / numQuestions) * 100)}% correct`),
    3
  );
  console.log(scoreBox);
  console.log();
  
  const roast = roastFinalScore(score, numQuestions);
  const roastLines = roast.split('\n');
  roastLines.forEach(line => console.log(centerText(line)));
  console.log();
  
  await waitForEnter('Press Enter to return to the menu...');
}

// ================================
// Main CLI loop
// ================================
export async function runCLI() {
  while (true) {
    await showWelcome();
    const mode = await chooseMode();

    const dataset = DATASETS[mode];

    if (!dataset || dataset.length === 0) {
      console.log(chalk.yellow('\nNo questions in this mode yet. Returning to main menu...\n'));
      await waitForEnter();
      continue;
    }

    const numQuestions = await chooseNumQuestions(dataset);
    await playQuestions(dataset, numQuestions);
  }
}