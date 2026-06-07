import React from 'react'

import Footer from '../components/Footer.jsx'

const Register = () => {
  return (
    <div className='page_bg'>
      <div className='bg_header'></div>
      <div className='bg_logo'></div>

      <div className='form_content'>
        <form>
          <h2>Register</h2>
          <label>First Name</label>
          <input 
            type='text'
            placeholder='enter First Name'/>
          <br/>
          <label>Middle Name</label>
          <input 
            type='text'
            placeholder='enter Middle Name'/>
          <br/>
          <label>Last Name</label>
          <input 
            type='text'
            placeholder='enter Last Name'/>
          <br/>
          <label>Date of Birth</label>
          <input 
            type='Date'
            placeholder='enter Date of Birth'/>
          <br/>
          <label>Contact Number</label>
          <input 
            type='text'
            placeholder='enter Contact Number'/>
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
          <label>Confirm Password</label>
          <input 
            type='password'
            placeholder='enter Confirm Password'/>
          <br/>

          <div className='form_button one'>
            <button type='submit'> Submit </button>
          </div>
        </form>

        <div className='x_divider'></div>
        <div className='accountquestion'> Already have an account? | <a href='/LogIn'>Log In</a> </div>
      </div>

      <Footer/>
    </div>
  )
}

export default Register