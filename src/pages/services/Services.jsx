import React from 'react';
import './Services.css';
import Specialization from '../../components/specialization/Specialization';
import { GiMineTruck } from "react-icons/gi";
import { FaMoneyCheckDollar } from "react-icons/fa6";
import { GrUserSettings } from "react-icons/gr";
import { BsTools } from "react-icons/bs";
import { GiGearStick } from "react-icons/gi";
import { RiStethoscopeLine } from "react-icons/ri";
import { BsPlugin } from "react-icons/bs";
import { MdAdminPanelSettings } from "react-icons/md";
import { MdSupportAgent } from "react-icons/md";
import { TbHospitalCircleFilled } from "react-icons/tb";
import { FaClipboardCheck } from "react-icons/fa";
import ScrollToTop from '../../components/scollToTop/ScrollToTop';



const Services = () => {
  return (
    <div>
      {/* ============ SECTION: SERVICE_SHOWCase ============ */}
      <section id="service_showcase">
        <div className="service_showcase_wrapper container">
          <h1>Our Services</h1>
        </div>
      </section>

      <section id="services_specialization">

        <div className="service_specialization_wrapper container">
          <div className="heading">
            <h2>What We Specialize In:</h2>
            <p>We provide trusted truck sales and reliable medical equipment solutions, tailored to meet the needs of businesses, healthcare providers, and individuals with quality, efficiency, and care.”</p>
          </div>
          <div className="spacialization_cards">
            <Specialization
              icon={<GiMineTruck />}
              title='New & Used Truck Sales'
              detail='We provide a wide selection of brand-new and quality pre-owned trucks to suit every budget and purpose. Whether for commercial fleets or personal use, our trucks are tested for durability, performance, and efficiency.'
            />
            <Specialization
              icon={<GrUserSettings />}
              title='Fleet Solutions'
              detail='Our fleet solutions are designed for companies that need multiple trucks for logistics, construction, or transport. We offer cost-effective packages, bulk purchasing, and tailored after-sales support.'
            />
            <Specialization
              icon={<FaMoneyCheckDollar />}
              title='Truck Financing & Leasing'
              detail='We make owning or leasing a truck stress-free with our flexible financing plans. Whether you’re a small business or a large corporation, we provide payment options that fit your budget.'
            />
            <Specialization
              icon={<GiGearStick />}
              title='Spare Parts & Accessories'
              detail='We supply genuine spare parts and accessories to keep your trucks in top condition. From engines to body parts, our products guarantee reliability and long-term performance.'
            />
            <Specialization
              icon={<BsTools />}
              title='Truck Maintenance & Repairs'
              detail='Our expert team provides routine maintenance and professional repair services for all truck models. We ensure minimal downtime and maximum efficiency for your vehicles.'
            />
            <Specialization
              icon={<RiStethoscopeLine />}
              title='Hospital & Clinic Equipment Supply'
              detail='We deliver a wide range of medical equipment — from diagnostic tools and surgical instruments to hospital furniture and patient care solutions. All our products meet international quality standards.'
            />
            <Specialization
              icon={<BsPlugin />}
              title='Medical Device Installation & Setup'
              detail='Our technicians handle professional installation and setup of medical devices for hospitals and clinics. We ensure every piece of equipment is ready for safe and effective use.'
            />
            <Specialization
              icon={<MdAdminPanelSettings />}
              title='Maintenance & Repair Services'
              detail='We provide regular maintenance and quick repair services to extend the lifespan of your medical equipment. Our reliable support keeps your healthcare facility running without interruption.'
            />
            <Specialization
              icon={<MdSupportAgent />}
              title='Training & Support'
              detail='We offer hands-on training and continuous support for healthcare professionals. Our goal is to ensure your staff uses equipment safely and efficiently for better patient outcomes.
'
            />
            <Specialization
              icon={<TbHospitalCircleFilled />}
              title='Healthcare Facility Solutions'
              detail='From new hospitals to expanding clinics, we provide complete equipment packages tailored to your facility’s needs. Our turnkey solutions help you build a fully functional and modern healthcare environment.'
            />
            <Specialization
              icon={<FaClipboardCheck />}
              title=' Consultation & Customized Solutions'
              detail='We provide expert consultation to help businesses and healthcare providers make the right investment choices. Every solution is customized to meet your operational needs, budget, and long-term goals.' />
          </div>
        </div>
      </section>
      <section id="services_more">
        <div className="services_more_wrapper ">
          <div className="top container">
            <h3>We are here for you</h3>
            <p>We provide reliable, sustainable and quality services to all our clients.</p>
          </div>

          <div className="bottom">
            <div className="bottom_truck container">
              <div className="image"><img src="/public/truckworker1.jpg" alt="" /></div>
              <div className="text">
                <p>PRIORITIZE CUSTOMER EXPERIENCE</p>
                <p>At Clinsol Engineering Service, your satisfaction is our top priority. We are committed to delivering a seamless and supportive customer experience from the very first interaction. Whether you’re interested in our truck sales or medical equipment solutions, our dedicated team is ready to answer your questions, provide guidance, and ensure you get exactly what you need. Reach out to us today — we’re here to serve you with professionalism, care, and efficiency.</p>
              </div>
            </div>
            <div className="middle text_center">
              <p>" At Wiltrac, we don’t just deliver products — we deliver trust. Every truck and every piece of medical equipment we provide is backed by our commitment to quality, reliability, and exceptional customer experience. "</p>
            </div>
            <div className="bottom_wiltrac container">
              <div className="text">
                <p>BUILDING SOLUTIONS - DRIVING GROWTH</p>
                <p>We go beyond simply providing products but deliver solutions that create real impact. From supplying durable trucks that power businesses to equipping healthcare facilities with reliable medical equipment, we are committed to helping our clients grow. Every solution we offer is built on quality, innovation, and a dedication to your long-term success.</p>
              </div>
              <div className="image">
                <img src="/public/solution.jpg" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* International Services *possible section to be included later*
      International Agents and Affiliate Investigation Companies */}

      <section id="reach">
        <div className="reach_wrapper">
          <p>“Have questions or need assistance? Our team is here to help. Reach out to us today and let’s find the right solution for your business or healthcare needs.”</p>
          <a href="/contact" className="btn">Get In-Touch</a>
        </div>
      </section>

      <ScrollToTop />
    </div>
  )
}

export default Services