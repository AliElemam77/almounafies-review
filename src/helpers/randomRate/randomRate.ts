export const formatRating = () => {
  const random = Math.random() * (10 - 7) + 7;
  return random.toFixed(1);
};