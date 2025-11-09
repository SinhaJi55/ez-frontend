import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hero from './Component/Hero/Hero'
import Contact from './Component/Contact/Contact'

import { Routes,Route } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
      <div>
        {/* half work needed created 2 pages only as told in assignment */}
     <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/contact" element={<Contact />} />
        
      </Routes>
        </div>
    
  )
}

export default App
