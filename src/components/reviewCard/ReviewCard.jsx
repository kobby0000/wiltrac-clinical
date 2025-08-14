import React from 'react';
import './reviewCard.css';
import { MdOutlineStarOutline, MdStarRate } from "react-icons/md";

const ReviewCard = () => {
    return (
        <div>
            <div className="review_card_wrapper">
                <div className="person">
                    <img src="/ladyboss.jpg" alt="" />
                    <div className="name">
                        <p className=''>CEO,Michael Mich </p>
                        <span>Mec Hospital</span>
                    </div>
                    </div>
                    <div className="review">Preventive and corrective maintenance to reduce equipment downtime and ensure patient safety.</div>
                    <div className="rating">
                            <MdStarRate className="star"/>
                            <MdStarRate className="star"/>
                            <MdStarRate className="star"/>
                            <MdStarRate className="star"/>
                            <MdOutlineStarOutline className="star"/>
                </div>
            </div>
        </div>
    )
}

export default ReviewCard