import React from 'react'
import { FaBookOpen } from "react-icons/fa";
import { FcBusinessContact } from "react-icons/fc";
import { IoGridOutline } from "react-icons/io5";

const Home = () => {
  return (
    <div className='RR'>
    
     <div className='im'> 
      <img className='hi' src="https://static.vecteezy.com/system/resources/previews/036/437/132/non_2x/illustration-of-books-vector.jpg" alt="" />  

     </div>
      <div className='BB'>
        <h4>welcome to Library</h4><p>your one-stop place to discover,read and explore book</p>
        <button className='YY'>BrowseBook</button><br></br><br></br>
      </div>


    <div className='DD'>
       <div className='XX'><FaBookOpen /></div>
      <div>        
        <h4>Huge collection</h4>
        <div>Thousands of Book for every reader.</div>
      </div>

    <div className='XX'><IoGridOutline /></div>
      <div>
        <h4>All categories</h4>
        <div>Fiction,Non-fiction,Academic and more.</div>
      </div>

      <div className='XX'><FcBusinessContact /></div>
      <div >
        <h4>Always Available</h4>
        <div>Access anytime,anywhere.</div>
      </div>
    </div>
    </div>
  )
}

export default Home
