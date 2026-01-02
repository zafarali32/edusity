 import React , {useState} from 'react'
 import Navbar from './Componets/Navbar/Navbar'
 import Hero from './Componets/Hero/Hero'
 import Programs from './Componets/Programs/Programs'
 import Title from './Componets/Title/Title'
 import About from './Componets/About/About'
 import Campus from './Componets/Campus/Campus'
import Testimonials from './Componets/Testimonials/Testimonials'
import Contact from './Componets/Contact us/Contact'
import Footer from './Componets/Footer/Footer'
import VideoPlayer from './Componets/VideoPlayer/VideoPlayer'

 
function App() {
   const [playState, setPlayState] = useState(false);

  return (
    <>
      <Navbar/>
      <Hero/>
      <div className="container">
        <Title subTitle= 'OUR PROGRAM' title='What We Offer'/>
        <Programs/>
        <About  setPlayState={setPlayState}/>
        <Title subTitle= 'Gallery' title='Campus Photo'/>
        <Campus/>
        <Title subTitle= 'TESTIMONIALS' title='What Students Says'/>
        <Testimonials/>
        <Title subTitle= 'Contact Us' title='Get in Touch'/>
        <Contact/>
        <Footer/>
      </div>
      <VideoPlayer playState={playState} setPlayState={setPlayState}/>
    </>
  )
}

export default App
