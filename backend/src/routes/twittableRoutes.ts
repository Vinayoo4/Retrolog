import { Router } from 'express';
import { createThread, getThreads } from '../controllers/twittableController';
import { authenticate } from '../middleware/authMiddleware';

const router = Router();
router.use(authenticate);
router.post('/threads', createThread);
router.get('/threads', getThreads);

export default router;
