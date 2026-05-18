import React from 'react'
import { Route, Routes } from 'react-router'

import HomePage from './pages/HomePage'
import IncidentReportView from './pages/IncidentReportView'
import IncidentReportAdd from './pages/IncidentReportAdd'
import IncidentReportEdit from './pages/IncidentReportEdit'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<HomePage />}/>
        
        <Route path='/IncidentReport' element={<IncidentReportView />}/>
        <Route path='/IncidentReport/Add' element={<IncidentReportAdd />}/>
        <Route path='/IncidentReport/:id' element={<IncidentReportEdit />}/>
      </Routes>
    </div>
  )
}

export default App