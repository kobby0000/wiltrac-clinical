import React from 'react';
import './cardLeadership.css';

const CardLeadership = ({name,title,image}) => {
  return (
    <div className='card_leadership'>
        <img src={image} alt="" />
        <div className="detail">
            <p className="name">{name}</p>
            <p className="title socials">{title}</p>
        </div>
    </div>
  )
}

export default CardLeadership