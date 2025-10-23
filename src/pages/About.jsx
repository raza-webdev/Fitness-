import React from "react";


const AboutUs = () => {
  return (
    <>
      
      
      <main>
        {/* Hero Start */}
        <div className="slider-area2">
          <div className="slider-height2 d-flex align-items-center">
            <div className="container">
              <div className="row">
                <div className="col-xl-12">
                  <div className="hero-cap hero-cap2 text-center pt-70">
                    <h2>About Us</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Hero End */}

        {/* About Area Start */}
        <section className="about-area section-padding30">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6 col-md-12">
                <div className="about-img">
                  <img src="assets/img/gallery/about.jpg" alt="" />
                </div>
              </div>
              <div className="col-lg-6 col-md-12">
                <div className="about-caption">
                  <div className="section-tittle section-tittle3 mb-35">
                    <span>ABOUT OUR GYM</span>
                    <h2>Safe Body building proper Solutions That Saves our Valuable Time!</h2>
                  </div>
                  <p className="pera-top">
                    Brook presents your services with flexible, convenient and cdpose layouts. You can select your favorite layouts & elements for cular ts with unlimited ustomization possibilities. Pixel-perfect replication of the designers is intended.
                  </p>
                  <p className="mb-65 pera-bottom">
                    Brook presents your services with flexible, convefnient and chient anipurpose layouts. You can select your favorite layouts.
                  </p>
                  <a href="from.html" className="btn">
                    Become a member
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* About Area End */}

        {/* Gallery Area Start */}
        <div className="gallery-area">
          <div className="container-fluid p-0 fix">
            <div className="row">
              <div className="col-lg-6">
                <div className="box snake mb-30">
                  <div className="gallery-img big-img" style={{ backgroundImage: "url(assets/img/gallery/gallery1.png)" }}></div>
                  <div className="overlay">
                    <div className="overlay-content">
                      <a href="gallery.html">
                        <i className="ti-arrow-top-right"></i>
                      </a>
                      <h3>Best fitness gallery</h3>
                      <p>Fitness, Body</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="row">
                  {["gallery2.png", "gallery3.png", "gallery4.png", "gallery5.png"].map((img, index) => (
                    <div key={index} className="col-lg-6 col-md-6 col-sm-6">
                      <div className="box snake mb-30">
                        <div className="gallery-img small-img" style={{ backgroundImage: `url(assets/img/gallery/${img})` }}></div>
                        <div className="overlay">
                          <div className="overlay-content">
                            <a href="gallery.html">
                              <i className="ti-arrow-top-right"></i>
                            </a>
                            <h3>Best fitness gallery</h3>
                            <p>Fitness, Body</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Gallery Area End */}

        {/* Testimonial Area Start */}
        <section className="about-area2 testimonial-area section-padding30 fix">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-5 col-md-11 col-sm-11">
                <div className="about-img2">
                  <img src="assets/img/gallery/about2.png" alt="" />
                  <div className="shape-qutaion d-none d-sm-block">
                    <img src="assets/img/gallery/qutaion.png" alt="" />
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-9 col-sm-9">
                <div className="about-caption">
                  <div className="section-tittle mb-55">
                    <span>Client Feedback</span>
                    <h2>What Our Client Think About Our Gym</h2>
                  </div>
                  <div className="h1-testimonial-active">
                    {[1, 2].map((item) => (
                      <div key={item} className="single-testimonial">
                        <div className="testimonial-caption">
                          <p>
                            Brook presents your services with flexible, convenient and cdpose layouts. You can select your favorite layouts & elements for cular ts with unlimited customization possibilities. Pixel-perfect replication of the designers is intended.
                          </p>
                          <div className="rattiong-caption">
                            <span>
                              Jhon Smith<span>Gym Trainer</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Testimonial Area End */}

        {/* Team Area Start */}
        <section className="wantToWork-area w-padding">
          <div className="container">
            <div className="row align-items-end justify-content-between">
              <div className="col-lg-6 col-md-9 col-sm-9">
                <div className="section-tittle">
                  <span>OUR TEAM MEMBERS</span>
                  <h2>Our Most Experienced Trainers</h2>
                </div>
              </div>
              <div className="col-xl-2 col-lg-2 col-md-3">
                <a href="services.html" className="btn wantToWork-btn f-right">
                  More Services
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="team-area pb-150">
          <div className="container">
            <div className="row">
              {[1, 2, 3].map((item) => (
                <div key={item} className="col-lg-4 col-md-6 col-sm-6">
                  <div className="single-team mb-30">
                    <div className="team-img">
                      <img src={`assets/img/gallery/team${item}.png`} alt="" />
                      <div className="team-caption">
                        <span>Creative Director</span>
                        <h3>
                          <a href="#">Jhon Sunsaev</a>
                        </h3>
                        <div className="team-social">
                          <ul>
                            <li>
                              <a href="#"><i className="fab fa-facebook-f"></i></a>
                            </li>
                            <li>
                              <a href="#"><i className="fab fa-twitter"></i></a>
                            </li>
                            <li>
                              <a href="#"><i className="fas fa-globe"></i></a>
                            </li>
                            <li>
                              <a href="#"><i className="fab fa-instagram"></i></a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Membership Offer Section */}
        <section className="wantToWork-area w-padding section-bg" data-background="assets/img/gallery/section_bg02.png">
          <div className="container">
            <div className="row align-items-center justify-content-between">
              <div className="col-xl-6 col-lg-7 col-md-8 col-sm-10">
                <div className="wantToWork-caption">
                  <h2>April membership offer available Now</h2>
                </div>
              </div>
              <div className="col-xl-2 col-lg-2 col-md-3">
                <a href="services.html" className="btn wantToWork-btn f-right">
                  More Services
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default AboutUs;
