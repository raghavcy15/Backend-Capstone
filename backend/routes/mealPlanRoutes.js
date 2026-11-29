import { Router } from 'express';
import { getPlan, addPlanEntry, removePlanEntry } from '../controllers/mealPlanController.js';
import { protect } from '../middleware/auth.js';
const router = Router();
router.get('/', protect, getPlan);
router.post('/', protect, addPlanEntry);
router.delete('/:entryId', protect, removePlanEntry);
export default router;
