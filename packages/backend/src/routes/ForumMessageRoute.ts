import express, { Router } from 'express';

import {
  addForumMessage,
  deleteForumMessage,
  getAllForumMessagesByForumId,
  getForumMessagesById,
  updateForumMessage
} from '../controllers/ForumMessageController';

const router: Router = express.Router();

router.post('/', addForumMessage);
router.delete('/:id', deleteForumMessage);
router.get('/:id', getAllForumMessagesByForumId);
router.get('/:id', getForumMessagesById);
router.put('/update/:id', updateForumMessage);

export default router;
// export{}