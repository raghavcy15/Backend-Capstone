import Recipe from '../models/Recipe.js';
import Comment from '../models/Comment.js';

export async function listRecipes(req, res) {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(24, Math.max(1, Number.parseInt(req.query.limit, 10) || 9));
  const search = String(req.query.search || '').trim();
  const category = String(req.query.category || '').trim();
  const filter = { isApproved: true };
  if (category) filter.category = new RegExp(category.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
  if (search) {
    const safe = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [{ title: new RegExp(safe, 'i') }, { category: new RegExp(safe, 'i') }, { ingredients: new RegExp(safe, 'i') }];
  }
  const [recipes, total] = await Promise.all([
    Recipe.find(filter).populate('author', 'name').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Recipe.countDocuments(filter)
  ]);
  const ids = recipes.map(r => r._id);
  const ratings = await Comment.aggregate([
    { $match: { recipe: { $in: ids } } },
    { $group: { _id: '$recipe', average: { $avg: '$rating' }, count: { $sum: 1 } } }
  ]);
  const ratingMap = new Map(ratings.map(r => [String(r._id), { averageRating: Number(r.average.toFixed(1)), ratingCount: r.count }]));
  res.json({ recipes: recipes.map(r => ({ ...r.toObject(), ...(ratingMap.get(String(r._id)) || { averageRating: 0, ratingCount: 0 }) })), page, pages: Math.ceil(total / limit), total });
}
export async function getRecipe(req, res) {
  const recipe = await Recipe.findById(req.params.id).populate('author', 'name');
  if (!recipe || (!recipe.isApproved && String(recipe.author?._id) !== String(req.user?._id) && req.user?.role !== 'admin')) return res.status(404).json({ message: 'Recipe not found' });
  const [rating] = await Comment.aggregate([{ $match: { recipe: recipe._id } }, { $group: { _id: null, average: { $avg: '$rating' }, count: { $sum: 1 } } }]);
  res.json({ recipe: { ...recipe.toObject(), averageRating: Number((rating?.average || 0).toFixed(1)), ratingCount: rating?.count || 0 } });
}
export async function createRecipe(req, res) {
  const { title, description, ingredients, steps, category, imageUrl } = req.body;
  if (!title || !description || !category || !Array.isArray(ingredients) || !ingredients.length || !Array.isArray(steps) || !steps.length)
    return res.status(400).json({ message: 'Title, description, category, ingredients and steps are required' });
  const recipe = await Recipe.create({ title, description, ingredients, steps, category, imageUrl, author: req.user._id });
  res.status(201).json({ recipe });
}
export async function updateRecipe(req, res) {
  const recipe = await Recipe.findById(req.params.id);
  if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
  if (String(recipe.author) !== String(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Not allowed to edit this recipe' });
  const allowed = ['title', 'description', 'ingredients', 'steps', 'category', 'imageUrl'];
  allowed.forEach(key => { if (req.body[key] !== undefined) recipe[key] = req.body[key]; });
  await recipe.save();
  res.json({ recipe });
}
export async function deleteRecipe(req, res) {
  const recipe = await Recipe.findById(req.params.id);
  if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
  if (String(recipe.author) !== String(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Not allowed to delete this recipe' });
  await Promise.all([recipe.deleteOne(), Comment.deleteMany({ recipe: recipe._id })]);
  res.json({ message: 'Recipe deleted' });
}
export async function reportRecipe(req, res) {
  const reason = String(req.body.reason || '').trim().slice(0, 300);
  if (!reason) return res.status(400).json({ message: 'Please provide a report reason' });
  const recipe = await Recipe.findById(req.params.id);
  if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
  if (String(recipe.author) === String(req.user._id)) return res.status(400).json({ message: 'You cannot report your own recipe' });
  recipe.isReported = true; recipe.reportReason = reason; recipe.reportCount += 1;
  await recipe.save();
  res.json({ message: 'Recipe reported to moderators' });
}
