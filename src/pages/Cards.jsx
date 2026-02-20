import { useState } from "react";

export default function Cards() {
  const [debitFrozen, setDebitFrozen] = useState(false);
  const [creditFrozen, setCreditFrozen] = useState(false);

  return (
    <div className="container cards-page">
      <header className="cards-header">
        <h1>Cards</h1>
        <p>Manage your debit and credit cards with secure controls.</p>
      </header>

      <section className="cards-grid">
        <article className="card-panel">
          <div className="bank-card debit">
            <p className="bank-card-type">Debit Card</p>
            <h3>FinBank Savings</h3>
            <p className="bank-card-number">**** **** **** 4512</p>
            <p className="bank-card-holder">A. Kumar</p>
          </div>

          <div className="card-controls">
            <label className="toggle-row" htmlFor="debit-freeze">
              <span>Card Freeze</span>
              <input
                id="debit-freeze"
                type="checkbox"
                checked={debitFrozen}
                onChange={(event) => setDebitFrozen(event.target.checked)}
              />
            </label>

            <div className="limit-block">
              <p>Transaction Limit</p>
              <strong>₹75,000 / day</strong>
            </div>
          </div>
        </article>

        <article className="card-panel">
          <div className="bank-card credit">
            <p className="bank-card-type">Credit Card</p>
            <h3>FinBank Platinum</h3>
            <p className="bank-card-number">**** **** **** 8821</p>
            <p className="bank-card-holder">A. Kumar</p>
          </div>

          <div className="card-controls">
            <label className="toggle-row" htmlFor="credit-freeze">
              <span>Card Freeze</span>
              <input
                id="credit-freeze"
                type="checkbox"
                checked={creditFrozen}
                onChange={(event) => setCreditFrozen(event.target.checked)}
              />
            </label>

            <div className="limit-block">
              <p>Transaction Limit</p>
              <strong>₹2,00,000 / day</strong>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
