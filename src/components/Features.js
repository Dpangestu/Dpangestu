import Image from "next/image";

const features_list = [
  {
    title: "Dedication",
    icon: "/img/svg/design.svg",
    text: "Each project is a chapter in my evolution as a web developer and designer. Every line of code and pixel mirrors my commitment to outstanding products.",
  },
  {
    title: "Smart Work",
    icon: "/img/svg/development.svg",
    text: "Smart decision-making and full utilization of technology. Explore a world where precision and effectiveness unite to redefine the meaning of working smart.",
  },
  {
    title: "Intelligence",
    icon: "/img/svg/landing.svg",
    text: "Knowledge and creativity, showcasing the ability to analyze, adapt, and evolve. Intelligence, in its various forms, serves as the foundation for every concept, code, and creation.",
  },
];
const Features = () => {
  return (
    <div className="devman_tm_section">
      <div className="devman_tm_features">
        <div className="container">
          <div className="features_list">
            <ul>
              {features_list.map((feature, i) => (
                <li
                  className="wow fadeInUp"
                  data-wow-duration="1s"
                  data-wow-delay={`"0.${i * 2}s"`}
                  key={i}
                >
                  <div className="list_inner">
                    <div className="short">
                      <div className="title">
                        <span>{`0${i + 1}`}</span>
                        <h3>{feature.title}</h3>
                      </div>
                      <div className="icon">
                        <Image className="svg" src={feature.icon} alt="" layout='fill'/>
                      </div>
                    </div>
                    <div className="text">
                      <p>{feature.text}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Features;
