import React from 'react'
import { PiBookOpenThin } from "react-icons/pi";
import { FaUserFriends } from "react-icons/fa";
import { RiShieldCheckLine } from "react-icons/ri";
import { FaHeadset } from "react-icons/fa";

const AboutUs = () => {
  return (
    <div>

         <img className='library' src="https://tse1.mm.bing.net/th/id/OIP.79NabYQZUwYKDEsQ92PwjAHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />


        <div className='CC'>
        <b>About MyLibrary</b>
        <div>MyLibrary is a digital library platform that connects readers with a vast collection of books from various genres and categories.</div>
        <div>Our mission is to promote reading and make knowledge accessible to everyone, everywhere.</div>
        </div><br></br><br></br>

        <div className='GG'>
            <div >
            <div className='Book'><PiBookOpenThin /></div>
            <div className='mm'>
                <h4>our collection</h4>
                <div>We offer thousands of books soross multiple categories</div>
                </div>
            </div>
    

        <div>
            <div className='Our' ><FaUserFriends /></div>
            <div className='mm'>
            <h4>our vision</h4>
            <div>To build a community of lifelong readers.</div>
            </div>
        </div>

        <div >
            <div className='Qualityicon' ><RiShieldCheckLine /></div>
            <div className='mm'>
            <h4>Quality&Trust</h4>
            <div>We ensure quality content and a sate reading experience</div>
            </div>
        </div>

        <div >
             <div className='icon'><FaHeadset /></div>
            <div className='mm'>           
            <h4>24/7SUpport</h4>
            <div>We are here to help you anytime, anywhere</div>
            </div>
        </div>
    </div>
    </div>

  )
}

export default AboutUs
