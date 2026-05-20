import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Ticket from './components/Ticket';
import Addmore from './components/Addmore';
import { Route, Router, Routes } from 'react-router-dom';
import Edit from './components/Edit';
import Login from './components/login';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Ticket/> */}
      {/* <Addmore/> */}
      <Routes>
        <Route path='/' element={<Login/>}></Route>
        <Route path='/main' element={<Ticket/>}></Route>
        <Route path='add' element={<Addmore/>}></Route>
        <Route path='edit/:id' element={<Edit/>}></Route>
      </Routes>
    </>
  )
}

export default App
