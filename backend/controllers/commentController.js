import Comment from '../models/Comment.js';
import Recipe from '../models/Recipe.js';
export async function listComments(req, res) {
  const comments = await Comment.find({ recipe: req.params.recipeId }).populate('user', 'name avatarUrl').sort({ createdAt: -1 });
  res.json({ comments });
}
export async function addComment(req, res) {
  const rating = Number(req.body.rating);
  const text = String(req.body.text || '').trim();
  if (!Number.isInteger(rating) || rating < 1 || rating > 5 || !text) return res.status(400).json({ message: 'A comment and rating from 1 to 5 are required' });
  if (!(await Recipe.findById(req.body.recipeId))) return res.status(404).json({ message: 'Recipe not found' });
  try {
    const comment = await Comment.create({ recipe: req.body.recipeId, user: req.user._id, text, rating });
    await comment.populate('user', 'name avatarUrl');
    res.status(201).json({ comment });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'You have already reviewed this recipe' });
    throw error;
  }
}
export async function removeComment(req, res) {
  const comment = await Comment.findById(req.params.id);
  if (!comment) return res.status(404).json({ message: 'Comment not found' });
  if (String(comment.user) !== String(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Not allowed' });
  await comment.deleteOne();
  res.json({ message: 'Comment deleted' });
}
