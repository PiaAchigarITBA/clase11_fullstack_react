import './App.css'
import VariablesDeEstado from './components/UseState_diapo40'
import RederizadoCondicional from './components/RederizadoCondicional'

const MascotaCard = ({nombre, img, key}) => { 
  return (
      <div id={key} className="mascota-card">
        <img src={img} alt={nombre}/>
        <p>Nombre: {nombre}</p>
      </div>
  )
}

function App() {
    const mascotas = [
    {
      nombre: "Tito",
      img: "https://media.gettyimages.com/id/1322178292/es/foto/cute-goldendoodle-resting-in-dog-bed-while-enjoying-sunlight-by-the-window.webp?s=1024x1024&w=gi&k=20&c=3kCT8Wvcn8Gdch6vhbFBlFfAnoVl2CH3U7olN1Hee-I=",
    },
    {
      nombre: "Pipe",
      img: "https://media.istockphoto.com/id/1252455620/es/foto/golden-retriever-dog.jpg?s=1024x1024&w=is&k=20&c=V2vblqeomm4VHrzmPjNGqTTCBmJVKtJ7Y0K-O_2sbt0=",
    },
    {
      nombre: "Michi",
      img: "https://media.gettyimages.com/id/1535014050/es/foto/bengal-cat-lying-on-sofa-and-smiling.webp?s=612x612&w=gi&k=20&c=4RpFJ04PJjgxc8hkY3T2kdDryqNmGtPe67vCJtUso40=",
    },
    {
      nombre: "Tito",
      img: "https://media.gettyimages.com/id/1322178292/es/foto/cute-goldendoodle-resting-in-dog-bed-while-enjoying-sunlight-by-the-window.webp?s=1024x1024&w=gi&k=20&c=3kCT8Wvcn8Gdch6vhbFBlFfAnoVl2CH3U7olN1Hee-I=",
    },
        {
      nombre: "Tito",
      img: "https://media.gettyimages.com/id/1322178292/es/foto/cute-goldendoodle-resting-in-dog-bed-while-enjoying-sunlight-by-the-window.webp?s=1024x1024&w=gi&k=20&c=3kCT8Wvcn8Gdch6vhbFBlFfAnoVl2CH3U7olN1Hee-I=",
    },
        {
      nombre: "Tito",
      img: "https://media.gettyimages.com/id/1322178292/es/foto/cute-goldendoodle-resting-in-dog-bed-while-enjoying-sunlight-by-the-window.webp?s=1024x1024&w=gi&k=20&c=3kCT8Wvcn8Gdch6vhbFBlFfAnoVl2CH3U7olN1Hee-I=",
    },
    {
      nombre: "Tito",
      img: "https://media.gettyimages.com/id/1322178292/es/foto/cute-goldendoodle-resting-in-dog-bed-while-enjoying-sunlight-by-the-window.webp?s=1024x1024&w=gi&k=20&c=3kCT8Wvcn8Gdch6vhbFBlFfAnoVl2CH3U7olN1Hee-I=",
    },
  ]

  return (
    <>
      <h2>Mascotas</h2>
      <div className='mascotas-grid'>
        {
          mascotas.map(({nombre, img}, key) => (
            <MascotaCard nombre={nombre} img={img} key={key}/>
          )  
        )}
     </div>
      <VariablesDeEstado/>
      <RederizadoCondicional/>
    </>
    
  )
}

export default App
