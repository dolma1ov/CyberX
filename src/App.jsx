import React from 'react';
import { AppProvider } from './context/AppContext';
import { Router } from './components/Router';
import './styles/global.css';

function App() {
  return (
    <AppProvider>
      <div className="App">
        <Router />
      </div>
    </AppProvider>
  );
}

export default App;