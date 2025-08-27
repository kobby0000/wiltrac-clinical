import React, { useState, useEffect } from 'react';
import './Header.css';
import { FiMenu } from "react-icons/fi";
import { CgClose } from "react-icons/cg";
import { Link, NavLink } from 'react-router-dom';




const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50); // adjust 50 to your liking
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleToggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    }

    const handleLinkClick = () => {
        setIsMenuOpen(false);
    };


    return (
        <>
            <nav id='header'>
                <div className={
                    `${isMenuOpen ? "header_wrapper header_wrapper_active" : "header_wrapper container"}${scrolled ? " header_scrolled" : ""}`
                }>
                    {/* <div className="container"> */}
                    <Link to='/' onClick={handleLinkClick} className="header_logo"><img src="/logo.png" alt="wiltrac logo" /></Link>
                    <div className={!isMenuOpen ? "main_links" : "main_links main_links_active"}>
                        <ul className="menu_links">
                            <li onClick={handleLinkClick}>
                                <NavLink to="/" className={({ isActive }) => "nav_link" + (isActive ? "active_nav" : "")}>Home</NavLink></li>

                            <li onClick={handleLinkClick}>
                                <NavLink to="/about-us" className={({ isActive }) => "nav_link" + (isActive ? " active_nav" : "")}>About us</NavLink></li>
                            <li onClick={handleLinkClick}>
                                <NavLink to="/services" className={({ isActive }) => "nav_link" + (isActive ? " active_nav" : "")}>Services</NavLink>
                            </li>

                            <li onClick={handleLinkClick}>

                                <NavLink to="/gallery" className={({ isActive }) => "nav_link" + (isActive ? " active_nav" : "")}>Gallery</NavLink>
                            </li>

                            <li onClick={handleLinkClick}>
                                <NavLink to="/our-team" className={({ isActive }) => "nav_link" + (isActive ? " active_nav" : "")}>Our Team</NavLink>
                            </li>
                        </ul>

                        <div className="contact">
                            <Link to="/contact-us" onClick={handleLinkClick}>Contact Us</Link>
                        </div>
                        <div>

                        </div>
                    </div>
                    <div className={isMenuOpen ? "humburger_menu active" : "humburger_menu "} onClick={handleToggleMenu}>
                        {isMenuOpen ?
                            <CgClose className="menu_icon" />
                            :
                            <FiMenu className="menu_icon" />
                        }
                    </div>

                    {/* </div> */}
                </div>
            </nav>
        </>
    )
}

export default Header