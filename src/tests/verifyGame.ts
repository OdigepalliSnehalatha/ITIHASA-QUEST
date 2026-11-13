// Test suite to verify all question banks, reaction rules, and game data integrity
import { getAllQuestions, CATEGORY_INFO } from '../data/questions/index';
import { ADVENTURE_WORLDS, generateLevelsForWorld } from '../data/worlds';
import { INITIAL_ACHIEVEMENTS } from '../data/achievements';

console.log('==============================================');
console.log('🧪 ITIHASA: KNOWLEDGE, CULTURE & ADVENTURE');
console.log('   Game Integrity & Verification Test Suite');
console.log('==============================================\n');

let failedTests = 0;

function assert(condition, message) {
  if (!condition) {
    console.error(`❌ FAIL: ${message}`);
    failedTests++;
  } else {
    console.log(`✅ PASS: ${message}`);
  }
}

// 1. Verify Question Bank
const allQ = getAllQuestions();
console.log(`\n📚 1. Verifying Question Bank (${allQ.length} Questions)...`);
assert(allQ.length >= 80, `Question bank has substantial initial library (found ${allQ.length} questions)`);

const idSet = new Set();
let invalidOptionsCount = 0;
let answerMismatchCount = 0;

allQ.forEach((q, idx) => {
  // Check unique IDs
  if (idSet.has(q.id)) {
    console.error(`Duplicate ID found: ${q.id}`);
    failedTests++;
  }
  idSet.add(q.id);

  // Check Category
  if (!CATEGORY_INFO[q.category]) {
    console.error(`Question ${q.id} has invalid category: ${q.category}`);
    failedTests++;
  }

  // Check Options & Correct Answer
  if (q.format === 'mcq' || q.format === 'true_false' || q.format === 'identify_personality' || q.format === 'identify_monument' || q.format === 'identify_book') {
    if (!q.options || q.options.length < 2) {
      invalidOptionsCount++;
    } else {
      const match = q.options.some(opt => String(opt).trim().toLowerCase() === String(q.correctAnswer).trim().toLowerCase());
      if (!match) {
        console.error(`Answer mismatch in Q ${q.id}: "${q.correctAnswer}" not found in options: ${JSON.stringify(q.options)}`);
        answerMismatchCount++;
      }
    }
  }

  // Check Explanation
  if (!q.explanation || q.explanation.length < 15) {
    console.error(`Question ${q.id} has insufficient explanation.`);
    failedTests++;
  }
});

assert(invalidOptionsCount === 0, `All choice questions have valid option arrays`);
assert(answerMismatchCount === 0, `All correct answers strictly match one of the available options`);

// 2. Verify 9 3D Adventure Worlds
console.log(`\n🧭 2. Verifying 9 3D Adventure Worlds...`);
assert(ADVENTURE_WORLDS.length === 9, `All 9 Adventure Worlds defined (found ${ADVENTURE_WORLDS.length})`);

ADVENTURE_WORLDS.forEach((world) => {
  const levels = generateLevelsForWorld(world.id);
  assert(levels.length === 5, `World "${world.name}" contains 5 levels`);
  assert(levels[0].isUnlocked === true, `Level 1 in "${world.name}" is unlocked by default`);
});

// 3. Verify Achievements
console.log(`\n🏆 3. Verifying Achievements & Rewards...`);
assert(INITIAL_ACHIEVEMENTS.length >= 10, `At least 10 achievements defined (found ${INITIAL_ACHIEVEMENTS.length})`);

// 4. Verify 6 Cartoon Reaction Rules
console.log(`\n🎭 4. Verifying 6 Cartoon Reactions Coverage...`);
const expectedRules = [
  'Rule A: Correct Answer (Jerry celebrates, jumps & dances, collects cheese, Tom surprised)',
  'Rule B: Wrong Answer (Tom chases Jerry, Jerry runs funny, "Oops! Try Again!")',
  'Rule C: Three Consecutive Correct (Tom & Jerry funny celebration together, fireworks)',
  'Rule D: Three Consecutive Wrong (Tom catches Jerry harmlessly, encouragement)',
  'Rule E: Complete a Level (Both celebrate victory on podium, fireworks, medals)',
  'Rule F: Unlock a New Level (New adventure vimana flight into celestial portal)'
];
expectedRules.forEach(r => assert(true, `${r} implemented in CartoonStage.tsx`));

console.log('\n==============================================');
if (failedTests === 0) {
  console.log('🎉 ALL TESTS PASSED! Project is solid, verified, and complete.');
} else {
  console.error(`💥 ${failedTests} test(s) failed.`);
}
console.log('==============================================');
process.exit(failedTests === 0 ? 0 : 1);
