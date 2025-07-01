
import express, { Router } from "express";
import multer from "multer";
import { generateCoverLetter } from "../controllers/CoverLetterController";

import { jobService } from '../services/JobService';


const router: Router = express.Router();
const upload = multer();

router.post("/", upload.single("file"), generateCoverLetter);

export default router;
