import MealPlan from '../models/MealPlan.js';
import Recipe from '../models/Recipe.js';
export async function getPlan(req, res) {
  const weekStart = String(req.query.weekStart || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(weekStart)) return res.status(400).json({ message: 'weekStart must be YYYY-MM-DD' });
  const plan = await MealPlan.findOne({ user: req.user._id, weekStart }).populate('entries.recipe', 'title imageUrl category');
  res.json({ plan: plan || { weekStart, entries: [] } });
}
export async function addPlanEntry(req, res) {
  const { weekStart, date, meal, recipeId } = req.body;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(weekStart || '') || !/^\d{4}-\d{2}-\d{2}$/.test(date || '') || !['Breakfast','Lunch','Dinner','Snack'].includes(meal))
    return res.status(400).json({ message: 'Valid weekStart, date and meal are required' });
  const recipe = await Recipe.findOne({ _id: recipeId, isApproved: true });
  if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
  const plan = await MealPlan.findOneAndUpdate(
    { user: req.user._id, weekStart },
    { $push: { entries: { recipe: recipe._id, date, meal } } },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  ).populate('entries.recipe', 'title imageUrl category');
  res.status(201).json({ plan });
}
export async function removePlanEntry(req, res) {
  const plan = await MealPlan.findOneAndUpdate(
    { user: req.user._id, 'entries._id': req.params.entryId },
    { $pull: { entries: { _id: req.params.entryId } } },
    { new: true }
  ).populate('entries.recipe', 'title imageUrl category');
  if (!plan) return res.status(404).json({ message: 'Meal plan entry not found' });
  res.json({ plan });
}
