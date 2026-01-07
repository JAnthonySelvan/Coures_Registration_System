import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter as Router,Routes,Route, Link} from "react-router-dom"
import Course from './Components/Course'
import Register from './Components/Register'
import RegisteredStudents from './Components/RegisteredStudents'
import Home from './Components/Home'
import Update from './Components/Update'

function App() {
  

  return (
    <>
      <div>
        <Router>
          <Routes>
            <Route path='/' element ={<Home/>}/>
            <Route path="/courses" element={<Course />} />
            <Route path="/register" element={<Register />} />
            <Route path='/update' element={<Update/>}/>
            <Route path="/registeredstudent" element={<RegisteredStudents />} />
          </Routes>
        </Router>
      </div>
    </>
  );
}

export default App
