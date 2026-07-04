import { useState } from 'react'
import './App.css'

import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Level1 from './pages/Level1'
import Level2 from './pages/Level2'
import Level3 from './pages/Level3'
import LastAct from './pages/LastAct'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/level1' element={<Level1/>}/>
        <Route path='/thesecondlevelmeowdontguessurlsnow' element={<Level2/>}/>
        <Route path='/iknowaspot' element={<Level3/>} />
        <Route path='/thesecretsikept' element={<LastAct/>} />
      </Routes>
    </>
  )
}

export default App