import React from 'react';
import './MyOrder.css'; // Import the associated CSS file

const MyOrder = ({ image, name, price, quantity }) => {
    return (
        <div className="myorder-container">
            <img src={image} alt={name} className="order-image" />
            <div className="order-details">
                <h3 className="order-name">{name}</h3>
                <p className="order-price">Price: ${price}</p>
                <p className="order-quantity">Quantity: {quantity}</p>
            </div>
        </div>
    );
};

export default MyOrder;
