import { useState } from 'react'
import './Contact.css'
export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    travelFrom: '',
    travelTo: '',
    destination: '',
    travelType: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')
  const [submitError, setSubmitError] = useState(false)

  const handleChange = (e) => {
    setSubmitMessage('');
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fromDate = new Date(formData.travelFrom);
    const toDate = new Date(formData.travelTo);

  if (toDate <= fromDate) {
    setSubmitMessage('Please enter a valid journey date');
    setSubmitError(true);
    return; 
  }
    setIsSubmitting(true);
    setSubmitMessage('');
    setSubmitError(false);
    console.log(formData);
    try {
        const response = await fetch(`${import.meta.env.VITE_BACKEND_LINK}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const res=await response.json()
      console.log(res)
      if (response.ok) {
        setSubmitMessage('Thank you! We will contact you soon.')
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          travelFrom: '',
          travelTo: '',
          destination: '',
          travelType: '',
          message: ''
        });
      } else {
        setSubmitError(true)
        setSubmitMessage('Error getting from server.Please try again.')
      }
    } catch (error) {
      console.error('Error:', error)
      setSubmitError(true)
      setSubmitMessage('Error submitting form. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main>
      <section className="page-header">
        <h1>Contact Us</h1>
        <p>Have a question about visiting India? We would love to help you plan your trip.</p>
      </section>

      <section className="contact-section">
        <div className="contact-info">
          <div className="contact-wrap">
            <h2>Get in Touch</h2>
            <p>Whether you are planning your first visit to India or returning again, our team is here to answer your questions and help you plan the perfect trip.</p>

            <div className="contact-detail">
              <span className="icon">✉</span>
              <div>
                <h4>Email</h4>
                <p>info@countryescape.com</p>
              </div>
            </div>

            <div className="contact-detail">
              <span className="icon">📞</span>
              <div>
                <h4>Phone</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-detail">
              <span className="icon">⏰</span>
              <div>
                <h4>Response Time</h4>
                <p>Within 2 working days</p>
              </div>
            </div>

            <div className="contact-detail">
              <span className="icon">🗺</span>
              <div>
                <h4>Travel Planning</h4>
                <p>Tell us your dates and interests</p>
              </div>
            </div>

            <div className="contactImg-container">
              <img src="https://media.istockphoto.com/id/1164329797/photo/hindu-sadhu-sitting-on-a-boat-overlooking-varanasi-city-architecture-at-sunset.jpg?s=612x612&w=0&k=20&c=LbpIHRo7kGT7dbUr6b6UuD1d6P0yCaKZ2lbqo3TY988=" alt="Travel Planning" className="contact-img" />
              <img src="https://plus.unsplash.com/premium_photo-1697729438401-fcb4ff66d9a8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Travel Planning" className="contact-img" />
            </div>
          </div>

          <div className="form-wrap">
            <h3>Travel Enquiry Form</h3>
            <p className="form-note">Fields marked with <span>*</span> are required.</p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>First Name <span>*</span></label>
                <input 
                  type="text" 
                  name="firstName"
                  placeholder="e.g. Archi" 
                  value={formData.firstName}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className="form-group">
                <label>Last Name <span>*</span></label>
                <input 
                  type="text" 
                  name="lastName"
                  placeholder="e.g. Agrawal" 
                  value={formData.lastName}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className="form-group">
                <label>Email <span>*</span></label>
                <input 
                  type="email" 
                  name="email"
                  placeholder="example@email.com" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="+91 98765 43210" 
                  value={formData.phone}
                  onChange={handleChange}
                  minLength="10" maxLength="10"
                  pattern="[0-9]{10}"
                />
              </div>

              <div className="form-group">
                <label>Travel From <span>*</span></label>
                <input 
                  type="date" 
                  name="travelFrom"
                  value={formData.travelFrom}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  required 
                />
              </div>

              <div className="form-group">
                <label>Travel To <span>*</span></label>
                <input 
                  type="date" 
                  name="travelTo"
                  value={formData.travelTo}
                  onChange={handleChange}
                  min={formData.travelFrom}  
                  required 
                />
              </div>

              <div className="form-group">
                <label>Destination <span>*</span></label>
                <select 
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select destination</option>
                  <option>Delhi</option>
                  <option>Jaipur</option>
                  <option>Goa</option>
                  <option>Kerala</option>
                  <option>Himachal</option>
                  <option>Multiple destinations</option>
                </select>
              </div>

              <div className="form-group">
                <label>Travel Type <span>*</span></label>
                <select 
                  name="travelType"
                  value={formData.travelType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select type</option>
                  <option>Solo</option>
                  <option>Couple</option>
                  <option>Family</option>
                  <option>Group</option>
                  <option>Honeymoon</option>
                </select>
              </div>

              <div className="form-group">
                <label>Your Message <span>*</span></label>
                <textarea 
                  name="message"
                  placeholder="Tell us about your travel plans..." 
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="checkbox">
                <input type="checkbox" required />
                <label>Receive travel tips and updates</label>
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Enquiry'}
              </button>
            </form>
            {submitMessage && (
              <div className={`submit-message ${submitError ? 'error' : 'success'}`}>
                {submitMessage}
              </div>
            )}
          </div>
        </div>
      </section>

      
      <section className="faq">
      
         <h2 className="faq-title">Frequently Asked Questions</h2>
         
         <div className="faq-container">
         
            <div className="faq-card">
              <h4>Do I need a visa to visit India?</h4>
              <p>Many travellers can apply for an Indian e-Visa online before travel.</p>
            </div>
            
            <div className="faq-card">
              <h4>What is the best time to visit India?</h4>
              <p>October to March is usually the best time with pleasant weather.</p>
            </div>
            
            <div className="faq-card">
              <h4>Is travelling in India expensive?</h4>
              <p>India offers options for every budget from budget to luxury travel.</p>
            </div>
            
            <div className="faq-card">
              <h4>How much daily budget should I plan?</h4>
              <p>Budget travellers spend around ₹2000-₹4000 per day on average.</p>
            </div>
         
         </div>
      </section>
    </main>
  )
}
 