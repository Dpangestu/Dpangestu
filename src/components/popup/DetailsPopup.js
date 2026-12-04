import Popup from "./Popup";
const DetailsPopup = ({ open, close, data }) => {
  if (!open || !data) return null;

  return (
    <Popup open={open} close={close}>
      <div className="popup_details">
        <div className="top_image">
          <img src={data.image} alt="" />
          <div
            className="main"
            data-img-url={data.image}
            style={{ backgroundImage: `url(${data.image})` }}
          />
        </div>
        <div className="portfolio_main_title">
          <h3>{data.title}</h3>
          <span>
            <a href="#" onClick={(e) => e.preventDefault()}>
              Details
            </a>
          </span>
          <div />
        </div>
        <div className="main_details">
          <div className="textbox">
            <p>
              {data.description}
            </p>
          </div>
          <div className="detailbox">
            <ul>
              <li>
                <span className="first">Client</span>
                <span>{data.client}</span>
              </li>
              <li>
                <span className="first">Category</span>
                <span>
                  <a href="#">Detail</a>
                </span>
              </li>
              <li>
                <span className="first">Date</span>
                <span>{data.date}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="additional_images">
          <ul>
            <li>
              <div className="list_inner">
                <div className="my_image">
                  <img src={data.additionalImages?.[0]} alt="" />
                  <div
                    className="main"
                    style={{ backgroundImage: `url(${data.additionalImages?.[0]})` }}
                  />
                </div>
              </div>
            </li>

            <li>
              <div className="list_inner">
                <div className="my_image">
                  <img src={data.additionalImages?.[1]} alt="" />
                  <div
                    className="main"
                    style={{ backgroundImage: `url(${data.additionalImages?.[1]})` }}
                  />
                </div>
              </div>
            </li>

            <li>
              <div className="list_inner">
                <div className="my_image">
                  <img src={data.additionalImages?.[2]} alt="" />
                  <div
                    className="main"
                    style={{ backgroundImage: `url(${data.additionalImages?.[2]})` }}
                  />
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </Popup>
  );
};
export default DetailsPopup;
