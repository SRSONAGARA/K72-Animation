import React, { useContext } from 'react'
import Navbar from './components/navigation/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Projects from './pages/Projects'
import FullScreenNavbar from './components/navigation/FullScreenNavbar'

const App = () => {
  return (
    <div className='overflow-x-hidden'>
      <Navbar />
      <FullScreenNavbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/agence' element={<Agence />} />
        <Route path='/projects' element={<Projects />} />
      </Routes>

    </div>
  )
}

export default App