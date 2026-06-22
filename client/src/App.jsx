import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Events from './pages/Events'
import LocationDetails from './pages/LocationDetails'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/locations/:id" element={<LocationDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
