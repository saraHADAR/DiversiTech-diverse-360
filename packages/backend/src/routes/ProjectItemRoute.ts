import express, { Router } from 'express';
import multer from 'multer';
import {
  getAllProjects,
  deleteProject,
  createProject,
  updateProject,
} from '../controllers/ProjectItemController';

const router: Router = Router();
const upload = multer(); // ✨ מאפשר לטפל בקבצים (למשל imageFile)

router.get('/getAll', getAllProjects);
router.post('/', upload.single('imageFile'), createProject); // ✅ שינוי חשוב
router.put('/:id', updateProject);
router.delete('/:id', deleteProject);

export default router;
