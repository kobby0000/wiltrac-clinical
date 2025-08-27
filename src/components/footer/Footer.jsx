import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom'
import { FaFacebookF } from "react-icons/fa6";
import { RiTiktokFill } from "react-icons/ri";
import { SlSocialInstagram } from "react-icons/sl";


const Footer = () => {
  return (
    <div>
      <section id="footer">
        <div className="footer_wrapper container">
          <div className="top">
            <div className="content">
              <img src="/locationicon.png" alt="" />
              <p>A34/ 40 main Road Ave</p>
            </div>
            <div className="content">
              <img src="/phone_icon.png" alt="" />
              <div className="text">
              <p>Call us now</p>
              <p>+233 24 981 7730</p> 
              </div>
            </div>
            <div className="content">
              <img src="/help_icon.png" alt="" />
              <div className="text">
              <p>24/7 Assistance</p>
              <p>+233 59 814 2757</p>
              </div> 
            </div>
          </div>
          <div className="divider"></div>
          <div className="bottom">
            <div className="intro">
              <div className="top">
                <img src="/public/logo.png" alt="wiltrac logo" />
                <p>Driven by quality, guided by care — building solutions that move businesses forward and empower healthcare for tomorrow.</p>
                </div>
              <p className='follow'>FOLLOW US</p>
              <div className="socials links">
                <a href="http://" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
                <a href="http://" target="_blank" rel="noopener noreferrer"><RiTiktokFill /></a>
                <a href="http://" target="_blank" rel="noopener noreferrer"><SlSocialInstagram /></a>
              </div>
            </div>
            <div className="footer_menu">
              <h2 className="heading">Menu</h2>
              <div className="menu_links links">
              <Link to='/'>Home</Link>
              <Link to='/about-us'>About Us</Link>
              <Link to='/services'>Services</Link>
              <Link to='/gallery'>Gallery</Link>
              <Link to='/our-team'>Our Team</Link>
              </div>
            </div>
            <div className="footer_services">
              <h2 className="heading">Service</h2>
              <div className="services_links links">
              <Link to='/'></Link>
              {/* <div className="Wiltrac"> */}
                <Link to='/'>Wiltrac Clinicals</Link>
              {/* </div> */}
              <Link to='/'>Truck Sales</Link>
              </div>
            </div>
            <div className="footer_services">
              <h2 className="heading">Others</h2>
              <div className="services_links links">
              <Link to='/'></Link>
              {/* <div className="Wiltrac"> */}
              {/* <a href="http://" target="_blank" rel="noopener noreferrer"></a> */}
                <Link to='/terms&conditions'>Terms&Conditions</Link>
              {/* </div> */}
              <Link to='/privacy-policy'>Privacy Policy</Link>
              </div>
            </div>
          </div>
         <div className="divider"></div>
         <div className="footer_base">
          <div className="left"><p>© {new Date().getFullYear()} Wilrac. All rights reserved.</p> </div>
          <div className="right">Developed by <a href="https://creative-horse-3ca04d.netlify.app/" target="_blank" rel="noopener noreferrer">SageCobby</a> </div>
         </div>
        </div>
      </section>
    </div>
  )
}

export default Footer