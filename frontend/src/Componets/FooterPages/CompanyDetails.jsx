import React from 'react';
import './CompanyDetails.css';

const company = {
  name: "Tech Innovations Inc.",
  address: "123 Innovation Drive, Tech City, TC 45678",
  email: "contact@techinnovations.com",
  phone: "+1 (234) 567-8900",
  website: "https://www.techinnovations.com",
  description: "Tech Innovations Inc. is a leading provider of innovative technology solutions, specializing in software development, data analytics, and IT consulting."
};

const CompanyDetails = () => {
  return (
    <div className="company-details">
      <h1>{company.name}</h1>
      <p><strong>Address:</strong> {company.address}</p>
      <p><strong>Email:</strong> <a href={`mailto:${company.email}`}>{company.email}</a></p>
      <p><strong>Phone:</strong> <a href={`tel:${company.phone}`}>{company.phone}</a></p>
      <p><strong>Website:</strong> <a href={company.website} target="_blank" rel="noopener noreferrer">{company.website}</a></p>
      <p><strong>Description:</strong> {company.description}</p>
    </div>
  );
};

export default CompanyDetails;
