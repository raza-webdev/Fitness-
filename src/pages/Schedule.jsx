import React from "react";


const Schedule = () => {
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
                    <h2>Schedule</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Hero End */}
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
      </main>
    </>
  );
};

export default Schedule;
