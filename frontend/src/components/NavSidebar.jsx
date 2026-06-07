import React, { useState } from 'react'
import { Link } from 'react-router'
import './NavSidebar.css';

import ArrowUp from '../assets/Icon_ArrowUp.png'
import ArrowDown from '../assets/Icon_ArrowDown.png'
import ArrowLeft from '../assets/Icon_ArrowLeft.png'
import ArrowRight from '../assets/Icon_ArrowRIght.png'

import items from "./NavSidebarData.json"
import NavSidebarItems from './NavSidebarItems.jsx'


const NavSidebar = () => {
  const [openHamburger, setopenHamburger] = useState(false); {/* nadagdag */}

  return (
    <div className={openHamburger ? "sidebar hamburger_open" : "sidebar"}> {/* nadagdag */}
      <div className='sidebar_content'>
        <div className='logo_container'>
          <button className='logo1'></button>
          <button className='logo2'></button>
          <button className='logo3'></button>
        </div>
        
        {/* nadagdag start*/}
        <div className='sidebar_item'>
          { items.map((item, index) => <NavSidebarItems key={index} item={item} />) }
          <div className='sidebar_outline'></div>
        </div>
      </div>

      <div className='sidebar_hamburger'>
        <button onClick={() => setopenHamburger(!openHamburger)}></button>
        <img src={ArrowRight} onClick={() => setopenHamburger(!openHamburger)}></img>
      </div>
      {/* end */}
    </div>
  )
}

export default NavSidebar