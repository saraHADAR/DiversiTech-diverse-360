import dotenv from 'dotenv';

import forumRoute from './routes/ForumRoute';
import CourseRoute from '../src/routes/CourseRoute'; // 👈 תוודאי שזה השם הנכון
dotenv.config();

import express from 'express';
import cors from 'cors';

import jobRoutes from './routes/JobRoute';
import userRouter from './routes/UserRoute';
import coursesRouter from './routes/CourseRoute';
import ResumeRoute from './routes/ResumeRoute';
import { databaseService } from './services/databaseService';
import projectRoutes from './routes/ProjectItemRoute';

// import courseRoutes from './routes/CourseRoute'; // אם מיותר, אפשר למחוק אותו

const app = express();
const PORT = process.env.PORT || 3001;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';

// Middleware
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/jobs', jobRoutes);
app.use('/api/courses', coursesRouter);
app.use('/files', ResumeRoute);
app.use('/api/forums', forumRoute);
app.use('/api/users', userRouter);
app.use('/courses', coursesRouter);
app.use('/api/projects', projectRoutes);

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 CORS enabled for: ${CORS_ORIGIN}`);

  if (process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
    console.log('🗄️ Initializing database...');
    try {
      databaseService.canInitialize();
      console.log('✅ Database initialized successfully');
    } catch (error) {
      console.error('❌ Database initialization failed');
    }
  } else {
    console.log('📝 Using mock data - Supabase not configured');
  }
});