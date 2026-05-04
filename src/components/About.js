import Image from "next/image";

const aboutData = {
  designation: "Full Stack Developer",
  title: "I Develop Applications that Help People",
  text: [
    "Full Stack & Backend Engineer with experience building high-availability, secure, and mission-critical systems. Proven expertise in designing scalable architectures, developing robust REST APIs, and managing infrastructure with strong emphasis on system reliability, fault tolerance, and performance optimization. Hands-on experience across the full development lifecycle, including backend engineering (Golang, Python), frontend development, data analysis, and DevOps. Adept at working in environments requiring zero-downtime, strict security standards, and high system precision."
  ],
  skillIcons: [
    { name: "joomla", icon: "/img/svg/react.svg" },
    { name: "wp", icon: "/img/svg/js.svg" },
    { name: "drupal", icon: "/img/svg/flutter.svg" },
    { name: "laravel", icon: "/img/svg/laravel.svg" },
  ],
};

const About = () => {
  return (
    <div className="devman_tm_section" id="about">
      <div className="devman_tm_about">
        <div className="container">
          <div className="about_inner">
            <div className="left">
              <div className="image_wrap">
                <Image src="/img/thumbs/64-49.jpg" alt="" width={300} height={350} />
                <div className="main" data-img-url="img/about/1.jpg" />
                <div className="extra_image">
                  <div className="image_inner">
                    <Image src="/img/thumbs/1-1.jpg" alt="" width={250} height={250} />
                    <div
                      className="main_extra"
                      data-img-url="img/about/2.jpg"
                    />
                  </div>
                </div>
                {aboutData.skillIcons.map((skill, i) => (
                  <div className={i === 0 ? "extra_image" : ""} key={i}>
                    <span
                      className={`icon_${i + 1} wow fadeIn`}
                      data-wow-duration="1s"
                      data-wow-delay={`0.${i * 2}s`}
                    >
                      <img className="svg" src={skill.icon} alt="" width={80} height={80} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="right">
              <div className="title">
                <span>
                  {`I'm`} a {aboutData.designation}
                </span>
                <h3>{aboutData.title}</h3>
              </div>
              <div className="text">
                {aboutData.text.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
              </div>
              <div className="devman_tm_button">
                <a className="anchor" href="#portfolio">
                  View Portfolio
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default About;
