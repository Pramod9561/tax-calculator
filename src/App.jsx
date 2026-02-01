import React, { useState } from 'react';
import './App.css'; // This imports your external styles

export default function TaxApp() {
  const [inputs, setInputs] = useState({ fixed: 0, employerPf: 0, gratuity: 0 });
  const [results, setResults] = useState(null);

  const calculate = () => {
    const { fixed, employerPf, gratuity } = inputs;
    const totalCTC = fixed + employerPf + gratuity;
    const standardDeduction = 100000;
    let taxableIncome = Math.max(0, fixed - standardDeduction);

    let finalTax = 0;
    if (taxableIncome > 1200000) {
      if (taxableIncome > 2400000) finalTax += (taxableIncome - 2400000) * 0.30 + 340000;
      else if (taxableIncome > 2000000) finalTax += (taxableIncome - 2000000) * 0.25 + 240000;
      else if (taxableIncome > 1600000) finalTax += (taxableIncome - 1600000) * 0.20 + 160000;
      else if (taxableIncome > 1200000) finalTax += (taxableIncome - 1200000) * 0.15 + 100000;
      finalTax = finalTax * 1.04;
    }

    const annualInHand = fixed - finalTax - employerPf;
    setResults({ totalCTC, tax: Math.round(finalTax), monthlyInHand: Math.round(annualInHand / 12) });
  };

  return (
    <div className="container">
      <div className="glass-card">
        <h2 className="title">Salary Insights 2026</h2>
        
        <div className="input-group">
          <label className="label">Annual Fixed (Base + PF)</label>
          <input type="number" className="input" placeholder="e.g. 15,00,000" 
            onChange={(e) => setInputs({...inputs, fixed: Number(e.target.value)})} />
        </div>

        <div className="input-group">
          <label className="label">Employer PF (Annual)</label>
          <input type="number" className="input" placeholder="e.g. 21,600" 
            onChange={(e) => setInputs({...inputs, employerPf: Number(e.target.value)})} />
        </div>

        <div className="input-group">
          <label className="label">Gratuity (Annual)</label>
          <input type="number" className="input" placeholder="e.g. 48,000" 
            onChange={(e) => setInputs({...inputs, gratuity: Number(e.target.value)})} />
        </div>

        <button onClick={calculate} className="calc-button">Calculate In-Hand</button>

        {results && (
          <div className="result-box">
            <div className="res-row"><span>Total CTC</span> <b>₹{results.totalCTC.toLocaleString()}</b></div>
            <div className="res-row">
              <span>Annual Tax</span> 
              <b className={results.tax > 0 ? 'text-error' : 'text-success'}>
                {results.tax > 0 ? '₹' + results.tax.toLocaleString() : 'NIL (Rebate Applied)'}
              </b>
            </div>
            <div className="divider"></div>
            <div className="main-result">
              <span className="res-label">Monthly Take-Home</span>
              <span className="res-value">₹{results.monthlyInHand.toLocaleString()}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}