
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
// import './App.css';
import SignUpPage from './features/auth/SignUpPage';

import SignUpPage from '../src/features/auth/SignUpPage';
import LoginPage from '../src/features/auth/LoginPage'
import CoursesPage from './features/courses/CoursesPage';

import ForumPage from './features/forum/forumPage';

import LoginPage from './features/auth/LoginPage';
import HomePage from './features/home/HomePage';
import './globalComponents/ui/global.css';




function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <header className="App-header">
          {/* <h1>Base Project</h1> */}
          <nav>

            <Link to="/">Home</Link> | <Link to="/signup">Sign Up</Link> | <Link to="/login">Log In</Link>| <Link to="/ForumPage">Forums</Link>|<Link to="/courses">courses</Link>|<Link to="/jobs">jobs</Link>

          </nav>
        </header>

        <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/signup" element={<SignUpPage />} />

            <Route path="/login" element={<LoginPage />} />
            <Route path="/ForumPage" element={<ForumPage/>}/>
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/jobs" element={<JobPage />} />

          </Routes>
        </main>
        <footer> 
           <EmailIcon style={{ verticalAlign: 'middle' }} /> avigail@diversitech.org.il | DiversiTech אביגיל מיכלסון - מנכ"לית
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;