import mongoose from 'mongoose';
const recipeSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, required: true, maxlength: 1000 },
  ingredients: [{ type: String, required: true, trim: true }],
  steps: [{ type: String, required: true, trim: true }],
  category: { type: String, required: true, trim: true, maxlength: 40 },
  imageUrl: { type: String, default: '' },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  isApproved: { type: Boolean, default: true },
  isReported: { type: Boolean, default: false },
  reportReason: { type: String, default: '' },
  reportCount: { type: Number, default: 0 }
}, { timestamps: true });
recipeSchema.index({ title: 'text', category: 'text', ingredients: 'text' });
export default mongoose.model('Recipe', recipeSchema);
