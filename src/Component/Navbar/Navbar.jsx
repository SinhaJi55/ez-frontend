import React from "react";
import { Link } from "react-router-dom";
import "./Nav.css";
import { useState } from "react";
const Navbar = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };
  const handleClick = () => {
 window.open(
      "https://mail.google.com/mail/?view=cm&fs=1&to=ritiksinha863@example.com",
      "_blank"
    );
};

  return (
    <div>
      <div className="top">
        <button className="icon-button animated-btn" onClick={toggleNav}>
          <img src={isNavOpen ? "/cross.jpg" : "/Frame 1.png"} />
        </button>
      </div>

      <div className={`navbar ${isNavOpen ? "navbar-open" : ""}`}>
        <button className="close-btn" onClick={toggleNav}  type="button"  >
             
        </button>
        <nav>
          <ul className="options">
            <li>
              <Link to="/">Home</Link>
            </li>
            
           
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <button  onClick={handleClick} className="bounce" >Lets Talk</button>
            </li>
          </ul>
        </nav>
      </div>

    
      {isNavOpen && <div className="overlay" onClick={toggleNav}></div>}
    </div>
  );
};

export default Navbar;
