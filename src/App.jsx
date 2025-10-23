import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Schedule from "./pages/Schedule";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Form from "./pages/Form";





function App() {
  const [page, setPage] = useState("home"); // default page

  const renderPage = () => {
    switch (page) {
      case "home":
        return <Home />;
      case "about":
        return <About />;
         case "services":
        return <Services />;
         case "schedule":
        return <Schedule />;
           case "gallery":
        return <Gallery />;
         case "contact":
        return <Contact />;
          case "form":
        return <Form />;
        
 
    }
  };

  return (
    <>
      <Header setPage={setPage} />
      {renderPage()}
      <Footer /> {/* Footer is always at the bottom */}
    </>
  );
}

export default App;
