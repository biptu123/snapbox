import React from "react";
import { useInView } from "react-intersection-observer";
import homeImg from "../../assets/images/expand-home-img.png";
import styled, { keyframes } from "styled-components";

// Keyframes for fade-in and progress bar animations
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

const progress = keyframes`
  from {
    stroke-dashoffset: 100;
  }
  to {
    stroke-dashoffset: 0;
  }
`;

// Styled components for section and progress bars
const Section = styled.section`
  .expand-img-info,
  .progress-info {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 1s ease-in-out, transform 1s ease-in-out;
  }

  .expand-img-info.in-view,
  .progress-info.in-view {
    animation: ${fadeIn} 1s ease-in-out forwards;
  }

  .progress-bar-col {
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
  }

  .progressbar {
    position: relative;
    width: 100px;
    height: 100px;
    margin: 0 auto;
  }

  .second.circle {
    stroke-dasharray: 100;
    stroke-dashoffset: 100;
    transition: stroke-dashoffset 2s ease-in-out;
  }

  .second.circle.in-view {
    animation: ${progress} 2s ease-in-out forwards;
  }
`;

const Experience = () => {
  // Define refs and inView states for each element
  const [imgRef, imgInView] = useInView({ triggerOnce: false, threshold: 0.1 });
  const [infoRef1, infoInView1] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });
  const [infoRef2, infoInView2] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });
  const [infoRef3, infoInView3] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  return (
    <Section id="expand">
      <div className="text-center">
        <h5 className="common-h5">EXPERIENCE</h5>
        <h2 className="common-h2">Pay for Best Services</h2>
      </div>
      {/*text-center*/}
      <div className="expand-img-col">
        <div className="expand-img">
          <img src={homeImg} alt="expand" className="img-responsive" />
          <div
            className={`expand-img-info ${imgInView ? "in-view" : ""}`}
            ref={imgRef}
          >
            <i className="fa fa-mobile-phone" />
            <a href="#">
              Get In Touch <i className="fa fa-long-arrow-right" />
            </a>
          </div>
        </div>
      </div>
      {/*expand-img-col*/}
      <div className="expand-img-info-col">
        <div className="progress-bar-col">
          <div className="col-sm-4">
            <div className="progressbar">
              <div
                className={`second circle ${infoInView1 ? "in-view" : ""}`}
                ref={infoRef1}
                data-percent={100}
              >
                <strong />
              </div>
            </div>
          </div>
          <div className="col-sm-4">
            <div className="progressbar">
              <div
                className={`second circle ${infoInView2 ? "in-view" : ""}`}
                ref={infoRef2}
                data-percent={100}
              >
                <strong />
              </div>
            </div>
          </div>
          <div className="col-sm-4">
            <div className="progressbar">
              <div
                className={`second circle ${infoInView3 ? "in-view" : ""}`}
                ref={infoRef3}
                data-percent={100}
              >
                <strong />
              </div>
            </div>
          </div>
        </div>
        {/*progress-bar-col*/}
        <div className="progress-info-col">
          <div
            className={`progress-info ${infoInView1 ? "in-view" : ""}`}
            ref={infoRef1}
          >
            <h3>Website Development</h3>
            <p>
              Create an impactful online presence with our Website Development
              services.
            </p>
          </div>
          {/*progress-info*/}
          <div
            className={`progress-info ${infoInView2 ? "in-view" : ""}`}
            ref={infoRef2}
          >
            <h3>SEO Management</h3>
            <p>Enhance your online visibility with our SEO Management.</p>
          </div>
          {/*progress-info*/}
          <div
            className={`progress-info ${infoInView3 ? "in-view" : ""}`}
            ref={infoRef3}
          >
            <h3>Social Media Advertisement</h3>
            <p>
              Amplify your reach through our Social Media Advertisement
              services.
            </p>
          </div>
          {/*progress-info*/}
        </div>
        {/*progress-info-col*/}
      </div>
      {/*expand-img-info-col*/}
      <div className="clear" />
      {/*clear*/}
    </Section>
  );
};

export default Experience;
