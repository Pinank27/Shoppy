// import React, { useContext, useState } from 'react'
// import './Cartitem.css'
// // import all_product from '../Assets/all_product'
// import { ShopContext } from '../../Context/ShopContext'
// // import ShopContext from '../../Context/ShopContext';


//   const Cartitem = () => {
//       const {all_data,/*cartItem*/removeFromCart,size,getTotalCartAmount,promocodeData}=useContext(ShopContext) 
//       const [afterDiscountValue,setAfterDiscountValue]=useState(0.0)
//       const [popupMessage, setPopupMessage] = useState('');
//       const [showPopup, setShowPopup] = useState(false);

//       const displayPopup = (message) => {
//           setPopupMessage(message);
//           setShowPopup(true);
//         };
      
//         const closePopup = () => {
//           setShowPopup(false);
//         };

//         const promo_fetch = (e) => {
//           e.preventDefault();
//           const promoCode = document.getElementById('promoCode').value.trim();
//           const promo_data = promocodeData.find((code) => code.promocode === promoCode);
      
//           if (promo_data) {
//               let discount_amount = (getTotalCartAmount() * (promo_data.Discount / 100));
//               let afterDiscountTotalAmount = (getTotalCartAmount() - discount_amount);
//               setAfterDiscountValue(afterDiscountTotalAmount);
//               displayPopup(`Promo code applied! You saved ${promo_data.Discount}%`);
//           } else {
//               displayPopup('Enter a valid promo code.');
//           }
//       };

//       const cartItem = JSON.parse(window.localStorage.getItem('cart') || '{}');

//     return (
//       <div className='Cartitem'>
//           <div className="cartItem-formate-main">
//               <p>Products</p>
//               <p>Titels</p>
//               <p>Price</p>
//               <p>Quantity</p>
//               <p>Size</p>
//               <p>Total</p>
//               <p>Remove</p>
//           </div>
//           {showPopup && (
//           <div style={popupStyle}>
//             <div style={popupContentStyle}>
//               <p>{popupMessage}</p>
//               <button onClick={closePopup} style={closeButtonStyle}>Close</button>
//             </div>
//           </div>
//         )}
//           <hr />
//           {
//               all_data.map((e)=>{
//                   if(cartItem[e.id]>0 && size[e.id]!=null){
//                       return <div>
//                                   <div className="cartitems-formate AA">
//                                       <img src={e.image} alt="cartimage" className='carticon-product-icon'/>
//                                       <p style={{'width': '55px'}}>{e.name}</p>
//                                       <p>${e.new_price}</p>
//                                       <button className='cartitem-Quantity'>{cartItem[e.id]}</button>
//                                       <p style={{'margin-left': '32px'}}>{size[e.id]}</p>
//                                       <p>${e.new_price*cartItem[e.id]}</p>
//                                       <span className='cartitems-remove-icon'><i class="fa-solid fa-trash-arrow-up" onClick={()=>{removeFromCart(e.id)}}></i></span>
//                                   </div>
//                                   <hr />
//                               </div>
//                   }
//                   return null
//               })
//           }
//           <div className="cartitem-down">
//               <div className="cartitems-total">
//                   <h3>Cart Tortal</h3>
//                   <div>
//                       <div className="cartitems-total-item">
//                           <p>Subtotel</p>
//                           <p>${afterDiscountValue ? afterDiscountValue : getTotalCartAmount()}</p>
//                       </div>
//                       <hr />
//                       <div className="cartitems-total-item">
//                           <p>Shipping Fee</p>
//                           <p>Free</p>
//                       </div>
//                       <hr />
//                       <div className="cartitems-total-item">
//                           <h3>Total</h3>
//                           <h3>${afterDiscountValue ? afterDiscountValue : getTotalCartAmount()}</h3>
//                       </div>
//                   </div>
//                   <button>PROCEEDTO CHECKOUT</button>
//               </div>
//               <div className="cartitem-promocode">
//                   <p>If you have promo code, Enter it here</p>
//                   <div className="cartitem-promobox">
//                       <form onSubmit={promo_fetch}>
//                           <input id='promoCode' type="text" placeholder='promo code' />
//                           <button type='submit'>Submit</button>
//                       </form>
//                   </div>
//               </div>
//           </div>
//       </div>
//     )
//   }

