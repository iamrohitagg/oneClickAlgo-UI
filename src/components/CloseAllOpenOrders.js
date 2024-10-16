import React, { useState } from 'react';
import { useSpring, animated } from 'react-spring';
import './CloseAllOpenOrders.css';

const CloseAllOpenOrders = ({ onClose, onSubmit }) => {
  const [tradingSymbol, setTradingSymbol] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');

  const animation = useSpring({
    from: { opacity: 0, transform: 'translateY(-50px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    const data = {
      tradingsymbol: tradingSymbol
    };

    try {	
      console.log(data);    
      const response = await fetch('https://api.oneclickalgo.com/close_all_open_orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (response.ok) {
        setResponseMessage(`Success: ${result.message}`);
        alert(`Success: ${result.message}`);
        onSubmit(); // Redirect to OrderHistoryPositions component
      } else {
        setResponseMessage(`Error: ${result.message}`);
        alert(`Error: ${result.message}`);      
      }
    } catch (error) {
      setResponseMessage(`Error: ${error.message}`);
      alert(`Error: ${error.message}`); 	
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <animated.div style={animation} className="close-all-open-orders">
      <h2>Close All Open Orders</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="tradingSymbol">Trading Symbol</label>
          <input
            type="text"
            id="tradingSymbol"
            value={tradingSymbol}
            onChange={(e) => setTradingSymbol(e.target.value)}
            required
          />
        </div>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Closing Orders...' : 'Close All Open Orders'}
        </button>
      </form>
      {responseMessage && <p className="response-message">{responseMessage}</p>}
    </animated.div>
  );
};

export default CloseAllOpenOrders;
