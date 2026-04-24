import React from 'react';
import './AboutDetails.css'; // Create this CSS file for styling

const AboutDetails = () => {
  const about = {
    companyName: "Global Tech Innovations",
    mission: "To drive technological advancement and innovation through high-quality solutions and exceptional customer service.",
    vision: "To be a global leader in technology, delivering innovative solutions that make a positive impact on the world.",
    values: [
      "Integrity",
      "Innovation",
      "Customer-Centricity",
      "Excellence",
      "Collaboration"
    ],
    history: "Founded in 2010, Global Tech Innovations has grown from a small startup to a leading technology company with a global presence. We are dedicated to pushing the boundaries of technology and delivering cutting-edge solutions to our clients.",
    team: "Our team comprises highly skilled professionals from diverse backgrounds, working together to achieve our mission and vision. We foster a collaborative environment where creativity and innovation thrive."
  };

  return (
    <div className="about-details">
      <h1>About {about.companyName}</h1>
      <section>
        <h2>Mission</h2>
        <p>{about.mission}</p>
      </section>
      <section>
        <h2>Vision</h2>
        <p>{about.vision}</p>
      </section>
      <section>
        <h2>Values</h2>
        <ul>
          {about.values.map((value, index) => (
            <li key={index}>{value}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>History</h2>
        <p>{about.history}</p>
      </section>
      <section>
        <h2>Our Team</h2>
        <p>{about.team}</p>
      </section>
    </div>
  );
};

export default AboutDetails;
