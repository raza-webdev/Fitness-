import React from "react";

function Home() {
  return (
    <>
      {/* Preloader Start
      <div id="preloader-active">
        <div className="preloader d-flex align-items-center justify-content-center">
          <div className="preloader-inner position-relative">
            <div className="preloader-circle"></div>
            <div className="preloader-img pere-text">
              <img src="assets/img/logo/loder.png" alt="Loader" />
            </div>
          </div>
        </div>
      </div> */}
      <main>
       
   <div className="slider-area position-relative">
      {/* Background Video */}
    <video
  className="bg-video"
  autoPlay
  muted
  loop
  playsInline
>
  <source src="/assets/vedio/banner.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>


      <div className="slider-active">
        {/* Slide 1 */}
        <div className="single-slider slider-height d-flex align-items-center">
          <div className="container">
            <div className="row">
              <div className="col-xl-7 col-lg-9 col-md-8 col-sm-9">
                <div className="hero__caption">
                  <span data-animation="fadeInLeft" data-delay="0.1s">
                    with patrick potter
                  </span>
                  <h1 data-animation="fadeInLeft" data-delay="0.4s">
                    Build Perfect body Shape for good and Healthy life.
                  </h1>
                  <a
                    href="from.html"
                    className="btn hero-btn"
                    data-animation="fadeInLeft"
                    data-delay="0.8s"
                  >
                    became a member
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

      
    
    
         {/* About Section */}
      <section className="about-area section-padding30">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12">
              <div className="about-img">
                <img src="assets/img/gallery/about.jpg" alt="About" />
              </div>
            </div>
            <div className="col-lg-6 col-md-12">
              <div className="about-caption">
                <div className="section-tittle section-tittle3 mb-35">
                  <span>ABOUT OUR GYM</span>
                  <h2>
                    Safe Body building proper Solutions That Saves our Valuable
                    Time!
                  </h2>
                </div>
                <p className="pera-top">
                  Brook presents your services with flexible, convenient and
                  cdpose layouts. You can select your favorite layouts &
                  elements for cular ts with unlimited customization
                  possibilities. Pixel-perfect replication of the designers is
                  intended.
                </p>
                <p className="mb-65 pera-bottom">
                  Brook presents your services with flexible, convenient and
                  chient anipurpose layouts. You can select your favorite
                  layouts.
                </p>
                <a href="from.html" className="btn">
                  became a member
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
  className="services-area pt-100 pb-150 section-bg"
  style={{
    backgroundImage: "url('assets/img/gallery/section_bg01.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>

        {/* Gym Services Section */}
<section className="wantToWork-area w-padding">
  <div className="container">
    <div className="row align-items-end justify-content-between">
      <div className="col-lg-6 col-md-10 col-sm-10">
        <div className="section-tittle section-tittle2">
          <span>OUR SERVICES FOR YOU</span>
          <h2>PUSH YOUR LIMITS FORWARD We Offer to you</h2>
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

{/* Gym Services Boxes */}
<div className="container">
  <div className="row">
    {/* Service 1 */}
    <div className="col-lg-4 col-md-4 col-sm-6">
      <div className="single-cat text-center mb-50">
        <div className="cat-icon">
          <i className="flaticon-fitness"></i>
        </div>
        <div className="cat-cap">
          <h5>
            <a href="services.html">QUALITY EQUIPMENT</a>
          </h5>
          <p>
            The sea freight service has grown considerably in recent
            years. We spend time getting to know.
          </p>
        </div>
        <div className="img-cap">
          <a href="services.html" className="">
            Discover More About Us <i className="ti-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>

    {/* Service 2 */}
    <div className="col-lg-4 col-md-4 col-sm-6">
      <div className="single-cat text-center mb-50">
        <div className="cat-icon">
          <i className="flaticon-healthcare-and-medical"></i>
        </div>
        <div className="cat-cap">
          <h5>
            <a href="services.html">health caring</a>
          </h5>
          <p>
            The sea freight service has grown considerably in recent
            years. We spend time getting to know.
          </p>
        </div>
        <div className="img-cap">
          <a href="services.html" className="">
            Discover More About Us <i className="ti-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>

    {/* Service 3 */}
    <div className="col-lg-4 col-md-4 col-sm-6">
      <div className="single-cat text-center mb-50">
        <div className="cat-icon">
          <i className="flaticon-clock"></i>
        </div>
        <div className="cat-cap">
          <h5>
            <a href="services.html">gym strategies</a>
          </h5>
          <p>
            The sea freight service has grown considerably in recent
            years. We spend time getting to know.
          </p>
        </div>
        <div className="img-cap">
          <a href="services.html" className="">
            Discover More About Us <i className="ti-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  </div>
</div>

{/* SoulWhispers Definition Section */}
<section className="wantToWork-area w-padding">
  <div className="container">
    <div className="row align-items-end justify-content-between">
      <div className="col-lg-6 col-md-10 col-sm-10">
        <div className="section-tittle section-tittle2">
          <span>ABOUT SOULWHISPERS</span>
          <h2>LISTEN TO YOUR INNER VOICE Discover Your True Self</h2>
        </div>
      </div>
      <div className="col-xl-2 col-lg-2 col-md-3">
        <a href="soulwhispers.html" className="btn wantToWork-btn f-right">
          Learn More
        </a>
      </div>
    </div>
  </div>
</section>

{/* SoulWhispers Definition Section */}
<section className="wantToWork-area w-padding">
  <div className="container">
    <div className="row align-items-end justify-content-between">
      <div className="col-lg-6 col-md-10 col-sm-10">
        <div className="section-tittle section-tittle2">
          <span>ABOUT SOULWHISPERS</span>
          <h2>LISTEN TO YOUR INNER VOICE Discover Your True Self</h2>
        </div>
      </div>
      <div className="col-xl-2 col-lg-2 col-md-3">
        <a href="soulwhispers.html" className="btn wantToWork-btn f-right">
          Learn More
        </a>
      </div>
    </div>
  </div>
</section>

{/* SoulWhispers Definition Boxes */}
<div className="container">
  <div className="row">
    {/* Definition 1 */}
    <div className="col-lg-4 col-md-4 col-sm-6">
      <div className="single-cat text-center mb-50">
        <div className="cat-icon">
          <img src="https://cdn-icons-png.flaticon.com/512/2910/2910795.png" alt="Inner Guidance" width="60" height="60" style={{filter: "invert(1)"}} />
        </div>
        <div className="cat-cap">
          <h5>
            <a href="soulwhispers.html">INNER GUIDANCE</a>
          </h5>
          <p>
            SoulWhispers is the gentle inner voice that guides you toward
            your true purpose and authentic self-expression.
          </p>
        </div>
        <div className="img-cap">
          <a href="soulwhispers.html" className="">
            Explore Inner Self <i className="ti-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>

    {/* Definition 2 */}
    <div className="col-lg-4 col-md-4 col-sm-6">
      <div className="single-cat text-center mb-50">
        <div className="cat-icon">
          <img src="https://cdn-icons-png.flaticon.com/512/1077/1077035.png" alt="Intuitive Wisdom" width="60" height="60" style={{filter: "invert(1)"}} />
        </div>
        <div className="cat-cap">
          <h5>
            <a href="soulwhispers.html">INTUITIVE WISDOM</a>
          </h5>
          <p>
            The subtle messages from your soul that carry profound wisdom
            beyond logical thinking and surface awareness.
          </p>
        </div>
        <div className="img-cap">
          <a href="soulwhispers.html" className="">
            Connect Deeply <i className="ti-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>

    {/* Definition 3 */}
    <div className="col-lg-4 col-md-4 col-sm-6">
      <div className="single-cat text-center mb-50">
        <div className="cat-icon">
          <img src="https://cdn-icons-png.flaticon.com/512/2933/2933245.png" alt="Spiritual Connection" width="60" height="60" style={{filter: "invert(1)"}} />
        </div>
        <div className="cat-cap">
          <h5>
            <a href="soulwhispers.html">SPIRITUAL CONNECTION</a>
          </h5>
          <p>
            A bridge between your conscious mind and higher consciousness,
            offering clarity and direction in life's journey.
          </p>
        </div>
        <div className="img-cap">
          <a href="soulwhispers.html" className="">
            Awaken Spirit <i className="ti-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  </div>
</div>
      </section>      
       {/* === Testimonials Section === */}
      <section className="about-area2 testimonial-area section-padding30 fix">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Image */}
            <div className="col-lg-5 col-md-11 col-sm-11">
              <div className="about-img2 position-relative">
                <img src="assets/img/gallery/about2.png" alt="About" />
                <div className="shape-qutaion d-none d-sm-block">
                  <img src="assets/img/gallery/qutaion.png" alt="Quote Shape" />
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="col-lg-6 col-md-9 col-sm-9">
              <div className="about-caption">
                <div className="section-tittle mb-55">
                  <span>Client Feedback</span>
                  <h2>What Our Client think about our gym</h2>
                </div>
  
                <div className="h1-testimonial-active">
                  {/* Testimonial 1 */}
                  <div className="single-testimonial">
                    <div className="testimonial-caption">
                      <p>
                        Brook presents your services with flexible, convenient
                        and compose layouts. You can select your favorite
                        layouts & elements with unlimited customization
                        possibilities. Pixel-perfect replication of the
                        designers is intended.
                      </p>
                      <div className="rattiong-caption">
                        <span>
                          Jhon Smith <span>Gym Trainer</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Testimonial 2 */}
                  <div className="single-testimonial">
                    <div className="testimonial-caption">
                      <p>
                        Brook presents your services with flexible, convenient
                        and compose layouts. You can select your favorite
                        layouts & elements with unlimited customization
                        possibilities. Pixel-perfect replication of the
                        designers is intended.
                      </p>
                      <div className="rattiong-caption">
                        <span>
                          Jhon Smith <span>Gym Trainer</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                {/* End Testimonials */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === Gallery Section === */}
      <div className="gallery-area">
        <div className="container-fluid p-0 fix">
          <div className="row">
            {/* Left Big Image */}
            <div className="col-lg-6">
              <div className="box snake mb-30">
                <div
                  className="gallery-img big-img"
                  style={{ backgroundImage: "url(assets/img/gallery/gallery1.png)" }}
                ></div>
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

            {/* Right Small Images */}
            <div className="col-lg-6">
              <div className="row">
                {["gallery2.png", "gallery3.png", "gallery4.png", "gallery5.png"].map(
                  (img, index) => (
                    <div className="col-lg-6 col-md-6 col-sm-6" key={index}>
                      <div className="box snake mb-30">
                        <div
                          className="gallery-img small-img"
                          style={{
                            backgroundImage: `url(assets/img/gallery/${img})`,
                          }}
                        ></div>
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
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
  
        {/* === Our Team Heading === */}
      <section className="wantToWork-area w-padding">
        <div className="container">
          <div className="row align-items-end justify-content-between">
            <div className="col-lg-6 col-md-9 col-sm-9">
              <div className="section-tittle">
                <span>oUR TEAM MAMBERS</span>
                <h2>Our Most Exprienced Trainers</h2>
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

      {/* === Team Section === */}
      <div className="team-area pb-150">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="single-team mb-30">
                <div className="team-img">
                  <img src="assets/img/gallery/team1.png" alt="" />
                  <div className="team-caption">
                    <span>Creative derector</span>
                    <h3>
                      <a href="#">Jhon Sunsaev</a>
                    </h3>
                    <div className="team-social">
                      <ul>
                        <li>
                          <a href="#">
                            <i className="fab fa-facebook-f"></i>
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fab fa-twitter"></i>
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fas fa-globe"></i>
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fab fa-instagram"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="single-team mb-30">
                <div className="team-img">
                  <img src="assets/img/gallery/team2.png" alt="" />
                  <div className="team-caption">
                    <span>Creative derector</span>
                    <div className="team-social">
                      <ul>
                        <li>
                          <a href="#">
                            <i className="fab fa-facebook-f"></i>
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fab fa-twitter"></i>
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fas fa-globe"></i>
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fab fa-instagram"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="single-team mb-30">
                <div className="team-img">
                  <img src="assets/img/gallery/team3.png" alt="" />
                  <div className="team-caption">
                    <span>Creative derector</span>
                    <h3>
                      <a href="#">Jhon Sunsaev</a>
                    </h3>
                    <div className="team-social">
                      <ul>
                        <li>
                          <a href="#">
                            <i className="fab fa-facebook-f"></i>
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fab fa-twitter"></i>
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fas fa-globe"></i>
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fab fa-instagram"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === Offer Section === */}
      <section
        className="wantToWork-area w-padding section-bg"
        style={{
     
        }}
      >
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
        <section className="date-tabs section-padding30">
      <div className="container">

        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8">
            <div className="section-tittle text-center mb-100">
              <span>OUR tIME SCHEDULE</span>
              <h2>SELECT THE pERFECT TIME YOU NEED NOW</h2>
            </div>
          </div>
        </div>

         <div className="row justify-content-center mb-10">
        <div className="col-lg-11">
          <div className="properties__button">
            <nav>
              <div className="nav nav-tabs" id="nav-tab" role="tablist">
                <a
                  className="nav-item nav-link"
                  id="nav-home-tab"
                  data-toggle="tab"
                  href="#nav-home"
                  role="tab"
                  aria-controls="nav-home"
                  aria-selected="false"
                >
                  Saturday
                </a>
                <a
                  className="nav-item nav-link"
                  id="nav-profile-tab"
                  data-toggle="tab"
                  href="#nav-profile"
                  role="tab"
                  aria-controls="nav-profile"
                  aria-selected="false"
                >
                  Sunday
                </a>
                <a
                  className="nav-item nav-link active"
                  id="nav-contact-tab"
                  data-toggle="tab"
                  href="#nav-contact"
                  role="tab"
                  aria-controls="nav-contact"
                  aria-selected="true"
                >
                  Monday
                </a>
                <a
                  className="nav-item nav-link"
                  id="nav-last-tab"
                  data-toggle="tab"
                  href="#nav-last"
                  role="tab"
                  aria-controls="nav-last"
                  aria-selected="false"
                >
                  Tuesday
                </a>
                <a
                  className="nav-item nav-link"
                  id="nav-Sports"
                  data-toggle="tab"
                  href="#nav-nav-Sport"
                  role="tab"
                  aria-controls="nav-nav-Sport"
                  aria-selected="false"
                >
                  Language
                </a>
                <a
                  className="nav-item nav-link"
                  id="nav-six"
                  data-toggle="tab"
                  href="#nav-nav-six"
                  role="tab"
                  aria-controls="nav-nav-six"
                  aria-selected="false"
                >
                  Thursday
                </a>
                <a
                  className="nav-item nav-link"
                  id="nav-seven"
                  data-toggle="tab"
                  href="#nav-nav-seven"
                  role="tab"
                  aria-controls="nav-seven"
                  aria-selected="false"
                >
                  Friday
                </a>
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* Tabs Content */}
      <div className="row justify-content-center">
        <div className="col-lg-11">
          <div className="tab-content" id="nav-tabContent">

            {/* Saturday */}
            <div
              className="tab-pane fade"
              id="nav-home"
              role="tabpanel"
              aria-labelledby="nav-home-tab"
            >
              <div className="row">
                <div className="col-12">
                  <div className="tab-wrapper">
                    {[...Array(5)].map((_, i) => (
                      <div className="single-box" key={i}>
                        <div className={`single-caption text-center ${i === 2 ? "active" : ""}`}>
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p><span>by</span> Jhos Kusam</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sunday */}
            <div
              className="tab-pane fade"
              id="nav-profile"
              role="tabpanel"
              aria-labelledby="nav-profile-tab"
            >
              <div className="row">
                <div className="col-12">
                  <div className="tab-wrapper">
                    {[...Array(5)].map((_, i) => (
                      <div className="single-box" key={i}>
                        <div className={`single-caption text-center ${i === 0 ? "active" : ""}`}>
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p><span>by</span> Jhos Kusam</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Monday */}
            <div
              className="tab-pane fade show active"
              id="nav-contact"
              role="tabpanel"
              aria-labelledby="nav-contact-tab"
            >
              <div className="row">
                <div className="col-12">
                  <div className="tab-wrapper">
                    {[...Array(5)].map((_, i) => (
                      <div className="single-box" key={i}>
                        <div className={`single-caption text-center ${i === 1 ? "active" : ""}`}>
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p><span>by</span> Jhos Kusam</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Tuesday */}
            <div
              className="tab-pane fade"
              id="nav-last"
              role="tabpanel"
              aria-labelledby="nav-last-tab"
            >
              <div className="row">
                <div className="col-12">
                  <div className="tab-wrapper">
                    {[...Array(5)].map((_, i) => (
                      <div className="single-box" key={i}>
                        <div className={`single-caption text-center ${i === 2 ? "active" : ""}`}>
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p><span>by</span> Jhos Kusam</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Language */}
            <div
              className="tab-pane fade"
              id="nav-nav-Sport"
              role="tabpanel"
              aria-labelledby="nav-Sports"
            >
              <div className="row">
                <div className="col-12">
                  <div className="tab-wrapper">
                    {[...Array(5)].map((_, i) => (
                      <div className="single-box" key={i}>
                        <div className={`single-caption text-center ${i === 0 ? "active" : ""}`}>
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p><span>by</span> Jhos Kusam</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Thursday */}
            <div
              className="tab-pane fade"
              id="nav-nav-six"
              role="tabpanel"
              aria-labelledby="nav-six"
            >
              <div className="row">
                <div className="col-12">
                  <div className="tab-wrapper">
                    {[...Array(5)].map((_, i) => (
                      <div className="single-box" key={i}>
                        <div className={`single-caption text-center ${i === 3 ? "active" : ""}`}>
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p><span>by</span> Jhos Kusam</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Friday */}
            <div
              className="tab-pane fade"
              id="nav-nav-seven"
              role="tabpanel"
              aria-labelledby="nav-seven"
            >
              <div className="row">
                <div className="col-12">
                  <div className="tab-wrapper">
                    {[...Array(5)].map((_, i) => (
                      <div className="single-box" key={i}>
                        <div className={`single-caption text-center ${i === 4 ? "active" : ""}`}>
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p><span>by</span> Jhos Kusam</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      </div>
    </section>
                          
        <section className="contact-form-main">
  <div className="container">
    <div className="row justify-content-end">
      <div className="col-xl-7 col-lg-7">
        <div className="form-wrapper">

          <div className="form-tittle">
            <div className="row">
              <div className="col-lg-11 col-md-10 col-sm-10">
                <div className="section-tittle">
                  <span>Contact Form</span>
                  <h2>Feel Free to contact with us!</h2>
                </div>
              </div>
            </div>
          </div>

          <form id="contact-form" action="#" method="POST">
            <div className="row">
              <div className="col-lg-6 col-md-6">
                <div className="form-box user-icon mb-30">
                  <input type="text" name="name" placeholder="Name" />
                </div>
              </div>
              <div className="col-lg-6 col-md-6">
                <div className="form-box email-icon mb-30">
                  <input type="text" name="email" placeholder="Phone" />
                </div>
              </div>
              <div className="col-lg-6 col-md-6 mb-30">
                <div className="select-itms">
  <select name="select" id="select2">
    <option value="">Boxing</option>
    <option value="">saiful islam</option>
    <option value="">Arafath Miya</option>
    <option value="">Shakil Miya</option>
    <option value="">Tamim Sharker</option>
  </select>
</div>

              </div>
              <div className="col-lg-6 col-md-6">
                <div className="form-box subject-icon mb-30">
                  <input type="Email" name="subject" placeholder="Email" />
                </div>
              </div>
              <div className="col-lg-12">
                <div className="form-box message-icon mb-65">
                  <textarea name="message" id="message" placeholder="Message"></textarea>
                </div>
                <div className="submit-info">
                  <button className="btn" type="submit">Send Message</button>
                </div>
              </div>
            </div>
          </form>

        </div>
      </div>
    </div>
  </div>

  <div className="from-left d-none d-lg-block">
    <img src="assets/img/gallery/contact_form.png" alt="" />
  </div>
</section>

<section className="home-blog-area section-padding30">
  <div className="container">

    <div className="row justify-content-center">
      <div className="col-lg-7 col-md-9 col-sm-10">
        <div className="section-tittle text-center mb-100">
          <span>rECENT NEWS FORM BLOG</span>
          <h2>gYM TIPS news fOR YOU THAT selected by us</h2>
        </div>
      </div>
    </div>

    <div className="row">
      <div className="col-xl-6 col-lg-6 col-md-6">
        <div className="home-blog-single mb-30">
          <div className="blog-img-cap">
            <div className="blog-img">
              <img src="assets/img/gallery/blog1.png" alt="" />
              <div className="blog-date text-center">
                <span>24</span>
                <p>Now</p>
              </div>
            </div>
            <div className="blog-cap">
              <span>Creative derector</span>
              <h3><a href="blog_details.html">Footprints in Time is perfect House in Kurashiki</a></h3>
            </div>
          </div>
        </div>
      </div>

      <div className="col-xl-6 col-lg-6 col-md-6">
        <div className="home-blog-single mb-30">
          <div className="blog-img-cap">
            <div className="blog-img">
              <img src="assets/img/gallery/blog2.png" alt="" />
              <div className="blog-date text-center">
                <span>24</span>
                <p>Now</p>
              </div>
            </div>
            <div className="blog-cap">
              <span>Creative derector</span>
              <h3><a href="blog_details.html">Footprints in Time is perfect House in Kurashiki</a></h3>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</section>

    </main>
     
    </>
  );
}

export default Home;
