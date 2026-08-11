import React from 'react'
import Home from './Home'
import AboutUs from './AboutUs'
import Book from './Book'
import './App.css'
import { FaBookOpen } from "react-icons/fa";
import { Route,Routes,Link } from 'react-router-dom'

const App = () => {
  return (
    <div className='UU'>
      <div className='AA'> 

        <div style={{display:'flex',gap:'5px'}}>
          <div><FaBookOpen /></div>
        <div >MyLibrary</div>
        </div>

       <div className='EE'>
        <Link to='/'>Home</Link>
        <Link to='/Book'>Book</Link>
        <Link to='/AboutUs'>AboutUs</Link>
        </div>
      </div><br></br>
      
      <div>
        <Routes>
          <Route path='/'element={<Home></Home>}></Route>
          <Route path='/Book'element={<Book></Book>}></Route>
          <Route path='/AboutUs' element={<AboutUs></AboutUs>}></Route>
        </Routes>
      </div>
    </div>
  )
}

export default App
