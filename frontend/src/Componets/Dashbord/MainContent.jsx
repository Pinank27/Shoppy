import React, { useState } from 'react';
import './MainContent.css';

const MainContent = () => {
  const [popupMessage, setPopupMessage] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const displayPopup = (message) => {
    setPopupMessage(message);
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
  };

    const change_pass=(e)=>{
        e.preventDefault();
        let change_password_data = {
            old_password : document.getElementById('old_pass').value,
            new_password : document.getElementById('new_pass').value
          };
    }
  return (
    <main className="dashboard-main-content">
      <h2>Change password</h2>
      <div className="content">
        <div className='signup'>
        <form onClick={change_pass}>
            <input className="loginsignup-input" type="password" id='old_pass'  placeholder='Enter old password'/>
            <input className="loginsignup-input" type="password" id='new_pass'  placeholder='Enter new password'/>
            <button className="loginsignup" type='submit'>Change</button>
        </form>
        </div>
      </div>
      {showPopup && (
        <div style={popupStyle}>
          <div style={popupContentStyle}>
            <p>{popupMessage}</p>
            <button onClick={closePopup} style={closeButtonStyle}>Close</button>
          </div>
        </div>
      )}
    </main>
  );
};
const popupStyle = {
  position: 'fixed',
  backgroundColor: 'rgba(0, 0, 0, 0.7)',
  color: 'white',
  padding: '10px 20px',
  borderRadius: '5px',
  zIndex: 1000,
};

const popupContentStyle = {
  textAlign: 'center',
};

const closeButtonStyle = {
  marginTop: '10px',
  padding: '5px 10px',
  backgroundColor: '#f44336',
  color: 'white',
  border: 'none',
  borderRadius: '3px',
  cursor: 'pointer',
};

export default MainContent;



