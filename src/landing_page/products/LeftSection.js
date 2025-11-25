import React from "react";

function LeftSection({
  imageURL,
  productName,
  ProductDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container">
      <div className="row  p-5">
        <div className="col-6  pt-5">
          <img src={imageURL} alt="product"  />
        </div>
        <div className="col-1"></div>
        <div className="col-5 p-5  mt-5 ml-3 ">
          <h1 className="fs-3 mb-3">{productName}</h1>
          <p className="text-muted mb-3 fs-6" style={{ lineHeight: "2.1" }}>{ProductDescription}</p>

          <div className="d-flex mb-4 gap-5 ">
            <a href={tryDemo} style={{textDecoration: "none"}}>Try Demo<i class="fa fa-arrow-right" aria-hidden="true"></i></a>
          <a href={learnMore} style={{textDecoration: "none"}}>Learn More<i class="fa fa-arrow-right" aria-hidden="true"></i></a>
          </div>

          <div className="d-flex gap-3">
            <a href={googlePlay} className="me-2">
            <img
              src="Media/images/googlePlayBadge.svg"
              alt="Google Play"
              className="img-fluid"
            />
          </a>
          <a href={appStore}>
            <img
              src="Media/images/appStoreBadge.svg"
              alt="App Store"
              className="img-fluid"
            />
          </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
