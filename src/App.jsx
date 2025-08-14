import React,
{ useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import Layout from './layout/Layout'
import {
  Home,
  About,
  Testimonials,
  Services,
  Contact,
  ErrorPage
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
          <Route path='/testimonials' element={<Testimonials />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path='*' element={<ErrorPage />} />
          </Route>
        </Routes>
      </div>
    </>
  )
}

export default App