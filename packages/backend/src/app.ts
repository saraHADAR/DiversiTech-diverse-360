import express, { Express } from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import jobRouter from './routes/JobRoute';
import forumRoute from './routes/ForumRoute';
import userRouter from './routes/UserRoute';
import coursesRouter from './routes/CourseRoute';
import ResumeRoute from './routes/ResumeRoute';
import forumMessageRouter from './routes/ForumMessageRoute';
import informationCarouselRoute from './routes/InfoCarouselRoute'
import projectCarouselRoute from './routes/ProjectCarouselRoute'
import resumeAnalysisRoutes from './routes/resumeAnalysisRoutes';
import resumeRoutes from '../src/routes/ResumeRoute';

const app: Express = express();
const CORS_ORIGIN = process.env.CORS_ORIGIN ?? 'http://localhost:3000';

// Middleware
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true,
}));
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use('/jobs', jobRouter);
app.use('/api/courses', coursesRouter);
app.use('/files', ResumeRoute);
app.use('/api/forums', forumRoute);
app.use('/api/messages', forumMessageRouter);
app.use('/api/users', userRouter);
app.use('/api/info-carousel',informationCarouselRoute)
app.use('/api/project-carousel',projectCarouselRoute)
app.use('/resumes', resumeRoutes);
app.use('/api/resume', resumeAnalysisRoutes);


console.log('✅ Routes mounted successfully');

export default app; 