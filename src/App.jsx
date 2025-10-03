
import Nav from './class/Nav.jsx';
import { ThemeContext } from './class/ThemeContext.js';
import { useState } from 'react';
function App(){

  let [darkmode, setDarkmode] = useState('light');


  function handleToggleDarkMode(){
   setDarkmode(prev => (prev === 'light' ? 'dark' : 'light'));
  }

  return(
    <>
      <ThemeContext.Provider value={darkmode}>
        <Nav toggleDarkmode={handleToggleDarkMode}/>
      </ThemeContext.Provider>
    
    </>
  )
}

export default App
