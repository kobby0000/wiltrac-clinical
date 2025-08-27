import React from 'react'
import './specialization.css';

const Specialization = ({image,title,detail,icon}) => {
  return (
    <div>
        <div className="card_specialization">
            <p className='icon'>{icon}</p>
            <p className="heading">{title}</p>
            <p className="detail">{detail}</p>
        </div>
    </div>
  )
}

export default Specialization