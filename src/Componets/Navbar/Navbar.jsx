import React, { useState , useEffect} from 'react'
import './Navbar.css'
import { Link } from 'react-scroll';
import menu from '../../assets/menu-bar.png'

function Navbar() {

  const [sticky, setSticky] = useState(false);
  useEffect(() => {
  window.addEventListener('scroll', ()=>{
      window.scrollY > 755 ? setSticky(true) : setSticky(false) 
  })
  }, [])

  const [mobMenu, setMobMenu] = useState(false);

  const toggleMenu = ()=>{
    mobMenu? setMobMenu(false) : setMobMenu(true);
  }
  

  return (
    <div>
        <nav className={`container ${sticky? 'dark-nav' : '' }`}>
            <h2>Salar<span>Zai</span></h2>
            <ul className={mobMenu? '' : 'hideMobMenu'}>
                <li><Link to='hero' smooth={true} offset={0} duration={600} onClick={toggleMenu}>Home</Link></li>
                <li><Link to='programs' smooth={true} offset={-260} duration={600} onClick={toggleMenu}>Program</Link></li>
                <li><Link to='about' smooth={true} offset={-260} duration={600}onClick={toggleMenu} >About us</Link></li>
                <li><Link to='campus' smooth={true} offset={-260} duration={600} onClick={toggleMenu}>Campus</Link></li>
                <li><Link to='Testimonials' smooth={true} offset={-260} duration={600} onClick={toggleMenu}>Testimonials</Link></li>
                <li><Link to='contact' smooth={true} offset={-260} duration={600} className='btn' onClick={toggleMenu}>Contact us</Link></li>
            </ul>
            <img src={menu} alt="" className='menuIcon' onClick={toggleMenu} />
        </nav>
    </div>
  )
}

export default Navbar