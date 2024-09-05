import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import './App.css'; 

// Import components (pages)
import StartGrid from './components/StartGrid';
import CloseAllOpenOrders from './components/CloseAllOpenOrders';
import CloseAllPositions from './components/CloseAllPositions';

const App = () => {
  return (
    <Router>
      <nav>
        <div>
          <Link to="/startgrid">
            <button>Start Grid</button>
          </Link>
          <Link to="/closeallopenorders">
            <button>Close All open orders for a Derivative</button>
          </Link>
          <Link to="/closeallpositions">
            <button>Close All open orders and All positions for a Derivative</button>
          </Link>
        </div>
      </nav>

      <Routes>
        <Route path="/startgrid" element={<StartGrid />} />
        <Route path="/closeallopenorders" element={<CloseAllOpenOrders />} />
        <Route path="/closeallpositions" element={<CloseAllPositions />} />
      </Routes>
    </Router>
  );
};

export default App;

