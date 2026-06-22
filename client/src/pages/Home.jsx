import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllLocations } from '../services/LocationAPI'

function Home() {
  const [locations, setLocations] = useState([])

  useEffect(() => {
    const loadLocations = async () => {
      const data = await getAllLocations()
      setLocations(data)
    }

    loadLocations()
  }, [])

  return (
    <div className="home-page">
      <header className="home-header">
        <h1>Bay Area Student Community Space</h1>
        <p className="intro-text">Connect with fellow students through local study groups, workshops, and social events.</p>
        <Link to="/events" className="nav-link">View All Events</Link>
      </header>

      <div className="content-section">
        <h2 className="section-title">Community Locations</h2>
        <div className="location-grid">
          {locations.map((location) => (
            <Link
              to={`/locations/${location.id}`}
              key={location.id}
              className="location-card"
            >
              <h3>{location.name}</h3>
              <p>{location.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home