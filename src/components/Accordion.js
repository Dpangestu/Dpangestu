import { Fragment, useEffect, useRef, useState } from "react";

const accordionData = [
  {
    title: "Planning & Strategy",
    details:
      "I start by understanding the problem, defining clear goals, and planning the best approach to deliver efficient and scalable solutions.",
  },
  {
    title: "Design & User Experience",
    details:
      "I focus on clean and modern UI with great user experience, ensuring every interaction feels intuitive and engaging.",
  },
  {
    title: "Development",
    details:
      "Using modern technologies like React, I build fast, responsive, and maintainable applications.",
  },
  {
    title: "Testing & Improvement",
    details:
      "I continuously test and improve the product to ensure performance, usability, and long-term stability.",
  },
];

const Accordion = () => {
  const [active, setActive] = useState(null);
  const contentEl = useRef();
  useEffect(() => {
    setActive(0);
  }, [contentEl.current]);

  const onClick = (value) =>
    value === active ? setActive(null) : setActive(value);

  return (
    <Fragment>
      <div
        className="devman_tm_accordion"
        data-active={1}
        data-type="accordion"
      >
        {accordionData.map((accordion, i) => (
          <div
            className={`accordion_in ${active == i ? "acc_active" : ""}`}
            key={i}
          >
            <div className="acc_head" onClick={() => onClick(i)}>
              <span className="plus" />
              <p>{accordion.title}</p>
            </div>
            <div
              className={`acc_content d-block`}
              ref={contentEl}
              style={
                active === i
                  ? {
                      height:
                        contentEl.current && contentEl.current.scrollHeight,
                    }
                  : { height: "0px" }
              }
            >
              <div className="acc_content_in">
                <p>{accordion.details}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Fragment>
  );
};
export default Accordion;
