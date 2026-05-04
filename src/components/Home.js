import Counter from "./Counter";
import Image from 'next/image';

const homeData = {
  firstName: "Dimas",
  lastName: "Pangestu",
  designation: "Full Stack Developer",
  address: "Cirebon",
  img: "img/hero/2.jpg",
  bio: "I specialize in building scalable and high-availability systems with a strong focus on backend engineering. Experienced in designing REST APIs, microservices architecture, and optimizing system performance using modern technologies like Golang, Docker, and Kubernetes. I am passionate about delivering reliable, secure, and efficient solutions that solve real-world problems.",
  numberOfProject: 15,
  numberofyear: 2,
};

const Home = () => {
  return (
    <div className="devman_tm_section" id="home">
      <div className="devman_tm_hero">
        <div className="background">
          <div className="image" data-img-url="img/hero/1.png" />
        </div>
        <div className="container">
          <div className="content">
            <div className="left">
              <div className="inner">
                <h3 className="hello">Hello {`I'm`}</h3>
                <h3 className="name">
                  {homeData.firstName} {homeData.lastName}
                </h3>
                <h3 className="job">
                  {homeData.designation} from {homeData.address}
                </h3>
                <p className="text">{homeData.bio}</p>
                <div className="buttons">
                  <div className="devman_tm_button">
                    <a className="anchor" href="#contact">
                      Send Mail
                    </a>
                  </div>
                  <div className="simple_button">
                    <a className="anchor" href="#about">
                      About Me
                    </a>
                  </div>
                </div>
              </div>
              <h3 className="stroke_1">{homeData.firstName}</h3>
              <h3 className="stroke_2">{homeData.lastName}</h3>
            </div>
            <div className="right">
              <div className="image">
                <Image src="/img/thumbs/53-61.jpg" alt="" width={300} height={350} layout="responsive"/>
                <div className="main" data-img-url={homeData.img} />
                <span className="win">
                  <img src="/img/svg/award.svg" alt="" className="svg" width={300} height={300} />
                </span>

                <div className="numbers year">
                  <div className="wrapper">
                    <h3>
                      <Counter end={homeData.numberofyear} />
                    </h3>
                    <span className="item_name">
                      Years of
                      <br />
                      Success
                    </span>
                  </div>
                </div>
                <div className="numbers project">
                  <div className="wrapper">
                    <h3>
                      <Counter end={homeData.numberOfProject} />
                      <span className="extra">+</span>
                    </h3>
                    <span className="item_name">
                      Projects
                      <br />
                      Completed
                    </span>
                  </div>
                </div>
                <span className="circle anim_circle">
                  <Image src="/img/hero/circle.png" alt="" width={140} height={140} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Home;
