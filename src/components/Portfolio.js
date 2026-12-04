import { Fragment, useState } from "react";
import DetailsPopup from "./popup/DetailsPopup";

const Portfolio = () => {
  const [popup, setPopup] = useState(false);
  const [popupData, setPopupData] = useState(null);

  return (
    <Fragment>
      <DetailsPopup
        open={!!popupData}
        close={() => setPopupData(null)}
        data={popupData}
      />
      <div className="devman_tm_section" id="portfolio">
        <div className="devman_tm_portfolio">
          <div className="container">
            <div className="devman_tm_main_title" data-text-align="center">
              <span>Portfolio</span>
              <h3>Where Passion Meets Precision</h3>
              <p>
              This portfolio is a collection of my best work—each project crafted with attention to detail, creativity, and a focus on delivering results that speak for themselves.
              </p>
            </div>
            <div className="portfolio_list">
              <ul>
                <li className="wow fadeInUp" data-wow-duration="1s">
                  <div className="list_inner">
                    <div
                      className="background_image"
                      data-img-url="img/portfolio/core.png"
                    />
                    <div className="content">
                      <div className="details">
                        <span className="category">
                          <a href="#">Details</a>
                        </span>
                        <h3 className="title">
                          <a href="#">
                            REST API for
                            <br /> Mobile Banking Application
                          </a>
                        </h3>
                        <span className="view_project">
                          <a href="#">
                            View Project <i className="icon-right-big" />
                          </a>
                        </span>
                      </div>
                    </div>
                    <div className="overlay" />
                    <a
                      className="devman_tm_full_link portfolio_popup c-pointer"
                      onClick={() =>
                        setPopupData({
                          title: "Core Banking REST API (Golang Microservices)",
                          image: "img/portfolio/cbs_api.png",
                          description: "Designed and developed Core Banking REST APIs using Golang with a microservices architecture to support high-performance, real-time financial transactions. Implemented OAuth2-based authentication and applied SNAP BI standards to ensure secure and interoperable financial services. Integrated the system with multiple external partners, including payment and ATM services via PT Rintis, mobile applications via PT Daksa, biller & PPOB services, and interbank integrations such as Bank Danamon for BI-FAST and online transfers. Ensured high availability, data consistency, and robust security across all transaction flows.",
                          client: "PT BPR Kabupaten Cirebon (Perseroda)",
                          date: "2025",
                          additionalImages: [
                            "img/service/1.jpg",
                            "img/service/2.jpg",
                            "img/service/3.jpg",
                          ],
                        })
                      }
                    />
                  </div>
                </li>
                <li className="wow fadeInUp" data-wow-duration="1s">
                  <div className="list_inner">
                    <div
                      className="background_image"
                      data-img-url="img/portfolio/branchless.png"
                    />
                    <div className="content">
                      <div className="details">
                        <span className="category">
                          <a href="#">Details</a>
                        </span>
                        <h3 className="title">
                          <a href="#">
                            Branchless Banking Application for
                            <br /> Ecosystem Banking
                          </a>
                        </h3>
                        <span className="view_project">
                          <a href="#">
                            View Project <i className="icon-right-big" />
                          </a>
                        </span>
                      </div>
                    </div>
                    <div className="overlay" />
                    <a
                      className="devman_tm_full_link portfolio_popup c-pointer"
                      onClick={() =>
                        setPopupData({
                          title: "Branchless Banking / BKC Collection System (Golang, Flutter, Next.js)",
                          image: "img/portfolio/key_performance_indicator.png",
                          description: "Engineered a branchless banking system to support real-time credit collection and cash deposit transactions. Built backend services using Golang microservices to ensure scalability and performance. Developed mobile (Flutter) and web (Next.js) applications for operational use in the field. Implemented features such as credit application processing, field surveys, transaction recording, and monitoring. Performed credit data analysis using SQL and Python, while ensuring system reliability and consistency across distributed services.",
                          client: "PT BPR Kabupaten Cirebon (Perseroda)",
                          date: "2025",
                          additionalImages: [
                            "img/service/1.jpg",
                            "img/service/2.jpg",
                            "img/service/3.jpg",
                          ],
                        })
                      }
                    />
                  </div>
                </li>
                <li className="wow fadeInUp" data-wow-duration="1s">
                  <div className="list_inner">
                    <div
                      className="background_image"
                      data-img-url="img/portfolio/hris.png"
                    />
                    <div className="content">
                      <div className="details">
                        <span className="category">
                          <a href="#">Details</a>
                        </span>
                        <h3 className="title">
                          <a href="#">
                            Human Resource Information System for
                            <br /> Human Resource Management
                          </a>
                        </h3>
                        <span className="view_project">
                          <a href="#">
                            View Project <i className="icon-right-big" />
                          </a>
                        </span>
                      </div>
                    </div>
                    <div className="overlay" />
                    <a
                      className="devman_tm_full_link portfolio_popup c-pointer"
                      onClick={() =>
                        setPopupData({
                          title: "HRIS System (Golang, Flutter, Next.js)",
                          image: "img/portfolio/hr.png",
                          description: "Built a scalable Human Resource Information System (HRIS) using a microservices architecture. Developed backend services in Golang to manage employee data, attendance, and internal HR operations through RESTful APIs. Created cross-platform solutions including a mobile application with Flutter and a web dashboard with Next.js. Focused on secure API communication, strong data validation, and modular architecture to support system scalability and service isolation.",
                          client: "PT BPR Kabupaten Cirebon (Perseroda)",
                          date: "2025",
                          additionalImages: [
                            "img/service/1.jpg",
                            "img/service/2.jpg",
                            "img/service/3.jpg",
                          ],
                        })
                      }
                    />
                  </div>
                </li>
                <li className="wow fadeInUp" data-wow-duration="1s">
                  <div className="list_inner">
                    <div
                      className="background_image"
                      data-img-url="img/portfolio/kpi.png"
                    />
                    <div className="content">
                      <div className="details">
                        <span className="category">
                          <a href="#">Details</a>
                        </span>
                        <h3 className="title">
                          <a href="#">
                            Key Performance Indicator for
                            <br /> Performance Management
                          </a>
                        </h3>
                        <span className="view_project">
                          <a href="#">
                            View Project <i className="icon-right-big" />
                          </a>
                        </span>
                      </div>
                    </div>
                    <div className="overlay" />
                    <a
                      className="devman_tm_full_link portfolio_popup c-pointer"
                      onClick={() =>
                        setPopupData({
                          title: "KPI Management System (Laravel Full Stack)",
                          image: "img/portfolio/key_performance_indicator.png",
                          description: "Developed a full-stack web application using Laravel to manage employee performance evaluation. Designed a KPI framework based on job roles, competency metrics, and productivity tracking. Integrated the system with the Core Banking System (CBS) to monitor marketing performance and credit collection activities. Implemented reporting and analytics features to provide actionable insights for management, supported by a well-structured relational database.",
                          client: "PT BPR Kabupaten Cirebon (Perseroda)",
                          date: "2025",
                          additionalImages: [
                            "img/service/1.jpg",
                            "img/service/2.jpg",
                            "img/service/3.jpg",
                          ],
                        })
                      }
                    />
                  </div>
                </li>
                <div
                  className="shape_1 moving_effect"
                  data-direction="y"
                  data-reverse="yes"
                />
                <div
                  className="shape_2 moving_effect"
                  data-direction="y"
                  data-reverse="yes"
                />
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};
export default Portfolio;
