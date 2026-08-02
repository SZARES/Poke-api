export const formatHeight = (decimeters: number): string => {
  const meters = decimeters / 10;
  return `${meters.toFixed(1)} m`;
};

export const formatWeight = (hectograms: number): string => {
  const kg = hectograms / 10;
  return `${kg.toFixed(1)} kg`;
};
