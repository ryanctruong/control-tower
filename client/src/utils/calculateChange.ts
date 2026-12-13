export const calculateChange = (
  current: number | null,
  previous: number | null,
) => {
  if (current === null || previous === null || previous === 0) return null;
  return ((current - previous) / previous) * 100;
};
