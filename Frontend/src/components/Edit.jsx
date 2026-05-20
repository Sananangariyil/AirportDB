import React, { useEffect, useState } from 'react'
import { Button, Form, Nav } from 'react-bootstrap'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FaHome } from "react-icons/fa";
import axios from 'axios';

function Edit() {
    const [name,setname]=useState();
    const [place,setplace]=useState();
    const [date,setdate]=useState();
    const [time,settime]=useState();
    const [flight,setflight]=useState();
    const [seat,setseat]=useState();
    const navigate=useNavigate();

    const id=useParams().id
  console.log(id);
  
  const fetchdata=async()=>{
    try {
      const result=await axios.get(`http://localhost:5000/getmypassenger/${id}`)
       const myuser=result.data.user;

      setname(myuser.name)
      setplace(myuser.place)
      setdate(myuser.date)
      settime(myuser.time)
      setflight(myuser.flight)
      setseat(myuser.seat)

    } catch (error) {
      console.log(error);
      
    }
  }

  const editdata=async()=>{
    try {
      const body={name,place,date,time,flight,seat}
      const result=await axios.put(`http://localhost:5000/editepassager/${id}`,body)
      console.log(result);
      navigate('/main')
       
    } catch (error) {
      console.log(error);
      
    }
  }

  useEffect(()=>{
    fetchdata()
  },[])
  return (
    <>
    <div>
      <Nav className='navBar bg-warning'>
        <img src="pass.jpeg" className='navlogo' alt="logo"/>
        
        <div className='navRight'>
          <Link to={'/add'}>
          <Button className='btnadd'>AddMore</Button></Link>
          <Link to={'/main'}>
          <FaHome className='navicon'/></Link>
        </div>
      </Nav>
      </div>

      <div className='formdiv'>
        <Form className='box'>
          <label>PASSENGER NAME:</label>
          <input type="text" placeholder='enter the name' value={name}
          onChange={(a)=>setname(a.target.value)}/>

          <label>PLACE:</label>
          <input type="text" placeholder='enter the place' value={place}
          onChange={(a)=>setplace(a.target.value)}/>

          <label>DATE:</label>
          <input type="date" value={date}
          onChange={(a)=>setdate(a.target.value)}/>

          <label>TIME:</label>
          <input type="text" value={time}
          onChange={(a)=>settime(a.target.value)}/>

          <label>FLIGHT:</label>
          <input type="text" placeholder='enter the flight'value={flight}
          onChange={(a)=>setflight(a.target.value)} />

          <label>SEAT:</label>
          <input type="text" placeholder='seat no.' value={seat}
          onChange={(a)=>setseat(a.target.value)}/>

          <Button className='submitbtn'onClick={()=>editdata()}>SUBMIT</Button>
        </Form>
      </div>
    </>
  )
}

export default Edit
