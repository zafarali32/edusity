import React from 'react'
import './Contact.css'
import msg from '../../assets/message.png'
import email from '../../assets/email.png'
import call from '../../assets/call.png'
import location from '../../assets/location.png'

const Contact = () => {
     const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "a6264083-6ff5-4629-bd69-e4d28c89632a");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    }).then((res)=>res.json());

    if (res.success) {
      console.log("sucess",res);
      setResult(res.message);
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(res.message);
    }
  };


  return (
    <div className='contact'>
        <div className="contactCol">
            <h3>Send us a message <img src={msg} alt="" /></h3>
            <p>Feel free to reach out through contact from or find our contact information below. Your feedback, question, and suggestions are important to us as we strive to provide exceptional service to our university community.</p>
            <ul>
                <li><img src={email} alt="" />Zafarsalar22@gmail.com</li>
                <li><img src={call} alt="" />+1 123-45-7890</li>
                <li><img src={location} alt="" />45 New Haji Camp, KPK Bunir <br /> NA 2139, United KPK </li>
            </ul>
        </div>
        <div className="contactCol">
            <form onSubmit={onSubmit}>
                <label>Your Name </label>
                <input type="text" name='name' placeholder='Enter Your Name ' required/>
                <label>Phone Number</label>
                <input type="tel"  name='phone' placeholder='Enter Your Mob Number' required/>
                <label>Write your message here</label>
                <textarea name="messsage" rows="6" placeholder='Enter Your Message' required></textarea>
                <button type='submit' className='btn darkBtn'>Submit Now</button>
            </form>
            <span>{result}</span>
        </div>
        
    </div>
  )
}

export default Contact
