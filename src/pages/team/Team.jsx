import React from 'react'
import './team.css';
import CardLeadership from '../../components/cardleadership/CardLeadership';
import ScrollToTop from '../../components/scollToTop/ScrollToTop';

const Team = () => {
  return (
    <div>
      <section id="team_showcase">
        <div className="team_showcase_wrapper container">
          <div className="team_showcase_heading">
          <h1>Meet Our Team</h1>
          <div className="number">
            <p>Call Us:</p> 
            <p>+233 59 814 2757</p>
          </div>
          </div>
        </div>
      </section>
      <section id="team_member">
        <div className="team_member_wrapper container">
          <div className="leadership">
            <h3>Our Leadership</h3>
            <div className="leadershp_cards">
              <CardLeadership 
              image={'/public/ladyboss.jpg'}
              name='Michael Ghaza'
              title='Manager'
              />
              <CardLeadership 
              image={'/public/ladyboss.jpg'}
              name='Michael Ghaza'
              title='Manager'
              />
              <CardLeadership 
              image={'/public/ladyboss.jpg'}
              name='Michael Ghaza'
              title='Manager'
              />
            </div>
          </div>

           <div className="leadership">
            <h3>Our Team</h3>
            <div className="leadershp_cards">
              <CardLeadership 
              image={'/public/ladyboss.jpg'}
              name='Michael Ghaza'
              title='Manager'
              />
              <CardLeadership 
              image={'/public/ladyboss.jpg'}
              name='Michael Ghaza'
              title='Manager'
              />
              <CardLeadership 
              image={'/public/ladyboss.jpg'}
              name='Michael Ghaza'
              title='Manager'
              />
                <CardLeadership 
              image={'/public/ladyboss.jpg'}
              name='Michael Ghaza'
              title='Manager'
              />
              <CardLeadership 
              image={'/public/ladyboss.jpg'}
              name='Michael Ghaza'
              title='Manager'
              />
              <CardLeadership 
              image={'/public/ladyboss.jpg'}
              name='Michael Ghaza'
              title='Manager'
              />
            </div>
          </div>
        </div>
      </section>
      <ScrollToTop />
    </div>
  )
}

export default Team