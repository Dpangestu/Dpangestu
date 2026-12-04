const Copyright = () => {
  return (
    <div className="devman_tm_section">
      <div className="devman_tm_copyright">
        <div className="container">
          <div className="inner">
            <div className="inner wow fadeInLeft" data-wow-duration="1s">
              <p>
                Created with love by{" "}
                <span style={{ color: "#f75023" }}>Dimas Pangestu, S.T</span>{" "}
                {/* <a
                  href="https://dpangestu.my.id"
                  rel="noreferrer"
                  target="_blank"
                >
                  
                </a> */}
                {" "}
                © {new Date().getFullYear()}
              </p>
            </div>
            {/* <div className="right wow fadeInRight" data-wow-duration="1s">
              <ul>
                <li>
                  <a href="#">Thank You</a>
                </li>
                  <li>
                    <a href="#">For Comming</a>
                  </li>
              </ul>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Copyright;
