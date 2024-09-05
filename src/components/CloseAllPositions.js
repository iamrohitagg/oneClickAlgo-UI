import React, { useState } from 'react';

const CloseAllPositions = () => {
  // Define the states for the form fields and button
  const [symbolToken, setSymbolToken] = useState('');
  const [tradingSymbol, setTradingSymbol] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent multiple submissions
    if (isSubmitting) return;

    // Mark form as submitting
    setIsSubmitting(true);

    // Construct the payload to send in the POST request
    const data = {
      symbol_token: symbolToken,
      trading_symbol: tradingSymbol
    };

    try {
      // Make a POST request to the API
      const response = await fetch('http://13.54.71.77:5000/close_all_positions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      // Handle the response
      const result = await response.json();
      if (response.ok) {
        alert(`Success: ${result.message}`);
      } else {
        alert(`Error: ${result.message}`);
      }
    } catch (error) {
      alert(`Error: ${error.message}`);
    } finally {
      // Reset the submit button after the response
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h2>Close All Positions</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Symbol Token:
            <input
              type="number"
              value={symbolToken}
              onChange={(e) => setSymbolToken(e.target.value)}
              required
            />
          </label>
        </div>
        <div>
          <label>
            Trading Symbol:
            <input
              type="text"
              value={tradingSymbol}
              onChange={(e) => setTradingSymbol(e.target.value)}
              required
            />
          </label>
        </div>
        <div>
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CloseAllPositions;

