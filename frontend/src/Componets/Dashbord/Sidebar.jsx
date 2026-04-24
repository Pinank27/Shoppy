// import React, { useState } from 'react';
// import './Sidebar.css';

// const Sidebar = ({ isOpen, toggleSidebar }) => {
//   const [userImage, setUserImage] = useState('https://via.placeholder.com/100');

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = () => {
//         setUserImage(reader.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };
//   const username=window.localStorage.getItem('user')

//   return (
//     <aside className={`dashboard-sidebar ${isOpen ? 'open' : ''}`}>
//       <div className="sidebar-header">
//         <label htmlFor="user-image-upload" className="user-image-label">
//           <img
//             src={userImage}
//             alt="User"
//             className="user-image"
//           />
//         </label>
//         <div className='username'>
//             <p>{username}</p>
//         </div>
//         <input
//           id="user-image-upload"
//           type="file"
//           accept="image/"
//           style={{ display: 'none' }}
//           onChange={handleImageUpload}
//         />
//         <button className="sidebar-toggle" onClick={toggleSidebar}>
//           <i class="fa-solid fa-square-xmark"></i>
//         </button>
//       </div>
//       <ul>
//         <li><a href="/overview">Overview</a></li>
//         <li><a href="/reports">Reports</a></li>
//         <li><a href="/analytics">Analytics</a></li>
//         <li><a href="/settings">Settings</a></li>
//       </ul>
//     </aside>
//   );
// };

// export default Sidebar;



// import React, { useState, useEffect } from 'react';
// import './Sidebar.css';

// const Sidebar = ({ isOpen, toggleSidebar }) => {
//   const [userImage, setUserImage] = useState('https://via.placeholder.com/100');

//   useEffect(() => {
//     // Retrieve the image from localStorage if it exists
//     const storedImage = localStorage.getItem('userImage');
//     if (storedImage) {
//       setUserImage(storedImage);
//     }
//   }, []);

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = () => {
//         const imageBase64 = reader.result;
//         setUserImage(imageBase64);
//         // Save the image to localStorage
//         localStorage.setItem('userImage', imageBase64);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const username = window.localStorage.getItem('user');

//   return (
//     <aside className={`dashboard-sidebar ${isOpen ? 'open' : ''}`}>
//       <div className="sidebar-header">
//         <label htmlFor="user-image-upload" className="user-image-label">
//           <img
//             src={userImage}
//             alt="User"
//             className="user-image"
//           />
//         </label>
//         <div className="username">
//           <p>{username}</p>
//         </div>
//         <input
//           id="user-image-upload"
//           type="file"
//           accept="image/*"
//           style={{ display: 'none' }}
//           onChange={handleImageUpload}
//         />
//         <button className="sidebar-toggle" onClick={toggleSidebar}>
//           <i className="fa-solid fa-square-xmark"></i>
//         </button>
//       </div>
//       <ul>
//         <li><a href="/myoders">My Oders</a></li>
//         <li><a href='#'>LogOut</a></li>
//         <li><a href="/analytics">Analytics</a></li>
//         <li><a href="/settings">Settings</a></li>
//       </ul>
//     </aside>
//   );
// };

// export default Sidebar;


// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './Sidebar.css';
// import default_user_image from '../Assets/default_user_image.png'
// const Sidebar = ({ isOpen, toggleSidebar }) => {
//   // const [userImage, setUserImage] = useState('https://via.placeholder.com/100');
//   const [userImage, setUserImage] = useState(default_user_image);
//   // For set default img in local storage
//   const navigate = useNavigate();
//   const [popupMessage, setPopupMessage] = useState('');
//   const [showPopup, setShowPopup] = useState(false);

//   const displayPopup = (message) => {
//     setPopupMessage(message);
//     setShowPopup(true);
//   };

//   const closePopup1=()=>{
//     setShowPopup(false);
//   }

//   const closePopup = () => {
//     setShowPopup(false);
//     localStorage.clear();
//     // let user_cart_data={
//     //   user_cart:window.localStorage.getItem('cart'),
//     //   user_size:window.localStorage.getItem('size'),
//     //   user_email:window.localStorage.getItem('email'),
//     //   user_image:window.localStorage.getItem('userImage')
//     // }
//     // fetch('http://127.0.0.1:8000/api/user_cart_data_accept/',{
//     //   method: 'POST',
//     //   body: JSON.stringify(user_cart_data),
//     //   headers: {
//     //     'Content-Type': 'application/json',
//     //   },
//     // })
//     //   .then((res) => {
//     //     if (!res.ok) {
//     //       throw new Error('Network response was not ok ' + res.statusText);
//     //     }
//     //     return res.json();
//     //   })
//     //   .then((data) => {
//     //      console.log('Data received:', data);
//     //   })
//     //   .catch((error) => {
//     //     console.error('There was a problem with the fetch operation:', error);
//     //   });
//     navigate('/');
//     window.location.reload();
//   };

//   const logout=()=>{
//     displayPopup('Are you sure..')
//   }

//   useEffect(() => {
//     const storedImage = localStorage.getItem('userImage');
//     if (storedImage) {
//       setUserImage(storedImage);
//     }
//   }, []);

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = () => {
//         const imageBase64 = reader.result;
//         setUserImage(imageBase64);
//         localStorage.setItem('userImage', imageBase64);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const username = window.localStorage.getItem('user');

//   return (
//     <aside className={`dashboard-sidebar ${isOpen ? 'open' : ''}`}>
//       <div className="sidebar-header">
//         <label htmlFor="user-image-upload" className="user-image-label">
//           <img
//             src={userImage}
//             alt="User"
//             className="user-image"
//           />
//         </label>
//         <div className="username">
//           <p>{username}</p>
//         </div>
//         <input
//           id="user-image-upload"
//           type="file"
//           accept="image/*"
//           style={{ display: 'none' }}
//           onChange={handleImageUpload}
//         />
//         <button className="sidebar-toggle" onClick={toggleSidebar}>
//           <i className="fa-solid fa-square-xmark"></i>
//         </button>
//       </div>
//       <ul>
//         <li><button className="link-button" >My Orders</button></li>
//         <li><button className="link-button" onClick={logout}>Log Out</button></li>
//         {/* <li><button className="link-button" >Analytics</button></li>
//         <li><button className="link-button" >Settings</button></li> */}
//       </ul>
//       {showPopup && (
//         <div style={popupStyle}>
//           <div style={popupContentStyle}>
//             <p>{popupMessage}</p>
//             <button onClick={closePopup} style={closeButtonStyle}>sure</button>
//             <button onClick={closePopup1} style={closeButtonStyle}>close</button>
//           </div>
//         </div>
//       )}
//     </aside>
//   );
// };

// const popupStyle = {
//   position: 'fixed',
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
//   margin:'10px',
// };

// export default Sidebar;



// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './Sidebar.css';
// import default_user_image from '../Assets/default_user_image.png';

// const Sidebar = ({ isOpen, toggleSidebar }) => {
//   const navigate = useNavigate();
//   const [userImage, setUserImage] = useState(default_user_image); // Use default image initially
//   const [popupMessage, setPopupMessage] = useState('');
//   const [showPopup, setShowPopup] = useState(false);

//   const displayPopup = (message) => {
//     setPopupMessage(message);
//     setShowPopup(true);
//   };

//   const closePopup = () => {
//     setShowPopup(false);
//     localStorage.clear();
//      let user_cart_data={
//       user_cart:window.localStorage.getItem('cart'),
//       user_size:window.localStorage.getItem('size'),
//       user_email:window.localStorage.getItem('email'),
//       user_image:window.localStorage.getItem('userImage')
//     }
//     fetch('http://127.0.0.1:8000/api/user_cart_data_accept/',{
//       method: 'POST',
//       body: JSON.stringify(user_cart_data),
//       headers: {
//         'Content-Type': 'application/json',
//       },
//     })
//       .then((res) => {
//         if (!res.ok) {
//           throw new Error('Network response was not ok ' + res.statusText);
//         }
//         return res.json();
//       })
//       .then((data) => {
//          console.log('Data received:', data);
//       })
//       .catch((error) => {
//         console.error('There was a problem with the fetch operation:', error);
//       });
//     // navigate('/');
//     window.location.reload();
//   };

//   const closePopup1 = () => {
//     setShowPopup(false);
//   };

//   const logout = () => {
//     displayPopup('Are you sure?');
//   };

//   useEffect(() => {
//     const storedImage = localStorage.getItem('userImage');
//     if (storedImage) {
//       try {
//         // Validate the stored image data before setting it
//         setUserImage(storedImage);
//       } catch (error) {
//         console.error('Failed to load image:', error);
//         setUserImage(default_user_image); // Fallback to default image
//       }
//     }
//   }, []);

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = () => {
//         const imageBase64 = reader.result;
//         setUserImage(imageBase64);
//         try {
//           localStorage.setItem('userImage', imageBase64);
//         } catch (error) {
//           console.error('Failed to store image:', error);
//           alert('Image is too large to be stored.');
//         }
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const username = window.localStorage.getItem('user');

//   return (
//     <aside className={`dashboard-sidebar ${isOpen ? 'open' : ''}`}>
//       <div className="sidebar-header">
//         <label htmlFor="user-image-upload" className="user-image-label">
//           <img
//             src={userImage}
//             alt="User"
//             className="user-image"
//             onError={() => setUserImage(default_user_image)} // Fallback if image fails to load
//           />
//         </label>
//         <div className="username">
//           <p>{username}</p>
//         </div>
//         <input
//           id="user-image-upload"
//           type="file"
//           accept="image/*"
//           style={{ display: 'none' }}
//           onChange={handleImageUpload}
//         />
//         <button className="sidebar-toggle" onClick={toggleSidebar}>
//           <i className="fa-solid fa-square-xmark"></i>
//         </button>
//       </div>
//       <ul>
//         <li><button className="link-button">My Orders</button></li>
//         <li><button className="link-button" onClick={logout}>Log Out</button></li>
//       </ul>
//       {showPopup && (
//         <div style={popupStyle}>
//           <div style={popupContentStyle}>
//             <p>{popupMessage}</p>
//             <button onClick={closePopup} style={closeButtonStyle}>Sure</button>
//             <button onClick={closePopup1} style={closeButtonStyle}>Close</button>
//           </div>
//         </div>
//       )}
//     </aside>
//   );
// };

// const popupStyle = {
//   position: 'fixed',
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
//   margin: '10px',
// };

// export default Sidebar;




















import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Sidebar.css';
import default_user_image from '../Assets/default_user_image.png';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const [userImage, setUserImage] = useState(default_user_image); // Use default image initially
  const [popupMessage, setPopupMessage] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  const displayPopup = (message) => {
    setPopupMessage(message);
    setShowPopup(true);
  };

  const closePopup = () => {
    // Construct user_cart_data before clearing localStorage
    let user_cart_data = {
      user_cart: window.localStorage.getItem('cart'),
      user_size: window.localStorage.getItem('size'),
      user_email: window.localStorage.getItem('email'),
      user_image: window.localStorage.getItem('userImage')
    };

    // Now clear localStorage
    localStorage.clear();
    console.log(user_cart_data)
    // Proceed with the fetch request
    fetch('http://127.0.0.1:8000/api/user_cart_data_accept/', {
      method: 'POST',
      body: JSON.stringify(user_cart_data),
      headers: {
        'Content-Type': 'application/json',
      },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network response was not ok ' + res.statusText);
        }
        return res.json();
      })
      .then((data) => {
        console.log('Data received:', data);
      })
      .catch((error) => {
        console.error('There was a problem with the fetch operation:', error);
      });
    navigate('/');
    window.location.reload();
  };

  const closePopup1 = () => {
    setShowPopup(false);
  };

  const logout = () => {
    displayPopup('Are you sure?');
  };

  useEffect(() => {
    const storedImage = localStorage.getItem('userImage');
    if (storedImage) {
      try {
        // Validate the stored image data before setting it
        setUserImage(storedImage);
      } catch (error) {
        console.error('Failed to load image:', error);
        setUserImage(default_user_image); // Fallback to default image
      }
    }
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const imageBase64 = reader.result;
        setUserImage(imageBase64);
        try {
          localStorage.setItem('userImage', imageBase64);
        } catch (error) {
          console.error('Failed to store image:', error);
          alert('Image is too large to be stored.');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const oders_detals=()=>{
    navigate('/myorders')
  }

  const username = window.localStorage.getItem('user');

  return (
    <aside className={`dashboard-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <label htmlFor="user-image-upload" className="user-image-label">
          <img
            src={userImage}
            alt="User"
            className="user-image"
            onError={() => setUserImage(default_user_image)} // Fallback if image fails to load
          />
        </label>
        <div className="username">
          <p>{username}</p>
        </div>
        <input
          id="user-image-upload"
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={handleImageUpload}
        />
        <button className="sidebar-toggle" onClick={toggleSidebar}>
          <i className="fa-solid fa-square-xmark"></i>
        </button>
      </div>
      <ul>
        <li><button className="link-button" onClick={oders_detals}>My Orders</button></li>
        <li><button className="link-button" onClick={logout}>Log Out</button></li>
      </ul>
      {showPopup && (
        <div style={popupStyle}>
          <div style={popupContentStyle}>
            <p>{popupMessage}</p>
            <button onClick={closePopup} style={closeButtonStyle}>Sure</button>
            <button onClick={closePopup1} style={closeButtonStyle}>Close</button>
          </div>
        </div>
      )}
    </aside>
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
  margin: '10px',
};

export default Sidebar;
