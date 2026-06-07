import React from 'react'
import './NavHeader.css'

const NavHeader = () => {
  return (
    <div className='header'>
      <div className='header_content'>
        <div className='search_container'>
          <input/>
          <button></button>  
        </div>
        <div className='button_container'>
          <button className='message'></button>
          <button className='notification'></button>
          <button className='profile'></button>
        </div>
      </div>
    </div>
  )
}

export default NavHeader