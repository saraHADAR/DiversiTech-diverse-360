// import dotenv from 'dotenv';
// dotenv.config();
import dotenv from 'dotenv';
import path from 'path';

// טעינה בטוחה של .env ממיקום קבוע
const envPath = path.resolve(__dirname, '../.env');
const result = dotenv.config({ path: envPath });

if (result.error) {
  console.warn(`⚠️ לא נטען קובץ .env מהנתיב ${envPath}`);
} else {
  console.log(`✅ .env loaded from ${envPath}`);
}

import express from 'express';
import cors from 'cors';
import jobRouter from './routes/JobRoute';

import forumRoute from './routes/ForumRoute';
import userRouter from './routes/UserRoute';
import coursesRouter from './routes/CourseRoute';
import ResumeRoute from './routes/ResumeRoute';
import { databaseService } from './services/databaseService';
import courseRoutes from './routes/CourseRoute'; // אם מיותר, אפשר למחוק אותו
import forumMessageRouter from './routes/ForumMessageRoute';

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
app.use('/jobs', jobRouter);

app.use('/api/courses', courseRoutes);
app.use('/files', ResumeRoute);
app.use('/api/forums', forumRoute);
app.use('/api/messages', forumMessageRouter);

console.log('GET /api/forums called');

console.log("✅ forumRoute mounted at /api/forums");

app.use('/api/users', userRouter);

app.use('/courses', coursesRouter)

app.use('/api/users', userRouter);

app.use('/courses', coursesRouter)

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