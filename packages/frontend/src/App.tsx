import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// ייבוא של הקומפוננטה שיצרת
import HomePage from './features/home/HomePage';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>Base Project</h1>
        </header>

        <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
