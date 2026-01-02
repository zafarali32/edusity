import React from 'react'
import './About.css'
import aboutImg from '../../assets/about.jpg'
import playIcon from '../../assets/play-icon.png'

const About = ({setPlayState}) => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={aboutImg} alt="" className='about-img' />
            <img src={playIcon} alt=""  className='play-icon' onClick={()=>{setPlayState(true)}}/>
        </div>
        <div className="about-right">
            <h3>ABOUT UNIVERSITY</h3>
            <h2>Nurturing Tomorrow's Leaders Today</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deserunt praesentium explicabo dolore soluta itaque. Pariatur veniam vero voluptate facere consectetur.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima numquam, aut culpa sequi magnam ipsam ex ipsa ullam facilis suscipit laboriosam, enim molestiae! Corporis, aperiam.</p>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quasi vitae laudantium placeat reprehenderit eius optio, exercitationem cupiditate nulla voluptatibus fugit molestiae consequatur alias delectus neque nobis distinctio quod quam aut?</p>

        </div>
      
    </div>
  )
}

export default About
