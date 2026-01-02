import React from 'react'
import './Programs.css'
import program1 from "../../assets/program-1.jpg"
import program2 from "../../assets/program-2.jpg"
import program3 from "../../assets/program-3.jpg"
import Icon1 from '../../assets/icon1.png'
import Icon2 from '../../assets/icon2.png'
import Icon3 from '../../assets/icon3.png'




const Programs = () => {
  return (
    <div className='programs'>
        <div className="program">
            <img src={program1} alt="" />
            <div className="caption">
                <img src={Icon1} alt="" />
                <p>Graduation Degree</p>
            </div>
        </div>
         <div className="program">
            <img src={program2} alt="" />
            <div className="caption">
                <img src={Icon2} alt="" />
                <p>Master Degree</p>
            </div>
        </div>
        <div className="program">
            <img src={program3} alt="" />
            <div className="caption">
                <img src={Icon3} alt="" />
                <p>Pre-Graduation Degree</p>
            </div>
        </div>
      
    </div>
  )
}

export default Programs
