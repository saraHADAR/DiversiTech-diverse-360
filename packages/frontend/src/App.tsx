
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import SignUpPage from './features/auth/SignUpPage';
import LoginPage from './features/auth/LoginPage';

import DeleteCVButton from './features/resume/components/DeleteCVButton';


function HomePage() {
  return <h2>Welcome to the Base Project Home</h2>;
}

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <header className="App-header">
          <h1>Base Project</h1>
          <nav>
            <Link to="/">Home</Link> | <Link to="/signup">Sign Up</Link> | <Link to="/login">Log In</Link>
          </nav>
        </header>

  <DeleteCVButton />

        <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

