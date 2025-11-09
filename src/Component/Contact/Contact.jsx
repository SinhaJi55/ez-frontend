import React, { useState } from "react";
import "./Contact.css";
import { ReactTyped } from "react-typed";
import Navbar from "../Navbar/Navbar";


const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("");


  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };




  
  const handleSubmit = async (e) => {
    e.preventDefault();


  

    try {
      const response = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setStatus("✅ Form Submitted");
        setFormData({ name: "", email: "", phone: "", message: "" }); 
      } else {
        setStatus("❌ Submission failed. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("❌ Something went wrong. Please try again.");
    }
  };

  return (
    <div className="contact">
     <img src="VFilm.png" alt="" className="vfilm" />
      <Navbar></Navbar>
    
      <div className="vector">
        <img src="Footer Vector (1).png" alt="" />
      </div>
      <div className="vector2">
        <img src="Footer Vector.png" alt="" />
      </div>

      <div className="bada-bahii">
        <div className="text">
          <ReactTyped
            strings={[
              "Whether you have an idea, a question, or simply want",
              "to explore how V can work together, V’re just a message away.",
              "Let's catch up over coffee ",
              "Great stories always begin with a good conversation ",
            ]}
            typeSpeed={10}
            backSpeed={10}
            
            loop
           style={{ color: "orangered" }}
              showCursor={false} 
          />
        </div>

        <div className="form-box">
          <form onSubmit={handleSubmit}>
            <h1>Join the Story</h1>
            <p>Ready to bring your vision to life? Let's talk.</p>
            <br />
            <br />
            <div className="area">
              <input
                type="text"
                placeholder="Your name*"
                name="name"
                value={formData.name}
                onChange={handleChange}
                minLength={3}
                required
              />
              <br />
              <input
                type="email"
                placeholder="Your email*"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <br />
              <input
                type="tel"
                placeholder="Your Contact* [10-digit only]"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <br />
              <textarea
                id="message"
                name="message"
                placeholder="Your message*"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button className="btn" type="submit">
              Submit
            </button>

            {status && <p className="status-message">{status}</p>}
          </form>
        </div>

        <div className="last">
          <div>
            <span>vernita@varnanfilms.co.in</span>
          </div>
          <div>
            <span>+91 98736 84567</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
