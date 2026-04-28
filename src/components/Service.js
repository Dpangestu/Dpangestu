import { Fragment, useState } from "react";
import ServicePopup from "./popup/ServicePopup";
import Image from "next/image";

const serviceData = [
  {
    name: "API Development",
    icon: "/img/svg/api-svgrepo-com.svg", 
    img: "img/service/1.jpg",
    description: [
      "I specialize in building robust and scalable RESTful APIs using Laravel, ensuring seamless communication between front-end and back-end systems.",
      "With a focus on performance, security, and scalability, I create APIs that support mobile applications and web apps effectively.",
      "From authentication to data management, I deliver high-performance APIs for any application needs."
    ],
  },
  {
    name: "Mobile Application",
    icon: "/img/svg/phone.svg",
    img: "img/service/2.jpg",
    description: [
      "I develop high-quality mobile applications for both Android using Flutter, ensuring native performance and a smooth user experience.",
      "My mobile applications are built with a focus on user-friendly interfaces, fast performance, and offline capabilities.",
      "From concept to deployment, I work with you to create mobile apps that meet your business goals and user needs."
    ],
  },
  {
    name: "Web Application Development",
    icon: "/img/svg/web.svg",
    img: "img/service/3.jpg",
    description: [
      "I build dynamic and responsive web applications using Laravel and React, with a focus on speed, security, and user experience.",
      "I follow best practices in web development to ensure your web applications are robust, maintainable, and scalable.",
    ],
  },
  {
    name: "Database & Backend Development",
    icon: "/img/svg/database.svg",
    img: "img/service/4.jpg",
    description: [
      "I design and implement efficient database structures, integrating them with backend systems to deliver high-performance solutions.",
      "My backend expertise includes optimizing queries, ensuring data integrity, and building secure and scalable systems.",
      "I use modern database management systems like MySQL and PostgreSQL to handle large datasets efficiently."
    ],
  },
];
const Service = () => {
  const [activeData, setActiveData] = useState({});
  const [open, setOpen] = useState(false);
  return (
    <Fragment>
      <ServicePopup
        open={open}
        close={() => setOpen(false)}
        data={activeData}
      />
      <div className="devman_tm_section" id="service">
        <div className="devman_tm_service">
          <div className="container">
            <div className="service_list">
              <ul>
                {serviceData.map((service, i) => (
                  <li
                    className={`wow ${i % 2 ? "fadeInLeft" : "fadeInRight"}`}
                    data-wow-duration="1s"
                    key={i}
                  >
                    <div className="list_inner">
                      <Image className="svg" src={service.icon} alt="" width={65} height={65}/>
                      <h3 className="title">{service.name}</h3>
                      <p className="text">
                        {service.description[0].substring(0, 138)}.
                      </p>
                      <a
                        className="devman_tm_full_link c-pointer"
                        onClick={() => {
                          setActiveData(service);
                          setOpen(true);
                        }}
                      />
                      {/* <Image
                        className="popup_service_image"
                        src="/img/service/1.jpg"
                        alt=""
                        width={20} height={20}
                      /> */}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div
            className="shape moving_effect"
            data-direction="y"
            data-reverse="yes"
          />
        </div>
      </div>
    </Fragment>
  );
};
export default Service;
