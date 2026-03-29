import './Destinations.css'

export default function Destinations() {
  const destinations = [
    {
      name: 'Rajasthan',
      packages: '40+ packages',
      image: 'https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?w=600&auto=format&fit=crop&q=60'
    },
    {
      name: 'Gujarat',
      packages: '35+ packages',
      image: 'https://media.istockphoto.com/id/486811554/photo/akshardham-temple-at-new-delhi-india-cngltrv1109.webp?a=1&b=1&s=612x612&w=0&k=20&c=dpT5CScmdVuRG3FNmP5pjvVjteQDDz_KyhXOlMpwNkg='
    },
    {
      name: 'Maharashtra',
      packages: '50+ packages',
      image: 'https://media.istockphoto.com/id/1226700711/photo/rajgad-a-famous-and-ancient-fort-in-maharashtra-built-by-king-shivaji-near-pune.webp?a=1&b=1&s=612x612&w=0&k=20&c=74L0GD29wyrJ65axrT-2njW-EQOjFxXKN23qyahsM9I='
    },
    {
      name: 'Ladakh',
      packages: '25+ packages',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&auto=format&fit=crop&q=60'
    },
    {
      name: 'Kerala',
      packages: '40+ packages',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&auto=format&fit=crop&q=60'
    },
    {
      name: 'Goa',
      packages: '45+ packages',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&auto=format&fit=crop&q=60'
    },
    {
      name: 'Manali',
      packages: '60+ packages',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&auto=format&fit=crop&q=60'
    },
    {
      name: 'Kashmir',
      packages: '80+ packages',
      image: 'https://images.unsplash.com/photo-1708069785642-50303f9e01a3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8a2FzaG1pciUyMGltYWdlfGVufDB8fDB8fHww'
    }
  ]

  return (
    <main>
      <section className="page-header">
        <h1>Travel Destinations</h1>
      </section>

      <section className="destination">
        {destinations.map((dest, index) => (
          <div 
            key={index}
            className="destination-card" 
            style={{backgroundImage: `url('${dest.image}')`}}
          >
            <h3>{dest.name}</h3>
            <p>{dest.packages}</p>
          </div>
        ))}
      </section>
    </main>
  )
}