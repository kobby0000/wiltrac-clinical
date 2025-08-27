import React,
{ useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import Layout from './layout/Layout'
import {
  Home,
  About,
  Gallery,
  Services,
  Contact,
  Team,
  ErrorPage,
  Policy,
  Terms
} from './pages/index'



const App = () => {

  return (
    <>

      <div className='app'>
         
        <Routes >
          <Route path='/' element={<Layout />} >
          <Route index element={<Home />} />
          <Route path='/about-us' element={<About />} />
          <Route path='/services' element={<Services />} />
          <Route path='/gallery' element={<Gallery />} />
          <Route path='/our-team' element={<Team/>} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path='/terms&conditions' element={<Terms/>} />
          <Route path="/privacy-policy" element={<Policy />} />
          <Route path='*' element={<ErrorPage />} />
          </Route>
        </Routes>
      </div>
    </>
  )
}

export default App