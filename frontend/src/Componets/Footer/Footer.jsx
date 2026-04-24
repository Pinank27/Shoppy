import React from 'react'
import './Footer.css'
import footer_logo from '../Assets/logo_big.png'
import CompanyDetails from '../FooterPages/CompanyDetails'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-logo">
            <img src={footer_logo} alt="footerlogo" />
            <p>Shoppy</p>
        </div>
        <ul className='footer-links'>
            <li><Link to={'/comapnydetails'}>Company</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/officedetails">Offices</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
        </ul>
        <div className="wrapper">
            <div className="icon instagram">
                <div className="tooltip">Instagram</div>
                <span><i class="fa-brands fa-instagram"></i></span>
            </div>
            <div className="icon facebook">
                <div className="tooltip">Facebook</div>
                <span><i class="fa-brands fa-facebook"></i></span>
            </div>
            <div className="icon pinterest">
                <div className="tooltip">Pinterest</div>
                <span><i class="fa-brands fa-pinterest"></i></span>
            </div>
            <div className="icon whatsapp">
                <div className="tooltip">Whatsapp</div>
                <span><i class="fa-brands fa-whatsapp"></i></span>
            </div>
        </div>
        <div className="footer-copyright">
            <hr/>
            <p>Copyright @ 2024 - All Right Reserved.</p>
        </div>
    </div>
  )
}

export default Footer