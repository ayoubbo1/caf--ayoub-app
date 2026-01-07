import React from "react";
import {Routes, Route} from 'react-router-dom';
import Navbar from "./layouts/Navbar"
import Home from "./components/pages/Home"
import About from "./components/pages/About"
import Menu from "./components/pages/Menu"
import Galerie from "./components/pages/Galerie"
import Contact from "./components/pages/Contact"
import Footer from "./layouts/Footer"


function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route exact path="/home" element={<Home />} />
        <Route exact path="/about" element={<About />} />
        <Route exact path="/menu" element={<Menu />} />
        <Route exact path="/galerie" element={<Galerie />} />
        <Route exact path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
