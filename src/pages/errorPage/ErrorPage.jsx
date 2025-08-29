import React from 'react';
import './ErrorPage.css';

const ErrorPage = () => {
  return (
    <div>
      <section id="error">
      <div className="error_wrapper container">
        <div className="left">
          <img src="/public/404.jpg" alt="error 404" />
        </div>
        <div className="right">
          <p>Oops Sorry Nothing <span>Here...!</span></p>
          <p>The URL you have enter do not exist. Please visit the home page and try again. If you have any issues, you can contact out team with the respective links below.Thank you!</p>
          <div className="links">
            <a href="/" className='btn'>Homepage</a>
            <a href="/contact-us" className='btn'>Contact Us</a>
          </div>
        </div>
      </div>

      </section>
    </div>
  )
}

export default ErrorPage