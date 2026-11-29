import mongoose from 'mongoose';
const mealPlanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  weekStart: { type: String, required: true },
  entries: [{
    recipe: { type: mongoose.Schema.Types.ObjectId, ref: 'Recipe', required: true },
    date: { type: String, required: true },
    meal: { type: String, enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack'], required: true }
  }]
}, { timestamps: true });
mealPlanSchema.index({ user: 1, weekStart: 1 }, { unique: true });
export default mongoose.model('MealPlan', mealPlanSchema);
