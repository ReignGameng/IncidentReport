import React from 'react'

import NavHeader from '../components/NavHeader.jsx'
import NavSidebar from '../components/NavSidebar.jsx'

import './AllPages.css'

const HomePage = () => {
  return (
    <div className='page_bg'>
      <NavHeader/>
      <NavSidebar/>
      <div className='bg_logo'></div>
      <div className='page_content'>
        <div className='page_title'>Home Page</div>
      </div>
      
    </div>
  )
}

export default HomePage