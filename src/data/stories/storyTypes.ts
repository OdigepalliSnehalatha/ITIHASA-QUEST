// ITIHASA QUEST — Story Mode Types & Contracts

export interface StoryChapter {
  id: string;
  chapterNumber: number;
  title: string;
  introduction: string;
  paragraphs: string[];
  characters: string[];
  mainEvents: string[];
  importantPlaces: string[];
  interestingFacts: string[];
  moralOrSignificance: string;
  illustration: string;
  secondaryIllustration?: string;
  recap: string[];
}

export interface CategoryStoryCollection {
  categoryId: string;
  categoryName: string;
  subtitle: string;
  epistemicNote: string; // Clearly frames traditional vs. documented historical scholarship
  chapters: StoryChapter[];
}

export interface LevelStoryIntro {
  levelNumber: number;
  levelTitle: string;
  storyParagraph: string; // ~85-140 words matching exact category & level
  missionObjective: string;
  keyFigures: string[];
  primaryIllustration: string;
  secondaryIllustration?: string;
}
