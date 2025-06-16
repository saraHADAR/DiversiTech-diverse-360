
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import SignUpPage from './features/auth/SignUpPage';

import CoursesPage from './features/courses/CoursesPage';
// import logInPage from './features/auth/LoginPage';

import LoginPage from './features/auth/LoginPage';
import DisplayAllForums from './features/forum/components/DisplayAllForums';

import HomePage from './features/home/HomePage';

import HomePage from './features/home/HomePage';



function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <header className="App-header">
          <h1>Base Project</h1>
          <nav>
            <Link to="/">Home</Link> | <Link to="/signup">Sign Up</Link> | <Link to="/login">Log In</Link>| <Link to="/allForums">allForum</Link>|<Link to="/courses">courses</Link>

          </nav>
        </header>

        <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/signup" element={<SignUpPage />} />

            <Route path="/login" element={<LoginPage />} />
            <Route path="/allForums" element={<DisplayAllForums/>}/>
            <Route path="/courses" element={<CoursesPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;