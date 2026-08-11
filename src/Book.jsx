import React from 'react'
import { CiHeart } from "react-icons/ci";
import { GiShoppingCart } from "react-icons/gi";

const Book = () => {
  return (
    <div className='HH'>
    
      <div >
        <img  className='the' src="https://images-na.ssl-images-amazon.com/images/I/71aFt4%2BOTOL.jpg" alt="" />
        <h4>The Alchemist</h4><p>Paulo coelho</p><br></br>
       
        <div style={{display:'flex',gap:'3px'}}>
                <div className='bb'><GiShoppingCart /></div>
                <button className='YY'>Add to Cart</button>
                </div><br></br><br></br>

        <div className='JJ' style={{display:'flex',gap:'3px'}}>
          <div className='bb'><CiHeart /></div>
        <button className='JJ'>insterested</button>
      </div>
      </div>

      <div >
        <img className='Atomicimage' src="https://gpu.id/data-gpu/images/img-book/94864/625221008.jpg" alt="" />
        <h4>Atomic Habits</h4><p>james Clear</p><br></br>

        <div style={{display:'flex',gap:'3px'}}>
          <div className='bb'><GiShoppingCart /></div>
        <button className='YY'>Add to Cart</button>
         </div><br></br><br></br>
        
        <div className='JJ' style={{display:'flex',gap:'3px'}}>
        <div className='bb'><CiHeart /></div>
         <button className='JJ'>insterested</button>
         </div>
      </div>

      <div >
        <img className='Power' src="https://bigmanifestation.com/wp-content/uploads/2025/01/The-Power-of-Your-Subconscious-Mind_Eng.jpg" alt="" />

        <h4 className='ee'> the ower of your Subccious Mind aseph Murphy </h4><p>joseph Murphy</p>

      <div style={{display:'flex',gap:'3px'}}>
            <div className='bb' style={{marginLeft:'70px'}}><GiShoppingCart /></div>

       <div style={{marginLeft:'70px'}}>
        <button className='YY'>Add to Cart</button>
       </div>

        </div><br></br><br></br>

        <div className='JJ' style={{display:'flex',gap:'3px'}}>
          <div className='bb' style={{marginLeft:'70px'}}><CiHeart /></div>

         <div style={{marginLeft:'70px'}}><button className='JJ'>insterested</button>
         </div>
       
        </div>
      </div>

      <div>

      <img  className=' Dadimage' src="https://tse1.mm.bing.net/th/id/OIP.56iQvX5QK9m-2BHlRBAq7gHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />

        <h4>Rich Dad poor Dad  </h4><p>Robert.T.Kiyosaki</p><br></br>

        <div style={{display:'flex',gap:'3px'}}>
          <div className='bb'><GiShoppingCart /></div>
        <button className='YY'>Add to Cart</button>
         </div><br></br><br></br>

         <div  className='JJ' style={{display:'flex',gap:'3px'}}>
          <div className='bb'><CiHeart /></div>
          <button className='JJ'>insterested</button>
        </div>
      </div>
    </div>
  )
}

export default Book
