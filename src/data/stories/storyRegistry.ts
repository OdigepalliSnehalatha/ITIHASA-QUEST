import { AdventureThemeConfig } from '../adventureThemes';
import { CategoryStoryCollection, LevelStoryIntro, StoryChapter } from './storyTypes';
import { STORY_COLLECTIONS_PART_1 } from './storyCatalogPart1';
import { STORY_COLLECTIONS_PART_2 } from './storyCatalogPart2';

export type { StoryChapter, CategoryStoryCollection, LevelStoryIntro };

export const ALL_STORY_COLLECTIONS: CategoryStoryCollection[] = [
  ...STORY_COLLECTIONS_PART_1,
  ...STORY_COLLECTIONS_PART_2
];

export function getCategoryStoryCollection(categoryId: string): CategoryStoryCollection {
  return (
    ALL_STORY_COLLECTIONS.find((c) => c.categoryId === categoryId) ||
    ALL_STORY_COLLECTIONS[0]
  );
}

/**
 * Produces a distinct 90–140 word Level Story Introduction specific to the category AND exact level number.
 * Uses the category's chapter sequence, geographical/historical landmarks, and level progression
 * so every level carries unique narrative context, mission goal, key figures, and 3D visuals.
 */
export function getLevelStoryIntro(
  theme: AdventureThemeConfig,
  levelNumber: number,
  sampleSubTopics: string[] = []
): LevelStoryIntro {
  const collection = getCategoryStoryCollection(theme.id);
  const chapters = collection.chapters;
  const totalLevels = Math.max(1, theme.totalLevels || 62);

  // Map levelNumber cleanly across the 10 narrative arcs + fine-grained chapter beat
  const progressFraction = Math.min(0.999, Math.max(0, (levelNumber - 1) / totalLevels));
  const chapterIndex = Math.min(chapters.length - 1, Math.floor(progressFraction * chapters.length));
  const chapter = chapters[chapterIndex];
  const nextChapter = chapters[Math.min(chapters.length - 1, chapterIndex + 1)];

  // Determine closest landmark around this level
  const milestoneLandmark =
    [...theme.landmarks].reverse().find((l) => levelNumber >= l.atLevel) || theme.landmarks[0];

  const isBoss = levelNumber > 0 && levelNumber % 10 === 0;
  const stageInChapter = ((levelNumber - 1) % 6) + 1;

  const beatFlavors = [
    'At the dawn of this stage, scouts examine fresh inscriptions and local chronicles along the way.',
    'As shadows lengthen across carved sandstone courtyards, deeper testimonies come into view.',
    'Crossing river ferries and archive halls reveals forgotten links between towering figures and ordinary citizens.',
    'At the crossroads of strategy and conscience, careful scrutiny separates legend from verified record.',
    'Nearing the crest of this chronicle chapter, enduring principles shine through every trial.',
    'Consolidating every clue uncovered thus far prepares your expedition for the next threshold ahead.'
  ];
  const stageFlavor = beatFlavors[(levelNumber - 1) % beatFlavors.length];

  const place = chapter.importantPlaces[(levelNumber - 1) % chapter.importantPlaces.length] || milestoneLandmark.title;
  const eventFocus = chapter.mainEvents[(levelNumber - 1) % chapter.mainEvents.length] || chapter.title;
  const figures = chapter.characters.slice(0, 3);
  const topicNote =
    sampleSubTopics.length > 0
      ? `Expect sharp inquiries touching ${sampleSubTopics.slice(0, 2).join(' and ')}.`
      : `Expect decisive challenges centered around ${eventFocus}.`;

  const levelTitle = isBoss
    ? `Grand Trial of ${milestoneLandmark.title}: ${chapter.title}`
    : `${milestoneLandmark.title} — Stage ${levelNumber}: ${chapter.title.split(':')[0]}`;

  // Construct cohesive ~105-135 word story paragraph matching exact category & level
  const storyParagraph =
    `Your expedition in ${theme.name} reaches ${place} during Stage ${levelNumber} of ${totalLevels}, guided by the arc of "${chapter.title}." ` +
    `${chapter.introduction} Around the milestone of ${milestoneLandmark.title} (${milestoneLandmark.description.toLowerCase()}), travelers encounter accounts tied to ${figures.join(', ')}—examining how ${eventFocus.toLowerCase()} shaped ${chapterIndex < chapters.length - 1 ? `the transition toward ${nextChapter.title}` : 'this saga’s culmination'}. ` +
    `${stageFlavor} ${topicNote} ` +
    `Take note of what makes ${place} historic before stepping onto the trial floor, because clarity and calm recall will guide your choices ahead.`;

  const missionObjective = isBoss
    ? `Master 15 high-difficulty Boss Trials across ${place} with at least 60% accuracy to earn a Legendary Chest & Diamond bonus.`
    : `Navigate 10 curated questions anchored around "${eventFocus}" in ${place} while protecting streaks for bonus coins & treasure progress.`;

  // Select 1-2 category 3D illustrations progressively matching chapter index
  const primaryIllustration = chapter.illustration;
  const secondaryIllustration =
    nextChapter.illustration !== chapter.illustration
      ? nextChapter.illustration
      : `/assets/categories/${theme.id}/opening_0${((chapterIndex + 2) % 7) + 1}.webp`;

  return {
    levelNumber,
    levelTitle,
    storyParagraph,
    missionObjective,
    keyFigures: figures,
    primaryIllustration,
    secondaryIllustration
  };
}
