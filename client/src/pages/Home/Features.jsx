import React from "react";
import { useInView } from "react-intersection-observer";
import serviceImg1 from "../../assets/images/home-faeture-img/service_img1.png";
import serviceImg2 from "../../assets/images/home-faeture-img/service_img2.png";
import serviceImg3 from "../../assets/images/home-faeture-img/service_img3.png";
import serviceImg4 from "../../assets/images/home-faeture-img/service_img4.png";
import styled, { keyframes } from "styled-components";

// Keyframes for fade-in animation
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Styled component for the section
const Section = styled.section`
  .feature-col {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 1s ease-in-out, transform 1s ease-in-out;
  }

  .feature-col.in-view {
    animation: ${fadeIn} 1s ease-in-out;
    animation-fill-mode: both;
    animation-iteration-count: 1; /* Ensure animation runs once */
  }
`;

const Features = () => {
  const [ref1, inView1] = useInView({ triggerOnce: false, threshold: 0.1 });
  const [ref2, inView2] = useInView({ triggerOnce: false, threshold: 0.1 });
  const [ref3, inView3] = useInView({ triggerOnce: false, threshold: 0.1 });
  const [ref4, inView4] = useInView({ triggerOnce: false, threshold: 0.1 });

  // Apply animation delay based on the order of appearance
  const getAnimationDelay = (index) => `${index * 0.2}s`;

  return (
    <Section className="faeture-col-par">
      <div className="container">
        <div
          className={`feature-col ${inView1 ? "in-view" : ""}`}
          ref={ref1}
          style={{ animationDelay: getAnimationDelay(1) }}
        >
          <h3>Discover, Digital Marketing</h3>
          <img src={serviceImg1} className="img-responsive" alt="service" />
          <h4>Discover, Explore &amp; Understanding the Product</h4>
        </div>
        <div
          className={`feature-col ${inView2 ? "in-view" : ""}`}
          ref={ref2}
          style={{ animationDelay: getAnimationDelay(2) }}
        >
          <h3>Discover, Data Entry Work</h3>
          <img src={serviceImg2} className="img-responsive" alt="service" />
          <h4>Discover, Explore &amp; Work with Us</h4>
        </div>
        <div
          className={`feature-col ${inView3 ? "in-view" : ""}`}
          ref={ref3}
          style={{ animationDelay: getAnimationDelay(3) }}
        >
          <h3>Discover, Free Consulting Services</h3>
          <img src={serviceImg3} className="img-responsive" alt="service" />
          <h4>Discover, Explore &amp; Unlock Growth of Your Business</h4>
        </div>
        <div
          className={`feature-col ${inView4 ? "in-view" : ""}`}
          ref={ref4}
          style={{ animationDelay: getAnimationDelay(4) }}
        >
          <h3>Discover, SEO</h3>
          <img src={serviceImg4} className="img-responsive" alt="service" />
          <h4>Discover, Explore &amp; Boost Your Website Ranking</h4>
        </div>
        <div className="clear" />
      </div>
    </Section>
  );
};

export default Features;
