import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from './app/store';
import EmailIcon from '@mui/icons-material/Email';

import './App.css';
import SignUpPage from './features/auth/SignUpPage';
import LogInPage from './features/auth/LoginPage';
import CoursesPage from './features/courses/CoursesPage';
import ForumPage from './features/forum/forumPage';
import HomePage from './features/home/HomePage';
import JobPage from './features/jobs/JobPage';
import CreateForumPage from './features/forum/forumPage';
import AdminPage from './features/admin/AdminPage';
import JobsAdminPage from './features/admin/jobsAdmin/JobsAdminPage';
import CoursesAdmin from './features/admin/components/AdminCourses/CoursesAdmin';

function App() {
  const { isLoggedIn } = useSelector((state: RootState) => state.auth);

  return (
    <Router>
      <div className="App">
        <header className="App-header">
          {/* <h1>Base Project</h1> */}
          <nav>

            <Link to="/">Home</Link> | <Link to="/signup">Sign Up</Link> | <Link to="/login">Log In</Link>| <Link to="/ForumPage">Forums</Link>|<Link to="/courses">courses</Link>| <Link to="/jobs">jobs</Link>| <Link to="/course">course</Link> | 
            {/*  ניהול משרות */}
            <Link to="/admin">Admin </Link> |

          </nav>
        </header>

        <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/login" element={<LogInPage />} />
            <Route path="/ForumPage" element={<CreateForumPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/jobs" element={<JobPage />} />
           <Route path="/admin" element={<AdminPage />}>
<Route index element={<div></div>} />

  <Route path="jobs" element={<JobsAdminPage />} />
  <Route path="courses" element={<CoursesAdmin />} />
</Route>


          </Routes>
        </main>

        <footer>
          <EmailIcon style={{ verticalAlign: 'middle' }} /> avigail@diversitech.org.il | DiversiTech אביגיל מיכלסון - מנכ"לית
        </footer>
      </div>
    </Router>
  );
}

export default App;