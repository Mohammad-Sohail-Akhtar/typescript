import React from 'react'
// import LocalForm from './components/LocalForm'
import { Route, Routes } from 'react-router-dom'
import LocalForm from './components/LocalForm'
import Fetch from './components/Fetch'
import Receip from './components/Receip'
import Navbar from './components/Navbar'

const App = () => {

  // const router = c

  return (
    <>
     {/* <LocalForm/>  */}
     <Navbar/>
     <Routes>
      <Route path='/' element={<LocalForm />}/>
      <Route path='/second' element={<Fetch />}/>
      <Route path='/recipe' element={<Receip />}/>
     </Routes>
    </>
  )
}

export default App
