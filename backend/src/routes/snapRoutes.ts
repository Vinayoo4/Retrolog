import { Router } from 'express';
import { createSnippet, getSnippets, getTags } from '../controllers/snapController';
import { authenticate } from '../middleware/authMiddleware';

const router = Router();
router.use(authenticate);
router.post('/snippets', createSnippet);
router.get('/snippets', getSnippets);
router.get('/tags', getTags);

export default router;
