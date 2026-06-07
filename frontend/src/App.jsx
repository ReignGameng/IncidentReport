import React from 'react'
import { Route, Routes } from 'react-router'

import HomePage from './pages/HomePage'

import Profile from './pages/Profile'
import LogIn from './pages/LogIn'
import Register from './pages/Register'

import IncidentReportView from './pages/IncidentReportView'
import IncidentReportAdd from './pages/IncidentReportAdd'
import IncidentReportEdit from './pages/IncidentReportEdit'
import ComplaintView from './pages/ComplaintView'
import ComplaintAdd from './pages/ComplaintAdd'
import ComplaintEdit from './pages/ComplaintEdit'


const App = () => {
  return (
    <div>
      <Routes>
        {/* home page/dashboard */}
        <Route path='/' element={<HomePage />}/>

        {/* home Login, logout, profile/settings */}
        <Route path='/Profile' element={<Profile />}/>
        <Route path='/Register' element={<Register />}/>
        <Route path='/LogIn' element={<LogIn />}/>
        
        {/* Resikon */}

        {/* BarangEye */}
        <Route path='/IncidentReport' element={<IncidentReportView />}/>
        <Route path='/IncidentReport/Add' element={<IncidentReportAdd />}/>
        <Route path='/IncidentReport/:id' element={<IncidentReportEdit />}/>
        <Route path='/Complaint' element={<ComplaintView />}/>
        <Route path='/Complaint/Add' element={<ComplaintAdd />}/>
        <Route path='/Complaint/:id' element={<ComplaintEdit />}/>

        {/* E-Abiso */}
      </Routes>
    </div>
  )
}

export default App