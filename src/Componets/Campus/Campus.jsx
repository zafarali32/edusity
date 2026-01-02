import React from 'react'
import './Campus.css'
import gallery1 from '../../assets/gallery-1.jpg'
import gallery2 from '../../assets/gallery-2.jpg'
import gallery3 from '../../assets/gallery-3.jpg'
import gallery4 from '../../assets/gallery-4.jpg'
import arrow from '../../assets/arrow.png'



const Campus = () => {
  return (
    <div>
        <div className="campus">
            <div className="gallery">
                <img src={gallery1} alt="" />
                <img src={gallery2} alt="" />
                <img src={gallery3} alt="" />
                <img src={gallery4} alt="" />
            </div>
            <button className='btn darkBtn'  >See More here <img src={arrow} alt="" id='arrowIcon' /></button>
        </div>
        
    </div>
  )
}

export default Campus
