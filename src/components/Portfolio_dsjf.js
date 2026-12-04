import { Fragment, useEffect, useState } from "react";
import DetailsPopup from "./popup/DetailsPopup";
import { fetchProjects } from "../utils/api";

const Portfolio = () => {
  const [popup, setPopup] = useState(false);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProjects()
      .then(data => setProjects(data))
      .catch(console.error);
  }, []);

  return (
    <Fragment>
      <DetailsPopup open={popup} close={() => setPopup(false)} />
      <div className="devman_tm_section" id="portfolio">
        <div className="devman_tm_portfolio">
          <div className="container">
            <div className="devman_tm_main_title" data-text-align="center">
              <span>Portfolio</span>
              <h3>Where Passion Meets Precision</h3>
              <p>
                This portfolio is a collection of my best work—each project
                crafted with attention to detail, creativity, and a focus on
                delivering results that speak for themselves.
              </p>
            </div>
            <div className="portfolio_list">
              <ul>
                {projects.map((project) => (
                  <li
                    className="wow fadeInUp"
                    data-wow-duration="1s"
                    key={project.id}
                  >
                    <div className="list_inner">
                      <div
                        className="background_image"
                        data-img-url={project.image_url}
                        style={{
                          backgroundImage: `url(${project.image_url})`,
                        }}
                      />
                      <div className="content">
                        <div className="details">
                          <span className="category">
                            <a href="#">{project.category}</a>
                          </span>
                          <h3 className="title">
                            <a href="#">
                              {project.name}
                              <br /> {project.description}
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
                        onClick={() => setPopup(true)}
                      />
                    </div>
                  </li>
                ))}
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
