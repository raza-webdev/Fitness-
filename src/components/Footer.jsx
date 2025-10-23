import React from "react";

function Footer() {
  return (
    <footer>
      {/* Footer Start */}
      <div
  className="footer-area section-bg"
  style={{
    backgroundImage: "url('assets/img/gallery/section_bg03.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>

        <div className="container">
          <div className="footer-top footer-padding">
            <div className="row d-flex justify-content-between">
              <div className="col-xl-2 col-lg-2 col-md-4 col-sm-6">
                <div className="single-footer-caption mb-50">
                  <div className="footer-tittle">
                    <h4>COMPANY</h4>
                    <ul>
                      <li><a href="#/about">About Us</a></li>
                      <li><a href="#/company">Company</a></li>
                      <li><a href="#/blog">Press & Blog</a></li>
                      <li><a href="#/privacy">Privacy Policy</a></li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-xl-3 col-lg-3 col-md-4 col-sm-6">
                <div className="single-footer-caption mb-50">
                  <div className="footer-tittle">
                    <h4>Open Hour</h4>
                    <ul>
                      <li>Monday 11am-7pm</li>
                      <li>Tuesday-Friday 11am-8pm</li>
                      <li>Saturday 10am-6pm</li>
                      <li>Sunday 11am-6pm</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
                <div className="single-footer-caption mb-50">
                  <div className="footer-tittle">
                    <h4>RESOURCES</h4>
                    <ul>
                      <li><a href="#/insurance">Home Insurance</a></li>
                      <li><a href="#/travel">Travel Insurance</a></li>
                      <li><a href="#/car">Car Insurance</a></li>
                      <li><a href="#/business">Business Insurance</a></li>
                      <li><a href="#/health">Health Insurance</a></li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-xl-3 col-lg-4 col-md-5 col-sm-6">
                <div className="single-footer-caption mb-50">
                  {/* Logo */}
                  <div className="footer-logo">
                    <a href="/"><img src="assets/img/logo/logo2_footer.png" alt="Footer Logo" /></a>
                  </div>
                  <div className="footer-tittle">
                    <div className="footer-pera">
                      <p className="info1">
                        The trade war currently ensuing between the US and several nations around the globe, most fiercely with China.
                      </p>
                    </div>
                  </div>

                  {/* Footer Social */}
                  <div className="footer-social">
                    <a href="https://www.facebook.com/sai4ull"><i className="fab fa-facebook-f"></i></a>
                    <a href="#"><i className="fab fa-twitter"></i></a>
                    <a href="#"><i className="fas fa-globe"></i></a>
                    <a href="#"><i className="fab fa-instagram"></i></a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom">
            <div className="row d-flex align-items-center">
              <div className="col-lg-12">
                <div className="footer-copy-right text-center">
                  <p>
                    Copyright © {new Date().getFullYear()} All rights reserved | This template is made with{" "}
                    <i className="fa fa-heart" aria-hidden="true"></i> by{" "}
                    <a href="https://colorlib.com" target="_blank" rel="noreferrer">
                      Colorlib
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer End */}
    </footer>
  );
}

export default Footer;
