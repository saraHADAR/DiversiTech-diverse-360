import { Router } from "express";
import { register, login, getUsers, getUserById, updateUser, deleteUser } from '../controllers/UserController';

const router: Router = Router();

// נתיבי אותנטיקציה
router.post('/register', register);
router.post('/login', login);

// נתיבי ניהול משתמשים
router.get('/', getUsers);
router.get('/:id', getUserById);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;