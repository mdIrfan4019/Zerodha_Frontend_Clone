import React from "react";

function Hero() {
  return (
    <div className="container border-bottom">
      <div className="row text-center text-muted mt-5 mb-5  ">
        <h1 className="mt-5 fs-3 text-m">Zerodha Products</h1>
        <h3 className="mt-2 mb-4 fs-5">
          Sleek, modern, and intuitive trading platforms
        </h3>
        <p className="mb-5 fs-6">
          Check out our{" "}
          <a href="" style={{ textDecoration: "none" }}>
            investment offerings
            <i class="fa fa-arrow-right" aria-hidden="true"></i>
          </a>
        </p>
      </div>
    </div>
  );
}

export default Hero;
