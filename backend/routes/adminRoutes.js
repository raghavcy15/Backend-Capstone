import { Router } from 'express';
import { reportedRecipes, moderateRecipe } from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/auth.js';
const router = Router();
router.use(protect, adminOnly);
router.get('/reported-recipes', reportedRecipes);
router.patch('/recipes/:id', moderateRecipe);
export default router;
