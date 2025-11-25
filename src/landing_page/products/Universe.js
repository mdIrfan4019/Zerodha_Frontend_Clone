import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row  p-5 text-center  align-items-center">
        <p className="fs-3 mb-5">Want to know more about our technology stack? Check out the <a href="" style={{textDecoration:"none"}}>Zerodha.tech</a> blog.</p>
        <h1 className="fs-3">The Zerodha Universe</h1>
        <p className="text-muted mb-3 fs-5" style={{ lineHeight: "2.1" }}>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
        <div className="col-4 p-3 mt-5">
          <img
            src="Media/images/zerodhaFundhouse.png"
            className="img-fluid mb-4 "
            style={{ width: "60%" }}
          />
          <p className="text-muted mb-3 fs-6">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 p-3  mt-5">
          <img
            src="Media/images/sensibullLogo.svg"
            className="img-fluid mb-5 "
            style={{ width: "60%" }}
          />
          <p className="text-muted text-small mb-3 ">
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="Media/images/streakLogo.png "
            className="img-fluid mb-3  "
            style={{ width: "50%" }}
          />
          <p className="text-muted mb-3 fs-6">
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img
            src="Media/images/tijori.svg"
            className="img-fluid mb-4 "
            style={{ width: "60%" }}
          />
          <p className="text-muted mb-3 fs-6">
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
        </div>
        <div className="col-4 p-3  mt-5">
          <img
            src="Media/images/smallcaseLogo.png"
            className="img-fluid mb-5 "
            style={{ width: "60%" }}
          />
          <p className="text-muted text-small mb-3 ">
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="Media/images/dittoLogo.png "
            className="img-fluid mb-3  "
            style={{ width: "50%" }}
          />
          <p className="text-muted mb-3 fs-6">
            Personalized advice on life and health insurance. No spam and no
            mis-selling.
          </p>
        </div>
        <button className='p-2 btn btn-primary fs-5 mb-5 mt-5' style={{width:"20%",margin:"0 auto"}}>Sign up for free</button>
      </div>
    </div>
  );
}

export default Universe;
