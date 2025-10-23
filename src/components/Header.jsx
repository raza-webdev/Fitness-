import React from "react";

function Header({ setPage }) {
  return (
    <header>
      <div className="header-area header-transparent">
        <div className="main-header header-sticky">
          <div className="container-fluid">
            <div className="row align-items-center">
              {/* Logo */}
              <div className="col-xl-2 col-lg-2 col-md-1">
                <div className="logo">
                  <a href="#" onClick={() => setPage("home")}>
                    <img src="assets/img/logo/logo.png" alt="Logo" />
                  </a>
                </div>
              </div>

              <div className="col-xl-10 col-lg-10 col-md-10">
                <div className="menu-main d-flex align-items-center justify-content-end">
                  <div className="main-menu f-right d-none d-lg-block">
                    <nav>
                      <ul id="navigation">
                        <li>
                          <a href="#" onClick={() => setPage("home")}>Home</a>
                        </li>
                        <li>
                          <a href="#" onClick={() => setPage("about")}>About</a>
                        </li>
                        <li>
                          <a href="#" onClick={() => setPage("services")}>Services</a>
                        </li>
                        <li>
                          <a href="#" onClick={() => setPage("schedule")}>Schedule</a>
                        </li>
                        <li>
                          <a href="#" onClick={() => setPage("gallery")}>Gallery</a>
                        </li>
                        <li>
                          <a href="#" onClick={() => setPage("contact")}>Contact</a>
                        </li>
                        
                        
                        
                      </ul>
                    </nav>
                  </div>

                  <div className="header-right-btn f-right d-none d-lg-block ml-30">
                    <a href="#" className="btn header-btn" onClick={() => setPage("form")}>
                      Become a member
                    </a>
                  </div>
                </div>
              </div>

              {/* Mobile Menu */}
              <div className="col-12">
                <div className="mobile_menu d-block d-lg-none"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
