import React from "react";
import "./Home.css";

const Home: React.FC = () => {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Driving Sustainable Impact<br></br> Through ESG Excellence</h1>
          <p>
            Our ESG Portal helps organizations measure, manage, and improve ESG performance with clear, actionable insights.
          </p>
          <a href="/get-started" className="cta-btn">
            Get Started
          </a>
        </div>
      </section>

      <section className="features">
        <h2>What We Offer</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Environmental Metrics</h3>
            <p>
              Track emissions, waste, and resource efficiency with transparent,
              data-driven reporting.
            </p>
          </div>
          <div className="feature-card">
            <h3>Social Responsibility</h3>
            <p>
              Assess workforce diversity, labor practices, and community impact
              in one unified dashboard.
            </p>
          </div>
          <div className="feature-card">
            <h3>Governance Insights</h3>
            <p>
              Evaluate board structure, compliance, and ethical standards with
              actionable analytics.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
