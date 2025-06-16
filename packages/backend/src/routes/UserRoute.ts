import { Router } from "express";
import { userController } from "../controllers/UserController"

const router : Router = Router();


router.get("/", (req, res) => userController.getAllUsers(req, res));
router.get("/:id", (req, res) => userController.getUserById(req, res));
router.post("/", (req, res) => userController.createUser(req, res));
router.put("/:id", (req, res) => userController.updateUser(req, res));
router.delete("/:id", (req, res) => userController.deleteUser(req, res));
// router.post("/login", (req, res) => userController.loginUser(req, res));

export default router;
