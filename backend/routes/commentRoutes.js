import { Router } from 'express';
import { listComments, addComment, removeComment } from '../controllers/commentController.js';
import { protect } from '../middleware/auth.js';
const router = Router();
router.get('/:recipeId', listComments);
router.post('/', protect, addComment);
router.delete('/:id', protect, removeComment);
export default router;
