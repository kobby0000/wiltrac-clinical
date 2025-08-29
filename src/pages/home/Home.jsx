import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import Card from '../../components/card/Card';
import ReviewCard from '../../components/reviewCard/ReviewCard';
import FaqAccordion from '../../components/faqacordion/FaqAccordion';
import ScrollToTop from '../../components/scollToTop/ScrollToTop';

const showcaseData = [
  {
    title: "Providing reliable and medical equipment + solutions",
    desc: "We provide the best medical equipment services with a unique take of brand awareness.",
    btn_1: "Explore Services",
    btn_2: "Contact Us"
  },
  {
    title: "Your trusted partner for medical equipment",
    desc: "We deliver quality equipment and solutions tailored to your healthcare needs.",
    btn_1: "Contact Us",
  },
  {
    title: "Innovative medical solutions for you",
    desc: "Experience excellence in medical equipment and customer support with us.",
    btn_2: "Buy A Truck",
  }
];

const Home = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % showcaseData.length);
    }, 6500); // Change slide every 3.5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section id="home_showcase">
        <div className="home_showcase_wrapper">
          {showcaseData.map((item, idx) => (
            <div
              key={idx}
              className={`showcase_content container ${current === idx ? ' active' : ''}`}
              style={{ display: current === idx ? 'block' : 'none' }}
            >
              <h1>{item.title}</h1>
              <p>{item.desc}</p>
              <div className="home_btns">
                {item.btn_1 && (

                  <Link to="/services" className="btn">{item.btn_1}</Link>
                )}

                {item.btn_2 && (
                  <Link to="/contact-us" className="btn btn-secondary">Contact Us</Link>
                )}
              </div>
            </div>
          ))}

        </div>
      </section>
      <section id="why_us">
        <div className="why_us_wrapper container text_center">
          <div className="top">
            <div className="top_heading">
              <h2>Why Choose Us?</h2>
              <div className="underline"></div>
            </div>
            <p className='text_ceneter'>Preventive and corrective maintenance to reduce equipment downtime and ensure patient safety..</p>
          </div>
          <div className="bottom">
            <div className="card">
              <img src="../../../public/settingsicon.png" alt="expert guidance" />
              <p>Expert guidance</p>
              <p>Our team of experts is here to guide you through the process of
                selecting the right equipment for your needs.</p>
            </div>

            <div className="card">
              <img src='../../../public/financeicon.png' alt="cost effective" />
              <p>Cost Effective</p>
              <p>We offer competitive pricing and flexible financing options to
                make our services accessible to all.</p>
            </div>
            {/* <div className="card">
              <img src="" alt="" />
              <p>Quality Assurance</p>
              <p>We ensure that all our equipment meets the highest standards of
                quality and safety.</p>
            </div> */}
            <div className="card">
              <img src="../../../public/healthicon.png" alt="Professional Standard" />
              <p>Professional Standard</p>
              <p>We adhere to the highest professional standards in all our
                services, ensuring reliability and trust.</p>
            </div>

          </div>
          <Link to='/' className='btn'>See more</Link>
        </div>
      </section>

      <section id="home_services">
        <div className="home_services_wrapper ">
          <div className="medic">

            <div className="top" >
              <h2>Our Professional Clinical Equipment Support Services</h2>
              <p>Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. </p>
            </div>
            <div className="bottom">
              <Card
                img="/public/eqipment5.jpg"
                title="Expert guidance"
                desc="Our team of experts is here to guide you through the process of selecting the right equipment for your needs."
              />
              <Card
                img="/public/equipment.jpg"
                title="Training on Medical Devices"
                desc="We offer competitive pricing and flexible financing options to make our services accessible to all."
              />
              <Card
                img="/public/equipment4.jpg"
                title="Maintenance and Repair Services"
                desc="We adhere to the highest professional standards in all our services, ensuring reliability and trust."
              />
            </div>
            <Link to='/services' className="btn">See more</Link>
          </div>
          <div className="truck">
            <div className="top" >
              <h2>Unquestionable Quality Trucks for you needs</h2>
              <p>Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. </p>
            </div>
            <div className="bottom">
              <Card
                img="../../../public/truck5.jpg"
                title="Expert guidance"
                desc="Our team of experts is here to guide you through the process of selecting the right equipment for your needs."
              />
              <Card
                img="../../../public/truck3.jpg"
                title="Training on Medical Devices"
                desc="We offer competitive pricing and flexible financing options to make our services accessible to all."
              />
              <Card
                img="../../../public/truck1.jpg"
                title="Maintenance and Repair Services"
                desc="We adhere to the highest professional standards in all our services, ensuring reliability and trust."
              />
            </div>
            <Link to='/services' className="btn">See more</Link>
          </div>
        </div>
      </section>

      <section id="home_process">
        <div className="home_process_wrapper container">
          <div className="left">
            <img src="/med.jpg" alt="Our process" />
          </div>
          <div className="right">
            <div className="heading text_center">
              <h3>
                Our Process
                <div className="underline"></div>
              </h3>
            </div>

            <div className="content text_center">
              <span> <img src="/pointer.png" alt="our process contenet" className="icon" /></span>
              <p className="text">Client Onboarding & Needs Assessment</p>
            </div>
            <div className="content">
              <span> <img src="/pointer.png" alt="our process contenet" className="icon" /></span>
              <p className="text">Service Agreement & Scheduling</p>
            </div>
            <div className="content">
              <span> <img src="/pointer.png" alt="our process contenet" className="icon" /></span>
              <p className="text">Preventive Maintenance Execution</p>
            </div>
            <div className="content">
              <span> <img src="/pointer.png" alt="our process contenet" className="icon" /></span>
              <p className="text"> Emergency Repairs & Support</p>
            </div>
            <div className="content">
              <span> <img src="/pointer.png" alt="our process contenet" className="icon" /></span>
              <p className="text">Compliance & Documentation</p>
            </div>
            <div className="content">
              <span> <img src="/pointer.png" alt="our process contenet" className="icon" /></span>
              <p className="text">Performance Reviews & Optimization</p>
            </div>
            <div className="content">
              <span> <img src="/pointer.png" alt="our process contenet" className="icon" /></span>
              <p className="text">Client Relationship Management &
                Support</p>
            </div>
            <a href="" className="btn">More Detail</a>
          </div>
        </div>
      </section>

      <section id="statement">
        <div className="statement_wrapper container">
          <div className="left">
            <h2>Our Mission Statement</h2>
            <p>We are committed to providing the highest quality medical equipment and services to our clients, ensuring the best possible outcomes for patients and healthcare providers.</p>
          </div>
          <div className="right">
            <h2>Our vision Statement</h2>
            <p>We are committed to providing the highest quality medical equipment and services to our clients, ensuring the best possible outcomes for patients and healthcare providers.</p>
          </div>
        </div>
      </section>

      <section id="home_review">
        <div className="home_review_wrapper container">
          <div className="top">
            <h3>Customer Reviews</h3>
            <p>Preventive and corrective maintenance to reduce equipment downtime and ensure patient safety.</p>
          </div>
          <div className="bottom">
            <ReviewCard />
            <ReviewCard />
            <ReviewCard />
            <ReviewCard />
            <ReviewCard />
            <ReviewCard />
          </div>
        </div>
      </section>

      <section id="home_faq">
        <div className="home_faq_wrapper container">
          <FaqAccordion />
        </div>
      </section>

      {/* ============ SECTION: PARTNERS ============ */}
      <section id="home_partners">
        <div className="home_partners_wrapper container">
          <div className="top text_center">
            <span>
              <h2>Our Partners</h2>
              <div className="underline"></div>
            </span>
            <p>We collaborate with leading companies to provide the best medical equipment and services.</p>
          </div>
          <div className="bottom">
            <img src="/fda_logo.png" alt="Partner 1" />
            <img src="/gsa_logo.png" alt="Partner 2" />
            <img src="/gma_logo.jpg" alt="Partner 3" />
            <img src="/gea_logo.svg" alt="Partner 4" />
          </div>
        </div>

      </section>
      <ScrollToTop />
    </>
  )
}

export default Home