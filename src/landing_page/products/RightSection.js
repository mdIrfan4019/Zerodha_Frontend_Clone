import React from "react";

function RightSection({
  productName,
  ProductDescription,
  learnMore,
  imageURL,
}) {
  return (
    <div className="container">
      <div className="row  p-5 align-items-center">
        <div className="col-5 p-5  mt-5 ml-3 ">
          <h1 className="fs-3 mb-3">{productName}</h1>
          <p className="text-muted mb-3 fs-6" style={{ lineHeight: "2.1" }}>
            {ProductDescription}
          </p>

          <div>
            <a href={learnMore} style={{ textDecoration: "none" }}>
              Learn More<i class="fa fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
        <div className="col-1"></div>
        <div className="col-6  pt-5">
          <img src={imageURL} alt="product" />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
