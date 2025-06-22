import express, { Router } from 'express';
import {
  getAllForumsSortedByActivity,
  addForum,
  deleteForum,
  getForumByExactTitle,
  getForumById,
  updateForumPermissions
} from '../controllers/ForumController';

const router: Router = express.Router();

router.get('/', getAllForumsSortedByActivity);
router.post('/', addForum);
router.delete('/:id', deleteForum);
router.get('/title/:title', getForumByExactTitle);
router.get("/:id", getForumById);
router.put('/:id/permissions', updateForumPermissions);

export default router;
