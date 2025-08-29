import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";  // 👈 import animation tools
import './gallery.css';
import CardGallery from '../../components/cardGallery/CardGallery';
import { galleryData, galleryTruckData, galleryWiltracData } from '../../assets/assets';
import ScrollToTop from '../../components/scollToTop/ScrollToTop';



const CARDS_IN_VIEW = 3;

const Gallery = () => {
  const [startIdx, setStartIdx] = useState(0);
  const [direction, setDirection] = useState(0); // 👈 keep track of direction
  const carouselRef = useRef(null);

  const handlePrev = () => {
    setDirection(-1);
    setStartIdx(prev => Math.max(prev - CARDS_IN_VIEW, 0));
  };

  const handleNext = () => {
    setDirection(1);
    setStartIdx(prev => Math.min(prev + CARDS_IN_VIEW, galleryWiltracData.length - CARDS_IN_VIEW));
  };

  const visibleCards = galleryWiltracData.slice(startIdx, startIdx + CARDS_IN_VIEW);

  // 👇 convert vertical scroll into horizontal scroll
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const handleWheel = (e) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        carousel.scrollLeft += e.deltaY;
      }
    };

    carousel.addEventListener("wheel", handleWheel, { passive: false });
    return () => carousel.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <>
      <section id="Gallery_showcase">
        <div className="gallery_showcase_wrapper container">
          <h1>Welcome to Our Gallery</h1>
          <p>A showcase of the trucks and medical solutions we provide. Each image tells the story of quality, reliability, and dedication to serving our customers’ needs.</p>
        </div>
      </section>
      <section id="gallery_main">
        <div className="gallery_main_wrapper">
          <div className="truck_sales">
            <div className="heading">
              <h3>Truck Sales Gallery</h3>
              <p>Explore our wide range of durable trucks designed for performance and efficiency. From heavy-duty vehicles to commercial fleets, our gallery reflects the trust businesses place in us</p>
            </div>

            <div className="gallery_view_grid" >
              {galleryData.map((truck) => (
                <CardGallery
                  key={truck.id}
                  image={truck.image}
                  facebook_Link={truck.facebook_Link}
                  tiktok_Link={truck.tiktok_Link}
                  instagram_link={truck.instagram_link}
                  image_cart={truck.image_cart}
                />
              ))}
            </div>

          </div>
          <div className="med_epuipment">
            <div className="heading">
              <h3>Medical Equipment Gallery</h3>
              <p>Discover our collection of medical equipment designed to empower healthcare facilities. Every piece highlights our commitment to safety, innovation, and improving patient care.</p>
            </div>

            <div className="gallery_view_grid" >
              {galleryData.map((truck) => (
                <CardGallery
                  key={truck.id}
                  image={truck.image}
                  facebook_Link={truck.facebook_Link}
                  tiktok_Link={truck.tiktok_Link}
                  instagram_link={truck.instagram_link}
                  image_cart={truck.image_cart}
                />
              ))}
            </div>
          </div>

          <div className="customer_gallery">
            <div className="heading">
              <h3>Customer Experience / Impact</h3>
              <p>Our gallery goes beyond products — it’s about people and solutions. Here, you’ll see how we’ve helped businesses grow and healthcare providers deliver better care through our trusted services.</p>
            </div>

            <div className="gallery_view carousel" ref={carouselRef}>
              <div className="carousel_controls">
                <button className='btn_left' onClick={handlePrev} disabled={startIdx === 0}>Prev</button>
                <button className='btn_right' onClick={handleNext} disabled={startIdx + CARDS_IN_VIEW >= galleryTruckData.length}>Next</button>
              </div>
              <AnimatePresence initial={false} custom={direction}>
                {visibleCards.map((card, idx) => (
                  <motion.div
                    key={startIdx + idx}
                    custom={direction}
                    initial={{ x: direction === 1 ? 100 : -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: direction === 1 ? -100 : 100, opacity: 0.2 }}
                    transition={{ duration: 0.5 }}
                    style={{ flex: "0 0 auto" }} // keep layout intact
                  >
                    <CardGallery
                      key={card.id}
                      image={card.image}
                      facebook_Link={card.facebook_Link}
                      tiktok_Link={card.tiktok_Link}
                      instagram_link={card.instagram_link}
                      image_cart={card.image_cart}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>
      <ScrollToTop />
    </>
  );
};

export default Gallery;
