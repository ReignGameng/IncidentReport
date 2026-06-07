import React from 'react'

import footertext from '../assets/LogIn_FooterText.png'

import './Footer.css'

const Footer = () => {
  return (
    <div className='footer'>
        <div className='footer_outline'></div>
        <div className='footer_content'>
            <div className='footer_logo'>
                <button className='logo1'></button>
                <button className='logo2'></button>
                <button className='logo3'></button>
            </div>
            <div className='logincontacts'>
                <div>Phone Number : 09563692258</div>
                <div>Gmail : ABG@gmail.com</div>
                <div>Facebook : ABC</div>
            </div>
            <div className='footer_baybayin'/>
        </div>
    </div>
  )
}

export default Footer