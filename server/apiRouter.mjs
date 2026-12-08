// Shared Zero-Dependency Backend API Router for ITIHASA QUEST
// Handles persistent storage (server/data/game_db.json), player accounts, dual economy
// (Coins & Diamonds + Wallet Transactions), 15 Avatar unlocks/selections, Story progress,
// Treasure Hunt chests & missions, reward anti-duplicate validation, leaderboards, and multiplayer.

import fs from 'node:fs';
import path from 'node:path';

const ROOMS = new Map();
const REWARD_CLAIMS = new Map(); // playerId -> Set<rewardKey>
const LEADERBOARD = new Map(); // playerId -> LeaderboardEntry
const PLAYER_ACCOUNTS = new Map(); // accountKey -> PlayerAccountState

const DB_DIR = path.resolve(process.cwd(), 'server', 'data');
const DB_FILE = path.join(DB_DIR, 'game_db.json');
const DB_BACKUP = path.join(DB_DIR, 'game_db.backup.json');

// Canonical server-side pricing for the 15 Ready-Made 3D Avatars (configurable here)
export const SERVER_AVATAR_PRICES = {
  royal_explorer: { name: 'Royal Explorer', coins: 0, diamonds: 0 },
  warrior_princess: { name: 'Warrior Princess', coins: 500, diamonds: 0 },
  brave_prince: { name: 'Brave Prince', coins: 700, diamonds: 0 },
  ancient_scholar: { name: 'Ancient Scholar', coins: 900, diamonds: 0 },
  forest_guardian: { name: 'Forest Guardian', coins: 1200, diamonds: 0 },
  treasure_hunter: { name: 'Treasure Hunter', coins: 1500, diamonds: 0 },
  royal_archer: { name: 'Royal Archer', coins: 1800, diamonds: 0 },
  temple_explorer: { name: 'Temple Explorer', coins: 2000, diamonds: 0 },
  desert_adventurer: { name: 'Desert Adventurer', coins: 2500, diamonds: 0 },
  ocean_explorer: { name: 'Ocean Explorer', coins: 3000, diamonds: 0 },
  mountain_warrior: { name: 'Mountain Warrior', coins: 3500, diamonds: 0 },
  legendary_historian: { name: 'Legendary Historian', coins: 4000, diamonds: 0 },
  golden_champion: { name: 'Golden Champion', coins: 0, diamonds: 100 },
  diamond_guardian: { name: 'Diamond Guardian', coins: 0, diamonds: 150 },
  mythic_legend: { name: 'Mythic Legend', coins: 0, diamonds: 250 }
};

export const TREASURE_MISSION_DEFS = [
  { id: 'tm_levels_3', title: 'Realm Pathfinder', description: 'Complete 3 levels across any theme', metric: 'levelsCompleted', target: 3, rewardCoins: 250, rewardDiamonds: 10 },
  { id: 'tm_correct_10', title: 'Truth Seeker', description: 'Answer 10 questions correctly', metric: 'questionsCorrect', target: 10, rewardCoins: 200, rewardDiamonds: 5 },
  { id: 'tm_accuracy_90', title: 'Precision Scholar', description: 'Complete a level with 90%+ accuracy', metric: 'highAccuracyLevels', target: 1, rewardCoins: 300, rewardDiamonds: 15 },
  { id: 'tm_treasure_1', title: 'Vault Opener', description: 'Open 1 Treasure Chest', metric: 'chestsOpened', target: 1, rewardCoins: 180, rewardDiamonds: 12 },
  { id: 'tm_story_1', title: 'Chronicle Reader', description: 'Complete a category story chapter', metric: 'storyChaptersCompleted', target: 1, rewardCoins: 150, rewardDiamonds: 10 },
  { id: 'tm_streak_5', title: 'Unbroken Focus', description: 'Earn a 5-answer streak', metric: 'bestStreak', target: 5, rewardCoins: 220, rewardDiamonds: 15 },
  { id: 'tm_special_boss', title: 'Mythic Challenger', description: 'Clear a 15-Question Boss Challenge or 100% Level', metric: 'specialChallenges', target: 1, rewardCoins: 400, rewardDiamonds: 25 }
];

const RELIC_POOL = [
  'Ashoka Lion Seal',
  'Vedic Palm-Leaf Manuscript',
  'Rama Setu Floating Stone',
  'Kurukshetra Conch Shell',
  'Indus Steatite Unicorn Seal',
  'Vijayanagara Stone Chariot Medallion',
  'Aryabhata Bronze Astrolabe',
  'Konark Sun Temple Wheel Emblem',
  'Nalanda Copper Plate Inscription',
  'Saraswati Veena Crest',
  'Chola Bronze Nataraja Motif',
  'Sanchi Torana Keystone'
];

