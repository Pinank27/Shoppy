import React from 'react';
import './OfficeDetails.css'; // Create this CSS file for styling

const OfficeDetails = () => {
  const office = {
    name: "Global Tech Solutions",
    address: "456 Innovation Avenue, Silicon Valley, CA 94043",
    email: "contact@globaltech.com",
    phone: "+1 (408) 555-1234",
    website: "https://www.globaltech.com",
    description: "Global Tech Solutions is a premier technology company specializing in software development, cybersecurity, and IT consultancy. Our mission is to deliver cutting-edge solutions that drive business success."
  };

  return (
    <div className="office-details">
      <h1>{office.name}</h1>
      <p><strong>Address:</strong> {office.address}</p>
      <p><strong>Email:</strong> <a href={`mailto:${office.email}`}>{office.email}</a></p>
      <p><strong>Phone:</strong> <a href={`tel:${office.phone}`}>{office.phone}</a></p>
      <p><strong>Website:</strong> <a href={office.website} target="_blank" rel="noopener noreferrer">{office.website}</a></p>
      <p><strong>Description:</strong> {office.description}</p>
    </div>
  );
};

export default OfficeDetails;
