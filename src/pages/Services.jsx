import React from "react";

const Services = () => {
  const apps = [
    {
      name: "Gym Key",
      description: "Your ultimate fitness companion app that helps you track workouts, set goals, and achieve your fitness dreams with personalized training plans.",
      features: ["Workout Tracking", "Personalized Plans", "Progress Analytics", "Exercise Library"],
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3ltJTIwYXBwfGVufDB8fDB8fHww&w=1000&q=80",
      color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      icon: "💪"
    },
    {
      name: "Soul Whispers",
      description: "A mindful meditation and mental wellness app that guides you through meditation sessions, sleep stories, and stress relief techniques.",
      features: ["Guided Meditations", "Sleep Stories", "Mood Tracking", "Breathing Exercises"],
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWVkaXRhdGlvbiUyMGFwcHxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80",
      color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      icon: "🧘"
    }
  ];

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
                    <h2>Our Featured Apps</h2>
                    <p className="mt-3">Discover our innovative mobile applications designed to enhance your lifestyle</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Hero End */}

        {/* Apps Showcase Section */}
        <section className="apps-showcase-area pt-100 pb-150">
          <div className="container">
            <div className="row justify-content-center mb-60">
              <div className="col-lg-8 text-center">
                <div className="section-tittle">
                  <span>OUR FEATURED APPLICATIONS</span>
                  <h2>Transform Your Life With Our Innovative Apps</h2>
                  <p>We create digital solutions that help you achieve physical fitness and mental wellness</p>
                </div>
              </div>
            </div>

            {/* Apps Display */}
            <div className="row">
              {apps.map((app, index) => (
                <div key={index} className="col-lg-6 col-md-6 mb-50">
                  <div 
                    className="single-app-card" 
                    style={{
                      background: app.color,
                      borderRadius: '20px',
                      overflow: 'hidden',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                      transition: 'transform 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-10px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <div className="row no-gutters">
                      <div className="col-md-6">
                        <div className="app-content p-5 text-white">
                          <div className="app-icon mb-3" style={{fontSize: '3rem'}}>
                            {app.icon}
                          </div>
                          <h3 className="mb-3">{app.name}</h3>
                          <p className="mb-4">{app.description}</p>
                          <ul className="app-features">
                            {app.features.map((feature, idx) => (
                              <li key={idx} className="mb-2">
                                <i className="ti-check mr-2"></i>
                                {feature}
                              </li>
                            ))}
                          </ul>
                          <button 
                            className="btn btn-light mt-4"
                            style={{
                              borderRadius: '25px',
                              padding: '10px 30px',
                              fontWeight: '600'
                            }}
                          >
                            Learn More
                          </button>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div 
                          className="app-image"
                          style={{
                            height: '100%',
                            minHeight: '350px',
                            background: `url(${app.image}) center/cover no-repeat`
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Features Grid */}
            <div className="row mt-100">
              <div className="col-lg-12">
                <div className="section-tittle text-center mb-50">
                  <span>APP FEATURES</span>
                  <h2>What Makes Our Apps Special</h2>
                </div>
              </div>
            </div>

            <div className="row">
              {[
                {
                  icon: "📱",
                  title: "User Friendly",
                  description: "Intuitive interfaces designed for seamless user experience"
                },
                {
                  icon: "⚡",
                  title: "High Performance",
                  description: "Lightning fast performance with optimized functionality"
                },
                {
                  icon: "🔒",
                  title: "Secure & Private",
                  description: "Your data security and privacy are our top priorities"
                },
                {
                  icon: "🔄",
                  title: "Regular Updates",
                  description: "Continuous improvements with new features and enhancements"
                },
                {
                  icon: "🌍",
                  title: "Global Reach",
                  description: "Available worldwide supporting multiple languages"
                },
                {
                  icon: "💬",
                  title: "24/7 Support",
                  description: "Round the clock customer support for all your queries"
                }
              ].map((feature, index) => (
                <div key={index} className="col-lg-4 col-md-6 mb-30">
                  <div 
                    className="feature-card text-center p-4"
                    style={{
                      borderRadius: '15px',
                      background: '#fff',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                      transition: 'all 0.3s ease',
                      height: '100%'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                    }}
                  >
                    <div 
                      className="feature-icon mb-3"
                      style={{
                        fontSize: '3rem',
                        marginBottom: '1rem'
                      }}
                    >
                      {feature.icon}
                    </div>
                    <h5 className="mb-3">{feature.title}</h5>
                    <p className="mb-0">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-area pb-150">
          <div className="container">
            <div className="cta-bg pt-80 pb-80" style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '20px'
            }}>
              <div className="row justify-content-center">
                <div className="col-lg-8 text-center">
                  <h2 className="text-white mb-4">Ready to Transform Your Life?</h2>
                  <p className="text-white mb-4">Download our apps today and start your journey towards better health and wellness</p>
                  <div className="cta-buttons">
                    <button className="btn btn-light mr-3" style={{
                      borderRadius: '25px',
                      padding: '12px 35px',
                      fontWeight: '600'
                    }}>
                      Download Gym Key
                    </button>
                    <button className="btn btn-outline-light" style={{
                      borderRadius: '25px',
                      padding: '12px 35px',
                      fontWeight: '600'
                    }}>
                      Download Soul Whispers
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <style jsx>{`
        .single-app-card:hover {
          transform: translateY(-10px);
        }
        .app-features {
          list-style: none;
          padding: 0;
        }
        .app-features li {
          display: flex;
          align-items: center;
        }
        .feature-card:hover {
          transform: translateY(-5px);
        }
        @media (max-width: 768px) {
          .app-content {
            padding: 2rem !important;
          }
          .app-image {
            min-height: 250px !important;
          }
        }
      `}</style>
    </>
  );
};

export default Services;