function createDefaultAccount(accountKey, playerName = 'Seeker of Wisdom', email = '') {
  const now = new Date().toISOString();
  return {
    accountKey,
    playerName,
    email,
    createdAt: now,
    updatedAt: now,
    wallet: {
      coins: 150,
      diamonds: 10,
      totalCoinsEarned: 150,
      totalCoinsSpent: 0,
      totalDiamondsEarned: 10,
      totalDiamondsSpent: 0,
      transactions: [
        {
          id: 'tx_welcome_' + Date.now(),
          timestamp: now,
          type: 'earn',
          currency: 'coins',
          amount: 150,
          reason: 'Welcome Bonus — ITIHASA QUEST'
        },
        {
          id: 'tx_welcome_dia_' + Date.now(),
          timestamp: now,
          type: 'earn',
          currency: 'diamonds',
          amount: 10,
          reason: 'Explorer Starter Diamonds'
        }
      ]
    },
    avatars: {
      selectedAvatarId: 'royal_explorer',
      unlockedAvatarIds: ['royal_explorer'],
      purchases: []
    },
    storyProgress: {}, // categoryId -> { currentChapter, completedChapters: number[], lastReadAt }
    levelRewardTiers: {}, // `${themeId}_${levelNumber}` -> { maxCoinsAwarded, perfectDiamondClaimed }
    treasure: {
      chests: [
        {
          id: 'starter_common_chest',
          rarity: 'common',
          title: 'Traveler Starter Chest',
          source: 'Welcome Expedition Gift',
          claimed: false,
          earnedAt: now,
          reward: null
        }
      ],
      collectibles: [],
      claimedMissions: [],
      metrics: {
        levelsCompleted: 0,
        questionsCorrect: 0,
        highAccuracyLevels: 0,
        chestsOpened: 0,
        storyChaptersCompleted: 0,
        bestStreak: 0,
        specialChallenges: 0
      }
    }
  };
}

function getOrCreateAccount(accountKey, playerName, email) {
  const key = String(accountKey || 'guest').trim();
  let acct = PLAYER_ACCOUNTS.get(key);
  if (!acct) {
    acct = createDefaultAccount(key, playerName || 'Seeker of Wisdom', email || '');
    PLAYER_ACCOUNTS.set(key, acct);
    savePersistentDb();
  } else {
    if (playerName && acct.playerName === 'Seeker of Wisdom') acct.playerName = playerName;
    if (email && !acct.email) acct.email = email;
    if (!Array.isArray(acct.avatars?.unlockedAvatarIds)) {
      acct.avatars = { selectedAvatarId: 'royal_explorer', unlockedAvatarIds: ['royal_explorer'], purchases: [] };
    }
    if (!acct.avatars.unlockedAvatarIds.includes('royal_explorer')) {
      acct.avatars.unlockedAvatarIds.unshift('royal_explorer');
    }
  }
  return acct;
}

