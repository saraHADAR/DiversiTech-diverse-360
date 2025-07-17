import { Router } from "express";
import { userController } from "../controllers/UserController"
import multer from 'multer';

const router : Router = Router();
const upload = multer({ 
  dest: 'uploads/',
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'text/csv' || file.originalname.endsWith('.csv')) {
      cb(null, true);
    } else {
      cb(new Error('רק קבצי CSV מותרים'));
    }
  }
});

router.get("/", (req, res) => userController.getAllUsers(req, res));
router.get("/:id", (req, res) => userController.getUserById(req, res));
router.post("/", (req, res) => userController.createUser(req, res));
router.put("/:id", (req, res) => userController.updateUser(req, res));
router.delete("/:id", (req, res) => userController.deleteUser(req, res));
router.post("/import-csv", upload.single('file'), (req, res) => userController.importUsersFromCSV(req, res));
router.get("/export-csv", (req, res) => userController.exportUsersToCSV(req, res));

export default router;