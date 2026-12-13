import { useState } from 'react'
import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route, Link } from "react-router";
import './App.css'
import Payment from './pages/Admin/Payment'
import Customers from './pages/Admin/Customers'
import Home from './pages/Admin/Home';
import Applications from './pages/Admin/Applications';
import Claims from './pages/Admin/Claims';
import Policies from './pages/Admin/Policies';
import Report from './pages/Admin/Report';

function App() {
  //const [count, setCount] = useState(0)

  return (
    <div>
      
        <Routes>
          <Route path="/home" element={<Home />} />
            <Route path="" element={<Applications  />} />
            <Route path="/claims" element={<Claims />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/policies" element={<Policies />} />
            <Route path="/report" element={<Report />} />
            
          
        </Routes>
      
      
    </div>
  )
}

export default App
