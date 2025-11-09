import React, { useState } from "react";
import "./Hero.css";
import Navbar from "../Navbar/Navbar";

import {Routes,Route, Link} from 'react-router-dom';
import Contact from "../Contact/Contact";


const Hero = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  return (
    <div className="hero">
      <img src="VFilm.png" alt="" className="vfilm" />
    <Navbar></Navbar>
   
      <div className="images">
        <div className="img1">
          <img src="/VFilm.png" alt="" />
        </div>
      </div>

      <div className="box1">
        <span className="span1">Varnan is where stories find</span>
        <span className="span2">their voice and form</span>
      </div>

      <div className="box2"></div>

      <div className="t">
        <span>Since 2009, V've been telling stories — stories of people,</span>
        <span>their journeys, and the places that shape them.</span>
        <span>Some begin in polished boardrooms, others in humble</span>
        <span>&nbsp;village squares. But every story starts the same way — by</span>
        <span>listening with intention. V believes it takes trust, patience,</span>
        <span>and an eye for the unseen to capture what truly matters.</span>
        <span>V doesn't just tell stories — V honors them.</span>
      </div>

      <div className="bottom"></div>
    </div>
  );
};

export default Hero;
