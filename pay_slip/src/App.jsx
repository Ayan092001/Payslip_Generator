import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import EmployeeDetailsTable from './components/EmployeeDetailsTable'
import PayslipForm from './components/PayslipForm'

function App() {
  return (
    <div>
      <BrowserRouter>
          <Routes>
              <Route path='/' element={<EmployeeDetailsTable/>}/>
              <Route path='/form' element={<PayslipForm/>}/> 
          </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App