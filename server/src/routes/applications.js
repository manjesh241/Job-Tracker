import { Router } from 'express';
import * as controller from '../controllers/applications.js';

const router = Router();
router.get('/', controller.list);
router.get('/stats', controller.stats);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

export default router;
