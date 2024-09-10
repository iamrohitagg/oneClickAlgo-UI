import React, { useState } from 'react'

function StartGrid() {
  const [formData, setFormData] = useState({
    upperLimit: 0.0,
    lowerLimit: 0.0,
    grids: 0,
    symboltoken: 0,
    tradingsymbol: '',
    lots: 0	  

  });

  const [isSubmitting, setIsSubmitting] = useState(false);	

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);	  

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 seconds timeout

    try {
      const response = await fetch('http://13.54.71.77:5000/start_bot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': 'Cx1KIizcYmauU25Zhr8JT7a2NbGhrsDw1rcafoAd'
        },
        body: JSON.stringify(formData),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const result = await response.json();
      console.log('Response from Lambda:', result);
      alert('Form submitted successfully! Response:'+JSON.stringify(result));
    } catch (error) {
      if (error.name === 'AbortError') {
        console.error('Request timed out');
        alert('Request timed out');
      } else {
        console.error('Error:', error);
        alert(`Error submitting form: ${error.message || 'Unknown error'}`);
      }
    }
  };


  return (
    <div className="StartGrid">
      <h1>Grid Bot</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>UpperLimit</label>
          <input
            type="number"
            step="0.01"
            name="upperLimit"
            value={formData.upperLimit}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>LowerLimit</label>
          <input
            type="number"
            step="0.01"
            name="lowerLimit"
            value={formData.lowerLimit}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Number of Grids</label>
          <input
            type="number"
            name="grids"
            value={formData.grids}
            onChange={handleChange}
            required
          />
        </div>
	<div>
          <label>Symbol Token</label>
          <input
            type="number"
            name="symboltoken"
            value={formData.symboltoken}
            onChange={handleChange}
            required
          />
        </div>
	<div>
          <label>Trading Symbol</label>
          <input
            type="text"
            name="tradingsymbol"
            value={formData.tradingsymbol}
            onChange={handleChange}
            required
          />
        </div>
	<div>
          <label>Lots</label>
          <input
            type="number"
            name="lots"
            value={formData.lots}
            onChange={handleChange}
            required
          />
        </div>  
        <button type="submit" disabled={isSubmitting}> {isSubmitting ? 'Submitting...' : 'Submit'} </button>
      </form>
    </div>
  );
}

export default StartGrid;

