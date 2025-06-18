import express, { Router } from 'express';
import { getAllProjects, deleteProject, createProject, updateProject } from '../controllers/ProjectItemController';

// const router: Router = express.Router();
const router: Router = Router()

router.get('/getAll', getAllProjects);
router.post('/', createProject); 
router.put('/:id', updateProject); 
router.delete('/:id', deleteProject);

export default router;



