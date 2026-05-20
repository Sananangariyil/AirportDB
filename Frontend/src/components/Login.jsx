import React from 'react'
import { Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Login() {
  return (
    <div className='logdiv'>
      <img src="logo.png" alt="" className='logimg'/>
      <Link to={'/main'}>
      <Button className='logbtn'>LOGIN</Button></Link>
    </div>
  )
}

export default Login
