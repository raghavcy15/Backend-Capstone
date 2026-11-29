import { Router } from 'express';
import { listFavourites, addFavourite, removeFavourite } from '../controllers/favouriteController.js';
import { protect } from '../middleware/auth.js';
const router = Router();
router.get('/', protect, listFavourites);
router.post('/:recipeId', protect, addFavourite);
router.delete('/:recipeId', protect, removeFavourite);
export default router;
