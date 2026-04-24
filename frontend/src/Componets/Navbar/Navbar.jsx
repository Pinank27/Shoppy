import React, { useContext, useRef, useState } from 'react'
import './Navbar.css'
import logo from '../Assets/logo.png'
// import cart_icon from '../Assets/cart_icon.png'
import { Link } from 'react-router-dom'
import { ShopContext } from '../../Context/ShopContext'
// import ShopContext from '../../Context/ShopContext';

const Navbar = () => {
  // Use state vareable
  const [menu,setMenu] = useState("shope")
  // For CartTotal Items

  // const {getTotalCartItems}=useContext(ShopContext)

  // For sign_up_data fetching
  const {sign_up_data}=useContext(ShopContext)
  // For hide menu 
  const user = window.localStorage.getItem('email')
  console.log(user)
  const menuRef=useRef();
  const dropDown_toggle=(e)=>{
    menuRef.current.classList.toggle('nav-menu-visible')
    e.target.classList.toggle('open')
  }

  const getTotalCartItems = () => {
    const cartItem = JSON.parse(window.localStorage.getItem('cart') || '{}');
    let totalItem = 0;
  
    for (const item in cartItem) {
      if (cartItem[item] > 0) {
        totalItem += parseInt(cartItem[item], 10);  // Ensure correct summation
      }
    }
    return totalItem;
  };
  
  return (
    <>
  <div className="navbar">
    <div className="nav-logo">
      <img src={logo} alt="Logo" />
      <p>Shoppy</p>
    </div>
    <div className='nav-dropDown'>
        <i onClick={(e)=>{dropDown_toggle(e)}} class="fa-solid fa-circle-chevron-down"></i>
        {/* <h3 onClick={dropDown_toggle}>hiii</h3> */}
    </div>
    
    <ul ref={menuRef} className="nav-menu">
      <li onClick={()=>{setMenu('shope')}}><Link style={{color: 'white',textDecoration:'none'}} to="/">Shope</Link> {menu==='shope'?<hr/>:<></>}</li>
      <li onClick={()=>{setMenu('men')}}><Link style={{color: 'white',textDecoration:'none'}} to="mens">Men</Link>{menu==='men'?<hr/>:<></>}</li>
      <li onClick={()=>{setMenu('women')}}><Link style={{color: 'white',textDecoration:'none'}} to="womens">Women</Link>{menu==='women'?<hr/>:<></>}</li>
      <li onClick={()=>{setMenu('kids')}}><Link style={{color: 'white',textDecoration:'none'}} to="kids">Kids</Link>{menu==='kids'?<hr/>:<></>}</li>
    </ul>
    <div className="nav-login-cart">
      {user?<Link to="/dashboard" className='dashbord'><button style={{backgroundColor:'transparent', border:'none', borderRadius:'47%',width:'32px', fontSize:'25px'}}><i class="fa-solid fa-user"></i></button></Link>:<Link to="/login"><button >Login</button></Link>}
      <Link to="/cart">< i class="fa-solid fa-bag-shopping"></i></Link>
      <div className="nav-cart-count">{getTotalCartItems()}</div>
    </div>
  </div>
    </>
  )
}

export default Navbar