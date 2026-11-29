import User from '../models/User.js';
import Recipe from '../models/Recipe.js';
import mongoose from 'mongoose';

// Favourites are stored as an array on the user document to keep the core collections compact.
export async function listFavourites(req, res) {
  const user = await User.findById(req.user._id).populate({ path: 'favourites', populate: { path: 'author', select: 'name' } });
  res.json({ favourites: user.favourites || [] });
}
export async function addFavourite(req, res) {
  if (!mongoose.isValidObjectId(req.params.recipeId)) return res.status(400).json({ message: 'Invalid recipe id' });
  const recipe = await Recipe.findById(req.params.recipeId);
  if (!recipe || !recipe.isApproved) return res.status(404).json({ message: 'Recipe not found' });
  await User.updateOne({ _id: req.user._id }, { $addToSet: { favourites: recipe._id } });
  res.json({ message: 'Added to favourites' });
}
export async function removeFavourite(req, res) {
  await User.updateOne({ _id: req.user._id }, { $pull: { favourites: req.params.recipeId } });
  res.json({ message: 'Removed from favourites' });
}
