import React, { useState, useEffect } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import partner1 from "../../assets/images/partners/1.jpg";
import partner2 from "../../assets/images/partners/2.jpg";
import partner3 from "../../assets/images/partners/3.jpg";
import partner4 from "../../assets/images/partners/4.jpg";
import partner5 from "../../assets/images/partners/5.jpg";
import partner6 from "../../assets/images/partners/6.jpg";
import partner7 from "../../assets/images/partners/7.jpg";
import partner8 from "../../assets/images/partners/8.jpg";
import partner9 from "../../assets/images/partners/9.jpg";
import partner10 from "../../assets/images/partners/10.jpg";
import "./style.css";

const images = [
  partner1,
  partner2,
  partner3,
  partner4,
  partner5,
  partner6,
  partner7,
  partner8,
  partner9,
  partner10,
];

const PartnerCarousel = () => {
  const [slidesToShow, setSlidesToShow] = useState(5);

  const updateSlidesToShow = () => {
    const width = window.innerWidth;
    if (width < 600) {
      setSlidesToShow(2);
    } else if (width < 900) {
      setSlidesToShow(3);
    } else if (width < 1200) {
      setSlidesToShow(4);
    } else {
      setSlidesToShow(5);
    }
  };

  useEffect(() => {
    updateSlidesToShow();
    window.addEventListener("resize", updateSlidesToShow);
    return () => window.removeEventListener("resize", updateSlidesToShow);
  }, []);

  const totalSlides = images.length;
  // const initialSelectedItem =
  //   totalSlides >= slidesToShow ? Math.floor(slidesToShow / 2) : 0;

  const initialSelectedItem = 0;

  return (
    <Carousel
      autoPlay={true}
      interval={1500}
      infiniteLoop={true}
      showArrows={false}
      showIndicators={false}
      showThumbs={false}
      emulateTouch={true}
      centerMode={true}
      centerSlidePercentage={100 / slidesToShow}
      swipeable={true}
      stopOnHover={true}
      selectedItem={initialSelectedItem}
      showStatus={false}
      className="my-2 mb-5"
    >
      {images.map((image, index) => (
        <div key={index}>
          <img src={image} alt={`Partner ${index + 1}`} />
        </div>
      ))}
    </Carousel>
  );
};

export default PartnerCarousel;
