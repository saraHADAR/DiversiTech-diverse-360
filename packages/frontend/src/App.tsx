import React from 'react';
import './App.css';
import SignUpPage from './features/auth/SignUpPage';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Base Project</h1>
      </header>

      <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <SignUpPage />
      </main>
    </div>
  );
}

export default App;
