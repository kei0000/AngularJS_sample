import { useState } from 'react';

function Calculator() {
  const [name, setName] = useState('');

  const formatCurrency = (value) => {
    const num = parseFloat(value) || 0;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(num * 5);
  };

  return (
    <div className="section" id="cal">
      <h3>Calculation / Currency expression</h3>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter a number"
      />
      <p>{name} x 5 = {name ? 5 * name : ''}</p>
      <p>$: {name} x 5 = {name ? formatCurrency(name) : ''}</p>
    </div>
  );
}

export default Calculator;
