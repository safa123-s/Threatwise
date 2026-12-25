import StoryAdventurePlaceholder from './StoryAdventurePlaceholder';
import DetectivePuzzlePlaceholder from './DetectivePuzzlePlaceholder';
import CyberScenarioPlaceholder from './CyberScenarioPlaceholder';
import ScamAwarenessPlaceholder from './ScamAwarenessPlaceholder';

/**
 * Maps each age group ID to its corresponding game placeholder component.
 * Later, replace each placeholder with the real interactive game component.
 */
export const GAME_COMPONENTS_BY_AGE = {
  '6-12': StoryAdventurePlaceholder,
  '13-17': DetectivePuzzlePlaceholder,
  '18-59': CyberScenarioPlaceholder,
  '60+': ScamAwarenessPlaceholder,
};

export {
  StoryAdventurePlaceholder,
  DetectivePuzzlePlaceholder,
  CyberScenarioPlaceholder,
  ScamAwarenessPlaceholder,
};
