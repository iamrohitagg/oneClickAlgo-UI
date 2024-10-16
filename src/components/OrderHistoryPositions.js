import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSpring, animated } from 'react-spring';
import './OrderHistoryPositions.css';

const OrderHistoryPositions = ({ refresh }) => {
  const [data, setData] = useState({ positions: [], orderbook: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const animation = useSpring({
    from: { opacity: 0, transform: 'translateY(-50px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
  });

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('https://api.oneclickalgo.com/get_position');
      setData(response.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to fetch data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [refresh]); // Add refresh to the dependency array

  const handleRefresh = () => {
    fetchData();
  };

  const renderTable = (dataArray, title) => {
    if (!dataArray || dataArray.length === 0) {
      return <p>No {title.toLowerCase()} data available.</p>;
    }

    const columns = Object.keys(dataArray[0]);

    return (
      <div className="table-container">
        <table>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dataArray.map((item, index) => (
              <tr key={index}>
                {columns.map((column) => (
                  <td key={`${index}-${column}`}>{item[column]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <animated.div style={animation} className="order-history-positions">
      <h2>Order History/Positions</h2>
      <button 
        onClick={handleRefresh} 
        className="refresh-button"
        disabled={loading}
      >
        {loading ? 'Refreshing...' : 'Refresh'}
      </button>
      
      {error && <p className="error-message">{error}</p>}
      
      {loading && <p className="loading-message">Loading...</p>}
      
      {!loading && !error && (
        <>
          <div className="data-section">
            <h3>Positions</h3>
            {renderTable(data.positions, 'Positions')}
          </div>
          
          <div className="data-section">
            <h3>Orderbook</h3>
            {renderTable(data.orderbook, 'Orderbook')}
          </div>
        </>
      )}
    </animated.div>
  );
};

export default OrderHistoryPositions;