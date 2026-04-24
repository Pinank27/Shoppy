// import React from 'react'
// import './NewsLatter.css'


// const NewsLatter = () => {
//   return (
//     <div className='newslatter'>
//         <h1>Get Exclusive Offers On Your Email</h1>
//         <p>Subscribe to our newsletter and stay updated</p>
//         <div>
//             <input type="email" placeholder='Your Email id' />
//             <button>Subscribe</button>
//         </div>
//     </div>
//   )
// }

// export default NewsLatter

// Enter chate GPT
// In above code when user give his email id on email input filed and press the subscribe button that time display one payment model when user pay the payment that time (not add actual payment method only for dispalying data) send the email with all offers with well format use for sending mail django give all steps code . 


// import React, { useState } from 'react';
// import './NewsLatter.css';

// const NewsLatter = () => {
//   const [email, setEmail] = useState('');
//   const [showPaymentModal, setShowPaymentModal] = useState(false);

//   const handleSubscribe = () => {
//     // Display the payment modal
//     setShowPaymentModal(true);
//   };

//   const handlePayment = () => {
//     // Mock payment process, after payment is done
//     setShowPaymentModal(false);

//     // Send the email to the backend
//     fetch('http://127.0.0.1:8000/api/send-offers/', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({ email: email }),
//     })
//       .then(response => response.json())
//       .then(data => {
//         alert('Email sent with exclusive offers!');
//       })
//       .catch(error => {
//         console.error('Error:', error);
//       });
//   };

//   return (
//     <div className='newslatter'>
//       <h1>Get Exclusive Offers On Your Email</h1>
//       <p>Subscribe to our newsletter and stay updated</p>
//       <div>
//         <input 
//           type="email" 
//           placeholder='Your Email id' 
//           value={email} 
//           onChange={(e) => setEmail(e.target.value)} 
//         />
//         <button onClick={handleSubscribe}>Subscribe</button>
//       </div>

//       {showPaymentModal && (
//         <div className="payment-modal">
//           <h2>Payment</h2>
//           <p>Complete your payment to receive exclusive offers.</p>
//           <button onClick={handlePayment}>Pay Now</button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default NewsLatter;



import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './NewsLatter.css';

const NewsLatter = () => {
  const [email, setEmail] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [closingModal, setClosingModal] = useState(false);
  const [NewsLatterEmail,setNewsLatterEmail]=useState('')
  const navigate = useNavigate();

  const handleSubscribe = () => {
    if(window.localStorage.getItem('user')){
      if(email){
         // Display the payment modal
         setShowPaymentModal(true);
         setNewsLatterEmail('')
      }
      else{
        setNewsLatterEmail('Please enter your email')
      }
       
    }
    else{
      navigate('/login');
    }
  };

  const handlePayment = () => {
    // Mock payment process, after payment is done
    setShowPaymentModal(false);
    setClosingModal(false);

    // Send the email to the backend
    fetch('http://127.0.0.1:8000/api/send-offers/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email: email }),
    })
      .then(response => response.json())
      .then(data => {
        alert('Email sent with exclusive offers!');
      })
      .catch(error => {
        console.error('Error:', error);
      });
    
  };

  const handleClose = () => {
    setClosingModal(true);
    setTimeout(() => {
      setShowPaymentModal(false);
      setClosingModal(false);
    }, 300); // Match the duration of the scale-out animation
  };

  return (
    <div className='newslatter'>
      <h1>Get Exclusive Offers On Your Email</h1>
      <p>Subscribe to our newsletter and stay updated</p>
      <div className='offerEmail'>
        <input 
          type="email" 
          placeholder='Your Email id' 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
        />
        <button onClick={handleSubscribe}>Subscribe</button>
      </div>
      <div><p style={{fontSize:'10px',color:'red'}}>{NewsLatterEmail}</p></div>

      {showPaymentModal && (
        <div className={`payment-modal ${closingModal ? 'closing' : ''}`}>
          <h2>Payment</h2>
          <p>Complete your payment to receive exclusive offers.</p>
          <div className="modal-buttons">
            <button onClick={handlePayment}>Pay Now</button>
            <button onClick={handleClose}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default NewsLatter;





