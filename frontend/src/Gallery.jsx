import './Gallery.css'

export default function Gallery() {
  const images = [
    'https://media.istockphoto.com/id/1500842717/photo/portrait-of-happy-indian-family-sitting-together-on-a-bench-in-a-park-asian-senior-and-young.jpg?s=612x612&w=0&k=20&c=y3Vw56yClpZWOTTEKlf8CXgz56Zxm_SsldAnkKMrbGk=',
    'https://media.istockphoto.com/id/952716620/photo/happy-smiling-woman-looks-out-from-window-traveling-by-train-on-most-picturesque-train-road-in.jpg?s=612x612&w=0&k=20&c=UDm48ZaBsua2eribAC2fyvOjeHJZeUE0DwCUnfcVbxE=',
    'https://images.unsplash.com/photo-1667413434823-67567eca6150?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBlb3BsZSUyMGVuam95JTIwaW5kaWF8ZW58MHx8MHx8fDA%3D',
    'https://images.unsplash.com/photo-1650041769702-e841d61f6c19?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1667197894840-00238887e15b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHBlb3BsZSUyMGVuam95JTIwdHJhdmVsJTIwaW5kaWF8ZW58MHx8MHx8fDA%3D',
    'https://images.unsplash.com/photo-1661534423649-e22416afd7e2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fHBlb3BsZSUyMGVuam95JTIwdHJhdmVsJTIwaW5kaWF8ZW58MHx8MHx8fDA%3D',
    'https://media.istockphoto.com/id/1140611116/photo/excited-to-travel.webp?a=1&b=1&s=612x612&w=0&k=20&c=xbxxUPsJHd4SmrMWZYzxi6z6LoRcCWf_opKJ5PfDJCQ=',
    'https://images.unsplash.com/photo-1667197894840-00238887e15b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHBlb3BsZSUyMGVuam95JTIwdHJhdmVsJTIwaW5kaWF8ZW58MHx8MHx8fDA%3D',
    'https://media.istockphoto.com/id/2244288786/photo/senior-travel-experiences.jpg?s=612x612&w=0&k=20&c=fAPGYysJzrz4W-5On5kPehrk2IOFkYxdYXWwDCYMmTw=',
    'https://media.istockphoto.com/id/1046313926/photo/indian-bikers-travel-on-national-highway-with-scenic-landscape-at-ladakh-india.jpg?s=612x612&w=0&k=20&c=WjPBCZMD93SFckiZq7b3QdVhgpTkp19QLiuWANT4NuI=',
    'https://media.istockphoto.com/id/1463697126/photo/happy-indian-couple-sitting-with-his-little-girl-on-tree-branch-at-garden.jpg?s=612x612&w=0&k=20&c=biGaOPkg9U-RUD4nbQNZcU4PjxerMueLmhVp3Ufsw2Q=',
    'https://media.istockphoto.com/id/1145064928/photo/tourist-riding-camel-in-desert.jpg?s=612x612&w=0&k=20&c=zZpS5SxgBNFhI5kb-oBnf2CL4RyBcRKgCGrImtKs7dw='
  ]

  return (
    <main>
      <section className="page-header">
        <h1>Travel Gallery</h1>
      </section>

      <section className="gallery">
        {images.map((image, index) => (
          <div key={index} className="gallery-card" style={{backgroundImage: `url('${image}')`}}></div>
        ))}
      </section>
    </main>
  )
}