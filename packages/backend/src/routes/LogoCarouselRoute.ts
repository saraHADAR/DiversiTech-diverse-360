import express, { Router } from 'express';
import {
  getAllLogoCarousel,
  addLogoCarousel,
  deleteLogoCarousel,
  getLogoCarouselById,
} from '../controllers/LogoCarouselController';

const router: Router = express.Router();

router.get('/', getAllLogoCarousel);
router.post('/', addLogoCarousel);
router.delete('/:id', deleteLogoCarousel);
router.get('/:id', getLogoCarouselById);
export default router;
