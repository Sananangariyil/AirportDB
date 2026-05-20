import { Button, Card, Nav } from 'react-bootstrap';
import React, { useEffect, useState } from 'react'
import { FaHome } from "react-icons/fa";
import './Table.css'
import { Link } from 'react-router-dom';
import axios from 'axios';

function Ticket() {

  const [registration, setRegistration] = useState([])

  const fetchData = async () => {
    try {
      const result = await axios.get('http://localhost:5000/getallpassanger')
      console.log(result.data.data);
      
      setRegistration(result.data.data)
    } catch (error) {
      console.log(error)
    }
  }


  const deletedata=async(id)=>{
    try {
      console.log(id,'iidd');
      const result=await axios.delete(`http://localhost:5000/deletepassanger/${id}`)
      console.log(result);
      fetchData()

    } catch (error) {
      console.log(error);
      
    }
  }

  useEffect(()=>{
    fetchData()
  },[])

  return (
    <> 
      <div>
        <Nav className='navBar bg-warning'>
          <img src="pass.jpeg" className='navlogo' alt="logo"/>
          
          <div className='navRight'>
            <Link to={'/add'}>
              <Button className='btnadd'>AddMore</Button>
            </Link>

            <Link to={'/'}>
              <FaHome className='navicon'/>
            </Link>
          </div>
        </Nav>
      </div>

      <div className='cardContainer'>
        {registration.map((pass, index)=>(
          
          <Card className='ticketCard' key={pass._id}>
            <Card.Body>

              <Card.Title className='title'>Passenger</Card.Title>

              <p><b>No:</b> {index + 1}</p>
              <p><b>Name:</b> {pass.name}</p>
              <p><b>Place:</b> {pass.place}</p>
              <p><b>Date:</b> {pass.date}</p>
              <p><b>Time:</b> {pass.time}</p>
              <p><b>Flight:</b> {pass.flight}</p>
              <p><b>Seat:</b> {pass.seat}</p>

              <div className='cardButtons'>
                <Link to={`/edit/${pass._id}`}>
                  <Button variant="success">EDIT</Button>
                </Link>
                <Button variant="danger" onClick={()=>deletedata(pass._id)}>DELETE</Button>
              </div>

            </Card.Body>
          </Card>

        ))}
      </div>
    </>
  )
}

export default Ticket



{/* <div className='table'>
  <Table striped bordered hover className='tablehead'>
    <thead>
      <tr>
        <th>No.</th>
        <th>PASSENGER NAME</th>
        <th>PLACE</th>
        <th>DATE</th>
        <th>TIME</th>
        <th>FLIGHT</th>
        <th>SEAT</th>
        <th>EDIT</th>
        <th>DELETE</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td><Button variant="primary" >EDIT</Button></td>
        <td><Button variant="danger">DELETE</Button></td>
      </tr>
    </tbody>
  </Table>
</div> */}