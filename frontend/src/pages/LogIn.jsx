import React from 'react'

import Footer from '../components/Footer.jsx'

const LogIn = () => {
  return (
    <div className='page_bg'>
      <div className='bg_header'></div>
      <div className='bg_logo'></div>

      <div className='form_content'>
        <form>
          <h2>Log In</h2>
          <label>Email</label>
          <input 
            type='text'
            placeholder='enter Email'/>
          <br/>
          <label>Username</label>
          <input 
            type='text'
            placeholder='enter Username'/>
          <br/>
          <label>Password</label>
          <input 
            type='password'
            placeholder='enter Password'/>
          <br/>
          <div className='form_button one'>
            <button type='submit'> Submit </button>
          </div>
        </form>

        <div className='x_divider'></div>
        <div className='accountquestion'> Need a Account? | <a href='/Register'>Register</a> </div>
      </div>

      <Footer/>
    </div>
  )
}

export default LogIn