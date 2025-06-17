import dotenv from 'dotenv';
import forumRoute from './routes/ForumRoute';
import userRouter from './routes/UserRoute';
import coursesRouter from './routes/CourseRoute'
import forumMessageRouter from './routes/ForumMessageRoute';
dotenv.config();

import express from 'express';
import cors from 'cors';


import ResumeRoute from './routes/ResumeRoute';
import { databaseService } from './services/databaseService';

import courseRoutes from '../src/routes/CourseRoute';

const app = express();
const PORT = process.env.PORT || 3000;
const CORS_ORIGIN = process.env.CORS_ORIGIN;

// Middleware
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/courses', courseRoutes);

app.use('/files', ResumeRoute);
app.use('/api/forums',forumRoute);
app.use('/api/messages', forumMessageRouter);

  console.log('GET /api/forums called');

console.log("✅ forumRoute mounted at /api/forums");

app.use('/api/users',userRouter);
 
app.use('/courses',coursesRouter)

app.use('/api/users',userRouter);
 
app.use('/courses',coursesRouter)

// Server start & database initialization
app.listen(PORT, async () => {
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