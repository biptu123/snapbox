import React, { useEffect, useRef, useState } from "react";
import { CSSTransition } from "react-transition-group";
import { useInView } from "react-intersection-observer";
import "./home.css";

const AboutSnapbox = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { ref, inView } = useInView({
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView) {
      setTimeout(() => {
        setIsVisible(true);
      }, 500);
    } else {
      setIsVisible(false);
    }
  }, [inView]);
  return (
    <div className="container py-5">
      <h2 className="text-start mb-4 text-danger">About Unique Snapbox</h2>
      <p className="lead text-muted">
        Unique Snapbox is a dynamic and innovative company founded by Arindam
        Dey in September 2021, with its headquarters located on Dak Bunglow
        Road, Karimganj, Assam. What began as a niche venture focused on
        designing online magazines has rapidly transformed into a multifaceted
        enterprise that offers a wide range of services to meet the diverse
        needs of businesses.
      </p>

      <div class=" py-5">
        <div class="row justify-content-center">
          <div class="col-md-10">
            <div class="card p-4">
              <p class="lead text-muted">
                In October 2022, Unique Snapbox achieved a significant milestone
                by acquiring franchises of two prominent e-commerce giants,
                Amazon and Flipkart. This strategic move resulted in an
                exponential increase in their client base, reaching a remarkable
                250+ clients. Alongside this expansion, the company proactively
                initiated the process of GST registration, becoming compliant
                and taking on responsibilities such as GST maintenance and
                return filing.
              </p>
              <p class="lead text-muted">
                The vision of growth didn't stop there. In January 2023, Unique
                Snapbox expanded its expertise by bringing talented developers
                on board, enabling them to provide top-notch website and Android
                app development services. This endeavor proved to be successful
                in attracting new clients and strengthening the company's
                position in the market. Furthermore, Arindam Dey and his team
                worked diligently on their ambitious project, BALANCEXE, an
                inventory management software set to make waves with a pan India
                launch in the same year.
              </p>
              <p class="lead text-muted">
                As the months passed, Unique Snapbox continued to evolve and
                diversify its service offerings. By March 2023, the company had
                become a one-stop solution for businesses, providing not only
                technology-related services but also Business Growth Services,
                Business Management, and Graphics and Poster Design. The
                dedication and commitment to excellence garnered an overwhelming
                positive response from clients all over India.
              </p>
              <p class="lead text-muted">
                Recognizing the growing demand for data-related solutions,
                Unique Snapbox ventured into data entry services, forging
                valuable partnerships with renowned companies like INDIAN OIL,
                5PAISA, RCMS, EXCEL DATA ENTRY, STOCK MANAGEMENT, and more. With
                each stride, the company proved its competence and
                professionalism, earning the trust of its clients and
                establishing itself as a prominent player in the industry.
              </p>
              <p class="lead text-muted">
                At present, Unique Snapbox boasts a highly talented team of over
                20 members, each contributing their unique expertise to fuel the
                company's continued success. Under the visionary leadership of
                Arindam Dey, the company's commitment to excellence, innovative
                spirit, and customer-centric approach continue to drive its
                journey towards greater heights.
              </p>
              <p class="lead text-muted">
                Unique Snapbox envisions a future where it remains at the
                forefront of technology-driven solutions, making a meaningful
                impact on businesses and communities alike. With a passion for
                innovation and a dedication to customer satisfaction, the
                company is set to make a lasting mark on the business landscape
                of India and beyond.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Add more content here */}
      <div className="bg-light p-4 rounded">
        <h4 className="mt-4 mb-3">Short Description</h4>
        <p className="mb-2">
          Unique Snapbox - Empowering Growth. Founded in September 2021, Unique
          Snapbox is a dynamic and innovative company with headquarters in
          Karimganj, Assam.
        </p>
        <ul className="list-unstyled mb-3">
          <li>October 2022: Acquired franchises of Amazon and Flipkart</li>
          <li>
            January 2023: Introduced top-notch website and Android app
            development
          </li>
          <li>March 2023: Expanded service offerings</li>
          <li>
            Ongoing: Trusted by renowned companies like INDIAN OIL, 5PAISA, RCMS
          </li>
        </ul>
        <div class="container py-5">
          <div class="row justify-content-center">
            <div class="col-md-12">
              <div class="card p-4">
                <h3 class="mb-4">Vision</h3>
                <p class="lead">
                  Empowering businesses with technology-driven solutions, Unique
                  Snapbox envisions making a meaningful impact on India's
                  business landscape while prioritizing innovation and customer
                  satisfaction.
                </p>
              </div>
            </div>

            <div ref={ref}>
              <CSSTransition
                in={isVisible}
                timeout={500}
                classNames="fade"
                unmountOnExit
              >
                <p class="text-muted mt-4 mb-0">
                  <span class="badge bg-primary">#UniqueSnapbox</span>
                  <span class="badge bg-secondary">#EmpoweringGrowth</span>
                  <span class="badge bg-info">#InnovativeSolutions</span>
                  <span class="badge bg-dark">#CustomerFocused</span>
                </p>
              </CSSTransition>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSnapbox;
