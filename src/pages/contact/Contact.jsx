import React from 'react';
import './Contact.css';
import { FaPhone } from "react-icons/fa6";
import { FaHouseUser } from "react-icons/fa";
import { MdMarkEmailRead } from "react-icons/md";
import ScrollToTop from '../../components/scollToTop/ScrollToTop';


const Contact = () => {
  return (
    <div>
      <section id="contact_showcase">
        <div className="contact_showcase_wrapper container">
            <div className="heading heading_flash text_center">
              <h2>Contact Us</h2>
              <p>Please get in-touch with with your questions or sugestions</p>
            </div>
            <div className="main_wrapper">
            <div className="left">
              <div className="heading text_center">
              <h2>Contact Us</h2>
              <p>Please get in-touch with with your questions or sugestions</p>
            </div>
              <div className="contact_info">
                <div className="icon"><FaHouseUser /></div>
                <div className="info">
                  <span>Address</span>
                  <p>a458/67 Kumasi</p>
                </div>
              </div>
               <div className="contact_info">
                <div className="icon">< FaPhone /></div>
                <div className="info">
                  <span>Phone</span>
                  <p>+233 24 981 7730</p>
                </div>
              </div>
               <div className="contact_info">
                <div className="icon">< MdMarkEmailRead/></div>
                <div className="info">
                  <span>Email</span>
                  <p>clinsol@gmail.com</p>
                </div>
              </div>
            </div>
            <div className="right">

           <form className='form'>
      <div class="form_group">
        {/* <label for="name">Full Name</label> */}
        <input type="text" id="name" name="name" placeholder="Enter your full name" required />
      </div>

      <div class="form_group">
        {/* <label for="email">Email Address</label> */}
        <input type="email" id="email" name="email" placeholder="Enter your email" required />
      </div>

      {/* <div class="form_group">
        <label for="subject">Subject</label>
        < input type="text" id="subject" name="subject" placeholder="Message subject" required />
      </div> */}

      <div class="form_group">
        {/* <label for="message">Message</label> */}
        <textarea id="message" name="message" placeholder="Write your message..." required></textarea>
      </div>

      <button type="submit" class="btn">Send Message</button>
    </form>
            </div>
            </div>
        </div>
      </section>
      <ScrollToTop />
    </div>
  )
}

export default Contact