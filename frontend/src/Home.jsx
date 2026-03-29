import './Home.css'

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="heroSec">
          <h1>Discover the Beauty of India</h1>
          <p>Your dream tropical vacation starts here</p>
          <a href="/packages" id="btn">Explore Packages</a>
        </div>
      </section>

      <section className="welcome">
        <h2>Welcome to Our Country</h2>
        <p>
          Experience the paradise island of India filled with stunning beaches,
          ancient temples, lush rice terraces, and vibrant culture.
          Let us help you plan the perfect holiday adventure.
        </p>
      </section>

      <section className="highlights">
        <h2>Why Visit India?</h2>
        
        <div className="card-container">
          <div className="card">
            <img src="https://images.unsplash.com/photo-1668262121032-a182faa218ec?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Beaches" />
            <h3>Beautiful Beaches</h3>
            <p>Relax on white sand beaches and watch breathtaking sunsets.</p>
          </div>
          
          <div className="card">
            <img src="https://media.istockphoto.com/id/1164329797/photo/hindu-sadhu-sitting-on-a-boat-overlooking-varanasi-city-architecture-at-sunset.jpg?s=2048x2048&w=is&k=20&c=VqajkMzT7oCw3SI8oS2Lrd9mMtLY4RglBgwupqqjJro=" alt="Temples" />
            <h3>Ancient Temples</h3>
            <p>Explore sacred temples rich with culture and history.</p>
          </div>
          
          <div className="card">
            <img src="https://media.istockphoto.com/id/511119924/photo/tea-plantations-and-river-in-hills-kerala-india.jpg?s=612x612&w=0&k=20&c=pYHem1q8SIdCC7t7pv3s6QM1ZrmU3nkCoSaEQMg8vqg=" alt="Nature" />
            <h3>Nature & Adventure</h3>
            <p>Hike volcanoes, waterfalls, and lush green jungles.</p>
          </div>
          
                   
        </div>
      </section>
    </main>
  )
}
