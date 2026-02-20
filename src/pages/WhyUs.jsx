import PublicNavbar from "../components/PublicNavbar";
import PublicFooter from "../components/PublicFooter";

const reasons = [
  {
    title: "Trusted by Clients",
    description: "Millions of customers rely on FinBank for secure daily banking and long-term wealth planning.",
  },
  {
    title: "Transparent Experience",
    description: "Clear fees, transparent statements, and real-time transaction timelines in one dashboard.",
  },
  {
    title: "Strong Support",
    description: "Dedicated support teams and relationship managers for quick, contextual assistance.",
  },
];

export default function WhyUs() {
  return (
    <div className="home-page">
      <PublicNavbar />

      <main className="home-main">
        <section className="home-hero">
          <p className="home-tag">Why Us</p>
          <h1>Built for reliability, simplicity, and customer confidence.</h1>
          <p>
            We focus on responsible banking, excellent service quality, and a secure digital-first experience that
            helps you manage money better.
          </p>
        </section>

        <section className="home-section">
          <h2>Why Customers Choose FinBank</h2>
          <div className="home-grid-3">
            {reasons.map((reason) => (
              <article key={reason.title} className="home-card">
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
