import './Packages.css'
import { useNavigate } from "react-router-dom";

export default function Packages() {
    const navigate = useNavigate();
    
    const handleStart = () => {
    navigate("/contact");
  };

  const packages = [
    {
      name: 'Basic Escape',
      price: '1.2 Lakhs',
      features: ['3 Nights Hotel', 'Airport Pickup', 'City Tour', 'etc.']
    },
    {
      name: 'Adventure Trip',
      price: '1.8 Lakhs',
      features: ['5 Nights Resort', 'Island Tour', 'Water Sports', 'etc.']
    },
    {
      name: 'Luxury Vacation',
      price: '3.5 Lakhs',
      features: ['7 Nights Luxury Villa', 'Private Tours', 'Spa & Dining', 'etc.']
    }
  ]

  return (
    <main>
      <section className="page-header">
        <h1>Travel Packages</h1>
      </section>

      <section className="packages">
        {packages.map((pkg, index) => (
          <div key={index} className="package-card">
            <h3>{pkg.name}</h3>
            <p className="price">{pkg.price}</p>
            <ul>
              {pkg.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
            <button className="btn" onClick={handleStart}>Book Now</button>
          </div>
        ))}
      </section>
    </main>
  )
}