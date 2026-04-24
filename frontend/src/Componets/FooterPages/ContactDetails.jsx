import React, { useState } from 'react';
import './ContactDetails.css'; // Create this CSS file for styling

const ContactDetails = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would handle form submission (e.g., send data to a server)
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-details">
      <h1>Contact Us</h1>
      <div className="contact-info">
        <h2>Our Address</h2>
        <p>Global Tech Innovations</p>
        <p>123 Innovation Drive</p>
        <p>Tech City, TX 75001</p>
        <p>United States</p>

        <h2>Phone</h2>
        <p>(123) 456-7890</p>

        <h2>Email</h2>
        <p>contact@globaltechinnovations.com</p>
      </div>
      <div className="contact-form">
        <h2>Send Us a Message</h2>
        {submitted && <p className="success-message">Your message has been sent successfully!</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default ContactDetails;