function recordWalletTx(acct, { type, currency, amount, reason, meta }) {
  const tx = {
    id: `tx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    type,
    currency,
    amount,
    reason,
    meta
  };
  acct.wallet.transactions = [tx, ...(acct.wallet.transactions || [])].slice(0, 120);
  if (currency === 'coins') {
    if (type === 'earn') {
      acct.wallet.coins += amount;
      acct.wallet.totalCoinsEarned += amount;
    } else {
      acct.wallet.coins = Math.max(0, acct.wallet.coins - amount);
      acct.wallet.totalCoinsSpent += amount;
    }
  } else if (currency === 'diamonds') {
    if (type === 'earn') {
      acct.wallet.diamonds += amount;
      acct.wallet.totalDiamondsEarned += amount;
    } else {
      acct.wallet.diamonds = Math.max(0, acct.wallet.diamonds - amount);
      acct.wallet.totalDiamondsSpent += amount;
    }
  }
  acct.updatedAt = new Date().toISOString();
  return tx;
}

function loadPersistentDb() {
  try {
    if (!fs.existsSync(DB_FILE)) return;
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.rooms)) {
      for (const r of parsed.rooms) {
        if (r?.id) ROOMS.set(r.id, r);
      }
    }
    if (parsed.claims && typeof parsed.claims === 'object') {
      for (const [pid, keys] of Object.entries(parsed.claims)) {
        if (Array.isArray(keys)) REWARD_CLAIMS.set(pid, new Set(keys));
      }
    }
    if (Array.isArray(parsed.leaderboard)) {
      for (const entry of parsed.leaderboard) {
        if (entry?.playerId) LEADERBOARD.set(entry.playerId, entry);
      }
    }
    if (parsed.accounts && typeof parsed.accounts === 'object') {
      for (const [k, acct] of Object.entries(parsed.accounts)) {
        if (acct?.accountKey) PLAYER_ACCOUNTS.set(k, acct);
      }
    }
  } catch (e) {
    console.warn('[ItihasaBackend] Could not load persisted DB:', e);
  }
}

function savePersistentDb() {
  try {
    fs.mkdirSync(DB_DIR, { recursive: true });
    if (fs.existsSync(DB_FILE)) {
      try {
        fs.copyFileSync(DB_FILE, DB_BACKUP);
      } catch {
        // ignore backup copy issue
      }
    }
    const claimsObj = {};
    for (const [pid, set] of REWARD_CLAIMS.entries()) {
      claimsObj[pid] = Array.from(set);
    }
    const accountsObj = {};
    for (const [k, acct] of PLAYER_ACCOUNTS.entries()) {
      accountsObj[k] = acct;
    }
    const snapshot = {
      savedAt: new Date().toISOString(),
      rooms: Array.from(ROOMS.values()),
      claims: claimsObj,
      leaderboard: Array.from(LEADERBOARD.values()),
      accounts: accountsObj
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(snapshot, null, 2), 'utf-8');
  } catch (e) {
    console.error('[ItihasaBackend] Failed saving persistent DB:', e);
  }
}

loadPersistentDb();

function loadThemeQuestionsSync(themeId, count = 10) {
  const fileMap = {
    ramayana: 'ramayana.json',
    mahabharata: 'mahabharata.json',
    ancient_history: 'ancient_history.json',
    medieval_history: 'medieval_history.json',
    modern_history: 'modern_history.json',
    freedom_fighters: 'freedom_fighters.json',
    culture_heritage: 'culture_heritage.json',
    science_math: 'science_math.json',
    sacred_literature: 'sacred_literature.json',
    world_history: 'world_history.json',
    general_knowledge: 'constitution_gk.json'
  };

  const filename = fileMap[themeId] || 'ramayana.json';
  const filePath = path.resolve(process.cwd(), 'public', 'data', 'questions', filename);

  try {
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      if (Array.isArray(data)) {
        const shuffled = [...data].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count).map((q) => ({
          id: q.id,
          category: q.category || themeId,
          subCategory: q.subCategory,
          difficulty: q.difficulty || 'Medium',
          question: q.question,
          options: q.options || [],
          correctAnswer: String(q.correctAnswer),
          explanation: q.explanation || '',
          points: q.points || 100
        }));
      }
    }
  } catch (e) {
    console.error('[ItihasaBackend] Error reading question file:', e);
  }

  return [
    {
      id: 'fallback_1',
      category: themeId,
      question: 'Who wrote the sacred epic Valmiki Ramayana in Sanskrit?',
      options: ['Maharishi Valmiki', 'Ved Vyasa', 'Tulsidas', 'Kalidasa'],
      correctAnswer: 'Maharishi Valmiki',
      explanation: 'Maharishi Valmiki is revered as the Adi Kavi who composed the Ramayana.',
      points: 100
    }
  ];
}

// Clean up expired rooms older than 4 hours
setInterval(() => {
  const now = Date.now();
  let removed = false;
  for (const [id, room] of ROOMS.entries()) {
    if (now - room.updatedAt > 4 * 60 * 60 * 1000) {
      ROOMS.delete(id);
      removed = true;
    }
  }
  if (removed) savePersistentDb();
}, 30 * 60 * 1000).unref?.();

export async function handleItihasaApi(req, res) {
  if (!req.url?.startsWith('/api/')) {
    return false;
  }

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return true;
  }

  const url = new URL(req.url, 'http://localhost:3000');
  const pathname = url.pathname;

  const readJsonBody = () =>
    new Promise((resolve) => {
      let body = '';
      req.on('data', (chunk) => {
        body += chunk;
      });
      req.on('end', () => {
        try {
          resolve(body ? JSON.parse(body) : {});
        } catch {
          resolve({});
        }
      });
    });

  const sendJson = (data, status = 200) => {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(data));
  };

  // HEALTH CHECK
  if (pathname === '/api/health' && req.method === 'GET') {
    sendJson({
      ok: true,
      rooms: ROOMS.size,
      accounts: PLAYER_ACCOUNTS.size,
      leaderboardPlayers: LEADERBOARD.size,
      timestamp: new Date().toISOString()
    });
    return true;
  }

  // --- PLAYER ACCOUNT & ECONOMY STATE ---
  if (pathname === '/api/player/state' && req.method === 'GET') {
    const accountKey = url.searchParams.get('accountKey') || 'guest';
    const playerName = url.searchParams.get('playerName') || undefined;
    const email = url.searchParams.get('email') || undefined;
    const acct = getOrCreateAccount(accountKey, playerName, email);
    sendJson({ success: true, account: acct, missions: TREASURE_MISSION_DEFS });
    return true;
  }

  // One-time safe migration of pre-upgrade local coins (never inflates existing accounts)
  if (pathname === '/api/player/sync-story' && req.method === 'POST') {
    const body = await readJsonBody();
    const { accountKey, playerName, categoryId, currentChapter, completedChapter } = body;
    if (!accountKey || !categoryId) {
      sendJson({ success: false, message: 'Missing accountKey or categoryId' }, 400);
      return true;
    }
    const acct = getOrCreateAccount(accountKey, playerName);
    const prev = acct.storyProgress[categoryId] || { currentChapter: 1, completedChapters: [] };
    const nextCompleted = Array.isArray(prev.completedChapters) ? [...prev.completedChapters] : [];
    let newlyCompleted = false;
    if (completedChapter && !nextCompleted.includes(Number(completedChapter))) {
      nextCompleted.push(Number(completedChapter));
      newlyCompleted = true;
      acct.treasure.metrics.storyChaptersCompleted = (acct.treasure.metrics.storyChaptersCompleted || 0) + 1;
    }
    acct.storyProgress[categoryId] = {
      currentChapter: Math.max(1, Number(currentChapter || prev.currentChapter || 1)),
      completedChapters: nextCompleted.sort((a, b) => a - b),
      lastReadAt: new Date().toISOString()
    };
    acct.updatedAt = new Date().toISOString();
    savePersistentDb();
    sendJson({ success: true, newlyCompleted, account: acct });
    return true;
  }

  // --- 3D AVATAR PURCHASE & SELECTION ---
  if (pathname === '/api/avatars/purchase' && req.method === 'POST') {
    const body = await readJsonBody();
    const { accountKey, avatarId, playerName } = body;
    const spec = SERVER_AVATAR_PRICES[avatarId];
    if (!accountKey || !spec) {
      sendJson({ success: false, message: 'Invalid account or avatarId' }, 400);
      return true;
    }
    const acct = getOrCreateAccount(accountKey, playerName);
    if (acct.avatars.unlockedAvatarIds.includes(avatarId)) {
      sendJson({ success: false, alreadyUnlocked: true, message: `${spec.name} is already unlocked.`, account: acct }, 409);
      return true;
    }
    if (spec.coins > 0 && acct.wallet.coins < spec.coins) {
      sendJson({ success: false, message: `Insufficient coins. Need ${spec.coins} coins (have ${acct.wallet.coins}).` }, 400);
      return true;
    }
    if (spec.diamonds > 0 && acct.wallet.diamonds < spec.diamonds) {
      sendJson({ success: false, message: `Insufficient diamonds. Need ${spec.diamonds} diamonds (have ${acct.wallet.diamonds}).` }, 400);
      return true;
    }

    if (spec.coins > 0) {
      recordWalletTx(acct, {
        type: 'spend',
        currency: 'coins',
        amount: spec.coins,
        reason: `Unlocked 3D Avatar: ${spec.name}`,
        meta: { avatarId }
      });
    }
    if (spec.diamonds > 0) {
      recordWalletTx(acct, {
        type: 'spend',
        currency: 'diamonds',
        amount: spec.diamonds,
        reason: `Unlocked 3D Avatar: ${spec.name}`,
        meta: { avatarId }
      });
    }

    acct.avatars.unlockedAvatarIds.push(avatarId);
    acct.avatars.selectedAvatarId = avatarId;
    acct.avatars.purchases.push({
      avatarId,
      avatarName: spec.name,
      costCoins: spec.coins,
      costDiamonds: spec.diamonds,
      purchasedAt: new Date().toISOString()
    });
    savePersistentDb();
    sendJson({ success: true, avatarId, account: acct });
    return true;
  }

  if (pathname === '/api/avatars/select' && req.method === 'POST') {
    const body = await readJsonBody();
    const { accountKey, avatarId } = body;
    if (!accountKey || !SERVER_AVATAR_PRICES[avatarId]) {
      sendJson({ success: false, message: 'Invalid account or avatarId' }, 400);
      return true;
    }
    const acct = getOrCreateAccount(accountKey);
    if (!acct.avatars.unlockedAvatarIds.includes(avatarId)) {
      sendJson({ success: false, message: 'Avatar is locked. Unlock it first.' }, 403);
      return true;
    }
    acct.avatars.selectedAvatarId = avatarId;
    acct.updatedAt = new Date().toISOString();
    savePersistentDb();
    sendJson({ success: true, selectedAvatarId: avatarId, account: acct });
    return true;
  }

  // --- LEVEL PERFORMANCE REWARD + TREASURE CHEST GENERATION ---
  if (pathname === '/api/economy/level-reward' && req.method === 'POST') {
    const body = await readJsonBody();
    const { accountKey, playerName, themeId, themeName, levelNumber, correctCount, totalQuestions, streak, isBoss } = body;
    if (!accountKey || !themeId || !levelNumber) {
      sendJson({ success: false, message: 'Missing level reward fields' }, 400);
      return true;
    }
    const acct = getOrCreateAccount(accountKey, playerName);
    const totalQ = Math.max(1, Number(totalQuestions || 10));
    const corr = Math.max(0, Math.min(totalQ, Number(correctCount || 0)));
    const accuracy = Math.round((corr / totalQ) * 100);
    const tierKey = `${themeId}_${levelNumber}`;

    // One clear performance-based coin tier (prevents overlapping/repeated payouts)
    let targetTierCoins = 0;
    if (accuracy === 100) targetTierCoins = 250;
    else if (accuracy >= 90) targetTierCoins = 200;
    else if (accuracy >= 80) targetTierCoins = 150;
    else if (accuracy >= 70) targetTierCoins = 120;
    else if (accuracy >= 30) targetTierCoins = 100;

    if (isBoss && accuracy >= 60) {
      targetTierCoins += 150;
    }

    const prevTier = acct.levelRewardTiers[tierKey] || { maxCoinsAwarded: 0, perfectDiamondClaimed: false };
    const coinsToAward = Math.max(0, targetTierCoins - (prevTier.maxCoinsAwarded || 0));

    let diamondsToAward = 0;
    if ((accuracy === 100 || (isBoss && accuracy >= 60)) && !prevTier.perfectDiamondClaimed) {
      diamondsToAward = isBoss ? 15 : 5;
      prevTier.perfectDiamondClaimed = true;
    }

    const isFirstCompletion = (prevTier.maxCoinsAwarded || 0) === 0 && targetTierCoins > 0;
    prevTier.maxCoinsAwarded = Math.max(prevTier.maxCoinsAwarded || 0, targetTierCoins);
    acct.levelRewardTiers[tierKey] = prevTier;

    if (coinsToAward > 0) {
      recordWalletTx(acct, {
        type: 'earn',
        currency: 'coins',
        amount: coinsToAward,
        reason: `${themeName || themeId} Level ${levelNumber} (${accuracy}% accuracy)`,
        meta: { themeId, levelNumber, accuracy }
      });
    }
    if (diamondsToAward > 0) {
      recordWalletTx(acct, {
        type: 'earn',
        currency: 'diamonds',
        amount: diamondsToAward,
        reason: isBoss ? `Boss Challenge Clear (${themeName || themeId} Lvl ${levelNumber})` : `100% Mastery Bonus (${themeName || themeId} Lvl ${levelNumber})`,
        meta: { themeId, levelNumber, accuracy }
      });
    }

    // Update Treasure Hunt mission metrics cleanly
    if (isFirstCompletion) {
      acct.treasure.metrics.levelsCompleted += 1;
    }
    acct.treasure.metrics.questionsCorrect += corr;
    if (accuracy >= 90 && isFirstCompletion) {
      acct.treasure.metrics.highAccuracyLevels += 1;
    }
    acct.treasure.metrics.bestStreak = Math.max(acct.treasure.metrics.bestStreak || 0, Number(streak || 0));
    if ((accuracy === 100 || (isBoss && accuracy >= 60)) && isFirstCompletion) {
      acct.treasure.metrics.specialChallenges += 1;
    }

    // Deterministic unique Chest reward per qualifying level (never duplicated)
    let chestGranted = null;
    if (targetTierCoins > 0) {
      let rarity = null;
      if (isBoss && accuracy >= 60) rarity = 'legendary';
      else if (accuracy === 100 || (levelNumber % 5 === 0 && accuracy >= 80)) rarity = 'epic';
      else if (accuracy >= 80 || levelNumber % 2 === 0) rarity = 'rare';
      else if (levelNumber === 1 || levelNumber % 2 === 1) rarity = 'common';

      if (rarity) {
        const chestId = `chest_${themeId}_lvl_${levelNumber}`;
        const exists = acct.treasure.chests.some((c) => c.id === chestId);
        if (!exists) {
          chestGranted = {
            id: chestId,
            rarity,
            title: `${rarity.charAt(0).toUpperCase() + rarity.slice(1)} Relic Chest`,
            source: `${themeName || themeId} • Level ${levelNumber}`,
            claimed: false,
            earnedAt: new Date().toISOString(),
            reward: null
          };
          acct.treasure.chests.unshift(chestGranted);
        }
      }
    }

    savePersistentDb();
    sendJson({
      success: true,
      accuracy,
      coinsAwarded: coinsToAward,
      diamondsAwarded: diamondsToAward,
      chestGranted,
      alreadyRewarded: coinsToAward === 0 && diamondsToAward === 0,
      account: acct
    });
    return true;
  }

  // --- OPEN TREASURE CHEST (ONE-TIME ATOMIC CLAIM) ---
  if (pathname === '/api/treasure/open' && req.method === 'POST') {
    const body = await readJsonBody();
    const { accountKey, chestId } = body;
    if (!accountKey || !chestId) {
      sendJson({ success: false, message: 'Missing accountKey or chestId' }, 400);
      return true;
    }
    const acct = getOrCreateAccount(accountKey);
    const chest = acct.treasure.chests.find((c) => c.id === chestId);
    if (!chest) {
      sendJson({ success: false, message: 'Treasure chest not found' }, 404);
      return true;
    }
    if (chest.claimed) {
      sendJson({ success: false, alreadyClaimed: true, message: 'This chest has already been opened and claimed.' }, 409);
      return true;
    }

    // Deterministic hash roll from chestId + accountKey
    const hash = `${accountKey}:${chestId}`.split('').reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 9973, 7);
    let coins = 100;
    let diamonds = 0;
    let collectible = null;

    if (chest.rarity === 'common') {
      coins = 80 + (hash % 61); // 80-140
    } else if (chest.rarity === 'rare') {
      coins = 150 + (hash % 91); // 150-240
      diamonds = 5 + (hash % 8); // 5-12
      collectible = RELIC_POOL[hash % RELIC_POOL.length];
    } else if (chest.rarity === 'epic') {
      coins = 260 + (hash % 101); // 260-360
      diamonds = 15 + (hash % 15); // 15-29
      collectible = RELIC_POOL[(hash + 3) % RELIC_POOL.length];
    } else if (chest.rarity === 'legendary') {
      coins = 450;
      diamonds = 35 + (hash % 21); // 35-55
      collectible = RELIC_POOL[(hash + 5) % RELIC_POOL.length];
    }

    if (coins > 0) {
      recordWalletTx(acct, {
        type: 'earn',
        currency: 'coins',
        amount: coins,
        reason: `Opened ${chest.title} (${chest.source})`,
        meta: { chestId, rarity: chest.rarity }
      });
    }
    if (diamonds > 0) {
      recordWalletTx(acct, {
        type: 'earn',
        currency: 'diamonds',
        amount: diamonds,
        reason: `Gems inside ${chest.title}`,
        meta: { chestId, rarity: chest.rarity }
      });
    }
    if (collectible && !acct.treasure.collectibles.includes(collectible)) {
      acct.treasure.collectibles.push(collectible);
    }

    chest.claimed = true;
    chest.claimedAt = new Date().toISOString();
    chest.reward = { coins, diamonds, collectible };
    acct.treasure.metrics.chestsOpened = (acct.treasure.metrics.chestsOpened || 0) + 1;

    savePersistentDb();
    sendJson({ success: true, chest, reward: chest.reward, account: acct });
    return true;
  }

  // --- CLAIM TREASURE HUNT MISSION ---
  if (pathname === '/api/treasure/claim-mission' && req.method === 'POST') {
    const body = await readJsonBody();
    const { accountKey, missionId } = body;
    const def = TREASURE_MISSION_DEFS.find((m) => m.id === missionId);
    if (!accountKey || !def) {
      sendJson({ success: false, message: 'Invalid account or missionId' }, 400);
      return true;
    }
    const acct = getOrCreateAccount(accountKey);
    if (acct.treasure.claimedMissions.includes(missionId)) {
      sendJson({ success: false, alreadyClaimed: true, message: 'Mission reward already claimed.' }, 409);
      return true;
    }
    const currentProgress = Number(acct.treasure.metrics[def.metric] || 0);
    if (currentProgress < def.target) {
      sendJson({ success: false, message: `Mission incomplete (${currentProgress}/${def.target})` }, 400);
      return true;
    }

    acct.treasure.claimedMissions.push(missionId);
    if (def.rewardCoins > 0) {
      recordWalletTx(acct, {
        type: 'earn',
        currency: 'coins',
        amount: def.rewardCoins,
        reason: `Treasure Mission: ${def.title}`,
        meta: { missionId }
      });
    }
    if (def.rewardDiamonds > 0) {
      recordWalletTx(acct, {
        type: 'earn',
        currency: 'diamonds',
        amount: def.rewardDiamonds,
        reason: `Treasure Mission Gems: ${def.title}`,
        meta: { missionId }
      });
    }

    savePersistentDb();
    sendJson({ success: true, missionId, account: acct });
    return true;
  }

  // REWARDS CLAIM VALIDATION (Daily missions, legacy achievements, hidden map chests)
  if (pathname === '/api/rewards/claim' && req.method === 'POST') {
    const body = await readJsonBody();
    const playerId = String(body.playerId || '').trim();
    const accountKey = String(body.accountKey || '').trim();
    const rewardKey = String(body.rewardKey || '').trim();
    const goldAmount = Math.max(0, Math.min(2000, Number(body.goldAmount || 0)));
    const diamondAmount = Math.max(0, Math.min(100, Number(body.diamondAmount || 0)));
    if (!playerId || !rewardKey) {
      sendJson({ success: false, message: 'Missing playerId or rewardKey' }, 400);
      return true;
    }
    let set = REWARD_CLAIMS.get(playerId);
    if (!set) {
      set = new Set();
      REWARD_CLAIMS.set(playerId, set);
    }
    if (set.has(rewardKey)) {
      sendJson({ success: false, alreadyClaimed: true, message: 'Reward already claimed.' }, 409);
      return true;
    }
    set.add(rewardKey);

    if (accountKey) {
      const acct = getOrCreateAccount(accountKey);
      if (goldAmount > 0) {
        recordWalletTx(acct, {
          type: 'earn',
          currency: 'coins',
          amount: goldAmount,
          reason: String(body.reason || `Reward: ${rewardKey}`),
          meta: { rewardKey }
        });
      }
      if (diamondAmount > 0) {
        recordWalletTx(acct, {
          type: 'earn',
          currency: 'diamonds',
          amount: diamondAmount,
          reason: String(body.reason || `Gem Reward: ${rewardKey}`),
          meta: { rewardKey }
        });
      }
    }

    savePersistentDb();
    sendJson({ success: true, rewardKey, goldAwarded: goldAmount, diamondAwarded: diamondAmount });
    return true;
  }

  if (pathname === '/api/rewards/claims' && req.method === 'GET') {
    const playerId = url.searchParams.get('playerId') || '';
    const claims = Array.from(REWARD_CLAIMS.get(playerId) || []);
    sendJson({ success: true, claims });
    return true;
  }

  // LEADERBOARD SUBMIT & QUERY
  if (pathname === '/api/leaderboard/submit' && req.method === 'POST') {
    const body = await readJsonBody();
    const playerId = String(body.playerId || '').trim();
    const playerName = String(body.playerName || 'Seeker of Wisdom').trim().slice(0, 40);
    if (!playerId) {
      sendJson({ success: false, message: 'Missing playerId' }, 400);
      return true;
    }
    const existing = LEADERBOARD.get(playerId);
    const totalScore = Math.max(0, Math.min(10000000, Number(body.totalScore || 0)));
    const goldCoins = Math.max(0, Math.min(1000000, Number(body.goldCoins || 0)));
    const levelsCompleted = Math.max(0, Math.min(1000, Number(body.levelsCompleted || 0)));
    const accuracy = Math.max(0, Math.min(100, Number(body.accuracy || 0)));
    const safeEntry = {
      playerId,
      playerName,
      avatar: body.avatar ? String(body.avatar) : existing?.avatar,
      rankTitle: String(body.rankTitle || existing?.rankTitle || 'Beginner'),
      totalScore: existing ? Math.max(existing.totalScore, totalScore) : totalScore,
      goldCoins: Math.max(0, goldCoins),
      levelsCompleted: existing ? Math.max(existing.levelsCompleted, levelsCompleted) : levelsCompleted,
      accuracy,
      updatedAt: new Date().toISOString()
    };
    LEADERBOARD.set(playerId, safeEntry);
    savePersistentDb();
    sendJson({ success: true, entry: safeEntry });
    return true;
  }

  if (pathname === '/api/leaderboard' && req.method === 'GET') {
    const friendsParam = (url.searchParams.get('friends') || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const all = Array.from(LEADERBOARD.values()).sort((a, b) => b.totalScore - a.totalScore);
    const globalTop = all.slice(0, 50);
    const friendsList =
      friendsParam.length > 0
        ? all.filter((e) => friendsParam.includes(e.playerId) || friendsParam.includes(e.playerName))
        : globalTop.slice(0, 15);
    sendJson({ success: true, global: globalTop, friends: friendsList });
    return true;
  }

  if (!pathname.startsWith('/api/multiplayer')) {
    return false;
  }

  // 1. CREATE ROOM
  if (pathname === '/api/multiplayer/create' && req.method === 'POST') {
    const body = await readJsonBody();
    const { themeId, themeName, creatorName, creatorId } = body;
    const roomId = 'QUEST-' + Math.floor(1000 + Math.random() * 9000);
    const questions = loadThemeQuestionsSync(themeId || 'ramayana', 10);

    const room = {
      id: roomId,
      themeId: themeId || 'ramayana',
      themeName: themeName || 'Ramayana',
      creatorId: creatorId || 'player_1',
      status: 'waiting',
      players: [
        {
          id: creatorId || 'player_1',
          name: creatorName || 'Player 1',
          isReady: true,
          score: 0,
          cheeseCount: 0,
          answeredCurrent: false,
          selectedOption: null,
          isCorrect: null
        }
      ],
      currentQuestionIndex: 0,
      questions,
      currentTurnPlayerId: creatorId || 'player_1',
      nextChooserPlayerId: null,
      winnerId: null,
      isDraw: false,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    ROOMS.set(roomId, room);
    savePersistentDb();
    sendJson({ success: true, room });
    return true;
  }

  // 2. JOIN ROOM
  if (pathname === '/api/multiplayer/join' && req.method === 'POST') {
    const body = await readJsonBody();
    const { roomId, playerName, playerId } = body;
    const room = ROOMS.get(roomId);
    if (!room) {
      sendJson({ success: false, message: 'Room not found. Please verify your invite code.' }, 404);
      return true;
    }

    let player = room.players.find((p) => p.id === playerId);
    if (!player) {
      if (room.players.length >= 2) {
        sendJson({ success: false, message: 'This multiplayer room already has 2 active players.' }, 400);
        return true;
      }
      player = {
        id: playerId,
        name: playerName || 'Player 2',
        isReady: true,
        score: 0,
        cheeseCount: 0,
        answeredCurrent: false,
        selectedOption: null,
        isCorrect: null
      };
      room.players.push(player);
    } else if (playerName) {
      player.name = playerName;
    }

    room.updatedAt = Date.now();
    savePersistentDb();
    sendJson({ success: true, room });
    return true;
  }

  // 3. GET ROOM STATE
  if (pathname.startsWith('/api/multiplayer/room/') && req.method === 'GET') {
    const roomId = pathname.split('/').pop() || '';
    const room = ROOMS.get(roomId);
    if (!room) {
      sendJson({ success: false, message: 'Room not found' }, 404);
      return true;
    }
    sendJson({ success: true, room });
    return true;
  }

  // 4. START GAME
  if (pathname === '/api/multiplayer/start' && req.method === 'POST') {
    const body = await readJsonBody();
    const { roomId } = body;
    const room = ROOMS.get(roomId);
    if (!room) {
      sendJson({ success: false, message: 'Room not found' }, 404);
      return true;
    }
    if (room.players.length < 2) {
      sendJson({ success: false, message: 'Waiting for friend to join.' }, 400);
      return true;
    }
    room.status = 'playing';
    room.currentQuestionIndex = 0;
    room.currentTurnPlayerId = room.players[0].id;
    room.updatedAt = Date.now();
    savePersistentDb();
    sendJson({ success: true, room });
    return true;
  }

  // 5. SUBMIT ANSWER
  if (pathname === '/api/multiplayer/answer' && req.method === 'POST') {
    const body = await readJsonBody();
    const { roomId, playerId, selectedOption } = body;
    const room = ROOMS.get(roomId);
    if (!room) {
      sendJson({ success: false, message: 'Room not found' }, 404);
      return true;
    }
    const player = room.players.find((p) => p.id === playerId);
    if (!player) {
      sendJson({ success: false, message: 'Player not in room' }, 400);
      return true;
    }
    if (player.answeredCurrent) {
      sendJson({ success: false, message: 'Answer already submitted for this question.' }, 400);
      return true;
    }

    const currentQ = room.questions[room.currentQuestionIndex];
    const isCorrect =
      String(selectedOption).trim().toLowerCase() === String(currentQ.correctAnswer).trim().toLowerCase();

    player.answeredCurrent = true;
    player.selectedOption = selectedOption;
    player.isCorrect = isCorrect;
    if (isCorrect) {
      player.score += currentQ.points || 100;
      player.cheeseCount += 1;
    }

    const allAnswered = room.players.length === 2 && room.players.every((p) => p.answeredCurrent);
    if (!allAnswered) {
      const otherPlayer = room.players.find((p) => p.id !== playerId);
      if (otherPlayer) room.currentTurnPlayerId = otherPlayer.id;
    } else {
      room.status = 'review';
      const [p1, p2] = room.players;
      if (p1.isCorrect && !p2.isCorrect) {
        room.nextChooserPlayerId = p1.id;
      } else if (!p1.isCorrect && p2.isCorrect) {
        room.nextChooserPlayerId = p2.id;
      } else {
        room.nextChooserPlayerId = room.currentTurnPlayerId;
      }
    }

    room.updatedAt = Date.now();
    savePersistentDb();
    sendJson({ success: true, room, isCorrect });
    return true;
  }

  // 6. NEXT QUESTION
  if (pathname === '/api/multiplayer/next-question' && req.method === 'POST') {
    const body = await readJsonBody();
    const { roomId } = body;
    const room = ROOMS.get(roomId);
    if (!room) {
      sendJson({ success: false, message: 'Room not found' }, 404);
      return true;
    }

    room.players.forEach((p) => {
      p.answeredCurrent = false;
      p.selectedOption = null;
      p.isCorrect = null;
    });

    if (room.currentQuestionIndex + 1 >= room.questions.length) {
      room.status = 'completed';
      const [p1, p2] = room.players;
      if (p1.score > p2.score) {
        room.winnerId = p1.id;
        room.isDraw = false;
      } else if (p2.score > p1.score) {
        room.winnerId = p2.id;
        room.isDraw = false;
      } else {
        room.winnerId = null;
        room.isDraw = true;
      }
    } else {
      room.currentQuestionIndex += 1;
      room.status = 'playing';
      room.currentTurnPlayerId = room.nextChooserPlayerId || room.players[0].id;
    }

    room.updatedAt = Date.now();
    savePersistentDb();
    sendJson({ success: true, room });
    return true;
  }

  // 7. REMATCH / REPLAY
  if (pathname === '/api/multiplayer/replay' && req.method === 'POST') {
    const body = await readJsonBody();
    const { roomId } = body;
    const room = ROOMS.get(roomId);
    if (!room) {
      sendJson({ success: false, message: 'Room not found' }, 404);
      return true;
    }
    room.questions = loadThemeQuestionsSync(room.themeId, 10);
    room.currentQuestionIndex = 0;
    room.status = 'playing';
    room.winnerId = null;
    room.isDraw = false;
    room.players.forEach((p) => {
      p.score = 0;
      p.cheeseCount = 0;
      p.answeredCurrent = false;
      p.selectedOption = null;
      p.isCorrect = null;
    });
    room.currentTurnPlayerId = room.players[0].id;
    room.updatedAt = Date.now();
    savePersistentDb();
    sendJson({ success: true, room });
    return true;
  }

  // 8. LEAVE ROOM
  if (pathname === '/api/multiplayer/leave' && req.method === 'POST') {
    const body = await readJsonBody();
    const { roomId, playerId } = body;
    const room = ROOMS.get(roomId);
    if (room) {
      room.players = room.players.filter((p) => p.id !== playerId);
      if (room.players.length === 0) {
        ROOMS.delete(roomId);
      } else {
        room.status = 'waiting';
        room.updatedAt = Date.now();
      }
      savePersistentDb();
    }
    sendJson({ success: true });
    return true;
  }

  sendJson({ error: 'Endpoint not found' }, 404);
  return true;
}
