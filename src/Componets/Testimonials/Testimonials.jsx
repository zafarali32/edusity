import React, { useRef } from 'react'
import './Testimonials.css'
import nextIcon from '../../assets/left-arrow.png'
import backIcon from '../../assets/right-arrow.png'
import user1 from '../../assets/user-1.jpg'
// import user2 from '../../assets/user-2.jpg'
import user3 from '../../assets/user-3.jpg'
import user4 from '../../assets/user-4.jpg'




const Testimonials = () => {

    const slider = useRef();
        let tx = 0;

    const slideForward = ()=>{
        if(tx > -50){
            tx -=25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
    }
    const slideBackward = ()=>{
            if(tx < 0){
            tx +=25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
    }

  return (
    <div className='Testimonials'>
        <img src={backIcon} alt="" className='nextIcon' onClick={slideForward} />
        <img src={nextIcon} alt="" className='backIcon' onClick={slideBackward} />
        <div className="slider">
            <ul ref={slider}>
                <li>
                    <div className="slide">
                        <div className="userInfo">
                            <img src={user1} alt="" />
                            <div>
                                <h3>Katrina Kaif</h3>
                                <span>Edusity, USA</span>
                            </div>
                        </div>
                        <p>Chossing to purpsue my degree at Edusity was one of the best descisions i've made. The Supportive community, state-of-the-art facilities,and comitment to academic excellence have truly exceeded my expectations.</p>
                    </div>    
                </li>
                <li>
                    <div className="slide">
                        <div className="userInfo">
                            <img src={user4} alt="" />
                            <div>
                                <h3>Wiiliam Jack</h3>
                                <span>Edusity, USA</span>
                            </div>
                        </div>
                        <p>Chossing  to purpsue my degree at Edusity was one of the best descisions i've made. The Supportive community, state-of-the-art facilities,and comitment to academic excellence have truly exceeded my expectations.</p>
                    </div>    
                </li>
                <li>
                    <div className="slide">
                        <div className="userInfo">
                            <img src={user3} alt="" />
                            <div>
                                <h3>Fernandas Maria</h3>
                                <span>Edusity, USA</span>
                            </div>
                        </div>
                        <p>Chossing to purpsue my degree at Edusity was one of the best descisions i've made. The Supportive community, state-of-the-art facilities,and comitment to academic excellence have truly exceeded my expectations.</p>
                    </div>    
                </li>
                <li>
                    <div className="slide">
                        <div className="userInfo">
                            <img src={user4} alt="" />
                            <div>
                                <h3>Wiiliam Clark</h3>
                                <span>Edusity, USA</span>
                            </div>
                        </div>
                        <p>Chossing to purpsue my degree at Edusity was one of the best descisions i've made. The Supportive community, state-of-the-art facilities,and comitment to academic excellence have truly exceeded my expectations.</p>
                    </div>    
                </li>
            </ul>

        </div>
        
    </div>
  )
}

export default Testimonials