//   const popupStyle = {
//       position: 'fixed',
//       backgroundColor: 'rgba(0, 0, 0, 0.7)',
//       color: 'white',
//       padding: '50px 32px',
//       borderRadius: '5px',
//       zIndex: 1000,
//       marginLeft:'200px'
//       };
    
//     const popupContentStyle = {
//       textAlign: 'center',
//     };
    
//     const closeButtonStyle = {
//       marginTop: '10px',
//       padding: '5px 10px',
//       backgroundColor: '#f44336',
//       color: 'white',
//       border: 'none',
//       borderRadius: '3px',
//       cursor: 'pointer',
//     };
    

//   export default Cartitem

// import React, { useContext, useState } from 'react';
// import './Cartitem.css';
// import { ShopContext } from '../../Context/ShopContext';

// const Cartitem = () => {
//     const { all_data, removeFromCart, size, getTotalCartAmount, promocodeData,cart_data} = useContext(ShopContext);
//     const [afterDiscountValue, setAfterDiscountValue] = useState(0.0);
//     const [popupMessage, setPopupMessage] = useState('');
//     const [showPopup, setShowPopup] = useState(false);

//     const User_cart_data=cart_data.find((e)=> e.email===window.localStorage.getItem('email'))
//     const user_cart=User_cart_data.cart_quantity_data
//     console.log(user_cart)

//     const displayPopup = (message) => {
//         setPopupMessage(message);
//         setShowPopup(true);
//     };

//     const closePopup = () => {
//         setShowPopup(false);
//     };

//     const promo_fetch = (e) => {
//         e.preventDefault();
//         const promoCode = document.getElementById('promoCode').value.trim();
//         const promo_data = promocodeData.find((code) => code.promocode === promoCode);

//         if (promo_data) {
//             let discount_amount = (getTotalCartAmount() * (promo_data.Discount / 100));
//             let afterDiscountTotalAmount = (getTotalCartAmount() - discount_amount);
//             setAfterDiscountValue(afterDiscountTotalAmount);
//             displayPopup(`Promo code applied! You saved ${promo_data.Discount}%`);
//         } else {
//             displayPopup('Enter a valid promo code.');
//         }
//     };

//     const cartItem = JSON.parse(window.localStorage.getItem('cart') || '{}');

//     return (
//         <div className='Cartitem'>
//             <div className="cartItem-formate-main">
//                 <p>Products</p>
//                 <p>Titles</p>
//                 <p>Price</p>
//                 <p>Quantity</p>
//                 <p>Size</p>
//                 <p>Total</p>
//                 <p>Remove</p>
//             </div>
//             {showPopup && (
//                 <div style={popupStyle}>
//                     <div style={popupContentStyle}>
//                         <p>{popupMessage}</p>
//                         <button onClick={closePopup} style={closeButtonStyle}>Close</button>
//                     </div>
//                 </div>
//             )}
//             <hr />
//             {
//                 all_data.map((e) => {
//                     if (cartItem[e.id] > 0 && size[e.id] != null) {
//                         return <div key={e.id}>
//                             <div className="cartitems-formate AA">
//                                 <img src={e.image} alt="cartimage" className='carticon-product-icon' />
//                                 <p style={{ 'width': '55px' }}>{e.name}</p>
//                                 <p>${e.new_price}</p>
//                                 <button className='cartitem-Quantity'>{cartItem[e.id]}</button>
//                                 <p style={{ 'margin-left': '32px' }}>{size[e.id]}</p>
//                                 <p>${e.new_price * cartItem[e.id]}</p>
//                                 <span className='cartitems-remove-icon'><i className="fa-solid fa-trash-arrow-up" onClick={() => { removeFromCart(e.id) }}></i></span>
//                             </div>
//                             <hr />
//                         </div>
//                     }
//                     return null
//                 })
//             }
//             <div className="cartitem-down">
//                 <div className="cartitems-total">
//                     <h3>Cart Total</h3>
//                     <div>
//                         <div className="cartitems-total-item">
//                             <p>Subtotal</p>
//                             <p>${afterDiscountValue ? afterDiscountValue : getTotalCartAmount()}</p>
//                         </div>
//                         <hr />
//                         <div className="cartitems-total-item">
//                             <p>Shipping Fee</p>
//                             <p>Free</p>
//                         </div>
//                         <hr />
//                         <div className="cartitems-total-item">
//                             <h3>Total</h3>
//                             <h3>${afterDiscountValue ? afterDiscountValue : getTotalCartAmount()}</h3>
//                         </div>
//                     </div>
//                     <button>PROCEED TO CHECKOUT</button>
//                 </div>
//                 <div className="cartitem-promocode">
//                     <p>If you have a promo code, enter it here</p>
//                     <div className="cartitem-promobox">
//                         <form onSubmit={promo_fetch}>
//                             <input id='promoCode' type="text" placeholder='promo code' />
//                             <button type='submit'>Submit</button>
//                         </form>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

