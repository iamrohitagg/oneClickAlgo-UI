import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import './App.css'; 

// Import components (pages)
import StartGrid from './components/StartGrid';
import CloseAllOpenOrders from './components/CloseAllOpenOrders';
import CloseAllPositions from './components/CloseAllPositions';

const App = () => {
  const [clicked, setClicked] = useState(false);

  const handleButtonClick = () => {
    setClicked(true);
  };

  return (
    <Router>
      <div className={`app-container ${clicked ? 'shift-left' : ''}`}>
        <div className={`button-container ${clicked ? 'shift-left' : ''}`}>
          <Link to="/startgrid">
            <button className="menu-button" onClick={handleButtonClick}>Start Grid</button>
          </Link>
          <Link to="/closeallopenorders">
            <button className="menu-button" onClick={handleButtonClick}>Close All Open Orders</button>
          </Link>
          <Link to="/closeallpositions">
            <button className="menu-button" onClick={handleButtonClick}>Close All Open Orders and Positions</button>
          </Link>
        </div>

        <div className="component-container">
          <Routes>
            <Route path="/startgrid" element={<StartGrid />} />
            <Route path="/closeallopenorders" element={<CloseAllOpenOrders />} />
            <Route path="/closeallpositions" element={<CloseAllPositions />} />
          </Routes>

	<div className="page-note">
          For token symbols and trading symbols, go to <a href="https://margincalculator.angelbroking.com/OpenAPI_File/files/OpenAPIScripMaster.json" target="_blank">this link</a>.
        </div>
       </div>  
      </div>
    </Router>
  );
};

export default App;

