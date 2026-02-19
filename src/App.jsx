import React from 'react'
import Homepage from './components/Homepage'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Stories from './components/nav_components/Stories'
import Support from './components/nav_components/Support'
import About from './components/nav_components/About'
import EvLocation from './components/nav_components/EvLocation'
import Products from './components/nav_components/Products'
const App = () => {
  return (
    <div>
     <Routes>

     <Route path="/" element={<Homepage/>} /> 
     <Route path="/evlocations" element={<EvLocation/>}/>
     <Route path="/products" element={<Products/>}/>
     <Route path="/about" element={<About/>}/> 
     <Route path="/stories" element={<Stories/>}/>
     <Route path="/support" element={<Support/>}/>
     
     </Routes>
    </div>
  )
}

export default App
