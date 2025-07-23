import express, { Express } from "express";
import cors from "cors";

import dotenv from 'dotenv';

import authRoutes from "./routes/authRoutes";
import jobRouter from './routes/JobRoute';
import forumRoute from './routes/ForumRoute';
import userRouter from './routes/UserRoute';
import coursesRouter from './routes/CourseRoute';
import forumMessageRouter from './routes/ForumMessageRoute';
import informationCarouselRoute from './routes/InfoCarouselRoute';
import projectCarouselRoute from './routes/ProjectCarouselRoute';
import ResumeUploadRoute from './routes/ResumeUploadRoute';
import ResumeAnalysisRoute from './routes/ResumeAnalysisRoute';
import videoRouter from './routes/videoRoutes';
import logoCarouselRoute from "./routes/LogoCarouselRoute";
import commentsRoute from './routes/CommentRout'
import coverLetterRouter from './routes/coverLetterRoute';
import TipesCarouselRoute from './routes/TipesCarouselRoute';
const app: Express = express();
const CORS_ORIGIN = process.env.CORS_ORIGIN ?? 'http://localhost:3000';

app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true,
}));
app.use(express.json());

console.log("✅ Backend server initialized");


console.log('✅ Routes mounted successfully');

app.use('/api/tipes-carousel', TipesCarouselRoute);

export default app;
