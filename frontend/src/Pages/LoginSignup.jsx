// import React, { useEffect } from 'react'
// import './Css/Loginsignup.css'
// const LoginSignup = () => {
  
//   const sign_up = (e) => {
//     e.preventDefault();
//     let signUp_collect_data={}
//     signUp_collect_data['sign_up_username']=document.getElementById('username1').value;
//     signUp_collect_data['sign_up_email']=document.getElementById('email1').value;
//     signUp_collect_data['sign_up_password']=document.getElementById('password1').value;
//       fetch('http://127.0.0.1:8000/api/data_accept/',{
//         method:'POST',
//         body:JSON.stringify(signUp_collect_data),
//         headers:{
//           'Content-Type':'application/json',
//         }
//       })
//       .then(res=>res.json())
//       .then(data=>console.log(data))    
//   }

//   const login_=(e)=>{
//     e.preventDefault();
//     let login_collect_data={}
//     login_collect_data['login_username']=document.getElementById('login_email').value;
//     login_collect_data['login_up_password']=document.getElementById('login_password').value;
    
//   }
  
// // DATA FETCHING FROM SIGNUP_DATA API

//   useEffect(()=>{
//     fetch('http://127.0.0.1:8000/api/signup_data/')
//     .then(res=>res.json())
//     .then(data=>console.log(data))
//   },[])

//   return (
//     <div className="container">
//           <div class="main">
//         <input type="checkbox" id='chk' aria-hidden="true" />

//         <div className="signup">
//           <form onSubmit={sign_up}>
//               <label for="chk" aria-hidden="true">Sign up</label>
//               <input className="loginsignup-input" type="text" name='txt' placeholder='User name' required id="username1"/>
//               <input className="loginsignup-input"type='email' name='email' placeholder='Email' required id="email1"/>
//               <input className="loginsignup-input"type='password' name='password' placeholder='password' required id="password1"/>
//               <button type="submit" className='loginsignup'>Sign up</button>
//            </form>
//         </div>
//         <div className="login">
//           <form onSubmit={login_}>
//           <label for="chk" aria-hidden="true">Login</label>
//           <input className="loginsignup-input"type='email' name='email' placeholder='Email' id="login_email"/>
//           <input className="loginsignup-input"type='password' name='password' placeholder='password' required id="login_password"/>
//           <button type="submit" className='loginsignup'>Login</button>
//           </form>
//         </div>
//     </div>
//     </div>
    
//   )
// }

// export default LoginSignup

import React, { useContext, useState } from 'react';
import './Css/Loginsignup.css';
import { ShopContext } from '../Context/ShopContext';
import { useNavigate } from 'react-router-dom';

