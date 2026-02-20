import { useNavigate } from "react-router-dom";

const quickActions = [
  { label: "Transfer", type: "transfer" },
  { label: "Pay Bills", type: "pay-bills" },
  { label: "Statements", type: "statements" },
];

const recentTransactions = [
  { id: "TXN-98211", title: "Salary Credit", date: "12 Feb 2026", amount: "+₹85,000", status: "credit" },
  { id: "TXN-98204", title: "Electricity Bill", date: "10 Feb 2026", amount: "-₹3,450", status: "debit" },
  { id: "TXN-98193", title: "UPI Transfer", date: "08 Feb 2026", amount: "-₹9,000", status: "debit" },
  { id: "TXN-98177", title: "Credit Card Payment", date: "05 Feb 2026", amount: "-₹12,500", status: "debit" },
];

const cards = [
  { name: "FinBank Platinum", number: "**** 4512", limit: "₹3,00,000" },
  { name: "FinBank Travel", number: "**** 8821", limit: "₹1,20,000" },
];

const upcomingBills = [
  { title: "Home Broadband", due: "18 Feb", amount: "₹1,299" },
  { title: "Insurance Premium", due: "22 Feb", amount: "₹4,800" },
  { title: "Credit Card Bill", due: "25 Feb", amount: "₹21,350" },
];

export default function Dashboard() {
  const navigate = useNavigate();

  const handleAction = (type) => {
    if (type === "transfer") {
      navigate("/transfer");
      return;
    }

    window.alert("This module is coming soon.");
  };

  return (
    <div className="container banking-dashboard">
      <section className="dashboard-grid top-summary-grid">
        <article className="dashboard-card account-balance-card">
          <p className="dashboard-card-label">Total Balance</p>
          <h2>₹5,42,800</h2>
          <span>Primary Savings Account</span>
          <div className="balance-metrics">
            <p>Monthly Inflow: <strong>₹1,24,500</strong></p>
            <p>Monthly Outflow: <strong>₹62,140</strong></p>
          </div>
        </article>

        <article className="dashboard-card quick-actions-card">
          <h3>Quick Actions</h3>
          <div className="quick-actions-list">
            {quickActions.map((action) => (
              <button key={action.type} type="button" className="quick-action-btn" onClick={() => handleAction(action.type)}>
                {action.label}
              </button>
            ))}
          </div>
        </article>
      </section>

      <section className="dashboard-grid secondary-grid">
        <article className="dashboard-card recent-tx-card">
          <h3>Recent Transactions</h3>
          <ul className="recent-tx-list">
            {recentTransactions.map((txn) => (
              <li key={txn.id} className="recent-tx-item">
                <div>
                  <p className="recent-tx-title">{txn.title}</p>
                  <span className="recent-tx-meta">
                    {txn.id} • {txn.date}
                  </span>
                </div>
                <p className={`recent-tx-amount ${txn.status}`}>{txn.amount}</p>
              </li>
            ))}
          </ul>
        </article>

        <article className="dashboard-card cards-preview-card">
          <h3>Cards Preview</h3>
          <div className="cards-preview-list">
            {cards.map((card) => (
              <div key={card.number} className="mini-card">
                <p>{card.name}</p>
                <span>{card.number}</span>
                <strong>Limit: {card.limit}</strong>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="dashboard-grid secondary-grid">
        <article className="dashboard-card spending-card">
          <h3>Spending Overview</h3>
          <div className="spending-row">
            <span>Essentials</span>
            <strong>₹28,400</strong>
          </div>
          <div className="progress-track"><div className="progress-fill fill-essentials"></div></div>
          <div className="spending-row">
            <span>Lifestyle</span>
            <strong>₹14,200</strong>
          </div>
          <div className="progress-track"><div className="progress-fill fill-lifestyle"></div></div>
          <div className="spending-row">
            <span>Investments</span>
            <strong>₹19,500</strong>
          </div>
          <div className="progress-track"><div className="progress-fill fill-investments"></div></div>
        </article>

        <article className="dashboard-card bills-card">
          <h3>Upcoming Bills</h3>
          <ul className="bills-list">
            {upcomingBills.map((bill) => (
              <li key={bill.title} className="bill-item">
                <div>
                  <p>{bill.title}</p>
                  <span>Due {bill.due}</span>
                </div>
                <strong>{bill.amount}</strong>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
