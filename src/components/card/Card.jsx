import React from 'react';
import './card.css';

const Card = ({img, title, desc}) => {
  return (
    <div id='card'>
        <div className="card_image">
            <img src={img} alt={title} />
        </div>
        <div className="card_content">
         <p className='title'>{title}</p>
            <p className='description'>{desc} </p>
        </div>
    </div>
  )
}

export default Card