const LoginSignup = () => {

  const { sign_up_data } = useContext(ShopContext);
  const [popupMessage, setPopupMessage] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();

  const displayPopup = (message) => {
    setPopupMessage(message);
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  // SIGNUP FUNCTION
  const sign_up = (e) => {
    e.preventDefault();

    let signUp_collect_data = {
      sign_up_username: document.getElementById('username1').value,
      sign_up_email: document.getElementById('email1').value,
      sign_up_password: document.getElementById('password1').value,
    };

    const user = sign_up_data.find(
      (data) => data.email === signUp_collect_data.sign_up_email
    );

    if (!user) {

      fetch('http://127.0.0.1:8000/api/data_accept/', {
        method: 'POST',
        body: JSON.stringify(signUp_collect_data),
        headers: {
          'Content-Type': 'application/json',
        },
      })
        .then((res) => res.json())
        .then((data) => console.log(data))
        .catch((error) => console.log(error));

      document.getElementById('username1').value = '';
      document.getElementById('email1').value = '';
      document.getElementById('password1').value = '';

      window.localStorage.setItem('user', signUp_collect_data.sign_up_username);
      window.localStorage.setItem('email', signUp_collect_data.sign_up_email);
      window.localStorage.setItem('pass', signUp_collect_data.sign_up_password);

      displayPopup('Signup successfully');

    } else {
      displayPopup('User already exists');
    }
  };

  // LOGIN FUNCTION
  const login_ = (e) => {

    e.preventDefault();

    let login_collect_data = {
      login_username: document.getElementById('login_email').value,
      login_up_password: document.getElementById('login_password').value,
    };

    const user = sign_up_data.find(
      (data) =>
        data.email === login_collect_data.login_username &&
        data.password === login_collect_data.login_up_password
    );

    if (user) {

      window.localStorage.setItem('user', user.username);
      window.localStorage.setItem('email', user.email);
      window.localStorage.setItem('pass', user.password);

      navigate('/dashboard');
      window.location.reload();

    } else {

      displayPopup('Your password is wrong');

    }
  };

  return (
    <div className="container">

      <div className="main">

        <input type="checkbox" id="chk" aria-hidden="true" />

        <div className="signup">
          <form onSubmit={sign_up}>
            <label htmlFor="chk">Sign up</label>

            <input
              className="loginsignup-input"
              type="text"
              placeholder="User name"
              required
              id="username1"
            />

            <input
              className="loginsignup-input"
              type="email"
              placeholder="Email"
              required
              id="email1"
            />

            <input
              className="loginsignup-input"
              type="password"
              placeholder="Password"
              required
              id="password1"
            />

            <button type="submit" className="loginsignup">
              Sign up
            </button>

          </form>
        </div>


        <div className="login">
          <form onSubmit={login_}>

            <label htmlFor="chk">Login</label>

            <input
              className="loginsignup-input"
              type="email"
              placeholder="Email"
              id="login_email"
            />

            <input
              className="loginsignup-input"
              type="password"
              placeholder="Password"
              required
              id="login_password"
            />

            <button type="submit" className="loginsignup">
              Login
            </button>

          </form>
        </div>

      </div>


      {showPopup && (
        <div style={popupStyle}>
          <div style={popupContentStyle}>
            <p>{popupMessage}</p>
            <button onClick={closePopup} style={closeButtonStyle}>
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};


const popupStyle = {
  position: 'fixed',
  backgroundColor: 'rgba(0,0,0,0.7)',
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

export default LoginSignup;

// import React, { useContext, useState } from 'react';
// import './Css/Loginsignup.css';
// import { ShopContext } from '../Context/ShopContext';

// const LoginSignup = () => {
//   const { sign_up_data } = useContext(ShopContext);
//   const [popupMessage, setPopupMessage] = useState('');
//   const [showPopup, setShowPopup] = useState(false);

//   const displayPopup = (message) => {
//     setPopupMessage(message);
//     setShowPopup(true);
//   };


//   const closePopup = () => {
//     setShowPopup(false);
//   };

//   const sign_up = (e) => {
//     const csrftoken = document.querySelector('[name=csrfmiddlewaretoken]').value;
//     e.preventDefault();
//     let signUp_collect_data = {
//       sign_up_username: document.getElementById('username1').value,
//       sign_up_email: document.getElementById('email1').value,
//       sign_up_password: document.getElementById('password1').value,
//     };
//     fetch('http://127.0.0.1:8000/api/data_accept/', {
//       method: 'POST',
//       body: JSON.stringify(signUp_collect_data),
//       headers: {
//         'Content-Type': 'application/json',
//         'X-CSRFToken': csrftoken,
//       },
//     })
//       .then((res) => {
//         if (!res.ok) {
//           throw new Error('Network response was not ok ' + res.statusText);
//         }
//         return res.json();
//       })
//       .then((data) => {
//         console.log('Data received:', data);
//         displayPopup('Signup successfully');
//       })
//       .catch((error) => {
//         console.error('There was a problem with the fetch operation:', error);
//       });
//   };

//   const login_ = (e) => {
//     e.preventDefault();

//     let login_collect_data = {
//       login_username: document.getElementById('login_email').value,
//       login_up_password: document.getElementById('login_password').value,
//     };

//     const user = sign_up_data.find(
//       (data) =>
//         data.email === login_collect_data.login_username &&
//         data.password === login_collect_data.login_up_password
//     );

//     if (user) {
//       window.localStorage.setItem('email', user.email);
//       window.localStorage.setItem('pass', user.password);
//       displayPopup('Login successfully');
//     } else {
//       displayPopup('Your password is wrong');
//     }
//   };

//   return (
//     <div className="container">
//       <div className="main">
//         <input type="checkbox" id="chk" aria-hidden="true" />

//         <div className="signup">
//           <form onSubmit={sign_up}>
//             <label htmlFor="chk" aria-hidden="true">Sign up</label>
//             <input className="loginsignup-input" type="text" name="txt" placeholder="User name" required id="username1" />
//             <input className="loginsignup-input" type="email" name="email" placeholder="Email" required id="email1" />
//             <input className="loginsignup-input" type="password" name="password" placeholder="password" required id="password1" />
//             <button type="submit" className="loginsignup">Sign up</button>
//           </form>
//         </div>

//         <div className="login">
//           <form onSubmit={login_}>
//             <label htmlFor="chk" aria-hidden="true">Login</label>
//             <input className="loginsignup-input" type="email" name="email" placeholder="Email" id="login_email" />
//             <input className="loginsignup-input" type="password" name="password" placeholder="password" required id="login_password" />
//             <button type="submit" className="loginsignup">Login</button>
//           </form>
//         </div>
//       </div>

//       {showPopup && (
//         <div style={popupStyle}>
//           <div style={popupContentStyle}>
//             <p>{popupMessage}</p>
//             <button onClick={closePopup} style={closeButtonStyle}>Close</button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// const popupStyle = {
//   position: 'fixed',
//   bottom: '20px',
//   right: '20px',
//   backgroundColor: 'rgba(0, 0, 0, 0.7)',
//   color: 'white',
//   padding: '10px 20px',
//   borderRadius: '5px',
//   zIndex: 1000,
// };

// const popupContentStyle = {
//   textAlign: 'center',
// };

// const closeButtonStyle = {
//   marginTop: '10px',
//   padding: '5px 10px',
//   backgroundColor: '#f44336',
//   color: 'white',
//   border: 'none',
//   borderRadius: '3px',
//   cursor: 'pointer',
// };

// export default LoginSignup;
