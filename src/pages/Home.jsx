import PublicNavbar from "../components/PublicNavbar";
import PublicFooter from "../components/PublicFooter";

const keyFeatures = [
  {
    title: "Unified Banking",
    description: "Manage savings, current accounts, cards, and investments in one secure portal.",
  },
  {
    title: "Real-Time Payments",
    description: "Instant transfers, bill payments, and merchant payouts with live tracking.",
  },
  {
    title: "Smart Insights",
    description: "AI-powered spending analytics to help you budget, save, and plan confidently.",
  },
];

const reviews = [
  {
    name: "Ananya Sharma",
    role: "Business Owner",
    quote: "FinBank gives me clean visibility across payroll, expenses, and collections every day.",
  },
  {
    name: "Rohan Mehta",
    role: "Salaried Professional",
    quote: "The app is simple, secure, and fast. Transfers and bills take seconds.",
  },
  {
    name: "Neha Iyer",
    role: "Freelancer",
    quote: "I trust FinBank because every transaction has strong security checks and clear records.",
  },
];

const faqs = [
  {
    q: "Is FinBank secure for high-value transfers?",
    a: "Yes. We use risk scoring, device checks, and step-up verification for sensitive actions.",
  },
  {
    q: "Can I access statements and transaction history anytime?",
    a: "Yes. You can view and download account statements from your dashboard instantly.",
  },
  {
    q: "Do you support customer assistance?",
    a: "Yes. Relationship managers and support teams are available through digital and call channels.",
  },
];

export default function Home() {
  return (
    <div className="home-page">
      <PublicNavbar />

      <main className="home-main">
        <section className="home-hero">
          <p className="home-tag">Smart Digital Banking</p>
          <h1>Banking built for trust, speed, and long-term growth.</h1>
          <p>
            FinBank combines secure digital infrastructure with human financial guidance to deliver a modern,
            professional banking experience for individuals and businesses.
          </p>
        </section>

        <section className="home-section">
          <h2>Key Features</h2>
          <div className="home-grid-3">
            {keyFeatures.map((feature) => (
              <article key={feature.title} className="home-card">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="home-section">
          <h2>Customer Reviews</h2>
          <div className="home-grid-3">
            {reviews.map((review) => (
              <article key={review.name} className="home-card review-card">
                <p className="review-quote">"{review.quote}"</p>
                <p className="review-name">{review.name}</p>
                <span className="review-role">{review.role}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="home-section">
          <h2>FAQs</h2>
          <div className="faq-list">
            {faqs.map((faq) => (
              <article key={faq.q} className="home-card faq-card">
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
