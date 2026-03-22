import { results } from '../data/results';

/**
 * Given an array of selected answer objects (each with a `scores` map),
 * tallies all points and returns the matching result persona.
 */
export function calculateResult(selectedAnswers) {
  // Initialize score tally for all personas
  const tally = Object.keys(results).reduce((acc, id) => {
    acc[id] = 0;
    return acc;
  }, {});

  // Sum all points from each selected answer
  for (const answer of selectedAnswers) {
    for (const [persona, points] of Object.entries(answer.scores)) {
      if (tally[persona] !== undefined) {
        tally[persona] += points;
      }
    }
  }

  // Find the persona with the highest score
  const winnerId = Object.entries(tally).reduce((best, [id, score]) => {
    return score > (tally[best] ?? -Infinity) ? id : best;
  }, Object.keys(tally)[0]);

  return results[winnerId];
}
