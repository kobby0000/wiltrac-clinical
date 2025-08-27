import React from 'react'
import './cardgallery.css';
import { FaFacebookF } from "react-icons/fa6";
import { RiTiktokFill } from "react-icons/ri";
import { SlSocialInstagram } from "react-icons/sl";

const CardGallery = ({image,facebook_Link,tiktok_Link,instagram_link, image_cart, view}) => {
    return (
        <div>
            <div className="gallery_card">
                <img src={image} alt="" />
                <div className="details">
                <div className="socials">
                    <a href={facebook_Link} target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
                    <a href={tiktok_Link} target="_blank" rel="noopener noreferrer"><RiTiktokFill /></a>
                    <a href={instagram_link} target="_blank" rel="noopener noreferrer"><SlSocialInstagram /></a>
                </div>
                <div className="text">
                    <p>{image_cart}</p>
                    <p>View</p>
                </div>

                </div>
            </div>
        </div>
    )
}

export default CardGallery