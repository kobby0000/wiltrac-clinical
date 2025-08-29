import React from 'react'
import './policy.css';
import { Link } from 'react-router-dom';
import { PiLessThan } from "react-icons/pi";
import ScrollToTop from '../../components/scollToTop/ScrollToTop';

const Policy = () => {
  return (
    <section id="policy">
      <div className="policy_wrapper container">
        <Link to='/' className='back_to_home'>
          <span><PiLessThan /><PiLessThan /></span>
          Back to homepage</Link>
        <h2>Privacy Policy</h2>
        <p>At Clinsol Engineering Services, your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your information.</p>
        <div className='main_text'>

          By using our website, purchasing products, or engaging with our services, you agree to these Terms and Conditions. If you do not agree, please do not use our website.
          <br /> <br />

          <span>1. Information We Collect</span>

          We may collect the following types of information:

          Personal details (name, email, phone number) when you contact us or make a purchase.

          Payment and billing details when processing transactions.

          Non-personal data such as browser type, IP address, and usage statistics.

          We may collect the following types of information:

          Personal details (name, email, phone number) when you contact us or make a purchase.

          Payment and billing details when processing transactions.

          Non-personal data such as browser type, IP address, and usage statistics.
          <br /> <br />
          <span>2. How We Use Your Information</span>

          We use collected information to:

          Process and fulfill orders.

          Communicate with you regarding inquiries, purchases, or support.

          Improve our website, products, and customer experience.

          Send you updates, promotions, and newsletters (if you consent).

          <br /> <br />
          <span>4. Data Protecttion</span>


          We implement security measures to protect your personal information.

          Sensitive data, such as payment details, is encrypted during transmission.

          We do not sell or rent your personal information to third parties.

          <br /> <br />
          <span> 4. Sharing of Information</span>
          We may share your data only with:

          Trusted service providers (such as payment processors or shipping partners).

          Legal authorities if required by law.

          <br /> <br />
          <span> 5. Cookies</span>
          Our website may use cookies to improve user experience and analyze traffic. You can disable cookies in your browser settings, but some features may not function properly.

          <br /> <br />
          <span>6. Your Rights</span>



          You have the right to:

          Request access to your personal information.

          Request correction or deletion of your data.

          Opt out of marketing communications at any time.

          <br /> <br />
          <span>7. Third-Party Links</span>
          Our website may contain links to external websites. We are not responsible for the privacy practices of third-party sites.
          <br /> <br />
          <span>8. Updates to Privacy Policy</span>
          We may update this Privacy Policy from time to time. Any changes will be posted on this page with a revised “Last Updated” date.

          <br /> <br />
          <span>9. Contact Us</span>
          If you have questions about our Terms or Privacy Policy, please contact us at: <br /> <br />
          📧 clinsolenegineering@gmail.com <br />
          📞 +233 59 814 2757 / +233 24 981 7730

        </div>
        <br /> <br />


      </div>


      {/* Last Updated: [Insert Date] */}
      <ScrollToTop />

    </section>
  )
}

export default Policy