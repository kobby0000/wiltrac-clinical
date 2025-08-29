import React from 'react';
import './terms.css';
import { Link } from 'react-router-dom';
import { PiLessThan } from "react-icons/pi";
import ScrollToTop from '../../components/scollToTop/ScrollToTop';

const Terms = () => {
    return (
        <section id="terms">
        <div className='terms_wrapper container'>
            <Link to='/' className='back_to_home'>
            <span><PiLessThan/><PiLessThan/></span>
            Back to homepage</Link>

            <h2>Terms & Conditions</h2>


            {/* Last Updated: [Insert Date] */}
            <p>Welcome to Clisol Engineering Sercices. By accessing or using our website and services, you agree to comply with the following Terms and Conditions. Please read them carefully.</p>
            <div className='main_text'>

                By using our website, purchasing products, or engaging with our services, you agree to these Terms and Conditions. If you do not agree, please do not use our website.
                <br /> <br />

                <span>2. Services Provided</span>

                We specialize in:

                Truck sales, fleet solutions, and related services.

                Medical equipment supply, installation, and maintenance.

                <br /> <br />
                <span>3. Eligibility</span>

                You must be at least 18 years old to purchase from us. By placing an order, you confirm that you meet this requirement.

                <br /> <br />
                <span>4. Orders & Payments</span>

                All prices are displayed in [insert currency].

                Payments must be completed before delivery unless otherwise agreed.

                We reserve the right to refuse or cancel any order in cases of suspected fraud or unauthorized transactions.

                <br /> <br />
                <span>5. Delivery & Shipping</span>

                Delivery timelines may vary depending on product availability and location.

                We are not responsible for delays caused by external factors such as shipping companies, customs, or natural events.

                <br /> <br />
                <span>6. Returns & Refunds</span>
                Returns are accepted only for defective or damaged products reported within 5(five) days of delivery.

                Refunds are processed after inspection of returned items.

                Certain medical equipment may not be eligible for return due to hygiene and safety reasons.

                <br /> <br />
                <span>7. Limitation of Liability</span>

                We strive to provide accurate information and reliable services, but we are not liable for:

                Any indirect, incidental, or consequential damages arising from use of our website or products.

                Improper use of products or failure to follow safety guidelines.

                <br /> <br />
                <span>8. Intellectual Property</span>
                All website content, including text, images, logos, and graphics, is the property of Clinsol Engineering Services and may not be copied or reused without permission.
                <br /> <br />
                <span>9. Changes to Terms</span>


                We may update these Terms and Conditions at any time. Continued use of our website indicates acceptance of any changes.</div>

        </div>
        <ScrollToTop />
        </section>
    )
}

export default Terms