// const popupStyle = {
//     position: 'fixed',
//     backgroundColor: 'rgba(0, 0, 0, 0.7)',
//     color: 'white',
//     padding: '50px 32px',
//     borderRadius: '5px',
//     zIndex: 1000,
//     marginLeft: '200px'
// };

// const popupContentStyle = {
//     textAlign: 'center',
// };

// const closeButtonStyle = {
//     marginTop: '10px',
//     padding: '5px 10px',
//     backgroundColor: '#f44336',
//     color: 'white',
//     border: 'none',
//     borderRadius: '3px',
//     cursor: 'pointer',
// };

// export default Cartitem;




import React, { useContext, useState, useEffect } from 'react';
import './Cartitem.css';
import { ShopContext } from '../../Context/ShopContext';
import { useNavigate } from 'react-router-dom';

const Cartitem = () => {
    const { all_data, removeFromCart, size, getTotalCartAmount, promocodeData, cart_data } = useContext(ShopContext);
    const [afterDiscountValue, setAfterDiscountValue] = useState(0.0);
    const [popupMessage, setPopupMessage] = useState('');
    const [showPopup, setShowPopup] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [closingModal, setClosingModal] = useState(false);
    const navigate = useNavigate();
 
  const handleSubscribe = () => {
        if(window.localStorage.getItem('email')){
             // Display the payment modal
            setShowPaymentModal(true);
        }
        else{
            navigate('/login')
        }
  };

  const handleClose = () => {
    setClosingModal(true);
    setTimeout(() => {
      setShowPaymentModal(false);
      setClosingModal(false);
    }, 300); // Match the duration of the scale-out animation
  };

  
  const handlePayment = () => {
    
        const ordersData = all_data.map((e) => {
            if (cartItem[e.id] > 0 && size[e.id] != null) {
                return {
                    name: e.name,
                    price: e.new_price,
                    quantity: cartItem[e.id],
                    size: size[e.id],
                    total: e.new_price * cartItem[e.id],
                    email:window.localStorage.getItem('email')
                };
            }
            return null;
        }).filter(item => item !== null);
        // Mock payment process, after payment is done
        setShowPaymentModal(false);
        setClosingModal(false);
        if(ordersData){
            console.log(ordersData) 
            fetch('http://127.0.0.1:8000/api/user_order/', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify(ordersData),
              })
                .then(response => response.json())
                .then(data => {
                  alert('Email sent with exclusive offers!');
                })
                .catch(error => {
                  console.error('Error:', error);
                });
        } 
   };
                    // const [UserCart, setUserCart] = useState(null);
                    // const [UserSize, setUserSize] = useState(null);
                    // const [user, setuser] = useState(false);

                    // useEffect(() => {
                    //     // Reset user cart and size when a new user logs in
                    //     setUserCart(null);
                    //     setUserSize(null);
                    //     setuser(false);

                    //     const reversedCartData = [...cart_data].reverse();
                    //     const User_cart_data = reversedCartData.find((e) => e.email === window.localStorage.getItem('email'));

                    //     if (User_cart_data) {
                    //         setUserCart(User_cart_data.cart_quantity_data);
                    //         setUserSize(User_cart_data.user_size_data);
                    //         setuser(true);
                    //     } else {
                    //         console.log('User_cart_data not found');
                    //     }
                    // }, [cart_data]); // Add dependencies like user login state if needed

    const displayPopup = (message) => {
        setPopupMessage(message);
        setShowPopup(true);
    };

    const closePopup = () => {
        setShowPopup(false);
    };

    const promo_fetch = (e) => {
        e.preventDefault();
        const promoCode = document.getElementById('promoCode').value.trim();
        const promo_data = promocodeData.find((code) => code.promocode === promoCode);

        if (promo_data) {
            let discount_amount = (getTotalCartAmount() * (promo_data.Discount / 100));
            let afterDiscountTotalAmount = (getTotalCartAmount() - discount_amount);
            setAfterDiscountValue(afterDiscountTotalAmount);
            displayPopup(`Promo code applied! You saved ${promo_data.Discount}%`);
        } else {
            displayPopup('Enter a valid promo code.');
        }
    };

    const cartItem = JSON.parse(window.localStorage.getItem('cart') || '{}');
    // const parsedUserCart = JSON.parse(UserCart || '{}'); // Parse UserCart only if it's not null
    // const userSize = JSON.parse(UserSize || '{}');

    return (
        <div className='Cartitem'>
            <div className="cartItem-formate-main">
                <p>Products</p>
                <p>Titles</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Size</p>
                <p>Total</p>
                <p>Remove</p>
            </div>
            {showPopup && (
                <div style={popupStyle}>
                    <div style={popupContentStyle}>
                        <p>{popupMessage}</p>
                        <button onClick={closePopup} style={closeButtonStyle}>Close</button>
                    </div>
                </div>
            )}
        {showPaymentModal && (
        <div className={`payment-modal ${closingModal ? 'closing' : ''}`}>
          <h2>Payment</h2>
          <p>Complete your payment to receive exclusive offers.</p>
          <h4>select paymet method</h4>
          <form action="">
            <input type="radio" name='pay'/> Card  
            <br />
           <input type="radio" name='pay' /> UPI 
          </form>
          <div className="modal-buttons">
            <button onClick={handlePayment}>Pay Now</button>
            <button onClick={handleClose}>Close</button>
          </div>
        </div>
      )}
            <hr />
            {      all_data.map((e) => {
                    if (cartItem[e.id] > 0 && size[e.id] != null) {
                        return <div key={e.id}>
                            <div className="cartitems-formate AA">
                                <img src={e.image} alt="cartimage" className='carticon-product-icon' />
                                <p style={{ 'width': '55px' }}>{e.name}</p>
                                <p>${e.new_price}</p>
                                <button className='cartitem-Quantity'>{cartItem[e.id]}</button>
                                <p style={{ 'margin-left': '32px' }}>{size[e.id]}</p>
                                <p>${e.new_price * cartItem[e.id]}</p>
                                <span className='cartitems-remove-icon'><i className="fa-solid fa-trash-arrow-up" onClick={() => { removeFromCart(e.id) }}></i></span>
                            </div>
                            <hr />
                        </div>
                    }
                    return null;
                })
            }
            <div className="cartitem-down">
                <div className="cartitems-total">
                    <h3>Cart Total</h3>
                    <div>
                        <div className="cartitems-total-item">
                            <p>Subtotal</p>
                            <p>${afterDiscountValue ? afterDiscountValue : getTotalCartAmount()}</p>
                        </div>
                        <hr />
                        <div className="cartitems-total-item">
                            <p>Shipping Fee</p>
                            <p>Free</p>
                        </div>
                        <hr />
                        <div className="cartitems-total-item">
                            <h3>Total</h3>
                            <h3>${afterDiscountValue ? afterDiscountValue : getTotalCartAmount()}</h3>
                        </div>
                    </div>
                    <button onClick={handleSubscribe}>PROCEED TO CHECKOUT</button>
                </div>
                <div className="cartitem-promocode">
                    <p>If you have a promo code, enter it here</p>
                    <div className="cartitem-promobox">
                        <form onSubmit={promo_fetch}>
                            <input id='promoCode' type="text" placeholder='promo code' />
                            <button type='submit'>Submit</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
const popupStyle = {
    position: 'fixed',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    color: 'white',
    padding: '50px 32px',
    borderRadius: '5px',
    zIndex: 1000,
    marginLeft: '200px'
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

export default Cartitem;


     

