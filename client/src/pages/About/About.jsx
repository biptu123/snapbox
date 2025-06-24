// About.js

import React from "react";
import Layout from "../../components/Layout/Layout";
import Team from "./Team";
import "./style.css"; // Import your custom CSS file

const About = () => {
  return (
    <Layout>
      <section className="py-3 py-md-5 py-xl-8">
        <div className="container">
          <div className="row gy-3 gy-md-4 gy-lg-0 align-items-lg-center">
            <div className="col-12 col-lg-6 col-xl-5">
              <img
                className="img-fluid rounded about-image"
                loading="lazy"
                src="https://images.unsplash.com/photo-1577563908411-5077b6dc7624?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="About Snapbox"
              />
            </div>
            <div className="col-12 col-lg-6 col-xl-7">
              <div className="row justify-content-xl-center">
                <div className="col-12 col-xl-11">
                  <h2 className="h1 mb-3">Who Are You?</h2>
                  <p className="lead fs-4 text-secondary mb-3">
                    Company Name: Unique Snapbox <br />
                    Founder Name: Arindam Dey
                    <br />
                    Address: Dak Bunglow Road, Karimganj, Assam
                    <br />
                  </p>
                  <div>
                    <h4 className="mb-3">Timeline of Business Journey:</h4>
                    <ul className="list-unstyled ">
                      <li>
                        <strong>September 2021:</strong> Initially focused on
                        designing online magazines.
                      </li>
                      <li>
                        <strong>October 2022:</strong> Acquired franchises of
                        Amazon and Flipkart, leading to a significant increase
                        in clients (250+). Also started the process of GST
                        registration and handling related tasks like GST
                        maintenance and return filing.
                      </li>
                      <li>
                        <strong>January 2023:</strong> Hired developers and
                        began offering website and Android app development
                        services to attract new clients. Additionally, started
                        working on an inventory management software named
                        BALANCEXE, which is planned for a pan India launch in
                        2023.
                      </li>
                      <li>
                        <strong>March 2023 to Present:</strong> Expanded
                        services to include Business Growth Services, Business
                        Management, Graphics, and Poster Design. Received
                        positive responses from clients all over India. Also
                        ventured into data entry services, collaborating with
                        companies like INDIAN OIL, 5PAISA, RCMS, EXCEL DATA
                        ENTRY, STOCK MANAGEMENT, etc. Currently, the company
                        employs more than 20 members.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Add the conclusion text here */}
          <p className="text-center mt-5">
            Unique Snapbox, under the leadership of Arindam Dey, has evolved and
            diversified its offerings since its inception in September 2021. The
            journey has seen growth and success, with the company expanding its
            services to cater to various business needs and establishing
            collaborations with prominent clients in different industries.
          </p>
        </div>
      </section>

      <div className="container container-1">
        <h2>Conclusion</h2>
        <hr />
        <p className="text-justify mt-5 conclusion-text">
          It's truly inspiring to hear about the tremendous growth and impact
          Unique Snapbox has achieved under your leadership. From its humble
          beginnings as a niche venture to becoming a multifaceted enterprise
          empowering businesses across various sectors, the journey is
          remarkable. Your vision and commitment to excellence shine through in
          each milestone the company has reached. The acquisition of franchises,
          expansion into new service offerings, and the development of
          innovative projects like BALANCEXE demonstrate a forward-thinking
          approach that resonates with clients and partners alike. Moreover, the
          success of your inventory management software, reaching over 250
          clients and facilitating numerous loan applications, is a testament to
          the value your company brings to the market. It's heartening to hear
          about the growing family of clients and the positive impact Unique
          Snapbox has had on their businesses and lives. Your dedication to
          customer satisfaction and innovation is evident, and it's clear that
          Unique Snapbox is poised for even greater achievements in the future.
          With your continued leadership and the support of your talented team,
          I have no doubt that the company will continue to thrive and make a
          meaningful impact on India's business landscape and beyond.
        </p>
      </div>

      <Team />
    </Layout>
  );
};

export default About;
