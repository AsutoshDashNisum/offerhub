// Make this module minimal and use dynamic import to avoid evaluation-time errors
export const fetchProductCategories = async () => {
  try {
    const mod = await import('../offersData.js');
    return mod.offersData || [];
  } catch (err) {
    // If dynamic import fails, return an empty array to avoid 500s
    console.error('Failed to load local offersData:', err);
    return [];
  }
};
