import React from "react";
import "./WhyChooseUs.css";

const WhyChooseUs = () => {
  return (
    <section className="why-choose-us">
      <h2 className="heading">Why Choose Us?</h2>
      <p className="subheading">
        Delivering <strong>exceptional laundry care</strong> with quality, efficiency, and reliability.
      </p>

      <div className="benefits-cards">
        <div className="benefit-card">
          <h3>Trusted by Thousands</h3>
          <p>Top-rated service with <strong>consistent customer satisfaction</strong>. Experience excellence through expert care.</p>
        </div>
        <div className="benefit-card">
          <h3>Advanced Fabric Care</h3>
          <p>Gentle yet powerful cleaning <strong>tailored to your fabrics</strong>. We preserve color, texture, and softness with specialized treatment.</p>
        </div>
        <div className="benefit-card">
          <h3>Exclusive Member Perks</h3>
          <p>Enjoy loyalty discounts and <strong>priority service benefits</strong>. Our returning customers receive exclusive offers and dedicated support.</p>
        </div>
      </div>

      <ul className="features-list">
        <li><strong>Premium Quality:</strong> Deep cleaning while maintaining fabric integrity—your clothes stay fresh and spotless.</li>
        <li><strong>Fast Turnaround:</strong> Same-day and next-day options so you're never left waiting.</li>
        <li><strong>Transparent Pricing:</strong> No hidden fees—just honest, affordable pricing.</li>
        <li><strong>Eco-Conscious Cleaning:</strong> Biodegradable detergents & energy-saving processes.</li>
      </ul>
    </section>
  );
};

export default WhyChooseUs;
