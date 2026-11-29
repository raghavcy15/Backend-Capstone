import Recipe from '../models/Recipe.js';
export async function reportedRecipes(_req, res) {
  const recipes = await Recipe.find({ isReported: true }).populate('author', 'name email').sort({ updatedAt: -1 });
  res.json({ recipes });
}
export async function moderateRecipe(req, res) {
  const { action } = req.body;
  if (!['approve', 'remove', 'clear-report'].includes(action)) return res.status(400).json({ message: 'Invalid moderation action' });
  const recipe = await Recipe.findById(req.params.id);
  if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
  if (action === 'remove') await recipe.deleteOne();
  else {
    if (action === 'approve') recipe.isApproved = true;
    recipe.isReported = false; recipe.reportReason = '';
    await recipe.save();
  }
  res.json({ message: `Recipe ${action} completed` });
}
