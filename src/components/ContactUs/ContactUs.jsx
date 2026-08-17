import './ContactUs.css'
import msg_img from '../../assets/msg-icon.png';
import mail_icom from '../../assets/mail-icon.png';
import phone_icom from '../../assets/phone-icon.png';
import location_icom from '../../assets/location-icon.png';
import white_arrow from '../../assets/white-arrow.png';
import { useState } from 'react';
function ContactUs() {
  const [result, setResult] = useState("")

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "c04308e1-6ca7-4853-b8eb-325d9c0845da");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className='contact'>
      <div className="contact-col">
        <h3>Send Us A Message <img src={msg_img} alt="" /></h3>
        <p>Feel free to reach out through contact form or find our contact information below.
           Your feedback, questions, and suggestions are important to us as 
          we strive to provide exceptional service to our university community.</p>
           <ul>
            <li><img src={mail_icom} alt="" /> Contact@aliradwan.com</li>
            <li><img src={phone_icom} alt="" /> +20 100-77-303-81</li>
            <li><img src={location_icom} alt="" /> Mansoura</li>
           </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
          <label>Your Name</label>
          <input type="text" name='name' placeholder='Enter Your Name' required />
          <label>Phone Number</label>
          <input type="tel" name='Phone' placeholder='Enter Your Mobile Number' required />
          <label>Write Your Message Here</label>
          <textarea name="message" rows="6" placeholder='enter your message' required></textarea>
          <button type="submit" className='btn dark-btn'>Submit Now <img src={white_arrow} alt="" /></button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  )
}

export default ContactUs