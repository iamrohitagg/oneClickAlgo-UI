import React from 'react';
import './AlgorithmDescription.css';

const AlgorithmDescription = () => {
  const description = [
    "Grid-trading bot for Nifty Index",
    "Places buy/sell orders at predefined price levels",
    "Dynamically adjusts grids as market moves",
    "Implements risk management and performance tracking",
    "Capitalizes on market fluctuations within range"
  ];

  return (
    <div className="algorithm-description">
      <h2>Grid-Trading Bot Algorithm for Nifty Index</h2>
      <div className="description">
        {description.map((line, index) => (
          <p key={index}>{line}</p>
        ))}
      </div>
      <div className="grid-visualization">
        <svg width="100%" height="300" viewBox="0 0 600 300">
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" 
            refX="0" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" />
            </marker>
          </defs>
          <line x1="50" y1="250" x2="550" y2="250" stroke="black" strokeWidth="2" />
          <line x1="50" y1="50" x2="50" y2="250" stroke="black" strokeWidth="2" />
          <text x="300" y="290" textAnchor="middle">Nifty Index Value</text>
          <text x="10" y="150" textAnchor="middle" transform="rotate(-90 10,150)">Price</text>
          <path className="price-line" d="M50 200 Q 150 100 300 150 T 550 100" fill="none" stroke="blue" strokeWidth="2" />
          <line x1="50" y1="75" x2="550" y2="75" stroke="#ff9800" strokeWidth="1" strokeDasharray="5,5" />
          <line x1="50" y1="125" x2="550" y2="125" stroke="#ff9800" strokeWidth="1" strokeDasharray="5,5" />
          <line x1="50" y1="175" x2="550" y2="175" stroke="#ff9800" strokeWidth="1" strokeDasharray="5,5" />
          <line x1="50" y1="225" x2="550" y2="225" stroke="#ff9800" strokeWidth="1" strokeDasharray="5,5" />
          <text x="570" y="75" fill="#4caf50">Upper Limit</text>
          <text x="570" y="225" fill="#f44336">Lower Limit</text>
          <circle className="buy-point" cx="100" cy="175" r="5" fill="#4caf50" />
          <text x="110" y="170" fill="#4caf50">Buy 1</text>
          <circle className="sell-point" cx="200" cy="125" r="5" fill="#f44336" />
          <text x="210" y="120" fill="#f44336">Sell 1</text>
          <circle className="buy-point" cx="300" cy="175" r="5" fill="#4caf50" />
          <text x="310" y="170" fill="#4caf50">Buy 2</text>
          <circle className="sell-point" cx="400" cy="125" r="5" fill="#f44336" />
          <text x="410" y="120" fill="#f44336">Sell 2</text>
          <circle className="buy-point" cx="500" cy="175" r="5" fill="#4caf50" />
          <text x="510" y="170" fill="#4caf50">Buy 3</text>
        </svg>
      </div>
    </div>
  );
};

export default AlgorithmDescription;