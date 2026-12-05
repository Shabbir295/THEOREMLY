import { Router } from 'express';
import { searchTheorems } from '../controllers/theoremController.js';

const router = Router();

router.get('/search', searchTheorems);

export default router;