import React from 'react'
import '../Hero/Hero.css';
const Form = () => {
  return (
    <div>
      <div className="form-box">
    <form action="">
        <h1>Join the Story</h1>
        <p>Ready to bring your vision to life? Let's talk.</p>
        <br /><br />
        <div className="area">
            <input type="name" placeholder='Your name*' name="name" required/>
        
        <br />
        <input type="email" required name='email' placeholder='Your email*' />
        <br />

        <input type="tel" required name="tel"  minLength={10} placeholder='Your Contact*'/>
        <br />
         <textarea id="message" name="message" placeholder="Your message*" required></textarea>

        </div>

        <button className='btn'>Submit</button>
     </form>
  </div>
    </div>
  )
}

export default Form
