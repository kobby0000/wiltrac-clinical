import React from 'react';
import './About.css';
import ScrollToTop from '../../components/scollToTop/ScrollToTop';

const About = () => {
  return (
    <div>
      <section id="about_showcase">
        <div className="about_showcase_wrapper container">
          <h1>About Us</h1>
        </div>
      </section>
      <section id="about_businesses">
        <div className="about_businesses_wrapper container">
          <div className="trucks">
            <div className="text">
              <h2>About Our Truck Sales</h2>
              <p> — Our trucks are carefully selected for durability, performance, and affordability — ensuring you get the best value for your investment.</p>
              <p> We specialize in providing reliable trucks that meet the demands of businesses and individuals alike. If you looking for heavy-duty trucks for industrial use, commercial fleets, or personal transport solutions, we offer a wide range of options tailored to your needs. With transparent pricing, flexible financing, and exceptional customer service, we make truck buying simple, secure, and stress-free.</p>
            </div>
            <div className="image">
              <img src="/public/truck8.jpg" alt="" />
            </div>
          </div>
          <div className="wiltrac">
            <div className="image">
              <img src="/public/equipment4.jpg" alt="" />
            </div>
            <div className="text">
              <h2>About Our Medical Equipment Solution</h2>
              <p> — Quality healthcare equipment solutions that help you save lives and grow your practice.</p>
              <p>Wiltrac Clinicals is committed to delivering high-quality medical equipment solutions that empower healthcare providers to serve patients with confidence. From diagnostic devices to hospital furniture and advanced medical technology, we supply equipment that meets international standards of safety and efficiency. Our team ensures that every product is reliable, cost-effective, and tailored to your facility’s specific needs. With ongoing support, maintenance, and training, we don’t just provide equipment.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="about_numbers">
        <div className="about_numbers_wrapper text_center">
          <div className="main">
            <p>10<span>+</span></p>
            <p>Years of service</p>
          </div>
          <div className="main">
            <p>50<span>+</span> </p>
            <p>Customer Satisfaction</p>
          </div>
          <div className="main">
            <p>17<span>+</span></p>
            <p>Team Members</p>
          </div>
          <div className="main">
            <p>99<span>%</span></p>
            <p>Years of service</p>
          </div>
        </div>
      </section>


      <section id="about_story">
        <div className="about_story_wrapper container">
          <div className="left">
            <div className="heading">
              <h2>Our History</h2>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti magnam eligendi itaque ex quasi! Iure, quae!</p>
            </div>
            <p className="text">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Error, facere magni eaque modi molestias animi aperiam quia, placeat deleniti, voluptatibus optio maiores maxime temporibus eius. Deleniti similique, delectus velit exercitationem ducimus illo amet! Ab nobis eius, molestiae quidem nesciunt beatae consequuntur hic sit cum repellat dolorum facilis saepe expedita quasi reprehenderit fugit eaque alias provident architecto dolor accusantium culpa? At.
            </p>
          </div>
          <div className="right">
            {/* <img src="/public/truck2.jpg" alt="" />
          <img src="/public/equipment3.jpg" alt="" /> */}
            <img src="/public/groupworkers.jpg" alt="history group workers" />
          </div>
        </div>

      </section>
      <ScrollToTop />
    </div>
  )
}

export default About