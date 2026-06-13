import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Home, Members, Events, Gallery, About } from './routes'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/members" element={<Members />} />
        <Route path="/events" element={<Events />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  )
}

export default App
