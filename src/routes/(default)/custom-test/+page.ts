import { recommendations } from '$lib/recommendations';

export const load = async () => {
  // We're only providing the recommendations, the questions will be loaded from the user's uploaded CSV
  return {
    recommendations,
    questions: [] // Empty array as we'll be using user-uploaded questions
  };
};
