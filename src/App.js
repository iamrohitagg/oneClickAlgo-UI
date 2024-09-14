import React, { useState } from 'react';
import './App.css';

// Import components
import StartGrid from './components/StartGrid';
import CloseAllOpenOrders from './components/CloseAllOpenOrders';
import CloseAllPositions from './components/CloseAllPositions';
import OrderHistoryPositions from './components/OrderHistoryPositions';
import AlgorithmDescription from './components/AlgorithmDescription';

const App = () => {
  const [activeComponent, setActiveComponent] = useState(null);
  const [refreshOrderHistory, setRefreshOrderHistory] = useState(false);

  const openComponent = (component) => {
    setActiveComponent(component);
  };

  const closeComponent = () => {
    setActiveComponent(null);
  };

  const handleComponentSubmit = () => {
    setActiveComponent(null);
    setRefreshOrderHistory(prev => !prev);
  };

  return (
    <div className="app-container">
      <header>
        <h1>Grid Bot UI</h1>
      </header>

      <main>
        <section className="intro-section">
          <div className="algorithm-description">
            <AlgorithmDescription />
          </div>
        </section>

        <div className="main-content">
          <section className="components">
            <div className="component-button" onClick={() => openComponent('startgrid')}>
              <h2>Start Grid</h2>
              <p>Initialize and start a new grid trading bot</p>
            </div>
            <div className="component-button" onClick={() => openComponent('closeallopenorders')}>
              <h2>Close All Open Orders</h2>
              <p>Cancel all pending orders in the current grid</p>
            </div>
            <div className="component-button" onClick={() => openComponent('closeallpositions')}>
              <h2>Close All Positions</h2>
              <p>Exit all open positions in the current grid</p>
            </div>
          </section>

          <OrderHistoryPositions refresh={refreshOrderHistory} />
        </div>

        {activeComponent && (
          <div className="modal">
            <div className="modal-content">
              <button className="close-button" onClick={closeComponent}>&times;</button>
              {activeComponent === 'startgrid' && <StartGrid onClose={closeComponent} onSubmit={handleComponentSubmit} />}
              {activeComponent === 'closeallopenorders' && <CloseAllOpenOrders onClose={closeComponent} onSubmit={handleComponentSubmit} />}
              {activeComponent === 'closeallpositions' && <CloseAllPositions onClose={closeComponent} onSubmit={handleComponentSubmit} />}
            </div>
          </div>
        )}
      </main>

      <footer>
        <p>For token symbols and trading symbols, visit <a href="https://margincalculator.angelbroking.com/OpenAPI_File/files/OpenAPIScripMaster.json" target="_blank" rel="noopener noreferrer">this link</a>.</p>
      </footer>
    </div>
  );
};

export default App;
