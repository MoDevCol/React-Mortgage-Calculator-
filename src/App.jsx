import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
function App() {
  const [mortgageAmount, setMortgageAmount] = useState(0);
  const [interestRate, setInterestRate] = useState(0);  
  const [loanTerm, setLoanTerm] = useState(0);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  const calculate = () => {
    const principal = parseFloat(mortgageAmount);
    const calculatedInterest = parseFloat(interestRate) / 100 / 12;
    const calculatedPayments = parseFloat(loanTerm) * 12;

    // Compute monthly payment
    const x = Math.pow(1 + calculatedInterest, calculatedPayments);
    const monthly = (principal*x*calculatedInterest)/(x-1);

    if (!isNaN(monthly) && (monthly !== Infinity)) {
      setMonthlyPayment(monthly.toFixed(2));
    } else {
      setMonthlyPayment(0);
    }
  };
 return (
  <>
    <div className="container" style={{ marginTop: '50px', maxWidth: '600px' }}>
      <h1 className="text-center">Mortgage Calculator</h1>

      <div className="mb-3">
        <label htmlFor="mortgageAmount" className="form-label">Mortgage Amount</label>
        <input
          type="number"
          className="form-control"
          id="mortgageAmount"
          value={mortgageAmount}
          onChange={(e) => setMortgageAmount(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="interestRate" className="form-label">Interest Rate (%)</label>
        <input
          type="number"
          className="form-control"
          id="interestRate"
          value={interestRate}
          onChange={(e) => setInterestRate(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="loanTerm" className="form-label">Loan Term (years)</label>
        <input
          type="number"
          className="form-control"
          id="loanTerm"
          value={loanTerm}
          onChange={(e) => setLoanTerm(e.target.value)}
        />
      </div>

      <button className="btn btn-primary" onClick={calculate}>
        Calculate
      </button>

      {monthlyPayment > 0 && (
        <h2 className="mt-4">Monthly Payment: ${monthlyPayment}</h2>
      )}
    </div>
  </>
);
}
export default App;
