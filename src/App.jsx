import Nav from './class/Nav.jsx';
import { ThemeContext } from './class/ThemeContext.js';
import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';

function App() {
  const [darkmode, setDarkmode] = useState('light');

  function handleToggleDarkMode() {
    setDarkmode(prev => (prev === 'light' ? 'dark' : 'light'));
  }

  return (
    <ThemeContext.Provider value={darkmode}>
      <BrowserRouter>
        <Nav toggleDarkmode={handleToggleDarkMode} />
      </BrowserRouter>
    </ThemeContext.Provider>
  );
}

export default App;
