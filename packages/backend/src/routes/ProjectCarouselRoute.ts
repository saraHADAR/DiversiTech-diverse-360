import express, { Router } from 'express';
import {
  getAllProjectCarousel,
  addProjectCarousel,
  deleteProjectCarousel,
  getProjectCarouselByProjectName,
  updateProjectCarouselPermissions
} from '../controllers/ProjectCarouselController';

const router: Router = express.Router();

router.get('/', getAllProjectCarousel);
router.post('/', addProjectCarousel);
router.delete('/:id', deleteProjectCarousel);
router.get('/title/:title', getProjectCarouselByProjectName);
router.put('/:id/permissions', updateProjectCarouselPermissions);

export default router;
