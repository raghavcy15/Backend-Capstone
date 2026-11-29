import mongoose from 'mongoose';
const commentSchema = new mongoose.Schema({
  recipe: { type: mongoose.Schema.Types.ObjectId, ref: 'Recipe', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  text: { type: String, required: true, trim: true, maxlength: 1000 },
  rating: { type: Number, required: true, min: 1, max: 5 }
}, { timestamps: true });
commentSchema.index({ recipe: 1, user: 1 }, { unique: true });
export default mongoose.model('Comment', commentSchema);
