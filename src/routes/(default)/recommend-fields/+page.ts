import { recommendations } from '$lib/recommendations';

export const load = () => {
  return {
    recommend_fields: recommendations
  };
};
