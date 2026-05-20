import React, { useState } from 'react'
import axios from 'axios';
import { Button, Form, Nav } from 'react-bootstrap'
import { FaHome } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';

function Addmore() {
  const [name,setname]=useState();
  const [place,setplace]=useState();
  const [date,setdate]=useState();
  const [time,settime]=useState();
  const [flight,setflight]=useState();
  const [seat,setseat]=useState();
  const navigate=useNavigate()

  const addpassenger=async(event)=>{
    event.preventDefault()
  const body={name,place,date,time,flight,seat}
  console.log(body);
  

  try {
    const result=await axios.post("http://localhost:5000/addpassenger",body)
    console.log(result);
    navigate("/main")
    
  } catch (error) {
    console.log(error);
    
  }
}
  return (
    <>
      <Nav className='navBar bg-warning'>
        <img src="pass.jpeg" className='navlogo' alt="logo"/>

        <div className='navRight'>
          {/* <Button className='btnadd'>AddMore</Button> */}
          <Link to={'/main'}>
          <FaHome className='navicon'/></Link>
        </div>
      </Nav>

      <div className='formdiv'>
        <Form className='box' onSubmit={addpassenger}>
          <label>PASSENGER NAME:</label>
          <input type="text" placeholder='enter the name'
          onChange={(a)=>setname(a.target.value)}/>

          <label>PLACE:</label>
          <input type="text" placeholder='enter the place'
          onChange={(a)=>setplace(a.target.value)}/>

          <label>DATE:</label>
          <input type="date"
          onChange={(a)=>setdate(a.target.value)}/>

          <label>TIME:</label>
          <input type="text"
          onChange={(a)=>settime(a.target.value)}/>

          <label>FLIGHT:</label>
          <input type="text" placeholder='enter the flight' 
          onChange={(a)=>setflight(a.target.value)}/>

          <label>SEAT:</label>
          <input type="text" placeholder='seat no.'
          onChange={(a)=>setseat(a.target.value)}/>

          <Button className='submitbtn' type='sumit'>SUBMIT</Button>
        </Form>
      </div>
    </>
  )
}

export default Addmore