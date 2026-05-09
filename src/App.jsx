import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Router, Routes } from 'react-router-dom'
import { Navbar } from 'react-bootstrap'
import Employee from './components/Employee'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route path="/emp" element={<Employee/>}/>
    </Routes>
    </>
  )
}

export default App
